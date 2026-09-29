# Find It API

REST API for [Find It](https://github.com/RaphaelM20/wheres-waldo), a Where's Waldo inspired photo tagging game. [Live Demo](https://findit-wheres-waldo.netlify.app/)

## Tech Stack

- Node.js, Express 5, express-validator
- PostgreSQL, Prisma ORM

## Running Locally

```bash
git clone https://github.com/RaphaelM20/wheres-waldo-api
cd wheres-waldo-api
npm install
```

Create `.env`:

```
DATABASE_URL="your-postgresql-connection-string"
```

```bash
npx prisma migrate dev
npx prisma generate
node db/populatedb.js        # images, then each image's characters:
node db/populatedbImage1.js
node db/populatedbImage2.js
node db/populatedbImage3.js
npm run dev
```

API runs on `http://localhost:3000`.

## API Endpoints

| Method | Endpoint                | Description                                                           |
| ------ | ----------------------- | --------------------------------------------------------------------- |
| GET    | `/images`               | List all scenes                                                       |
| POST   | `/game/:imageId/start`  | Start a session; returns the scene and 3 characters (no positions)    |
| POST   | `/game/:gameId/guess`   | Submit `{ x, y, characterId }`; returns `{ correct, finished, time }` |
| POST   | `/game/:gameId/name`    | Save a name for a finished, unnamed session                           |
| GET    | `/leaderboard?imageId=` | Top 5 times for a scene (`&all=true` for every time)                  |

## Anti-cheat design

The server is the single source of truth for a game:

- **Positions never leave the server.** Clients receive character ids, names
  and avatars only; hit testing happens server-side.
- **Progress is tracked per session.** `/start` picks the characters and stores
  them against the game. A guess only counts for a character in that game,
  and the game finishes when the server has recorded every one as found.
- **The server owns the clock.** Time is computed from the server's own start
  and finish timestamps; there is no client-callable "end" endpoint.
- **Names are write-once.** Only finished games can be named, once, and names
  are validated (1–20 letters, numbers, spaces, `-` or `_`).
- **Guesses are throttled** to one per 300 ms per game, enforced with an atomic
  conditional update, so scripted grid searches for positions are too slow to
  post a competitive time.
