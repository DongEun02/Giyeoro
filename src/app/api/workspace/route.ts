import { adaptRoute } from "../../../../server/routeAdapter";
import { handleWorkspaceApiRequest } from "../../../../server/workspaceApiService";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const handle = adaptRoute(handleWorkspaceApiRequest);
export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const PATCH = handle;
export const DELETE = handle;
