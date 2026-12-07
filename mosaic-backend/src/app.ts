import cors from "cors";
import express from "express";

import authRoutes from "./routes/authRoutes";
import userTest from "./routes/userTest";

const app = express();

app.use(cors());

app.use(express.json());

app.use(userTest);

app.use(authRoutes);

app.get("/", (req, res) => {
  res.send("Mosaic API Running");
});

export default app;