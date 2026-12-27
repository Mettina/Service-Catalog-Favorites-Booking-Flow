"use client";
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
  const sources = [
    `/images/services/${service.id}.jpg`,
    `/images/categories/${service.categoryId}.jpg`,
  ];
  const src = sources[stage];

  return (
    <>
      <Icon size={size} aria-hidden="true" />
      {src && (
        <img
          src={src}
          alt={service.name}
          loading="lazy"
          onError={() => setStage(stage + 1)}
        />
      )}
    </>
  );
}