export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Visão Geral</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Valor Imobilizado</p>
          <h3 className="text-3xl font-bold mt-2 text-slate-800">R$ 0,00</h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Equipamentos Ativos</p>
          <h3 className="text-3xl font-bold mt-2 text-slate-800">0</h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm border-l-4 border-l-amber-500">
          <p className="text-sm font-medium text-slate-500">Notas Pendentes</p>
          <h3 className="text-3xl font-bold mt-2 text-slate-800">0</h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm border-l-4 border-l-red-500">
          <p className="text-sm font-medium text-slate-500">Atenção SST / ASO</p>
          <h3 className="text-3xl font-bold mt-2 text-slate-800">0</h3>
        </div>
      </div>

      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm mt-8">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Avisos do Sistema</h3>
        <p className="text-slate-600">Base arquitetural carregada. Selecione um módulo no menu lateral para iniciar as operações.</p>
      </div>
    </div>
  );
}