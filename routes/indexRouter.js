import { Router } from "express";
import * as indexController from "../controllers/indexController.js";

export const indexRouter = Router();

/**
* ---------- PUBLIC ----------
*/
// Messages
indexRouter.get("/", indexController.indexGet);
indexRouter.get("/messages", indexController.messagesGet);

// Registration
indexRouter.get("/register", indexController.registerGet);
indexRouter.post("/register", indexController.registerPost);

// Login
indexRouter.get("/login", indexController.loginGet);
indexRouter.post("/login", indexController.loginPost);

/**
* ---------- USERS ----------
*/
indexRouter.use(indexController.isAuth)

// Messages
indexRouter.get("/messages/new", indexController.messagesNewGet);
indexRouter.post("/messages/new", indexController.messagesNewPost);

// Membership
indexRouter.get("/membership", indexController.membershipGet);
indexRouter.post("/membership", indexController.membershipJoinPost);

// Admin
indexRouter.get("/admin", indexController.adminGet);
indexRouter.post("/admin", indexController.adminGrantPost);

// Logout
indexRouter.get("/logout", indexController.logoutGet);

/**
* ---------- ADMIN ----------
*/
indexRouter.use(indexController.isAdmin)

// Messages
indexRouter.post("/messages/:id/delete", indexController.messagesDeletePost);
