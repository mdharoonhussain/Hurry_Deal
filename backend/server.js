const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const dotenv = require("dotenv");
const { connectDB } = require("./config/database");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const adminRoutes = require("./routes/adminRoutes");
const { seedAdmin } = require("./controllers/authController");

dotenv.config({ path: `${__dirname}/.env` });

const app = express();

const origins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(express.json());
app.use(
  cors({
    origin: origins.length ? origins : "*",
    credentials: true,
  })
);
app.use(helmet());
app.use(morgan("dev"));

connectDB();
seedAdmin().catch((err) => console.error("Admin seed failed", err));

app.get("/", (_req, res) => {
  res.send("HurryDeal Backend is running.");
});

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);

// Global error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ message: err.message || "Server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`HurryDeal server running on port ${PORT}`));
