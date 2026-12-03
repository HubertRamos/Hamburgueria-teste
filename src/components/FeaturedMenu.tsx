import React, { useState } from 'react';
import { MENU_ITEMS, MenuCategory, MenuItem } from '../data/menuData';
import { ProductCard } from './ProductCard';

interface FeaturedMenuProps {
  onSelectProduct: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

const CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'Destaques' },
  { id: 'burgers', label: 'Carne Bovina' },
  { id: 'chicken', label: 'Frango Crocante' },
  { id: 'combos', label: 'Combos' },
];

export function FeaturedMenu({ onSelectProduct, onQuickAdd }: FeaturedMenuProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');

  const visibleItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" aria-labelledby="featured-menu-heading">
      {/* Section Header with Orange Side Rules */}
      <div className="flex flex-col items-center text-center mb-6">
        <div className="flex items-center justify-center gap-3.5 sm:gap-5">
          <span className="w-8 sm:w-12 h-[3px] bg-[#FD9519] rounded-full" aria-hidden="true" />
          <h2
            id="featured-menu-heading"
            className="font-display font-black uppercase tracking-[-0.5px] text-[22px] md:text-[26px] text-[#12212B] leading-[1.1]"
          >
            NOSSO CARDÁPIO
          </h2>
          <span className="w-8 sm:w-12 h-[3px] bg-[#FD9519] rounded-full" aria-hidden="true" />
        </div>

        {/* Clean Interactive Filter Controls */}
        <div
          className="mt-4 inline-flex flex-wrap items-center justify-center gap-1.5 p-1 bg-[#FDF5E9] rounded-full border border-[#E9DCCB]"
          role="tablist"
          aria-label="Filtrar cardápio por categoria"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[36px] px-4 rounded-full text-[12px] font-bold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#12212B] text-[#FFFFFE]'
                    : 'text-[#66594F] hover:text-[#12212B]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-Column Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visibleItems.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            onSelect={onSelectProduct}
            onQuickAdd={onQuickAdd}
          />
        ))}
      </div>
    </section>
  );
}
