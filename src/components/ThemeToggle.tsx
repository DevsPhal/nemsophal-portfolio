"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const onMediaChange = () => {
    try {
      const stored = localStorage.getItem("theme");
      if (!stored) {
        document.documentElement.classList.toggle("dark", mediaQuery.matches);
        callback();
      }
    } catch {
      // Ignore storage errors.
    }
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key !== "theme") return;
    const isDark =
      event.newValue === "dark" ||
      (!event.newValue && mediaQuery.matches);
    document.documentElement.classList.toggle("dark", isDark);
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute(
        "content",
        event.newValue === "dark" || event.newValue === "light"
          ? event.newValue
          : "light dark"
      );
    }
    callback();
  };

  mediaQuery.addEventListener("change", onMediaChange);
  window.addEventListener("storage", onStorage);

  return () => {
    observer.disconnect();
    mediaQuery.removeEventListener("change", onMediaChange);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

export default function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { t } = useLanguage();

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (!meta) return;
    try {
      const stored = localStorage.getItem("theme");
      meta.setAttribute(
        "content",
        stored === "dark" || stored === "light" ? stored : "light dark"
      );
    } catch {
      // Ignore storage errors.
    }
  }, [isDark]);

  function toggle() {
    const targetDark = !isDark;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const targetScheme = targetDark ? "dark" : "light";

    document.documentElement.classList.toggle("dark", targetDark);

    const meta = document.querySelector('meta[name="color-scheme"]');
    try {
      if (targetDark === systemDark) {
        localStorage.removeItem("theme");
        meta?.setAttribute("content", "light dark");
      } else {
        localStorage.setItem("theme", targetScheme);
        meta?.setAttribute("content", targetScheme);
      }
    } catch {
      meta?.setAttribute("content", targetScheme);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.theme.toggle}
      aria-pressed={isDark}
      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-surface text-zinc-700 transition-colors hover:bg-black/5 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
    >
      {isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
