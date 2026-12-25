"use client";

import { useState } from "react";

const links = [
  ["Work", "#projects"],
  ["About", "#about"],
  ["Expertise", "#expertise"],
  ["Notes", "#insights"],
  ["Contact", "#contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-30">
      <div className="relative mx-auto grid h-[68px] max-w-[1440px] grid-cols-[1fr_auto] items-center px-6 min-[1000px]:grid-cols-[180px_1fr_240px] min-[1000px]:px-[5.7%]">
        <a className="font-display text-[36px] font-bold tracking-[-2.5px]" href="#" aria-label="AMK home">
          AMK<span className="text-orange">.</span>
        </a>
        <button
          className="grid h-11 w-11 place-content-center gap-[6px] min-[1000px]:hidden"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          <span className="h-px w-6 bg-ink" />
          <span className="h-px w-6 bg-ink" />
        </button>
        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${open ? "grid" : "hidden"} absolute top-[68px] right-0 left-0 z-20 grid-cols-2 gap-5 bg-paper p-6 min-[1000px]:static min-[1000px]:flex min-[1000px]:justify-center min-[1000px]:gap-10 min-[1000px]:bg-transparent min-[1000px]:p-0`}
        >
          {links.map(([label, href], index) => (
            <a
              key={label}
              className={`relative text-[13px] font-semibold uppercase transition-colors hover:text-orange ${index === 0 ? "min-[1000px]:after:absolute min-[1000px]:after:-right-2 min-[1000px]:after:-bottom-[23px] min-[1000px]:after:-left-2 min-[1000px]:after:h-0.5 min-[1000px]:after:bg-orange" : ""} ${label === "Contact" ? "min-[1000px]:hidden" : ""}`}
              href={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center justify-self-end min-[1000px]:flex">
          <a className="text-[12px] font-semibold uppercase hover:text-orange" href="#contact">Contact</a>
          <span className="ml-4 whitespace-nowrap text-[11px]"><span aria-hidden="true" className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#4baa50]" />Available for opportunities</span>
        </div>
      </div>
    </header>
  );
}
