require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authenticateToken = require("./middleware/authenticateToken");
const authRoutes = require("./routes/authRoutes");
const interviewRoutes = require("./routes/interviewRoutes");
const speechRoutes = require("./routes/speechRoutes");

if (!process.env.JWT_SECRET?.trim())
  throw new Error("Set JWT_SECRET before starting the API");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/", interviewRoutes);
app.use("/", authRoutes);
app.use("/", speechRoutes);
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.log(error);
  });

app.get("/", (request, response) => {
  response.send("Hello from CrackInt Backend!");
});

app.get("/about", (request, response) => {
  response.send("Welcome to CrackInt Backend!");
});

app.get("/dashboard", authenticateToken, (request, response) => {
  response.send("Welcome to Dashboard");
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log("Server listening on port", port));
