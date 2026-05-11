"use client";

import { useState } from "react";
import { submitComment } from "@/app/actions/commentActions";

export default function CommentForm({ locationId }) {
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("idle"); // idle, submitting, success, error
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;

    setStatus("submitting");
    try {
      const res = await submitComment({ locationId, author, content });
      if (res.success) {
        setStatus("success");
        setAuthor("");
        setContent("");
        setMessage("Notunuz alındı! Onaylandıktan sonra burada görünecektir.");
      } else {
        setStatus("error");
        setMessage("Bir hata oluştu. Lütfen tekrar deneyin.");
      }
    } catch (err) {
      setStatus("error");
      setMessage("Bir hata oluştu. Lütfen tekrar deneyin.");
    }
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 mb-6">
      {status === "success" ? (
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-xl text-sm text-center">
          {message}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Adınız (Örn: Gezgin)"
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all text-white placeholder-neutral-600 disabled:opacity-50"
              disabled={status === "submitting"}
              required
            />
          </div>
          <div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Bu nokta hakkında ne düşünüyorsunuz? Yoldakilere bir not bırakın..."
              rows="3"
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all text-white placeholder-neutral-600 resize-none disabled:opacity-50"
              disabled={status === "submitting"}
              required
            ></textarea>
          </div>
          {status === "error" && (
            <div className="text-red-400 text-xs">{message}</div>
          )}
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors shadow-lg shadow-emerald-900/20 active:scale-[0.98] flex justify-center items-center"
          >
            {status === "submitting" ? (
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : "Not Bırak"}
          </button>
        </form>
      )}
    </div>
  );
}
