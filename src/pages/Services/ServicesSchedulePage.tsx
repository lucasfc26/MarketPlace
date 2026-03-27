import { ChevronLeft, ChevronRight, Shield, ClipboardList, User } from 'lucide-react';
import { useState } from 'react';

interface ServicesPageProps {
  onNavigate: (page: string, data?: { serviceName?: string }) => void;
  serviceName?: string;
}

const diasDaSemana = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];

const diasDoCalendario = [
  { day: 29, disabled: true }, { day: 30, disabled: true },
  { day: 1, disabled: false }, { day: 2, disabled: false },
  { day: 3, disabled: false, hasDot: true }, { day: 4, disabled: false }, { day: 5, disabled: false },
  { day: 6, disabled: false }, { day: 7, disabled: false },
  { day: 8, disabled: false }, { day: 9, disabled: false },
  { day: 10, disabled: false, hasDot: true, selected: true }, { day: 11, disabled: false }, { day: 12, disabled: false },
  { day: 13, disabled: false }, { day: 14, disabled: false },
  { day: 15, disabled: false }, { day: 16, disabled: false },
  { day: 17, disabled: false }, { day: 18, disabled: true }, { day: 19, disabled: true },
];

const horarios = {
  manha: [
    { time: '08:00', status: 'reservado' as const },
    { time: '10:30', status: 'disponivel' as const },
  ],
  tarde: [
    { time: '13:00', status: 'disponivel' as const },
    { time: '14:30', status: 'disponivel' as const },
    { time: '16:00', status: 'disponivel' as const },
    { time: '17:30', status: 'reservado' as const },
  ],
};

export default function ServicesSchedulePage({ onNavigate, serviceName }: ServicesPageProps) {
  const [selectedDay, setSelectedDay] = useState(10);
  const [selectedTime, setSelectedTime] = useState<string | null>('10:30');

  const nomeServico = serviceName || 'Serviço';

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Breadcrumb & Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
          <button onClick={() => onNavigate('services')} className="hover:text-navy-600 transition-colors">Serviços</button>
          <span>›</span>
          <span className="text-navy-700 font-medium">{nomeServico}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-navy-900">Agendar Atendimento</h1>
            <p className="text-gray-500 mt-2 max-w-xl text-sm md:text-base leading-relaxed">
              Reserve agora seu horário para <span className="font-semibold text-navy-700">{nomeServico}</span>. Nossa equipe especializada garante rapidez e excelência em cada detalhe do atendimento.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm shrink-0">
            <div className="w-12 h-12 bg-gradient-to-br from-navy-200 to-navy-300 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-navy-700" />
            </div>
            <div>
              <p className="font-semibold text-navy-900 text-sm">Especialista</p>
              <p className="text-[10px] font-semibold tracking-wider text-navy-500 uppercase">Profissional Verificado</p>
            </div>
          </div>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Calendário */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-navy-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <h2 className="text-lg font-bold text-navy-900">Outubro 2024</h2>
                </div>
                <div className="flex items-center gap-1">
                  <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Cabeçalho dos dias */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {diasDaSemana.map((dia) => (
                  <div key={dia} className="text-center text-[10px] font-semibold tracking-wider text-gray-400 py-2">
                    {dia}
                  </div>
                ))}
              </div>

              {/* Grade do Calendário */}
              <div className="grid grid-cols-7 gap-1">
                {diasDoCalendario.map((d, i) => {
                  const isSelected = d.day === selectedDay && !d.disabled;
                  return (
                    <button
                      key={i}
                      onClick={() => !d.disabled && setSelectedDay(d.day)}
                      disabled={d.disabled}
                      className={`relative aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-medium transition-all ${
                        isSelected
                          ? 'bg-navy-900 text-white shadow-lg scale-105'
                          : d.disabled
                            ? 'text-gray-300 cursor-not-allowed'
                            : 'text-navy-800 hover:bg-navy-50'
                      }`}
                    >
                      {d.day}
                      {d.hasDot && (
                        <span className={`absolute bottom-1.5 w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-navy-400'}`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Garantia de Confiança */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy-900 text-sm">Garantia de Qualidade</h3>
                <p className="text-xs text-gray-500 mt-0.5">Profissionais rigorosamente selecionados e com seguro total.</p>
              </div>
              <button className="w-8 h-8 rounded-full flex items-center justify-center text-gray-300 hover:text-gray-500">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Horários & Agendamento */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-navy-900">Horários Disponíveis</h2>
              <p className="text-sm text-gray-500 mt-1">
                Data: <span className="font-semibold text-navy-900">Quinta-feira, {selectedDay} de Outubro</span>
              </p>

              {/* Manhã */}
              <div className="mt-6">
                <h3 className="text-xs font-bold tracking-wider uppercase text-navy-600 mb-3">Manhã</h3>
                <div className="grid grid-cols-2 gap-3">
                  {horarios.manha.map((slot, i) => (
                    <button
                      key={i}
                      onClick={() => slot.status === 'disponivel' && setSelectedTime(slot.time)}
                      disabled={slot.status === 'reservado'}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${
                        selectedTime === slot.time
                          ? 'border-navy-900 bg-navy-50'
                          : slot.status === 'reservado'
                            ? 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'
                            : 'border-gray-100 hover:border-navy-200'
                      }`}
                    >
                      <span className={`text-sm font-semibold ${
                        slot.status === 'reservado' ? 'text-gray-300 line-through' : 'text-navy-900'
                      }`}>
                        {slot.time}
                      </span>
                      <span className={`block text-[10px] font-semibold tracking-wider uppercase mt-1 ${
                        slot.status === 'reservado' ? 'text-gray-300' : selectedTime === slot.time ? 'text-navy-600' : 'text-gray-400'
                      }`}>
                        {slot.status === 'reservado' ? 'Ocupado' : 'Livre'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tarde */}
              <div className="mt-6">
                <h3 className="text-xs font-bold tracking-wider uppercase text-navy-600 mb-3">Tarde</h3>
                <div className="grid grid-cols-2 gap-3">
                  {horarios.tarde.map((slot, i) => (
                    <button
                      key={i}
                      onClick={() => slot.status === 'disponivel' && setSelectedTime(slot.time)}
                      disabled={slot.status === 'reservado'}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${
                        selectedTime === slot.time
                          ? 'border-navy-900 bg-navy-50'
                          : slot.status === 'reservado'
                            ? 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'
                            : 'border-gray-100 hover:border-navy-200'
                      }`}
                    >
                      <span className={`text-sm font-semibold ${
                        slot.status === 'reservado' ? 'text-gray-300 line-through' : 'text-navy-900'
                      }`}>
                        {slot.time}
                      </span>
                      <span className={`block text-[10px] font-semibold tracking-wider uppercase mt-1 ${
                        slot.status === 'reservado' ? 'text-gray-300' : selectedTime === slot.time ? 'text-navy-600' : 'text-gray-400'
                      }`}>
                        {slot.status === 'reservado' ? 'Ocupado' : 'Livre'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Preço & Confirmação */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-gray-400 font-medium">Investimento</p>
                  <p className="text-2xl font-bold text-navy-900">R$ 125,00</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 font-medium">Duração</p>
                  <p className="text-2xl font-bold text-navy-900">~ 1h 30m</p>
                </div>
              </div>
              <button className="w-full bg-navy-900 text-white py-4 rounded-xl text-sm font-bold hover:bg-navy-800 transition-colors">
                Confirmar Agendamento
              </button>
              <p className="text-center text-[10px] font-semibold tracking-wider uppercase text-gray-400 mt-3">
                Política de cancelamento: Grátis até 24h antes.
              </p>
            </div>

            {/* Detalhes do Serviço */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-navy-50 rounded-xl flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-navy-600" />
                </div>
                <h3 className="font-bold text-navy-900">Detalhes Técnicos</h3>
              </div>
              <p className="text-sm text-navy-700 font-semibold mb-3">{nomeServico}</p>
              <ul className="space-y-2 text-sm text-navy-700">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-navy-400 rounded-full"></span>
                  Garantia de 90 dias inclusa
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-navy-400 rounded-full"></span>
                  Suporte pós-atendimento
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-navy-400 rounded-full"></span>
                  Materiais e equipamentos profissionais
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

