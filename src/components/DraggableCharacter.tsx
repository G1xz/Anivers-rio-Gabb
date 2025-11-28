"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { RefObject, useRef } from "react";

export type CharacterToken = {
  id: string;
  name: string;
  imageUrl: string;
  accentColor: string;
  animation?: {
    axis?: "x" | "y";
    distance?: number;
    duration?: number;
    rotate?: number;
  };
  position: Partial<Record<"top" | "left" | "right" | "bottom", string>>;
};

type DraggableCharacterProps = {
  character: CharacterToken;
  constraintsRef: RefObject<HTMLDivElement | null>;
  isCollected: boolean;
  onDragStart: () => void;
  onDropAttempt: (payload: { id: string; rect?: DOMRect }) => void;
};

export function DraggableCharacter({
  character,
  constraintsRef,
  isCollected,
  onDragStart,
  onDropAttempt,
}: DraggableCharacterProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const floatDuration =
    character.animation?.duration ??
    (6 +
      ((character.id.charCodeAt(0) +
        character.id.charCodeAt(character.id.length - 1)) %
        4));
  const axis = character.animation?.axis ?? "x";
  const distance = character.animation?.distance ?? 60;
  const rotateAmount = character.animation?.rotate ?? 6;
  const secondaryFloat = axis === "x" ? { y: [-6, 6] } : { x: [-6, 6] };

  if (isCollected) return null;

  return (
    <motion.button
      ref={cardRef}
      type="button"
      aria-label={character.name}
      className="group absolute flex h-28 w-28 items-center justify-center rounded-3xl bg-transparent p-0 shadow-[0_15px_40px_rgba(175,115,255,0.25)] focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-200 md:h-32 md:w-32"
      style={{
        ...character.position,
        boxShadow: `0 18px 38px ${character.accentColor}33`,
      }}
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.2}
      dragMomentum={false}
      whileTap={{ scale: 0.95 }}
      animate={{
        ...(axis === "x" ? { x: [-distance, distance] } : { y: [-distance, distance] }),
        ...secondaryFloat,
        rotate: [-rotateAmount, rotateAmount],
      }}
      transition={{
        duration: floatDuration,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      }}
      onDragStart={onDragStart}
      onDragEnd={() =>
        onDropAttempt({
          id: character.id,
          rect: cardRef.current?.getBoundingClientRect(),
        })
      }
    >
      <Image
        src={character.imageUrl}
        alt={character.name}
        width={128}
        height={128}
        className="pointer-events-none h-full w-full select-none object-contain"
        draggable={false}
        priority={false}
      />
    </motion.button>
  );
}

