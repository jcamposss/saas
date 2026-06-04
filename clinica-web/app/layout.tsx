import "./globals.css";
import { Home, Users, Sparkles, ReceiptText, Settings, LogOut } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Clínica Web",
  description: "Sistema simples e prático para clínicas",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="flex h-screen bg-brand-light">
        
        {/* Menu Lateral (Sidebar) */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex">
          <div className="p-6 flex items-center justify-center border-b border-gray-100 bg-brand-mint/30">
            <h1 className="text-xl font-bold text-brand-dark">Clínica<span className="text-emerald-500">Sys</span></h1>
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            <Link href="/" className="flex items-center gap-3 p-3 rounded-lg hover:bg-brand-mint/50 text-brand-dark font-medium transition-colors">
              <Home size={20} /> Início
            </Link>
            <Link href="/pacientes" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors">
              <Users size={20} /> Pacientes
            </Link>
            <Link href="/servicos" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors">
              <Sparkles size={20} /> Serviços
            </Link>
            <Link href="/faturamento" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors">
              <ReceiptText size={20} /> Faturamento
            </Link>
          </nav>

          <div className="p-4 border-t border-gray-100 space-y-2">
            <Link href="/ajustes" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors">
              <Settings size={20} /> Ajustes
            </Link>
            <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
              <LogOut size={20} /> Sair
            </button>
          </div>
        </aside>

        {/* Área Principal */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 md:hidden">
            <h1 className="text-xl font-bold text-brand-dark">Clínica<span className="text-emerald-500">Sys</span></h1>
          </header>
          <div className="flex-1 overflow-y-auto p-8">
            {children}
          </div>
        </main>

      </body>
    </html>
  );
}