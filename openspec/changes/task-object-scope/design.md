# Design

## Decisions

**The object is stored, not derived on read.** Deriving it from the linked instruments would make
a task about an object disappear when the instruments are detached, and would not let a task
exist for an object with no instrument card. `tasks.object_name` is a nullable label, like
`equipment.object_name`; the client validates suggestions, not identity.

**Inheritance mirrors the folder rule.** `_resolve_task_object` takes the explicit value, else
the single object shared by all linked instruments, else `null`. The same rule runs when
equipment is attached to an existing task: only a task with no object inherits, so a task that
already has an object never changes it silently. An explicit clear (`object_name: null` in the
PATCH) stays cleared.

**Filter is exact.** The values come from the picker, so the list filter compares
`tasks.object_name` exactly. Wrapping it in `lower()` would not fold Cyrillic in the SQLite test
database and produced a false empty list during the first implementation.

**One index, no new table.** `ix_tasks_object_name` supports filtering and the list page's
ordering; objects are not a normalized entity because they are free-text labels on instruments
today. Normalizing them is a separate change if the owner wants shared object metadata.

## Risks

- Renaming an object on an instrument does not rename historical task labels. The label is a
  task property, and the user can edit it on the card.
- Existing tasks keep `object_name = NULL`; they inherit only when equipment is attached later
  or when the user fills the field.
