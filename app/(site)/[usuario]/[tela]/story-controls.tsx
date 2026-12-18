"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const STORY_DURATION_MS = 8_000;

export function StoryControls({
  previousHref,
  nextHref,
  autoAdvanceHref,
  nextLabel,
}: {
  previousHref: string;
  nextHref: string;
  autoAdvanceHref: string | null;
  nextLabel: string;
}) {
  const router = useRouter();

  useEffect(() => {
    const timer = autoAdvanceHref
      ? window.setTimeout(() => router.push(autoAdvanceHref), STORY_DURATION_MS)
      : null;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      const target = event.target;
      if (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable='true']")) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        router.push(previousHref);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        router.push(nextHref);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      if (timer !== null) window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [autoAdvanceHref, nextHref, previousHref, router]);

  return (
    <nav className="story-controls" aria-label="Navega&#231;&#227;o das stories">
      <Link className="button button-outline" href={previousHref}>&larr;&nbsp; Anterior</Link>
      <span className="mono-note">&#9719;&nbsp; 8 S POR STORY&nbsp; &#183; &nbsp;USE &larr; &rarr; PARA NAVEGAR</span>
      <Link className="button button-lime" href={nextHref}>{nextLabel}&nbsp; &rarr;</Link>
    </nav>
  );
}