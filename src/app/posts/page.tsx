import Link from "next/link";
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

async function getPosts(): Promise<Post[]> {
  const base = await baseUrl();
  const res = await fetch(`${base}/api/posts`, { cache: "no-store" });
  if (!res.ok) throw new Error("Échec du chargement des posts");
  return res.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-xl font-bold">Liste des articles</h1>
      <ul className="grid gap-3 list-none p-0">
        {posts.map((post) => (
          <li key={post.id} className="rounded border p-3">
            <h2 className="font-semibold">
              <Link href={`/posts/${post.id}`}>{post.title}</Link>
            </h2>
            <p className="mt-1 text-sm text-gray-600">{post.excerpt}</p>
          </li>
        ))}
      </ul>
      <Link href="/posts/newPost" className="text-blue-600 underline">Ajouter un post</Link>
    </main>
  );
}
