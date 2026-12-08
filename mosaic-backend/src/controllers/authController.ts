import bcrypt from "bcrypt";
import { Request, Response } from "express";

import { prisma } from "../prisma/client";

export const register = async (
  req: Request,
  res: Response
) => {

  try {

    const {
      name,
      dob,
      phone,
      password,
      preference,
    } = req.body;

    const existingUser =
      await prisma.user.findUnique({
        where: {
          phone,
        },
      });

    if (existingUser) {

      return res.status(400).json({
        message:
          "This phone number is already registered.",
      });

    }

    const passwordHash =
      await bcrypt.hash(
        password,
        10
      );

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

    res.status(201).json({
      message:
        "Account created successfully.",
      user,
    });

  } catch (error: any) {

    console.error(error);

    res.status(500).json({
      message:
        "Registration failed.",
    });

  }
};