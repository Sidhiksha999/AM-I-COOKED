"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import absolutelyCookingImg from "../../absolutely cooking.png";
import cookedImg from "../../cooked.png";
import cookingImg from "../../cooking.png";
import notCookedImg from "../../notcooked.png";
import slightlyCookedImg from "../../slightlycooked.png";
import type { VerdictLevel } from "@/types/verdict";

interface CatMemeMeta {
  image: StaticImageData;
  alt: string;
  tiltClass: string;
  fallbackText: string;
}

const CAT_MEMES: Record<VerdictLevel, CatMemeMeta> = {
  COOKED: {
    image: cookedImg,
    alt: "Crying cat reaction meme staring in despair for a cooked verdict",
    tiltClass: "rotate-1",
    fallbackText: "COOKED CAT MEME UNAVAILABLE",
  },
  "SLIGHTLY COOKED": {
    image: slightlyCookedImg,
    alt: "Close-up judgmental cat reaction meme for a slightly cooked verdict",
    tiltClass: "-rotate-1",
    fallbackText: "SLIGHTLY COOKED CAT MEME UNAVAILABLE",
  },
  "NOT COOKED": {
    image: notCookedImg,
    alt: "Cool cat wearing dark sunglasses meme for a not cooked verdict",
    tiltClass: "rotate-1",
    fallbackText: "NOT COOKED CAT MEME UNAVAILABLE",
  },
  COOKING: {
    image: cookingImg,
    alt: "Chaotic goofy cat sticking tongue out meme for a cooking verdict",
    tiltClass: "-rotate-1",
    fallbackText: "COOKING CAT MEME UNAVAILABLE",
  },
  "ABSOLUTELY COOKING": {
    image: absolutelyCookingImg,
    alt: "Emotional thumbs-up cat reaction meme for an absolutely cooking verdict",
    tiltClass: "rotate-1",
    fallbackText: "ABSOLUTELY COOKING CAT MEME UNAVAILABLE",
  },
};

export function CatReactionSticker({ verdict }: { verdict: VerdictLevel }) {
  const meta = CAT_MEMES[verdict] ?? CAT_MEMES["NOT COOKED"];
  const [assetFailed, setAssetFailed] = useState(false);

  useEffect(() => {
    setAssetFailed(false);
  }, [meta.image.src]);

  if (assetFailed) {
    return (
      <div
        role="img"
        aria-label={meta.alt}
        className={`w-44 h-36 bg-[#FFF5DF] text-[#211D19] border-2 border-[#211D19] hard-shadow-sm flex items-center justify-center p-3 text-center font-grotesk text-xs font-bold uppercase ${meta.tiltClass}`}
      >
        {meta.fallbackText}
      </div>
    );
  }

  return (
    <div
      className={`inline-block shrink-0 animate-cat-sticker ${meta.tiltClass}`}
    >
      <Image
        src={meta.image}
        alt={meta.alt}
        unoptimized
        priority
        onError={() => setAssetFailed(true)}
        className="w-40 sm:w-44 md:w-48 h-auto max-h-44 object-contain border-2 border-[#211D19] hard-shadow-sm block"
      />
    </div>
  );
}
