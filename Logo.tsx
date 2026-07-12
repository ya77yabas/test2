import React from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = '' }: LogoProps) {
  return (
    <div className={`flex flex-col items-center justify-center font-black ${className}`} id="brand-logo">
      <svg
        viewBox="0 0 160 120"
        fill="currentColor"
        className="w-full h-auto select-none overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="currentColor" strokeWidth="4" strokeLinejoin="round" id="logo-outline-group">
          {/* AFRO Text */}
          <path
            d="M20 50 C20 30, 30 25, 40 25 C50 25, 50 35, 45 45 C55 35, 65 35, 70 45 C75 35, 85 35, 90 45 C100 35, 110 38, 112 50 C113 58, 105 60, 95 58 C100 62, 95 68, 85 68 C75 68, 70 60, 72 52 C70 58, 60 62, 50 62 C40 62, 35 58, 38 50 C30 52, 20 60, 20 50 Z"
            fill="white"
            stroke="black"
            strokeWidth="5"
          />
          {/* WAVES Text */}
          <path
            d="M 12 75 C 10 58, 28 58, 30 70 C 35 58, 55 58, 55 70 C 60 58, 80 58, 80 70 C 85 58, 105 58, 105 70 C 110 58, 128 58, 126 75 C 124 92, 112 92, 108 80 C 105 92, 90 92, 86 80 C 82 92, 68 92, 64 80 C 60 92, 45 92, 40 80 C 35 92, 15 92, 12 75 Z"
            fill="white"
            stroke="black"
            strokeWidth="5"
          />
        </g>
        
        {/* Style fill letters inner shadows and details */}
        <text
          x="70"
          y="46"
          fontFamily="'Impact', 'Arial Black', sans-serif"
          fontSize="24"
          fontWeight="900"
          fill="white"
          textAnchor="middle"
          letterSpacing="4"
          transform="rotate(-5, 70, 46)"
        >
          AFRO
        </text>
        <text
          x="70"
          y="78"
          fontFamily="'Impact', 'Arial Black', sans-serif"
          fontSize="23"
          fontWeight="900"
          fill="white"
          textAnchor="middle"
          letterSpacing="2"
          transform="rotate(3, 70, 78)"
        >
          WAVES
        </text>
        
        {/* Decorative dynamic wave accent lines */}
        <path
          d="M 30 92 Q 70 102 110 92 Q 130 88 140 95"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M 40 98 Q 70 106 100 98"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.8"
        />
      </svg>
    </div>
  );
}
