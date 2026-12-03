import React, { useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import {
  ADD_ON_OPTIONS,
  COMBO_DEALS,
  ComboDeal,
  MenuItem,
  formatRp,
} from '../data/menuData';

interface ProductModalProps {
  item: MenuItem | null;
  isComboSelectorOpen: boolean;
  onClose: () => void;
  onAddConfiguredItem: (payload: {
    id: string;
    name: string;
    unitPrice: number;
    image: string;
    quantity: number;
    details?: string;
  }) => void;
}

export function ProductModal({
  item,
  isComboSelectorOpen,
  onClose,
  onAddConfiguredItem,
}: ProductModalProps) {
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [imgError, setImgError] = useState(false);

  if (!item && !isComboSelectorOpen) {
    return null;
  }

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  if (isComboSelectorOpen) {
    const handleAddCombo = (combo: ComboDeal) => {
      onAddConfiguredItem({
        id: combo.id,
        name: combo.name,
        unitPrice: combo.price,
        image: combo.image,
        quantity: 1,
        details: combo.itemsIncluded.join(' · '),
      });
      onClose();
    };

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#12212B]/65 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-labelledby="combo-modal-title"
        onClick={onClose}
      >
        <div
          className="w-full max-w-[680px] max-h-[90vh] overflow-y-auto bg-[#FFFFFE] rounded-[24px] p-6 sm:p-8 shadow-[0_12px_32px_rgba(18,33,43,0.22)]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C25E1B]">
                Combos Especiais na Brasa
              </span>
              <h2
                id="combo-modal-title"
                className="font-display text-2xl font-black uppercase text-[#12212B] mt-0.5"
              >
                NOSSOS MELHORES COMBOS
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar modal de combos"
              className="w-11 h-11 rounded-full bg-[#FDF5E9] text-[#12212B] flex items-center justify-center hover:bg-[#FCE0BB] transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {COMBO_DEALS.map((combo) => (
              <div
                key={combo.id}
                className="rounded-[18px] bg-[#FDF5E9] p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-center"
              >
                <div className="w-full sm:w-40 h-32 rounded-[12px] overflow-hidden bg-[#12212B] shrink-0">
                  <img
                    src={combo.image}
                    alt={combo.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-[11px] font-bold text-[#C25E1B]">{combo.subtitle}</div>
                  <h3 className="text-[16px] font-extrabold uppercase text-[#12212B] mt-0.5">
                    {combo.name}
                  </h3>
                  <p className="text-[12px] text-[#66594F] mt-1 leading-[1.45]">
                    {combo.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-[16px] font-extrabold text-[#C25E1B]">
                        {formatRp(combo.price)}
                      </span>
                      <span className="text-[12px] font-semibold text-[#66594F] line-through">
                        {formatRp(combo.originalPrice)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddCombo(combo)}
                      className="bv-btn bv-btn--primary min-h-[40px] px-5 text-[12px]"
                    >
                      Adicionar Combo à Sacola
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!item) return null;

  const addOnsTotal = selectedAddOns.reduce((sum, id) => {
    const found = ADD_ON_OPTIONS.find((opt) => opt.id === id);
    return sum + (found ? found.price : 0);
  }, 0);

  const unitPrice = item.price + addOnsTotal;
  const totalPrice = unitPrice * quantity;

  const handleConfirmAdd = () => {
    const addOnNames = ADD_ON_OPTIONS.filter((opt) => selectedAddOns.includes(opt.id)).map(
      (opt) => opt.label
    );
    const detailParts = [...addOnNames, notes.trim()].filter(Boolean);

    onAddConfiguredItem({
      id: `${item.id}-${selectedAddOns.sort().join(',')}-${notes.trim()}`,
      name: item.name,
      unitPrice,
      image: item.image,
      quantity,
      details: detailParts.length > 0 ? detailParts.join(' · ') : undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#12212B]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[600px] max-h-[90vh] overflow-y-auto bg-[#FFFFFE] rounded-[24px] p-6 sm:p-7 shadow-[0_12px_32px_rgba(18,33,43,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2 text-[12px] font-semibold text-[#66594F]">
            <span>{item.calories}</span>
            <span aria-hidden="true">·</span>
            <span>Pronto em {item.prepTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do produto"
            className="w-11 h-11 rounded-full bg-[#FDF5E9] text-[#12212B] flex items-center justify-center hover:bg-[#FCE0BB] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Image & Title */}
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div className="sm:col-span-5 bg-[#FDF5E9] rounded-[18px] p-4 aspect-square flex items-center justify-center">
            {!imgError ? (
              <img
                src={item.image}
                alt={item.name}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-contain mix-blend-multiply"
              />
            ) : (
              <span className="font-display font-black text-[#12212B] text-center">
                {item.name}
              </span>
            )}
          </div>

          <div className="sm:col-span-7">
            <h2
              id="product-modal-title"
              className="font-display text-[24px] font-black uppercase text-[#12212B] leading-[1.1]"
            >
              {item.name}
            </h2>
            <div className="mt-1 text-[16px] font-extrabold text-[#C25E1B] tabular-nums">
              {formatRp(item.price)}
            </div>
            <p className="mt-2.5 text-[13px] leading-[1.5] text-[#66594F]">
              {item.fullDescription}
            </p>
            <div className="mt-3 text-[12px] font-medium text-[#12212B]">
              {item.ingredients.join(' · ')}
            </div>
          </div>
        </div>

        {/* Add-on Customizations */}
        <div className="mt-6 pt-5 border-t border-[#E9DCCB]">
          <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-[#12212B]">
            Personalize Seu Burger
          </h3>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ADD_ON_OPTIONS.map((opt) => {
              const checked = selectedAddOns.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleAddOn(opt.id)}
                  className={`flex items-center justify-between gap-2 min-h-[44px] px-3.5 py-2 rounded-[12px] border text-left text-[12px] font-semibold transition-colors cursor-pointer ${
                    checked
                      ? 'bg-[#FCE0BB]/60 border-[#FD9519] text-[#12212B]'
                      : 'bg-[#FFFFFE] border-[#E9DCCB] text-[#12212B] hover:border-[#FD9519]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center border ${
                        checked
                          ? 'bg-[#FD9519] border-[#FD9519] text-[#12212B]'
                          : 'border-[#C9BBAA]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                    </span>
                    <span>{opt.label}</span>
                  </span>
                  <span className="text-[#C25E1B] font-bold tabular-nums shrink-0">
                    +{formatRp(opt.price)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Kitchen Notes */}
        <div className="mt-4">
          <label
            htmlFor="kitchen-notes"
            className="block text-[12px] font-bold text-[#12212B] mb-1.5"
          >
            Observações para a Cozinha (Opcional)
          </label>
          <input
            id="kitchen-notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="ex: Sem picles, molho extra à parte"
            className="w-full h-11 px-3.5 rounded-[12px] bg-[#FFFFFE] border border-[#E9DCCB] text-[13px] text-[#12212B] placeholder:text-[#66594F] hover:border-[#FD9519]"
          />
        </div>

        {/* Quantity & Confirm Bar */}
        <div className="mt-6 pt-4 border-t border-[#E9DCCB] flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 rounded-full bg-[#FDF5E9] border border-[#E9DCCB] p-1">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Diminuir quantidade"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#12212B] hover:bg-[#FCE0BB] transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center text-[14px] font-extrabold text-[#12212B] tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Aumentar quantidade"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#12212B] hover:bg-[#FCE0BB] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirmAdd}
            className="bv-btn bv-btn--primary flex-1 sm:flex-none px-7 min-h-[46px] text-[13px] tabular-nums"
          >
            Adicionar ao Pedido · {formatRp(totalPrice)}
          </button>
        </div>
      </div>
    </div>
  );
}
