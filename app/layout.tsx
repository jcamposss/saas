import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { LayoutDashboard, Wrench, Package, FileText, ShieldAlert } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ERP Engenharia Clínica",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body suppressHydrationWarning={true} className={`${inter.className} bg-slate-50 text-slate-900 flex h-screen`}>
        
        {/* Menu Lateral */}
        <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0">
          <div className="h-16 flex items-center px-6 bg-slate-950 font-bold text-white text-lg">
            ENG CLINICA
          </div>
          <nav className="flex-1 py-4 flex flex-col gap-2 px-3">
            <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800">
              <LayoutDashboard size={20} /> Dashboard
            </Link>
            <Link href="/equipamentos" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800">
              <Wrench size={20} /> Equipamentos
            </Link>
            <Link href="/notas" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 text-white bg-slate-800">
              <FileText size={20} /> Notas Fiscais
            </Link>
          </nav>
        </aside>

        {/* Conteúdo Principal */}
        <main className="flex-1 flex flex-col h-screen overflow-y-auto relative z-0">
          <header className="h-16 shrink-0 bg-white border-b border-slate-200 flex items-center px-8">
            <h1 className="font-semibold text-lg">Sistema de Gestão</h1>
          </header>
          <div className="p-8 w-full max-w-7xl mx-auto">
            {children}
          </div>
        </main>
        
      </body>
    </html>
  );
}