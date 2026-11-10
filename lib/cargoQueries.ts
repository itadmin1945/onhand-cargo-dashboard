import pool from "./db";

export async function getCargo() {
  const result = await pool.query(`
    SELECT
      id,
      country,
      pieces,
      weight,
      volume,
      modes_of_transportation
    FROM cargo_on_hand
    ORDER BY country;
  `);

  return result.rows;
}