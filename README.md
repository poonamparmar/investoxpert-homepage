# InvestoXpert Homepage

## Setup
Requires Node.js 20 or newer.

    npm install
    npm run dev

Open http://localhost:3000. For production: `npm run build && npm start`.

## Approach
- **App Router:** `app/layout.tsx` holds fonts and metadata; `app/page.tsx` is the homepage.
- **SSR:** the page is a Server Component with `dynamic = "force-dynamic"`, so HTML is built on each request.
- **Client Component:** only `SearchBar` runs in the browser, because it keeps tab state.
- **Reusable components:** one `CardSection` renders four sections; data lives in `lib/data.ts`.
- **Responsive:** CSS grid with breakpoints at 900px and 600px.

## Current limitations
Sample text and illustrations are used. Images are imported in `lib/images.ts`. Search filtering is not implemented.
