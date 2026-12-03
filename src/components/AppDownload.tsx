import React, { useState } from 'react';
import { MapPin, Search, ShoppingBag, Star } from 'lucide-react';
import { HERO_IMAGE } from '../data/menuData';
import { TornTopDivider } from './Icons';

interface AppDownloadProps {
  onSelectStore: (store: 'Google Play' | 'App Store') => void;
}

export function AppDownload({ onSelectStore }: AppDownloadProps) {
  const [phoneImgError, setPhoneImgError] = useState(false);

  return (
    <section aria-labelledby="app-download-heading" className="mt-10 relative">
      {/* Irregular Cream-to-Orange Torn Edge Transition */}
      <div className="w-full overflow-hidden leading-none -mb-px">
        <TornTopDivider className="w-full h-7 sm:h-10 block" />
      </div>

      <div className="bg-[#FD9519] pt-6 pb-12 md:pt-8 md:pb-14">
        <div className="burgvoid-container">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-10">
            {/* Left Smartphone App Preview Mockup */}
            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="w-[230px] sm:w-[250px] bg-[#12212B] rounded-[34px] p-2.5 shadow-[0_18px_40px_rgba(18,33,43,0.28)] md:-rotate-6 transition-transform duration-300 hover:rotate-0">
                {/* Speaker Notch */}
                <div className="mx-auto w-20 h-4 bg-[#12212B] rounded-b-xl relative z-10 flex items-center justify-center">
                  <span className="w-8 h-1 rounded-full bg-[#2b3f4e]" />
                </div>

                {/* Inner Screen */}
                <div className="bg-[#FDF6EE] rounded-[24px] overflow-hidden -mt-2 pt-4 px-3.5 pb-4 text-[#12212B]">
                  <div className="flex items-center justify-between text-[10px] font-semibold text-[#66594F]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#C25E1B]" aria-hidden="true" />
                      São Paulo, Brasil
                    </span>
                    <ShoppingBag className="w-3.5 h-3.5 text-[#12212B]" aria-hidden="true" />
                  </div>

                  <div className="mt-2.5 flex items-center gap-1.5 bg-[#FFFFFE] border border-[#E9DCCB] rounded-full px-2.5 py-1.5 text-[10px] text-[#66594F]">
                    <Search className="w-3 h-3" aria-hidden="true" />
                    <span>Buscar na BurgVoid...</span>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-2">
                    <div className="text-left">
                      <div className="text-[8px] font-bold uppercase tracking-wider text-[#C25E1B]">
                        Grelhado na Hora
                      </div>
                      <div className="font-display font-black uppercase leading-[0.95] text-[18px] text-[#12212B] mt-0.5">
                        FEITO
                        <span className="block text-[#FD9519]">MELHOR.</span>
                      </div>
                      <div className="mt-1.5 inline-flex items-center gap-1 text-[9px] font-bold text-[#12212B]">
                        <Star className="w-2.5 h-2.5 fill-[#FD9519] text-[#FD9519]" aria-hidden="true" />
                        <span>4,9 · Entrega 15m</span>
                      </div>
                    </div>

                    <div className="w-24 h-20 shrink-0 flex items-center justify-center">
                      {!phoneImgError ? (
                        <img
                          src={HERO_IMAGE}
                          alt="Prévia do aplicativo BurgVoid"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() => setPhoneImgError(true)}
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                      ) : (
                        <div className="w-full h-full rounded-xl bg-[#FCE0BB]" />
                      )}
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="bg-[#FDF5E9] rounded-xl p-2 text-left">
                      <div className="text-[9px] font-extrabold text-[#12212B]">CARNE &amp; QUEIJO</div>
                      <div className="text-[9px] font-bold text-[#C25E1B] tabular-nums">R$ 42,00</div>
                    </div>
                    <div className="bg-[#FDF5E9] rounded-xl p-2 text-left">
                      <div className="text-[9px] font-extrabold text-[#12212B]">COMBO</div>
                      <div className="text-[9px] font-bold text-[#C25E1B] tabular-nums">R$ 55,00</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right App CTA & Store Badges */}
            <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
              <h2
                id="app-download-heading"
                className="font-display font-black uppercase tracking-[-0.5px] text-[30px] sm:text-[38px] lg:text-[42px] text-[#12212B] leading-[1.02] text-balance"
              >
                BATEU A FOME?
              </h2>
              <p className="mt-1.5 font-display font-black uppercase text-[19px] sm:text-[23px] text-[#FFFFFE] leading-[1.15]">
                PEÇA MAIS FÁCIL PELO NOSSO APP!
              </p>
              <p className="mt-2.5 text-[13px] font-semibold text-[#12212B]/85 max-w-[440px]">
                Acompanhe o preparo na chapa em tempo real, desbloqueie combos exclusivos e repita seus pedidos favoritos em dois toques.
              </p>

              {/* Store Badges */}
              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3.5">
                <button
                  type="button"
                  onClick={() => onSelectStore('Google Play')}
                  className="inline-flex items-center gap-3 min-h-[50px] px-5 py-2 rounded-[12px] bg-[#12212B] text-[#FFFFFE] hover:bg-[#180D0A] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
                    <path d="M3.6 2.3C3.2 2.7 3 3.3 3 4v16c0 .7.2 1.3.6 1.7l.1.1 9-9v-.2l-9-9-.1.1z" fill="#32BBFF" />
                    <path d="M15.7 15.1l-3-3v-.2l3-3 .1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 2-.1 0z" fill="#FFCE00" />
                    <path d="M15.8 15l-3.1-3.1-9.1 9.1c.3.4.9.4 1.6 0l10.6-6z" fill="#F44336" />
                    <path d="M15.8 8.9L5.2 2.9c-.7-.4-1.3-.3-1.6 0l9.1 9.1 3.1-3.1z" fill="#00E676" />
                  </svg>
                  <span className="text-left leading-tight">
                    <span className="block text-[9px] font-semibold uppercase tracking-wider text-[#FCE0BB]">
                      Disponível no
                    </span>
                    <span className="block text-[15px] font-bold">Google Play</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectStore('App Store')}
                  className="inline-flex items-center gap-3 min-h-[50px] px-5 py-2 rounded-[12px] bg-[#12212B] text-[#FFFFFE] hover:bg-[#180D0A] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0" aria-hidden="true">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.12-.98.04-2.16.65-2.86 1.48-.62.72-1.17 1.89-1.02 3.01 1.09.08 2.19-.55 2.87-1.37z" />
                  </svg>
                  <span className="text-left leading-tight">
                    <span className="block text-[9px] font-semibold text-[#FCE0BB]">
                      Baixar na
                    </span>
                    <span className="block text-[15px] font-bold">App Store</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
