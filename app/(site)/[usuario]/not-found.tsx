import Link from "next/link";

export default function ProfileNotFound() {
  return (
    <main className="route-message-page">
      <span className="eyebrow">404&nbsp; / &nbsp;WRAPPED</span>
      <h1>N&#227;o encontramos este Wrapped ou esta tela.</h1>
      <p>O perfil, Wrapped ou rota solicitada n&#227;o est&#225; dispon&#237;vel.</p>
      <div className="route-message-actions">
        <Link className="button button-lime" href="/">Voltar ao in&#237;cio&nbsp; &rarr;</Link>
        <Link className="button button-outline" href="/ranking">Ver ranking</Link>
      </div>
    </main>
  );
}