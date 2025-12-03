import Link from "next/link";

export default function Home() {
  return (
    <main className="p-6 space-y-3">
      <h1 className="text-2xl font-bold">Bienvenue</h1>
      <div className="flex gap-4">
        <Link className="text-blue-600 underline" href="/posts">Voir les posts</Link>
        <Link className="text-blue-600 underline" href="/auth/login">Se connecter</Link>
      </div>
    </main>
  );
}
