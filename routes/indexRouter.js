import { Router } from "express";
import * as indexController from "../controllers/indexController.js";

export const indexRouter = Router();

// Messages
indexRouter.get("/", indexController.indexGet);
indexRouter.get("/messages", indexController.messagesGet);
indexRouter.get("/messages/new", indexController.messagesNewGet);
indexRouter.post("/messages/new", indexController.messagesNewPost);
indexRouter.post("/messages/delete", indexController.messagesDeletePost);

// Membership
indexRouter.get("/membership", indexController.membershipGet);
indexRouter.post("/membership/join", indexController.membershipJoinPost);

// Admin
indexRouter.get("/admin", indexController.adminGet);
indexRouter.post("/admin/grant", indexController.adminGrantPost);

// Registration
indexRouter.get("/register", indexController.registerGet);
indexRouter.post("/register", indexController.registerPost);

// Login
indexRouter.get("/login", indexController.loginGet);
indexRouter.post("/login", indexController.loginPost);

// Logout
indexRouter.get("/logout", indexController.logoutGet);
