import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { MenuItem, formatRp } from '../data/menuData';

interface ProductCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export function ProductCard({ item, onSelect, onQuickAdd }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(item);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article
      className="group bg-[#FDF5E9] rounded-[18px] p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(24,13,10,0.08)] cursor-pointer"
      onClick={() => onSelect(item)}
    >
      <div>
        {/* Product Image */}
        <div className="w-full aspect-[1/0.85] flex items-center justify-center overflow-hidden rounded-[12px] mb-3">
          {!imgError ? (
            <img
              src={item.image}
              alt={`${item.name} — ${item.description}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full bg-[#FCE0BB]/40 rounded-[12px] flex items-center justify-center p-4 text-center">
              <span className="font-display text-sm font-black text-[#12212B] uppercase">
                {item.name}
              </span>
            </div>
          )}
        </div>

        {/* Title & Description */}
        <h3 className="text-[15px] md:text-[16px] font-extrabold tracking-[-0.2px] text-[#12212B] uppercase leading-[1.2]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(item);
            }}
            className="text-left hover:text-[#C25E1B] transition-colors focus-visible:outline-2"
          >
            {item.name}
          </button>
        </h3>

        <p className="mt-1.5 text-[12px] font-medium leading-[1.4] text-[#66594F] line-clamp-2 min-h-[34px]">
          {item.description}
        </p>
      </div>

      {/* Price & Quick Add */}
      <div className="mt-3 pt-2 flex items-center justify-between gap-2">
        <span className="text-[14px] font-extrabold text-[#C25E1B] tabular-nums">
          {formatRp(item.price)}
        </span>

        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Adicionar ${item.name} ao pedido`}
          className={`inline-flex items-center justify-center gap-1 min-h-[38px] px-3.5 rounded-full text-[12px] font-bold whitespace-nowrap shrink-0 transition-all duration-150 ${
            justAdded
              ? 'bg-[#34734B] text-white'
              : 'bg-[#FFFFFE] text-[#12212B] border border-[#E9DCCB] hover:bg-[#FD9519] hover:text-[#12212B] hover:border-[#FD9519]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Adicionado</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Adicionar</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
