import { PrismaClient } from "@prisma/client";
import { MapPin, MessageSquare, CheckCircle, Clock } from "lucide-react";

const prisma = new PrismaClient();

export default async function AdminDashboard() {
  const [locationsCount, totalComments, pendingComments] = await Promise.all([
    prisma.location.count(),
    prisma.comment.count(),
    prisma.comment.count({ where: { isApproved: false } }),
  ]);

  const recentComments = await prisma.comment.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: { location: true },
  });

  const stats = [
    { title: "Toplam Lokasyon", value: locationsCount, icon: MapPin, color: "text-blue-400", bg: "bg-blue-400/10" },
    { title: "Toplam Yorum", value: totalComments, icon: MessageSquare, color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { title: "Bekleyen Yorum", value: pendingComments, icon: Clock, color: "text-amber-400", bg: "bg-amber-400/10" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white mb-6">Genel Bakış</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 flex items-center space-x-4">
            <div className={`p-4 rounded-xl ${stat.bg}`}>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
            <div>
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-neutral-400">{stat.title}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-neutral-800">
          <h3 className="text-lg font-bold text-white">Son Yorumlar</h3>
        </div>
        <div className="divide-y divide-neutral-800">
          {recentComments.length > 0 ? (
            recentComments.map((comment) => (
              <div key={comment.id} className="p-6 flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-semibold text-white">{comment.author}</span>
                    <span className="text-neutral-500 text-sm">
                      {comment.location.name} lokasyonuna yazdı
                    </span>
                  </div>
                  <p className="text-neutral-300 text-sm">{comment.content}</p>
                </div>
                <div>
                  {comment.isApproved ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400">
                      Onaylı
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400">
                      Bekliyor
                    </span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="p-6 text-center text-neutral-500">
              Henüz yorum bulunmuyor.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
