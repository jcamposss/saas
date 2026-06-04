"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Trash2, X, Users, User, MapPin, FileText, Phone, Loader2, AlertCircle } from "lucide-react";
import { api } from "../../lib/api";

// Função utilitária para validar CPF
const validateCPF = (cpf: string) => {
  cpf = cpf.replace(/[^\d]+/g, '');
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
  let sum = 0;
  let remainder;
  for (let i = 1; i <= 9; i++) sum = sum + parseInt(cpf.substring(i - 1, i)) * (11 - i);
  remainder = (sum * 10) % 11;
  if ((remainder === 10) || (remainder === 11)) remainder = 0;
  if (remainder !== parseInt(cpf.substring(9, 10))) return false;
  sum = 0;
  for (let i = 1; i <= 10; i++) sum = sum + parseInt(cpf.substring(i - 1, i)) * (12 - i);
  remainder = (sum * 10) % 11;
  if ((remainder === 10) || (remainder === 11)) remainder = 0;
  if (remainder !== parseInt(cpf.substring(10, 11))) return false;
  return true;
};

interface Patient {
  id: string;
  name: string;
  cpf: string;
  phone: string;
  address: string;
  notes: string;
}

export default function Pacientes() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearchingCep, setIsSearchingCep] = useState(false);
  const [cpfError, setCpfError] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    cpf: "",
    phone: "",
    cep: "",
    street: "",
    number: "",
    neighborhood: "",
    city: "",
    notes: ""
  });

  // Validação em tempo real do CPF
  useEffect(() => {
    if (formData.cpf.length >= 11) {
      setCpfError(!validateCPF(formData.cpf));
    } else {
      setCpfError(false);
    }
  }, [formData.cpf]);

  const fetchPatients = async () => {
    try {
      const response = await api.get('/patients');
      setPatients(response.data);
    } catch (error) {
      console.error("Erro ao buscar pacientes:", error);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleCepChange = async (cep: string) => {
    const cleanCep = cep.replace(/\D/g, '');
    setFormData(prev => ({ ...prev, cep }));

    if (cleanCep.length === 8) {
      setIsSearchingCep(true);
      try {
        const res = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
        const data = await res.json();
        if (!data.erro) {
          setFormData(prev => ({
            ...prev,
            street: data.logradouro,
            neighborhood: data.bairro,
            city: data.localidade
          }));
        }
      } catch (err) {
        console.error("Erro ao buscar CEP", err);
      } finally {
        setIsSearchingCep(false);
      }
    }
  };

  const handleSavePatient = async () => {
    if (cpfError || !formData.cpf) {
      alert("CPF inválido ou não preenchido!");
      return;
    }

    const fullAddress = `${formData.street}, nº ${formData.number}, Bairro: ${formData.neighborhood}, Cidade: ${formData.city} - CEP: ${formData.cep}`;

    setIsLoading(true);
    try {
      await api.post('/patients', {
        name: formData.name,
        cpf: formData.cpf.replace(/[^\d]+/g, ''),
        phone: formData.phone,
        address: fullAddress,
        notes: formData.notes
      });
      
      setFormData({ name: "", cpf: "", phone: "", cep: "", street: "", number: "", neighborhood: "", city: "", notes: "" });
      setIsModalOpen(false);
      fetchPatients(); 
    } catch (error) {
      console.error("Erro ao salvar:", error);
      alert("Erro ao salvar.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-brand-dark flex items-center gap-3">
          <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"> <Users size={24} /> </div>
          Pacientes
        </h2>
        <button onClick={() => setIsModalOpen(true)} className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 transition-colors font-medium shadow-sm">
          <Plus size={20} /> Novo Paciente
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="p-4 font-medium text-gray-500">Paciente</th>
              <th className="p-4 font-medium text-gray-500">CPF</th>
              <th className="p-4 font-medium text-gray-500">Contato</th>
              <th className="p-4 font-medium text-gray-500 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id} className="border-b border-gray-50 hover:bg-emerald-50/30 transition-colors">
                <td className="p-4 font-medium text-brand-dark">{patient.name}</td>
                <td className="p-4 text-gray-600">{patient.cpf}</td>
                <td className="p-4 text-gray-600">{patient.phone}</td>
                <td className="p-4 text-right">
                  <button className="text-red-500 hover:text-red-700"><Trash2 size={18}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-brand-mint/10">
              <h3 className="text-lg font-semibold text-brand-dark flex items-center gap-2"> <User size={20} /> Cadastrar Paciente</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Nome Completo</label>
                  <input type="text" placeholder="Ex: Maria Silva" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">CPF</label>
                  <input type="text" placeholder="000.000.000-00" value={formData.cpf} onChange={(e) => setFormData({...formData, cpf: e.target.value})} className={`w-full p-2.5 border rounded-lg focus:ring-1 ${cpfError ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-emerald-500'}`} />
                  {cpfError && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> CPF Inválido
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 pt-4 border-t border-gray-100">
                <div className="col-span-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">CEP</label>
                  <div className="relative">
                    <input type="text" placeholder="00000-000" value={formData.cep} onChange={(e) => handleCepChange(e.target.value)} className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500" />
                    {isSearchingCep && <Loader2 className="absolute right-2 top-3 animate-spin text-emerald-500" size={16} />}
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Rua</label>
                  <input type="text" placeholder="Ex: Av. Paulista" value={formData.street} onChange={(e) => setFormData({...formData, street: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500" />
                </div>
                <div className="col-span-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Nº</label>
                  <input type="text" placeholder="Ex: 100" value={formData.number} onChange={(e) => setFormData({...formData, number: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Bairro</label>
                  <input type="text" placeholder="Ex: Centro" value={formData.neighborhood} onChange={(e) => setFormData({...formData, neighborhood: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Cidade</label>
                  <input type="text" placeholder="Ex: São Paulo" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Observações</label>
                <textarea placeholder="Histórico, alergias, preferências..." value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500" rows={2}></textarea>
              </div>
            </div>

            <div className="p-5 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 rounded-b-2xl">
              <button onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-200 rounded-lg">Cancelar</button>
              <button 
                onClick={handleSavePatient} 
                disabled={isLoading || cpfError || !formData.cpf} 
                className="px-6 py-2.5 bg-emerald-500 text-white font-medium rounded-lg hover:bg-emerald-600 disabled:bg-gray-400"
              >
                {isLoading ? "Salvando..." : "Salvar Paciente"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}