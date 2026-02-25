# SchoolForte Mobile (Expo)

React Native mobile application for SchoolForte, built with Expo.

## Requirements

- Node.js 18+
- Expo CLI (via `npx expo`)
- iOS Simulator (Xcode) or Android Emulator

## Setup

```bash
cd mobile
npm install
```

Create `.env` from the example and set your API URL:

```bash
cp .env.example .env
```

- `EXPO_PUBLIC_API_URL` should point to your backend (default: `http://localhost:5000`).
- For Android emulators, use `http://10.0.2.2:5000`.

## Run

```bash
npm run ios
npm run android
```

## Lint, Typecheck, Test

```bash
npm run lint
npm run typecheck
npm test
```
