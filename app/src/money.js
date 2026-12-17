export function money(value) {
  return "£" + value.toFixed(value % 1 === 0 ? 0 : 2);
}
