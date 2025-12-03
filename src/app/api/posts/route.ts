import { NextResponse } from "next/server";

export type Post = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
};

const posts: Post[] = [
  { id: "1", title: "Exemple 1", excerpt: "Les nouveautés", content: "Contenu 1..." },
  { id: "2", title: "Exemple 2", excerpt: "Layouts, pages, routes dynamiques…", content: "Contenu 2..." },
  { id: "3", title: "Exemple 3", excerpt: "Images, mise en cache, et plus.", content: "Contenu 3..." },
  { id: "4", title: "Exemple 4", excerpt: "Utiliser des classes utilitaires efficacement.", content: "Contenu 4..." },
];

export async function GET() {
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<Post> | null;
    const title = body?.title?.toString().trim();
    const excerpt = body?.excerpt?.toString().trim();
    const content = body?.content?.toString().trim();

    if (!title || !excerpt || !content) {
      return NextResponse.json(
        { error: "Les champs title, excerpt et content sont requis." },
        { status: 400 }
      );
    }

    const id = globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36);
    const post: Post = { id, title, excerpt, content };
    posts.unshift(post);

    return NextResponse.json(post, { status: 201 });
  } catch {
    return NextResponse.json({ error: "JSON invalide" }, { status: 400 });
  }
}
