import "server-only";
import { getFreshGitHubData } from "./github";
import { calculateMetrics } from "./metrics";
import { saveWrapped, type WrappedRecord } from "./supabase";

/** Server-side pipeline used by the generation action in phase 9. */
export async function generateAndSaveWrapped(username: string, year: number): Promise<WrappedRecord> {
  const githubData = await getFreshGitHubData(username);
  const metrics = calculateMetrics(githubData.profile, githubData.repositories, githubData.events);
  return saveWrapped(githubData.profile.login, year, metrics);
}
