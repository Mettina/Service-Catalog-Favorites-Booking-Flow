"use client";
import Image from "next/image";
import { useState } from "react";
import {
  Sparkles,
  Scissors,
  Flower2,
  Hand,
  Brush,
  Droplets,
} from "lucide-react";

const ICONS = {
  skincare: Sparkles,
  hair: Scissors,
  massage: Flower2,
  nails: Hand,
  makeup: Brush,
  body: Droplets,
};

export default function ServiceImage({ service, size = 44 }) {
  const [stage, setStage] = useState(0);
  const Icon = ICONS[service.categoryId] || Sparkles;
  const imageName = service.name
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const sources = [
    `/images/services/${imageName}.jpg`,
    `/images/categories/${service.categoryId}.jpg`,
  ];
  const src = sources[stage];

  return (
    <>
      <Icon size={size} aria-hidden="true" />
      {src && (
        <Image
          src={src}
          alt={service.name}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
          loading="lazy"
          onError={() => setStage((current) => current + 1)}
        />
      )}
    </>
  );
}