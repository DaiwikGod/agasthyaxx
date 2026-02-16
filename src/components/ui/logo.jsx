import React from 'react';

export default function Logo({ className = "", size = "default", showText = true }) {
  const sizes = {
    small: "w-8 h-8",
    default: "w-12 h-12",
    large: "w-16 h-16"
  };

  const textSizes = {
    small: "text-base",
    default: "text-xl",
    large: "text-2xl"
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* DNA Helix + A Logo */}
      <div className={`${sizes[size]} rounded-xl bg-gradient-to-br from-[#0A7E8C] to-[#1DA2B3] dark:from-[#0D9DAD] dark:to-[#4FD1C5] flex items-center justify-center shadow-lg`}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-3/5 h-3/5"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* DNA Helix representation */}
          <path
            d="M6 4C6 4 8 6 8 8C8 10 6 12 6 12M18 4C18 4 16 6 16 8C16 10 18 12 18 12M6 12C6 12 8 14 8 16C8 18 6 20 6 20M18 12C18 12 16 14 16 16C16 18 18 20 18 20M8 8L16 8M8 16L16 16"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Letter A in center */}
          <path
            d="M12 10L10.5 14H13.5L12 10Z"
            fill="white"
            opacity="0.9"
          />
          <circle cx="10.5" cy="14" r="0.8" fill="white" />
          <circle cx="13.5" cy="14" r="0.8" fill="white" />
        </svg>
      </div>
      
      {showText && (
        <span className={`${textSizes[size]} font-bold text-[#2C2C2E] dark:text-[#F5F5F5]`}>
          AgasthyaX
        </span>
      )}
    </div>
  );
}