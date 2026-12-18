"use client";

import { useActionState } from "react";
import { generateWrappedAction } from "@/app/actions";

const initialState = { status: "idle" as const, message: "" };

export function GenerateWrappedForm() {
  const [state, formAction, pending] = useActionState(generateWrappedAction, initialState);
  return <form action={formAction} className="generate-form">
    <div className="search-row">
      <label className="username-field"><span aria-hidden="true">@</span><input name="username" aria-label="Usuário do GitHub" placeholder="Usuário do GitHub" autoComplete="off" maxLength={39} required /></label>
      <button className="button button-lime" type="submit" disabled={pending}>{pending ? "Gerando..." : <>Gerar Wrapped <span aria-hidden="true">→</span></>}</button>
    </div>
    <p className="form-feedback" aria-live="polite" data-error={state.status === "error" ? "true" : undefined}>{pending ? "Buscando os dados públicos do GitHub..." : state.message}</p>
  </form>;
}
