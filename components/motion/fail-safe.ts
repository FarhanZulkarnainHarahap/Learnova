/**
 * True when the CSS fail-safe on [data-motion-pending] has already revealed
 * the element (scripts or fonts arrived late). Animating then would hide
 * visible content and replay it, so callers skip the entrance.
 */
export function failSafeAlreadyRevealed(el: Element) {
  return getComputedStyle(el).visibility === "visible";
}
