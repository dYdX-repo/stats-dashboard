# dYdX Affiliate Program Stats

A React web application for displaying dYdX affiliate program statistics, leaderboards, and community metrics. Built with modern web technologies including React 18, TypeScript, Vite, and Tailwind CSS.

## Features

- **Affiliate Leaderboards**: View top-performing affiliates with real-time statistics
- **Community Metrics**: Interactive charts showing program growth and performance
- **User Search**: Search and view individual affiliate account statistics
- **Responsive Design**: Optimized for desktop and mobile devices
- **Real-time Data**: Live updates from the Fuul API

## Quick Start

### Prerequisites

- Node.js 18+ (check with `node --version`)
- npm or yarn package manager

### Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd dydx-webapp
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set the required variables:

   ```bash
   VITE_FUUL_API_BASE_URL=https://api.fuul.xyz
   NODE_ENV=development
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production (includes TypeScript compilation)
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run typecheck` - Run TypeScript type checking
- `npm run verify` - Run all checks (lint + format + typecheck + build)

## Environment Variables

Create a `.env` file based on `.env.example`:

| Variable                 | Description                          | Required |
| ------------------------ | ------------------------------------ | -------- |
| `VITE_FUUL_API_BASE_URL` | Base URL for the Fuul API            | Yes      |
| `NODE_ENV`               | Environment (development/production) | Yes      |

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page-level components
├── views/              # Feature-specific view components
├── hooks/              # Custom React hooks
├── contexts/           # React context providers
├── state/              # Global state management
├── lib/                # Utility functions
├── constants/          # Application constants
├── styles/             # Global styles and mixins
└── icons/              # SVG icons and components
```

## Key Features

### Affiliate Leaderboard

- Real-time ranking of top affiliates
- Filterable by date ranges
- Detailed statistics per affiliate

### Community Charts

- Interactive data visualizations
- Program growth metrics
- Performance analytics

### User Search

- Search affiliates by wallet address
- Individual performance statistics
- Account-specific metrics

## Development

### Code Style

- ESLint configuration for code quality
- TypeScript for type safety
- Prettier formatting for consistent code style

### Continuous Integration

GitHub Actions automatically runs checks on:

- Push to `main` or `develop` branches
- Pull requests targeting `main`

Checks include: linting, formatting, type checking, and building.

Run the same checks locally: `npm run verify`

### Data Fetching

- React Query for server state management
- Optimistic updates and caching
- Error handling and retry logic

### Styling

- Tailwind CSS for utility-first styling
- styled-components for component-specific styles
- twin.macro for combining Tailwind with styled-components
- Responsive design patterns

## Deployment

1. **Build the application**

   ```bash
   npm run build
   ```

2. **Deploy the `dist/` folder** to your hosting platform

3. **Configure environment variables** on your hosting platform

## API Integration

The application integrates with the Fuul API for affiliate program data:

- Affiliate statistics and rankings
- Competition data and leaderboards
- Community metrics and analytics
- User account information
