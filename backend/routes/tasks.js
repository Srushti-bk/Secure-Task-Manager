const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();
const tasks = [];

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.sendStatus(401);

  try {
    jwt.verify(token, "secret123");
    next();
  } catch {
    res.sendStatus(403);
  }
};

router.get("/", auth, (req, res) => {
  res.json(tasks);
});

router.post("/", auth, (req, res) => {
  const task = { id: Date.now(), title: req.body.title };
  tasks.push(task);
  res.json(task);
});

module.exports = router;
