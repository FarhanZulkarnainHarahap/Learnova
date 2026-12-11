"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { failSafeAlreadyRevealed } from "../motion/fail-safe";

gsap.registerPlugin(useGSAP);

/**
 * The hero preview's one-time entrance: frame rises, lesson rows settle in
 * order, then the progress fill grows to its value. Transform and opacity
 * only; reduced motion shows the final state immediately.
 */
export function HeroPreviewMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const reveal = () => root.removeAttribute("data-motion-pending");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (failSafeAlreadyRevealed(root)) return reveal();
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.2 });
        timeline
          .from(root, { y: 24, autoAlpha: 0, duration: 0.6 })
          .from("[data-hero-row]", { y: 8, autoAlpha: 0, duration: 0.4, stagger: 0.06 }, "-=0.35")
          .from("[data-hero-fill]", { scaleX: 0, duration: 0.7, ease: "power2.inOut" }, "-=0.25");
        reveal();
      });

      mm.add("(prefers-reduced-motion: reduce)", reveal);

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-motion-pending="">
      {children}
    </div>
  );
}
