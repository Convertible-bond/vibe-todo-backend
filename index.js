require("dotenv").config();

const dns = require("dns"); dns.setServers(["1.1.1.1", "1.0.0.1"]);

const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const todoRoutes = require("./routes/todos");

const app = express();
const PORT = process.env.PROT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/todo-backend";
const frontendPath = path.resolve(
  __dirname,
  "../todo-firebase"
);

app.use(cors());
app.use(express.json());
app.use(express.static(frontendPath));
app.use("/todos", todoRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("\uC5F0\uACB0 \uC131\uACF5");

    app.listen(PORT, () => {
      console.log(`\uC11C\uBC84\uAC00 \uD3EC\uD2B8 ${PORT}\uBC88\uC5D0\uC11C \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4.`);
    });
  } catch (error) {
    console.error("MongoDB \uC5F0\uACB0 \uC2E4\uD328:", error.message);
    process.exit(1);
  }
}

startServer();
