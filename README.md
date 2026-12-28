# React Job Tracker

A responsive web app for keeping track of job applications.

I built this project to strengthen my knowledge of React, Redux Toolkit, Redux Thunk and the Firebase Realtime Database. It is a learning project and is not intended for production use.

## Features

- Add, edit and delete job applications
- Track each application as applied, interview, offer or rejected
- See totals per status at a glance
- Search by company or position
- Filter by status and work type, sort by application date
- Responsive layout for mobile, tablet and desktop

## Tech Stack

React 19, Redux Toolkit, Redux Thunk, Firebase Realtime Database (REST API), Vite, CSS

## Getting Started

You need Node.js 22.13+ or 24+ and a Firebase project with a Realtime Database.

```bash
git clone https://github.com/BunyaminGoksu/react-job-tracker.git
cd react-job-tracker
npm install
```

Replace the database URL in both `fetch` calls in `src/store/job-actions.js` with your own, and keep `/applications.json` at the end. The app sends requests without signing in, so your database rules must allow access to `/applications` while you try it.

```bash
npm run dev
```

## How It Works

1. When the app loads, a thunk fetches the applications from Firebase.
2. Adding, editing or deleting an application updates the Redux store.
3. A second thunk then saves the whole updated list to Firebase with a `PUT` request.

Search, filter and sort values are kept in local component state because only the page that displays the list needs them.

## Security

There is no authentication yet, so there is no live demo. Use sample data only, and do not leave your database rules open to the public.

## Known Limitations

- The whole list is saved on every change, so quick changes or several open tabs can overwrite each other.
- When saving fails, the list is replaced by an error message until the page is refreshed.
