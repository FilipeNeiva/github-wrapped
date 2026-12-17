import Link from "next/link";

const popularWrapped = [
  { name: "Lia Costa", username: "lia-costa", views: "12.480", rank: "#01", color: "mint" },
  { name: "Rafa Lima", username: "rafa-lima", views: "9.630", rank: "#02", color: "blue" },
  { name: "Nina Alves", username: "nina-dev", views: "7.240", rank: "#03", color: "peach" },
];

export default function HomePage() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="gitwrapped, início">
          <span className="brand-mark">&gt;_</span> gitwrapped
        </Link>
        <nav className="main-nav" aria-label="Navegação principal">
          <Link className="nav-link active" href="/">Início</Link>
          <Link className="nav-link" href="/ranking"><span aria-hidden="true">♜</span> Ranking</Link>
        </nav>
        <span className="edition-pill"><i /> EDIÇÃO 2026</span>
      </header>

      <section className="home-hero">
        <div className="hero-copy">
          <span className="eyebrow">01 / RETROSPECTIVA GITHUB</span>
          <h1>Seu ano<br />em código.</h1>
          <p>Descubra os números, linguagens e projetos que marcaram seu ano no GitHub.</p>
          <div className="search-row">
            <label className="username-field"><span aria-hidden="true">@</span><input aria-label="Usuário do GitHub" placeholder="Usuário do GitHub" /></label>
            <Link className="button button-lime" href="/lia-costa">Gerar Wrapped <span aria-hidden="true">→</span></Link>
          </div>
          <span className="mono-note">PERFIL PÚBLICO&nbsp;&nbsp; / &nbsp;&nbsp;SEM LOGIN</span>
        </div>
        <div className="terminal-card" aria-label="Ilustração de atividade anual">
          <div className="terminal-top"><span className="brand-mark small">&gt;_</span> GIT LOG&nbsp; / &nbsp;ANO EM REVISÃO</div>
          <span className="terminal-caption">PUBLIC PROFILE ARCHIVE</span>
          <strong className="terminal-year">2026_</strong>
          <div className="activity-grid" aria-hidden="true">{Array.from({ length: 56 }, (_, index) => <i key={index} className={`level-${(index * 7 + index % 5) % 5}`} />)}</div>
          <div className="terminal-foot"><span>JAN — DEZ</span><span>BUILD&nbsp; / &nbsp;2026.01</span></div>
        </div>
      </section>

      <section className="popular-section">
        <div className="section-heading">
          <div><span className="mono-note">// EM ALTA</span><h2>Wrappeds mais vistos</h2></div>
          <Link className="button button-outline" href="/ranking">Ver ranking <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="wrapped-grid">
          {popularWrapped.map((person) => (
            <Link className="wrapped-card" href={`/${person.username}`} key={person.username}>
              <div className="wrapped-person">
                <span className={`pixel-avatar ${person.color}`} aria-hidden="true"><i /></span>
                <span><strong>{person.name}</strong><small>@{person.username}</small></span>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="wrapped-meta"><span className="rank-chip">{person.rank}</span><span>◎&nbsp; {person.views} visualizações</span></div>
            </Link>
          ))}
        </div>
      </section>
      <footer className="site-footer"><span>gitwrapped&nbsp; / &nbsp;edição 2026</span><span>Feito com dados públicos do GitHub.</span></footer>
    </main>
  );
}
