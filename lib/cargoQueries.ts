import pool from "./db";

export async function getCargo() {
  const result = await pool.query(`
    SELECT
      id,
      country,
      pieces,
      weight,
      volume
    FROM cargo_on_hand
    ORDER BY country;
  `);

  return result.rows;
}