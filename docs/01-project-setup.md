# 01 - Project Setup

## What Was Done

- Initialized **Expo SDK 57** with **TypeScript** and **Expo Router**
- App name set to **DoSpot** (`app.json`, package name `dospot`)
- Installed core dependencies:
  - `@react-native-async-storage/async-storage` — local persistence
  - `react-native-maps` — map UI
  - `expo-location` — GPS + geofencing
  - `expo-task-manager` — background geofence handler
  - `expo-notifications` — local push notifications
  - `expo-dev-client` — development builds for native features

## Key Files

| File | Purpose |
|------|---------|
| `app.json` | App name, permissions, Expo plugins |
| `package.json` | Dependencies and scripts |
| `.env.example` | Optional Mapbox token template |
| `tsconfig.json` | TypeScript + `@/*` path alias |

## Run Commands

```bash
npm install
npx expo start          # Expo Go (UI + foreground location)
npx expo start --tunnel # If phone and laptop are on different networks
npx expo run:ios        # Dev build with background geofencing
```

## Permissions Configured

- **iOS**: location (when-in-use + always), background modes
- **Android**: fine/coarse/background location, notifications, foreground service

## Notes for Beginners

- **Expo Go** is fastest for UI testing but has limits on background geofencing.
- **Development build** (`expo run:ios/android`) is needed for reliable background reminders.
- Copy `.env.example` to `.env` and add a Mapbox token for live place search (optional).
