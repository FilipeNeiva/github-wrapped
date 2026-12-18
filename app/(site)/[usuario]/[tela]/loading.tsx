export default function StoryLoading() {
  return (
    <main className="story-page" aria-busy="true">
      <p className="sr-only">Carregando story...</p>
      <section className="story-card story-dark story-card-loading" aria-hidden="true">
        <div className="story-copy story-loading-copy">
          <span className="loading-shimmer loading-label" />
          <span className="loading-shimmer loading-heading" />
          <span className="loading-shimmer loading-heading loading-heading-short" />
          <span className="loading-shimmer loading-description" />
          <span className="loading-shimmer loading-description loading-description-short" />
        </div>
        <div className="story-placeholder story-loading-panel">
          <span className="loading-shimmer loading-label" />
          <span className="loading-shimmer loading-metric" />
          <span className="loading-shimmer loading-description" />
        </div>
      </section>
      <div className="story-controls story-controls-loading" aria-hidden="true">
        <span className="loading-shimmer loading-button" />
        <span className="loading-shimmer loading-note" />
        <span className="loading-shimmer loading-button" />
      </div>
    </main>
  );
}
