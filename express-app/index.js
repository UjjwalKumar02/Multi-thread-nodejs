import express from "express";

export const app = express();

app.get("/pid", (req, res) => {
  res.send(process.pid);
});
