import dbquery from "./index.js";

export async function getAllMessages() {
  const { rows } = await dbquery(`SELECT * FROM messages`);
  return rows;
}

export async function insertMessage(title, body, member_id) {
  return await dbquery(`INSERT INTO messages (title, body, member_id) VALUES ($1, $2, $3)`, [title, body, member_id]);
}

export async function getUser(username) {
  return await dbquery(`SELECT * FROM members WHERE username = $1`, [username])
};

export async function getUserById(id) {
  return await dbquery(`SELECT * FROM members WHERE id = $1`, [id])
}

export async function insertUser(username, password) {
  return await dbquery(`INSERT INTO members (username, password) VALUES ($1, $2)`, [username, password]);
}

export async function updateIsMember(id) {
  return await dbquery(`UPDATE members SET is_member = TRUE WHERE id = $1`, [id]);
}

export async function updateIsAdmin(id) {
  return await dbquery(`UPDATE members SET is_admin = TRUE WHERE id = $1`, [id]);
}
