# TypeScript Client for Advent of Code

A modern TypeScript/React client for viewing and interacting with Advent of Code solutions.

## Project Structure

```
src/
├── components/        # React components
│   ├── DayResult.tsx
│   └── YearResults.tsx
├── services/         # API services
│   └── api.ts
├── App.tsx          # Main app component
├── main.tsx         # Entry point
└── index.css        # Global styles
```

## Getting Started

### Prerequisites

- Node.js 20+ and npm
- Running NestJS backend server on `http://localhost:8885`

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The client will be available at `http://localhost:3000`. Vite proxies API
requests to the NestJS server at `http://localhost:8885`.

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Environment Variables

Create a `.env.local` file to set the API origin when not using the Vite proxy:

```
VITE_API_URL=http://your-server:8885
```

## Features

- Browse Advent of Code solutions by year
- View completed challenges and results
- Responsive grid layout
- Real-time loading states and error handling

## API Integration

The client retrieves puzzle inputs through the following endpoint:

- `GET /api/FileReader/{year}/{day}` - Fetch input lines for a puzzle day

Solution requests are not used yet because puzzle solvers have not been
migrated to NestJS.
