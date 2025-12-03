"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function FormAddPost() {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim() || !excerpt.trim() || !content.trim()) {
      alert("Merci de remplir tous les champs."); return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title, excerpt, content }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.error ?? "Échec de la création du post");
      }
      router.push("/posts");
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Erreur inattendue");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Ajouter un post</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="block text-sm">Titre</label>
          <input className="w-full rounded border px-2 py-1" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm">Excerpt</label>
          <input className="w-full rounded border px-2 py-1" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm">Contenu</label>
          <textarea className="w-full rounded border px-2 py-1" rows={5} value={content} onChange={(e) => setContent(e.target.value)} required />
        </div>
        <div className="flex items-center gap-3">
          <button type="submit" disabled={loading} className="rounded bg-black px-3 py-1 text-white disabled:opacity-60">
            {loading ? "Envoi…" : "Créer"}
          </button>
          <Link href="/posts" className="text-blue-600 underline">Retour à la liste</Link>
        </div>
      </form>
    </div>
  );
}
