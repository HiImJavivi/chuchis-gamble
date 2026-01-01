import React from 'react';

export const ChuchiCoin = ({ className = "w-8 h-8", style = {} }: { className?: string, style?: React.CSSProperties }) => (
    <svg
        viewBox="0 0 100 100"
        className={`${className} drop-shadow-md`}
        style={style}
        xmlns="http://www.w3.org/2000/svg"
    >
        {/* Outer Ring */}
        <circle cx="50" cy="50" r="45" fill="#ca8a04" stroke="#fcd34d" strokeWidth="4" />

        {/* Inner recessed area */}
        <circle cx="50" cy="50" r="35" fill="#a16207" stroke="#854d0e" strokeWidth="2" />

        {/* "C" Logo */}
        <text
            x="50"
            y="68"
            fontSize="50"
            fontWeight="900"
            textAnchor="middle"
            fill="#fcd34d"
            fontFamily="serif" // Serif looks more like currency
            style={{ filter: 'drop-shadow(2px 2px 0px #713f12)' }}
        >
            C
        </text>

        {/* Shine effect */}
        <path d="M 25 25 Q 50 5 75 25" stroke="rgba(255,255,255,0.4)" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
);
