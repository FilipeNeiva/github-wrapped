import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { githubCacheTag } from "./cache-tags";
import type { GitHubEvent, GitHubProfile, GitHubRepository } from "./metrics";

const apiBase = "https://api.github.com";
export class GitHubNotFoundError extends Error {
  constructor() { super("Perfil não encontrado no GitHub."); this.name = "GitHubNotFoundError"; }
}
export class GitHubApiError extends Error {
  constructor(message: string, public readonly status?: number, public readonly retryAfter?: string | null) { super(message); this.name = "GitHubApiError"; }
}
type ApiProfile = { login: string; name: string | null; avatar_url: string; html_url: string; public_repos: number; followers: number };
type ApiRepository = { name: string; full_name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number };
type ApiEvent = { created_at: string };

function isObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}
function parseProfile(value: unknown): ApiProfile {
  if (!isObject(value) || typeof value.login !== "string" || typeof value.avatar_url !== "string" || typeof value.html_url !== "string" ||
    !(typeof value.name === "string" || value.name === null) || !Number.isFinite(value.public_repos) || !Number.isFinite(value.followers)) {
    throw new GitHubApiError("O GitHub retornou dados de perfil inválidos.");
  }
  return value as ApiProfile;
}
function parseRepositories(value: unknown): ApiRepository[] {
  if (!Array.isArray(value) || !value.every((repo) => isObject(repo) && typeof repo.name === "string" && typeof repo.full_name === "string" &&
    typeof repo.html_url === "string" && (repo.description === null || typeof repo.description === "string") &&
    (repo.language === null || typeof repo.language === "string") && Number.isFinite(repo.stargazers_count))) {
    throw new GitHubApiError("O GitHub retornou dados de repositório inválidos.");
  }
  return value as ApiRepository[];
}
function parseEvents(value: unknown): ApiEvent[] {
  if (!Array.isArray(value) || !value.every((event) => isObject(event) && typeof event.created_at === "string" && Number.isFinite(Date.parse(event.created_at)))) {
    throw new GitHubApiError("O GitHub retornou dados de atividade inválidos.");
  }
  return value as ApiEvent[];
}

async function githubGet<T>(path: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${apiBase}${path}`, { headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) } });
  } catch { throw new GitHubApiError("Não foi possível conectar à API do GitHub."); }
  if (response.status === 404) throw new GitHubNotFoundError();
  if (response.status === 403 || response.status === 429) throw new GitHubApiError("O limite de consultas do GitHub foi atingido. Tente novamente mais tarde.", response.status, response.headers.get("retry-after"));
  if (!response.ok) throw new GitHubApiError("O GitHub não conseguiu concluir a consulta.", response.status);
  try { return (await response.json()) as T; } catch { throw new GitHubApiError("O GitHub retornou uma resposta inválida.", response.status); }
}

async function getAllRepositories(username: string, expectedCount: number): Promise<GitHubRepository[]> {
  const repositories: GitHubRepository[] = [];
  for (let page = 1; page <= 100 && repositories.length < expectedCount; page += 1) {
    const result = parseRepositories(await githubGet<unknown>(`/users/${encodeURIComponent(username)}/repos?per_page=100&page=${page}&sort=updated`));
    repositories.push(...result.map((repo) => ({ name: repo.name, fullName: repo.full_name, url: repo.html_url, description: repo.description, language: repo.language, stars: repo.stargazers_count })));
    if (result.length < 100) break;
  }
  return repositories;
}

async function getRecentEvents(username: string): Promise<GitHubEvent[]> {
  const events: GitHubEvent[] = [];
  // The public events endpoint exposes at most 300 recent events (three pages).
  for (let page = 1; page <= 3; page += 1) {
    const result = parseEvents(await githubGet<unknown>(`/users/${encodeURIComponent(username)}/events/public?per_page=100&page=${page}`));
    events.push(...result.map((event) => ({ createdAt: event.created_at })));
    if (result.length < 100) break;
  }
  return events;
}

async function fetchGitHubData(username: string): Promise<{ profile: GitHubProfile; repositories: GitHubRepository[]; events: GitHubEvent[] }> {
  const apiProfile = parseProfile(await githubGet<unknown>(`/users/${encodeURIComponent(username)}`));
  const profile: GitHubProfile = { login: apiProfile.login, name: apiProfile.name, avatarUrl: apiProfile.avatar_url, profileUrl: apiProfile.html_url, publicRepos: apiProfile.public_repos, followers: apiProfile.followers };
  const [repositories, events] = await Promise.all([getAllRepositories(apiProfile.login, apiProfile.public_repos), getRecentEvents(apiProfile.login)]);
  return { profile, repositories, events };
}

/** Cached read for public GitHub data. Explicit generation uses the fresh variant below. */
export async function getGitHubData(username: string): Promise<{ profile: GitHubProfile; repositories: GitHubRepository[]; events: GitHubEvent[] }> {
  "use cache";
  cacheLife("hours");
  cacheTag(githubCacheTag(username));
  return fetchGitHubData(username);
}

/** Bypasses the cache so an explicit Wrapped generation always uses fresh GitHub data. */
export async function getFreshGitHubData(username: string): Promise<{ profile: GitHubProfile; repositories: GitHubRepository[]; events: GitHubEvent[] }> {
  return fetchGitHubData(username);
}
