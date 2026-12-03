import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BurgVoidLogoIcon } from './Icons';

interface HeaderProps {
  activeSection: string;
  cartCount: number;
  onOpenOrder: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Início' },
  { id: 'menu', label: 'Cardápio' },
  { id: 'promo', label: 'Combos' },
  { id: 'about', label: 'Sobre' },
  { id: 'contact', label: 'Contato' },
];

export function Header({ activeSection, cartCount, onOpenOrder, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDF6EE]/95 backdrop-blur-sm border-b border-[#E9DCCB]/70">
      <div className="burgvoid-container flex items-center justify-between gap-8 h-16 md:h-20">
        {/* Zone 1: Clean single-element Brand Lockup */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          aria-label="Início BurgVoid"
        >
          <BurgVoidLogoIcon className="w-8 h-8 md:w-9 md:h-9 transition-transform duration-150 group-hover:scale-105" />
          <span className="font-display text-xl md:text-[22px] font-black tracking-tight text-[#12212B]">
            BurgVoid
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navegação Principal">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`relative text-[13px] font-bold whitespace-nowrap shrink-0 py-1 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#C25E1B]'
                    : 'text-[#12212B] hover:text-[#C25E1B]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#FD9519] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenOrder}
            className="bv-btn bv-btn--dark text-[12px] md:text-[13px] px-5 min-h-[40px] md:min-h-[42px]"
          >
            Pedir Agora{cartCount > 0 ? ` (${cartCount})` : ''}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#12212B] hover:bg-[#FCE0BB]/50 transition-colors"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Navigation */}
      {mobileOpen && (
        <nav
          className="md:hidden bg-[#FDF6EE] border-t border-[#E9DCCB] px-5 py-4 flex flex-col gap-1"
          aria-label="Navegação Mobile"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`min-h-[44px] flex items-center px-3 rounded-lg text-[14px] font-bold transition-colors ${
                  isActive
                    ? 'bg-[#FCE0BB]/60 text-[#C25E1B]'
                    : 'text-[#12212B] hover:bg-[#FDF5E9]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
