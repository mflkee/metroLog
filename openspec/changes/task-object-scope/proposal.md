# Proposal

## Why

A task can belong to a folder and to instruments, but not to the object those instruments belong
to. The object is already a first-class label on an instrument (`equipment.object_name`), so a
task that is about the object as a whole — a certificate for all instruments of an object, an
inspection of the object, a site visit — has nowhere to record it. The task list can only be
filtered by folder, and the card says nothing about the object.

## What Changes

- Add a nullable `tasks.object_name` (migration `0067`, indexed).
- On creation, use the explicit object; otherwise inherit the single object shared by all linked
  instruments. A mixed selection leaves it empty.
- On update, allow setting or clearing the object; when equipment is attached to a task that has
  no object, inherit the shared object unless the user explicitly cleared it.
- Expose `object_name` in the task read and list-item payloads and filter the list by
  `object_name`.
- The create dialog offers object suggestions for the selected folder; the task card shows the
  object; the task details page allows editing it; the list gets an object column and filter.

## Impact

- Backend: `models/task.py`, `schemas/task.py`, `services/task_service.py`,
  `repositories/task_repository.py`, `routes/tasks.py`, migration `0067`.
- Frontend: `api/tasks.ts`, `TasksPage`, `TaskDetailsPage`, `EquipmentPicker`.
- No changes to access rules: the object is a label inside the task's existing scope.
