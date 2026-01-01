import React, { useEffect, useState } from 'react';
import { Gift } from '@/types';

interface WinModalProps {
    gift: Gift | null;
    isOpen: boolean;
    onClose: () => void;
}

export const WinModal: React.FC<WinModalProps> = ({ gift, isOpen, onClose }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen && gift) {
            // Trigger animation frame
            requestAnimationFrame(() => {
                setIsVisible(true);
            });
        } else {
            const timer = setTimeout(() => setIsVisible(false), 0);
            return () => clearTimeout(timer);
        }
    }, [isOpen, gift]);

    if (!isOpen || !gift) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity duration-300">
            <div className="relative flex flex-col items-center">

                {/* Glow effect */}
                <div className="absolute inset-0 bg-yellow-500 blur-3xl opacity-20 rounded-full scale-150 animate-pulse"></div>

                <div
                    className={`
                        flex flex-col items-center transition-all duration-700 cubic-bezier(0.34, 1.56, 0.64, 1)
                        ${isVisible ? 'scale-100 opacity-100 rotate-0' : 'scale-0 opacity-0 -rotate-12'}
                    `}
                >
                    <h2 className="text-4xl font-black text-white mb-8 tracking-widest uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                        ¡Has Desbloqueado!
                    </h2>

                    <div className="transform scale-100 mb-8 p-6 bg-gray-800 rounded-xl border-4 border-yellow-500 shadow-[0_0_50px_rgba(234,179,8,0.5)] flex flex-col items-center max-w-sm w-full">
                        {/* Large Image */}
                        <div className="w-64 h-64 mb-6 rounded-full bg-gray-900 flex items-center justify-center overflow-hidden border-2 border-yellow-500/30 shadow-inner p-4">
                            {gift.image ? (
                                <img
                                    src={gift.image}
                                    alt={gift.name}
                                    className="w-full h-full object-contain drop-shadow-2xl"
                                />
                            ) : (
                                <span className="text-6xl">🎁</span>
                            )}
                        </div>

                        {/* Title & Description */}
                        <h3 className="text-3xl font-black text-white text-center mb-2 uppercase tracking-tight">
                            {gift.name}
                        </h3>
                        <p className="text-yellow-100/80 text-center font-medium text-lg">
                            {gift.description}
                        </p>
                        <div className="mt-4 px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded text-xs font-bold uppercase tracking-widest border border-yellow-500/50">
                            {gift.rarity}
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="mt-8 px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-full transition-colors uppercase tracking-wider shadow-lg hover:shadow-yellow-500/50"
                    >
                        Recoger Premio
                    </button>
                </div>
            </div>
        </div>
    );
};
