const express = require("express");
require("dotenv").config();
const router = require("./router/pages");
const controller = require("./router/controller");
const app = express();

const cors = require("cors");
app.use(cors({
  origin: "http://localhost:8080",
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());
app.use("/api", router);
app.use("/api",controller)

app.get("/", (req, res) => {
  res.redirect("http://localhost:8080/assignment/index.html");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
