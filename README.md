# Kannai Bonnai Landing Page

A modern, energetic landing page for the YouTube channel "Kannai Bonnai", built with Next.js, TailwindCSS, and Framer Motion.

## Features

- **Modern Design**: Dark mode first, energetic colors (`#fffc00`), and glassmorphism effects.
- **Animations**: Smooth transitions and micro-interactions using Framer Motion.
- **Responsive**: Fully optimized for mobile, tablet, and desktop.
- **Mock Analytics**: Real-time dashboard visualization using React Query and mock API.
- **SEO Optimized**: Built-in Next.js Metadata API for OpenGraph and Twitter cards.

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    ```

3.  **Open [http://localhost:3000](http://localhost:3000)** to view the site.

## Customization

### Theme & Colors

The primary color is defined in `app/globals.css`:

```css
:root {
  --color-primary: #fffc00;
}
```

Change this variable to update the brand color globally.

### Analytics Data

The analytics data is mocked in `app/api/analytics/mock/route.ts`. To integrate real YouTube API:

1.  Create a new route handler (e.g., `app/api/analytics/route.ts`).
2.  Fetch data from YouTube Data API.
3.  Update `components/AnalyticsPanel.tsx` to fetch from the real endpoint.

## Project Structure

- `components/`: Reusable UI components (Hero, Header, etc.).
- `app/`: Next.js App Router pages and API routes.
- `public/`: Static assets.

## Tech Stack

- Next.js 15+ (App Router)
- TailwindCSS v4
- Framer Motion
- React Query
- Heroicons
- next-themes
