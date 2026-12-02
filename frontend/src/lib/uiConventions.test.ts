import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import {
  applyTheme,
  coerceThemePreference,
  defaultVisibleThemes,
  themeOptions,
} from "@/store/theme";

/*
 * `import.meta.glob` is Vite's own file reader: it hands back the sources as strings, so the guard
 * needs no path arithmetic (and `import.meta.url` is not a file URL inside the test transform).
 */
const RAW_SOURCES = import.meta.glob("../**/*.{ts,tsx}", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const SOURCE_FILES = Object.entries(RAW_SOURCES)
  .filter(([file]) => !/\.test\.tsx?$/.test(file))
  .map(([file, source]) => [file.replace("../", "src/"), source] as const);

/**
 * The stylesheet is read from disk: `?raw` on a `.css` file comes back empty, because Vite runs the
 * CSS pipeline on it even when only the source is asked for.
 *
 * `styles.css` is now a thin entry point that imports the fleet theme vendored from `metro-ui`
 * (`src/metro-theme.css`), so the guards read the whole local `@import` chain — a written rule is a
 * rule wherever the rule lives, and the theme moving into the registry must not silence the check.
 * Package imports (`@import "tailwindcss"`, the font) are not local files and are skipped.
 */
function readStyles(): string {
  const candidates = [
    path.resolve(process.cwd(), "frontend/src/shared/styles.css"),
    path.resolve(process.cwd(), "src/shared/styles.css"),
  ];
  const found = candidates.find((file) => existsSync(file));
  if (!found) {
    throw new Error("frontend/src/shared/styles.css was not found");
  }

  const seen = new Set<string>();
  const read = (file: string): string => {
    if (seen.has(file) || !existsSync(file)) {
      return "";
    }
    seen.add(file);
    const text = readFileSync(file, "utf8");
    const imported = [...text.matchAll(/@import\s+"(\.[^"]+)"/g)].map((match) => match[1]);
    return [text, ...imported.map((rel) => read(path.resolve(path.dirname(file), rel)))].join("\n");
  };

  return read(found);
}

const STYLES = readStyles();

/*
 * The state convention is a written rule, and a written rule is the one that gets broken: these
 * guards read the source. Interactive state (hover, selection, active) is a background change —
 * a border recolour is not a state indicator anywhere in this app.
 */
describe("state is carried by the surface", () => {
  it("never recolours a border on hover", () => {
    const offenders = SOURCE_FILES.filter(([, source]) => source.includes("hover:border-")).map(
      ([file]) => file,
    );

    expect(offenders).toEqual([]);
  });

  it("never marks a selection with an accent border", () => {
    const accentBorder = /border-\[(?:color:)?var\(--accent\)\]/;
    const offenders = SOURCE_FILES.filter(([, source]) => accentBorder.test(source)).map(
      ([file]) => file,
    );

    expect(offenders).toEqual([]);
  });

  it("draws the keyboard focus ring once, from the shared layer", () => {
    expect(STYLES).toMatch(/:focus-visible\s*\{\s*outline:\s*2px solid var\(--accent\)/);
  });
});

/*
 * The catalogue is curated by hand: dark is the default, light is the working alternative for
 * bright rooms, and moonfly stays removed because it read as a second neutral dark.
 */
describe("the theme catalogue is curated", () => {
  it("ships the light theme and no near-duplicate of dark", () => {
    const values: string[] = themeOptions.map((option) => option.value);
    expect(values).toContain("light");
    expect(values).not.toContain("moonfly");
    expect(values[0]).toBe("dark");
  });

  it("carries nothing but the name, because that is all the picker shows", () => {
    for (const option of themeOptions) {
      expect(Object.keys(option).sort()).toEqual(["label", "value"]);
    }
  });

  it("keeps light as a real preference and retires only the dead names", () => {
    expect(coerceThemePreference("light")).toBe("light");
    for (const retired of ["gray", "flexoki", "moonfly", "tokyo-night"]) {
      expect(coerceThemePreference(retired)).toBe("dark");
    }
  });

  it("leaves an unknown value to the caller", () => {
    expect(coerceThemePreference("solarized")).toBeNull();
  });

  it("offers every remaining theme out of the box", () => {
    expect(defaultVisibleThemes).toEqual(themeOptions.map((option) => option.value));
  });

  it("ships both a light palette and the dark default", () => {
    expect(STYLES).toContain('data-theme="light"');
    expect(STYLES).not.toContain("moonfly");
    expect(STYLES).toContain("color-scheme: dark");
    expect(STYLES).toContain("color-scheme: light");
  });

  it("tells the browser which form-control scheme to use", () => {
    applyTheme("light");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(document.documentElement.style.colorScheme).toBe("light");

    applyTheme("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");
  });
});

/*
 * The app draws its own dialogs: a browser dialog cannot carry our theme, our wording or a pending
 * state, and on some platforms the OS draws it. `beforeunload` is the one deliberate exception —
 * the browser owns the unsaved-edit warning — so this guard looks only at the three dialog calls.
 */
describe("the app draws its own dialogs", () => {
  it("never calls a browser confirm, alert or prompt", () => {
    const browserDialog =
      /(?<![\w.$])(?:window|globalThis)\.(?:confirm|alert|prompt)\s*\(|(?<![\w.$])(?:confirm|alert|prompt)\s*\(/;
    const offenders = SOURCE_FILES.filter(([, source]) => browserDialog.test(source)).map(
      ([file]) => file,
    );

    expect(offenders).toEqual([]);
  });
});

/*
 * The app draws its own controls too. `type="number"` hands a value the app stores to the browser:
 * the wheel changes a focused field, `min`/`step` raise the browser's validation bubble, and `e`,
 * `+` and a locale separator behave differently per browser. `NumberInput` is the app's own field.
 */
describe("the app draws its own numeric field", () => {
  it("never asks the browser for a number field", () => {
    const offenders = SOURCE_FILES.filter(([, source]) => source.includes('type="number"')).map(
      ([file]) => file,
    );

    expect(offenders).toEqual([]);
  });
});

/*
 * A date field is the field and its calendar toggle, nothing else. The «Сегодня» shortcut that used
 * to sit beside it read as a second control, while the calendar already highlights today and
 * selects it in one click - so it is gone, and it must not come back through a call site either.
 */
describe("a date field carries no separate shortcut", () => {
  it("keeps the today shortcut out of the sources", () => {
    const offenders = SOURCE_FILES.filter(([, source]) =>
      /showTodayButton|date-input__today/.test(source),
    ).map(([file]) => file);

    expect(offenders).toEqual([]);
  });

  it("keeps the today shortcut out of the stylesheet", () => {
    expect(STYLES).not.toContain("date-input__today");
  });
});
