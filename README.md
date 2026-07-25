# Nxtflix

A movie streaming discovery app: browse, filter, and save movies to a Watch Later list.

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:3000`.

```bash
npm run build
```

Builds the production bundle into `build/`.

## Test credentials

- Email: `admin@example.com`
- Password: `admin123`

## Notes

- Authentication calls a live API (`POST /api/auth/signin`); movie data in `src/data/movies.js` is static.
- Auth token is stored in a `jwt_token` cookie (7-day expiry) via `js-cookie`.
- Watch Later items persist as full movie objects in `localStorage` under `nxtflix_watch_later`.
- Poster/backdrop images are placeholders from picsum.photos (seeded, so each movie keeps a stable image).
