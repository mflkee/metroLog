# Tasks

## 1. Customer comments in processes

- [x] 1.1 Change repair/verification message create, update and delete routes from
  `OperatorUser` to `CurrentUser`.
- [x] 1.2 Hide the private-note toggle from non-operators in the verification, repair and
  equipment-card composers.
- [x] 1.3 Cover a public customer message, a rejected private note, and an author edit in
  `test_equipment.py`.

## 2. Dashboard overdue wording

- [x] 2.1 Add `formatUpcomingDueLabel` and use it in "Ближайшие сроки", including the narrow
  module where the kind line is hidden.
- [x] 2.2 Add a unit test for the label.

## 3. Quick control-date slice

- [x] 3.1 Add `due_within_days` to `/equipment/page`, the service and the repository; include
  overdue rows and exclude the archive.
- [x] 3.2 Add `Ближайший месяц` / `Ближайшие 2 месяца` buttons to the registry, sorting by
  `validTo` ascending.
- [x] 3.3 Cover the window with a backend test.

## 4. Folder in the task dialog

- [x] 4.1 Add a folder selector to `CreateTaskModal` and send `folder_id`.
- [x] 4.2 Keep the selected list folder as the default.

## 5. Arshin breadth

- [x] 5.1 Raise the default cap to 1000 and add an explicit 5000 ceiling to the request
  schema and client.
- [x] 5.2 Add a "Все результаты" switch and update the truncation notice.
- [x] 5.3 Update the Arshin service test to assert the shared default.

## 6. Registry filter memory

- [x] 6.1 Initialise search, folder, status, category, due window, page and sort from the URL.
- [x] 6.2 Write those values back to the URL and skip the first "reset page" pass.
- [x] 6.3 Clear the new filters when leaving the folder workspace.

## 7. Manual SI dates

- [x] 7.1 Add `si_verification` dates to `EquipmentUpdateRequest` and apply them in
  `update_equipment`, letting the manual interval own the computed end date.
- [x] 7.2 Show "Дата поверки" and "Действительно до" on the equipment card edit form for
  SI/ESI.
- [x] 7.3 Send the dates from `updateEquipment` and cover the correction in a backend test.

## 8. Light theme

- [x] 8.1 Add the `light` palette and `color-scheme: light` to the vendored theme (and the
  `metro-ui` source).
- [x] 8.2 Make `light` a valid theme again in the theme store and in `applyTheme`.
- [x] 8.3 Update the convention guard, comments and `AGENTS.md`.
- [x] 8.4 Fix hardcoded/undefined theme variables found during the pass (`--surface`,
  `--accent-muted`, `--text-secondary`, `text-white` on scrims).

## 9. Logic defects found during the pass

- [x] 9.1 Replace undefined CSS variables (`--surface`, `--accent-muted`, `--text-secondary`)
  with the real tokens; the light theme would have exposed them as transparent surfaces.
- [x] 9.2 Keep `text-white` white in every theme: it only appears on photo scrims and the
  destructive button, where the dark theme's `--button-primary-text` was unreadable.
- [x] 9.3 Exclude archived equipment from "Ближайшие сроки" so the dashboard and
  "Истекшие сроки поверки" agree.
- [x] 9.4 Read date-only ISO values as calendar dates in the registry (`01.03.2026`, not a
  UTC-shifted day).

## 10. Verification

- [x] 10.1 `npm run lint:backend`, full backend pytest suite.
- [x] 10.2 `npm run lint:frontend`, `npm run test:frontend`.
- [x] 10.3 `npm run build:frontend` (`tsc --noEmit` + `check:ui` + Vite).
- [ ] 10.4 Stage pass by the owner: light theme, customer comment, due buttons, back
  navigation, Arshin breadth, manual date correction, task folder.
