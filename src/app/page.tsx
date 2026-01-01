"use client";

import React, { useState } from 'react';
import { GIFTS } from '@/data/gifts';
import { Gift } from '@/types';
import { Roulette } from '@/components/Roulette';
import { WinModal } from '@/components/WinModal';
import { GiftCard } from '@/components/GiftCard';
import { ChuchiCoin } from '@/components/ChuchiCoin';

export default function Home() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<Gift | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [inventory, setInventory] = useState<Gift[]>([]);
  const [chuchiCoins, setChuchiCoins] = useState(7);

  const handleSpinStart = () => {
    if (isSpinning || chuchiCoins <= 0) return;

    // Filter out gifts that have already been won
    const availableGifts = GIFTS.filter(
      (gift) => !inventory.some((i) => i.id === gift.id)
    );

    if (availableGifts.length === 0) {
      alert("¡Ya has conseguido todos los premios!");
      return;
    }

    // Weighted Probability Logic
    const RARITY_WEIGHTS: Record<string, number> = {
      common: 50,
      rare: 30,
      epic: 15,
      legendary: 5,
    };

    // Calculate total weight for *available* items
    const totalWeight = availableGifts.reduce((sum, gift) => sum + (RARITY_WEIGHTS[gift.rarity] || 10), 0);

    let randomValue = Math.random() * totalWeight;
    let selectedGift = availableGifts[availableGifts.length - 1]; // Default fallback

    for (const gift of availableGifts) {
      const weight = RARITY_WEIGHTS[gift.rarity] || 10;
      if (randomValue < weight) {
        selectedGift = gift;
        break;
      }
      randomValue -= weight;
    }

    setWinner(selectedGift);
    setIsSpinning(true);
    setChuchiCoins((prev) => prev - 1);
  };

  const handleSpinEnd = (gift: Gift) => {
    // Small delay to let the user see where it stopped
    setTimeout(() => {
      setIsSpinning(false);
      setShowModal(true);
      setInventory((prev) => [gift, ...prev]);
    }, 500);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 bg-slate-900 relative overflow-hidden font-sans">

      {/* Dynamic Background */}
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{ backgroundImage: "url('/images/background/background.png')" }}
        ></div>

        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>

        {/* Ambient colored spots */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]"></div>
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-600/30 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-yellow-600/20 rounded-full blur-[100px] animate-pulse delay-700"></div>
      </div>

      <header className="mb-12 text-center z-10 relative">
        <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600 uppercase tracking-tighter mb-2 drop-shadow-[0_2px_10px_rgba(234,179,8,0.5)] transform -rotate-2">
          Chuchis <span className="text-white drop-shadow-none">Gamble</span>
        </h1>
        <div className="inline-block px-4 py-1 bg-black/50 rounded-full border border-yellow-500/30 backdrop-blur-md">
          <p className="text-yellow-100 font-bold tracking-widest text-xs uppercase">Est. 2026 • Official Casino</p>
        </div>
      </header>

      <main className="w-full max-w-5xl flex flex-col items-center gap-12 z-10 relative">

        {/* The Roulette Section */}
        <section className="w-full relative group">
          {/* Decorative Casino Border */}
          <div className="absolute -inset-[3px] bg-gradient-to-r from-yellow-500 via-purple-500 to-yellow-500 rounded-xl blur opacity-75 animate-pulse"></div>

          <div className="relative bg-black p-2 rounded-xl border border-yellow-600/50 shadow-2xl">
            {/* Lights top/bottom */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-50"></div>

            <Roulette
              gifts={GIFTS}
              isSpinning={isSpinning}
              winner={winner}
              onSpinEnd={handleSpinEnd}
            />
          </div>
        </section>

        {/* Controls */}
        <div className="flex flex-col items-center gap-6">

          <div className="flex items-center gap-4 bg-black/60 p-4 rounded-2xl border-2 border-yellow-500/50 shadow-[0_0_30px_rgba(234,179,8,0.15)]">
            <div className="flex gap-1">
              {Array.from({ length: chuchiCoins }).map((_, i) => (
                <ChuchiCoin key={i} className="w-8 h-8 animate-in zoom-in slide-in-from-bottom-2 fade-in duration-300" style={{ animationDelay: `${i * 50}ms` }} />
              ))}
              {/* Empty placeholders for spent coins */}
              {Array.from({ length: 7 - chuchiCoins }).map((_, i) => (
                <div key={`empty-${i}`} className="w-8 h-8 rounded-full border-2 border-dashed border-gray-700 bg-gray-900/50"></div>
              ))}
            </div>
            <div className="h-8 w-[2px] bg-gray-700 mx-2"></div>
            <div className="text-2xl font-black text-yellow-400 font-mono tracking-widest">
              x{chuchiCoins}
            </div>
          </div>

          <button
            onClick={handleSpinStart}
            disabled={isSpinning || chuchiCoins <= 0}
            className={`
              relative overflow-hidden group px-16 py-6 rounded-full font-black text-2xl uppercase tracking-widest transition-all duration-300
              ${isSpinning || chuchiCoins <= 0
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed border-4 border-gray-700'
                : 'bg-gradient-to-b from-green-500 to-green-700 text-white border-4 border-green-400 shadow-[0_0_40px_rgba(34,197,94,0.6)] hover:scale-105 hover:shadow-[0_0_60px_rgba(34,197,94,0.8)] active:scale-95'
              }
            `}
          >
            <span className="relative z-10 drop-shadow-md">
              {isSpinning ? 'Girando...' : chuchiCoins <= 0 ? 'Sin Saldo' : '¡JUGAR!'}
            </span>

            {/* Shimmer effect inside button */}
            {!isSpinning && chuchiCoins > 0 && (
              <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/25 to-transparent z-0"></div>
            )}
          </button>
        </div>

        {/* Inventory / History */}
        {inventory.length > 0 && (
          <section className="w-full mt-12 bg-black/40 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-black mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500 uppercase tracking-widest">
              Tu Botín
            </h3>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-yellow-600 scrollbar-track-black/20">
              {inventory.map((gift, idx) => (
                <div key={`${gift.id}-${idx}`} className="transform scale-90 hover:scale-100 transition-transform origin-center">
                  <GiftCard gift={gift} revealed={true} className="border-yellow-500/50 hover:border-yellow-400" />
                </div>
              ))}
            </div>
          </section>
        )}

      </main>

      <WinModal
        gift={winner}
        isOpen={showModal}
        onClose={closeModal}
      />

      <style jsx global>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
