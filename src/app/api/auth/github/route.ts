import { adaptRoute } from "../../../../../server/routeAdapter";
import { handleGithubAuthStartRequest } from "../../../../../server/githubAuthService";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const handle = adaptRoute(handleGithubAuthStartRequest);
export const GET = handle;
