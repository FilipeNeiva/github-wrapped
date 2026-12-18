import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { rankingCacheTag, wrappedCacheTag } from "./cache-tags";
import { isWrappedMetrics, type WrappedMetrics } from "./metrics";

export type WrappedRecord = { id: string; username: string; year: number; data: WrappedMetrics; views: number; created_at: string; updated_at: string };
export type ReactionType = "fogo" | "palmas" | "uau";
export type RankingEntry = { username: string; views: number; reactions: number; data: WrappedMetrics };
type Row = Omit<WrappedRecord, "data"> & { data: unknown };

function config() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Configure SUPABASE_URL e SUPABASE_SECRET_KEY no ambiente do servidor.");
  return { url: url.replace(/\/$/, ""), key };
}
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const { url, key } = config();
  let response: Response;
  try {
    response = await fetch(`${url}/rest/v1/${path}`, {
      ...init,
      headers: {
        apikey: key,
        // New Supabase API keys are not JWTs; PostgREST rejects them as Bearer tokens.
        ...(key.startsWith("sb_secret_") ? {} : { Authorization: `Bearer ${key}` }),
        "Content-Type": "application/json",
        ...(init.headers ?? {}),
      },
    });
  } catch { throw new Error("Não foi possível conectar ao banco de dados."); }
  if (!response.ok) {
    console.error("Supabase REST request failed", response.status, await response.text());
    throw new Error("Não foi possível consultar o banco de dados.");
  }
  const body = await response.text();
  if (!body.trim()) return undefined as T;
  return JSON.parse(body) as T;
}
function parse(row: Row): WrappedRecord | null { return isWrappedMetrics(row.data) ? { ...row, data: row.data } : null; }

export async function getWrapped(username: string, year = 2026): Promise<WrappedRecord | null> {
  "use cache";
  cacheLife("hours");
  const normalizedUsername = username.toLowerCase();
  cacheTag(wrappedCacheTag(normalizedUsername, year));
  const rows = await request<Row[]>(`wrapped?select=id,username,year,data,views,created_at,updated_at&username=ilike.${encodeURIComponent(normalizedUsername)}&year=eq.${year}&limit=1`);
  if (!rows[0]) return null;
  const record = parse(rows[0]);
  if (!record) throw new Error("Os dados salvos deste Wrapped estão inválidos.");
  return record;
}
export async function saveWrapped(username: string, year: number, data: WrappedMetrics): Promise<WrappedRecord> {
  const rows = await request<Row[]>("wrapped?on_conflict=username,year&select=id,username,year,data,views,created_at,updated_at", {
    method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=representation" },
    body: JSON.stringify({ username: username.toLowerCase(), year, data, updated_at: new Date().toISOString() }),
  });
  const record = rows[0] && parse(rows[0]);
  if (!record) throw new Error("O banco não retornou o Wrapped gravado.");
  return record;
}
export async function getMostViewedWrapped(limit = 5, year = 2026): Promise<RankingEntry[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(rankingCacheTag(year));
  const rows = await request<Row[]>(`wrapped?select=id,username,year,data,views,created_at,updated_at&year=eq.${year}&order=views.desc&limit=${limit}`);
  return rows.flatMap((row) => { const item = parse(row); return item ? [{ username: item.username, views: item.views, reactions: 0, data: item.data }] : []; });
}
export async function getMostReactedWrapped(limit = 5, year = 2026): Promise<RankingEntry[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(rankingCacheTag(year));
  const rows = await request<Array<{ reaction: ReactionType; wrapped: Row }>>(`reactions?select=reaction,wrapped!inner(id,username,year,data,views,created_at,updated_at)&wrapped.year=eq.${year}`);
  const totals = new Map<string, { row: Row; count: number }>();
  for (const item of rows) { const value = totals.get(item.wrapped.id) ?? { row: item.wrapped, count: 0 }; value.count += 1; totals.set(item.wrapped.id, value); }
  return [...totals.values()].sort((a, b) => b.count - a.count).slice(0, limit).flatMap(({ row, count }) => { const item = parse(row); return item ? [{ username: item.username, views: item.views, reactions: count, data: item.data }] : []; });
}
export async function addReaction(wrappedId: string, reaction: ReactionType): Promise<void> {
  await request("reactions", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ wrapped_id: wrappedId, reaction }) });
}
export async function incrementWrappedViews(wrappedId: string): Promise<void> {
  await request("rpc/increment_wrapped_views", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ target_wrapped_id: wrappedId }) });
}
