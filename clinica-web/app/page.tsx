export default function Home() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-brand-dark">Resumo de Hoje</h2>
      
      {/* Cards de Indicadores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
          <h3 className="text-gray-500 text-sm font-medium">Pacientes Atendidos</h3>
          <p className="text-3xl font-bold text-brand-dark mt-2">12</p>
        </div>
        
        <div className="bg-brand-mint/40 p-6 rounded-xl border border-brand-mint shadow-sm flex flex-col">
          <h3 className="text-gray-700 text-sm font-medium">Faturamento do Dia</h3>
          <p className="text-3xl font-bold text-emerald-800 mt-2">R$ 1.450,00</p>
        </div>

        <div className="bg-brand-blush/40 p-6 rounded-xl border border-brand-blush shadow-sm flex flex-col">
          <h3 className="text-gray-700 text-sm font-medium">Agendamentos Pendentes</h3>
          <p className="text-3xl font-bold text-pink-800 mt-2">3</p>
        </div>
      </div>

      {/* Área para a futura tabela */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-64 flex items-center justify-center">
        <p className="text-gray-400">A lista de próximos pacientes aparecerá aqui...</p>
      </div>
    </div>
  );
}