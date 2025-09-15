import express from "express";
import path from "path";
import "dotenv/config";
import { indexRouter } from "./routes/indexRouter.js";

const app = express();
const __dirname = process.cwd();
const assetsPath = path.join(__dirname, "public")

// Settings
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Routes
app.use(indexRouter);

// Server
const PORT = 3000;
app.listen(PORT, (err) => {
  if (err) {
    console.error(err)
  }
  console.log("Members only odin server running at port", PORT);
});
