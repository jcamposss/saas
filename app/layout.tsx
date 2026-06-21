import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { LayoutDashboard, Wrench, Package, FileText, Users, ShieldAlert } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ERP Engenharia Clínica",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-slate-50 text-slate-900 flex h-screen overflow-hidden`}>
        
        {/* Menu Lateral */}
        <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col hidden md:flex">
          <div className="h-16 flex items-center px-6 bg-slate-950 font-bold text-white text-lg tracking-wider">
            ENG CLINICA
          </div>
          <nav className="flex-1 py-4 flex flex-col gap-2 px-3">
            <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
              <LayoutDashboard size={20} /> Dashboard
            </Link>
            <Link href="/equipamentos" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
              <Wrench size={20} /> Equipamentos
            </Link>
            <Link href="/estoque" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
              <Package size={20} /> Estoque
            </Link>
            <Link href="/notas" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
              <FileText size={20} /> Notas Fiscais
            </Link>
            <Link href="/servicos" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
              <ShieldAlert size={20} /> Terceiros & SST
            </Link>
          </nav>
        </aside>

        {/* Conteúdo Principal */}
        <main className="flex-1 flex flex-col overflow-y-auto">
          <header className="h-16 bg-white border-b border-slate-200 flex items-center px-8 shadow-sm">
            <h1 className="font-semibold text-lg">Sistema de Gestão de Engenharia</h1>
          </header>
          <div className="p-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}