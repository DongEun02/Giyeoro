import { HttpException, Injectable, Logger, OnApplicationShutdown } from "@nestjs/common";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { listWorkspaceItems, upsertWorkspaceUser } from "../../../../packages/workspace/items.js";
import { enforceVerifiedPostgresTls } from "../../../../packages/workspace/postgresUrl.js";
import { readSessionUser } from "../../../../packages/workspace/session.js";

@Injectable()
export class WorkspaceService implements OnApplicationShutdown {
  private readonly logger = new Logger(WorkspaceService.name);
  private pool?: Pool;

  async list(cookie: string | undefined) {
    const secret = process.env.AUTH_SESSION_SECRET?.trim() || "";
    const user = secret.length >= 32 ? readSessionUser(cookie, secret) : null;
    if (!user) {
      throw new HttpException({ error: "GitHub 로그인이 필요합니다." }, 401);
    }

    const databaseUrl = process.env.DATABASE_URL?.trim();
    if (!databaseUrl) {
      throw new HttpException({ error: "데이터베이스가 연결되지 않았습니다." }, 503);
    }

    try {
      this.pool ??= new Pool({
        connectionString: enforceVerifiedPostgresTls(databaseUrl),
        max: 5,
        idleTimeoutMillis: 20_000,
        connectionTimeoutMillis: 10_000
      }).on("error", () => this.logger.warn("Idle workspace database connection lost"));
      const database = drizzle({ client: this.pool });
      await upsertWorkspaceUser(database, user);
      return { items: await listWorkspaceItems(database, user.id) };
    } catch {
      this.logger.error("Workspace list query failed");
      throw new HttpException({ error: "작업 목록을 처리하지 못했습니다." }, 500);
    }
  }

  async onApplicationShutdown() {
    await this.pool?.end();
  }
}
