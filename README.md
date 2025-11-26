# Cycluno - Intelligent QA Testing & Bug Management Platform

A modern, full-stack **QA testing and bug management platform** built with React, Express, TypeScript, and TailwindCSS. Cycluno enables QA teams to efficiently manage products, create test cases, execute tests, and track bugs in a single intelligent platform.

## Key Features

- **🔐 Authentication**: Secure signup/login with email verification and OTP support
- **📦 Product Management**: Create and manage products with comprehensive test coverage tracking
- **🧪 Test Case Management**: Generate and organize test cases with intelligent prioritization
- **⚙️ Test Execution**: Execute tests, track results, and automatically generate bug reports
- **🐛 Bug Management (Bugbed)**: Track, prioritize, and manage bugs with detailed reproduction steps
- **📊 Reporting & Analytics**: Real-time dashboards showing test coverage, pass rates, and bug metrics
- **👤 User Settings**: Manage profile, team members, and preferences
- **💾 Responsive Design**: Works seamlessly on desktop and mobile with TailwindCSS

## Tech Stack

### Frontend

- **React 18** - UI library with hooks and functional components
- **React Router 6** - Client-side routing
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **TailwindCSS** - Utility-first CSS framework
- **Radix UI** - Accessible component library
- **React Hook Form** - Form state management
- **Zod** - TypeScript-first schema validation
- **Recharts** - Data visualization for analytics
- **Sonner** - Toast notifications
- **Lucide Icons** - Beautiful SVG icons

### Backend

- **Express 5** - Lightweight Node.js framework
- **TypeScript** - Type-safe backend development
- **Node.js** - JavaScript runtime

### Development Tools

- **Vitest** - Fast unit testing framework
- **Prettier** - Code formatting
- **ESLint** - Code quality
- **MSW (Mock Service Worker)** - API mocking for development

## Project Structure

```
cycluno/
├── client/                    # React SPA frontend
│   ├── pages/                 # Route pages (Dashboard, Products, Settings, etc.)
│   ├── components/            # Reusable UI components
│   │   ├── ui/                # Radix UI primitives
│   │   ├── dashboard/         # Dashboard-specific components
│   │   ├── product/           # Product-specific components
│   │   └── auth/              # Authentication components
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utilities and helpers
│   ├── mocks/                 # MSW mock handlers
│   ├── App.tsx                # Router and app entry
│   └── main.tsx               # React DOM render
│
├── server/                    # Express backend
│   ├── routes/                # API route handlers
│   └── index.ts               # Express app setup
│
├── shared/                    # Shared types and interfaces
│
└── public/                    # Static assets
```

## Getting Started

### Prerequisites

- **Node.js** 18+ (npm recommended)
- **Git** for version control

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd cycluno

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173` (or the port Vite assigns).

**Features in dev mode:**

- Hot module reloading for instant feedback
- Full TypeScript support
- Mock API responses (via MSW)
- Browser DevTools integration

### Building for Production

```bash
# Build client and server
npm run build

# This runs:
# 1. npm run build:client - Vite SPA build
# 2. npm run build:server - Express server build
```

### Production Deployment

```bash
# Start the production server
npm start

# The server will serve:
# - Static SPA at /
# - API endpoints at /api/*
```

## Available Scripts

| Command                | Description                                 |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Start dev server with hot reload            |
| `npm run build`        | Build both client and server for production |
| `npm run build:client` | Build React SPA only                        |
| `npm run build:server` | Build Express server only                   |
| `npm start`            | Run production server                       |
| `npm test`             | Run tests with Vitest                       |
| `npm run typecheck`    | Run TypeScript type checking                |
| `npm run lint`         | Run ESLint on codebase                      |
| `npm run format.fix`   | Format code with Prettier                   |

## Key Pages & Features

### Authentication Flow

- **Signup** (`/signup`) - Register with company details and job info
- **Login** (`/login`) - Secure login with credentials
- **Forgot Password** (`/forgot-password`) - Password reset
- **Email Verification** (`/verify-email`) - Email confirmation
- **OTP Verification** (`/verify`) - Two-factor authentication

### Main Application

- **Dashboard** (`/dashboard`) - Overview of products, executions, and bugs
- **Products** (`/products`) - List and manage all products
- **Product Detail** (`/products/:id`) - View product with test cases
- **Test Execution** (`/products/:id/executions/:executionId`) - Run and track tests
- **Bugbed** (`/bugbed`) - Central bug tracking and management
- **Bug Detail** (`/bugbed/:bugId`) - View and update bug information
- **Settings** (`/settings`) - User profile, team, and preferences

## Architecture Highlights

### State Management

- React hooks (useState, useContext) for local state
- TanStack React Query for server state management
- React Router for navigation state

### Styling

- TailwindCSS utility classes for responsive design
- CSS variables for theming (dark/light mode ready)
- Component-level styling with class composition

### Form Handling

- React Hook Form for efficient form state
- Zod for runtime validation
- Accessibility-first form components

### Type Safety

- TypeScript throughout frontend and backend
- Shared type definitions in `shared/` folder
- Zod schemas for API response validation

## API Routes

The backend exposes the following example endpoints:

```
GET  /api/ping              - Health check
GET  /api/demo              - Demo endpoint
```

Additional endpoints will be integrated as backend development progresses. See `FRONTEND_BACKEND_GUIDE.md` for API contract specifications.

## Development Workflow

1. **Feature Development**: Create a new page in `client/pages/`
2. **Routing**: Add route in `client/App.tsx`
3. **Components**: Extract reusable components to `client/components/`
4. **Styling**: Use TailwindCSS with mobile-first approach
5. **Testing**: Add tests in `client/` directory
6. **API Integration**: Update mock handlers or connect real backend

For detailed frontend-backend collaboration, see `FRONTEND_BACKEND_GUIDE.md`.

## Performance

- **Code Splitting**: Vite automatically chunks code
- **Lazy Loading**: Routes loaded on-demand
- **Image Optimization**: Static assets served efficiently
- **CSS**: Only used styles included in bundle

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers

## Deployment

### Quick Start for Demo

1. **Build the project:**

```bash
npm run build
```

2. **Test production build locally:**

```bash
npm start
```

Open `http://localhost:3000` to view the application.

### Netlify Deployment

1. Connect your GitHub repository to Netlify
2. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. Deploy

**Live Demo Example:**

```
https://your-app-name.netlify.app
```

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Vercel will auto-detect the build configuration
3. Configure environment variables if needed
4. Deploy

**Live Demo Example:**

```
https://your-app-name.vercel.app
```

### Environment Variables for Production

Create a `.env.production` file (or set via platform):

```env
VITE_API_URL=https://api.yourdomain.com
# Add other production variables as needed
```

### Demo Walkthrough

**Key Features to Showcase:**

1. **Authentication (1-2 min)**
   - Signup at `/signup` with sample data
   - Login at `/login`
   - Email verification flow

2. **Product Management (2-3 min)**
   - Navigate to `/products`
   - Create a new product
   - View product details with test cases

3. **Test Execution (2-3 min)**
   - View test cases for a product
   - Execute tests and track results
   - Generate bug reports from failed tests

4. **Bug Tracking (1-2 min)**
   - Navigate to `/bugbed` to view bugs
   - Show bug details and priority levels
   - Demonstrate search and filtering

5. **Settings & Profile (1 min)**
   - Show user settings at `/settings`
   - Demonstrate profile management

**Total Demo Time: ~10-15 minutes**

### Performance Tips for Demo

- Pre-populate test data (already included via MSW mocks)
- Use fast network for smooth interactions
- Test all features locally before live demo
- Have backup plan for internet connectivity issues
- Screenshot key features for fallback presentation

### Testing Before Demo

```bash
# Run all tests
npm test

# Type checking
npm run typecheck

# Build check
npm run build

# Format check
npm run lint
```

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run specific test file
npm test -- client/lib/utils.spec.ts
```

## Code Quality

```bash
# Type checking
npm run typecheck

# Linting
npm run lint

# Format code
npm run format.fix
```

## Troubleshooting

### Port Already in Use

If port 5173 is busy, Vite will try the next available port.

### Build Errors

Run `npm run typecheck` to identify TypeScript issues before building.

### API Calls Failing

Check that mock handlers in `client/mocks/handlers.ts` match your frontend expectations.

## Contributing

1. Create a feature branch
2. Make your changes
3. Run `npm test` and `npm run typecheck`
4. Format code with `npm run format.fix`
5. Push and create a Pull Request

## Documentation

- **`FRONTEND_BACKEND_GUIDE.md`** - API contracts and collaboration guide
- **`public/docs/PRD.md`** - Product Requirements Document
- **`components.json`** - Shadcn/UI components registry

## License

This project is part of the Cycluno QA Testing Platform.

## Support

For issues or questions:

1. Check existing documentation
2. Review the `FRONTEND_BACKEND_GUIDE.md`
3. Check browser console for error messages
4. Verify all dependencies are installed with `npm install`

---

**Last Updated**: 2024  
**Framework**: React 18 + TypeScript + TailwindCSS  
**Build Tool**: Vite  
**Package Manager**: npm
