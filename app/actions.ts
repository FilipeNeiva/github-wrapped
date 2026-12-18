"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { GitHubApiError, GitHubNotFoundError } from "@/lib/github";
import { githubCacheTag, rankingCacheTag, wrappedCacheTag } from "@/lib/cache-tags";
import { addReaction, getWrapped, type ReactionType } from "@/lib/supabase";
import { generateAndSaveWrapped } from "@/lib/wrapped";

type ActionState = { message: string; status: "idle" | "error" };
const usernamePattern = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
const wrappedYear = 2026;

export async function generateWrappedAction(_previousState: ActionState, formData: FormData): Promise<ActionState> {
  const rawUsername = formData.get("username");
  const username = typeof rawUsername === "string" ? rawUsername.trim() : "";
  if (!usernamePattern.test(username)) {
    return { status: "error", message: "Informe um usuário válido do GitHub (até 39 letras, números ou hífens)." };
  }

  let record;
  try {
    record = await generateAndSaveWrapped(username, wrappedYear);
  } catch (error) {
    if (error instanceof GitHubNotFoundError) return { status: "error", message: "Não encontramos esse usuário público no GitHub." };
    if (error instanceof GitHubApiError) return { status: "error", message: error.message };
    console.error("Wrapped generation failed", error);
    return { status: "error", message: "Não foi possível gerar o Wrapped. Confira a configuração dos serviços e tente novamente." };
  }

  updateTag(githubCacheTag(username));
  updateTag(wrappedCacheTag(record.username, record.year));
  updateTag(rankingCacheTag(record.year));
  redirect(`/${record.username}`);
}

export async function reactToWrappedAction(_previousState: ActionState, formData: FormData): Promise<ActionState> {
  const rawUsername = formData.get("username");
  const rawReaction = formData.get("reaction");
  const username = typeof rawUsername === "string" ? rawUsername.trim() : "";
  const acceptedReactions: ReactionType[] = ["fogo", "palmas", "uau"];
  if (!usernamePattern.test(username) || typeof rawReaction !== "string" || !acceptedReactions.includes(rawReaction as ReactionType)) {
    return { status: "error", message: "Não foi possível registrar essa reação." };
  }

  try {
    const wrapped = await getWrapped(username, wrappedYear);
    if (!wrapped) return { status: "error", message: "Este Wrapped não está disponível para receber reações." };
    await addReaction(wrapped.id, rawReaction as ReactionType);
    updateTag(rankingCacheTag(wrapped.year));
    return { status: "idle", message: "Reação registrada!" };
  } catch (error) {
    console.error("Wrapped reaction failed", error);
    return { status: "error", message: "Não foi possível salvar sua reação. Tente novamente." };
  }
}
