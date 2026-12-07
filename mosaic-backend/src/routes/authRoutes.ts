import { Router } from "express";

import { register } from "../controllers/authController";

const router = Router();

router.post(
  "/api/auth/register",
  register
);

export default router;