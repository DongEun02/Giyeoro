import { adaptRoute } from "../../../../../server/routeAdapter";
import { handleGithubSessionRequest } from "../../../../../server/githubAuthService";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const handle = adaptRoute(handleGithubSessionRequest);
export const GET = handle;
