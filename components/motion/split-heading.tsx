"use client";

/*
 * Adapted from React Bits "SplitText" (TypeScript + Tailwind variant),
 * https://github.com/DavidHDev/react-bits — Copyright (c) 2026 David Haz,
 * MIT + Commons Clause. Changes for Learnova: load trigger only, rise effect
 * with word masks, no loop/hover/scroll behaviour, content never hidden by
 * React state (a CSS fail-safe reveals it), reduced motion skips the tween,
 * and the split is reverted after the entrance so text reflows normally.
 */
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { failSafeAlreadyRevealed } from "./fail-safe";

gsap.registerPlugin(SplitText, useGSAP);

export function SplitHeading({
  id,
  children,
  className = "",
  delay = 0.05,
  stagger = 0.06,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      // Removed directly (not via React state) so React never re-renders the
      // heading while SplitText owns its children.
      const reveal = () => el.removeAttribute("data-motion-pending");
      let split: SplitText | null = null;
      // Created after fonts load, outside the matchMedia context: killed explicitly.
      let tween: gsap.core.Tween | null = null;
      let cancelled = false;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Wait for the display font so words are measured at their real width.
        document.fonts.ready.then(() => {
          if (cancelled) return;
          if (failSafeAlreadyRevealed(el)) return reveal();
          split = SplitText.create(el, { type: "words", mask: "words", wordsClass: "split-word" });
          gsap.set(split.words, { yPercent: 110 });
          reveal();
          tween = gsap.to(split.words, {
            yPercent: 0,
            duration: 0.8,
            delay,
            stagger,
            ease: "power4.out",
            onComplete: () => split?.revert(),
          });
        });
        return () => {
          cancelled = true;
          tween?.kill();
          split?.revert();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", reveal);

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <h1 ref={ref} id={id} data-motion-pending="" className={className}>
      {children}
    </h1>
  );
}
