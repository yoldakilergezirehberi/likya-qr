"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/session";

const prisma = new PrismaClient();

async function checkAuth() {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");
}

// Comments Actions
export async function approveComment(id) {
  await checkAuth();
  await prisma.comment.update({
    where: { id },
    data: { isApproved: true },
  });
  revalidatePath("/admin/comments");
  revalidatePath("/[id]");
  return { success: true };
}

export async function deleteComment(id) {
  await checkAuth();
  await prisma.comment.delete({
    where: { id },
  });
  revalidatePath("/admin/comments");
  revalidatePath("/[id]");
  return { success: true };
}

// Locations Actions
export async function deleteLocation(id) {
  await checkAuth();
  await prisma.location.delete({
    where: { id },
  });
  revalidatePath("/admin/locations");
  return { success: true };
}

export async function saveLocation(data) {
  await checkAuth();
  const { id, name, district, latitude, longitude, youtubeId, altitude, description } = data;
  
  if (id) {
    await prisma.location.update({
      where: { id: parseInt(id, 10) },
      data: {
        name,
        district,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        youtubeId,
        altitude: parseInt(altitude, 10) || 0,
        description,
      },
    });
  } else {
    await prisma.location.create({
      data: {
        name,
        district,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        youtubeId,
        altitude: parseInt(altitude, 10) || 0,
        description,
      },
    });
  }
  
  revalidatePath("/admin/locations");
  return { success: true };
}
