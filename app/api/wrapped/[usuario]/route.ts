import { getWrapped } from "@/lib/supabase";
import { isValidGitHubUsername } from "@/lib/validation";

type RouteContext = { params: Promise<{ usuario: string }> };

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { usuario } = await params;
  if (!isValidGitHubUsername(usuario)) {
    return json({ error: { code: "INVALID_USERNAME", message: "Informe um usuário válido do GitHub." } }, 400);
  }

  try {
    const wrapped = await getWrapped(usuario, 2026);
    if (!wrapped) return json({ error: { code: "WRAPPED_NOT_FOUND", message: "Wrapped não encontrado." } }, 404);
    return json({ wrapped });
  } catch (error) {
    console.error("GET /api/wrapped/[usuario] failed", error);
    return json({ error: { code: "INTERNAL_ERROR", message: "Não foi possível consultar este Wrapped." } }, 500);
  }
}
