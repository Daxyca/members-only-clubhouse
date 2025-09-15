import { body, matchedData, validationResult } from "express-validator";
import * as dbqueries from "../db/queries.js";
import bcrypt from "bcryptjs";
import passport from "passport";

export function isAuth(req, res, next) {
  if (req.isAuthenticated()) {
    next();
  } else {
    return res.status(401).render("errors/401");
  }
}

export function isMember(req, res, next) {
  if (req.isAuthenticated() && req.user.is_member) {
    next();
  } else {
    return res.status(401).render("errors/401");
  }
}

export function isAdmin(req, res, next) {
  if (req.isAuthenticated() && req.user.is_admin) {
    next();
  } else {
    return res.status(401).render("errors/401");
  }
}

export function indexGet(req, res) {
  res.render("index");
}

export async function messagesGet(req, res) {
  // Non-member View
  // Member View
  const messages = await dbqueries.getAllMessages();
  res.render("messages/index", { messages })
}

export function messagesNewGet(req, res) {
  res.render("messages/new")
}

const messageValidation = [
  body("title").trim(),
  body("body").trim()
    .isLength({ min: 10 })
    .withMessage("Message should be at least 10 characters!"),
];

export const messagesNewPost = [
  messageValidation,
  async (req, res) => {
    // Catch validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("messages/new", { errors: errors.array() });
    }
    // Pass validation
    const data = matchedData(req);
    await dbqueries.insertMessage(data.title, data.body, req.user.id);
    res.redirect("/messages");
  }
];

export async function messagesDeletePost(req, res) {
  const id = req.params.id;
  await dbqueries.deleteMessage(id);
  res.redirect("/messages");
}

export function membershipGet(req, res) {
  res.render("membership")
}

const membershipCodeValidation = [
  body("membership-code")
    .matches(process.env.MEMBERSHIP_CODE)
    .withMessage("Invalid membership code.")
];

export const membershipJoinPost = [
  membershipCodeValidation,
  async (req, res) => {
    // Catch validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("membership", { errors: errors.array() });
    }
    // Pass validation
    await dbqueries.updateIsMember(req.user.id);
    res.redirect("/messages");
  }
];

export function adminGet(req, res) {
  res.render("admin")
}

const adminCodeValidation = [
  body("admin-code")
    .matches(process.env.ADMIN_CODE)
    .withMessage("Invalid admin code.")
];

export const adminGrantPost = [
  adminCodeValidation,
  async (req, res) => {
    // Catch validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("admin", { errors: errors.array() });
    }
    // Pass validation
    await dbqueries.updateIsAdmin(req.user.id);
    res.redirect("/messages");
  }
];

export function registerGet(req, res) {
  res.render("register")
}

const registerValidation = [
  body("username").trim()
    .isLength({ min: 3 })
    .withMessage("Username must be at least 3 characters long.").bail()
    .isAlphanumeric()
    .withMessage("Username must be alphanumeric!").bail()
    .custom(async (username) => {
      const { rows } = await dbqueries.getUser(username);
      if (rows.length > 0) {
        throw new Error("Username is already taken.");
      }
      return true;
    }),
  body("password").trim()
    .isLength({ min: 6 }).bail({ level: "request"})
    .withMessage("Password must be at least 6 characters long."),
  body("confirm-password").trim()
    .custom((password, { req }) => {
      if (password !== req.body.password) {
        throw new Error("Passwords do not match.");
      }
      return true;
    }),
];

export const registerPost = [
  registerValidation,
  async (req, res) => {
    // Catch validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("register", { errors: errors.array() });
    }
    // Pass validation
    const data = matchedData(req);
    const passwordHash = await bcrypt.hash(data.password, 10);
    await dbqueries.insertUser(data.username, passwordHash);
    res.redirect("/login");
  }
];

export function loginGet(req, res) {
  res.render("login");
}

export function loginPost(req, res, next) {
  passport.authenticate('local', {
    failureRedirect: "/login",
    successRedirect: "/messages"
  })(req, res, next);
}

export function logoutGet(req, res) {
  req.logout((err) => {
    if (err) {
      console.error(err);
    }
    res.redirect("/");
  });
}
