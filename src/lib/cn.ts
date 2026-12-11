/** Minimal class-name joiner (the design system uses fixed utilities). */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
