"use client";

import { usePathname } from "next/navigation";

const storySlugs = ["numeros", "linguagens", "projeto", "ritmo", "resumo"];

export function StoryProgress() {
  const pathname = usePathname();
  const currentSlug = pathname.split("/").filter(Boolean).at(-1);
  const currentIndex = storySlugs.indexOf(currentSlug ?? "");

  return (
    <div className="story-progress" aria-label={`Story ${currentIndex + 1} de ${storySlugs.length}`}>
      {storySlugs.map((slug, index) => (
        <span
          className={index < currentIndex ? "complete" : index === currentIndex ? "current" : ""}
          key={slug}
        />
      ))}
    </div>
  );
}

export function StoryProgressFallback() {
  return (
    <div className="story-progress" aria-hidden="true">
      {storySlugs.map((slug) => <span key={slug} />)}
    </div>
  );
}
