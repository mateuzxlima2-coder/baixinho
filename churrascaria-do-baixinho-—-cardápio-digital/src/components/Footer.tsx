import React from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import { CrossedForksMark } from './GrillIllustrations';

interface FooterProps {
  onOpenReservation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenReservation }) => {
  return (
    <footer className="border-t border-[#C8A951]/20 bg-[#161514]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <CrossedForksMark className="h-5 w-5 text-[#C8A951]" />
              <span className="font-display text-xl font-bold tracking-wide text-[#F4EFE6]">
                {RESTAURANT_INFO.name}
              </span>
            </div>
            <p className="mt-2 text-sm italic text-[#E7D8B6]">
              “{RESTAURANT_INFO.signature}”
            </p>
            <p className="mt-2 text-sm text-[#B8B0A2]">
              {RESTAURANT_INFO.fullAddress}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={onOpenReservation}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D9232E] px-5 py-3 text-sm font-semibold text-[#F4EFE6] hover:bg-[#b91c26] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A951]"
            >
              <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Reservar Mesa</span>
            </button>
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#C8A951]/40 bg-[#1A1A1A] px-5 py-3 text-sm font-semibold text-[#F4EFE6] hover:border-[#C8A951] hover:bg-[#22201E] transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A951]"
            >
              <MapPin className="h-4 w-4 text-[#C8A951] shrink-0" aria-hidden="true" />
              <span>Abrir Localização no Mapa</span>
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#B8B0A2]">
          <span>{RESTAURANT_INFO.name} · Pinheiros - ES</span>
          <span>Valores sujeitos à disponibilidade diária na brasa.</span>
        </div>
      </div>
    </footer>
  );
};
