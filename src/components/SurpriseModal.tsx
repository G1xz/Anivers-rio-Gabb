"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const letterLines = [
  "Você é muito importante pra mim.",
  "Obrigado por fazer meus dias mais leves.",
  "É simples, mas é de coração.",
  "Te amo, Gabb ❤️",
];

const celebrationVideoSrc = encodeURI(
  "/Furina _ Happy Birthday To You🎂#genshinimpact #furina #shorts.mp4",
).replace(/#/g, "%23");

type SurpriseModalProps = {
  isOpen: boolean;
  showLetter: boolean;
  onRevealLetter: () => void;
};

export function SurpriseModal({
  isOpen,
  showLetter,
  onRevealLetter,
}: SurpriseModalProps) {
  const [activeLineIndex, setActiveLineIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!showLetter) return;

    let current = 0;
    let intervalId: NodeJS.Timeout | null = null;

    const kickoff = setTimeout(() => {
      setActiveLineIndex(0);
      intervalId = setInterval(() => {
        current += 1;
        if (current <= letterLines.length) {
          setActiveLineIndex(current);
        } else if (intervalId) {
          clearInterval(intervalId);
        }
      }, 5000);
    }, 0);

    return () => {
      clearTimeout(kickoff);
      if (intervalId) clearInterval(intervalId);
    };
  }, [showLetter]);

  const shouldShowText =
    showLetter &&
    activeLineIndex !== null &&
    activeLineIndex < letterLines.length;
  const shouldShowVideo =
    showLetter &&
    activeLineIndex !== null &&
    activeLineIndex >= letterLines.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-xl rounded-3xl bg-white/90 p-10 text-center shadow-2xl"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
          >
            {!showLetter ? (
              <>
                <p className="text-sm uppercase tracking-[0.4em] text-pink-400">
                  Surpresa desbloqueada
                </p>
                <h2 className="mt-4 text-3xl font-semibold text-rose-500">
                  Feliz aniversário! Você desbloqueou sua surpresa 💛
                </h2>
                <p className="mt-6 text-base text-rose-800/80">
                  Clique abaixo para ver a mensagem especial.
                </p>

                <button
                  onClick={onRevealLetter}
                  disabled={showLetter}
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-rose-400 via-pink-400 to-fuchsia-400 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-lg transition hover:scale-[1.02]"
                >
                  Ver mensagem especial
                </button>
              </>
            ) : null}

            <AnimatePresence>
              {showLetter && (
                <motion.div
                  className="mt-10 flex flex-col items-stretch rounded-2xl bg-white/80 p-6 text-left shadow-inner"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  {shouldShowText && (
                    <motion.p
                      key={activeLineIndex}
                      className="text-center text-2xl font-semibold leading-relaxed text-rose-700"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                    >
                      {letterLines[activeLineIndex ?? 0]}
                    </motion.p>
                  )}

                  {shouldShowVideo && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.8 }}
                    >
                      <video
                        key={celebrationVideoSrc}
                        controls
                        autoPlay
                        playsInline
                        className="h-64 w-full rounded-2xl border border-rose-100 object-cover shadow-lg"
                        src={celebrationVideoSrc}
                      />
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

