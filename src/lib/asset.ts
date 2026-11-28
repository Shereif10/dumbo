/**
 * Prefix for files in /public. Empty normally; "/dumbo" on GitHub Pages,
 * where the site lives under a sub-path and plain "/photos/x.jpg" would 404.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${basePath}${path}`;
}
