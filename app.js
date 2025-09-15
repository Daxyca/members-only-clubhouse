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

// Middlewares
app.use(express.urlencoded({ extended: true }));

// Static Assets
app.use(express.static(assetsPath));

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
