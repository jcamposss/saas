"use client";

import { useState, useEffect } from "react";
import { UploadCloud, Search, Filter, X, Plus, AlertCircle, Pencil } from "lucide-react";

export default function Notas() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [notas, setNotas] = useState<any[]>([]);
  
  // Controle para saber se estamos CRIANDO ou EDITANDO
  const [notaEditandoId, setNotaEditandoId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    mesEntrada: "MAIO",
    numeroRimSap: "",
    fornecedorNome: "",
    referencia: "",
    numeroNota: "",
    valorTotal: ""
  });

  useEffect(() => {
    carregarNotas();
  }, []);

  const carregarNotas = async () => {
    try {
      const res = await fetch("/api/notas");
      if (res.ok) {
        const data = await res.json();
        setNotas(data);
      }
    } catch (error) {
      console.error("Erro ao carregar as notas da API", error);
    }
  };

  const salvarLancamento = async () => {
    if (!formData.numeroNota || !formData.valorTotal || !formData.fornecedorNome) {
      alert("Preencha Fornecedor, Nº da Nota e Valor Total!");
      return;
    }

    setSalvando(true);
    try {
      // Decide se vai criar (POST) ou atualizar (PUT)
      const metodo = notaEditandoId ? "PUT" : "POST";
      const payload = notaEditandoId ? { ...formData, id: notaEditandoId } : formData;

      const res = await fetch("/api/notas", {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert(notaEditandoId ? "✅ Nota atualizada com sucesso!" : "✅ Lançamento cadastrado com sucesso!");
        fecharModal();
        carregarNotas();
      } else {
        alert("❌ Erro ao salvar a nota.");
      }
    } catch (error) {
      alert("❌ Falha na comunicação com o servidor.");
    } finally {
      setSalvando(false);
    }
  };

  const abrirModalNova = () => {
    setNotaEditandoId(null);
    setFormData({
      mesEntrada: "MAIO", numeroRimSap: "", fornecedorNome: "",
      referencia: "", numeroNota: "", valorTotal: ""
    });
    setIsModalOpen(true);
  };

  const abrirModalEdicao = (nota: any) => {
    setNotaEditandoId(nota.id);
    setFormData({
      mesEntrada: nota.mesEntrada || "MAIO",
      numeroRimSap: nota.numeroRimSap || "",
      fornecedorNome: nota.fornecedor?.nome || "",
      referencia: nota.referencia || "",
      numeroNota: nota.numeroNota || "",
      valorTotal: nota.valorTotal ? nota.valorTotal.toString().replace('.', ',') : ""
    });
    setIsModalOpen(true);
  };

  const fecharModal = () => {
    setIsModalOpen(false);
    setNotaEditandoId(null);
  };

  return (
    <div className="space-y-6 relative h-full">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Notas Fiscais e Lançamentos</h2>
          <p className="text-slate-500">Gestão financeira e controle de serviços/insumos.</p>
        </div>
        <button 
          onClick={abrirModalNova}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm"
        >
          <Plus size={20} /> Cadastrar
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-8">
        <div className="p-4 border-b border-slate-200 flex gap-4 bg-slate-50">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input type="text" placeholder="Pesquisar..." className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-blue-500" />
          </div>
          <button className="flex items-center gap-2 border border-slate-300 bg-white px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-100">
            <Filter size={18} /> Filtros
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200 uppercase text-xs">
              <tr>
                <th className="px-6 py-4">Mês</th>
                <th className="px-6 py-4">Nº RIM/SAP</th>
                <th className="px-6 py-4">Fornecedor</th>
                <th className="px-6 py-4">Referência</th>
                <th className="px-6 py-4">Nota Fiscal</th>
                <th className="px-6 py-4">Valor (R$)</th>
                <th className="px-6 py-4 text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {notas.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-slate-400">
                    <AlertCircle className="mx-auto mb-2 opacity-50" size={32} />
                    Nenhum lançamento cadastrado.
                  </td>
                </tr>
              ) : (
                notas.map((nota) => (
                  <tr key={nota.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium">{nota.mesEntrada}</td>
                    <td className="px-6 py-4">{nota.numeroRimSap || '-'}</td>
                    <td className="px-6 py-4 font-bold text-slate-800">{nota.fornecedor?.nome}</td>
                    <td className="px-6 py-4 text-xs">{nota.referencia}</td>
                    <td className="px-6 py-4 font-mono">{nota.numeroNota}</td>
                    <td className="px-6 py-4 font-bold text-emerald-600">
                      R$ {nota.valorTotal?.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) || '0,00'}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => abrirModalEdicao(nota)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Editar Nota"
                      >
                        <Pencil size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">
                {notaEditandoId ? "Editar Lançamento" : "Novo Lançamento"}
              </h3>
              <button onClick={fecharModal} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {/* Oculta o arrastar e soltar se estiver apenas editando */}
              {!notaEditandoId && (
                <div className="border-2 border-dashed border-slate-300 bg-slate-50 rounded-xl p-8 flex flex-col items-center justify-center">
                  <UploadCloud size={40} className="mb-3 text-slate-400" />
                  <p className="text-base font-medium text-slate-700">Arraste o XML ou PDF da nota aqui (Em breve)</p>
                  <p className="text-sm text-slate-500 mt-1">Preencha os campos abaixo manualmente por enquanto.</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Mês da Entrada</label>
                  <select value={formData.mesEntrada} onChange={(e) => setFormData({...formData, mesEntrada: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500 bg-white">
                    <option value="JANEIRO">JANEIRO</option>
                    <option value="FEVEREIRO">FEVEREIRO</option>
                    <option value="MARÇO">MARÇO</option>
                    <option value="ABRIL">ABRIL</option>
                    <option value="MAIO">MAIO</option>
                    <option value="JUNHO">JUNHO</option>
                    <option value="JULHO">JULHO</option>
                    <option value="AGOSTO">AGOSTO</option>
                    <option value="SETEMBRO">SETEMBRO</option>
                    <option value="OUTUBRO">OUTUBRO</option>
                    <option value="NOVEMBRO">NOVEMBRO</option>
                    <option value="DEZEMBRO">DEZEMBRO</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Número da RIM / SAP</label>
                  <input value={formData.numeroRimSap} onChange={(e) => setFormData({...formData, numeroRimSap: e.target.value})} type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500" placeholder="Ex: 33997" />
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-sm font-medium text-slate-700">Fornecedor *</label>
                  <input value={formData.fornecedorNome} onChange={(e) => setFormData({...formData, fornecedorNome: e.target.value})} type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500" placeholder="Ex: ENGECLINIC" />
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-sm font-medium text-slate-700">Referência</label>
                  <input value={formData.referencia} onChange={(e) => setFormData({...formData, referencia: e.target.value})} type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500" placeholder="Ex: Contrato - Manut. Preventiva" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Nº da Nota Fiscal *</label>
                  <input value={formData.numeroNota} onChange={(e) => setFormData({...formData, numeroNota: e.target.value})} type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500" placeholder="193" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Valor Total (R$) *</label>
                  <input value={formData.valorTotal} onChange={(e) => setFormData({...formData, valorTotal: e.target.value})} type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500" placeholder="31872,48" />
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button onClick={fecharModal} className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-lg transition-colors">Cancelar</button>
              <button onClick={salvarLancamento} disabled={salvando} className="px-6 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50">
                {salvando ? "Salvando..." : (notaEditandoId ? "Atualizar Nota" : "Salvar Lançamento")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}