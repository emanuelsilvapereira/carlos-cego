import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Painel Cego - Logística",
  description: "Dashboard de logística com visual dark moderno",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-gray-100 font-sans">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {children}
        </div>
      </body>
    </html>
  );
}
