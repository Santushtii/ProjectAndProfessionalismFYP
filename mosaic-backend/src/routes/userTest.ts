import { Router } from "express";
import { prisma } from "../prisma/client";

const router = Router();

router.get("/users", async (req, res) => {

  const users =
    await prisma.user.findMany();

  res.json(users);

});

export default router;