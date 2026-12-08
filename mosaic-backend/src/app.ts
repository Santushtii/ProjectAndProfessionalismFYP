import cors from "cors";
import express from "express";

import authRoutes from "./routes/authRoutes";
import loginRoutes from "./routes/loginRoutes";
import userTest from "./routes/userTest";

const app = express();

app.use(cors());
app.use(express.json());
app.use(userTest);
app.use(authRoutes);
app.use(loginRoutes);

app.get("/", (req, res) => {
  res.send("Mosaic API Running");
});

export default app;