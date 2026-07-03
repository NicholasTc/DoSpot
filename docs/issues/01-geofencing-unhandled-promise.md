# Issue 01 — Unhandled Promise: Geofencing on Launch

## Symptom

On first launch, a red error banner appeared at the bottom of the simulator:

```
Uncaught (in promise, id: 0) Error: Calling...
```

## Root Cause

`PlacesContext.tsx` called `registerGeofences()` during the app bootstrap without:
1. Checking if background location permission was already granted
2. Wrapping the call in a try/catch

`registerGeofences()` calls `Location.startGeofencingAsync()` internally, which throws an error if background permission has not been granted yet. Since this was an unawaited async path with no error boundary, it became an unhandled promise rejection visible in the dev overlay.

## Fix Applied

**`src/services/geofencing.ts`**
- Added a background permission check at the start of `registerGeofences()`
- If permission is not granted, the function returns early (no throw)
- Wrapped the entire body in try/catch to prevent any future throws from propagating

**`src/context/PlacesContext.tsx`**
- Added `.catch()` handler on all `registerGeofences()` calls
- Added `.catch(() => {})` on `requestNotificationPermission()` in bootstrap
- These ensure the app loads cleanly even before any permissions are granted

## Correct Behaviour After Fix

- App launches without error banner
- Geofencing silently skips registration until background permission is explicitly granted (via Settings screen → Request Permissions)
- Once permission is granted and the user saves a place, geofences register normally
