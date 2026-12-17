import Link from "next/link";

export default async function ProfilePage({ params }: PageProps<"/[usuario]">) {
  const { usuario } = await params;
  const displayName = usuario.split(/[._-]/).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
  return (
    <main className="site-shell">
      <header className="site-header"><Link className="brand" href="/"><span className="brand-mark">&gt;_</span> gitwrapped</Link><nav className="main-nav" aria-label="Navegação principal"><Link className="nav-link" href="/">Início</Link><Link className="nav-link" href="/ranking">?&nbsp; Ranking</Link></nav><span className="edition-pill"><i /> EDIÇÃO 2026</span></header>
      <div className="profile-return"><Link className="button button-outline" href="/">?&nbsp; Início</Link><Link className="button button-outline" href={`/${usuario}/compartilhar`}>Compartilhar&nbsp; ?</Link></div>
      <section className="cover-card">
        <div className="cover-copy"><span className="eyebrow eyebrow-dark">WRAPPED&nbsp; / &nbsp;2026</span><h1>{displayName}</h1><p className="profile-handle">@{usuario}</p><p>Seu ano no GitHub em cinco stories.</p><div className="cover-actions"><Link className="button button-lime" href={`/${usuario}/numeros`}>Começar&nbsp; ?</Link><span className="button button-dark-outline">?&nbsp; Atualizar dados</span></div><span className="mono-note cover-note">PERFIL PÚBLICO&nbsp; / &nbsp;RETROSPECTIVA 2026</span></div>
        <div className="cover-art"><div className="cover-art-top"><span>GITHUB WRAPPED</span><span>ID&nbsp; / &nbsp;001</span></div><div className="pixel-portrait" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="cover-art-bottom"><strong>2026</strong><span>PUBLIC PROFILE</span></div></div>
      </section>
      <footer className="site-footer"><span>gitwrapped&nbsp; / &nbsp;edição 2026</span><span>Feito com dados públicos do GitHub.</span></footer>
    </main>
  );
}
