"use client";

import { Moon, Sun } from "@phosphor-icons/react";

export function ThemeToggle() {
  function handle_toggle() {
    const is_light = document.documentElement.classList.toggle("light");
    localStorage.setItem("theme", is_light ? "light" : "dark");
  }

  return (
    <button
      aria-label="Toggle light mode"
      className="relative ml-2 h-8 w-14 cursor-pointer rounded-full border-2 border-border"
      onClick={handle_toggle}
      type="button"
    >
      <span className="absolute top-1/2 left-0.5 flex size-6 -translate-y-1/2 items-center justify-center rounded-full bg-foreground text-background transition-transform light:translate-x-6">
        <Moon className="size-4 light:hidden" weight="fill" />
        <Sun className="hidden size-4 light:block" weight="fill" />
      </span>
    </button>
  );
}
