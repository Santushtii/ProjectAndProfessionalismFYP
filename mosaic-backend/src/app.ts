import cors from "cors";
import express from "express";
import userTest from "./routes/userTest";

const app = express();

app.use(cors());
app.use(userTest);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Mosaic API Running");
});

export default app;