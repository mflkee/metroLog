# Design

## Context

The owner's list arrived after a week on Stage and mixes three kinds of work:

1. **Access gap** — `CUSTOMER` can comment on an equipment card but the process discussion
   routes are gated by `OperatorUser`, so the same person cannot answer in a verification.
2. **State and wording gaps** — the registry keeps only `query`/`folderId` in the URL, the
   dashboard says a bare "просрочено", and a manual SI card has no place to correct its
   certificate dates.
3. **Volume and navigation wishes** — a 200-row Arshin cap, no explicit folder in the task
   dialog, and no "nearest control dates" shortcut.

The light theme is a product decision reversal: it was removed in
`light-theme-state-and-density`, and the owner now wants it back as a working alternative to
the dark default.

## Decisions

**Comments follow the equipment-card rule, not a new role matrix.** A public process message
is the same collaboration primitive as an equipment comment. The route dependency changes to
`CurrentUser`, while the existing service guard `_assert_private_note_creation_allowed` stays
the single gate for private notes. The frontend hides the private toggle for non-operators
instead of offering a control the backend will reject.

**Due window is a server filter, not a client slice.** The registry is paginated by the
backend; filtering a page in the browser would produce "2 of 5" totals. `due_within_days`
adds one condition to the existing filtered-id query, compares ISO strings so PostgreSQL and
SQLite behaviour matches, includes overdue rows (a control list must show what is already
late), and excludes the archive (an archived instrument has no deadline to watch).

**The URL is the registry state.** Search, folder, status, category, due window, page and sort
are written to the query string. A detail page unmounts the registry, so the browser Back/Forward
cache is not enough; the URL restores the exact view. The first render is exempt from the
"filters changed, reset page" effect, otherwise a `page=3` URL would immediately become page 1.

**Manual SI dates live on the existing PATCH.** `EquipmentUpdateRequest` gains a narrow
`SIVerificationDatesUpdateRequest` (two date fields). The Arshin identity and payload are
untouched; the next Arshin refresh may replace the dates, which is why the form says so. When
`manual_verification_interval_months` is set, the computed end date wins over the payload —
the interval is the metrologist's stated rule, not a suggestion.

**Arshin "all" has a ceiling.** FGIS pages are fetched sequentially with retry/backoff. An
unbounded crawl would hold a request for minutes and trip the rate limiter. The default is
1000 (five upstream pages), and an explicit "Все результаты" asks for 5000 (the schema
maximum). The UI states when the ceiling is reached instead of silently truncating.

**Light theme is a palette, not an inversion.** `:root[data-theme="light"]` carries its own
text, border, accent and status tokens, with `color-scheme: light`. `applyTheme` sets the
browser colour scheme from the theme name. The theme store treats `light` as valid again;
`gray`, `flexoki`, `moonfly` and `tokyo-night` remain retired aliases.

## Risks / Trade-offs

- **Customer writes in a process** could surprise operators. Mitigation: private notes remain
  operator-only, and author-only edit/delete limits are unchanged.
- **Due-window SQL** uses database date arithmetic for IO/VO. Mitigation: the expression is
  covered by a SQLite test, and the production dialect is PostgreSQL.
- **5000 Arshin rows** is a slow request. Mitigation: it is opt-in, the default stays 1000,
  and the UI warns before the ceiling.
- **Light palette** can expose hardcoded dark-only colours. Mitigation: the existing token
  guard (`npm run check:ui`) plus the manual Stage pass; the undefined `--surface`,
  `--accent-muted` and `--text-secondary` names were removed in this change.
