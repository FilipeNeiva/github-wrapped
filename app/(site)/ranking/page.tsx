import Link from "next/link";
import { Suspense, type ReactNode } from "react";

const mostViewed = [
  ["Lia Costa", "lia-costa", "12.480", "mint"],
  ["Rafa Lima", "rafa-lima", "9.630", "blue"],
  ["Nina Alves", "nina-dev", "7.240", "peach"],
  ["Gui Santos", "guisantos", "5.410", "lilac"],
  ["Bia Rocha", "biarocha", "4.890", "teal"],
];
const mostReacted = [
  ["Lia Costa", "lia-costa", "1.284", "mint"],
  ["Nina Alves", "nina-dev", "1.020", "peach"],
  ["Rafa Lima", "rafa-lima", "862", "blue"],
  ["Gui Santos", "guisantos", "630", "lilac"],
  ["Bia Rocha", "biarocha", "542", "teal"],
];

function RankingList({ title, caption, icon, entries }: { title: string; caption: string; icon: ReactNode; entries: string[][] }) {
  return (
    <section className="ranking-panel">
      <header className="ranking-panel-head"><span className="ranking-icon">{icon}</span><span><h2>{title}</h2><small>{caption}</small></span></header>
      <ol className="ranking-list">
        {entries.map(([name, username, value, color], index) => (
          <li key={username}>
            <span className="ranking-number">{String(index + 1).padStart(2, "0")}</span>
            <Link href={`/${username}`} className="ranking-person"><span className={`pixel-avatar ${color}`} aria-hidden="true"><i /></span><span><strong>{name}</strong><small>@{username}</small></span></Link>
            <span className="ranking-value">{value}</span><Link className="ranking-open" href={`/${username}`} aria-label={`Abrir Wrapped de ${name}`}>&#8599;</Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

function RankingPanelLoading({ title }: { title: string }) {
  return (
    <section className="ranking-panel ranking-panel-loading" aria-label={`Carregando ${title}`} aria-busy="true">
      <header className="ranking-panel-head">
        <span className="ranking-icon loading-shimmer" aria-hidden="true" />
        <span className="ranking-loading-title"><i className="loading-shimmer" /><i className="loading-shimmer" /></span>
      </header>
      <ol className="ranking-list" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <li key={index}>
            <i className="loading-shimmer loading-rank" />
            <span className="ranking-person"><i className="pixel-avatar loading-shimmer" /><span className="ranking-loading-person"><i className="loading-shimmer" /><i className="loading-shimmer" /></span></span>
            <i className="loading-shimmer loading-value" />
          </li>
        ))}
      </ol>
    </section>
  );
}

async function MostViewedRanking() {
  return <RankingList title="Mais vistos" caption="Total de visualizações" icon={<span aria-hidden="true">&#9678;</span>} entries={mostViewed} />;
}

async function MostReactedRanking() {
  return <RankingList title="Mais reagidos" caption="Total de reações recebidas" icon={<span aria-hidden="true">&#9825;</span>} entries={mostReacted} />;
}

export default function RankingPage() {
  return (
    <main className="ranking-page">
      <section className="ranking-intro"><span className="mono-note">{"// "}COMUNIDADE&nbsp; / &nbsp;EDIÇÃO 2026</span><h1>Ranking</h1><p>As retrospectivas mais populares da comunidade.</p></section>
      <div className="ranking-columns">
        <Suspense fallback={<RankingPanelLoading title="os mais vistos" />}>
          <MostViewedRanking />
        </Suspense>
        <Suspense fallback={<RankingPanelLoading title="os mais reagidos" />}>
          <MostReactedRanking />
        </Suspense>
      </div>
      <p className="mono-note ranking-footnote">CLASSIFICAÇÃO DOS WRAPPEDS DA EDIÇÃO 2026</p>
    </main>
  );
}
