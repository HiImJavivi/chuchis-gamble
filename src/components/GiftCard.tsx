import React from 'react';
import { Gift } from '@/types';
import { RARITY_COLORS, RARITY_TEXT_COLORS } from '@/data/gifts';

interface GiftCardProps {
    gift: Gift;
    className?: string;
    revealed?: boolean;
}

export const GiftCard: React.FC<GiftCardProps> = ({ gift, className = '', revealed = false }) => {
    const colorClass = RARITY_COLORS[gift.rarity];
    const textClass = RARITY_TEXT_COLORS[gift.rarity];

    return (
        <div
            className={`
        w-48 h-64 shrink-0 
        flex flex-col items-center justify-center 
        border-b-4 ${colorClass} 
        bg-gray-800 
        relative overflow-hidden
        transition-transform hover:scale-105
        shadow-lg
        ${className}
      `}
        >
            <div className={`absolute top-0 right-0 p-2 text-xs font-bold uppercase ${textClass} opacity-75`}>
                {gift.rarity}
            </div>

            {/* Icon / Image Placeholder */}
            <div className={`w-24 h-24 mb-4 rounded-full bg-gray-900 flex items-center justify-center text-4xl overflow-hidden`}>
                {gift.image ? (
                    <img
                        src={gift.image}
                        alt={gift.name}
                        className={`w-full h-full object-cover transition-all duration-500 scale-125 ${!revealed ? 'blur-sm opacity-80' : 'scale-100 opacity-100'}`}
                    />
                ) : (
                    <span>🎁</span>
                )}
            </div>

            <div className="text-center px-2 w-full">
                <h3 className={`text-white font-bold text-sm truncate w-full transition-all duration-300 ${!revealed ? 'text-gray-400' : ''}`}>
                    {revealed ? gift.name : '?????'}
                </h3>
                <p className="text-gray-400 text-xs mt-1 line-clamp-2 transition-opacity duration-300 opacity-100">
                    {gift.description}
                </p>
            </div>
        </div>
    );
};
