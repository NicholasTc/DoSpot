# 04 - Maps Integration

## Map Display

Uses **react-native-maps** (works in Expo Go).

- Full-screen map on home screen (`components/MapHomeScreen.tsx`)
- **User location dot** via `showsUserLocation`
- **Place markers** (pins) for each saved place
- **Radius circles** showing geofence area

Default region centers on UCSD La Jolla if location is unavailable.

## Place Search

Uses **Mapbox Geocoding API** via REST (no Mapbox SDK required).

Service: `src/services/mapbox.ts`

```bash
# .env
EXPO_PUBLIC_MAPBOX_TOKEN=pk.your_token_here
```

If no token is set, fallback suggestions are used (UCSD Bookstore, Trader Joe's, Geisel Library).

## Why react-native-maps Instead of @rnmapbox/maps SDK?

- Works in **Expo Go** without a native build
- Simpler setup for beginners
- Mapbox REST API still powers place search
- Meets MVP requirements for map + location dot + pins

## Foreground Proximity Detection

While the app is open, `MapHomeScreen` polls location every 15 seconds and:
1. Checks if user is within any place's radius
2. Shows bottom **ReminderCard** for nearby places
3. Detects leaving and shows exit reminder if unfinished tasks remain

This complements background geofencing for when the app is foregrounded.

## Setup Checklist

1. Maps work out of the box in Expo Go
2. Optional: add Mapbox token to `.env` for live search
3. Grant location permission when prompted on first open
