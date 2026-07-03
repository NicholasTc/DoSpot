# 06 - Notifications

## Service

`src/services/notifications.ts`

## Setup

- Configured via `expo-notifications` plugin in `app.json`
- Permission requested on app launch and in Settings
- Notification handler shows banner, list entry, and sound

## Notification Types

### Arrival (Enter)

```
Title: You're near {place.name}
Body:  Don't forget: {task1}, {task2}
Data:  { placeId, type: 'enter' }
```

Only fires for incomplete tasks with `triggerOnEnter: true`.

### Departure (Exit)

```
Title: Leaving {place.name}?
Body:  You still have {n} unfinished tasks.
Data:  { placeId, type: 'exit' }
```

Only fires for incomplete tasks with `triggerOnExit: true`.

## Trigger Sources

1. **Background geofence** — `geofencing.ts` task handler
2. **Foreground proximity** — `MapHomeScreen` shows in-app ReminderCard (not a push notification)

## Deep Linking

`NotificationBootstrap` in `app/_layout.tsx` listens for notification taps:

```ts
addNotificationResponseListener((placeId) => {
  router.push(`/place/${placeId}`);
});
```

Tapping a notification opens the place checklist screen.

## Anti-Spam Rules (Built In)

- Enter notification skipped if no pending enter-triggered tasks
- Exit notification skipped if all exit-triggered tasks are complete
- Completed tasks are excluded from notification body

## Testing

1. Save a reminder near your current location (use small radius for testing)
2. Use a **development build** for background notifications
3. Walk in/out of the geofence radius
4. Or use Settings → Refresh Geofences after moving

## Expo Go vs Dev Build

| Feature | Expo Go | Dev Build |
|---------|---------|-----------|
| In-app reminder card | Yes | Yes |
| Local notifications (foreground) | Yes | Yes |
| Background geofence notifications | Limited | Yes |
