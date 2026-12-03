import React, { useState } from 'react';
import { PROMO_COMBO_IMAGE } from '../data/menuData';

interface PromoBannerProps {
  onOrderCombo: () => void;
}

export function PromoBanner({ onOrderCombo }: PromoBannerProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="promo"
      aria-labelledby="promo-combos-heading"
      className="relative overflow-hidden rounded-[20px] bg-[#12212B] text-[#FFFFFE]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Left Promotional Typography & CTA */}
        <div className="lg:col-span-5 relative z-20 px-6 py-8 sm:px-10 sm:py-10 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="flex items-center gap-2.5 mb-1">
            <span className="w-4 h-[2px] bg-[#FD9519]" aria-hidden="true" />
            <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#FCE0BB]">
              NOSSOS
            </span>
            <span className="w-4 h-[2px] bg-[#FD9519]" aria-hidden="true" />
          </div>

          {/* MELHORES COMBOS with subtle burst accent ticks */}
          <div className="relative inline-flex items-center justify-center">
            <svg
              viewBox="0 0 26 44"
              fill="none"
              className="hidden sm:block w-5 h-9 -ml-6 mr-1 text-[#FDF6EE]"
              aria-hidden="true"
            >
              <path d="M18 10L8 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M16 22H4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M18 34L8 38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>

            <h2
              id="promo-combos-heading"
              className="font-display font-black uppercase leading-[0.94] tracking-[-1px] text-[34px] sm:text-[42px] text-[#FDF6EE]"
            >
              MELHORES
              <span className="block text-[#FD9519] text-[34px] sm:text-[42px] mt-0.5">
                COMBOS
              </span>
            </h2>

            <svg
              viewBox="0 0 26 44"
              fill="none"
              className="hidden sm:block w-5 h-9 ml-1 text-[#FDF6EE]"
              aria-hidden="true"
            >
              <path d="M8 10L18 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M10 22H22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M8 34L18 38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          <p className="mt-3 text-[13px] font-medium text-[#FCE0BB]/90 max-w-[290px]">
            Economize até 15% ao combinar nossos hambúrgueres artesanais com batatas crocantes e bebidas geladas.
          </p>

          <button
            type="button"
            onClick={onOrderCombo}
            className="bv-btn bv-btn--promo mt-5 px-7 min-h-[44px] text-[13px] font-extrabold"
          >
            Pedir Combo
          </button>
        </div>

        {/* Right Showcase Trio Photography */}
        <div className="lg:col-span-7 relative h-[220px] sm:h-[270px] lg:h-[290px] w-full overflow-hidden">
          <div
            className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#12212B] to-transparent z-10 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="lg:hidden absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#12212B] to-transparent z-10 pointer-events-none"
            aria-hidden="true"
          />

          {!imgError ? (
            <img
              src={PROMO_COMBO_IMAGE}
              alt="Três hambúrgueres artesanais BurgVoid servidos em bandejas pretas e base de madeira"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-[#182c39] flex items-center justify-center p-6 text-center">
              <span className="font-display text-xl font-black text-[#FD9519]">
                COMBO TRIO ASSINATURA
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
