import { parseCookies, SESSION_COOKIE } from "../../../packages/workspace/session.js";

const responseHeaders = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff"
};

const loopbackHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);

export async function proxyWorkspaceList(request: Request, apiOrigin: string): Promise<Response> {
  const cookie = parseCookies(request.headers.get("cookie") || "")[SESSION_COOKIE];
  if (!cookie) {
    return Response.json({ error: "GitHub 로그인이 필요합니다." }, { status: 401, headers: responseHeaders });
  }

  try {
    const origin = new URL(apiOrigin);
    const isLocalHttp = origin.protocol === "http:" && loopbackHosts.has(origin.hostname);
    if (
      (!isLocalHttp && origin.protocol !== "https:")
      || origin.username || origin.password
      || origin.pathname !== "/" || origin.search || origin.hash
    ) {
      throw new Error("Invalid workspace API origin");
    }

    const upstream = await fetch(new URL("/workspace", origin), {
      headers: { cookie: `${SESSION_COOKIE}=${encodeURIComponent(cookie)}` },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(15_000)])
    });
    if (![200, 401, 500, 503].includes(upstream.status)) {
      throw new Error("Unexpected workspace API status");
    }

    return Response.json(await upstream.json(), { status: upstream.status, headers: responseHeaders });
  } catch {
    return Response.json({ error: "작업 목록 서버에 연결하지 못했습니다." }, { status: 502, headers: responseHeaders });
  }
}
