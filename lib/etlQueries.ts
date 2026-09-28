import pool from "./db";
import { ETLRun } from "@/types/etl";

export async function getETLStatus(): Promise<ETLRun | null> {
  const result = await pool.query<ETLRun>(`
    SELECT
      id,
      started_at,
      completed_at,
      status,
      rows_processed,
      error_message
    FROM etl_runs
    ORDER BY started_at DESC
    LIMIT 1;
  `);

  return result.rows[0] ?? null;
}
