// src/app/auth/login/page.tsx
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") ?? "/";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const res = await signIn("credentials", {
      redirect: false,
      username,
      password,
      callbackUrl,
    });
    setLoading(false);
    if (res?.ok) router.push(callbackUrl);
    else alert("Identifiants invalides (utilise admin / test)");
  }

  return (
    <main className="mx-auto max-w-sm p-6 space-y-3">
      <h1 className="text-xl font-bold">Connexion</h1>
      <form onSubmit={onSubmit} className="grid gap-2">
        <input
          className="rounded border px-2 py-1"
          placeholder="Nom d'utilisateur"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="rounded border px-2 py-1"
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          className="rounded bg-black px-3 py-1 text-white disabled:opacity-60"
          disabled={loading}
          type="submit"
        >
          {loading ? "Connexion…" : "Se connecter"}
        </button>
      </form>

      {params.get("error") && (
        <p className="text-sm text-red-600">Erreur : {params.get("error")}</p>
      )}

      <p className="text-sm text-gray-600">
        Identifiants de test : <b>admin</b> / <b>test</b>
      </p>
    </main>
  );
}
