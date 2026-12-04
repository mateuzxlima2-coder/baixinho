import React, { useEffect, useState } from 'react';
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

export interface TableReservation {
  code: string;
  date: string;
  time: string;
  guests: number;
  experience: string;
  name: string;
  phone: string;
  notes: string;
  createdAt: string;
}

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESERVATION_STORAGE_KEY = 'baixinho_table_reservation';

const LUNCH_SLOTS = ['11:30', '12:00', '12:30', '13:00', '13:30'];
const DINNER_SLOTS = ['18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];
const EXPERIENCES = [
  'Rodízio & Brasa',
  'Picanha na Chapa',
  'Almoço Comercial / PF',
];

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDatePtBr(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const todayIso = getTodayIso();

  const [savedReservation, setSavedReservation] = useState<TableReservation | null>(
    () => {
      try {
        const raw = localStorage.getItem(RESERVATION_STORAGE_KEY);
        return raw ? (JSON.parse(raw) as TableReservation) : null;
      } catch {
        return null;
      }
    },
  );

  const [date, setDate] = useState(todayIso);
  const [time, setTime] = useState('12:30');
  const [guests, setGuests] = useState(4);
  const [experience, setExperience] = useState(EXPERIENCES[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Por favor, informe seu nome para identificar a mesa.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setFormError('Informe um telefone ou WhatsApp válido para contato.');
      return;
    }
    if (!date) {
      setFormError('Selecione a data da sua reserva.');
      return;
    }

    setFormError(null);
    const randomCode = `CB-${Math.floor(1000 + Math.random() * 9000)}`;
    const reservation: TableReservation = {
      code: randomCode,
      date,
      time,
      guests,
      experience,
      name: name.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    setSavedReservation(reservation);
    try {
      localStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(reservation));
    } catch {
      // Ignore storage failures
    }
  };

  const handleCancelSaved = () => {
    setSavedReservation(null);
    try {
      localStorage.removeItem(RESERVATION_STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  const buildWhatsappSummary = (res: TableReservation): string => {
    const lines = [
      `Olá, *${RESTAURANT_INFO.name}*!`,
      `Gostaria de confirmar minha *Reserva de Mesa* (${res.code}):`,
      '',
      `• *Data:* ${formatDatePtBr(res.date)}`,
      `• *Horário:* ${res.time}`,
      `• *Pessoas:* ${res.guests} ${res.guests === 1 ? 'pessoa' : 'pessoas'}`,
      `• *Preferência:* ${res.experience}`,
      `• *Nome:* ${res.name}`,
      `• *Telefone:* ${res.phone}`,
    ];
    if (res.notes) {
      lines.push(`• *Observações:* ${res.notes}`);
    }
    return lines.join('\n');
  };

  const handleCopyConfirmation = async () => {
    if (!savedReservation) return;
    try {
      await navigator.clipboard.writeText(buildWhatsappSummary(savedReservation));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unsupported
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#C8A951]/35 bg-[#161514] text-[#F4EFE6] shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <h2
              id="reservation-modal-title"
              className="font-display text-2xl font-bold text-[#F4EFE6]"
            >
              Reservar Mesa
            </h2>
            <p className="text-xs text-[#B8B0A2]">
              {RESTAURANT_INFO.name} · {RESTAURANT_INFO.address}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de reserva"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-[#B8B0A2] hover:border-white/25 hover:text-[#F4EFE6] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        {savedReservation ? (
          <div className="p-6 space-y-6">
            <div className="rounded-xl border border-[#C8A951]/45 bg-[#1A1A1A] p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2
                    className="h-6 w-6 text-[#C8A951] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-xl font-bold text-[#F4EFE6]">
                      Solicitação Registrada
                    </p>
                    <p className="text-xs text-[#C8A951] font-semibold tabular-nums">
                      Código {savedReservation.code}
                    </p>
                  </div>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-sm">
                <div>
                  <dt className="text-xs text-[#B8B0A2]">Data</dt>
                  <dd className="mt-0.5 font-semibold text-[#F4EFE6] tabular-nums">
                    {formatDatePtBr(savedReservation.date)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#B8B0A2]">Horário</dt>
                  <dd className="mt-0.5 font-semibold text-[#F4EFE6] tabular-nums">
                    {savedReservation.time}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#B8B0A2]">Pessoas</dt>
                  <dd className="mt-0.5 font-semibold text-[#F4EFE6] tabular-nums">
                    {savedReservation.guests}{' '}
                    {savedReservation.guests === 1 ? 'lugar' : 'lugares'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#B8B0A2]">Preferência</dt>
                  <dd className="mt-0.5 font-semibold text-[#F4EFE6]">
                    {savedReservation.experience}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#B8B0A2]">Responsável</dt>
                  <dd className="mt-0.5 font-semibold text-[#F4EFE6]">
                    {savedReservation.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#B8B0A2]">Contato</dt>
                  <dd className="mt-0.5 font-semibold text-[#F4EFE6] tabular-nums">
                    {savedReservation.phone}
                  </dd>
                </div>
                {savedReservation.notes && (
                  <div className="col-span-2">
                    <dt className="text-xs text-[#B8B0A2]">Observações</dt>
                    <dd className="mt-0.5 text-[#F4EFE6]">{savedReservation.notes}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  buildWhatsappSummary(savedReservation),
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D9232E] px-4 py-3 text-sm font-semibold text-[#F4EFE6] hover:bg-[#b91c26] active:scale-[0.98] transition-all whitespace-nowrap min-h-[44px]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Confirmar no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyConfirmation}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#C8A951]/45 bg-[#1A1A1A] px-4 py-3 text-sm font-semibold text-[#F4EFE6] hover:border-[#C8A951] transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#C8A951] shrink-0" aria-hidden="true" />
                    <span>Comprovante copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#C8A951] shrink-0" aria-hidden="true" />
                    <span>Copiar comprovante</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={handleCancelSaved}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8B0A2] hover:text-[#D9232E] transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cancelar / alterar reserva</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="text-sm font-semibold text-[#C8A951] hover:text-[#F4EFE6] transition-colors cursor-pointer"
              >
                Voltar ao cardápio
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
            {formError && (
              <div
                role="alert"
                className="rounded-lg border border-[#D9232E]/60 bg-[#D9232E]/15 px-4 py-3 text-xs sm:text-sm font-medium text-[#F4EFE6]"
              >
                {formError}
              </div>
            )}

            {/* Date & Guest count */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="res-date"
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#B8B0A2] mb-1.5"
                >
                  <CalendarDays className="h-3.5 w-3.5 text-[#C8A951]" aria-hidden="true" />
                  <span>Data</span>
                </label>
                <input
                  id="res-date"
                  type="date"
                  min={todayIso}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border border-white/15 bg-[#1A1A1A] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#C8A951] focus:outline-none min-h-[44px]"
                />
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#B8B0A2] mb-1.5">
                  <Users className="h-3.5 w-3.5 text-[#C8A951]" aria-hidden="true" />
                  <span>Pessoas na mesa</span>
                </span>
                <div className="flex items-center justify-between rounded-lg border border-white/15 bg-[#1A1A1A] px-2 h-[44px]">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    aria-label="Diminuir número de pessoas"
                    className="flex h-9 w-9 items-center justify-center rounded-md text-[#B8B0A2] hover:text-[#F4EFE6] hover:bg-white/5 cursor-pointer"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="text-sm font-bold text-[#F4EFE6] tabular-nums">
                    {guests} {guests === 1 ? 'pessoa' : 'pessoas'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(20, g + 1))}
                    aria-label="Aumentar número de pessoas"
                    className="flex h-9 w-9 items-center justify-center rounded-md text-[#B8B0A2] hover:text-[#F4EFE6] hover:bg-white/5 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Time Slots */}
            <div>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[#B8B0A2] mb-2">
                <Clock className="h-3.5 w-3.5 text-[#C8A951]" aria-hidden="true" />
                <span>Horário desejado</span>
              </span>

              <div className="space-y-2.5">
                <div>
                  <span className="block text-[11px] font-medium text-[#B8B0A2]/80 mb-1.5">
                    Almoço
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {LUNCH_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors tabular-nums cursor-pointer min-h-[36px] ${
                          time === slot
                            ? 'border-[#C8A951] bg-[#C8A951] text-[#121212]'
                            : 'border-white/10 bg-[#1A1A1A] text-[#B8B0A2] hover:border-white/25 hover:text-[#F4EFE6]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-medium text-[#B8B0A2]/80 mb-1.5">
                    Jantar
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {DINNER_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors tabular-nums cursor-pointer min-h-[36px] ${
                          time === slot
                            ? 'border-[#C8A951] bg-[#C8A951] text-[#121212]'
                            : 'border-white/10 bg-[#1A1A1A] text-[#B8B0A2] hover:border-white/25 hover:text-[#F4EFE6]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Experience Preference */}
            <div>
              <span className="block text-xs font-semibold text-[#B8B0A2] mb-2">
                Preferência de atendimento
              </span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {EXPERIENCES.map((exp) => (
                  <button
                    key={exp}
                    type="button"
                    onClick={() => setExperience(exp)}
                    className={`px-3 py-2.5 text-xs font-semibold rounded-lg border text-center transition-colors cursor-pointer min-h-[42px] ${
                      experience === exp
                        ? 'border-[#C8A951] bg-[#C8A951]/15 text-[#F4EFE6]'
                        : 'border-white/10 bg-[#1A1A1A] text-[#B8B0A2] hover:border-white/25 hover:text-[#F4EFE6]'
                    }`}
                  >
                    {exp}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="res-name"
                  className="block text-xs font-semibold text-[#B8B0A2] mb-1.5"
                >
                  Seu nome
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nome completo"
                  className="w-full rounded-lg border border-white/15 bg-[#1A1A1A] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#B8B0A2]/50 focus:border-[#C8A951] focus:outline-none min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="res-phone"
                  className="block text-xs font-semibold text-[#B8B0A2] mb-1.5"
                >
                  Telefone / WhatsApp
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(27) 99999-9999"
                  className="w-full rounded-lg border border-white/15 bg-[#1A1A1A] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#B8B0A2]/50 focus:border-[#C8A951] focus:outline-none tabular-nums min-h-[44px]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="res-notes"
                className="block text-xs font-semibold text-[#B8B0A2] mb-1.5"
              >
                Observações (opcional)
              </label>
              <input
                id="res-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: Aniversário, cadeira infantil, mesa próxima ao buffet..."
                className="w-full rounded-lg border border-white/15 bg-[#1A1A1A] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#B8B0A2]/50 focus:border-[#C8A951] focus:outline-none min-h-[44px]"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#D9232E] px-5 py-3 text-sm font-semibold text-[#F4EFE6] hover:bg-[#b91c26] active:scale-[0.98] transition-all cursor-pointer min-h-[46px]"
              >
                <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Confirmar Reserva de Mesa</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
