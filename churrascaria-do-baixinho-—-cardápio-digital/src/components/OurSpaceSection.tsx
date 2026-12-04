import React, { useState } from 'react';
import { CalendarDays, Clock, ExternalLink, MapPin, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_INFO, VENUE_GALLERY } from '../data/menuData';
import { CrossedForksMark } from './GrillIllustrations';

interface OurSpaceSectionProps {
  onOpenReservation: () => void;
  isStandaloneView?: boolean;
  onBackToMenu?: () => void;
}

export const OurSpaceSection: React.FC<OurSpaceSectionProps> = ({
  onOpenReservation,
  isStandaloneView = false,
  onBackToMenu,
}) => {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [primarySpot, ...secondarySpots] = VENUE_GALLERY;

  return (
    <section
      id="secao-local"
      aria-labelledby="heading-local"
      className="scroll-mt-24 border-t border-[#C8A951]/25 bg-[#161412]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-18">
        {isStandaloneView && onBackToMenu && (
          <div className="mb-8 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <span className="text-xs font-semibold tracking-wide text-[#C8A951]">
              Espaço & Localização
            </span>
            <button
              type="button"
              onClick={onBackToMenu}
              className="text-sm font-semibold text-[#C8A951] hover:text-[#F4EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Voltar para o cardápio
            </button>
          </div>
        )}

        {/* Asymmetric Editorial Venue Showcase (Visually distinct from Menu Cards) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Editorial Story, Exact Address & Visit Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#C8A951] uppercase">
                Conheça o Ambiente
              </p>
              <h2
                id="heading-local"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4EFE6] [text-wrap:balance]"
              >
                Nosso Local em Pinheiros
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#B8B0A2] leading-relaxed">
                Mais do que o sabor na brasa, preparamos um espaço amplo e acolhedor no Centro de Pinheiros para receber famílias, amigos e quem busca uma refeição rápida com qualidade.
              </p>
            </div>

            {/* Host Card featuring Baixinho at the brick churrasqueira */}
            <div className="flex items-center gap-4 rounded-xl border border-[#C8A951]/30 bg-[#1A1A1A] p-4">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#C8A951]/40 bg-[#0E0D0C]">
                <img
                  src="/assets/aistudio/churrascariadobaixinho.oficial_DDjf1C9xf5L_cb375a1f.jpg"
                  alt="Baixinho em frente à churrasqueira com o boné e avental da casa"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
              <div>
                <span className="block text-xs font-semibold text-[#C8A951]">
                  Anfitrião da Casa
                </span>
                <p className="mt-0.5 font-display text-lg font-bold text-[#F4EFE6]">
                  Churrasco comandado pelo Baixinho
                </p>
                <p className="mt-1 text-xs text-[#B8B0A2] leading-relaxed">
                  Tradição, atendimento de perto e brasa acesa todos os dias para você se sentir em casa.
                </p>
              </div>
            </div>

            {/* Structured Venue Details (no price tags, pure hospitality layout) */}
            <div className="space-y-4 border-y border-white/10 py-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#D9232E] shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[#C8A951]">
                    Endereço Oficial
                  </span>
                  <p className="mt-0.5 text-sm font-medium text-[#F4EFE6] leading-relaxed">
                    {RESTAURANT_INFO.fullAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-[#C8A951] shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[#C8A951]">
                    Funcionamento
                  </span>
                  <p className="mt-0.5 text-sm text-[#B8B0A2]">
                    {RESTAURANT_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <UtensilsCrossed className="mt-0.5 h-5 w-5 text-[#C8A951] shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[#C8A951]">
                    Estrutura da Casa
                  </span>
                  <p className="mt-0.5 text-sm text-[#B8B0A2]">
                    Salão amplo para grupos e famílias · Churrasqueira na brasa e buffet quente à vista
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Venue Actions */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C8A951] px-5 py-3 text-sm font-semibold text-[#121212] hover:bg-[#d6b75d] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Como Chegar (Google Maps)</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenReservation}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D9232E]/70 bg-[#D9232E]/15 px-5 py-3 text-sm font-semibold text-[#F4EFE6] hover:bg-[#D9232E] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Reservar Mesa</span>
              </button>
            </div>
          </div>

          {/* Right Column: Asymmetric Architectural Photo Mosaic (1 Hero Photo + 2 Side Photos) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Wide Top Feature Image */}
            {primarySpot && (
              <figure className="sm:col-span-2 group relative overflow-hidden rounded-xl border border-[#C8A951]/30 bg-[#0E0D0C]">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  {!failedIds[primarySpot.id] ? (
                    <img
                      src={primarySpot.imageUrl}
                      alt={primarySpot.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [primarySpot.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <CrossedForksMark className="h-9 w-9 text-[#C8A951] mb-2" />
                      <span className="font-display text-base text-[#F4EFE6]">
                        {primarySpot.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <span className="font-display text-xl font-bold text-[#F4EFE6]">
                      {primarySpot.title}
                    </span>
                    <p className="mt-1 text-xs sm:text-sm text-[#E7D8B6]">
                      {primarySpot.caption}
                    </p>
                  </figcaption>
                </div>
              </figure>
            )}

            {/* Two Supporting Environment Photos */}
            {secondarySpots.map((spot) => (
              <figure
                key={spot.id}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0E0D0C]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {!failedIds[spot.id] ? (
                    <img
                      src={spot.imageUrl}
                      alt={spot.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [spot.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                      <CrossedForksMark className="h-8 w-8 text-[#C8A951] mb-2" />
                      <span className="font-display text-sm text-[#F4EFE6]">
                        {spot.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4">
                    <span className="font-display text-lg font-bold text-[#F4EFE6]">
                      {spot.title}
                    </span>
                    <p className="mt-0.5 text-xs text-[#E7D8B6]/95 line-clamp-2">
                      {spot.caption}
                    </p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
