# Find It API

REST API for [Find It](https://github.com/RaphaelM20/wheres-waldo), a Where's Waldo inspired photo tagging game. [Live Demo](https://findit-wheres-waldo.netlify.app/)

## Tech Stack

- Node.js, Express
- PostgreSQL, Prisma ORM
- bcryptjs

## Running Locally

```bash
git clone https://github.com/RaphaelM20/wheres-waldo-api
cd wheres-waldo-api
npm install
```

Create `.env`:

```
DATABASE_URL="your-postgresql-connection-string"
JWT_SECRET="any-random-string"
```

```bash
npx prisma migrate dev
npx prisma generate
npm run dev
```

API runs on `http://localhost:3000`.

## API Endpoints

| Method | Endpoint          | Description           |
| ------ | ----------------- | --------------------- |
| GET    | /levels           | Get all levels        |
| GET    | /levels/:id       | Get level             |
| POST   | /levels/:id/check | Check character click |
| GET    | /leaderboard      | Get leaderboard       |
| POST   | /leaderboard      | Submit score          |
