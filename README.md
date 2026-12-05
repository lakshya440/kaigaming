# Kai Gaming Café

A React and Vite frontend for discovering games, comparing stations and planning a café session. Artwork is generated concept imagery. The lounge illustrates a proposed space. Game cards use genre illustrations.

## Run locally

With Node 20 or newer, open a terminal in this folder and run:

```sh
npm install
npm run dev
```

Open the local address Vite prints, normally http://127.0.0.1:5173. Dependencies are already installed in this workspace. For a static build run `npm run build`. Deploy the contents of `dist`, run `npm run preview`, or open `dist/index.html` directly for an offline preview.

## Content and integration

- Update platform support, editorial collections, artwork and release information in `game-data.js`. Release status and café inventory are separate.
- Configure prices, membership packages, station inventory and event listings in `pages.jsx`. INR rates and availability are demonstration data.
- Replace the simulated submission and slot generator with services for real availability, reservation conflict handling, persistence and enquiry delivery before accepting bookings. The demo holds contact details in page memory.
- Configure the venue details in `venue.jsx`. Supply the café address, phone, opening hours, official social profiles, map location, venue photography, approved testimonials and confirmed tournament dates before launch.
- The header, footer and hash routing are in `main.jsx`. Direct links such as `#games?category=Racing%20Games` and `#booking?hours=2` work on static hosting.
