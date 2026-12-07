import React, { useEffect, useState } from 'react';
import { NAV_LINKS, RESTAURANT_INFO, buildWhatsAppUrl } from '../data/restaurantData';
import { PhoneIcon, WhatsAppIcon } from './Icons';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#FFF8E7]/[0.97] border-b border-line">
      <div className="w-[min(1180px,92%)] mx-auto flex items-center justify-between gap-4 h-[72px]">
        <a
          href="#top"
          className="flex items-center gap-[10px] font-display text-[24px] max-[520px]:text-[20px] text-brand-red"
          aria-label="Demodekho Restaurant home"
        >
          <span className="w-10 h-10 rounded-[12px] bg-brand-red text-gold grid place-items-center text-[22px]">
            D
          </span>
          {RESTAURANT_INFO.shortName}
        </a>

        <nav aria-label="Main">
          <ul
            id="menu"
            className={`${
              menuOpen ? 'max-[820px]:flex' : 'max-[820px]:hidden'
            } flex gap-[28px] font-semibold max-[820px]:absolute max-[820px]:top-[72px] max-[820px]:left-0 max-[820px]:right-0 max-[820px]:bg-cream max-[820px]:flex-col max-[820px]:gap-0 max-[820px]:px-[4%] max-[820px]:py-2 max-[820px]:border-b max-[820px]:border-line`}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-[6px] border-b-2 border-transparent hover:border-gold transition-colors max-[820px]:block max-[820px]:py-[14px] max-[820px]:border-b max-[820px]:border-line max-[820px]:hover:border-line max-[820px]:hover:text-brand-red"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-[10px] items-center">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-[10px] py-[9px] px-[18px] rounded-full font-bold text-[15px] border-2 border-ink text-ink bg-transparent hover:bg-ink hover:text-cream active:scale-[0.97] transition-[transform,background-color,color] duration-150 max-[820px]:hidden"
          >
            <PhoneIcon />
            Call
          </a>
          <a
            href={buildWhatsAppUrl('Hello Demodekho Restaurant, I want to place an order.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-[10px] py-[9px] px-[18px] rounded-full font-bold text-[15px] border-2 border-transparent bg-brand-red text-cream hover:bg-brand-red-dark active:scale-[0.97] transition-[transform,background-color,color] duration-150 max-[820px]:hidden"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="menu"
            className="hidden max-[820px]:flex w-[44px] h-[44px] border-[1.5px] border-ink rounded-[12px] bg-transparent cursor-pointer items-center justify-center"
          >
            <span className="relative block w-5 h-[2px] bg-ink">
              <span className="absolute -top-[6px] left-0 block w-5 h-[2px] bg-ink" />
              <span className="absolute top-[6px] left-0 block w-5 h-[2px] bg-ink" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
