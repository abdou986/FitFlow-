# FitFlow (working name) — frontend

React Native + Expo (SDK 58) + TypeScript strict + Expo Router. Frontend only: no backend, no API keys.

## Run

```bash
npm install
npx expo start          # then press w (web), a (Android) or i (iOS, macOS only)
npm run typecheck
npm test
```

## Structure

```
src/
  app/          routes only (one line per screen) and navigators
  features/     auth, onboarding, diary, food, workouts, recipes, profile, common
  components/ui reusable building blocks
  theme/        colour, spacing and type tokens; light/dark; reduced motion
  lib/          pure logic: age gate, nutrition, workout, recipes, offline queue
  services/     mock services and fixtures (replace these to connect a backend)
  stores/       persisted client state (Zustand + AsyncStorage)
  types/  i18n/ (French and English)
tests/          unit tests for lib/
```

## Try these states

| State | How |
|---|---|
| Adult / under 18 | Enter the birth date during onboarding |
| Wrong credentials | Password `erreur123` |
| Food search error | Search `erreur` |
| Offline and sync queue | Settings > Simulate offline (development builds only) |
| Demo day | Empty Today screen > load demo day (development builds only) |

## Mocked

Auth (including Google and Apple), food, exercise and recipe catalogues, meal sync. All values are demo data.

## Not included

- Backend, database, server-side age enforcement
- Local notification when the rest timer ends (it vibrates while the app is open)
- Barcode scanning, weight history chart, custom programmes (FR-WRK-07), content reporting
- Secure token storage; AsyncStorage is not encrypted
- Official Google/Apple sign-in buttons and the legal privacy notice

## Open decisions

1. Name: FitFlow or FitTrack (`src/features/common/Logo.tsx`, `app.json`).
2. The prototype's streak card is left out (SRS 8.1 rejects streak pressure).
3. Under-18s do not see hypertrophy programmes.
4. Recipe filter "low calorie" replaced by the SRS categories (balanced, vegetarian).
5. +10% surplus for muscle gain is an assumption; targets never go below basal metabolic rate.
6. Minimum account age is not defined in the SRS.
7. Exercise and recipe content stays in French when the interface is in English.
8. Recipe photos are the prototype's Unsplash links; check licensing before release.
