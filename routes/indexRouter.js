import { Router } from "express";

export const indexRouter = Router();

// Messages
//  GET /
indexRouter.get("/", (req, res) => res.send("Route GET /"));
//  GET /messages
indexRouter.get("/messages", (req, res) => res.send("Route GET /messages"));
//  GET /messages/new
indexRouter.get("/messages/new", (req, res) => res.send("Route GET /messages/new"));
// POST /messages/new
indexRouter.post("/messages/new", (req, res) => res.send("Route POST /messages/new"));
// POST /messages/delete
indexRouter.post("/messages/delete", (req, res) => res.send("Route POST /messages/delete"));

// Membership
//  GET /membership
indexRouter.get("/membership", (req, res) => res.send("Route GET /membership"));
//  GET /admin
indexRouter.get("/admin", (req, res) => res.send("Route GET /admin"));

// Registration
//  GET /register
indexRouter.get("/register", (req, res) => res.send("Route GET /register"));
// POST /register
indexRouter.post("/register", (req, res) => res.send("Route POST /register"));

// Login
//  GET /login
indexRouter.get("/login", (req, res) => res.send("Route GET /login"));
// POST /login
indexRouter.post("/login", (req, res) => res.send("Route POST /login"));

// Logout
//  GET /logout
indexRouter.get("/logout", (req, res) => res.send("Route GET /logout"));
