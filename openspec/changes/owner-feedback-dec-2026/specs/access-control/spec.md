# Spec Delta

## ADDED Requirements

### Requirement: Public process messages are open to the folder's readers

A user who can read an equipment card's repair or verification discussion SHALL be able to
create a public message in that discussion, edit and delete their own message, regardless of
the `MKAIR`/`CUSTOMER` split. The folder scope and the process visibility rules SHALL still
apply. Private notes SHALL remain operator-only.

#### Scenario: Customer writes in a verification discussion

- **WHEN** a `CUSTOMER` with access to the equipment's folder sends a public message in the
  active verification
- **THEN** the message is stored with `is_private = false` and appears in the discussion for
  everybody who can read it

#### Scenario: Customer cannot write a private note

- **WHEN** the same `CUSTOMER` sends the message flagged private
- **THEN** the backend responds `403` and stores no message

#### Scenario: Customer edits their own message

- **WHEN** the author of a public message changes its text
- **THEN** the message is updated; another user's message remains `403`
