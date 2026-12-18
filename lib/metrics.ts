import "server-only";

export type GitHubProfile = { login: string; name: string | null; avatarUrl: string; profileUrl: string; publicRepos: number; followers: number };
export type GitHubRepository = { name: string; fullName: string; url: string; description: string | null; language: string | null; stars: number };
export type GitHubEvent = { createdAt: string };
export type WrappedMetrics = {
  profile: GitHubProfile;
  stats: { publicRepos: number; followers: number; stars: number };
  languages: Array<{ name: string; repositories: number }>;
  highlightRepo: GitHubRepository | null;
  activity: { sampleDays: 30; eventCount: number; peakWeekday: string | null; peakTimeRange: string | null; timezone: "UTC" };
};

const weekdays = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
const timeRanges = ["00:00–05:59", "06:00–11:59", "12:00–17:59", "18:00–23:59"];

export function calculateMetrics(profile: GitHubProfile, repositories: GitHubRepository[], events: GitHubEvent[], now = new Date()): WrappedMetrics {
  const languageCounts = new Map<string, number>();
  for (const repository of repositories) {
    if (repository.language) languageCounts.set(repository.language, (languageCounts.get(repository.language) ?? 0) + 1);
  }
  const cutoff = now.getTime() - 30 * 24 * 60 * 60 * 1000;
  const recentEvents = events.filter((event) => {
    const timestamp = Date.parse(event.createdAt);
    return Number.isFinite(timestamp) && timestamp >= cutoff && timestamp <= now.getTime();
  });
  const weekdayCounts = Array<number>(7).fill(0);
  const timeCounts = Array<number>(4).fill(0);
  for (const event of recentEvents) {
    const date = new Date(event.createdAt);
    weekdayCounts[date.getUTCDay()] += 1;
    timeCounts[Math.floor(date.getUTCHours() / 6)] += 1;
  }
  const peakWeekday = recentEvents.length ? weekdays[weekdayCounts.indexOf(Math.max(...weekdayCounts))] : null;
  const peakRangeIndex = timeCounts.indexOf(Math.max(...timeCounts));
  return {
    profile,
    stats: { publicRepos: profile.publicRepos, followers: profile.followers, stars: repositories.reduce((sum, repo) => sum + repo.stars, 0) },
    languages: [...languageCounts.entries()].map(([name, count]) => ({ name, repositories: count })).sort((a, b) => b.repositories - a.repositories || a.name.localeCompare(b.name)).slice(0, 5),
    highlightRepo: repositories.reduce<GitHubRepository | null>((top, repo) => (!top || repo.stars > top.stars ? repo : top), null),
    activity: { sampleDays: 30, eventCount: recentEvents.length, peakWeekday, peakTimeRange: recentEvents.length ? `${timeRanges[peakRangeIndex]} UTC` : null, timezone: "UTC" },
  };
}

export function isWrappedMetrics(value: unknown): value is WrappedMetrics {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<WrappedMetrics>;
  const profile = candidate.profile;
  const stats = candidate.stats;
  const activity = candidate.activity;
  const repo = candidate.highlightRepo;
  const validRepo = (item: unknown): item is GitHubRepository => {
    if (!item || typeof item !== "object") return false;
    const entry = item as Partial<GitHubRepository>;
    return typeof entry.name === "string" && typeof entry.fullName === "string" && typeof entry.url === "string" &&
      (entry.description === null || typeof entry.description === "string") &&
      (entry.language === null || typeof entry.language === "string") && Number.isFinite(entry.stars);
  };
  return Boolean(
    profile && typeof profile.login === "string" && (profile.name === null || typeof profile.name === "string") &&
      typeof profile.avatarUrl === "string" && typeof profile.profileUrl === "string" &&
      Number.isFinite(profile.publicRepos) && Number.isFinite(profile.followers) &&
      stats && Number.isFinite(stats.publicRepos) && Number.isFinite(stats.followers) && Number.isFinite(stats.stars) &&
      Array.isArray(candidate.languages) && candidate.languages.every((item) => item && typeof item.name === "string" && Number.isFinite(item.repositories)) &&
      (repo === null || validRepo(repo)) && activity && activity.sampleDays === 30 && Number.isFinite(activity.eventCount) &&
      (activity.peakWeekday === null || typeof activity.peakWeekday === "string") &&
      (activity.peakTimeRange === null || typeof activity.peakTimeRange === "string") && activity.timezone === "UTC",
  );
}
