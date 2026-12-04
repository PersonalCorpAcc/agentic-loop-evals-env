# duration Specification

## Purpose
Describes the duration module's ability to combine several duration values into a single formatted
total, building on the existing parse/format behavior.

## ADDED Requirements
### Requirement: Sum durations
The system SHALL export an `add` function that accepts any number of duration values (in the same
string form that `parse` accepts), sums them, and returns the total formatted the same way `format`
would.

#### Scenario: Sums two compatible durations
- **WHEN** `add("1h", "30m")` is called
- **THEN** it returns `"90m"`

#### Scenario: Sums durations that round up to a larger unit
- **WHEN** `add("1d", "1d")` is called
- **THEN** it returns `"2d"`

### Requirement: Rejects invalid input
The system SHALL return `null` from `add` if any argument is not a duration `parse` accepts, or if no
arguments are given.

#### Scenario: One invalid value
- **WHEN** `add("1h", "nonsense")` is called
- **THEN** it returns `null`

#### Scenario: No values
- **WHEN** `add()` is called with no arguments
- **THEN** it returns `null`
