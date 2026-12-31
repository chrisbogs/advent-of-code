# Coding attempts for the Advent of Code programming challenges

## Architecture

This project contains:
- **Blazor WebAssembly Client** (`/client`) - C# UI component-based frontend
- **TypeScript/React Client** (`/ts-client`) - Modern TypeScript/React frontend (NEW!)
- **NestJS Backend** (`/server`) - Node.js REST API scaffold
- **Legacy ASP.NET Core Backend** (`/server-dotnet`) - Existing C# API and solver integration
- **Shared Logic** (`/shared`) - Puzzle solutions and utilities
- **Tests** (`/tests`) - Unit tests

## Running the Application
### 2025 was done in Go

### Option 1: Blazor Client

From the `/client` folder:
```bash
dotnet run
```

### Option 2: TypeScript Client (Recommended)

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
`GET /api/FileReader/:year/:day` routes. Puzzle input retrieval is available;
solution requests return `501 Not Implemented` until the C# puzzle solvers are
migrated.

The previous ASP.NET Core server is retained in `/server-dotnet` for reference
and compatibility with the existing .NET tests.

### Run Tests

```bash
dotnet test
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
