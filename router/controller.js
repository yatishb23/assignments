const express = require("express");
const router = express.Router();

router.get("/loginpage", (req, res) => {
  res.redirect("http://localhost:8080/assignment/login.html");
});

router.get("/registerpage", (req, res) => {
  res.redirect("http://localhost:8080/assignment/register.html");
});

module.exports = router;