import express from "express";
import { indexRouter } from "./routes/indexRouter.js";

const app = express();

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
