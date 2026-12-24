import { adaptRoute } from "../../../../server/routeAdapter";
import { handleWorkspaceApiRequest } from "../../../../server/workspaceApiService";
import { proxyWorkspaceList } from "../../../../server/workspaceListProxy";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const handle = adaptRoute(handleWorkspaceApiRequest);
export function GET(request: Request) {
  const apiOrigin = process.env.WORKSPACE_API_URL?.trim();
  if (!apiOrigin || new URL(request.url).searchParams.has("operation")) {
    return handle(request);
  }
  return proxyWorkspaceList(request, apiOrigin);
}

export const HEAD = handle;
export const POST = handle;
export const PUT = handle;
export const PATCH = handle;
export const DELETE = handle;
