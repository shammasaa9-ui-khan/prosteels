// In-memory launch state for the current JS runtime only.
// Resets automatically on every new visit or full browser reload/refresh
// without using localStorage, sessionStorage, or cookies.

let launchCompleted = false;
const listeners = new Set<() => void>();

export function getLaunchCompleted(): boolean {
  return launchCompleted;
}

export function getLaunchCompletedServer(): boolean {
  return false;
}

export function markLaunchCompleted(): void {
  if (launchCompleted) return;
  launchCompleted = true;
  listeners.forEach((listener) => listener());
}

export function subscribeLaunchState(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

