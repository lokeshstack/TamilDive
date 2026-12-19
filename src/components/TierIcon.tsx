import React from "react";
import { TierId } from "@/lib/gameData";

interface TierIconProps {
  tierId: TierId;
}

export function TierIcon({ tierId }: TierIconProps) {
  switch (tierId) {
    case "plankton":
      return (
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="32" cy="34" r="21" fill="#704023" />
          <circle cx="29" cy="31" r="18" fill="#8d5734" />
          <circle cx="25" cy="26" r="10" fill="#a86d42" opacity="0.45" />
          <path
            d="M19 23 Q28 17 37 22"
            stroke="#c7956d"
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M22 46 Q32 51 44 43"
            stroke="#3c2010"
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.45"
          />
          <circle cx="26" cy="24" r="2.7" fill="#3a2011" />
          <circle cx="35" cy="23" r="2.7" fill="#3a2011" />
          <circle cx="31" cy="30" r="2.8" fill="#3a2011" />
          <path
            d="M20 38 Q32 45 45 36 A18 18 0 0 1 20 38 Z"
            fill="#fffaf0"
            opacity="0.16"
          />
        </svg>
      );

    case "schooler":
      return (
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M10 52 C10 26, 28 11, 54 10 C53 36, 38 52, 10 52 Z"
            fill="#237541"
          />
          <path
            d="M12 50 C14 28, 30 14, 52 12 C42 26, 28 38, 12 50 Z"
            fill="#46ae63"
          />
          <path
            d="M12 50 C24 38, 36 26, 52 12"
            stroke="#d5f2cb"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M24 38 L22 25 M32 30 L30 18 M40 22 L39 14 M28 34 L41 36 M36 26 L48 27"
            stroke="#d5f2cb"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path
            d="M8 55 L14 49"
            stroke="#1b5430"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "rare":
      return (
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M32 42 L32 56"
            stroke="#2c7a52"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M32 50 Q23 47 20 40 Q27 42 32 48 Z" fill="#3a9163" />
          <g transform="translate(32, 28)">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse
                key={angle}
                cx="0"
                cy="-12"
                rx="6.5"
                ry="10.5"
                fill="#fffdf6"
                stroke="#1f7f8a"
                strokeWidth="1.2"
                transform={`rotate(${angle})`}
              />
            ))}
            <circle r="5.5" fill="#f7c948" />
            <circle r="2.4" fill="#d88e0d" />
          </g>
        </svg>
      );

    case "deepcut":
      return (
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M12 56 Q20 34 45 10"
            stroke="#e5a11a"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M22 44 C18 28, 30 10, 47 9 C54 22, 42 40, 22 44 Z"
            fill="#146d7a"
          />
          <path
            d="M24 41 C22 27, 32 13, 45 11 C46 21, 36 35, 24 41 Z"
            fill="#29b396"
            opacity="0.72"
          />
          <ellipse
            cx="38"
            cy="23"
            rx="9"
            ry="11.5"
            transform="rotate(38 38 23)"
            fill="#f0b62f"
          />
          <ellipse
            cx="38"
            cy="23"
            rx="6.3"
            ry="8.4"
            transform="rotate(38 38 23)"
            fill="#167c8a"
          />
          <ellipse
            cx="38.5"
            cy="23.5"
            rx="3.8"
            ry="5.1"
            transform="rotate(38 38.5 23.5)"
            fill="#0f2c59"
          />
          <circle cx="40.5" cy="21" r="1.4" fill="#fffcf5" />
        </svg>
      );

    case "million":
      return (
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g stroke="#7a4b02" strokeWidth="0.9">
            <rect x="10" y="45" width="44" height="11" rx="1" fill="#c7810c" />
            <rect x="14" y="36" width="36" height="9" rx="1" fill="#dc9814" />
            <rect x="18" y="28" width="28" height="8" rx="1" fill="#eab020" />
            <rect x="22" y="20" width="20" height="8" rx="1" fill="#f5c63d" />
            <path d="M23 20 Q23 12 32 11 Q41 12 41 20 Z" fill="#ffe06e" />
          </g>
          <path d="M27 56 L27 49 Q32 45 37 49 L37 56 Z" fill="#6b3019" />
          <g fill="#ffe680">
            <circle cx="27" cy="10" r="1.8" />
            <circle cx="32" cy="8.5" r="2.2" />
            <circle cx="37" cy="10" r="1.8" />
          </g>
          <path
            d="M10 18 L12 14 L14 18 L18 20 L14 22 L12 26 L10 22 L6 20 Z"
            fill="#ffe680"
            opacity="0.9"
          />
          <path
            d="M51 12 L52.5 9 L54 12 L57 13.5 L54 15 L52.5 18 L51 15 L48 13.5 Z"
            fill="#ffe680"
            opacity="0.9"
          />
        </svg>
      );
  }
}
