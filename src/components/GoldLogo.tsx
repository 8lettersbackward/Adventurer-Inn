/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, Sparkle, Sword } from 'lucide-react';

interface GoldLogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function GoldLogo({ className = '', iconOnly = false }: GoldLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Golden Shield Logo */}
      <div className="relative flex items-center justify-center w-12 h-12 flex-shrink-0 animate-pulse">
        {/* Outer Radiant Borders */}
        <div className="absolute inset-0 border border-amber-500/30 rounded-full scale-110 animate-spin-slow"></div>
        {/* Shield Border */}
        <Shield className="w-11 h-11 text-amber-500 stroke-[1.5]" />
        
        {/* Inner Content */}
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className="font-serif font-bold text-lg text-amber-100 tracking-tighter select-none mt-[-2px]">
            G
          </span>
          <div className="w-2.5 h-2 w bg-amber-500 rotate-45 mt-[-1px]"></div>
        </div>

        {/* Small Accents to mimic the custom star coronet and side wings */}
        <Sparkle className="absolute -top-1 w-3.5 h-3.5 text-amber-400 animate-bounce" />
        <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-1.5 h-3 bg-amber-500/25 rounded-l-md"></div>
        <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-3 bg-amber-500/25 rounded-r-md"></div>
      </div>

      {!iconOnly && (
        <div className="flex flex-col text-left">
          <h1 className="font-serif font-medium text-lg tracking-[0.18em] text-amber-100 uppercase leading-none drop-shadow-md">
            Guild Haven
          </h1>
          <span className="font-sans font-semibold text-[0.62rem] tracking-[0.24em] text-amber-500/90 uppercase mt-1 leading-none">
            Adventurer's Inn
          </span>
        </div>
      )}
    </div>
  );
}
