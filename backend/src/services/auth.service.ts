import { JwtPayload } from "@/types";
import { Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma";
import { generateRoleId } from "../lib/utils.ts";

const TOKEN_EXPIRY = "7d";

export const authService = {
  async register(data: {
    email: string;
    password: string;
    role: Role;
    profileData: any;
  }) {
    const { email, password, role, profileData } = data;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) throw new Error("User already exists");

    const hashedPassword = await bcrypt.hash(password, 12);
    const roleId = generateRoleId(role as Role);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role,
        ...(role === "STUDENT" && {
          student: { create: { studentId: roleId, ...profileData } },
        }),
        ...(role === "FACULTY" && {
          faculty: { create: { employeeId: roleId, ...profileData } },
        }),
        ...(role === "ADMIN" && {
          admin: { create: { adminId: roleId, ...profileData } },
        }),
      },
      include: {
        student: true,
        faculty: true,
        admin: true,
      },
    });

    return user;
  },

  async login(id: string, password: string, role: string) {
    // const user = await prisma.user.findUnique({
    //   where: { id: id },
    //   include: { student: true, faculty: true, admin: true },
    // });

    let user;

    switch (role) {
      case "STUDENT":
        user = await prisma.student.findUnique({
          where: {
            studentId: id,
          },
          include: {
            user: true,
          },
        });
        break;
      case "ADMIN":
        user = await prisma.admin.findUnique({
          where: {
            adminId: id,
          },
          include: {
            user: true,
          },
        });
        break;
      case "FACULTY":
        user = await prisma.faculty.findUnique({
          where: {
            employeeId: id,
          },
          include: {
            user: true,
          },
        });
        break;
    }

    if (!user || !(await bcrypt.compare(password, user.user.password))) {
      throw new Error("Invalid credentials");
    }

    if (!user.user.isActive) throw new Error("Account is deactivated");

    const payload: JwtPayload = {
      userId: user.id,
      email: user.user.email,
      role: user.user.role,
    };
    const token = jwt.sign(payload, process.env.JWT_ACCESS_SECRET!, {
      expiresIn: "1d",
    });

    // // Update last login
    // TODO : fix: operation failed because it depends on one or more records that were required but not found.
    // await prisma.user.update({
    //   where: { id: user.id },
    //   data: { lastLogin: new Date() },
    // });

    return {
      token,
      user: { ...user, password: null },
    };
  },
};
