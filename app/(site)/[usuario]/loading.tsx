export default function ProfileLoading() {
  return <main className="profile-page" aria-busy="true"><section className="cover-card cover-card-loading" aria-label="Carregando Wrapped">
    <div className="cover-copy"><span className="loading-shimmer loading-label" /><span className="loading-shimmer loading-heading" /><span className="loading-shimmer loading-description" /></div>
    <div className="cover-art loading-shimmer" />
  </section></main>;
}
