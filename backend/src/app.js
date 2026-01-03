const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const taskRoutes = require("./routes/task.routes");
const app = express();
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use("/api/v1/tasks", taskRoutes);
app.use((err, req, res, next) => {
    req.status(500).json({ message: "err.message" });
});

app.use("/api/v1/auth", authRoutes);


module.exports = app;
