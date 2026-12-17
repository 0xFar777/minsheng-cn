import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type ButtonProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

export function Button({ href, className, children, onClick }: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-11 min-w-[2.75rem] items-center justify-center rounded-sm border border-transparent bg-accent px-4 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className,
      )}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
