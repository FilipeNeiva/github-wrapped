/** Stable tags shared by cached reads and the Server Actions that invalidate them. */
export function githubCacheTag(username: string) {
  return `github-${username.toLowerCase()}`;
}

export function wrappedCacheTag(username: string, year: number) {
  return `wrapped-${username.toLowerCase()}-${year}`;
}

export function rankingCacheTag(year: number) {
  return `ranking-${year}`;
}
