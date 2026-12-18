import Link from "next/link";
import type { WrappedMetrics } from "@/lib/metrics";

export function ShareCard({ username, data, year = 2026 }: { username: string; data: WrappedMetrics; year?: number }) {
  const { profile, stats, languages, highlightRepo, activity } = data;
  return <div className="share-card"><div className="share-card-head"><span>&gt;_ &nbsp; GITWRAPPED</span><span>EDIÇÃO {year}</span></div>
    <h2>{profile.name || profile.login}</h2><p>@{username}</p>
    <div className="share-stats"><span><strong>{stats.publicRepos.toLocaleString("pt-BR")}</strong><small>REPOSITÓRIOS</small></span><span><strong>{stats.followers.toLocaleString("pt-BR")}</strong><small>SEGUIDORES</small></span><span><strong>{stats.stars.toLocaleString("pt-BR")}</strong><small>ESTRELAS</small></span></div>
    <dl><div><dt>LINGUAGEM Nº 1</dt><dd>{languages[0]?.name || "—"}</dd></div><div><dt>REPOSITÓRIO DESTAQUE</dt><dd>{highlightRepo?.name || "—"}</dd></div><div><dt>PICO NOS ÚLTIMOS 30 DIAS</dt><dd>{activity.peakWeekday ? `${activity.peakWeekday} · ${activity.peakTimeRange}` : "Sem eventos observados"}</dd></div></dl>
    <div className="share-card-foot">{year}&nbsp; / &nbsp;EM CÓDIGO</div>
  </div>;
}

export function ShareDialog({ username, data, year }: { username: string; data: WrappedMetrics; year: number }) {
  return <div className="modal-backdrop"><section className="share-dialog" role="dialog" aria-modal="true" aria-labelledby="share-title"><div className="modal-top"><span className="mono-note">COMPARTILHAR WRAPPED</span><Link className="modal-close" href={`/${username}`} aria-label="Fechar">×</Link></div>
    <h1 id="share-title">Seu ano merece ser visto.</h1><p>Compartilhe o resumo da retrospectiva de @{username}.</p><ShareCard username={username} data={data} year={year} />
    <div className="share-dialog-actions"><Link className="button button-lime" href={`/${username}`}>Copiar link&nbsp; ↗</Link><Link className="button button-outline" href={`/${username}`}>Voltar ao Wrapped</Link></div>
  </section></div>;
}
