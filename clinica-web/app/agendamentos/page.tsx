"use client";

import { useState, useEffect } from "react";
import { Plus, Calendar, Trash2, X, Loader2 } from "lucide-react";
import { api } from "../../lib/api";

export default function Agendamentos() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    patientId: "",
    serviceId: "",
    date: "",
    notes: ""
  });

  const fetchData = async () => {
    try {
      const [appRes, patRes, serRes] = await Promise.all([
        api.get('/appointments'),
        api.get('/patients'),
        api.get('/services')
      ]);
      setAppointments(appRes.data);
      setPatients(patRes.data);
      setServices(serRes.data);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSave = async () => {
    if (!formData.patientId || !formData.serviceId || !formData.date) {
      alert("Preencha todos os campos!");
      return;
    }

    setIsLoading(true);
    try {
      await api.post('/appointments', formData);
      setFormData({ patientId: "", serviceId: "", date: "", notes: "" });
      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      alert("Erro ao salvar agendamento.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Agenda</h2>
        <button onClick={() => setIsModalOpen(true)} className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-md">
          <Plus size={20} className="inline mr-2" /> Novo Agendamento
        </button>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 text-gray-500">Data</th>
              <th className="p-4 text-gray-500">Paciente</th>
              <th className="p-4 text-gray-500">Serviço</th>
              <th className="p-4 text-gray-500 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{new Date(a.date).toLocaleString()}</td>
                <td className="p-4 font-medium">{a.patient?.name}</td>
                <td className="p-4">{a.service?.name}</td>
                <td className="p-4 text-right">
                  <button className="text-red-400 hover:text-red-600"><Trash2 size={18}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold border-b pb-3">Novo Agendamento</h3>
            
            <select className="w-full p-3 border rounded-lg" onChange={(e) => setFormData({...formData, patientId: e.target.value})}>
              <option value="">Selecione o Paciente</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>

            <select className="w-full p-3 border rounded-lg" onChange={(e) => setFormData({...formData, serviceId: e.target.value})}>
              <option value="">Selecione o Serviço</option>
              {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>

            <input type="datetime-local" className="w-full p-3 border rounded-lg" onChange={(e) => setFormData({...formData, date: e.target.value})} />

            <div className="flex justify-end gap-3 pt-3">
              <button onClick={() => setIsModalOpen(false)} className="px-5 py-2.5">Cancelar</button>
              <button onClick={handleSave} className="px-6 py-2.5 bg-emerald-500 text-white rounded-lg">
                {isLoading ? <Loader2 className="animate-spin" /> : "Agendar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}