export interface StreakState {
  count: number;
  lastCompletedDate: string | null;
}

/**
 * In-memory streak store. Easy to swap to localStorage later.
 */
class InMemoryStreakStore {
  private memory: StreakState = { count: 0, lastCompletedDate: null };

  /** Return YYYY-MM-DD in local time */
  todayKey(): string {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  get(): StreakState {
    // TODO: To persist with localStorage later, replace with:
    // try {
    //   const raw = window.localStorage.getItem("tamildive_streak");
    //   return raw ? (JSON.parse(raw) as StreakState) : { count: 0, lastCompletedDate: null };
    // } catch {
    //   return { ...this.memory };
    // }
    return { ...this.memory };
  }

  recordDailyCompletion(): number {
    const today = this.todayKey();
    const state = this.get();
    if (state.lastCompletedDate === today) {
      return state.count;
    }
    const next: StreakState = { count: state.count + 1, lastCompletedDate: today };
    this.memory = next;
    // TODO: window.localStorage.setItem("tamildive_streak", JSON.stringify(next));
    return next.count;
  }
}

export const StreakStore = new InMemoryStreakStore();
