import { Pool } from "pg";

export const pgPool = new Pool({
  host: "localhost",
  user: process.env.DATABASE_USERNAME,
  database: process.env.DATABASE_NAME,
  password: process.env.DATABASE_PASSWORD,
  port: 5432 
});

export default async function query(queryStr, params) {
  console.log("DB Query:", queryStr);
  const queryResponse = await pgPool.query(queryStr, params);
  return queryResponse;
}
