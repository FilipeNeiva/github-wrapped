import Link from "next/link";
import { Suspense } from "react";
import { getMostViewedWrapped } from "@/lib/supabase";

const colors = ["mint", "blue", "peach", "lilac", "teal"];

async function PopularWrappeds() {
  const entries = await getMostViewedWrapped(3);
  if (!entries.length) return <p className="mono-note">AINDA NÃO HÁ WRAPPEDS PUBLICADOS NESTA EDIÇÃO.</p>;
  return <div className="wrapped-grid">
    {entries.map((person, index) => <Link className="wrapped-card" href={`/${person.username}`} key={person.username}>
      <div className="wrapped-person"><span className={`pixel-avatar ${colors[index % colors.length]}`} aria-hidden="true"><i /></span>
        <span><strong>{person.data.profile.name || person.username}</strong><small>@{person.username}</small></span><span className="card-arrow" aria-hidden="true">&#8599;</span>
      </div><div className="wrapped-meta"><span className="rank-chip">#{String(index + 1).padStart(2, "0")}</span><span>&#9678;&nbsp; {person.views.toLocaleString("pt-BR")} visualizações</span></div>
    </Link>)}
  </div>;
}

function PopularLoading() { return <p className="mono-note" aria-busy="true">CARREGANDO WRAPPEDS...</p>; }

export default function HomePage() {
  return <main className="home-page">
    <section className="home-hero">
      <div className="hero-copy"><span className="eyebrow">01 / RETROSPECTIVA GITHUB</span><h1>Seu ano<br />em código.</h1>
        <p>Descubra os números, linguagens e projetos que marcaram seu ano no GitHub.</p>
        <div className="search-row"><label className="username-field"><span aria-hidden="true">@</span><input aria-label="Usuário do GitHub" placeholder="Usuário do GitHub" /></label>
          <Link className="button button-lime" href="/lia-costa">Gerar Wrapped <span aria-hidden="true">→</span></Link>
        </div><span className="mono-note">PERFIL PÚBLICO&nbsp;&nbsp; / &nbsp;&nbsp;SEM LOGIN</span>
      </div>
      <div className="terminal-card" aria-label="Ilustração de atividade anual"><div className="terminal-top"><span className="brand-mark small">&gt;_</span> GIT LOG&nbsp; / &nbsp;ANO EM REVISÃO</div>
        <span className="terminal-caption">PUBLIC PROFILE ARCHIVE</span><strong className="terminal-year">2026_</strong>
        <div className="activity-grid" aria-hidden="true">{Array.from({ length: 56 }, (_, index) => <i key={index} className={`level-${(index * 7 + index % 5) % 5}`} />)}</div>
        <div className="terminal-foot"><span>JAN — DEZ</span><span>BUILD&nbsp; / &nbsp;2026.01</span></div>
      </div>
    </section>
    <section className="popular-section"><div className="section-heading"><div><span className="mono-note">// EM ALTA</span><h2>Wrappeds mais vistos</h2></div>
      <Link className="button button-outline" href="/ranking">Ver ranking <span aria-hidden="true">↗</span></Link></div>
      <Suspense fallback={<PopularLoading />}><PopularWrappeds /></Suspense>
    </section>
  </main>;
}
