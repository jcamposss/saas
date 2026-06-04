"use client";

import { useState } from "react";
import { Settings, Palette, Building2, Lock, Save, Upload, Check } from "lucide-react";

export default function Ajustes() {
  const [activeTab, setActiveTab] = useState("clinica");
  const [activeTheme, setActiveTheme] = useState("mint");

  return (
    <div className="space-y-6 relative max-w-5xl mx-auto">
      {/* Cabeçalho */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-brand-dark flex items-center gap-3">
          <div className="p-2 bg-gray-100 text-gray-600 rounded-lg shadow-sm border border-gray-200">
            <Settings size={24} />
          </div>
          Configurações do Sistema
        </h2>
        <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 transition-colors font-medium shadow-sm">
          <Save size={20} />
          Salvar Alterações
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        
        {/* Menu Lateral de Ajustes */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-2">
          <button 
            onClick={() => setActiveTab("clinica")}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all font-medium ${activeTab === "clinica" ? "bg-white text-emerald-600 shadow-sm border border-gray-100" : "text-gray-500 hover:bg-gray-100/50 hover:text-gray-700"}`}
          >
            <Building2 size={20} /> Dados da Clínica
          </button>
          <button 
            onClick={() => setActiveTab("aparencia")}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all font-medium ${activeTab === "aparencia" ? "bg-white text-emerald-600 shadow-sm border border-gray-100" : "text-gray-500 hover:bg-gray-100/50 hover:text-gray-700"}`}
          >
            <Palette size={20} /> Aparência (Cores)
          </button>
          <button 
            onClick={() => setActiveTab("seguranca")}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all font-medium ${activeTab === "seguranca" ? "bg-white text-emerald-600 shadow-sm border border-gray-100" : "text-gray-500 hover:bg-gray-100/50 hover:text-gray-700"}`}
          >
            <Lock size={20} /> Senha e Segurança
          </button>
        </div>

        {/* Área de Conteúdo */}
        <div className="flex-1">
          
          {/* Aba: Dados da Clínica */}
          {activeTab === "clinica" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-lg font-semibold text-brand-dark">Informações Gerais</h3>
                <p className="text-sm text-gray-500 mt-1">Esses dados aparecerão no cabeçalho das notas e recibos.</p>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Upload de Logo Simulado */}
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center text-gray-400 hover:border-emerald-400 hover:text-emerald-500 transition-colors cursor-pointer">
                    <Upload size={24} className="mb-2" />
                    <span className="text-[10px] font-semibold uppercase">Sua Logo</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-700">Logo da Clínica</h4>
                    <p className="text-xs text-gray-500 mt-1 mb-3">Recomendado: 512x512px, PNG transparente.</p>
                    <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors">Procurar arquivo</button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Nome Fantasia</label>
                    <input type="text" className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" defaultValue="Estética & Saúde" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">CNPJ</label>
                    <input type="text" className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" defaultValue="00.000.000/0001-00" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Endereço Completo</label>
                  <input type="text" className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" defaultValue="Av. Principal, 1000 - Centro" />
                </div>
              </div>
            </div>
          )}

          {/* Aba: Aparência */}
          {activeTab === "aparencia" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-lg font-semibold text-brand-dark">Personalização Visual</h3>
                <p className="text-sm text-gray-500 mt-1">Escolha a cor principal que mais combina com a sua marca.</p>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  
                  {/* Tema Verde Menta */}
                  <div 
                    onClick={() => setActiveTheme("mint")}
                    className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${activeTheme === "mint" ? "border-emerald-500 bg-emerald-50/30" : "border-gray-100 hover:border-emerald-200"}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-400 shadow-sm border-4 border-emerald-100"></div>
                      {activeTheme === "mint" && <div className="bg-emerald-500 text-white rounded-full p-1"><Check size={14}/></div>}
                    </div>
                    <h4 className="font-semibold text-gray-800">Verde Menta</h4>
                    <p className="text-xs text-gray-500 mt-1">Transmite saúde, frescor e equilíbrio.</p>
                  </div>

                  {/* Tema Rosa Blush */}
                  <div 
                    onClick={() => setActiveTheme("blush")}
                    className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${activeTheme === "blush" ? "border-pink-500 bg-pink-50/30" : "border-gray-100 hover:border-pink-200"}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 rounded-full bg-pink-400 shadow-sm border-4 border-pink-100"></div>
                      {activeTheme === "blush" && <div className="bg-pink-500 text-white rounded-full p-1"><Check size={14}/></div>}
                    </div>
                    <h4 className="font-semibold text-gray-800">Rosa Blush</h4>
                    <p className="text-xs text-gray-500 mt-1">Delicadeza, autocuidado e estética clássica.</p>
                  </div>

                  {/* Tema Azul Sky */}
                  <div 
                    onClick={() => setActiveTheme("sky")}
                    className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${activeTheme === "sky" ? "border-blue-500 bg-blue-50/30" : "border-gray-100 hover:border-blue-200"}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 rounded-full bg-blue-400 shadow-sm border-4 border-blue-100"></div>
                      {activeTheme === "sky" && <div className="bg-blue-500 text-white rounded-full p-1"><Check size={14}/></div>}
                    </div>
                    <h4 className="font-semibold text-gray-800">Azul Céu</h4>
                    <p className="text-xs text-gray-500 mt-1">Limpeza, confiança e tranquilidade clínica.</p>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* Aba: Segurança */}
          {activeTab === "seguranca" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-lg font-semibold text-brand-dark">Troca de Senha</h3>
                <p className="text-sm text-gray-500 mt-1">Mantenha seu acesso seguro atualizando sua senha periodicamente.</p>
              </div>
              
              <div className="p-6 space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Senha Atual</label>
                  <input type="password" className="w-full max-w-md p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" placeholder="••••••••" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Nova Senha</label>
                  <input type="password" className="w-full max-w-md p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" placeholder="••••••••" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Confirmar Nova Senha</label>
                  <input type="password" className="w-full max-w-md p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" placeholder="••••••••" />
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}