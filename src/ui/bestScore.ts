const KEY = 'overcommitted.best';

// Every storage call can throw (private windows, blocked cookies, full quota): the game must not care.

/** The best score saved in this browser, or 0 when there is none. */
export function loadBest(): number {
  try {
    const best = Number(localStorage.getItem(KEY));
    // Anyone can edit storage by hand: what is not a positive number counts as no record.
    return Number.isFinite(best) && best > 0 ? best : 0;
  } catch {
    return 0;
  }
}

/** Saves the score if it beats the best one, and says whether it did. */
export function saveBest(score: number): boolean {
  if (score <= loadBest()) return false;
  try {
    localStorage.setItem(KEY, String(score));
    return true;
  } catch {
    return false;
  }
}
