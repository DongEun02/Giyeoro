import { createHmac, timingSafeEqual } from "node:crypto";

export type GithubUser = {
  id: number;
  login: string;
  name: string;
  avatarUrl: string;
  profileUrl: string;
};

export type SessionPayload = GithubUser & {
  expiresAt: number;
};

export const SESSION_COOKIE = "giyeoro_session";

export const parseCookies = (cookieHeader = "") => {
  return Object.fromEntries(cookieHeader.split(";").flatMap(entry => {
    const separatorIndex = entry.indexOf("=");
    if (separatorIndex < 0) return [];
    const key = entry.slice(0, separatorIndex).trim();
    const value = entry.slice(separatorIndex + 1).trim();
    if (!key) return [];
    try {
      return [[key, decodeURIComponent(value)]];
    } catch {
      return [];
    }
  }));
};

export const signPayload = (payload: unknown, secret: string, purpose: string) => {
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = createHmac("sha256", secret)
    .update(`${purpose}.${encodedPayload}`)
    .digest("base64url");
  return `${encodedPayload}.${signature}`;
};

export const verifyPayload = <T>(token: string, secret: string, purpose: string): T | null => {
  const [encodedPayload, providedSignature, ...rest] = token.split(".");
  if (!encodedPayload || !providedSignature || rest.length > 0) return null;

  const expectedSignature = createHmac("sha256", secret)
    .update(`${purpose}.${encodedPayload}`)
    .digest("base64url");
  const provided = Buffer.from(providedSignature);
  const expected = Buffer.from(expectedSignature);
  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) return null;

  try {
    return JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
};

export const readSessionUser = (cookieHeader: string | undefined, sessionSecret: string): GithubUser | null => {
  const session = verifyPayload<SessionPayload>(parseCookies(cookieHeader)[SESSION_COOKIE] || "", sessionSecret, "session");
  if (
    !session
    || session.expiresAt < Date.now()
    || !Number.isInteger(session.id)
    || !/^[A-Za-z0-9-]{1,39}$/.test(session.login)
  ) return null;

  const { expiresAt: _expiresAt, ...user } = session;
  return user;
};
