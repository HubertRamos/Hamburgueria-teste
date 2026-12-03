import React from 'react';
import { Clock, MapPin, MessageSquare, Phone } from 'lucide-react';
import { BurgVoidLogoIcon } from './Icons';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenContact: () => void;
  onOpenOrder: () => void;
}

export function Footer({ onNavigate, onOpenContact, onOpenOrder }: FooterProps) {
  return (
    <footer id="contact" className="bg-[#12212B] text-[#FDF6EE] pt-10 pb-8">
      <div className="burgvoid-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#253a48]">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2.5"
            >
              <BurgVoidLogoIcon className="w-8 h-8" />
              <span className="font-display text-xl font-black tracking-tight text-[#FFFFFE]">
                BurgVoid
              </span>
            </a>
            <p className="mt-3 text-[13px] leading-[1.6] text-[#C9BBAA] max-w-[340px]">
              Hambúrgueres artesanais preparados diariamente com carne 100% fresca, queijos maturados derretidos e pães brioche quentinhos.
            </p>
          </div>

          {/* Visit & Hours */}
          <div className="md:col-span-4 space-y-2.5 text-[13px]">
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#FD9519]">
              Cozinha &amp; Entregas
            </h3>
            <p className="flex items-start gap-2.5 text-[#FDF6EE]/90">
              <MapPin className="w-4 h-4 text-[#FD9519] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Rua Augusta, 1480 — Jardins, São Paulo - SP</span>
            </p>
            <p className="flex items-center gap-2.5 text-[#FDF6EE]/90">
              <Clock className="w-4 h-4 text-[#FD9519] shrink-0" aria-hidden="true" />
              <span>Aberto todos os dias · 10h00 às 23h00</span>
            </p>
            <p className="flex items-center gap-2.5 text-[#FDF6EE]/90 tabular-nums">
              <Phone className="w-4 h-4 text-[#FD9519] shrink-0" aria-hidden="true" />
              <span>+55 (11) 3555-8420</span>
            </p>
          </div>

          {/* Actions */}
          <div className="md:col-span-3 flex flex-col items-start gap-2.5">
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#FD9519]">
              Links Rápidos
            </h3>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="text-[#FDF6EE]/85 hover:text-[#FD9519] transition-colors cursor-pointer"
              >
                Cardápio
              </button>
              <button
                type="button"
                onClick={() => onNavigate('promo')}
                className="text-[#FDF6EE]/85 hover:text-[#FD9519] transition-colors cursor-pointer"
              >
                Melhores Combos
              </button>
              <button
                type="button"
                onClick={onOpenOrder}
                className="text-[#FDF6EE]/85 hover:text-[#FD9519] transition-colors cursor-pointer"
              >
                Sacola de Pedidos
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="mt-2 inline-flex items-center gap-2 min-h-[42px] px-5 rounded-full bg-[#FD9519] text-[#12212B] text-[12px] font-extrabold hover:bg-[#E87908] transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Falar com a Cozinha / Eventos</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#C9BBAA]">
          <p>© {new Date().getFullYear()} BurgVoid Hamburgueria Artesanal. Todos os direitos reservados.</p>
          <p>Grelhado na hora · São Paulo, SP</p>
        </div>
      </div>
    </footer>
  );
}
