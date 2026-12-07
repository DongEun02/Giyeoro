function notFound() {
  return Response.json({ error: "API를 찾을 수 없습니다." }, { status: 404 });
}

export const GET = notFound;
export const POST = notFound;
export const PUT = notFound;
export const PATCH = notFound;
export const DELETE = notFound;
