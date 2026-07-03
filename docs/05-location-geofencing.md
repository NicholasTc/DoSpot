# 05 - Location & Geofencing

## Services

| File | Role |
|------|------|
| `src/services/location.ts` | Permission requests, GPS reads, distance math |
| `src/services/geofencing.ts` | Background geofence registration + task handler |

## Permissions

1. **Foreground location** — show user dot, detect nearby places while app is open
2. **Background location** — monitor geofences when app is backgrounded

Request flow in Settings → **Request Permissions**, or automatically when saving a reminder.

## Geofence Registration

When places are saved or updated, `registerGeofences()` in `src/services/geofencing.ts`:

1. Stops any existing geofence task
2. Creates a region per place: `{ identifier, latitude, longitude, radius }`
3. Starts `DOSPOT_GEOFENCE_TASK` via `expo-location.startGeofencingAsync()`

Geofences re-register automatically after any place/task change via `PlacesContext`.

## Background Task

```ts
TaskManager.defineTask('DOSPOT_GEOFENCE_TASK', async ({ data }) => {
  // ENTER → scheduleEnterNotification(place)
  // EXIT  → scheduleExitNotification(place) if unfinished tasks
});
```

Task is imported at app startup in `app/_layout.tsx` via `@/src/services/geofencing`.

## Platform Limits

| Platform | Active Geofence Limit |
|----------|----------------------|
| iOS | ~20 |
| Android | ~100 |

DoSpot monitors all saved places. For production, prioritize nearby/favorite places if the list grows.

## Known Limitations

- Geofence triggers are **not instant** — use 100–300m radius
- **Force-closing** the app may stop background monitoring
- **Expo Go** has limited background support — use `npx expo run:ios/android` for reliable geofencing
- Battery: geofencing uses OS-level events (not constant GPS polling)

## Distance Helper

`isWithinRadius(user, place, radius)` uses Haversine formula to compute meters between coordinates.
