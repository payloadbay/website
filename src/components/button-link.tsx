"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants } from "@heroui/react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "tertiary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
};

export function isExternal(href: string) {
  return /^(https?:\/\/|mailto:)/.test(href);
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  label,
}: Props) {
  const classes = buttonVariants({ variant, size, className });

  if (isExternal(href)) {
    return (
      <a
        className={classes}
        href={href}
        rel="noopener"
        aria-label={label}
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} aria-label={label}>
      {children}
    </Link>
  );
}
