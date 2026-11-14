export const MODAL_EXIT_DURATION_MS = 180;

/**
 * Menghitung jeda unmount modal berdasarkan preferensi reduced-motion user.
 */
export function getExitDelayMs(reducedMotion: boolean): number {
  return reducedMotion ? 0 : MODAL_EXIT_DURATION_MS;
}

/**
 * Mendeteksi apakah browser pengguna mengaktifkan prefers-reduced-motion.
 */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Mengembalikan kelas animasi CSS enter/exit untuk backdrop dan panel dialog modal.
 */
export function getModalAnimationClasses(isClosing: boolean): {
  backdropClass: string;
  panelClass: string;
} {
  if (isClosing) {
    return {
      backdropClass: "modal-backdrop-exit pointer-events-none",
      panelClass: "modal-panel-exit pointer-events-none",
    };
  }

  return {
    backdropClass: "modal-backdrop-enter",
    panelClass: "modal-panel-enter",
  };
}

