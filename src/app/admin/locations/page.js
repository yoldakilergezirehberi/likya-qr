import { PrismaClient } from "@prisma/client";
import Link from "next/link";
import LocationRow from "./LocationRow";
import { Plus } from "lucide-react";

const prisma = new PrismaClient();

export default async function AdminLocations() {
  const locations = await prisma.location.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Lokasyon Yönetimi</h2>
        <Link
          href="/admin/locations/form"
          className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl transition-colors shadow-lg shadow-emerald-900/20"
        >
          <Plus className="w-5 h-5" />
          <span>Yeni Lokasyon</span>
        </Link>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm text-neutral-400">
          <thead className="bg-neutral-950/50 text-xs uppercase font-semibold text-neutral-500">
            <tr>
              <th className="px-6 py-4">ID / Numara</th>
              <th className="px-6 py-4">İsim</th>
              <th className="px-6 py-4">İlçe</th>
              <th className="px-6 py-4">Rakım (m)</th>
              <th className="px-6 py-4 text-right">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800">
            {locations.length > 0 ? (
              locations.map((location) => (
                <LocationRow key={location.id} location={location} />
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-neutral-500">
                  Henüz lokasyon eklenmemiş.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
