# Coding attempts for the Advent of Code programming challenges

## Architecture

This project contains:
- **TypeScript/React Client** (`/ts-client`) - TypeScript/React frontend
- **NestJS Backend** (`/server`) - Node.js REST API scaffold

- **Deprecated**
    - **.NET Applications** (`/client-dotnet-obsolete`, `/server-dotnet-obsolete`) - Retained for reference only
    - **Shared Logic** (`/shared`) - Puzzle solutions and utilities
    - **Puzzle Inputs** (`/PuzzleInput`) - Input data organized by year
    - **Tests** (`/tests`) - Unit tests

## Running the Application
### 2025 was done in Go

### TypeScript Client

From the `/ts-client` folder:
```bash
npm install
npm run dev
```

The app will be available at `http://localhost:3000`

### Run Backend Server

From the `/server` folder:
```bash
npm install
npm run start:dev
```

Server will be available at `http://localhost:8885`

The NestJS API preserves the existing `GET /Year/:year/:day/:part` and
`GET /api/FileReader/:year/:day` routes. Ported puzzle solvers return results
as plain text; solver methods that have not been implemented return
`501 Not Implemented`.

The Blazor WebAssembly client and previous ASP.NET Core server are deprecated.
They remain under `client-dotnet-obsolete` and `server-dotnet-obsolete` for
historical reference and are not part of the supported application.

### Run Tests

From the `/server` folder:
```bash
npm test
```

## Quick Start

1. Start the NestJS backend (from `/server`):
   ```bash
   npm install
   npm run start:dev
   ```

2. Start the TypeScript client (from `/ts-client`):
   ```bash
   npm install
   npm run dev
   ```

3. Open `http://localhost:3000` in your browser

## Development

For detailed information about each component, see their respective README files:
- `ts-client/README.md` - TypeScript client documentation
- NestJS API controllers - See `/server/src`
