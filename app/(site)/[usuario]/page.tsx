import Link from "next/link";

export default async function ProfilePage({ params }: PageProps<"/[usuario]">) {
  const { usuario } = await params;
  const displayName = usuario.split(/[._-]/).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
  return (
    <main className="profile-page">
      <div className="profile-return"><Link className="button button-outline" href="/">&larr;&nbsp; Início</Link><Link className="button button-outline" href={`/${usuario}/compartilhar`}>Compartilhar&nbsp; &rarr;</Link></div>
      <section className="cover-card">
        <div className="cover-copy"><span className="eyebrow eyebrow-dark">WRAPPED&nbsp; / &nbsp;2026</span><h1>{displayName}</h1><p className="profile-handle">@{usuario}</p><p>Seu ano no GitHub em cinco stories.</p><div className="cover-actions"><Link className="button button-lime" href={`/${usuario}/numeros`}>Começar&nbsp; &#9655;</Link><span className="button button-dark-outline">&#8635;&nbsp; Atualizar dados</span></div><span className="mono-note cover-note">PERFIL PÚBLICO&nbsp; / &nbsp;RETROSPECTIVA 2026</span></div>
        <div className="cover-art"><div className="cover-art-top"><span>GITHUB WRAPPED</span><span>ID&nbsp; / &nbsp;001</span></div><div className="pixel-portrait" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="cover-art-bottom"><strong>2026</strong><span>PUBLIC PROFILE</span></div></div>
      </section>
    </main>
  );
}
