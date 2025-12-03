// src/app/api/auth/[...nextauth]/route.ts
import NextAuth, { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const runtime = "nodejs";

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "Identifiants",
      credentials: {
        username: { label: "Nom d'utilisateur", type: "text" },
        password: { label: "Mot de passe", type: "password" },
      },
      async authorize(credentials) {
        const username = credentials?.username?.toString() ?? "";
        const password = credentials?.password?.toString() ?? "";
        if (username === "admin" && password === "test") {
          return { id: "1", name: "Admin", email: "admin@burgerito.dev" };
        }
        return null; // -> échec
      },
    }),
  ],
  pages: { signIn: "/auth/login" }, 
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
