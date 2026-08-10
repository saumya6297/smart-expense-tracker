const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Routes import
const userRoutes = require("./routes/userRoutes");
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

// ✅ Database connect
connectDB();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ❗ IMPORTANT: ALL USER ROUTES
app.use("/api/users", userRoutes);

// ❗ EXPENSE ROUTES
app.use("/api/expenses", expenseRoutes);

// ❗ 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route Not Found" });
});

// ❗ Error handler
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

// Server start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});