# Advent of Code API

NestJS scaffold for the Advent of Code API. It listens on port `8885` by
default; set `PORT` to override it.

## Development

```bash
npm install
npm run start:dev
```

## API

- `GET /health` reports whether the API is running.
- `GET /api/FileReader/:year/:day` returns the input file as an array of lines.
- `GET /Year/:year/:day/:part` validates the puzzle parameters and returns
  `501 Not Implemented` until the C# puzzle solvers are migrated.

Puzzle inputs are read from `../shared/PuzzleInput` relative to the server's
working directory.

## Checks

```bash
npm run build
npm test -- --runInBand
npm run test:e2e
npm run lint
```
