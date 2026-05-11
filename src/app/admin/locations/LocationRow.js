"use client";

import { deleteLocation } from "@/app/actions/adminActions";
import { Edit2, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function LocationRow({ location }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (confirm("Bu lokasyonu silmek istediğinize emin misiniz? Buna bağlı tüm yorumlar da silinecektir!")) {
      setLoading(true);
      await deleteLocation(location.id);
      setLoading(false);
    }
  };

  return (
    <tr className="hover:bg-neutral-800/50 transition-colors">
      <td className="px-6 py-4 font-medium text-emerald-400">
        #{location.id}
      </td>
      <td className="px-6 py-4 text-white font-medium">{location.name}</td>
      <td className="px-6 py-4">{location.district}</td>
      <td className="px-6 py-4">{location.altitude}</td>
      <td className="px-6 py-4 text-right space-x-2 flex justify-end">
        <Link
          href={`/admin/locations/form?id=${location.id}`}
          className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors block"
          title="Düzenle"
        >
          <Edit2 className="w-5 h-5" />
        </Link>
        <button
          onClick={handleDelete}
          disabled={loading}
          title="Sil"
          className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors disabled:opacity-50"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </td>
    </tr>
  );
}
