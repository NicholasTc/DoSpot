# Issue 03 — iOS Build Failure: Project Path Contains Spaces

## Symptom

Running `npx expo run:ios` from `/Users/nicholaschan/Desktop/2026 Project/DoSpot` failed with:

```
No such file or directory: /Users/nicholaschan/Desktop/2026
```

Xcode build exit code 65.

## Root Cause

The folder name `2026 Project` contains a **space**. Xcode's build phase scripts (specifically `[CP-User] Generate app.config for prebuilt Constants.manifest` from `expo-constants`) pass the project path as an unquoted shell argument. The space causes the path to be split into two tokens: `2026` and `Project/DoSpot`, making the directory lookup fail.

This is a known limitation of React Native / CocoaPods build scripts that do not consistently quote paths.

## Fix Applied

Moved the project to a path with no spaces:

```bash
cp -r "/Users/nicholaschan/Desktop/2026 Project/DoSpot" ~/Desktop/DoSpot
cd ~/Desktop/DoSpot
rm -rf node_modules ios   # clean stale copied artifacts
npm install               # fresh install at new path
npx expo run:ios          # regenerates ios/ and builds cleanly
```

## Going Forward

- Always develop from `~/Desktop/DoSpot` (no spaces in path)
- The Cursor workspace should be reopened from the new path: **File → Open Folder → ~/Desktop/DoSpot**
- The original `2026 Project/DoSpot` folder can be used as a backup reference only
