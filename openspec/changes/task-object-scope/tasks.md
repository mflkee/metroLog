# Tasks

- [x] 1.1 Add nullable `tasks.object_name` and migration `0067` with an index.
- [x] 1.2 Expose the field in create/update/read/list schemas and serialize it.
- [x] 1.3 Resolve the object on create and update: explicit, else the single shared object of the
  linked equipment; keep an explicit clear.
- [x] 1.4 Filter the task list by `object_name`.
- [x] 1.5 Add backend coverage for inheritance, explicit value, mixed equipment, filtering and
  clearing.
- [x] 2.1 Add object suggestions to the create dialog and auto-fill from picked equipment.
- [x] 2.2 Show the object on the board card and in the list, and add the object filter.
- [x] 2.3 Edit the object on the task card with suggestions from the task folder.
- [x] 2.4 Carry `object_name` through the equipment picker so the create dialog can inherit it.
- [x] 2.5 Update the user guide and `AGENTS.md`.
- [x] 3.1 Release `0.17.0` and verify on Stage/Prod.
