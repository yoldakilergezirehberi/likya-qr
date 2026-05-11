"use client";

import { approveComment, deleteComment } from "@/app/actions/adminActions";
import { Check, Trash2 } from "lucide-react";
import { useState } from "react";

export default function CommentRow({ comment }) {
  const [loading, setLoading] = useState(false);

  const handleApprove = async () => {
    setLoading(true);
    await approveComment(comment.id);
    setLoading(false);
  };

  const handleDelete = async () => {
    if (confirm("Bu yorumu silmek istediğinize emin misiniz?")) {
      setLoading(true);
      await deleteComment(comment.id);
      setLoading(false);
    }
  };

  return (
    <tr className="hover:bg-neutral-800/50 transition-colors">
      <td className="px-6 py-4">
        {comment.isApproved ? (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400">
            Onaylı
          </span>
        ) : (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400">
            Bekliyor
          </span>
        )}
      </td>
      <td className="px-6 py-4 text-white font-medium">{comment.author}</td>
      <td className="px-6 py-4">
        <div className="max-w-xs truncate" title={comment.content}>
          {comment.content}
        </div>
      </td>
      <td className="px-6 py-4">{comment.location?.name || "Bilinmiyor"}</td>
      <td className="px-6 py-4">{new Date(comment.createdAt).toLocaleDateString("tr-TR")}</td>
      <td className="px-6 py-4 text-right space-x-2">
        {!comment.isApproved && (
          <button
            onClick={handleApprove}
            disabled={loading}
            title="Onayla"
            className="p-2 text-emerald-400 hover:bg-emerald-400/10 rounded-lg transition-colors disabled:opacity-50"
          >
            <Check className="w-5 h-5" />
          </button>
        )}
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
