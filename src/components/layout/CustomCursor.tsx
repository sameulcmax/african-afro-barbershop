import { lazy, Suspense } from "react";
import { useFinePointer, useReducedMotion } from "@/hooks/useMedia";

const TargetCursor = lazy(() => import("@/components/reactbits/TargetCursor/TargetCursor"));

/**
 * Premium custom cursor (React Bits Target Cursor).
 * Mounted only on fine-pointer, hover-capable devices without reduced-motion preference,
 * so touch devices keep their native behaviour and never load the effect.
 *
 * Any element with the `cursor-target` class (or a Masonry tile) becomes a lock-on target.
 * Add `data-cursor-label="VIEW"` to show a contextual label.
 */
export default function CustomCursor() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  if (!fine || reduce) return null;
  return (
    <Suspense fallback={null}>
      <TargetCursor
        targetSelector=".cursor-target, [data-card]"
        cursorColor="#12A6A8"
        cursorColorOnTarget="#12A6A8"
        blendMode="normal"
        spinDuration={3}
        hoverDuration={0.25}
        size={34}
        cornerSize={11}
        thickness={2}
        padding={6}
        dotSize={5}
        matchRadius={false}
        showLabel
      />
    </Suspense>
  );
}
