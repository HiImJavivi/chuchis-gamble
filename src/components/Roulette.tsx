"use client";

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Gift } from '@/types';
import { GiftCard } from './GiftCard';

interface RouletteProps {
    gifts: Gift[];
    onSpinStart?: () => void;
    onSpinEnd?: (winner: Gift) => void;
    isSpinning: boolean;
    winner?: Gift | null;
}

const CARD_WIDTH = 192; // w-48 is 12rem = 192px
const GAP = 16; // gap-4 is 1rem = 16px
const TOTAL_ITEM_WIDTH = CARD_WIDTH + GAP;

export const Roulette: React.FC<RouletteProps> = ({
    gifts,
    onSpinStart,
    onSpinEnd,
    isSpinning,
    winner
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [offset, setOffset] = useState(0);
    const [transitionEnabled, setTransitionEnabled] = useState(false);

    // Create a fixed tape of items just for display before spin
    // When spin starts, we will generate a simplified deterministic tape with the winner
    const [tape, setTape] = useState<Gift[]>([]);

    // Generate the tape only when a winner is decided or initially
    useEffect(() => {
        // Initial tape
        const initialTape = Array.from({ length: 50 }, () => gifts[Math.floor(Math.random() * gifts.length)]);
        setTape(initialTape);
    }, [gifts]);

    useEffect(() => {
        if (isSpinning && winner) {
            // Prepare the tape for the spin
            const winnerIndex = 40; // Land around index 40
            const newTape = Array.from({ length: 50 }, (_, i) => {
                if (i === winnerIndex) return winner;

                // Avoid placing the winner next to itself visually to prevent confusion
                let randomGift;
                do {
                    randomGift = gifts[Math.floor(Math.random() * gifts.length)];
                } while (
                    (Math.abs(i - winnerIndex) <= 2 && randomGift.id === winner.id)
                );

                return randomGift;
            });

            setTape(newTape);
            setTransitionEnabled(false);
            setOffset(0); // Reset position

            // Small delay to allow reset to render, then trigger spin
            setTimeout(() => {
                setTransitionEnabled(true);
                // Calculate random jitter within the card to make it look organic
                // Jitter between -40% and 40% of card width
                const jitter = (Math.random() - 0.5) * (CARD_WIDTH * 0.8);

                const landingPosition = (winnerIndex * TOTAL_ITEM_WIDTH) + jitter;
                setOffset(landingPosition);
            }, 100);
        }
    }, [isSpinning, winner, gifts]);

    const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
        // Ensure the event comes from the container transform, not a bubbling child event
        if (e.target !== containerRef.current || e.propertyName !== 'transform') {
            return;
        }

        if (isSpinning && onSpinEnd && winner) {
            onSpinEnd(winner);
        }
    };

    return (
        <div className="relative w-full overflow-hidden h-80 bg-gray-900 border-y-4 border-yellow-600 shadow-2xl">
            {/* Center Marker */}
            <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-yellow-500 z-20 shadow-[0_0_10px_rgba(234,179,8,0.8)] transform -translate-x-1/2"></div>

            {/* Fade Gradients */}
            <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-gray-900 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-gray-900 to-transparent z-10 pointer-events-none"></div>

            {/* Tape */}
            <div
                ref={containerRef}
                className="flex items-center h-full absolute left-1/2 -ml-24" // -ml-24 is -96px (192/2)
                style={{
                    transform: `translateX(-${offset}px)`,
                    transition: transitionEnabled ? 'transform 6s cubic-bezier(0.15, 0.85, 0.15, 1)' : 'none',
                    gap: `${GAP}px`
                }}
                onTransitionEnd={handleTransitionEnd}
            >
                {tape.map((gift, index) => (
                    <GiftCard
                        key={`${gift.id}-${index}`}
                        gift={gift}
                        className="opacity-90"
                    />
                ))}
            </div>
        </div>
    );
};
