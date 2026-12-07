import { adaptRoute } from "../../../../../../server/routeAdapter";
import { handleGithubAuthCallbackRequest } from "../../../../../../server/githubAuthService";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const handle = adaptRoute(handleGithubAuthCallbackRequest);
export const GET = handle;
