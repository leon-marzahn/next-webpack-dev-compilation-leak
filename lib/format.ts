export function title(route: string) {
  return route.replace("/", "").replace("-", " ");
}

export function rows(seed: number) {
  return Array.from({ length: 20 }, (_, i) => ({ id: `${seed}-${i}`, value: (seed * 31 + i * 7) % 97 }));
}

export function total(values: { value: number }[]) {
  return values.reduce((sum, row) => sum + row.value, 0);
}
