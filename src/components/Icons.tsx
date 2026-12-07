import React from 'react';

interface IconProps {
  className?: string;
  'aria-hidden'?: boolean;
}

export function MarigoldIcon({ className = 'w-[22px] h-[22px]', 'aria-hidden': ariaHidden = true }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden={ariaHidden}>
      <g fill="#FFB703" stroke="#D62828" strokeWidth="1.5">
        <ellipse cx="50" cy="20" rx="11" ry="19" />
        <ellipse cx="50" cy="20" rx="11" ry="19" transform="rotate(45 50 50)" />
        <ellipse cx="50" cy="20" rx="11" ry="19" transform="rotate(90 50 50)" />
        <ellipse cx="50" cy="20" rx="11" ry="19" transform="rotate(135 50 50)" />
        <ellipse cx="50" cy="20" rx="11" ry="19" transform="rotate(180 50 50)" />
        <ellipse cx="50" cy="20" rx="11" ry="19" transform="rotate(225 50 50)" />
        <ellipse cx="50" cy="20" rx="11" ry="19" transform="rotate(270 50 50)" />
        <ellipse cx="50" cy="20" rx="11" ry="19" transform="rotate(315 50 50)" />
      </g>
      <circle cx="50" cy="50" r="12" fill="#D62828" />
      <circle cx="50" cy="50" r="5" fill="#FFF8E7" />
    </svg>
  );
}

export function StarIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#D62828"
        d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5 flex-none' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"
      />
    </svg>
  );
}

export function PhoneIcon({ className = 'w-5 h-5 flex-none' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.25 1z"
      />
    </svg>
  );
}

export function TickIcon({ className = 'w-6 h-6 flex-none mt-[2px]' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#FFB703" />
      <path
        d="M7 12.5l3.2 3.2L17 9"
        fill="none"
        stroke="#252525"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MailIcon({ className = 'w-6 h-6 flex-none mt-[3px]' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="3" fill="none" stroke="#D62828" strokeWidth="2" />
      <path d="M3 7l9 6 9-6" fill="none" stroke="#D62828" strokeWidth="2" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-6 h-6 flex-none mt-[3px]' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#D62828" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="#D62828" strokeWidth="2" />
      <circle cx="17" cy="7" r="1.2" fill="#D62828" />
    </svg>
  );
}

export function MapPinIcon({ className = 'w-6 h-6 flex-none mt-[3px]' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"
        fill="none"
        stroke="#D62828"
        strokeWidth="2"
      />
      <circle cx="12" cy="10" r="2.5" fill="#D62828" />
    </svg>
  );
}

export type DishIconKey =
  | 'pepperoni-pizza'
  | 'cheese-pizza'
  | 'veg-burger'
  | 'dahi-papdi'
  | 'dahi-puri'
  | 'papdi-chaat'
  | 'chaat-platter'
  | 'special-chaat';

export function DishIcon({ type }: { type: DishIconKey }) {
  switch (type) {
    case 'pepperoni-pizza':
      return (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#D62828" />
          <circle cx="11" cy="12" r="3" fill="#FFB703" />
          <circle cx="20" cy="14" r="3" fill="#FFB703" />
          <circle cx="15" cy="21" r="3" fill="#FFB703" />
        </svg>
      );
    case 'cheese-pizza':
      return (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]" aria-hidden="true">
          <path d="M16 3 3 27h26z" fill="#FFF8E7" stroke="#252525" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="14" cy="18" r="2" fill="#D62828" />
          <circle cx="19" cy="22" r="2" fill="#D62828" />
        </svg>
      );
    case 'veg-burger':
      return (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]" aria-hidden="true">
          <path d="M4 14a12 9 0 0 1 24 0z" fill="#D62828" />
          <rect x="3" y="16" width="26" height="4" rx="2" fill="#252525" />
          <path d="M4 22h24a8 6 0 0 1-24 0z" fill="#D62828" />
        </svg>
      );
    case 'dahi-papdi':
      return (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]" aria-hidden="true">
          <ellipse cx="16" cy="19" rx="13" ry="8" fill="#FFF8E7" stroke="#252525" strokeWidth="2" />
          <circle cx="12" cy="15" r="3" fill="#D62828" />
          <circle cx="19" cy="15" r="3" fill="#D62828" />
        </svg>
      );
    case 'dahi-puri':
      return (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]" aria-hidden="true">
          <circle cx="16" cy="16" r="11" fill="#FFF8E7" stroke="#252525" strokeWidth="2" />
          <circle cx="16" cy="16" r="4" fill="#D62828" />
        </svg>
      );
    case 'papdi-chaat':
      return (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]" aria-hidden="true">
          <path d="M5 8h22l-3 17H8z" fill="#FFF8E7" stroke="#252525" strokeWidth="2" strokeLinejoin="round" />
          <path d="M10 8c0-4 12-4 12 0" fill="none" stroke="#D62828" strokeWidth="2" />
        </svg>
      );
    case 'chaat-platter':
      return (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#FFF8E7" stroke="#252525" strokeWidth="2" />
          <circle cx="16" cy="16" r="8" fill="none" stroke="#D62828" strokeWidth="2" strokeDasharray="3 3" />
        </svg>
      );
    case 'special-chaat':
      return (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]" aria-hidden="true">
          <path d="M4 20c4-10 20-10 24 0z" fill="#FFF8E7" stroke="#252525" strokeWidth="2" />
          <path d="M8 14l2 4M16 12v6M24 14l-2 4" stroke="#D62828" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
