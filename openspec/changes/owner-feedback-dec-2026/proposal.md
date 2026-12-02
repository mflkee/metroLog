# Proposal

## Why

A week of owner feedback on Stage produced seven concrete complaints plus a request to bring
the light theme back. Three of them are correctness gaps rather than wishes: a `CUSTOMER`
cannot write in a repair or verification discussion although the product promises comments,
manual SI cards cannot correct their verification date, and the dashboard says a bare
"просрочено" without naming the check. The rest are workflow gaps: the registry loses its
filters on the way back from an equipment card, the Arshin search stops at 200 rows, the
task dialog cannot choose a folder, and there is no quick "nearest control dates" slice.

The audit (`openspec/changes/audit-and-fix`) closed the security baseline; this change closes
the owner-visible behavior gaps found after it.

## What Changes

- **Customer comments in processes.** `CUSTOMER` may create, edit and delete their own public
  messages in repair and verification discussions. Private notes stay operator-only, both in
  the UI and in the service guard.
- **Overdue wording.** The dashboard's "Ближайшие сроки" row names the check:
  `Просрочено: поверка` / `аттестация` / `тех. освидетельствование`, including in a narrow
  module where the kind line is hidden.
- **Quick control-date slice.** The registry gets `Ближайший месяц` / `Ближайшие 2 месяца`
  buttons that filter by the next control date (overdue included, archive hidden) and sort by
  `validTo` ascending. The backend learns `due_within_days`.
- **Folder in the task dialog.** The create-task dialog offers the folder explicitly (the
  backend already accepts `folder_id`), with equipment still able to supply it.
- **Arshin breadth.** The default result cap rises from 200 to 1000, and an explicit
  "Все результаты" request can ask for 5000. The UI explains when the cap is reached.
- **Filter memory.** Registry search, status, category, control-date window, page and sort are
  kept in the URL, so returning from an equipment card restores the exact list.
- **Manual SI dates.** `PATCH /equipment/{id}` accepts `si_verification.verification_date`
  and `valid_date`; the card edit form offers both for SI/ESI and the manual interval keeps
  owning the computed end date.
- **Light theme.** The curated catalogue gains a real `light` palette (not an inversion),
  `color-scheme: light`, and a theme-aware `applyTheme`. The dark-only convention and its
  guard are updated.

## Non-goals

- Changing the folder-derived task model: the folder is a default, equipment still wins when
  it is the only source.
- Unbounded Arshin queries: "all" means the technical ceiling of 5000, not an infinite crawl
  of FGIS pages.
- Reworking the repair/verification queue or the dashboard layout.

## Impact

- Backend: `equipment_repository`, `equipment_service`, `routes/equipment`, `schemas/equipment`,
  `arshin_client`, `arshin_service`, `schemas/arshin`.
- Frontend: `EquipmentPage`, `EquipmentDetailsPage`, `TasksPage`, `ArshinPage`,
  `DashboardPage`, `VerificationPage`, `RepairsPage`, `theme-store`, `metro-theme.css`,
  `lib/dashboard`, `lib/equipmentRegistry`, API modules.
- Tests: registry due window, manual SI dates, customer process messages, Arshin default cap,
  dashboard label, theme conventions.
