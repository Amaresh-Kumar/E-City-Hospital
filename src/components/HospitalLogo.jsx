import React from 'react';

export default function HospitalLogo({ className = "w-10 h-10", showText = true, textColor = "text-navy-950", tagColor = "text-slate-500" }) {
  return (
    <div className="flex items-center gap-3">
      {/* Official 4-Petal Medical Clover Emblem */}
      <div className={`${className} shrink-0 transition-transform hover:scale-105 duration-200`}>
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm" aria-hidden="true">
          <defs>
            <linearGradient id="ech-logo-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e6338a" />
              <stop offset="100%" stopColor="#a1135a" />
            </linearGradient>
          </defs>
          <g fill="url(#ech-logo-gradient)">
            <path d="M4 26 C4 12 12 4 26 4 L40 4 L40 18 C40 30 30 40 18 40 L4 40 Z" />
            <path d="M4 26 C4 12 12 4 26 4 L40 4 L40 18 C40 30 30 40 18 40 L4 40 Z" transform="translate(100 0) scale(-1 1)" />
            <path d="M4 26 C4 12 12 4 26 4 L40 4 L40 18 C40 30 30 40 18 40 L4 40 Z" transform="translate(0 100) scale(1 -1)" />
            <path d="M4 26 C4 12 12 4 26 4 L40 4 L40 18 C40 30 30 40 18 40 L4 40 Z" transform="translate(100 100) scale(-1 -1)" />
          </g>
        </svg>
      </div>

      {showText && (
        <div className="flex shrink-0 flex-col">
          <div className="flex items-baseline gap-1.5 whitespace-nowrap">
            <span className={`text-lg font-extrabold tracking-tight sm:text-xl ${textColor}`}>E-CITY</span>
            <span className="text-lg font-bold tracking-tight text-caringPink-600 sm:text-xl">HOSPITALS</span>
          </div>
          <span className={`whitespace-nowrap text-[10px] font-semibold tracking-wider uppercase -mt-0.5 ${tagColor}`}>
            Healing Hands · Caring Hearts
          </span>
        </div>
      )}
    </div>
  );
}
