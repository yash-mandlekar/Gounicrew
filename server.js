import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import managerRoutes from "./routes/managerRoutes.js";
import shopRoutes from "./routes/shopRoutes.js";
import agentRoutes from "./routes/agentRoutes.js";
import licenseRoutes from "./routes/licenseRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { notFound, errorHandler } from "./utils/errorHandler.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/managers", managerRoutes);
app.use("/shops", shopRoutes);
app.use("/agents", agentRoutes);
app.use("/licenses", licenseRoutes);
app.use("/reports", reportRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
