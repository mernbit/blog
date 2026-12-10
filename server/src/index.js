const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
const PORT = process.env.PORT || 3000
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5500",
  }),
);

app.get("/", (req, res) => {
  res.send("System is online");
});

app.listen(PORT, () => {
  console.log(`Server is online at http://localhost:${PORT}`);
});

module.exports = app;
