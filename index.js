import express from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import { registerValidation } from "./validations/auth.js";
import { validationResult } from "express-validator";

mongoose
  .connect(
    "#"
  )
  .then(() => {
    console.log("DB OK!");
  })
  .catch((err) => {
    console.log("DB error", err);
  });

const app = express();
const port = 4444;

app.use(express.json());

app.post("/auth/register", registerValidation, (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json(errors.array());
  }

  res.json({
    success: true,
  });
});

app.listen(port, (err) => {
  if (err) {
    return console.log(err);
  }

  console.log("Server OK");
});
