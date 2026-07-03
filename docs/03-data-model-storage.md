# 03 - Data Model & Storage

## Types (`src/types.ts`)

```ts
Place {
  id, name, latitude, longitude, radius, tasks[]
}

Task {
  id, title, completed,
  triggerOnEnter, triggerOnExit,
  createdAt
}
```

## Storage Layer (`src/storage.ts`)

AsyncStorage key: `@dospot/places`

| Function | Purpose |
|----------|---------|
| `getPlaces()` | Load all places |
| `savePlace(place)` | Create or update a place |
| `deletePlace(id)` | Remove a place |
| `updateTask(placeId, taskId, updates)` | Toggle completion, etc. |
| `seedMockDataIfNeeded()` | Seed demo data on first launch |

## Context (`src/context/PlacesContext.tsx`)

React context exposes:
- `places` — current list
- `upsertPlaceWithTask()` — add task to existing or new place
- `toggleTask()` — mark complete/incomplete
- `removePlace()` — delete place
- `refreshPlaces()` — reload from storage + re-register geofences

## Mock Data (`src/mockData.ts`)

Seeded on first launch:
1. **UCSD Bookstore** — Buy pen, notebook, highlighter
2. **Trader Joe's** — Eggs, milk
3. **Geisel Library** — Return library book

## Trigger Types

When saving a reminder, user picks:
- `enter` — remind on arrival only
- `exit` — remind on leaving only
- `both` — remind on arrival and leaving (default)

These map to `triggerOnEnter` / `triggerOnExit` on each Task.

## Data Flow

```mermaid
flowchart TD
    UI[Screens] --> Context[PlacesContext]
    Context --> Storage[AsyncStorage]
    Context --> Geofence[registerGeofences]
    Storage --> UI
```
