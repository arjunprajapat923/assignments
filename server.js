require("dotenv").config();
const express = require("express");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");

const errorHandler = require("./middleware/errorHandler");

const app = express();


// connect database
connectDB();

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api", taskRoutes);

app.use(errorHandler);

app.listen(process.env.Port, () => {
  console.log("Server running on port 5000");
});