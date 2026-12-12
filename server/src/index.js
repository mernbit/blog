const express = require("express");
const app = express();
const cors = require("cors");
const connectDB = require("./db/db.js");
const routes = require("./routes/routes.js");
require("dotenv").config();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(
  cors({
    origin: "*",
  }),
);

connectDB();

// Routes
routes(app);

app.get("/", (req, res) => {
  res.send("System is online");
});

app.listen(PORT, () => {
  console.log(`Server is online at http://localhost:${PORT}`);
});

module.exports = app;
