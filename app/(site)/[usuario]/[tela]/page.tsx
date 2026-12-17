import Link from "next/link";

const stories: Record<string, { label: string; title: string; description: string; index: number }> = {
  numeros: { label: "EM NÚMEROS", title: "Números do ano", description: "Um retrato do seu perfil público e do alcance dos seus projetos no GitHub.", index: 1 },
  linguagens: { label: "STACK", title: "Linguagens mais usadas", description: "As linguagens que aparecem com mais frequência nos seus repositórios públicos.", index: 2 },
  projeto: { label: "PROJETO", title: "Repositório destaque", description: "O projeto com mais estrelas entre seus repositórios públicos.", index: 3 },
  ritmo: { label: "ATIVIDADE", title: "Seu ritmo", description: "Quando você mais apareceu no GitHub nos últimos 30 dias.", index: 4 },
  resumo: { label: "A RETROSPECTIVA", title: "Seu ano, em um card.", description: "Compartilhe seus destaques ou deixe uma reação para este Wrapped.", index: 5 },
};
const order = ["numeros", "linguagens", "projeto", "ritmo", "resumo"];

export default async function StoryPage({ params }: PageProps<"/[usuario]/[tela]">) {
  const { usuario, tela } = await params;
  const story = stories[tela] ?? { label: "STORY", title: tela.replaceAll("-", " "), description: `Uma parte da retrospectiva de @${usuario}.`, index: 1 };
  const currentIndex = story.index - 1;
  const previous = currentIndex > 0 ? order[currentIndex - 1] : null;
  const next = currentIndex < order.length - 1 ? order[currentIndex + 1] : null;
  return (
    <main className="site-shell story-shell">
      <header className="story-header"><Link className="story-user" href={`/${usuario}`}><span className="pixel-avatar mint" aria-hidden="true"><i /></span><strong>@{usuario}</strong><span>/</span><small>WRAPPED 2026</small></Link><Link className="button button-outline" href={`/${usuario}`}>×&nbsp; Sair</Link></header>
      <div className="story-progress" aria-label={`Story ${story.index} de 5`}>{order.map((item, index) => <span className={index < currentIndex ? "complete" : index === currentIndex ? "current" : ""} key={item} />)}</div>
      <section className={`story-card ${story.index % 2 === 0 ? "story-light" : "story-dark"}`}>
        <div className="story-copy"><span className="eyebrow">{String(story.index).padStart(2, "0")} / 05&nbsp; · &nbsp;{story.label}</span><h1>{story.title}</h1><p>{story.description}</p>{tela === "ritmo" && <span className="story-notice">?&nbsp; A API do GitHub retorna eventos dos últimos 30 dias, com limite de 300 eventos.</span>}</div>
        <div className="story-placeholder"><span className="mono-note">{story.label}</span><strong>{story.index === 1 ? "3.742" : story.index === 2 ? "TypeScript" : story.index === 3 ? "codigo-aberto" : story.index === 4 ? "Quarta-feira" : "@" + usuario}</strong><span>Os dados desta tela serão conectados na próxima etapa.</span></div>
      </section>
      <div className="story-controls"><Link className="button button-outline" href={previous ? `/${usuario}/${previous}` : `/${usuario}`}>?&nbsp; Anterior</Link><span className="mono-note">?&nbsp; 8 S POR STORY&nbsp; · &nbsp;USE ? ? PARA NAVEGAR</span><Link className="button button-lime" href={next ? `/${usuario}/${next}` : `/${usuario}/compartilhar`}>{next ? "Próximo" : "Compartilhar"}&nbsp; ?</Link></div>
    </main>
  );
}
