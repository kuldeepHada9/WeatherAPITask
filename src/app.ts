import express from "express";
import analyticsRoutes from "./routes/analyticsRoutes";

const app = express();

app.use(express.json());

app.use("/", analyticsRoutes);

export default app;