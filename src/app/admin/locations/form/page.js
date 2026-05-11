import { PrismaClient } from "@prisma/client";
import LocationFormClient from "./LocationFormClient"; // Client component

const prisma = new PrismaClient();

export default async function LocationFormPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const id = resolvedSearchParams?.id;
  let location = null;

  if (id) {
    location = await prisma.location.findUnique({
      where: { id: parseInt(id, 10) },
    });
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-white">
        {location ? "Lokasyon Düzenle" : "Yeni Lokasyon Ekle"}
      </h2>
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
        <LocationFormClient initialData={location} />
      </div>
    </div>
  );
}
