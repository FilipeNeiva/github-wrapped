import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="gitwrapped, início">
        <span className="brand-mark">&gt;_</span> gitwrapped
      </Link>
      <nav className="main-nav" aria-label="Navegação principal">
        <Link className="nav-link" href="/">Início</Link>
        <Link className="nav-link" href="/ranking">&#127942;&nbsp; Ranking</Link>
      </nav>
      <span className="edition-pill"><i /> EDIÇÃO 2026</span>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>gitwrapped&nbsp; / &nbsp;edição 2026</span>
      <span>Feito com dados públicos do GitHub.</span>
    </footer>
  );
}
