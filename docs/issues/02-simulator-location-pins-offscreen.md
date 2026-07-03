# Issue 02 — Simulator Shows Wrong Location / Pins Off Screen

## Symptom

- The map opened centered on **San Francisco** instead of La Jolla (UCSD area)
- The three saved place pins (UCSD Bookstore, Trader Joe's, Geisel Library) were not visible
- The user location dot appeared in San Francisco

## Root Cause

The iOS Simulator does not have real GPS. It defaults to a **fake location in San Francisco** (near the Embarcadero). When the app called `getCurrentCoordinates()` and received the San Francisco coordinates, it animated the map there — moving the viewport away from the La Jolla pins.

The original `initialRegion` logic gave priority to `userLocation`, which in the simulator is always San Francisco.

## Fix Applied

**`components/MapHomeScreen.tsx`**
- Changed `initialRegion` to always center on the **first saved place** (UCSD Bookstore) rather than the simulator's fake location
- Removed the map auto-pan to simulator location on load
- Location is still read (for proximity detection logic) but no longer repositions the map

## Testing Location in the Simulator

To simulate being near a saved place:

1. In the iOS Simulator menu: **Features → Location → Custom Location...**
2. Enter coordinates near a saved pin, e.g.:
   - UCSD Bookstore: `32.8801, -117.2340`
   - Trader Joe's: `32.8720, -117.2110`
3. The app will detect proximity and show the reminder card

## On a Real Device

On a real iPhone, the user's actual GPS location is used. The map will center on the device's real location and proximity detection will work normally. This issue only affects the iOS Simulator.
