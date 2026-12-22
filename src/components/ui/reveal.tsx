import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/utils/cn";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

type Phase = "plain" | "wait" | "show";

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("plain");

  useIsomorphicLayoutEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = node.getBoundingClientRect();
    const inView = rect.bottom > 0 && rect.top < window.innerHeight * 0.9;
    if (inView) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    setPhase("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }
        setPhase("show");
        observer.disconnect();
      },
      { threshold: 0.01, rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        phase === "wait" && "reveal-wait",
        phase === "show" && "reveal-in",
        className,
      )}
      style={
        phase === "show" && delay ? { animationDelay: `${delay}ms` } : undefined
      }
    >
      {children}
    </div>
  );
}
