"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#practice", label: "Practice" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Light treatment while transparent over the dark hero; ink once the ivory bar engages.
  const lit = scrolled || open;
  const wordmark = lit ? "text-ink" : "text-ivory";
  const linkColor = lit
    ? "text-slate hover:text-ink"
    : "text-ivory/75 hover:text-ivory";
  const bar = lit
    ? "bg-ivory/95 backdrop-blur-sm border-brass-deep/25"
    : "bg-transparent border-transparent";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${bar}`}
    >
      <nav className="mx-auto flex h-[4.5rem] max-w-[1180px] items-center justify-between px-6 sm:px-8">
        <a
          href="#top"
          className={`font-display text-lg tracking-tight transition-colors duration-500 ${wordmark}`}
          aria-label="Alexandra Hale, Attorney at Law — home"
        >
          Alexandra&nbsp;Hale
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`link-underline eyebrow--field transition-colors duration-300 ${linkColor}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center md:hidden"
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 block h-px w-5 transition-all duration-300 ${
                lit ? "bg-ink" : "bg-ivory"
              } ${open ? "top-1.5 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-px w-5 transition-opacity duration-300 ${
                lit ? "bg-ink" : "bg-ivory"
              } ${open ? "opacity-0" : "opacity-100"}`}
            />
            <span
              className={`absolute left-0 block h-px w-5 transition-all duration-300 ${
                lit ? "bg-ink" : "bg-ivory"
              } ${open ? "top-1.5 -rotate-45" : "top-3"}`}
            />
          </span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-brass-deep/20 bg-ivory md:hidden">
          <ul className="mx-auto flex max-w-[1180px] flex-col px-6 py-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="eyebrow--field block py-4 text-slate"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
