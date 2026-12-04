## Why

`src/duration.mjs` exposes `parse` and `format` for round-tripping single duration values, but nothing
combines several durations into a total. Summing durations is a natural next operation for any caller
that already parses them.

## What Changes

- Add an exported `add(...values)` function to `src/duration.mjs` that:
  - Parses each argument with `parse`.
  - Returns `null` if any argument is not a duration `parse` accepts, or if no arguments are given.
  - Otherwise sums the parsed milliseconds and returns the result formatted with `format`.

## Capabilities

### New Capabilities
- `duration`: sums multiple parsed durations into one formatted total via `add`.

### Modified Capabilities
(none)

## Impact

- `src/duration.mjs`: new exported `add` function.
- `test/duration.test.mjs`: new tests covering `add`.
