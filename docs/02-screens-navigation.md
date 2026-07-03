# 02 - Screens & Navigation

## Navigation Model

DoSpot uses **Expo Router** (file-based routing). Each file in `app/` is a screen.

```mermaid
flowchart LR
    index[app/index.tsx Map Home] --> todo[app/todo-list.tsx]
    index --> settings[app/settings.tsx]
    index --> add[app/add-reminder.tsx]
    index --> place[app/place/id.tsx]
    add --> index
    notifications[Notification Tap] --> place
```

## Screens

| Screen | File | Description |
|--------|------|-------------|
| Map Home | `app/index.tsx` | Full-screen map, pins, reminder card, add button |
| Add Reminder | `app/add-reminder.tsx` | Task + place + radius + trigger form (modal) |
| To-Do List | `app/todo-list.tsx` | All tasks grouped by place |
| Settings | `app/settings.tsx` | Permissions, geofence refresh, place management |
| Place Detail | `app/place/[id].tsx` | Checklist for one place |

## Components

| Component | File |
|-----------|------|
| MapHomeScreen | `components/MapHomeScreen.tsx` |
| ReminderCard | `components/ReminderCard.tsx` |
| HeaderButton | `components/HeaderButton.tsx` |
| FloatingAddButton | `components/FloatingAddButton.tsx` |
| TaskListItem | `components/TaskListItem.tsx` |
| PlaceSearchInput | `components/PlaceSearchInput.tsx` |

## Layout

`app/_layout.tsx` wraps the app in:
- `PlacesProvider` — shared place/task state
- `NotificationBootstrap` — deep-links notification taps to place screen
- Stack navigator with header hidden on map home

## UI Pattern

Map-first design per spec:
- Top-left **To-Do** button
- Top-right **Options** button
- Bottom **Reminder Card** when near a place
- Floating **+** button to add reminders
