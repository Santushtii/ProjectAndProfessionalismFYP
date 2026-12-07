import bcrypt from "bcrypt";
import { Request, Response } from "express";

import { prisma } from "../prisma/client";

export const register = async (
  req: Request,
  res: Response
) => {console.log(req.body);
  try {
    const {
      name,
      dob,
      phone,
      password,
      preference,
    } = req.body;

    const passwordHash =
      await bcrypt.hash(password, 10);

    const user =
      await prisma.user.create({
        data: {
          name,
          dob,
          phone,
          passwordHash,
          preference,
        },
      });

    res.status(201).json(user);

    } catch (error: any) {

  console.error("REGISTER ERROR:", error);

    res.status(500).json({
        message: error.message,
    });

    }
};