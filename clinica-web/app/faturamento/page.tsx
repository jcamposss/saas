"use client";

import { useState } from "react";
import { Plus, Search, FileText, CheckCircle, X, CreditCard, Clock, Trash2, User, Sparkles } from "lucide-react";

// Dados temporários para simular o banco de dados e a pesquisa
const DUMMY_PATIENTS = [
  { id: 1, name: "Maria Silva", cpf: "123.456.789-00" },
  { id: 2, name: "João da Silva", cpf: "987.654.321-11" },
  { id: 3, name: "Ana Oliveira", cpf: "456.123.789-22" },
  { id: 4, name: "Carlos Souza", cpf: "321.654.987-33" },
];

const DUMMY_SERVICES = [
  { id: 1, code: "001", name: "Limpeza de Pele Profunda", price: 150 },
  { id: 2, code: "002", name: "Drenagem Linfática", price: 120 },
  { id: 3, code: "003", name: "Peeling Químico", price: 200 },
  { id: 4, code: "004", name: "Massagem Relaxante", price: 100 },
];

export default function Faturamento() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Estados do Formulário Dinâmico
  const [paymentMethod, setPaymentMethod] = useState("");
  
  // Pesquisa de Paciente
  const [patientSearch, setPatientSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [showPatientList, setShowPatientList] = useState(false);

  // Pesquisa de Serviço
  const [serviceSearch, setServiceSearch] = useState("");
  const [showServiceList, setShowServiceList] = useState(false);

  // Carrinho de Serviços (Linhas dinâmicas)
  const [invoiceItems, setInvoiceItems] = useState<any[]>([]);

  // Filtros de Pesquisa
  const filteredPatients = DUMMY_PATIENTS.filter(p => 
    p.name.toLowerCase().includes(patientSearch.toLowerCase()) || 
    p.cpf.includes(patientSearch)
  );

  const filteredServices = DUMMY_SERVICES.filter(s => 
    s.name.toLowerCase().includes(serviceSearch.toLowerCase()) || 
    s.code.includes(serviceSearch)
  );

  // Funções do Carrinho de Serviços
  const addServiceToInvoice = (service: any) => {
    setInvoiceItems([...invoiceItems, { ...service, discountPercent: 0 }]);
    setServiceSearch("");
    setShowServiceList(false);
  };

  const removeService = (index: number) => {
    const newItems = [...invoiceItems];
    newItems.splice(index, 1);
    setInvoiceItems(newItems);
  };

  const updateDiscount = (index: number, discountPercent: number) => {
    const newItems = [...invoiceItems];
    // Garante que o desconto não seja menor que 0 nem maior que 100
    const validDiscount = Math.max(0, Math.min(100, discountPercent || 0));
    newItems[index].discountPercent = validDiscount;
    setInvoiceItems(newItems);
  };

  // Cálculos Totais
  const subtotal = invoiceItems.reduce((acc, item) => acc + item.price, 0);
  const totalDiscount = invoiceItems.reduce((acc, item) => acc + (item.price * (item.discountPercent / 100)), 0);
  const finalTotal = subtotal - totalDiscount;

  return (
    <div className="space-y-6 relative">
      {/* Cabeçalho da Página */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-brand-dark">Faturamento e Notas</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors font-medium shadow-sm"
        >
          <Plus size={20} />
          Novo Faturamento
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Buscar por paciente ou serviço..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-mint focus:ring-2 focus:ring-brand-mint/50 transition-all"
          />
        </div>
      </div>

      {/* Tabela Principal (Visualização) */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="p-4 font-medium text-gray-500">Paciente</th>
              <th className="p-4 font-medium text-gray-500">Serviço(s)</th>
              <th className="p-4 font-medium text-gray-500">Valor Final</th>
              <th className="p-4 font-medium text-gray-500">Status</th>
              <th className="p-4 font-medium text-gray-500 text-right">Documento</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
              <td className="p-4 font-medium text-brand-dark">Maria Silva</td>
              <td className="p-4 text-gray-600">Limpeza de Pele Profunda</td>
              <td className="p-4 text-gray-600 font-semibold">R$ 150,00</td>
              <td className="p-4">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                  <CheckCircle size={14} /> Pago
                </span>
              </td>
              <td className="p-4">
                <div className="flex justify-end gap-2">
                  <button className="p-2 text-brand-dark hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2 text-xs font-medium border border-gray-200 shadow-sm">
                    <FileText size={14} /> Gerar NFe
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* JANELA MODAL INTELIGENTE DE FATURAMENTO */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Cabeçalho */}
            <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-brand-mint/10">
              <h3 className="text-lg font-semibold text-brand-dark flex items-center gap-2">
                <FileText size={20} className="text-emerald-600" />
                Registrar Faturamento
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Corpo com Scroll */}
            <div className="p-6 space-y-6 overflow-y-auto">
              
              {/* BLOCO 1: PACIENTE */}
              <div className="space-y-2 relative">
                <label className="block text-sm font-semibold text-gray-700">1. Selecionar Paciente</label>
                {selectedPatient ? (
                  <div className="flex items-center justify-between p-3 border border-emerald-200 bg-emerald-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="bg-emerald-100 p-2 rounded-full text-emerald-600"><User size={18}/></div>
                      <div>
                        <p className="font-semibold text-brand-dark">{selectedPatient.name}</p>
                        <p className="text-xs text-gray-500">CPF: {selectedPatient.cpf}</p>
                      </div>
                    </div>
                    <button onClick={() => setSelectedPatient(null)} className="text-red-500 hover:bg-red-50 p-2 rounded-md transition-colors text-sm font-medium">Trocar</button>
                  </div>
                ) : (
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="text" 
                      placeholder="Digite o nome ou CPF do paciente..." 
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      value={patientSearch}
                      onChange={(e) => {
                        setPatientSearch(e.target.value);
                        setShowPatientList(true);
                      }}
                      onFocus={() => setShowPatientList(true)}
                    />
                    {/* Lista suspensa de pacientes */}
                    {showPatientList && patientSearch.length > 0 && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                        {filteredPatients.length > 0 ? (
                          filteredPatients.map(p => (
                            <div 
                              key={p.id} 
                              onClick={() => { setSelectedPatient(p); setShowPatientList(false); setPatientSearch(""); }}
                              className="p-3 hover:bg-emerald-50 cursor-pointer border-b border-gray-50 flex justify-between items-center"
                            >
                              <span className="font-medium text-gray-700">{p.name}</span>
                              <span className="text-sm text-gray-500">{p.cpf}</span>
                            </div>
                          ))
                        ) : (
                          <div className="p-4 text-center text-gray-500 text-sm">Nenhum paciente encontrado.</div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* BLOCO 2: SERVIÇOS */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <label className="block text-sm font-semibold text-gray-700">2. Adicionar Serviços</label>
                
                {/* Campo de Busca de Serviço */}
                <div className="relative">
                  <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Digite o nome ou código do serviço para adicionar..." 
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    value={serviceSearch}
                    onChange={(e) => {
                      setServiceSearch(e.target.value);
                      setShowServiceList(true);
                    }}
                    onFocus={() => setShowServiceList(true)}
                  />
                  {showServiceList && serviceSearch.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                      {filteredServices.length > 0 ? (
                        filteredServices.map(s => (
                          <div 
                            key={s.id} 
                            onClick={() => addServiceToInvoice(s)}
                            className="p-3 hover:bg-emerald-50 cursor-pointer border-b border-gray-50 flex justify-between items-center"
                          >
                            <div>
                              <span className="font-medium text-gray-700">{s.name}</span>
                              <span className="text-xs text-gray-400 ml-2">Cod: {s.code}</span>
                            </div>
                            <span className="font-semibold text-emerald-600">R$ {s.price.toFixed(2)}</span>
                          </div>
                        ))
                      ) : (
                        <div className="p-4 text-center text-gray-500 text-sm">Nenhum serviço encontrado.</div>
                      )}
                    </div>
                  )}
                </div>

                {/* Tabela Dinâmica de Serviços Adicionados */}
                {invoiceItems.length > 0 ? (
                  <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
                        <tr>
                          <th className="p-3">Serviço</th>
                          <th className="p-3 w-24">Valor (R$)</th>
                          <th className="p-3 w-24">Desc. (%)</th>
                          <th className="p-3 w-28 text-right">Total</th>
                          <th className="p-3 w-12"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {invoiceItems.map((item, index) => {
                          const discountValue = item.price * (item.discountPercent / 100);
                          const itemFinalPrice = item.price - discountValue;
                          
                          return (
                            <tr key={index} className="border-b border-gray-50 last:border-0">
                              <td className="p-3 text-brand-dark font-medium">{item.name}</td>
                              <td className="p-3 text-gray-500">{item.price.toFixed(2)}</td>
                              <td className="p-3">
                                <input 
                                  type="number" 
                                  min="0" max="100"
                                  className="w-full p-1 border border-gray-200 rounded text-center focus:outline-none focus:border-emerald-500"
                                  value={item.discountPercent === 0 ? '' : item.discountPercent}
                                  placeholder="0%"
                                  onChange={(e) => updateDiscount(index, Number(e.target.value))}
                                />
                              </td>
                              <td className="p-3 text-right font-semibold text-emerald-700">
                                {itemFinalPrice.toFixed(2)}
                              </td>
                              <td className="p-3 text-center">
                                <button onClick={() => removeService(index)} className="text-red-400 hover:text-red-600 transition-colors">
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center p-6 border-2 border-dashed border-gray-200 rounded-lg text-gray-400 text-sm">
                    Nenhum serviço adicionado ainda. Busque acima para inserir.
                  </div>
                )}
              </div>

              {/* BLOCO 3: FECHAMENTO FINANCEIRO */}
              <div className="pt-4 border-t border-gray-100 flex gap-6">
                
                {/* Formas de Pagamento (Agoras Clicáveis) */}
                <div className="flex-1 space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">3. Forma de Pagamento</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button 
                      onClick={() => setPaymentMethod('pix')}
                      className={`flex flex-col items-center justify-center gap-1 p-3 border rounded-lg transition-all ${paymentMethod === 'pix' ? 'border-emerald-500 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-emerald-200'}`}
                    >
                      <CreditCard size={20} />
                      <span className="text-[11px] font-bold uppercase tracking-wider mt-1">Pix/Cartão</span>
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('convenio')}
                      className={`flex flex-col items-center justify-center gap-1 p-3 border rounded-lg transition-all ${paymentMethod === 'convenio' ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-blue-200'}`}
                    >
                      <Clock size={20} />
                      <span className="text-[11px] font-bold uppercase tracking-wider mt-1">Convênio</span>
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('dinheiro')}
                      className={`flex flex-col items-center justify-center gap-1 p-3 border rounded-lg transition-all ${paymentMethod === 'dinheiro' ? 'border-amber-500 bg-amber-50 text-amber-700 ring-1 ring-amber-500 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-amber-200'}`}
                    >
                      <FileText size={20} />
                      <span className="text-[11px] font-bold uppercase tracking-wider mt-1">Dinheiro</span>
                    </button>
                  </div>
                </div>

                {/* Resumo de Valores */}
                <div className="w-64 bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col justify-center space-y-2">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Subtotal:</span>
                    <span>R$ {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-red-400">
                    <span>Descontos:</span>
                    <span>- R$ {totalDiscount.toFixed(2)}</span>
                  </div>
                  <div className="pt-2 border-t border-gray-200 flex justify-between items-center">
                    <span className="font-semibold text-gray-700">Total a Pagar:</span>
                    <span className="text-xl font-bold text-emerald-600">R$ {finalTotal.toFixed(2)}</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Rodapé Fixado com Botões */}
            <div className="p-5 border-t border-gray-100 bg-white flex justify-end gap-3 rounded-b-2xl">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button 
                disabled={!selectedPatient || invoiceItems.length === 0 || !paymentMethod}
                className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white font-medium rounded-lg transition-colors flex items-center gap-2 shadow-sm"
              >
                <CheckCircle size={18} /> Finalizar Faturamento
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}