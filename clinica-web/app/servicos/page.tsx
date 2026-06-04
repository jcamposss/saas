"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, X, Sparkles, DollarSign, Clock, FileText, Loader2 } from "lucide-react";
import { api } from "../../lib/api";

export default function Servicos() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    duration: "",
    price: "",
    description: ""
  });

  const fetchServices = async () => {
    try {
      const response = await api.get('/services');
      setServices(response.data);
    } catch (error) {
      console.error("Erro ao buscar serviços:", error);
    }
  };

  useEffect(() => { fetchServices(); }, []);

  const handleSave = async () => {
    if (!formData.name || !formData.price || !formData.duration) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }

    setIsLoading(true);
    try {
      await api.post('/services', {
        name: formData.name,
        duration: Number(formData.duration),
        price: Number(formData.price),
        description: formData.description
      });
      
      setFormData({ name: "", duration: "", price: "", description: "" });
      setIsModalOpen(false);
      fetchServices();
    } catch (error: any) {
      alert("Erro ao salvar serviço.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-brand-dark flex items-center gap-3">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"> <Sparkles size={24} /> </div>
          Catálogo de Serviços
        </h2>
        <button onClick={() => setIsModalOpen(true)} className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-md transition-all flex items-center gap-2">
          <Plus size={20} /> Novo Serviço
        </button>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="p-4 text-gray-500 font-medium">Cód</th>
              <th className="p-4 text-gray-500 font-medium">Serviço</th>
              <th className="p-4 text-gray-500 font-medium">Duração</th>
              <th className="p-4 text-gray-500 font-medium">Valor</th>
              <th className="p-4 text-gray-500 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s.id} className="border-b border-gray-50 hover:bg-blue-50/30 transition-colors">
                <td className="p-4 font-mono text-gray-400">{s.code}</td>
                <td className="p-4">
                  <div className="font-medium text-brand-dark">{s.name}</div>
                  <div className="text-xs text-gray-400 truncate max-w-[200px]">{s.description}</div>
                </td>
                <td className="p-4 text-gray-600 flex items-center gap-1.5"><Clock size={16} className="text-gray-400"/> {s.duration} min</td>
                <td className="p-4 font-semibold text-emerald-600">R$ {Number(s.price).toFixed(2)}</td>
                <td className="p-4 text-right">
                  <button className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={18}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Premium */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm z-50">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col">
            {/* Cabeçalho da Modal */}
            <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-gray-50">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2"> <Sparkles size={20} className="text-blue-500" /> Cadastrar Serviço</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-200 p-1 rounded-full transition-all"><X size={20} /></button>
            </div>

            {/* Corpo do Formulário */}
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Nome do Procedimento</label>
                <div className="relative">
                  <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input type="text" placeholder="Ex: Limpeza de Pele Profunda" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Valor (R$)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input type="number" placeholder="0.00" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Duração (min)</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input type="number" placeholder="60" value={formData.duration} onChange={(e) => setFormData({...formData, duration: e.target.value})} className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Descrição do Serviço</label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 text-gray-400" size={18} />
                  <textarea placeholder="Detalhes técnicos, benefícios..." value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none" rows={3}></textarea>
                </div>
              </div>
            </div>

            {/* Rodapé da Modal (Botões Alinhados) */}
            <div className="p-5 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-200 rounded-lg transition-all">Cancelar</button>
              <button onClick={handleSave} disabled={isLoading} className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg shadow-sm transition-all flex items-center gap-2">
                {isLoading ? <><Loader2 className="animate-spin" size={18} /> Salvando...</> : "Salvar Serviço"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}