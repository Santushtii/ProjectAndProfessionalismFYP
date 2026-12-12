import bcrypt from "bcrypt";
import { Request, Response } from "express";

import { prisma } from "../prisma/client";

export const login = async (
  req: Request,
  res: Response
) => {

  try {
    console.log("LOGIN ENDPOINT HIT");


    const {
      phone,
      password,
    } = req.body;

    const user =
      await prisma.user.findUnique({
        where: {
          phone,
        },
      });

    if (!user) {

      return res.status(400).json({
        message:
          "No account found with this phone number.",
      });

    }

    const passwordValid =
      await bcrypt.compare(
        password,
        user.passwordHash
      );

    if (!passwordValid) {

      return res.status(400).json({
        message:
          "Incorrect password.",
      });

    }

    return res.status(200).json({
      message: "Login successful.",
      user,
    });

  } catch (error: any) {

  console.error("LOGIN ERROR:");
  console.error(error);

  return res.status(500).json({
    message: error.message,
  });

}

};