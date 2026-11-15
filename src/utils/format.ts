/** `3` → `"03"`. Used for numbered list markers. */
export function padIndex(index: number, length = 2): string {
  return String(index).padStart(length, "0");
}
