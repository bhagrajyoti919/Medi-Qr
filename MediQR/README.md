# README.md

MediQR - Mobile (React Native + Expo)

## Quick start
1. Install dependencies: `yarn` or `npm install`
2. Start Expo: `expo start`
3. Use Expo Go or a simulator to run the app.

## Notes
- Replace `API_BASE` in `src/services/api.ts` with your backend.
- Backend endpoints expected:
  - `GET /qr/:token` → returns `{ profile, reports }`
  - `PUT /profiles/:id` → update profile
  - `POST /reports` → returns `{ uploadUrl, report }` for signed upload
  - `POST /reports/:id/confirm` → confirm upload

## Behavior
- The app clears all transient data when moved to background or closed. Scanning QR re-populates the in-memory profile and reports.