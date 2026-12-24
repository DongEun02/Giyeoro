import { sql } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import type { GithubUser } from "./session.js";

type Database = NodePgDatabase<Record<string, never>>;

export type WorkspaceStatus = "interested" | "in_progress" | "completed";
export type WorkspaceKind = "issue" | "translation" | "pull_request";

export type WorkspaceItem = {
  id: string;
  kind: WorkspaceKind;
  status: WorkspaceStatus;
  repo: string;
  title: string;
  summary: string;
  difficulty: string;
  workType: string;
  languageTags: string[];
  savedAt: string;
  updatedAt: string;
  url?: string;
  data: Record<string, unknown>;
};

type WorkspaceRow = {
  item_id: string;
  kind: WorkspaceKind;
  status: WorkspaceStatus;
  repo: string;
  title: string;
  summary: string;
  difficulty: string;
  work_type: string;
  language_tags: unknown;
  saved_at: Date | string;
  updated_at: Date | string;
  url: string | null;
  data: unknown;
};

const mapRow = (row: WorkspaceRow): WorkspaceItem => ({
  id: row.item_id,
  kind: row.kind,
  status: row.status,
  repo: row.repo,
  title: row.title,
  summary: row.summary,
  difficulty: row.difficulty,
  workType: row.work_type,
  languageTags: Array.isArray(row.language_tags) ? row.language_tags.filter(tag => typeof tag === "string") : [],
  savedAt: new Date(row.saved_at).toISOString(),
  updatedAt: new Date(row.updated_at).toISOString(),
  ...(row.url ? { url: row.url } : {}),
  data: row.data && typeof row.data === "object" && !Array.isArray(row.data)
    ? row.data as Record<string, unknown>
    : {}
});

export const upsertWorkspaceUser = async (database: Database, user: GithubUser) => {
  await database.execute(sql`
    INSERT INTO users (github_id, github_login, name, avatar_url, profile_url)
    VALUES (${user.id}, ${user.login}, ${user.name}, ${user.avatarUrl}, ${user.profileUrl})
    ON CONFLICT (github_id) DO UPDATE SET
      github_login = EXCLUDED.github_login,
      name = EXCLUDED.name,
      avatar_url = EXCLUDED.avatar_url,
      profile_url = EXCLUDED.profile_url,
      updated_at = NOW()
  `);
};

export const listWorkspaceItems = async (database: Database, userId: number) => {
  const result = await database.execute<WorkspaceRow>(sql`
    SELECT item_id, kind, status, repo, title, summary, difficulty, work_type,
      language_tags, saved_at, updated_at, url, data
    FROM workspace_items
    WHERE user_id = ${userId}
    ORDER BY updated_at DESC
  `);
  return result.rows.map(mapRow);
};
