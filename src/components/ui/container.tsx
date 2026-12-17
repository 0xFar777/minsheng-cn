import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type ContainerProps = {
  wide?: boolean;
  className?: string;
  children: ReactNode;
};

export function Container({
  wide = false,
  className,
  children,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4",
        wide ? "max-w-matrix" : "max-w-container",
        className,
      )}
    >
      {children}
    </div>
  );
}
