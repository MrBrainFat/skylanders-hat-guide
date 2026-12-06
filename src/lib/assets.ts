const BASE_PATH = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function assetUrl(path: string): string {
  return `${BASE_PATH}${path.replace(/^\/+/, "")}`;
}
