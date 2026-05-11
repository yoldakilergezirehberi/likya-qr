"use server";

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { createSession, deleteSession } from "@/lib/session";

const prisma = new PrismaClient();

export async function login(username, password) {
  try {
    const admin = await prisma.admin.findUnique({
      where: { username },
    });

    if (!admin) {
      return { success: false, error: "Kullanıcı adı veya şifre hatalı" };
    }

    const isValid = await bcrypt.compare(password, admin.passwordHash);

    if (!isValid) {
      return { success: false, error: "Kullanıcı adı veya şifre hatalı" };
    }

    await createSession(admin.id);
    return { success: true };
  } catch (error) {
    return { success: false, error: "Bir hata oluştu" };
  }
}

export async function logout() {
  await deleteSession();
  return { success: true };
}
