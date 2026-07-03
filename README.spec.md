# DoSpot
User story: as a busy student, I want my tasks to appear automatically when I arrive near the relevant location, so that I do not have to remember to open my notes or task list.

# Project Specs - DoSpot

Is a location-aware task reminder app that helps users remember what they need to do when they arrive at, or leave, a specific place.

The main idea:

> Your to-do list should appear when and where you actually need it.

---

## Problem

People often remember tasks too early or too late.

For example:

* You go to campus and forget to visit the bookstore.
* You remember the bookstore, but forget to buy a specific item.
* You go grocery shopping and forget one important product.
* You leave a place and only later realize you missed something.

Traditional note-taking and to-do apps create extra cognitive load because the user has to:

1. Remember that a note exists.
2. Remember where the note is stored.
3. Open the correct app.
4. Find the correct list.
5. Check it at the right time.

The real problem is not just forgetting tasks.

The real problem is:

> People forget tasks at the exact place where those tasks become actionable.

---

## Product Vision

SpotDo is a **place-based checklist app**.

Instead of organizing tasks only by date or priority, SpotDo organizes tasks by **location**.

When the user is near a saved place, the app automatically shows the relevant reminder or checklist.

Example:

**Location:** UCSD Bookstore
**Tasks:**

* Buy pen
* Buy notebook
* Buy highlighter

When the user gets near the bookstore, SpotDo reminds them:

> You’re near UCSD Bookstore. Don’t forget: buy pen, notebook, and highlighter.

SpotDo is not meant to be a full productivity system.

It is designed to answer one question:

> “I’m here. What did I need to do?”

---

## Core User Story

> As someone who runs errands across different places, I want my tasks to be grouped by location and shown automatically when I arrive or leave, so that I do not forget what I came there to do.

---

## Main Use Cases

### Campus Tasks

A student goes to campus and needs to:

* Study at the library
* Buy pens from the bookstore
* Print documents
* Return a library book
* Visit advising

SpotDo reminds the student when they are near the relevant campus location.

---

### Grocery Shopping

A user goes to Trader Joe’s or Costco and needs to buy:

* Eggs
* Milk
* Chicken
* Toothpaste
* Protein bars

SpotDo shows the grocery checklist when the user arrives.

---

### Errands

A user can attach reminders to places like:

* Pharmacy
* Post office
* Gym
* Bank
* Library
* Friend’s house
* Office
* Parking lot

---

## Product Differentiation

Location-based reminders already exist in apps like Apple Reminders, Todoist, Google Keep, and Any.do.

However, these features are often hidden inside larger productivity apps.

SpotDo’s difference is focus:

> SpotDo is location-first, not task-manager-first.

Most reminder apps follow this flow:

> Create task → configure reminder → choose location → wait for notification

SpotDo should feel simpler:

> Choose place → add checklist → get reminded when nearby

The goal is to reduce friction and cognitive load.

---

## Key Product Twist

The strongest version of SpotDo is not just:

> “Remind me when I arrive.”

It should also support:

> “Don’t let me leave without checking.”

This is important because many users remember the task only after leaving the place.

Example:

> Leaving UCSD Bookstore? You still have 2 unfinished tasks: buy pen and notebook.

This “leaving reminder” can become one of SpotDo’s strongest differentiators.

---

## MVP Scope

The MVP should prove one thing:

> Can the user add a place-based reminder quickly and receive the right checklist at the right location?

### MVP Features

1. Map home screen
2. User location dot
3. Saved place pins
4. Add reminder flow
5. Attach task to a location
6. Show checklist for a place
7. Trigger reminder when user enters location
8. Trigger reminder before user leaves if tasks are unfinished
9. Local notification
10. Local data storage

---

## MVP User Flow

### 1. User opens app

The home screen is a map.

The screen includes:

* Full-screen map
* Top-left To-Do button
* Top-right settings/options button
* Saved location pins
* User’s current location
* Bottom reminder card when near a saved place

---

### 2. User adds a reminder

The user enters:

* Task name
* Place name
* Radius
* Trigger type: arriving, leaving, or both

Example:

```txt
Task: Buy pen
Place: UCSD Bookstore
Radius: 200m
Trigger: Arriving and Leaving
```

---

### 3. User arrives near the place

SpotDo sends a notification or opens a reminder card:

```txt
You’re near UCSD Bookstore.
Don’t forget: Buy pen and notebook.
```

---

### 4. User checks off tasks

The user marks items as completed.

Example:

```txt
UCSD Bookstore
☑ Buy pen
☐ Buy notebook
☐ Buy highlighter
```

---

### 5. User leaves the place

If unfinished tasks remain, SpotDo sends another reminder:

```txt
Leaving UCSD Bookstore?
You still have 2 unfinished tasks.
```

---

## UI Concept

The base screen should be a map, similar to:

* Pokémon GO
* Life360
* Find My

### Layout

```txt
--------------------------------
| To-Do                 Options |
|                              |
|                              |
|          Map View            |
|                              |
|       User Location Dot      |
|                              |
|                              |
|   Reminder Card / Modal      |
--------------------------------
```

### Top Left

A To-Do button or small expandable checklist panel.

Purpose:

* View all active tasks
* View nearby tasks
* View saved place lists

---

### Top Right

Options/settings button.

Purpose:

* Manage permissions
* Edit notification settings
* Manage saved places
* Adjust reminder radius

---

### Bottom Card

A location-triggered reminder card.

Example:

```txt
You’re near UCSD Bookstore

Don’t forget:
- Buy pen
- Buy notebook

[View Reminder]
```

---

## Recommended Tech Stack

The recommended stack for the real MVP is:

> React Native + Expo + TypeScript

### Why React Native?

React Native allows the app to access mobile-specific features such as:

* Location permissions
* Background location
* Geofencing
* Local notifications
* Native map views

A normal web app or MERN app is not ideal for this product because browsers are limited when handling background location and notifications.

---

## React Native vs React Web

React Web is used for websites.

React Native is used for mobile apps.

### React Web Example

```jsx
<div>
  <p>Hello</p>
  <button>Click</button>
</div>
```

### React Native Example

```tsx
<View>
  <Text>Hello</Text>
  <Pressable>
    <Text>Click</Text>
  </Pressable>
</View>
```

The logic is similar, but the UI components are different.

---

## What Is Expo?

Expo is a toolkit that makes React Native easier to build, test, and run.

Expo helps with:

* Running the app on an iPhone
* Testing quickly
* Accessing location APIs
* Sending notifications
* Building iOS and Android apps

Useful Expo packages for SpotDo:

```txt
expo-location
expo-task-manager
expo-notifications
react-native-maps
```

---

## Why Not Start With MERN?

MERN is useful for web apps and backends.

MERN includes:

* MongoDB
* Express
* React
* Node.js

However, SpotDo’s core value depends on mobile-native features.

A MERN web app can show:

* Map UI
* Saved tasks
* Basic location while the browser is open

But it is weaker for:

* Background geofencing
* Reliable location triggers
* Local mobile notifications
* App behavior when closed or backgrounded

Therefore, MERN is better as a later backend layer, not the core MVP.

---

## Where MERN Could Fit Later

MERN could be useful later for:

* User accounts
* Cloud sync
* Saved places database
* Shared checklists
* Analytics
* Web dashboard
* Admin panel

For the MVP, local storage is enough.

---

## Recommended Build Plan

### Phase 1: Expo UI Prototype

Goal:

> Make the app visually feel real.

Build:

* Map-based home screen
* To-Do button
* Options button
* Fake saved pins
* Fake reminder card
* Add task screen
* Local task list

No backend needed.

---

### Phase 2: Real Location MVP

Goal:

> Make the app actually trigger reminders based on location.

Add:

* Current location permission
* Place search
* Geofence creation
* Enter-location reminder
* Leave-location reminder
* Local notifications

---

### Phase 3: Backend and Sync

Goal:

> Make the app usable across devices.

Add:

* Login
* Cloud database
* Sync places and tasks
* Backup
* Shared task lists

Possible backend options:

* Supabase
* Firebase
* MongoDB + Express + Node.js

---

## APIs Needed

### 1. Map API

Used to display the map.

Possible options:

* Google Maps
* Apple Maps
* Mapbox

Recommended for MVP:

> Google Maps or Mapbox

---

### 2. Places/Search API

Used to search for places and convert them into coordinates.

Example searches:

```txt
UCSD Bookstore
Trader Joe’s
CVS Pharmacy
Geisel Library
```

Possible options:

* Google Places API
* Mapbox Search API
* Apple MapKit

Recommended for MVP:

> Google Places API

---

### 3. Geofencing API

Used to detect when the user enters or exits a saved location.

With Expo:

```txt
expo-location
expo-task-manager
```

---

### 4. Notification API

Used to remind the user when a geofence is triggered.

With Expo:

```txt
expo-notifications
```

---

### 5. Local Storage

Used to save tasks and places on the device.

Possible options:

* AsyncStorage
* SQLite
* SecureStore for sensitive values

Recommended for MVP:

> SQLite or AsyncStorage

---

## Basic Data Model

### Place

```ts
type Place = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  radius: number;
  tasks: Task[];
};
```

### Task

```ts
type Task = {
  id: string;
  title: string;
  completed: boolean;
  triggerOnEnter: boolean;
  triggerOnExit: boolean;
  createdAt: string;
};
```

---

## Example Saved Place

```json
{
  "id": "place_001",
  "name": "UCSD Bookstore",
  "latitude": 32.8801,
  "longitude": -117.2340,
  "radius": 200,
  "tasks": [
    {
      "id": "task_001",
      "title": "Buy pen",
      "completed": false,
      "triggerOnEnter": true,
      "triggerOnExit": true,
      "createdAt": "2026-07-02"
    },
    {
      "id": "task_002",
      "title": "Buy notebook",
      "completed": false,
      "triggerOnEnter": true,
      "triggerOnExit": true,
      "createdAt": "2026-07-02"
    }
  ]
}
```

---

## Realistic Limitations

### 1. Background Location Permissions

Users must allow location access.

This is a major product challenge because users may be uncomfortable giving background location permission.

The onboarding must clearly explain:

> SpotDo uses your location only to remind you when you arrive at or leave saved places.

---

### 2. Geofence Limits

Mobile platforms limit how many geofences an app can actively monitor.

This means SpotDo should not assume unlimited active places.

A good product rule:

> Only monitor important, nearby, or favorite places.

---

### 3. Location Triggers May Not Be Instant

Geofencing is not always immediate.

The reminder may trigger slightly late depending on:

* Phone battery settings
* Operating system behavior
* Signal quality
* App permissions
* Whether the app was force-closed

Use a radius like:

```txt
100m–300m
```

Avoid relying on extremely precise triggers like:

```txt
5m from the door
```

---

### 4. Force-Closed App Behavior

If the user force-closes the app, background behavior may become unreliable.

SpotDo should not promise perfect reminders in every situation.

Better promise:

> SpotDo works best when location permission is enabled and the app is not force-closed.

---

### 5. Battery Usage

Do not constantly poll GPS.

Bad approach:

```txt
Check user location every 5 seconds forever.
```

Better approach:

```txt
Use geofencing and let the phone’s operating system trigger enter/exit events.
```

This is more battery-friendly.

---

### 6. Notification Fatigue

Too many reminders can annoy users.

SpotDo should avoid spamming.

Possible rules:

* Only remind once per arrival
* Do not remind again after task is completed
* Allow snoozing
* Allow disabling exit reminders
* Group reminders by place

---

## How To Build and Run

### Create the Expo App

```bash
npx create-expo-app@latest spotdo
cd spotdo
```

---

### Start the Development Server

```bash
npx expo start
```

---

### Open on iPhone

1. Install **Expo Go** from the App Store.
2. Make sure iPhone and laptop are on the same Wi-Fi.
3. Run:

```bash
npx expo start
```

4. Scan the QR code using the iPhone camera.
5. The app opens inside Expo Go.

---

### If Wi-Fi Does Not Work

Use tunnel mode:

```bash
npx expo start --tunnel
```

---

## Important Development Note

Expo Go is enough for:

* UI prototype
* Basic app screens
* Basic map testing
* Local state
* Simple location while the app is open

But for real background geofencing and notifications, the app may need:

> Expo Development Build

Expo Go is mainly for fast testing. A development build is closer to a real installed mobile app.

---

## First Cursor Prompt

Use this prompt to start vibe coding:

```txt
Create an Expo React Native TypeScript app called SpotDo.

Build a polished mobile MVP UI for a location-based reminder app.

The home screen should be a full-screen map-style interface with:
- a top-left To-Do button
- a top-right settings/options button
- a user location dot
- several saved place pins
- a bottom reminder card that says "You're near UCSD Bookstore"
- checklist items like "Buy pen" and "Buy notebook"
- a floating add task button

Use clean iOS-style design with rounded cards and low cognitive load.

Do not add a backend yet.
Use local state or local storage only.
Focus first on the UI and user flow.
```

---

## Second Cursor Prompt

After the UI is done:

```txt
Add an "Add Reminder" flow to the SpotDo app.

The user should be able to:
- enter a task name
- search or enter a place name
- set a reminder radius
- choose trigger type: arriving, leaving, or both
- save the reminder locally

Create a simple local data model for places and tasks.
Do not add authentication or backend yet.
```

---

## Third Cursor Prompt

After the reminder flow works:

```txt
Integrate Expo Location, Expo Task Manager, and Expo Notifications.

When the user saves a place-based reminder:
- request location permission
- register a geofence for that place
- trigger a local notification when the user enters the location
- trigger another notification when the user exits if unfinished tasks remain

Keep the implementation simple and explain any platform limitations in comments.
```

---

## Success Metric

The MVP succeeds if:

> A user can add a place-based reminder in under 10 seconds and receive the right checklist when they arrive at or leave the location.

---

## Product Hook

Possible product taglines:

```txt
Never leave a place thinking, “Wait, I forgot something.”
```

```txt
Your to-do list, triggered by where you are.
```

```txt
The checklist that appears when you actually need it.
```

```txt
Do the right task at the right spot.
```

---

## Project Name

Selected name:

> SpotDo

Meaning:

> Do the task at the right spot.

Other possible names:

* HereList
* PlaceCue
* TaskSpot
* NearNote
* PlacePing
* GeoTodo
* ErrandPop

---

## Final MVP Direction

SpotDo should not try to become another general productivity app.

It should focus on one clear behavior:

> “I am at a place. What did I need to do here?”

That is the core product.
