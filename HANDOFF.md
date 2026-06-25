# Amdox ERP Frontend - Handoff Documentation

This document outlines the architecture, state management, and next steps for connecting the Amdox Cloud ERP frontend to the real backend APIs. The frontend UI and UX polish is complete and production-ready.

## 🏗️ Architecture Overview

The frontend is built with:
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + Shadcn UI
- **State Management**: Zustand (`src/store/`)
- **Data Fetching (Mocked)**: Custom React Hooks (`src/hooks/api/`)
- **Icons**: Lucide React
- **Charts**: Recharts

---

## 🔌 API Integration Guide

Currently, the application uses mock data located in the `src/services/` folder. The components do NOT interact directly with these mock services; instead, they consume data via custom hooks in `src/hooks/api/`.

To integrate the real backend, **you do not need to modify the UI components**. You only need to update the fetching logic in the `src/hooks/api/` folder.

### Step 1: Set up the API Client
Create an Axios (or Fetch) interceptor to handle authentication tokens and base URLs.
- The base URL should consume `process.env.NEXT_PUBLIC_API_URL` (currently defined in `.env.local`).

### Step 2: Replace Mock Hooks
Navigate to `src/hooks/api/`. Replace the mock service calls with real HTTP requests.

Example (Modifying `useProjects`):
```typescript
// CURRENT MOCK IMPLEMENTATION
export function useProjects(options?: { limit?: number }) {
  // ... mock logic ...
}

// NEW BACKEND IMPLEMENTATION
import axios from 'axios';
import { useQuery } from '@tanstack/react-query'; // Recommended

export function useProjects(options?: { limit?: number }) {
  return useQuery({
    queryKey: ['projects', options?.limit],
    queryFn: async () => {
      const response = await axios.get('/api/v1/projects', { params: options });
      return response.data;
    }
  });
}
```

### Endpoints to Connect
The following domains need to be wired up to your REST APIs:
1. **Authentication**: Login, Logout, Session validation (Modify `src/store/auth-store.ts`)
2. **Finance**: Invoices, Transactions, Cash flow predictions
3. **Inventory**: Products, Stock alerts, Shipments
4. **Projects**: Kanban boards, Tasks, Progress metrics
5. **HR**: Employees, Attendance, Payroll
6. **AI Forecasting**: Dashboard analytics and predictive insights

---

## 🔐 Authentication & State

Authentication state is managed globally via **Zustand** (`src/store/auth-store.ts`).
- It uses `persist` middleware to save the user session in `localStorage` under the key `amdox_auth`.
- **Role-Based Access Control (RBAC)** is enforced via the `ProtectedRoute` component (`src/components/shared/protected-route.tsx`).

When connecting the real login API:
1. Upon successful login, call `login(userData, token)` from the Zustand store.
2. Store the JWT token securely (either in an HttpOnly cookie or memory/localStorage depending on your security requirements).
3. Add the token to the Authorization header of your API client.

---

## 🎨 UI & Theming

The UI relies entirely on CSS Variables mapped to Tailwind configuration (`src/index.css` and `tailwind.config.ts`).
- The theme supports full Light/Dark mode toggling.
- Avoid writing custom HEX codes in the components. Always use the semantic Tailwind colors (e.g., `text-primary`, `bg-muted`, `border-border`).

## 🚀 Deployment

Before deploying to production (Vercel, Render, AWS, etc.):
1. Ensure `NEXT_PUBLIC_API_URL` is set in your production environment variables.
2. Run `npm run build` to verify there are no TypeScript or ESLint errors.
3. Remove the unused `src/mock/` folder once real APIs are fully integrated.
