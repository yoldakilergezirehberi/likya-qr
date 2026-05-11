"use client";

import { useState } from "react";
import { saveLocation } from "@/app/actions/adminActions";
import { useRouter } from "next/navigation";

export default function LocationFormClient({ initialData }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    id: initialData?.id || "",
    name: initialData?.name || "",
    district: initialData?.district || "",
    latitude: initialData?.latitude || "",
    longitude: initialData?.longitude || "",
    youtubeId: initialData?.youtubeId || "",
    altitude: initialData?.altitude || 0,
    description: initialData?.description || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await saveLocation(formData);
    setLoading(false);
    router.push("/admin/locations");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-neutral-400 mb-1">Lokasyon Adı</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 text-white transition-all"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-neutral-400 mb-1">İlçe</label>
        <input
          type="text"
          name="district"
          value={formData.district}
          onChange={handleChange}
          required
          className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 text-white transition-all"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-400 mb-1">Enlem (Latitude)</label>
          <input
            type="number"
            step="any"
            name="latitude"
            value={formData.latitude}
            onChange={handleChange}
            required
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 text-white transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-400 mb-1">Boylam (Longitude)</label>
          <input
            type="number"
            step="any"
            name="longitude"
            value={formData.longitude}
            onChange={handleChange}
            required
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 text-white transition-all"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-400 mb-1">Rakım (m)</label>
          <input
            type="number"
            name="altitude"
            value={formData.altitude}
            onChange={handleChange}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 text-white transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-400 mb-1">YouTube Video ID (Linkin sonu)</label>
          <input
            type="text"
            name="youtubeId"
            value={formData.youtubeId}
            onChange={handleChange}
            required
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 text-white transition-all"
            placeholder="Örn: dQw4w9WgXcQ"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-neutral-400 mb-1">Açıklama (Opsiyonel)</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 text-white transition-all resize-none"
        ></textarea>
      </div>
      <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-800">
        <button
          type="button"
          onClick={() => router.push("/admin/locations")}
          className="px-6 py-3 rounded-xl text-neutral-400 hover:text-white transition-colors"
        >
          İptal
        </button>
        <button
          type="submit"
          disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-lg disabled:opacity-50"
        >
          {loading ? "Kaydediliyor..." : "Kaydet"}
        </button>
      </div>
    </form>
  );
}
