const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const testRoutes = require("./routes/testRoutes");
const dealRoutes = require("./routes/dealRoutes");
const claimRoutes = require("./routes/claimRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);

app.use("/test", testRoutes);
app.use("/deals", dealRoutes);
app.use("/claims", claimRoutes);
app.use("/users", userRoutes);
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

module.exports = app;
