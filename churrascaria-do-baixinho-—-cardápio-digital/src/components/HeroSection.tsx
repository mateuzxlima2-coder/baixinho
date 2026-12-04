import React, { useState } from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import { MENU_CATEGORIES, NavTabId, RESTAURANT_INFO } from '../data/menuData';
import { CrossedForksMark } from './GrillIllustrations';

interface HeroSectionProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId, scrollToSection?: boolean) => void;
  onOpenReservation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeTab,
  onSelectTab,
  onOpenReservation,
}) => {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-white/10 bg-[#121212]"
    >
      {/* Subtle warm charcoal-ember atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 0%, rgba(200, 169, 81, 0.11) 0%, rgba(217, 35, 46, 0.06) 45%, rgba(18, 18, 18, 0) 80%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[auto_1fr] lg:gap-12">
          {/* Official Restaurant Emblem */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-2xl border border-[#C8A951]/40 bg-[#1A1A1A] shadow-2xl shadow-black/60">
              {!logoFailed ? (
                <img
                  src={RESTAURANT_INFO.logoPath}
                  alt="Logo oficial da Churrascaria do Baixinho — Churrasco de qualidade é aqui!"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                  <CrossedForksMark className="h-12 w-12 text-[#C8A951] mb-3" />
                  <span className="font-display text-lg font-bold text-[#F4EFE6]">
                    {RESTAURANT_INFO.name}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* House Identity & Quick Actions */}
          <div className="text-center lg:text-left">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#C8A951]">
              Cardápio Digital · {RESTAURANT_INFO.city}
            </p>

            <h1 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4EFE6] [text-wrap:balance]">
              {RESTAURANT_INFO.name}
            </h1>

            <p className="mt-3 text-lg sm:text-xl italic font-medium text-[#E7D8B6]">
              “{RESTAURANT_INFO.signature}”
            </p>

            {/* Unboxed Exact Address Line */}
            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 gap-y-1 text-sm text-[#B8B0A2]">
              <span>{RESTAURANT_INFO.fullAddress}</span>
            </div>

            {/* Menu Category Filter Bar + Separate Venue / Reservation Actions */}
            <div className="mt-7 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                {/* Food Menu Filters Only */}
                <div
                  role="tablist"
                  aria-label="Filtrar categorias do cardápio"
                  className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-lg bg-[#1A1A1A] p-1.5 border border-white/10"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'all'}
                    onClick={() => onSelectTab('all', false)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A951] ${
                      activeTab === 'all'
                        ? 'bg-[#C8A951] text-[#121212]'
                        : 'text-[#B8B0A2] hover:text-[#F4EFE6]'
                    }`}
                  >
                    Todo o Cardápio
                  </button>
                  {MENU_CATEGORIES.map((cat) => {
                    const isActive = activeTab === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onSelectTab(cat.id, false)}
                        className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A951] ${
                          isActive
                            ? 'bg-[#C8A951] text-[#121212]'
                            : 'text-[#B8B0A2] hover:text-[#F4EFE6]'
                        }`}
                      >
                        {cat.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dedicated Venue & Table Reservation Row */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D9232E] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F4EFE6] hover:bg-[#b91c26] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A951]"
                >
                  <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Reservar Mesa</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTab('local', true)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A951] ${
                    activeTab === 'local'
                      ? 'border-[#C8A951] bg-[#C8A951] text-[#121212]'
                      : 'border-[#C8A951]/45 bg-[#1A1A1A] text-[#F4EFE6] hover:border-[#C8A951] hover:bg-[#22201E]'
                  }`}
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Conhecer Nosso Local</span>
                </button>

                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#1A1A1A] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#B8B0A2] hover:text-[#F4EFE6] hover:border-white/25 transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A951]"
                >
                  <span>Abrir no Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
