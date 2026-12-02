# Spec Delta

## ADDED Requirements

### Requirement: A task can name the object it is about

A task SHALL carry an optional object label (`object_name`) independent of its folder and
instruments. The create and update payloads SHALL accept it, and the read and list-item payloads
SHALL return it. When the caller does not supply it, the task SHALL inherit the single object
shared by all linked instruments; mixed or empty equipment SHALL leave it empty. An explicit
empty value on update SHALL clear the label. The task list SHALL filter by the exact object
label.

#### Scenario: Instruments share an object

- **WHEN** a task is created with instruments that all belong to `СИКН 1520`
- **THEN** the task's `object_name` is `СИКН 1520`

#### Scenario: Mixed objects

- **WHEN** a task is created with instruments from `СИКН 1520` and `ХАЛ`
- **THEN** the task's `object_name` is empty

#### Scenario: Explicit object without instruments

- **WHEN** a task is created with `object_name = "СИКН 1520"` and no instruments
- **THEN** the task keeps that object

#### Scenario: Filtering by object

- **WHEN** the list is requested with `object_name=СИКН 1520`
- **THEN** only tasks whose label is exactly `СИКН 1520` are returned

#### Scenario: Clearing the object

- **WHEN** the task card sends `object_name = null`
- **THEN** the label is cleared and is not re-inherited from the current instruments
