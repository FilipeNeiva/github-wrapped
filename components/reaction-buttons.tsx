"use client";

import { useActionState } from "react";
import { reactToWrappedAction } from "@/app/actions";

const initialState = { status: "idle" as const, message: "" };

export function ReactionButtons({ username }: { username: string }) {
  const [state, formAction, pending] = useActionState(reactToWrappedAction, initialState);
  return <form action={formAction} className="reaction-form">
    <input type="hidden" name="username" value={username} />
    <span className="mono-note">DEIXE UMA REAÇÃO</span>
    <div className="reaction-options">
      <button className="button button-outline" type="submit" name="reaction" value="fogo" disabled={pending}>🔥 Fogo</button>
      <button className="button button-outline" type="submit" name="reaction" value="palmas" disabled={pending}>👏 Palmas</button>
      <button className="button button-outline" type="submit" name="reaction" value="uau" disabled={pending}>✨ Uau</button>
    </div>
    <p className="form-feedback" aria-live="polite" data-error={state.status === "error" ? "true" : undefined}>{pending ? "Salvando reação..." : state.message}</p>
  </form>;
}
