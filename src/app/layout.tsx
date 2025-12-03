import "../styles/globals.css";
import AuthProvider from "@/app/components/AuthProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="m-0 font-sans">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
