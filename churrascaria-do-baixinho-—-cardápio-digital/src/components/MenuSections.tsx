import React, { useState } from 'react';
import { Flame } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuItem,
  NavTabId,
} from '../data/menuData';
import { CrossedForksMark } from './GrillIllustrations';

interface MenuSectionsProps {
  activeTab: NavTabId;
  onResetFilter: () => void;
}

interface DishPhotoProps {
  item: MenuItem;
  className?: string;
}

const DishPhoto: React.FC<DishPhotoProps> = ({ item, className = 'aspect-[4/3] w-full' }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#0E0D0C] ${className}`}
    >
      {!hasError ? (
        <>
          <img
            src={item.imageUrl}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
              item.imageClassName ?? 'object-center'
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
          />
        </>
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center p-4 text-center"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(200, 169, 81, 0.16) 0%, rgba(18, 18, 18, 0.96) 75%)',
          }}
        >
          <CrossedForksMark className="h-8 w-8 text-[#C8A951] mb-2" />
          <span className="font-display text-sm font-semibold text-[#F4EFE6]">
            {item.name}
          </span>
        </div>
      )}
    </div>
  );
};

export const MenuSections: React.FC<MenuSectionsProps> = ({
  activeTab,
  onResetFilter,
}) => {
  if (activeTab === 'local') {
    return null;
  }

  const visibleCategories =
    activeTab === 'all'
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((c) => c.id === activeTab);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 space-y-14 md:space-y-20">
      {activeTab !== 'all' && (
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <p className="text-sm text-[#B8B0A2]">
            Exibindo seção selecionada do cardápio
          </p>
          <button
            type="button"
            onClick={onResetFilter}
            className="text-sm font-semibold text-[#C8A951] hover:text-[#F4EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ver cardápio completo
          </button>
        </div>
      )}

      {visibleCategories.map((category) => {
        const items = MENU_ITEMS.filter((item) => item.category === category.id);

        return (
          <section
            key={category.id}
            id={`secao-${category.id}`}
            aria-labelledby={`heading-${category.id}`}
            className="scroll-mt-28"
          >
            {/* Editorial Section Header */}
            <div className="mb-7 flex flex-col gap-2 border-b border-[#C8A951]/25 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id={`heading-${category.id}`}
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4EFE6] [text-wrap:balance]"
                >
                  {category.sectionNumber}. {category.title}
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm sm:text-base text-[#B8B0A2] leading-relaxed">
                  {category.subtitle}
                </p>
              </div>
              <span className="text-xs font-medium text-[#C8A951] whitespace-nowrap shrink-0">
                {items.length} {items.length === 1 ? 'opção' : 'opções'}
              </span>
            </div>

            {/* 1. Rodízio & Brasa — Gold-bordered featured house cards with waiter skewer photography */}
            {category.id === 'rodizio' && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {items.map((item, idx) => (
                  <article
                    key={item.id}
                    className={`group flex flex-col justify-between overflow-hidden rounded-xl border transition-colors ${
                      idx === 0
                        ? 'border-[#C8A951]/55 bg-[#1A1A1A]'
                        : 'border-[#C8A951]/25 bg-[#1A1A1A]'
                    }`}
                  >
                    <div>
                      <DishPhoto
                        item={item}
                        className="aspect-[16/10] w-full border-b border-[#C8A951]/20"
                      />

                      <div className="p-6 sm:p-7">
                        <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#C8A951]">
                          <Flame className="h-3.5 w-3.5 text-[#D9232E]" aria-hidden="true" />
                          <span>{item.highlightNote}</span>
                        </div>

                        <h3 className="mt-2.5 font-display text-2xl font-bold text-[#F4EFE6]">
                          {item.name}
                        </h3>

                        <p className="mt-2.5 text-sm sm:text-base text-[#B8B0A2] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="mx-6 sm:mx-7 mb-6 sm:mb-7 flex flex-wrap items-baseline justify-between gap-2 border-t border-white/10 pt-4">
                      <span className="text-xs font-medium text-[#B8B0A2]">
                        Valor no salão
                      </span>
                      <div>
                        <span className="font-display text-2xl sm:text-3xl font-bold text-[#C8A951] tabular-nums">
                          {item.priceFormatted}
                        </span>
                        {item.unitLabel && (
                          <span className="ml-2 text-xs sm:text-sm text-[#B8B0A2]">
                            ({item.unitLabel})
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* 2. Picanha na Chapa — High-contrast showcase with sizzling chapa photography */}
            {category.id === 'picanha' && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#C8A951]/25 bg-[#1A1A1A]"
                  >
                    <div>
                      <DishPhoto
                        item={item}
                        className="aspect-[4/3] w-full border-b border-[#C8A951]/15"
                      />

                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#C8A951]">
                          <span>{item.highlightNote}</span>
                          {item.unitLabel && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#F4EFE6]">{item.unitLabel}</span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#F4EFE6]">
                          {item.name}
                        </h3>

                        <p className="mt-2 text-sm text-[#B8B0A2] leading-relaxed">
                          {item.description}
                        </p>

                        {item.detailNote && (
                          <p className="mt-3 text-xs text-[#B8B0A2]/85">
                            {item.detailNote}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mx-6 mb-6 pt-4 flex items-baseline justify-between gap-4 border-t border-white/10">
                      <span className="text-xs text-[#B8B0A2]">
                        {item.unitLabel ? `Porção · ${item.unitLabel}` : 'Na chapa'}
                      </span>
                      <span className="font-display text-2xl font-bold text-[#C8A951] tabular-nums">
                        {item.priceFormatted}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* 3. Pratos Comerciais — Clean 2-column editorial layout with dish photo & dotted leader price */}
            {category.id === 'comercial' && (
              <div className="rounded-xl border border-white/10 bg-[#1A1A1A] divide-y divide-white/10">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="group p-5 sm:p-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 flex-1 min-w-0">
                      <DishPhoto
                        item={item}
                        className="aspect-[4/3] w-full sm:w-36 md:w-44 shrink-0 rounded-lg border border-white/10"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-3">
                          <h3 className="font-display text-xl font-bold text-[#F4EFE6]">
                            {item.name}
                          </h3>
                          <div
                            aria-hidden="true"
                            className="hidden lg:block flex-1 border-b border-dotted border-[#C8A951]/35"
                          />
                        </div>

                        <p className="mt-1.5 text-sm sm:text-base text-[#B8B0A2] leading-relaxed max-w-2xl">
                          {item.description}
                        </p>

                        {item.detailNote && (
                          <p className="mt-2 text-xs text-[#C8A951]">
                            {item.detailNote}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end shrink-0 pt-3 sm:pt-0 border-t border-white/5 sm:border-t-0">
                      <span className="text-xs text-[#B8B0A2] sm:hidden">
                        Prato individual
                      </span>
                      <span className="font-display text-2xl sm:text-3xl font-bold text-[#C8A951] tabular-nums">
                        {item.priceFormatted}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* 4. Pratos Feitos (PF) — Practical & direct daily lunch cards with photos */}
            {category.id === 'pf' && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#1A1A1A] hover:border-[#C8A951]/35 transition-colors"
                  >
                    <div>
                      <DishPhoto
                        item={item}
                        className="aspect-[4/3] w-full border-b border-white/10"
                      />

                      <div className="p-6">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-display text-xl font-bold text-[#F4EFE6]">
                            {item.name}
                          </h3>
                          <span className="font-display text-xl font-bold text-[#C8A951] tabular-nums shrink-0">
                            {item.priceFormatted}
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm text-[#B8B0A2] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {item.detailNote && (
                      <div className="mx-6 mb-5 pt-3 border-t border-white/10 text-xs text-[#B8B0A2]">
                        {item.detailNote}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </main>
  );
};
