import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { chromium } from "playwright";

const PORT = 3123;
const INSPECT_PORT = 9339;
const PASSES = Number(process.env.PASSES ?? 5);
const IDLE_MS = 15_000;
const routes = Array.from({ length: 30 }, (_, i) => `/route-${String(i + 1).padStart(2, "0")}`);

function startDevServer() {
  const server = spawn("node_modules/.bin/next", ["dev", "--webpack", "--port", String(PORT), "--inspect", `127.0.0.1:${INSPECT_PORT}`], {
    env: process.env,
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
  });
  const ready = new Promise((resolve, reject) => {
    server.stdout.on("data", (chunk) => String(chunk).includes("Ready") && resolve());
    server.on("exit", (code) => reject(new Error(`next dev exited with ${code}`)));
  });
  return { ready, stop: () => process.kill(-server.pid, "SIGTERM") };
}

async function connectInspector() {
  const [target] = await (await fetch(`http://127.0.0.1:${INSPECT_PORT}/json/list`)).json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve) => socket.addEventListener("open", resolve, { once: true }));
  let nextId = 0;
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const id = ++nextId;
      const onMessage = (event) => {
        const message = JSON.parse(event.data);
        if (message.id !== id) return;
        socket.removeEventListener("message", onMessage);
        resolve(message.result);
      };
      socket.addEventListener("message", onMessage);
      socket.send(JSON.stringify({ id, method, params }));
    });
  return { send, close: () => socket.close() };
}

const compilationPrototype = `(() => {
  const path = Object.keys(require.cache).find((key) => key.endsWith("next/dist/compiled/webpack/bundle5.js"));
  const bundle = require.cache[path].exports;
  const loaded = typeof bundle === "function" ? bundle() : bundle;
  return (loaded.webpack ?? loaded).Compilation.prototype;
})()`;

async function measure(inspector) {
  await inspector.send("HeapProfiler.collectGarbage");
  const heap = await inspector.send("Runtime.evaluate", { expression: "process.memoryUsage().heapUsed", returnByValue: true });
  const prototype = await inspector.send("Runtime.evaluate", { expression: compilationPrototype, includeCommandLineAPI: true });
  if (prototype.exceptionDetails) throw new Error(prototype.result.description);
  const instances = await inspector.send("Runtime.queryObjects", { prototypeObjectId: prototype.result.objectId });
  const count = await inspector.send("Runtime.callFunctionOn", {
    objectId: instances.objects.objectId,
    functionDeclaration: "function () { return this.length; }",
    returnByValue: true,
  });
  return { heapMB: Math.round(heap.result.value / 1e6), compilations: count.result.value };
}

const server = startDevServer();
await server.ready;
const browser = await chromium.launch();
const page = await browser.newPage();
const inspector = await connectInspector();

console.log(`cacheUnaffected: ${process.env.CACHE_UNAFFECTED === "off" ? "off" : "on (Next default)"}`);
try {
  for (let pass = 1; pass <= PASSES; pass++) {
    for (const route of routes) await page.goto(`http://127.0.0.1:${PORT}${route}`, { waitUntil: "load", timeout: 120_000 });
    await page.goto("about:blank");
    await sleep(IDLE_MS);
    const { heapMB, compilations } = await measure(inspector);
    console.log(`pass ${pass}: heapUsed after GC ${heapMB} MB, live Compilation objects ${compilations}`);
  }
} finally {
  inspector.close();
  await browser.close();
  server.stop();
}
