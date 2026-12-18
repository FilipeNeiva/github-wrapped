import { revalidateTag } from "next/cache";
import { rankingCacheTag, wrappedCacheTag } from "@/lib/cache-tags";
import { getWrapped, incrementWrappedViews } from "@/lib/supabase";
import { isValidGitHubUsername } from "@/lib/validation";

type RouteContext = { params: Promise<{ usuario: string }> };

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(_request: Request, { params }: RouteContext) {
  const { usuario } = await params;
  if (!isValidGitHubUsername(usuario)) {
    return json({ error: { code: "INVALID_USERNAME", message: "Informe um usuário válido do GitHub." } }, 400);
  }

  try {
    const wrapped = await getWrapped(usuario, 2026);
    if (!wrapped) return json({ error: { code: "WRAPPED_NOT_FOUND", message: "Wrapped não encontrado." } }, 404);

    // The database function performs `views = views + 1` atomically.
    await incrementWrappedViews(wrapped.id);
    revalidateTag(wrappedCacheTag(wrapped.username, wrapped.year), { expire: 0 });
    revalidateTag(rankingCacheTag(wrapped.year), { expire: 0 });
    return json({ ok: true, username: wrapped.username, message: "Visualização registrada." });
  } catch (error) {
    console.error("POST /api/wrapped/[usuario]/view failed", error);
    return json({ error: { code: "INTERNAL_ERROR", message: "Não foi possível registrar a visualização." } }, 500);
  }
}
