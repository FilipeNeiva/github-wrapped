import Link from "next/link";
import { Suspense } from "react";
import { StoryProgress, StoryProgressFallback } from "./player-progress";

export default async function PlayerLayout({ children, params }: LayoutProps<"/[usuario]/[tela]">) {
  const { usuario } = await params;

  return (
    <section className="story-shell">
      <header className="story-header">
        <Link className="story-user" href={`/${usuario}`}>
          <span className="pixel-avatar mint" aria-hidden="true"><i /></span>
          <strong>@{usuario}</strong><span>/</span><small>WRAPPED 2026</small>
        </Link>
        <Link className="button button-outline" href={`/${usuario}`}>&times;&nbsp; Sair</Link>
      </header>
      <Suspense fallback={<StoryProgressFallback />}>
        <StoryProgress />
      </Suspense>
      {children}
    </section>
  );
}
