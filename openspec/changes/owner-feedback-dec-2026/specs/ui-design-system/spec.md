# Spec Delta

## ADDED Requirements

### Requirement: The theme catalogue includes a light theme

The application SHALL offer a light theme next to the dark default. The light theme SHALL be
a separate palette (not an inversion of the dark one), SHALL set `color-scheme: light`, and
SHALL keep text, borders and status colours readable as text on its panels. `light` SHALL be
a valid stored preference; only the genuinely retired names (`gray`, `flexoki`, `moonfly`,
`tokyo-night`) SHALL fall back to the dark theme.

#### Scenario: Choosing the light theme

- **WHEN** the user opens the theme picker and selects `light`
- **THEN** the page renders on the light palette and native form controls follow
  `color-scheme: light`

#### Scenario: A stale light preference

- **WHEN** a stored preference is `light`
- **THEN** it is applied as the light theme instead of being coerced to dark

#### Scenario: A retired preference

- **WHEN** a stored preference names a theme this build no longer ships
- **THEN** the neutral dark theme is applied, and no error is shown
