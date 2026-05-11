import { PrismaClient } from "@prisma/client";
import CommentRow from "./CommentRow"; // We'll create this client component

const prisma = new PrismaClient();

export default async function AdminComments() {
  const comments = await prisma.comment.findMany({
    orderBy: { createdAt: "desc" },
    include: { location: true },
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Yorum Yönetimi</h2>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm text-neutral-400">
          <thead className="bg-neutral-950/50 text-xs uppercase font-semibold text-neutral-500">
            <tr>
              <th className="px-6 py-4">Durum</th>
              <th className="px-6 py-4">Yazar</th>
              <th className="px-6 py-4">Yorum</th>
              <th className="px-6 py-4">Lokasyon</th>
              <th className="px-6 py-4">Tarih</th>
              <th className="px-6 py-4 text-right">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800">
            {comments.length > 0 ? (
              comments.map((comment) => (
                <CommentRow key={comment.id} comment={comment} />
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center text-neutral-500">
                  Henüz yorum bulunmuyor.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
