// Theme toggle from the design's header actions (MIT), without next-themes:
// the class on <html> is the state, set before paint by the inline script in Base.astro.
import { useCallback, useEffect } from "react";

function apply(next: "light" | "dark") {
  const root = document.documentElement;
  root.classList.toggle("dark", next === "dark");
  root.classList.toggle("light", next === "light");
  root.style.colorScheme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* private mode */
  }
}

export default function ThemeToggle({
  className,
  faceClassName,
}: {
  className: string;
  faceClassName: string;
}) {
  const toggle = useCallback(() => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    apply(next);
  }, []);

  // "d" toggles too, as in the original, unless the visitor is typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === "d" && !e.metaKey && !e.ctrlKey && !e.altKey) toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      title="Toggle theme (D)"
      className={`cursor-pointer ${className}`}
      onClick={toggle}
    >
      <span className={faceClassName}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 256 256"
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
          className="size-[14.4px] rotate-0 scale-100 transition-transform duration-300 dark:-rotate-90 dark:scale-0 motion-reduce:transition-none"
        >
          <use href="#si-sun" />
        </svg>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 256 256"
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
          className="absolute size-[14.4px] rotate-90 scale-0 transition-transform duration-300 dark:rotate-0 dark:scale-100 motion-reduce:transition-none"
        >
          <use href="#si-moon" />
        </svg>
      </span>
    </button>
  );
}
