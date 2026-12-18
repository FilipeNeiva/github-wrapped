const githubUsernamePattern = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

export function isValidGitHubUsername(value: unknown): value is string {
  return typeof value === "string" && githubUsernamePattern.test(value);
}
