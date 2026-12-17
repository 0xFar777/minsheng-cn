import { useRef, type TouchEvent } from "react";

type UseSwipeOptions = {
  enabled?: boolean;
  threshold?: number;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
};

export function useSwipe({
  enabled = true,
  threshold = 40,
  onSwipeLeft,
  onSwipeRight,
}: UseSwipeOptions) {
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const onLeftRef = useRef(onSwipeLeft);
  const onRightRef = useRef(onSwipeRight);
  onLeftRef.current = onSwipeLeft;
  onRightRef.current = onSwipeRight;

  const onTouchStart = (event: TouchEvent) => {
    if (!enabled || event.touches.length !== 1) {
      startRef.current = null;
      return;
    }
    const touch = event.touches[0];
    startRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: TouchEvent) => {
    const start = startRef.current;
    startRef.current = null;
    if (!enabled || !start || event.changedTouches.length !== 1) {
      return;
    }
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < threshold || Math.abs(dx) <= Math.abs(dy) * 1.2) {
      return;
    }
    if (dx < 0) {
      onLeftRef.current?.();
    } else {
      onRightRef.current?.();
    }
  };

  return { onTouchStart, onTouchEnd };
}
