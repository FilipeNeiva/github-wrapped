import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getWrapped } from "@/lib/supabase";
import { ReactionButtons } from "@/components/reaction-buttons";
import { StoryControls } from "./story-controls";

const order = ["numeros", "linguagens", "projeto", "ritmo", "resumo"];
const storyInfo = [
  { slug: "numeros", label: "EM NÚMEROS", title: "Números do ano", description: "Um retrato do seu perfil público e do alcance dos seus projetos no GitHub." },
  { slug: "linguagens", label: "STACK", title: "Linguagens mais usadas", description: "As linguagens que aparecem com mais frequência nos seus repositórios públicos." },
  { slug: "projeto", label: "PROJETO", title: "Repositório destaque", description: "O projeto com mais estrelas entre seus repositórios públicos." },
  { slug: "ritmo", label: "ATIVIDADE", title: "Seu ritmo", description: "Quando você mais apareceu no GitHub nos últimos 30 dias." },
  { slug: "resumo", label: "A RETROSPECTIVA", title: "Seu ano, em um card.", description: "Compartilhe seus destaques ou deixe uma reação para este Wrapped." },
];
const number = (value: number) => value.toLocaleString("pt-BR");

export default async function StoryPage({ params }: PageProps<"/[usuario]/[tela]">) {
  const { usuario, tela } = await params;
  const index = order.indexOf(tela);
  if (index < 0) notFound();
  const wrapped = await getWrapped(usuario);
  if (!wrapped) notFound();
  const story = storyInfo[index];
  const { data } = wrapped;
  const previous = index > 0 ? order[index - 1] : null;
  const next = index < order.length - 1 ? order[index + 1] : null;
  let metric: ReactNode;
  if (tela === "numeros") metric = <div className="metric-grid"><span><strong>{number(data.stats.publicRepos)}</strong><small>REPOSITÓRIOS</small></span><span><strong>{number(data.stats.followers)}</strong><small>SEGUIDORES</small></span><span><strong>{number(data.stats.stars)}</strong><small>ESTRELAS</small></span></div>;
  else if (tela === "linguagens") metric = data.languages.length ? <ol className="story-language-list">{data.languages.map((language, itemIndex) => <li key={language.name}><span>{String(itemIndex + 1).padStart(2, "0")}</span><strong>{language.name}</strong><small>{language.repositories} repos</small></li>)}</ol> : <strong>Sem linguagem detectada</strong>;
  else if (tela === "projeto") metric = data.highlightRepo ? <><a className="story-repo-link" href={data.highlightRepo.url} target="_blank" rel="noreferrer">{data.highlightRepo.fullName} &#8599;</a><span>{data.highlightRepo.description || "Seu repositório com mais estrelas."}</span><strong>&#9733; {number(data.highlightRepo.stars)}</strong></> : <strong>Nenhum repositório público</strong>;
  else if (tela === "ritmo") metric = <><strong>{data.activity.peakWeekday || "Sem eventos recentes"}</strong><span>{data.activity.peakTimeRange || "Nenhum horário de pico observado"}</span><small>{data.activity.eventCount} eventos observados · UTC</small></>;
  else metric = <><strong>@{data.profile.login}</strong><span>{number(data.stats.publicRepos)} repositórios · {number(data.stats.stars)} estrelas</span><span>{data.languages[0]?.name || "Linguagens variadas"} · {data.highlightRepo?.name || "sem projeto destaque"}</span></>;

  return <main className="story-page"><section className={`story-card ${index % 2 === 1 ? "story-light" : "story-dark"}`}>
    <div className="story-copy"><span className="eyebrow">{String(index + 1).padStart(2, "0")} / 05&nbsp; · &nbsp;{story.label}</span><h1>{story.title}</h1><p>{story.description}</p>
      {tela === "ritmo" && <span className="story-notice">&#9432;&nbsp; A API do GitHub retorna eventos dos últimos 30 dias, com limite de 300 eventos.</span>}
    </div><div className="story-placeholder"><span className="mono-note">{story.label}</span>{metric}{tela === "resumo" && <ReactionButtons username={wrapped.username} />}</div>
  </section><StoryControls previousHref={previous ? `/${usuario}/${previous}` : `/${usuario}`} nextHref={next ? `/${usuario}/${next}` : `/${usuario}/compartilhar`} autoAdvanceHref={next ? `/${usuario}/${next}` : null} nextLabel={next ? "Próximo" : "Compartilhar"} /></main>;
}
