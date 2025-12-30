# Streak Engine

A pure, deterministic TypeScript engine that calculates daily streak statistics from a list of dates.

## Features

- **Pure Logic**: No side effects, no external API calls.
- **Deterministic**: Same input always yields the same output.
- **Robust**: Handles duplicate dates, unordered input, and timezones (via ISO date normalization).
- **Zero Dependencies**: Only uses standard library features (dev dependencies only for testing).

## Installation

```bash
npm install streak-engine
```

## Usage

```typescript
import { calculateStreak } from 'streak-engine';

const dates = [
  '2023-01-01',
  '2023-01-02',
  '2023-01-04',
  '2023-01-05'
];

const result = calculateStreak(dates);

console.log(result);
// Output:
// {
//   currentStreak: 2,       // Streak ending at the most recent date (2023-01-05)
//   longestStreak: 2,       // Longest consecutive run in the dataset
//   lastActiveDate: '2023-01-05',
//   isActiveToday: false    // Assuming today is not 2023-01-05
// }
```

## API

### `calculateStreak(dates: string[]): StreakResult`

Calculates streak statistics from an array of date strings.

**Input:**
- `dates`: An array of strings. The engine attempts to parse them as dates. Invalid dates are ignored.

**Output:**

```typescript
interface StreakResult {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  isActiveToday: boolean;
}
```

## Development

### Install Dependencies

```bash
npm install
```

### Run Tests

```bash
npm test
```

## License

MIT
