"use server";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function submitComment(data) {
  try {
    const { locationId, author, content } = data;

    if (!locationId || !author || !content) {
      return { success: false, error: "Tüm alanları doldurunuz." };
    }

    await prisma.comment.create({
      data: {
        locationId: parseInt(locationId, 10),
        author,
        content,
        isApproved: false, // Varsayılan olarak onaysız kaydedilir
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Comment submission error:", error);
    return { success: false, error: "Bir hata oluştu." };
  }
}
