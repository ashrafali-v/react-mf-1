# MF1 - SSO Authentication App

A simple React application that checks authentication status on load.

## Features

- On app load, checks `localhost:3000/authenticate`
- If status is **200**: Displays "MF1 loaded successfully"
- If status is **401**: Redirects to `localhost:4001` with `redirection-url` query parameter containing the current domain

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

The app will run on `http://localhost:3001`

## Build

To create a production build:
```bash
npm run build
```

## How it works

The app uses React's `useEffect` hook to check authentication when the component mounts. Based on the response:
- **200 OK**: Shows success message
- **401 Unauthorized**: Redirects to SSO login with return URL
- **Other errors**: Shows error message
