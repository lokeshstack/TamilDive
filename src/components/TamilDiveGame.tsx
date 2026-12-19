"use client";

import { useCallback, useEffect, useRef, useState, FormEvent, CSSProperties } from "react";
import {
  AnswerEntry,
  DEFAULT_ANSWER_PLACEHOLDER,
  PROMPTS_PER_ROUND,
  PromptItem,
  SceneName,
  TIER_LIST,
  TIERS_BY_ID,
  getRankForScore,
  pickRandomPrompts
} from "@/lib/gameData";
import { StreakStore } from "@/lib/streakStore";
import { submitAnswer } from "@/lib/submitAnswer";
import { SceneryBackdrop } from "@/components/SceneryBackdrop";
import { FireworksCanvas } from "@/components/FireworksCanvas";
import { HowToPlayModal } from "@/components/HowToPlayModal";
import { TierIcon } from "@/components/TierIcon";

type ScreenName = "home" | "prompt" | "reveal" | "results";
type GameMode = "daily" | "practice";
type ThemeMode = "light" | "dark";

interface PendingSuggestion {
  rawAnswer: string;
  suggestedAnswer: string;
  suggestions: string[];
  reason: string;
  fromTimeout: boolean;
}

const TOTAL_SECONDS = 25;
const TIMER_CIRCUMFERENCE = 2 * Math.PI * 26; // r = 26 -> 163.36

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  );
}

interface SparkleSpec {
  id: number;
  size: number;
  dx: number;
  dy: number;
  color: string;
  delay: number;
}

function createSparkles(accentColor: string): SparkleSpec[] {
  if (prefersReducedMotion()) return [];
  const colors = [accentColor, "#f7c948", "#fffcf5", "#e05246"];
  return Array.from({ length: 14 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.25;
    const dist = 60 + Math.random() * 28;
    return {
      id: i,
      size: 5 + Math.random() * 5,
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist,
      color: colors[i % colors.length],
      delay: i * 0.025
    };
  });
}

function isSameNormalized(a: string, b?: string): boolean {
  if (!b) return true;
  return a.trim().toLowerCase().replace(/\s+/g, " ") === b.trim().toLowerCase().replace(/\s+/g, " ");
}

export default function TamilDiveGame() {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [screen, setScreen] = useState<ScreenName>("home");
  const [activeScene, setActiveScene] = useState<SceneName>("home");
  const [mode, setMode] = useState<GameMode>("daily");
  const [prompts, setPrompts] = useState<PromptItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerEntry[]>([]);
  const [totalScore, setTotalScore] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);
  const [streakCount, setStreakCount] = useState(0);

  const [inputValue, setInputValue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [inputHint, setInputHint] = useState("Press Enter to submit • Auto-submits at 0s");
  const [pendingSuggestion, setPendingSuggestion] = useState<PendingSuggestion | null>(null);
  const [lastReveal, setLastReveal] = useState<AnswerEntry | null>(null);
  const [sparkles, setSparkles] = useState<SparkleSpec[]>([]);
  const [revealKey, setRevealKey] = useState(0);

  const [remainingMs, setRemainingMs] = useState(TOTAL_SECONDS * 1000);
  const [timerPaused, setTimerPaused] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const timerRafRef = useRef<number | null>(null);
  const timerStartRef = useRef<number>(0);
  const timerBudgetRef = useRef<number>(TOTAL_SECONDS * 1000);
  const remainingMsRef = useRef<number>(TOTAL_SECONDS * 1000);
  const submittingRef = useRef(false);
  const hasSubmittedRef = useRef(false);
  const inputValueRef = useRef("");
  const currentPromptRef = useRef<PromptItem | undefined>(undefined);
  const previousRoundIdsRef = useRef<Set<string>>(new Set());
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const answerInputRef = useRef<HTMLInputElement | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);

  const currentPrompt = prompts[currentIndex];
  const secCeil = Math.ceil(Math.max(0, remainingMs) / 1000);
  const timerFraction = Math.max(0, remainingMs) / (TOTAL_SECONDS * 1000);
  const timerOffset = TIMER_CIRCUMFERENCE * (1 - timerFraction);
  const isUrgent = screen === "prompt" && secCeil <= 5 && !isSubmitting && !timerPaused;
  const timerColor = timerPaused
    ? "var(--turmeric)"
    : secCeil <= 5
      ? "var(--timer-red)"
      : secCeil <= 12
        ? "var(--timer-amber)"
        : "var(--timer-green)";

  useEffect(() => {
    inputValueRef.current = inputValue;
  }, [inputValue]);

  useEffect(() => {
    currentPromptRef.current = currentPrompt;
  }, [currentPrompt]);

  // Apply system theme preference on first mount & sync document attribute
  useEffect(() => {
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial: ThemeMode = prefersDark ? "dark" : "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
    setStreakCount(StreakStore.get().count);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Subtle pointer parallax on scenery layers (desktop fine-pointer devices)
  useEffect(() => {
    if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      if (prefersReducedMotion()) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * -18;
      const ny = (e.clientY / window.innerHeight - 0.5) * -10;
      document.documentElement.style.setProperty("--parallax-x", `${nx.toFixed(1)}px`);
      document.documentElement.style.setProperty("--parallax-y", `${ny.toFixed(1)}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2500);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRafRef.current !== null) {
      cancelAnimationFrame(timerRafRef.current);
      timerRafRef.current = null;
    }
  }, []);

  const finalizeReveal = useCallback((entry: AnswerEntry) => {
    setPendingSuggestion(null);
    setTimerPaused(false);
    setAnswers((prev) => [...prev, entry]);
    setTotalScore((prev) => prev + entry.points);
    setLastReveal(entry);
    setSparkles(
      entry.status === "valid"
        ? createSparkles(entry.tier.sparkle)
        : []
    );
    setRevealKey((k) => k + 1);
    setScreen("reveal");
    setIsSubmitting(false);
    submittingRef.current = false;
  }, []);

  const performSubmit = useCallback(
    async ({
      auto = false,
      overrideText,
      acceptedSuggestion = false
    }: {
      auto?: boolean;
      overrideText?: string;
      acceptedSuggestion?: boolean;
    } = {}) => {
      if (submittingRef.current || hasSubmittedRef.current) return;
      const prompt = currentPromptRef.current;
      if (!prompt) return;

      stopTimer();
      setTimerPaused(true);
      submittingRef.current = true;
      setIsSubmitting(true);
      setInputHint(
        auto
          ? "Time’s up! Checking your answer…"
          : acceptedSuggestion
            ? "Scoring your selected spelling…"
            : "Checking validity & rarity…"
      );

      const rawAnswer = (overrideText !== undefined ? overrideText : inputValueRef.current).trim();

      try {
        const result = await submitAnswer(prompt.id, rawAnswer, { acceptedSuggestion });
        const tier = TIERS_BY_ID[result.tierId] ?? TIER_LIST[0];

        // If Gemini is temporarily busy/unavailable or unconfigured, never award fake random points.
        // Pause the timer on the Prompt screen so the player can retry cleanly.
        if (result.status === "unavailable") {
          submittingRef.current = false;
          setIsSubmitting(false);
          setInputHint(
            result.reason || "AI judge is temporarily busy. Tap Submit to try again."
          );
          showToast(
            result.reason || "AI judge is briefly busy — tap Submit to retry."
          );
          return;
        }

        // If Gemini flagged a clear typo, pause timer and offer "Did you mean...?" chips
        if (result.status === "misspelled" && !acceptedSuggestion && result.suggestedAnswer) {
          const uniqueSuggestions =
            result.suggestions && result.suggestions.length > 0
              ? result.suggestions
              : [result.suggestedAnswer];

          setPendingSuggestion({
            rawAnswer,
            suggestedAnswer: result.suggestedAnswer,
            suggestions: uniqueSuggestions,
            reason: result.reason || `Did you mean "${result.suggestedAnswer}"?`,
            fromTimeout: auto || remainingMsRef.current <= 0
          });
          setIsSubmitting(false);
          submittingRef.current = false;
          setInputHint(
            auto || remainingMsRef.current <= 0
              ? "Pick a close match below or skip this prompt."
              : "Timer paused — pick a spelling match or edit your answer."
          );
          return;
        }

        hasSubmittedRef.current = true;
        setHasSubmitted(true);

        const entry: AnswerEntry = {
          prompt,
          text: rawAnswer,
          status: result.status,
          invalidKind: result.invalidKind,
          canonicalAnswer: result.canonicalAnswer,
          suggestions: result.suggestions,
          reason: result.reason,
          tier,
          points: result.points,
          funFact: result.funFact,
          isEmpty: Boolean(result.isEmpty || result.status === "empty"),
          source: result.source
        };

        finalizeReveal(entry);
      } catch (err) {
        submittingRef.current = false;
        setIsSubmitting(false);
        const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
        showToast(msg);
        if (remainingMsRef.current > 0 && !auto) {
          setTimerPaused(false);
          timerBudgetRef.current = remainingMsRef.current;
          timerStartRef.current = performance.now();
          const tick = (now: number) => {
            const elapsed = now - timerStartRef.current;
            const remaining = timerBudgetRef.current - elapsed;
            if (remaining <= 0) {
              remainingMsRef.current = 0;
              setRemainingMs(0);
              timerRafRef.current = null;
              if (!hasSubmittedRef.current && !submittingRef.current) {
                void performSubmit({ auto: true });
              }
              return;
            }
            remainingMsRef.current = remaining;
            setRemainingMs(remaining);
            timerRafRef.current = requestAnimationFrame(tick);
          };
          timerRafRef.current = requestAnimationFrame(tick);
        }
        setInputHint("Press Enter to submit • Auto-submits at 0s");
      }
    },
    [finalizeReveal, showToast, stopTimer]
  );

  const runTimerFrom = useCallback(
    (budgetMs: number) => {
      stopTimer();
      const clamped = Math.max(0, budgetMs);
      timerBudgetRef.current = clamped;
      timerStartRef.current = performance.now();
      remainingMsRef.current = clamped;
      setRemainingMs(clamped);
      setTimerPaused(false);

      if (clamped <= 0) {
        return;
      }

      const tick = (now: number) => {
        const elapsed = now - timerStartRef.current;
        const remaining = timerBudgetRef.current - elapsed;

        if (remaining <= 0) {
          remainingMsRef.current = 0;
          setRemainingMs(0);
          timerRafRef.current = null;
          if (!hasSubmittedRef.current && !submittingRef.current) {
            void performSubmit({ auto: true });
          }
          return;
        }

        remainingMsRef.current = remaining;
        setRemainingMs(remaining);
        timerRafRef.current = requestAnimationFrame(tick);
      };

      timerRafRef.current = requestAnimationFrame(tick);
    },
    [performSubmit, stopTimer]
  );

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      stopTimer();
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, [stopTimer]);

  // Start timer and focus input whenever entering a new prompt
  useEffect(() => {
    if (screen !== "prompt" || !currentPrompt) return;
    submittingRef.current = false;
    hasSubmittedRef.current = false;
    setIsSubmitting(false);
    setHasSubmitted(false);
    setPendingSuggestion(null);
    setInputValue("");
    inputValueRef.current = "";
    setInputHint("Press Enter to submit • Auto-submits at 0s");
    setActiveScene(currentPrompt.category);
    runTimerFrom(TOTAL_SECONDS * 1000);

    const t = setTimeout(() => {
      answerInputRef.current?.focus({ preventScroll: true });
    }, 120);
    return () => {
      clearTimeout(t);
      stopTimer();
    };
  }, [screen, currentIndex, currentPrompt, runTimerFrom, stopTimer]);

  // Move focus to Next button on Reveal screen
  useEffect(() => {
    if (screen !== "reveal") return;
    const t = setTimeout(() => {
      nextBtnRef.current?.focus({ preventScroll: true });
    }, 120);
    return () => clearTimeout(t);
  }, [screen, revealKey]);

  // Count-up score animation on Results screen
  useEffect(() => {
    if (screen !== "results") return;
    if (prefersReducedMotion()) {
      setDisplayScore(totalScore);
      return;
    }
    const start = performance.now();
    const duration = 900;
    let rafId = 0;
    const animate = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayScore(Math.round(totalScore * eased));
      if (p < 1) rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [screen, totalScore]);

  const startRound = (nextMode: GameMode) => {
    stopTimer();
    // Pick 7 unique random questions from the 30-question pool, avoiding last round's prompts
    const roundPrompts = pickRandomPrompts(PROMPTS_PER_ROUND, previousRoundIdsRef.current);
    previousRoundIdsRef.current = new Set(roundPrompts.map((p) => p.id));

    setMode(nextMode);
    setPrompts(roundPrompts);
    setCurrentIndex(0);
    setAnswers([]);
    setTotalScore(0);
    setDisplayScore(0);
    setLastReveal(null);
    setPendingSuggestion(null);
    setActiveScene(roundPrompts[0].category);
    setScreen("prompt");
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void performSubmit({ auto: false });
  };

  const handleAcceptSuggestion = (suggestion: string) => {
    setInputValue(suggestion);
    inputValueRef.current = suggestion;
    setPendingSuggestion(null);
    void performSubmit({
      auto: false,
      overrideText: suggestion,
      acceptedSuggestion: true
    });
  };

  const handleEditAfterSuggestion = () => {
    setPendingSuggestion(null);
    setInputHint("Fix your spelling and press Enter to submit.");
    if (remainingMsRef.current > 0) {
      runTimerFrom(remainingMsRef.current);
    }
    setTimeout(() => {
      answerInputRef.current?.focus({ preventScroll: true });
      answerInputRef.current?.select();
    }, 50);
  };

  const handleSkipMisspelled = () => {
    const prompt = currentPromptRef.current;
    if (!prompt || !pendingSuggestion) return;
    hasSubmittedRef.current = true;
    setHasSubmitted(true);
    finalizeReveal({
      prompt,
      text: pendingSuggestion.rawAnswer,
      status: "invalid",
      suggestions: pendingSuggestion.suggestions,
      reason: `Skipped — closest match was "${pendingSuggestion.suggestedAnswer}".`,
      tier: TIER_LIST[0],
      points: 0,
      funFact: `Try "${pendingSuggestion.suggestedAnswer}" next time!`,
      isEmpty: false
    });
  };

  const handleNext = () => {
    if (currentIndex < prompts.length - 1) {
      setCurrentIndex((i) => i + 1);
      setScreen("prompt");
    } else {
      if (mode === "daily") {
        const updated = StreakStore.recordDailyCompletion();
        setStreakCount(updated);
      }
      setActiveScene("results");
      setScreen("results");
    }
  };

  const handleGoHome = () => {
    stopTimer();
    setActiveScene("home");
    setScreen("home");
    setStreakCount(StreakStore.get().count);
  };

  const handleShare = async () => {
    const modeTag = mode === "practice" ? " (Practice)" : "";
    const date = StreakStore.todayKey();
    const emojiRow = answers
      .map((a) => (a.isEmpty ? "⏳" : a.status === "invalid" ? "❌" : a.tier.emoji))
      .join("");
    const rank = getRankForScore(totalScore).tamilName;
    const text = `TamilDive${modeTag}\n${date}\n${emojiRow}\nScore: ${totalScore}/700 · ${rank}`;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast("Copied emoji score card!");
    } catch {
      showToast("Copy unavailable — screenshot your card!");
    }
  };

  const isDark = theme === "dark";
  const revealIsBad = lastReveal ? lastReveal.isEmpty || lastReveal.status === "invalid" : false;
  const revealAccent = revealIsBad
    ? "var(--text-muted)"
    : lastReveal?.tier.cssAccent ?? "var(--turmeric)";
  const showFireworks = screen === "results" && totalScore >= 420;
  const streakUnit = streakCount === 1 ? "day" : "days";
  const inputLocked = isSubmitting || hasSubmitted || Boolean(pendingSuggestion);

  return (
    <>
      <SceneryBackdrop activeScene={activeScene} />
      <FireworksCanvas active={showFireworks} />

      {/* TOP FLOATING BAR */}
      <header className="topbar">
        <div className="topbar-left">
          <button
            type="button"
            className={`brand-mini${screen === "home" ? " is-hidden" : ""}`}
            onClick={handleGoHome}
            aria-label="Back to Home"
          >
            <span className="brand-mini-dot" aria-hidden="true" />
            <span>TamilDive</span>
          </button>
          <span className="mode-badge" hidden={mode !== "practice" || screen === "home"}>
            Practice
          </span>
        </div>

        <div className="topbar-right">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
            aria-label={isDark ? "Switch to light daytime theme" : "Switch to dark night theme"}
            title="Toggle light or dark theme"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {isDark ? (
                <>
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
                </>
              ) : (
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* MAIN CARD STAGE */}
      <main className="stage">
        <div className="glass-card">
          {/* Repeating kolam top ribbon */}
          <svg
            className="card-kolam-top"
            viewBox="0 0 560 18"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 0 14 Q 14 2 28 14 T 56 14 T 84 14 T 112 14 T 140 14 T 168 14 T 196 14 T 224 14 T 252 14 T 280 14 T 308 14 T 336 14 T 364 14 T 392 14 T 420 14 T 448 14 T 476 14 T 504 14 T 532 14 T 560 14"
              fill="none"
              stroke="var(--kolam-stroke)"
              strokeWidth="2"
            />
            <g fill="var(--divider-gold)" opacity="0.65">
              {Array.from({ length: 20 }, (_, i) => (
                <circle key={i} cx={14 + i * 28} cy={11} r={1.8} />
              ))}
            </g>
          </svg>

          {/* SCREEN 1: HOME */}
          <section
            className={`screen${screen === "home" ? " is-active" : ""}`}
            aria-labelledby="homeTitle"
          >
            <div className="home-wrap">
              <div className="home-emblem" aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
                  <path
                    d="M24 4 L29 14 L40 16 L32 24 L34 36 L24 30 L14 36 L16 24 L8 16 L19 14 Z"
                    stroke="var(--turmeric-deep)"
                    strokeWidth="2"
                    fill="rgba(247, 201, 72, 0.28)"
                  />
                  <circle cx="24" cy="22" r="6" fill="var(--kumkum)" />
                  <circle cx="24" cy="22" r="2.6" fill="#fffcf5" />
                </svg>
              </div>

              <h1 id="homeTitle" className="title-english">
                Tamil<span className="title-accent">Dive</span>
              </h1>
              <p className="tagline">Find the rarest answer.</p>

              <div className="kasavu-divider" aria-hidden="true">
                <svg viewBox="0 0 480 12" preserveAspectRatio="xMidYMid meet">
                  <line x1="0" y1="6" x2="205" y2="6" stroke="var(--divider-gold)" strokeWidth="1.5" />
                  <polygon points="216,6 222,1 228,6 222,11" fill="var(--divider-gold)" />
                  <polygon points="232,6 240,0 248,6 240,12" fill="var(--divider-red)" />
                  <polygon points="252,6 258,1 264,6 258,11" fill="var(--divider-gold)" />
                  <line x1="275" y1="6" x2="480" y2="6" stroke="var(--divider-gold)" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="streak-pill" aria-live="polite">
                <span className="streak-flame" aria-hidden="true">
                  🪔
                </span>
                <span>
                  Streak: {streakCount} {streakUnit}
                </span>
              </div>

              <div className="home-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => startRound("daily")}
                >
                  <span>Play Today&apos;s Dive</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>

                <button
                  type="button"
                  className="link-btn"
                  onClick={() => setModalOpen(true)}
                >
                  How to play
                </button>
              </div>

              <p className="home-meta">7 random prompts • 25s each • English, தமிழ் &amp; Tanglish</p>
            </div>
          </section>

          {/* SCREEN 3: PROMPT */}
          <section
            className={`screen${screen === "prompt" ? " is-active" : ""}`}
            aria-labelledby="promptText"
          >
            <div className="prompt-header">
              <div className="progress-group">
                <div className="progress-top">
                  <span className="progress-label">
                    {currentIndex + 1}/{prompts.length || PROMPTS_PER_ROUND}
                  </span>
                  <span className="category-chip">{currentPrompt?.categoryLabel}</span>
                </div>
                <div className="progress-dots" aria-hidden="true">
                  {prompts.map((p, idx) => (
                    <span
                      key={p.id}
                      className={
                        idx < currentIndex
                          ? "progress-dot is-done"
                          : idx === currentIndex
                            ? "progress-dot is-current"
                            : "progress-dot"
                      }
                    />
                  ))}
                </div>
              </div>

              <div
                className={`timer-wrap${isUrgent ? " is-urgent" : ""}${timerPaused ? " is-paused" : ""}`}
                role="timer"
                aria-live="off"
                aria-label={
                  timerPaused
                    ? `Timer paused at ${secCeil} seconds`
                    : `${secCeil} seconds remaining`
                }
              >
                <svg className="timer-svg" viewBox="0 0 64 64" aria-hidden="true">
                  <circle className="timer-track" cx="32" cy="32" r="26" />
                  <circle
                    className="timer-ring"
                    cx="32"
                    cy="32"
                    r="26"
                    strokeDasharray={TIMER_CIRCUMFERENCE}
                    strokeDashoffset={timerOffset.toFixed(2)}
                    style={{ stroke: timerColor }}
                  />
                </svg>
                <span className="timer-num">{secCeil}</span>
              </div>
            </div>

            <div className="kasavu-divider" aria-hidden="true">
              <svg viewBox="0 0 480 12" preserveAspectRatio="xMidYMid meet">
                <line x1="0" y1="6" x2="215" y2="6" stroke="var(--divider-gold)" strokeWidth="1.4" />
                <polygon points="224,6 230,2 236,6 230,10" fill="var(--divider-gold)" />
                <circle cx="240" cy="6" r="2.6" fill="var(--divider-red)" />
                <polygon points="244,6 250,2 256,6 250,10" fill="var(--divider-gold)" />
                <line x1="265" y1="6" x2="480" y2="6" stroke="var(--divider-gold)" strokeWidth="1.4" />
              </svg>
            </div>

            <div className="prompt-text-wrap">
              <h2 className="prompt-text" id="promptText">
                {currentPrompt?.text}
              </h2>
              <p className="prompt-tamil" lang="ta">
                {currentPrompt?.tamil}
              </p>
            </div>

            <form className="answer-form" onSubmit={handleFormSubmit} noValidate>
              <label htmlFor="answerInput" className="sr-only">
                Your answer
              </label>
              <input
                ref={answerInputRef}
                type="text"
                id="answerInput"
                className="answer-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={DEFAULT_ANSWER_PLACEHOLDER}
                disabled={inputLocked}
                autoComplete="off"
                autoCapitalize="words"
                enterKeyHint="send"
                maxLength={80}
              />

              {!pendingSuggestion && (
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={inputLocked}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner" aria-hidden="true" />
                      <span>Checking rarity…</span>
                    </>
                  ) : (
                    <span>Submit Answer</span>
                  )}
                </button>
              )}

              {/* INLINE "DID YOU MEAN...?" SPELLING SUGGESTION CARD */}
              {pendingSuggestion && (
                <div className="suggestion-card" role="region" aria-live="polite" aria-label="Spelling suggestions">
                  <div className="suggestion-head">
                    <span aria-hidden="true">✨</span>
                    <span>Did you mean…</span>
                  </div>
                  <p className="suggestion-reason">{pendingSuggestion.reason}</p>
                  <div className="suggestion-chips">
                    {pendingSuggestion.suggestions.map((sug, idx) => (
                      <button
                        key={sug}
                        type="button"
                        className={`suggestion-chip${idx === 0 ? " is-primary" : ""}`}
                        onClick={() => handleAcceptSuggestion(sug)}
                      >
                        {idx === 0 ? `Use “${sug}”` : sug}
                      </button>
                    ))}
                  </div>
                  <div className="suggestion-actions">
                    {!pendingSuggestion.fromTimeout ? (
                      <button
                        type="button"
                        className="link-btn"
                        onClick={handleEditAfterSuggestion}
                      >
                        Edit answer
                      </button>
                    ) : (
                      <span className="input-hint">Time ran out</span>
                    )}
                    <button
                      type="button"
                      className="link-btn"
                      onClick={handleSkipMisspelled}
                    >
                      Skip (0 pts)
                    </button>
                  </div>
                </div>
              )}

              <p className="input-hint">{inputHint}</p>
            </form>
          </section>

          {/* SCREEN 4: REVEAL */}
          <section
            className={`screen${screen === "reveal" ? " is-active" : ""}`}
            aria-labelledby="revealTierName"
          >
            {lastReveal && (
              <div className="reveal-wrap" aria-live="polite" key={revealKey}>
                <div
                  className="reveal-stage"
                  style={{ ["--reveal-accent" as string]: revealAccent }}
                >
                  <div className="reveal-halo" />
                  <div className="sparkle-layer" aria-hidden="true">
                    {sparkles.map((sp) => (
                      <span
                        key={sp.id}
                        className="sparkle"
                        style={
                          {
                            width: `${sp.size}px`,
                            height: `${sp.size}px`,
                            ["--dx"]: `${sp.dx.toFixed(1)}px`,
                            ["--dy"]: `${sp.dy.toFixed(1)}px`,
                            ["--sparkle-color"]: sp.color,
                            ["--sparkle-delay"]: `${sp.delay.toFixed(3)}s`
                          } as CSSProperties
                        }
                      />
                    ))}
                  </div>
                  <div className="reveal-icon-badge" aria-hidden="true">
                    <TierIcon tierId={lastReveal.tier.id} />
                  </div>
                </div>

                <p className="reveal-kicker">
                  {lastReveal.isEmpty
                    ? "Time Ran Out"
                    : lastReveal.status === "invalid"
                      ? lastReveal.invalidKind === "gibberish"
                        ? "Unrecognized Input"
                        : "Not Valid"
                      : "Rarity Revealed"}
                </p>
                <h2
                  className={`reveal-tier-name${lastReveal.isEmpty || lastReveal.status === "invalid" ? "" : " tamil"}`}
                  id="revealTierName"
                  lang={lastReveal.isEmpty || lastReveal.status === "invalid" ? "en" : "ta"}
                  style={{ ["--reveal-accent" as string]: revealAccent }}
                >
                  {lastReveal.isEmpty
                    ? "Missed Dive"
                    : lastReveal.status === "invalid"
                      ? lastReveal.invalidKind === "gibberish"
                        ? "Gibberish"
                        : lastReveal.invalidKind === "placeholder"
                          ? "No Answer"
                          : "Off Target"
                      : lastReveal.tier.name}
                </h2>
                <div
                  className="reveal-points"
                  style={{ ["--reveal-accent" as string]: revealAccent }}
                >
                  +{lastReveal.points} pts
                </div>

                <p className="reveal-answer-echo">
                  You answered:{" "}
                  <strong>{lastReveal.isEmpty ? "No answer submitted" : lastReveal.text}</strong>
                </p>

                {lastReveal.status === "valid" &&
                  lastReveal.canonicalAnswer &&
                  !isSameNormalized(lastReveal.text, lastReveal.canonicalAnswer) && (
                    <p className="canonical-note">
                      Matched: <strong>{lastReveal.canonicalAnswer}</strong>
                    </p>
                  )}

                <div className="kasavu-divider" aria-hidden="true">
                  <svg viewBox="0 0 480 12" preserveAspectRatio="xMidYMid meet">
                    <line x1="0" y1="6" x2="215" y2="6" stroke="var(--divider-gold)" strokeWidth="1.4" />
                    <polygon points="224,6 230,2 236,6 230,10" fill="var(--divider-gold)" />
                    <circle cx="240" cy="6" r="2.6" fill="var(--divider-red)" />
                    <polygon points="244,6 250,2 256,6 250,10" fill="var(--divider-gold)" />
                    <line x1="265" y1="6" x2="480" y2="6" stroke="var(--divider-gold)" strokeWidth="1.4" />
                  </svg>
                </div>

                <div className="fun-fact-box">
                  {lastReveal.status === "invalid" && lastReveal.reason
                    ? `${lastReveal.reason} ${lastReveal.funFact}`
                    : lastReveal.funFact}
                </div>

                {lastReveal.status === "invalid" &&
                  lastReveal.suggestions &&
                  lastReveal.suggestions.length > 0 && (
                    <div className="reveal-suggestions">
                      <p className="reveal-suggestions-label">Close valid picks</p>
                      <div className="reveal-chip-row">
                        {lastReveal.suggestions.map((s) => (
                          <span key={s} className="reveal-chip">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                <button
                  ref={nextBtnRef}
                  type="button"
                  className="btn btn-primary"
                  onClick={handleNext}
                >
                  {currentIndex >= prompts.length - 1 ? "See Results" : "Next"}
                </button>

                <p className="reveal-footer-score">Total so far: {totalScore} / 700 pts</p>
              </div>
            )}
          </section>

          {/* SCREEN 5: RESULTS */}
          <section
            className={`screen${screen === "results" ? " is-active" : ""}`}
            aria-labelledby="resultsTitle"
          >
            <div className="results-wrap">
              <div className="results-header">
                <h2 className="results-title" id="resultsTitle">
                  {mode === "daily"
                    ? `Today’s Dive Complete • ${streakCount}d streak`
                    : "Practice Dive Complete"}
                </h2>
                <div className="results-score-row">
                  <span className="results-score-big">{displayScore}</span>
                  <span className="results-score-den">/ 700</span>
                </div>
                <div className="results-verdict tamil" lang="ta">
                  {getRankForScore(totalScore).tamilName}
                </div>
                <div className="emoji-strip" aria-label="Emoji score summary">
                  {answers
                    .map((a) => (a.isEmpty ? "⏳" : a.status === "invalid" ? "❌" : a.tier.emoji))
                    .join(" ")}
                </div>
              </div>

              <div className="kasavu-divider" aria-hidden="true">
                <svg viewBox="0 0 480 12" preserveAspectRatio="xMidYMid meet">
                  <line x1="0" y1="6" x2="210" y2="6" stroke="var(--divider-gold)" strokeWidth="1.4" />
                  <polygon points="220,6 226,2 232,6 226,10" fill="var(--divider-gold)" />
                  <polygon points="234,6 240,0 246,6 240,12" fill="var(--divider-red)" />
                  <polygon points="248,6 254,2 260,6 254,10" fill="var(--divider-gold)" />
                  <line x1="270" y1="6" x2="480" y2="6" stroke="var(--divider-gold)" strokeWidth="1.4" />
                </svg>
              </div>

              <ul className="results-list" aria-label="Round breakdown">
                {answers.map((a) => {
                  const bad = a.isEmpty || a.status === "invalid";
                  const accent = bad ? "var(--text-muted)" : a.tier.cssAccent;
                  const tierLabel = a.isEmpty
                    ? "Missed"
                    : a.status === "invalid"
                      ? a.invalidKind === "gibberish"
                        ? "Gibberish"
                        : a.invalidKind === "placeholder"
                          ? "No answer"
                          : "Not valid"
                      : a.tier.name;
                  const ansLabel = a.isEmpty
                    ? "Timed out"
                    : a.canonicalAnswer && !isSameNormalized(a.text, a.canonicalAnswer)
                      ? a.canonicalAnswer
                      : a.text;
                  return (
                    <li
                      key={a.prompt.id}
                      className="result-row"
                      style={{ ["--row-accent" as string]: accent }}
                    >
                      <div className="result-tier-ico" title={tierLabel}>
                        <TierIcon tierId={a.tier.id} />
                      </div>
                      <div className="result-body">
                        <div className="result-prompt">{a.prompt.shortLabel}</div>
                        <div className="result-ans">
                          {ansLabel} · {tierLabel}
                        </div>
                      </div>
                      <div className="result-pts">+{a.points}</div>
                    </li>
                  );
                })}
              </ul>

              <div className="results-actions">
                <div className="results-actions-pair">
                  <button type="button" className="btn btn-accent" onClick={handleShare}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                    </svg>
                    <span>Share</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => startRound("practice")}
                  >
                    Play practice mode
                  </button>
                </div>

                <div className="results-subrow">
                  <button type="button" className="link-btn" onClick={handleGoHome}>
                    Back to Home
                  </button>
                </div>
              </div>
            </div>
          </section>

          <div className="card-kolam-bottom" aria-hidden="true" />
        </div>
      </main>

      <HowToPlayModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      <div className={`toast${toastVisible ? " is-visible" : ""}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
