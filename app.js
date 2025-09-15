import "dotenv/config";
import express from "express";
import path from "path";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import passport from "passport";
import { pgPool } from "./db/index.js";
import { indexRouter } from "./routes/indexRouter.js";

const app = express();
const __dirname = process.cwd();
const assetsPath = path.join(__dirname, "public")
const pgSession = connectPgSimple(session);
const sessionStore = new pgSession({
  pool : pgPool,
  tableName : "session",
  createTableIfMissing: true
});

// Settings
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Middlewares
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.FOO_COOKIE_SECRET,
  resave: false,
  saveUninitialized: true,
  store: sessionStore,
  cookie: { maxAge: 30 * 24 * 60 * 60 * 1000 }
}));

// Static Assets
app.use(express.static("public"));

// Authentication
import "./config/passport.js";
app.use(passport.session());
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});

// Routes
app.use(indexRouter);

// Page Not Found
app.get("/*path", (req, res) => {
  res.status(404).send("Page not found.")
});

// Error Handlers
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).send("Some error happened in the server...")
})

// Server
const PORT = 3000;
app.listen(PORT, (err) => {
  if (err) {
    console.error(err)
  }
  console.log("Members only odin server running at port", PORT);
});
