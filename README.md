# Frontend - Adaptive Testing Platform

Next.js 16 frontend for adaptive testing system with modern UI.

## Prerequisites

- Node.js (v18+)
- Backend API running on port 3000

## Installation

```bash
npm install
```

## Environment Variables

Create `.env.local` file in the frontend root:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Running the Application

**Development:**

```bash
npm run dev
```

**Production:**

```bash
npm run build
npm run start
```

The app will be available at `http://localhost:3001`

## Features

- User authentication (Register/Login)
- Adaptive testing with difficulty adjustment
- Admin panel for question management
- Real-time test results
- Modern gradient UI with Tailwind CSS

## Project Structure

- `/app` - Next.js app router pages
- `/components` - Reusable UI components
- `/context` - React context providers (Auth, Test)
- `/lib` - API service utilities
- `/types` - TypeScript type definitions
