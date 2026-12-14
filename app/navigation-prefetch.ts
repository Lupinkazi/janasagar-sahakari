const livePages = new Set(["/", "/notices", "/suggestions", "/gallery"]);
export function navigationPrefetch(path: string) {
  return livePages.has(path) ? false : undefined;
}
