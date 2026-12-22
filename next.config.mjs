const cacheUnaffectedOff = process.env.CACHE_UNAFFECTED === "off";

export default {
  onDemandEntries: { maxInactiveAge: 5000, pagesBufferLength: 1 },
  webpack: (config, { dev }) => {
    if (dev && cacheUnaffectedOff) config.experiments = { ...config.experiments, cacheUnaffected: false };
    return config;
  },
};
