# CattleLog

A React Native app for managing a cattle catalog: browse a list of cows, search and filter by ear tag, status, and pen, view detailed info and timeline for each animal, and add new entries. Built for TELUS Agriculture.

---

## Approach

I treated this as a small product app with a clear data model (cow, events, filters) and focused on keeping the UI responsive and the code easy to follow.

**Data model first.** Everything is driven by a single source of truth: a list of cows, each with an ear tag, sex, pen, status, weight, and a timeline of events (weight checks, treatments, pen moves, etc.). Filters are just search text plus status and pen—no backend, so the list and filters live in memory and in local storage.

**Screens are thin.** The list screen coordinates loading, filters, and empty/error states, but the actual UI is split into small components (list item, filter bar, empty views). The add-cow screen is the same idea: it handles submit and “discard changes?” logic, while the form fields live in a separate component. That keeps each file short and testable.

**State in one place.** I used Zustand for the cow list and filter state. The store talks to a small “cow service” that reads/writes AsyncStorage and handles things like ear-tag uniqueness. Screens and hooks subscribe only to what they need (e.g. `useCowStore(s => s.cows)`) so we don’t re-render more than necessary.

---

## Design choices

**Zustand over Redux.** I wanted global state without boilerplate. Zustand gives a single store, simple async actions, and selectors. No providers or action types—just one file that holds cows, filter state, and the methods that call the service and update state.

**React Hook Form for the add-cow form.** I needed validation, good UX (e.g. show errors on blur), and a way to show server-style errors (duplicate ear tag) on the field. React Hook Form fits that: controlled API, built-in rules, and `setError` for the duplicate case. I kept the form in a dedicated component so the screen file stays readable.

**Debounced search.** Typing in the search box updates a local input immediately, but the actual filter (and store update) runs after 300 ms of no typing. That avoids firing an update on every keystroke and keeps the list from flickering. The debounce timer is cleared on unmount so we don’t update state after the user has left the screen.

**Filter state persisted.** Search query, status filter, and pen filter are saved to AsyncStorage whenever they change. On app open we restore them so the user sees the same filters they left—useful if they were in the middle of checking a specific pen or status.

**FlatList tuning.** The list uses a fixed row height and `getItemLayout` so the list doesn’t have to measure every row. I also set `initialNumToRender`, `windowSize`, and `maxToRenderPerBatch` to limit how many rows are mounted. List items are memoized so only changed rows re-render.

**Typed navigation.** Screen params are defined in one place (`RootStackParamList`). That way we get type-safe `navigation.navigate('CowDetail', { cowId })` and `route.params` without pulling types from the navigator file.

---

## Trade-offs

**No real backend.** Data is in AsyncStorage and seeded with mock cows on first run. That was a deliberate scope choice so we could focus on structure, state, and UX. Adding an API later would mean swapping the cow service to fetch/update from a server and probably adding loading and sync logic.

**Detail screen loads from “service” only.** Cow detail doesn’t use the global cow list; it loads the single cow by ID from the same storage layer. So we don’t duplicate list state and detail state, but if the list was updated elsewhere (e.g. future sync) the detail view wouldn’t see it until we refetch or navigate back. For a single-device, local-only app this is fine.

**Single list of cows in memory.** Everything is loaded once and filtered in JS. For thousands of rows we’d want virtualization (we already use FlatList) and maybe pagination or a backend filter. For the current scope, in-memory filtering is simple and fast enough.

**Error boundary is global.** We have one error boundary at the app root. A crash in any screen takes down the whole app and shows a single “Something went wrong” screen. For a larger app we might add per-screen or per-section boundaries so one broken screen doesn’t hide the rest.

---

## Offline behavior

The app is built to work fully offline. There is no server; all data is stored on the device.

**Storage.** We use React Native’s AsyncStorage. A thin wrapper (`storage.service`) handles get/set/remove with JSON serialization and basic error handling (e.g. log and return null on read failure so the app can fall back to defaults or mock data).

**Initial load.** On first launch there’s no data, so the cow service seeds the store with a small set of mock cows (ear tags, pens, statuses, sample events) and writes them to AsyncStorage. After that, every launch reads from AsyncStorage. If that read fails we don’t crash; we’d just show an empty list or an error state depending on how we handle the failure in the store.

**Filters and search.** Filter state (search text, status, pen) is kept in the Zustand store and persisted to AsyncStorage on every change. When the app starts we run `loadPersistedFilters()` before loading cows, so the user sees their last-used filters and the list is filtered accordingly—all without a network.

**Adding a cow.** The new cow is validated (required fields, duplicate ear tag), appended to the in-memory list, and written to AsyncStorage in one go. No sync or queue; the device is the only source of truth.

**Detail view.** Opening a cow’s detail reads that cow by ID from the same AsyncStorage-backed service. No network call; if the data is on the device we show it.

So from the user’s perspective: the app works the same whether they have connectivity or not. Everything they see and change is stored locally and available as long as the app is installed.

---

## What’s in the repo

- **App entry:** `App.tsx` – ErrorBoundary, SafeAreaProvider, NavigationContainer, stack navigator.
- **Screens:** Cow list (search, filters, pull-to-refresh), cow detail (timeline, daily weight gain), add cow (form with validation and discard confirmation).
- **State:** Zustand store in `src/store`; hooks in `src/hooks` for filters and debounced search.
- **Data:** `src/services` for storage and cow CRUD; `src/utils` for dates and calculations; `src/types` and `src/constants` for shared types and config.

See the in-repo docs (e.g. `interview-prep/INTERVIEW_PREP_GUIDE.md` if present) for a more detailed file map and data flow.

---
**Demo Sample Video**

URL - https://drive.google.com/drive/folders/1OpyiLejlPdeB-riOHxQPAdTlHP1alCI6?usp=drive_link

---
## Getting started

**Prerequisites:** Node (see `engines` in `package.json`), React Native environment set up, and for iOS, CocoaPods.

```bash
# Install dependencies
yarn install
# or: npm install

# iOS: install pods (first time or after native dependency changes)
cd ios && bundle exec pod install && cd ..

# Start Metro
yarn start
# or: npm start
```

In another terminal:

```bash
# Run on iOS
yarn ios
# or: npm run ios

# Run on Android
yarn android
# or: npm run android
```

First run will seed mock cattle; after that your data is stored locally.

---

## Scripts

| Command   | Description              |
|----------|---------------------------|
| `yarn start`   | Start Metro bundler       |
| `yarn ios`     | Run iOS app               |
| `yarn android` | Run Android app           |
| `yarn lint`    | Run ESLint                |
| `yarn test`    | Run Jest tests            |

---

## License

Private / as required by TELUS Agriculture.
