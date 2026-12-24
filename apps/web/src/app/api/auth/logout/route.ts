import { adaptRoute } from "../../../../../server/routeAdapter";
import { handleGithubLogoutRequest } from "../../../../../server/githubAuthService";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const handle = adaptRoute(handleGithubLogoutRequest);
export const POST = handle;
