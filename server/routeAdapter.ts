import { Readable } from "node:stream";
import type { ReadableStream as NodeReadableStream } from "node:stream/web";

// shortcut: bridge the existing handlers until their NestJS API replacements land.
export function adaptRoute(handler: (request: any, response: any) => unknown) {
  return async (request: Request): Promise<Response> => {
    const input = request.body
      ? Readable.fromWeb(request.body as NodeReadableStream<Uint8Array>)
      : Readable.from([]);
    Object.assign(input, {
      method: request.method,
      url: request.url,
      headers: Object.fromEntries(request.headers)
    });
    const headers = new Headers();
    let body: string | undefined;
    let ended = false;
    const output = {
      statusCode: 200,
      setHeader(name: string, value: string | number | readonly string[]) {
        headers.delete(name);
        for (const item of Array.isArray(value) ? value : [value]) headers.append(name, String(item));
      },
      end(value?: string) { body = value; ended = true; }
    };
    try {
      await handler(input, output);
      if (!ended) throw new Error("API handler did not finish its response");
      return new Response(request.method === "HEAD" ? null : body, { status: output.statusCode, headers });
    } finally {
      input.destroy();
    }
  };
}
