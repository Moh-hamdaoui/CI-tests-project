import Link from "next/link";
import { notFound } from "next/navigation";
import { headers } from "next/headers";

export const revalidate = 0;
export const dynamic = "force-dynamic";

type Post = { id: string; title: string; excerpt: string; content: string };

async function baseUrl() {
  const h = await headers();
  const proto = h.get("x-forwarded-proto") ?? "http";
  const host  = h.get("x-forwarded-host") ?? h.get("host");
  return host ? `${proto}://${host}` : "http://localhost:3000";
}

async function getPost(id: string): Promise<Post | null> {
  const base = await baseUrl();
  const byId = await fetch(`${base}/api/posts/${id}`, { cache: "no-store" });
  if (byId.ok) return byId.json();
  const res = await fetch(`${base}/api/posts`, { cache: "no-store" });
  if (!res.ok) return null;
  const all: Post[] = await res.json();
  return all.find(p => p.id === id) ?? null;
}

export default async function PostPage({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);
  if (!post) notFound();

  return (
    <main className="p-6 space-y-3">
      <Link href="/posts" className="text-blue-600 underline">← Retour à la liste</Link>
      <h1 className="text-2xl font-bold">{post.title}</h1>
      <article className="leading-relaxed whitespace-pre-line">{post.content}</article>
    </main>
  );
}
