import { GET, POST } from "../../src/app/api/workspace/route";

jest.mock("../../server/routeAdapter", () => ({
  adaptRoute: jest.fn(() => () => Promise.resolve(new Response("legacy")))
}));

jest.mock("../../server/workspaceApiService", () => ({
  handleWorkspaceApiRequest: jest.fn()
}));

const workspaceUrl = "http://localhost/api/workspace";
const apiOrigin = "http://127.0.0.1:3001";
const workspaceRequest = (path = workspaceUrl, cookie = "giyeoro_session=test-session; unrelated=private") =>
  new Request(path, { headers: { cookie } });

const initialApiOrigin = process.env.WORKSPACE_API_URL;

afterEach(() => {
  if (initialApiOrigin === undefined) delete process.env.WORKSPACE_API_URL;
  else process.env.WORKSPACE_API_URL = initialApiOrigin;
  jest.restoreAllMocks();
});

test("설정한 NestJS 주소로 기여 목록 GET과 세션 쿠키만 전달한다", async () => {
  process.env.WORKSPACE_API_URL = apiOrigin;
  const upstreamFetch = jest.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ items: [] }));

  const response = await GET(workspaceRequest());

  expect(upstreamFetch).toHaveBeenCalledTimes(1);
  expect(upstreamFetch).toHaveBeenCalledWith(new URL("/workspace", apiOrigin), expect.objectContaining({
    headers: { cookie: "giyeoro_session=test-session" },
    cache: "no-store",
    redirect: "error"
  }));
  expect(response.headers.get("cache-control")).toBe("no-store");
  await expect(response.json()).resolves.toEqual({ items: [] });
});

test("쿠키가 없는 요청은 NestJS에 전달하지 않고 401을 반환한다", async () => {
  process.env.WORKSPACE_API_URL = apiOrigin;
  const upstreamFetch = jest.spyOn(globalThis, "fetch");

  expect((await GET(workspaceRequest(workspaceUrl, "unrelated=private"))).status).toBe(401);
  expect(upstreamFetch).not.toHaveBeenCalled();
});

test("operation GET, 쓰기 요청과 NestJS 설정이 없는 요청은 기존 핸들러를 사용한다", async () => {
  process.env.WORKSPACE_API_URL = apiOrigin;
  const upstreamFetch = jest.spyOn(globalThis, "fetch");

  for (const operation of ["sync-pull-requests", "portfolio", "portfolio-snapshot", "pull-request"]) {
    await expect((await GET(workspaceRequest(`${workspaceUrl}?operation=${operation}`))).text()).resolves.toBe("legacy");
  }
  const writeResponse = await POST(new Request(workspaceUrl, { method: "POST" }));
  await expect(writeResponse.text()).resolves.toBe("legacy");

  delete process.env.WORKSPACE_API_URL;
  await expect((await GET(workspaceRequest())).text()).resolves.toBe("legacy");
  expect(upstreamFetch).not.toHaveBeenCalled();
});

test("NestJS 인증 오류는 유지하고 전송 실패는 502로 응답한다", async () => {
  process.env.WORKSPACE_API_URL = apiOrigin;
  jest.spyOn(globalThis, "fetch")
    .mockResolvedValueOnce(Response.json({ error: "GitHub 로그인이 필요합니다." }, { status: 401 }))
    .mockRejectedValueOnce(new TypeError("fetch failed"));

  expect((await GET(workspaceRequest())).status).toBe(401);
  expect((await GET(workspaceRequest())).status).toBe(502);
});

test("원격 평문 HTTP 주소로 세션을 보내지 않는다", async () => {
  process.env.WORKSPACE_API_URL = "http://api.example.com";
  const upstreamFetch = jest.spyOn(globalThis, "fetch");

  expect((await GET(workspaceRequest())).status).toBe(502);
  expect(upstreamFetch).not.toHaveBeenCalled();
});
