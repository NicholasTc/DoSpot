# DoSpot

Location-aware task reminders for mobile. See [README.spec.md](./README.spec.md) for the full product spec.

## Quick Start

```bash
npm install
cp .env.example .env   # optional: add Mapbox token for live place search
npx expo start
```

Scan the QR code with **Expo Go** on your phone.

For background geofencing, use a development build:

```bash
npx expo run:ios
# or
npx expo run:android
```

## Project Structure

```
app/           Expo Router screens
components/    Reusable UI
src/           Types, storage, services, context
docs/          Stage-by-stage development notes
```

## Docs

- [01 - Project Setup](./docs/01-project-setup.md)
- [02 - Screens & Navigation](./docs/02-screens-navigation.md)
- [03 - Data Model & Storage](./docs/03-data-model-storage.md)
- [04 - Maps Integration](./docs/04-maps-integration.md)
- [05 - Location & Geofencing](./docs/05-location-geofencing.md)
- [06 - Notifications](./docs/06-notifications.md)
