/**
 * Prefixes public asset paths with NEXT_PUBLIC_BASE_PATH for project-subpath
 * deployments such as GitHub Pages (https://<user>.github.io/<repo>/).
 */
export function withBasePath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!basePath || path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalizedBase = basePath.endsWith("/") ? basePath.slice(0, -1) : basePath;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}
