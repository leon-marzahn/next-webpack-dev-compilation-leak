export const ROUTE_COUNT = 30;

export const routes = Array.from({ length: ROUTE_COUNT }, (_, i) => `/route-${String(i + 1).padStart(2, "0")}`);
