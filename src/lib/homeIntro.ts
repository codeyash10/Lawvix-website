/** In-memory home intro flag — resets on full reload, persists on client nav. */

let homeIntroCompleted = false;

export function isHomeIntroCompleted(): boolean {
  return homeIntroCompleted;
}

export function markHomeIntroCompleted(): void {
  homeIntroCompleted = true;
}

export type HomeIntroPhase = "loading" | "flying" | "ready";

export function getInitialIntroPhase(): HomeIntroPhase {
  if (homeIntroCompleted) return "ready";
  return "loading";
}
