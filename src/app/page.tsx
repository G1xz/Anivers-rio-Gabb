"use client";

import {
  DraggableCharacter,
  type CharacterToken,
} from "@/components/DraggableCharacter";
import { DropZone } from "@/components/DropZone";
import { SurpriseModal } from "@/components/SurpriseModal";
import { useEffect, useRef, useState } from "react";

const kittyImageUrl = "/hello_kitty_PNG22.png";

const helloKittyStickers: CharacterToken[] = [
  {
    id: "kitty-bow",
    name: "Hello Kitty laço clássico",
    imageUrl: kittyImageUrl,
    accentColor: "#f79ac0",
    animation: { axis: "x", distance: 80, duration: 8, rotate: 5 },
    position: { top: "8%", left: "6%" },
  },
  {
    id: "kitty-dreamer",
    name: "Hello Kitty sonhadora",
    imageUrl: kittyImageUrl,
    accentColor: "#c4b3ff",
    animation: { axis: "x", distance: 70, duration: 9, rotate: 4 },
    position: { top: "5%", right: "8%" },
  },
  {
    id: "kitty-friend",
    name: "Hello Kitty amiga",
    imageUrl: kittyImageUrl,
    accentColor: "#f4d26a",
    animation: { axis: "x", distance: 90, duration: 10, rotate: 6 },
    position: { bottom: "12%", left: "calc(50% - 64px)" },
  },
  {
    id: "kitty-surf",
    name: "Hello Kitty surfista",
    imageUrl: kittyImageUrl,
    accentColor: "#8ed1f0",
    animation: { axis: "y", distance: 70, duration: 9, rotate: 4 },
    position: { left: "8%", top: "30%" },
  },
  {
    id: "kitty-blossom",
    name: "Hello Kitty flor",
    imageUrl: kittyImageUrl,
    accentColor: "#ffadc6",
    animation: { axis: "y", distance: 80, duration: 10, rotate: 5 },
    position: { right: "6%", top: "28%" },
  },
  {
    id: "kitty-star",
    name: "Hello Kitty estrelada",
    imageUrl: kittyImageUrl,
    accentColor: "#d4b8ff",
    animation: { axis: "x", distance: 110, duration: 11, rotate: 5 },
    position: { bottom: "18%", left: "8%" },
  },
  {
    id: "kitty-glow",
    name: "Hello Kitty brilhante",
    imageUrl: kittyImageUrl,
    accentColor: "#ffd27f",
    animation: { axis: "x", distance: 100, duration: 9.5, rotate: 5 },
    position: { bottom: "18%", right: "8%" },
  },
];

export default function Home() {
  const playAreaRef = useRef<HTMLDivElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [collectedIds, setCollectedIds] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const collectedCharacters = helloKittyStickers.filter((character) =>
    collectedIds.includes(character.id),
  );
  const allDelivered = collectedIds.length === helloKittyStickers.length;

  useEffect(() => {
    if (!allDelivered) return;
    const timeout = setTimeout(() => setIsModalOpen(true), 900);
    return () => clearTimeout(timeout);
  }, [allDelivered]);

  const handleDropAttempt = ({
    id,
    rect,
  }: {
    id: string;
    rect?: DOMRect;
  }) => {
    setIsDragging(false);
    if (!dropZoneRef.current || !rect || collectedIds.includes(id)) return;

    const basketRect = dropZoneRef.current.getBoundingClientRect();
    const overlaps =
      rect.left < basketRect.right &&
      rect.right > basketRect.left &&
      rect.top < basketRect.bottom &&
      rect.bottom > basketRect.top;

    if (overlaps) {
      setCollectedIds((prev) => [...prev, id]);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#ffe0f2,_#fff5fb,_#daf6ff,_#cbe8ff)] px-4">
      <main className="flex min-h-screen w-full items-center justify-center px-2 py-6">
        <div className="flex w-full max-w-[1300px] flex-col items-center gap-8">
          <div className="space-y-2 text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-rose-400">
              Missão do dia
            </p>
            <h1 className="text-3xl font-semibold text-rose-600 sm:text-4xl">
              Recupere todas as Hello Kitty para o Stitch comer (kkk)
            </h1>
            <p className="text-base text-rose-900/80">
              Arraste cada Hello Kitty até o cesto gigante para liberar o banquete secreto.
            </p>
          </div>

          <section
            ref={playAreaRef}
            className="relative flex w-full max-w-[1200px] min-h-[78vh] items-center justify-center overflow-hidden rounded-[48px] bg-gradient-to-br from-white/70 via-pink-50/60 to-sky-100/70 p-8 shadow-[0_30px_80px_rgba(255,192,203,0.35)]"
          >
            <DropZone
              ref={dropZoneRef}
              isHighlighted={isDragging}
              isCompleted={allDelivered}
              collectedCharacters={collectedCharacters}
            />

            {helloKittyStickers.map((character) => (
              <DraggableCharacter
                key={character.id}
                character={character}
                constraintsRef={playAreaRef}
                isCollected={collectedIds.includes(character.id)}
                onDragStart={() => setIsDragging(true)}
                onDropAttempt={handleDropAttempt}
              />
            ))}
          </section>
        </div>
      </main>

      <SurpriseModal
        isOpen={isModalOpen}
        showLetter={showLetter}
        onRevealLetter={() => setShowLetter(true)}
      />
    </div>
  );
}
