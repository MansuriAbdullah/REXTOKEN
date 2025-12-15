# Goldencrypto — Copilot Instructions

Summary (quick): This is a Vite + React frontend demo with Tailwind. Focus work on UI components under src/components, page state in `src/App.jsx`, and the Dashboard navigation flow in `src/components/dashboard`.

Key files and architecture:
- src/App.jsx — app-level state and conditional routing (demo auth stored in localStorage key `goldencrypto_user`).
- src/main.jsx — entry; imports global CSS.
- src/global.css — Tailwind + custom theme tokens and project utility classes (`glass`, `golden-text`, `button-3d`, etc.).
- src/components/auth — Login / Signup forms. They simulate network behavior with setTimeout and write demo user data to `localStorage`.
- src/components/dashboard — Dashboard app shell: `dashboard.jsx` (page routing via `currentPage` state) and `sidebar.jsx` (menu rendering / active state).
- src/components/dashboard/pages — All dashboard pages; add pages here and import them in `dashboard.jsx` to expose via the sidebar.
- src/components/ui — Reusable UI pieces (animated buttons, charts, particle background) using `lucide-react` and `recharts`.

Developer workflows & commands:
- Dev server: `npm run dev` (starts Vite HMR).
- Build: `npm run build`.
- Preview: `npm run preview`.
- Lint: `npm run lint` (ESLint configured).
- Ensure to run `npm install` after cloning; the project uses Vite, Tailwind, and `@vitejs/plugin-react`.

Project conventions & patterns:
- Styling: Tailwind + custom CSS in `src/global.css`. Refer to custom tokens (e.g., `--primary`) instead of hard-coded colors. Use utility classes exposed in `global.css` (e.g., `glass`, `card-bg`).
- Client-only components: Many components include the `"use client"` directive; keep components client-side and avoid relying on server-only APIs.
- Auth: Login/Signup use localStorage key `goldencrypto_user`. The stored object shape usually has: `id`, `email`, `fullName?`, `walletAddress`, `balance`, `joinDate`.
- Page routing inside the Dashboard: `dashboard.jsx` holds `menuItems` and `currentPage`. To add a new feature page: add file to `src/components/dashboard/pages`, import it in `dashboard.jsx`, add a menu item in `menuItems` and add a case to `renderPage()`.
- Icons: Uses `lucide-react`. The `menuItems` icons are components not strings.
- State passing: Most components use local state and accept props like `user`, `setUser`, `onLogout`, `onGetStarted` for cross-component events.
- No backend: API or server calls are not present — forms simulate backend calls using `setTimeout`. When adding API hooks, mimic existing shape and keep `onGetStarted` and `user` prop shapes consistent.

Examples and specifics:
- Update menu: Edit `menuItems` in `src/components/dashboard/dashboard.jsx` and the corresponding import and render in `renderPage()`.
- Add an authenticated page: Create `src/components/dashboard/pages/my-page.jsx`, export default component, import and add to dashboard `renderPage()` switch-case and `menuItems` array entry.
- Styling: Use the provided CSS variables in `src/global.css` (e.g., `--primary`) or Tailwind utility classes. For repetition: use `glass` or `card-bg` to match design.
- Recharts usage: See `src/components/ui/chart-component.jsx` for patterns when adding charts.

Linting & tests:
- Lint: run `npm run lint` (ESLint). No tests exist in the repo; if adding tests, place them under `__tests__` or a `tests` directory and reference Jest/Playwright depending on CI choice.

Integration points & external libs:
- Plugins: `@vitejs/plugin-react`, `tailwindcss` (used via `@tailwindcss/vite`).
- UI libs: `lucide-react` for icons, `recharts` for charts.
- No backend or blockchain SDKs are included — wallet addresses are generated locally for demo.

Quick PR checklist for Copilot-generated changes:
- Keep consistent naming for menu `id`s and route `cases` in `dashboard.jsx`.
- Verify `localStorage` key `goldencrypto_user` is used if adjusting auth flows.
- Avoid modifying `global.css` tokens without documenting new tokens and updating styles.
- If adding a new UI component, place it under `src/components/ui` and keep composability (accept `className`, `onClick`, etc.).
- For layout changes, prefer updating `container` padding and `glass` utilities instead of altering all components.

If anything above is unclear, ask for the specific area (e.g., navigation, auth flow, or Tailwind theme) and I will expand with precise examples and file references.
