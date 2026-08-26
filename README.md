# GrowthGrove 🌱

A gamified study and productivity web app — grow a real tree, live, as you focus.

🔗 **Live demo:** [growth-grove.vercel.app](https://growth-grove.vercel.app)

[GrowthGrove screenshot](./screenshot.png)

## The problem

Like a lot of people, I kept losing focus mid-study-session — tab-switching to check messages, "just for a second," and losing 20 minutes. I wanted something that made staying focused feel rewarding instead of just restrictive, inspired by apps like Forest but built from scratch as a way to learn full-stack development properly.

## What it does

- Start a focused study/work session and pick a tree species
- Watch a tree grow **live** in real time as the timer counts down — a tiny sprout at the start, a full canopy with ripening fruit by the end
- Leave the tab early and the tree fails to grow — leaving genuinely costs you something
- Completed sessions are saved per-account and build up a personal "grove"
- A streak tracker rewards daily consistency
- New tree species unlock at streak and session-count milestones
- Optional daily browser notification reminds you if you haven't logged a session yet

## Tech stack

- **Frontend:** React (Vite) + Tailwind CSS
- **Auth & Database:** Firebase (Authentication + Firestore)
- **Hosting:** Vercel, auto-deployed from GitHub on every push
- **Notifications:** Browser Notifications API

## Architecture
React (Vite)
├─ React Router — Dashboard / Start Session / Grove / Settings
├─ AuthContext — tracks Firebase auth state app-wide
├─ ProtectedRoute — gates all pages except /login
└─ Firestore — sessions collection, one document per session
fields: uid, treeId, durationPlannedMin, durationActualMin,
completed, interrupted, startedAt

Streaks and tree counts aren't stored directly — they're computed on read from the `sessions` collection, so there's a single source of truth.

## Technical challenges I solved

**Timezone-aware streak logic.** Firestore timestamps are stored in UTC, but a "day" for streak purposes has to mean the user's *local* day. Naively comparing UTC dates would mean someone finishing a late-evening session could get counted on the wrong day depending on where they live. I wrote a `toLocalDateString` helper that converts each session's timestamp to the browser's local calendar date before comparing, then walk backward from today to count consecutive active days.

**Tab-switch detection.** The core mechanic — leaving the tab kills the tree — relies on the browser's `visibilitychange` event, with a `useEffect` that listens for `document.hidden` while a session is running and immediately fails the session if the user navigates away.

**Live-growing tree tied to timer progress.** Rather than a static "before/after" tree, the SVG tree's trunk height, canopy size, and fruit color are all derived from `progress = 1 - secondsLeft / totalSeconds`, so the tree visually grows in sync with the countdown rather than just appearing at the end.

**Cross-platform filename casing.** Hit a real deployment bug where a component (`GrowingTree.jsx`) worked perfectly in local dev on Windows but broke the Vercel build entirely. Windows filesystems are case-insensitive, so a lowercase filename (`growingtree.jsx`) and the capitalized import (`GrowingTree`) resolved identically on my machine — but Vercel builds on Linux, which is case-sensitive, so the import failed there. Fixed by using `git mv` through an intermediate filename to force Git to register the case change, since a direct rename wasn't detected as a diff on Windows.

## Setup — running locally

```bash
git clone https://github.com/bhagyadrew/GrowthGrove.git
cd growthgrove
npm install
```

Create a `.env` file in the project root (see `.env.example` for the required keys) with your own Firebase project's config values, then:

```bash
npm run dev
```

You'll also need a Firebase project with **Authentication (Email/Password)** and **Firestore** enabled, with security rules restricting each user to their own session documents.

## Roadmap / what's next

- [ ] Stats page — total hours focused, weekly chart, completion rate
- [ ] Shareable public grove link
- [ ] Friends/leaderboard for comparing streaks
- [ ] PWA installability
- [ ] Ambient sound toggle during sessions
