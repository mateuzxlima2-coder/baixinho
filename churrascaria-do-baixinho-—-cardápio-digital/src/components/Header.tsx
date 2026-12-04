import React from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import { MENU_CATEGORIES, NavTabId, RESTAURANT_INFO } from '../data/menuData';

interface HeaderProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId, scrollToSection?: boolean) => void;
  onOpenReservation: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onOpenReservation,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#C8A951]/20 bg-[#121212]/95 backdrop-blur-md">
      {/* Desktop & Mobile primary 3-zone bar */}
      <div className="mx-auto flex h-12 md:h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line Brand wordmark */}
        <a
          href="#topo"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('all', false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-lg sm:text-xl font-bold tracking-wide text-[#F4EFE6] hover:text-[#C8A951] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A951] rounded-sm"
        >
          {RESTAURANT_INFO.name}
        </a>

        {/* Zone 2: Desktop 4 menu links + separated Nosso Local link */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-5 text-sm font-medium"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectTab(cat.id, true)}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A951] rounded-sm ${
                  isActive
                    ? 'text-[#C8A951]'
                    : 'text-[#B8B0A2] hover:text-[#F4EFE6]'
                }`}
              >
                {cat.shortLabel}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0.5 h-0.5 bg-[#C8A951]"
                  />
                )}
              </button>
            );
          })}

          <span aria-hidden="true" className="h-4 w-px bg-white/15 shrink-0" />

          <button
            type="button"
            onClick={() => onSelectTab('local', true)}
            className={`relative inline-flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A951] rounded-sm ${
              activeTab === 'local'
                ? 'text-[#C8A951]'
                : 'text-[#E7D8B6] hover:text-[#C8A951]'
            }`}
          >
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Nosso Local</span>
            {activeTab === 'local' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0.5 h-0.5 bg-[#C8A951]"
              />
            )}
          </button>
        </nav>

        {/* Zone 3: Single primary action CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenReservation}
            className="inline-flex items-center gap-2 rounded-lg bg-[#D9232E] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#F4EFE6] hover:bg-[#b91c26] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A951]"
          >
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Reservar Mesa</span>
          </button>
        </div>
      </div>

      {/* Mobile sticky navigation tabs */}
      <nav
        aria-label="Abas rápidas do cardápio e local"
        className="md:hidden border-t border-white/5 bg-[#161514]/95 px-3"
      >
        <div className="flex h-11 items-center gap-1 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => onSelectTab('all', false)}
            className={`px-3 min-h-[36px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#C8A951] text-[#121212]'
                : 'text-[#B8B0A2] hover:text-[#F4EFE6]'
            }`}
          >
            Cardápio
          </button>
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectTab(cat.id, true)}
                className={`px-3 min-h-[36px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#C8A951] text-[#121212]'
                    : 'text-[#B8B0A2] hover:text-[#F4EFE6]'
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
          <span aria-hidden="true" className="mx-1 h-4 w-px bg-white/15 shrink-0" />
          <button
            type="button"
            onClick={() => onSelectTab('local', true)}
            className={`inline-flex items-center gap-1 px-3 min-h-[36px] text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'local'
                ? 'border-[#C8A951] bg-[#C8A951] text-[#121212]'
                : 'border-[#C8A951]/35 text-[#E7D8B6] hover:border-[#C8A951]'
            }`}
          >
            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Nosso Local</span>
          </button>
        </div>
      </nav>
    </header>
  );
};
