"use client";

import { useEffect, useRef } from "react";
import { SCORE_RANKS, TIER_LIST } from "@/lib/gameData";
import { TierIcon } from "@/components/TierIcon";

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HowToPlayModal({ isOpen, onClose }: HowToPlayModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const timer = setTimeout(() => closeBtnRef.current?.focus(), 60);
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      document.addEventListener("keydown", onKeyDown);
      return () => {
        clearTimeout(timer);
        document.removeEventListener("keydown", onKeyDown);
      };
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen, onClose]);

  return (
    <div
      className={`modal-backdrop${isOpen ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="howToTitle"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-head">
          <h2 className="modal-title" id="howToTitle">
            How to play
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close How to play"
          >
            ×
          </button>
        </div>

        <div className="kasavu-divider" aria-hidden="true">
          <svg viewBox="0 0 420 12" preserveAspectRatio="xMidYMid meet">
            <line x1="0" y1="6" x2="190" y2="6" stroke="var(--divider-gold)" strokeWidth="1.4" />
            <polygon points="200,6 210,1 220,6 210,11" fill="var(--divider-red)" />
            <line x1="230" y1="6" x2="420" y2="6" stroke="var(--divider-gold)" strokeWidth="1.4" />
          </svg>
        </div>

        <ol className="steps-list">
          <li className="step-item">
            <span className="step-num">1</span>
            <span>
              Answer <strong>7 prompts</strong> about Tamil Nadu — temples, hills, food, coasts and
              culture.
            </span>
          </li>
          <li className="step-item">
            <span className="step-num">2</span>
            <span>
              You have <strong>25 seconds</strong> per prompt. Type in English,{" "}
              <span className="tamil">தமிழ்</span>, or Tanglish.
            </span>
          </li>
          <li className="step-item">
            <span className="step-num">3</span>
            <span>
              Think off the beaten path! The <strong>rarest valid answer</strong> wins the highest
              score out of 700.
            </span>
          </li>
        </ol>

        <div className="kasavu-divider" aria-hidden="true">
          <svg viewBox="0 0 420 12" preserveAspectRatio="xMidYMid meet">
            <line
              x1="0"
              y1="6"
              x2="420"
              y2="6"
              stroke="var(--divider-gold)"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
          </svg>
        </div>

        <p className="tier-guide-title">Rarity Tiers</p>
        <ul className="tier-guide">
          {TIER_LIST.map((tier) => (
            <li
              key={tier.id}
              className="tier-guide-item"
              style={{ ["--item-accent" as string]: tier.cssAccent }}
            >
              <div className="tier-guide-icon">
                <TierIcon tierId={tier.id} />
              </div>
              <div>
                <div className="tier-guide-name tamil" lang="ta">
                  {tier.name}
                </div>
                <div className="tier-guide-sub">{tier.subtitle}</div>
              </div>
              <div className="tier-guide-pts">{tier.points} pts</div>
            </li>
          ))}
        </ul>

        <div className="kasavu-divider" aria-hidden="true">
          <svg viewBox="0 0 420 12" preserveAspectRatio="xMidYMid meet">
            <line
              x1="0"
              y1="6"
              x2="420"
              y2="6"
              stroke="var(--divider-gold)"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
          </svg>
        </div>

        <p className="tier-guide-title">Score Ranks (out of 700)</p>
        <ul className="rank-table">
          {SCORE_RANKS.map((rank) => (
            <li key={rank.label} className="rank-row">
              <span className="rank-score">{rank.label}</span>
              <span className="rank-name tamil" lang="ta">
                {rank.tamilName}
              </span>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: 18 }}>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Got it, let’s dive
          </button>
        </div>
      </div>
    </div>
  );
}
