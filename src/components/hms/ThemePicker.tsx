import { useEffect, useState } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export const THEMES = [
  { id: "ocean", label: "Ocean" },
  { id: "mint", label: "Mint" },
  { id: "lavender", label: "Lavender" },
  { id: "peach", label: "Peach" },
  { id: "midnight", label: "Midnight" },
] as const;

type ThemeId = (typeof THEMES)[number]["id"];

const STORAGE_KEY = "md-theme";

const isTheme = (value: string | null): value is ThemeId => THEMES.some((t) => t.id === value);

export const ThemePicker = () => {
  const [theme, setTheme] = useState<ThemeId>("ocean");

  // The saved theme is read in the browser only, after the page has loaded.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isTheme(saved)) setTheme(saved);
  }, []);

  const choose = (id: ThemeId) => {
    setTheme(id);
    document.documentElement.dataset["theme"] = id;
    window.localStorage.setItem(STORAGE_KEY, id);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          aria-label="Change theme"
          className="p-2 rounded-lg text-on-surface-variant hover:text-on-surface transition-colors flex items-center"
        >
          <span className="material-symbols-outlined text-[22px]">palette</span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 rounded-xl border-transparent bg-surface p-space-lg shadow-(--shadow-clay)">
        <p className="font-headline-sm text-body-sm font-semibold text-on-surface mb-space-md">Theme</p>
        <div className="grid grid-cols-5 gap-space-sm">
          {THEMES.map((t) => (
            <button
              key={t.id}
              onClick={() => choose(t.id)}
              aria-label={`${t.label} theme`}
              aria-pressed={theme === t.id}
              title={t.label}
              data-swatch={t.id}
              className={`theme-swatch h-9 w-9 rounded-full flex items-center justify-center text-white ${theme === t.id ? "ring-2 ring-primary ring-offset-2 ring-offset-surface" : ""}`}
            >
              {theme === t.id && <span className="material-symbols-outlined text-[16px]">check</span>}
            </button>
          ))}
        </div>
        <p className="font-caption text-caption text-on-surface-variant mt-space-md">
          {THEMES.find((t) => t.id === theme)?.label}
        </p>
      </PopoverContent>
    </Popover>
  );
};
