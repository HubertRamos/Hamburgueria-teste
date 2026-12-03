import React, { useState } from 'react';
import { HERO_IMAGE } from '../data/menuData';
import {
  FlameCircleBadgeIcon,
  FreshCircleBadgeIcon,
  HeroBrushSplash,
  HeroCurvedArrow,
} from './Icons';

interface HeroProps {
  onExploreMenu: () => void;
  onOrderNow: () => void;
}

export function Hero({ onExploreMenu, onOrderNow }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="pt-6 pb-8 md:pt-10 md:pb-12 overflow-hidden">
      <div className="burgvoid-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          {/* Left Copy & CTAs */}
          <div className="lg:col-span-5 flex flex-col items-start text-left relative z-10">
            <h1 className="font-display font-black uppercase tracking-[-1.5px] leading-[0.94] text-[48px] sm:text-[58px] lg:text-[68px] text-[#12212B] text-balance">
              FEITO
              <span className="block text-[#FD9519] mt-1">MELHOR.</span>
            </h1>

            <p className="mt-4 text-[15px] md:text-[17px] font-semibold leading-[1.4] text-[#12212B] max-w-[390px]">
              Hambúrgueres artesanais preparados com ingredientes frescos e sabores marcantes.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreMenu}
                className="bv-btn bv-btn--primary text-[13px] px-7 min-h-[46px] shadow-[0_6px_18px_rgba(253,149,25,0.28)]"
              >
                Ver Cardápio
              </button>
              <button
                type="button"
                onClick={onOrderNow}
                className="bv-btn bv-btn--secondary text-[13px] px-7 min-h-[46px]"
              >
                Pedir Agora
              </button>
            </div>

            {/* Two Clean Trust Highlights (unboxed, separated by hairline) */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <FreshCircleBadgeIcon className="w-10 h-10 shrink-0" />
                <div className="leading-tight">
                  <div className="text-[13px] font-extrabold text-[#12212B]">100%</div>
                  <div className="text-[11px] font-semibold text-[#66594F]">Ingredientes Frescos</div>
                </div>
              </div>

              <div className="hidden sm:block w-px h-8 bg-[#E9DCCB]" aria-hidden="true" />

              <div className="flex items-center gap-3">
                <FlameCircleBadgeIcon className="w-10 h-10 shrink-0" />
                <div className="leading-tight">
                  <div className="text-[13px] font-extrabold text-[#12212B]">Grelhado</div>
                  <div className="text-[11px] font-semibold text-[#66594F]">Na Perfeição</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Dominant Food Photography with Organic Brush Splash & Curved Arrow */}
          <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end">
            {/* Hand-drawn curved arrow pointing toward burger */}
            <div
              className="hidden md:block absolute left-0 bottom-20 lg:bottom-24 z-20 pointer-events-none"
              aria-hidden="true"
            >
              <HeroCurvedArrow className="w-24 h-16" />
            </div>

            {/* Organic Orange Brush Splash behind the burger */}
            <div
              className="absolute right-[-4%] top-[14%] w-[78%] max-w-[440px] pointer-events-none select-none z-0"
              aria-hidden="true"
            >
              <HeroBrushSplash className="w-full h-auto" />
            </div>

            {/* Hero Burger Photography */}
            <div className="relative z-10 w-full max-w-[580px] aspect-[4/3] flex items-center justify-center">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Hambúrguer duplo com queijo artesanal BurgVoid servido em tábua de madeira"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-contain mix-blend-multiply drop-shadow-[0_18px_28px_rgba(24,13,10,0.16)]"
                />
              ) : (
                <div className="w-full h-full rounded-2xl bg-[#FDF5E9] border border-[#E9DCCB] flex flex-col items-center justify-center p-8 text-center">
                  <span className="font-display text-2xl font-black text-[#12212B]">
                    DUPLO CHEESEBURGER ARTESANAL
                  </span>
                  <span className="mt-2 text-sm text-[#66594F]">
                    Carne grelhada na brasa, cheddar maturado e brioche tostado
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
