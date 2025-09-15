import query from "./index.js";

export async function getAllMessages() {
  const { rows } = await query("SELECT * FROM messages")
  return rows;
}

