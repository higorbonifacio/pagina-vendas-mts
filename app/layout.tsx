import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentoria Trindade Suprema | MTS",
  description:
    "Mentoria Trindade Suprema: método, acompanhamento real e execução para quem quer resultado com consistência."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
