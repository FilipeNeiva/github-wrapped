import Link from "next/link";
import { notFound } from "next/navigation";
import { getWrapped } from "@/lib/supabase";
import { ViewTracker } from "@/components/view-tracker";

export default async function ProfilePage({ params }: PageProps<"/[usuario]">) {
  const { usuario } = await params;
  const wrapped = await getWrapped(usuario);
  if (!wrapped) notFound();
  const { profile, stats } = wrapped.data;
  const displayName = profile.name || profile.login;
  return <main className="profile-page"><ViewTracker username={wrapped.username} />
    <div className="profile-return"><Link className="button button-outline" href="/">&larr;&nbsp; Início</Link><Link className="button button-outline" href={`/${usuario}/compartilhar`}>Compartilhar&nbsp; &rarr;</Link></div>
    <section className="cover-card"><div className="cover-copy"><span className="eyebrow eyebrow-dark">WRAPPED&nbsp; / &nbsp;{wrapped.year}</span><h1>{displayName}</h1>
      <p className="profile-handle">@{profile.login}</p><p>Seu ano no GitHub em cinco stories.</p>
      <div className="cover-actions"><Link className="button button-lime" href={`/${usuario}/numeros`}>Começar&nbsp; &#9655;</Link><span className="button button-dark-outline">&#8635;&nbsp; Dados atualizados em {new Date(wrapped.updated_at).toLocaleDateString("pt-BR")}</span></div>
      <span className="mono-note cover-note">{stats.publicRepos} REPOSITÓRIOS&nbsp; / &nbsp;{stats.stars.toLocaleString("pt-BR")} ESTRELAS</span>
    </div><div className="cover-art"><div className="cover-art-top"><span>GITHUB WRAPPED</span><span>ID&nbsp; / &nbsp;{profile.login}</span></div>
      <div className="pixel-portrait" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="cover-art-bottom"><strong>{wrapped.year}</strong><span>PUBLIC PROFILE</span></div>
    </div></section>
  </main>;
}
