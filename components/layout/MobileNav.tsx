"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { primaryNav } from "@/data/navigation";
import { contact } from "@/data/site";
import { cn } from "@/lib/cn";
import { telHref, whatsappHref, defaultWhatsappMessage } from "@/lib/links";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Wordmark } from "./Wordmark";

const mobileItems = [
  { href: "/", label: "Home" },
  ...primaryNav.slice(0, 4),
  { href: "/videos", label: "Video Gallery" },
  ...primaryNav.slice(4),
];

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Mobile menu built on the native <dialog> element: focus trapping, Escape
 * to close and focus return are handled by the browser.
 */
export function MobileNav() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // Lock page scroll while the menu is open.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  // Never leave the menu open if this component is hidden or unmounted.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={openMenu}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="inline-flex size-11 items-center justify-center rounded-full border border-line text-navy"
      >
        <Menu aria-hidden="true" className="size-5" />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-sm bg-white p-0 text-ink backdrop:bg-navy/60"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Wordmark />
            <button
              type="button"
              onClick={closeMenu}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line text-navy"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="space-y-1">
              {mobileItems.map((item) => {
                const active = isCurrent(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 font-display text-xl text-navy",
                        active ? "bg-royal-50" : "hover:bg-paper",
                      )}
                    >
                      {item.label}
                      {active && <span aria-hidden="true" className="size-2 rounded-full bg-accent" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="space-y-3 border-t border-line px-5 py-5">
            <Link href="/enroll" onClick={closeMenu} className={buttonClasses("primary", "lg", "w-full")}>
              Enroll / Inquire Now
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={telHref()} className={buttonClasses("outline", "md", "w-full")}>
                <Phone aria-hidden="true" className="size-4" />
                Call
              </a>
              <a
                href={whatsappHref(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("whatsapp", "md", "w-full")}
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
            <p className="text-center text-xs text-muted">{contact.primaryPhone.display}</p>
          </div>
        </div>
      </dialog>
    </div>
  );
}