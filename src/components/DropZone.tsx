"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { forwardRef } from "react";

import type { CharacterToken } from "./DraggableCharacter";

type DropZoneProps = {
  isHighlighted: boolean;
  isCompleted: boolean;
  collectedCharacters: CharacterToken[];
};

export const DropZone = forwardRef<HTMLDivElement, DropZoneProps>(
  ({ isHighlighted, isCompleted, collectedCharacters }, ref) => {
    return (
      <motion.div
        ref={ref}
        className="relative flex h-[420px] w-[360px] items-center justify-center"
        animate={{
          scale: isHighlighted ? 1.04 : 1,
          rotate: isHighlighted ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 12 }}
      >
        <span className="absolute inset-0 rounded-[52px] bg-gradient-to-br from-white/40 via-pink-50/70 to-sky-100/70 blur-3xl" />

        <div className="relative flex h-full w-full flex-col items-center justify-between rounded-[48px] border border-white/60 bg-gradient-to-br from-white/95 via-sky-50/85 to-pink-50/70 p-6 shadow-[0_30px_60px_rgba(158,186,255,0.35)]">
          <div className="flex flex-col items-center gap-3 text-center">
            <Image
              src="/Stitch-Desenho-PNG-300x210.png"
              alt="Stitch guardião"
              width={170}
              height={170}
              priority={false}
              className="h-28 w-28 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.18)]"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-600">
              Cesto do Stitch
            </p>
            <span className="h-1 w-20 rounded-full bg-sky-200/80" />
          </div>

          <div className="flex h-full w-full flex-col items-center justify-center rounded-[36px] border-2 border-sky-200/80 bg-white/90 p-4 shadow-inner">
            <div className="flex h-full w-full flex-col items-center justify-center rounded-[28px] border-2 border-dashed border-sky-300/80 bg-gradient-to-b from-white to-sky-50/70 p-4 text-center">
              {collectedCharacters.length ? (
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {collectedCharacters.map((character) => (
                    <span
                      key={character.id}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-white shadow"
                    >
                      <Image
                        src={character.imageUrl}
                        alt={character.name}
                        width={40}
                        height={40}
                        className="object-contain"
                      />
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-rose-500">
                  Solte Aqui
                </p>
              )}
            </div>
          </div>

          {isCompleted && (
            <motion.span
              className="pointer-events-none absolute bottom-6 h-24 w-24 rounded-full bg-yellow-200/80 blur-3xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, scale: [0.8, 1.1, 0.9, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
          )}
        </div>
      </motion.div>
    );
  },
);

DropZone.displayName = "DropZone";