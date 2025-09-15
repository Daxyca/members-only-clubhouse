import { getAllMessages } from "../db/queries.js";

export function indexGet(req, res) {
  res.render("index");
}

export async function messagesGet(req, res) {
  const messages = await getAllMessages();
  res.render("messages/index", { messages })
}

export function messagesNewGet(req, res) {
  res.render("messages/new")
}

export function messagesNewPost(req, res) {
  
}

export function messagesDeletePost(req, res) {
  
}

export function membershipGet(req, res) {
  res.render("membership")
}

export function membershipJoinPost(req, res) {
  
}

export function adminGet(req, res) {
  res.render("admin")
}

export function adminGrantPost(req, res) {
  
}

export function registerGet(req, res) {
  res.render("register")
}

export function registerPost(req, res) {
  
}

export function loginGet(req, res) {
  res.render("login")
}

export function loginPost(req, res) {
  
}

export function logoutGet(req, res) {
  res.redirect("/")
}
