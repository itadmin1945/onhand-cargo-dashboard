export interface ETLRun {
  id: number;
  started_at: string;
  completed_at: string | null;
  status: "running" | "success" | "failed";
  rows_processed: number | null;
  error_message: string | null;
}
