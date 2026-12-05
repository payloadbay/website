"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { IconBrandGithub, IconMenu2, IconX } from "@tabler/icons-react";
import { Button } from "@heroui/react";
import { ButtonLink, isExternal } from "./button-link";
import { appUrl, asset, navigation, sourceUrl } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panel.current?.contains(target) && !toggle.current?.contains(target)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header__row">
        <Link href="/" className="site-header__logo" aria-label="Payload Bay home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("assets/logo.svg")} alt="Payload Bay" width={160} height={36} />
        </Link>

        <nav aria-label="Main" className="site-header__nav">
          {navigation.map((item) =>
            isExternal(item.href) ? (
              <a key={item.href} href={item.href} className="nav-link" rel="noopener">
                {item.label}
              </a>
            ) : (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ),
          )}
          <a className="nav-link" href={sourceUrl} rel="noopener">
            <IconBrandGithub size={18} aria-hidden="true" />
            GitHub
          </a>
        </nav>

        <div className="site-header__actions">
          <ButtonLink href={appUrl} size="md">
            Sign in
          </ButtonLink>
          <Button
            ref={toggle}
            isIconOnly
            variant="tertiary"
            className="site-header__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onPress={() => setOpen((value) => !value)}
          >
            {open ? <IconX size={20} aria-hidden="true" /> : <IconMenu2 size={20} aria-hidden="true" />}
          </Button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panel}
        className="mobile-menu"
        hidden={!open}
      >
        <nav aria-label="Mobile" className="container mobile-menu__list">
          {navigation.map((item) =>
            isExternal(item.href) ? (
              <a key={item.href} href={item.href} className="nav-link" rel="noopener">
                {item.label}
              </a>
            ) : (
              <Link key={item.href} href={item.href} className="nav-link" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ),
          )}
          <a className="nav-link" href={sourceUrl} rel="noopener">
            <IconBrandGithub size={18} aria-hidden="true" />
            GitHub
          </a>
          <ButtonLink href={appUrl} size="lg" className="w-full">
            Get started
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
