# EduPath AI MVP

Desktop-first learning MVP built with Next.js App Router (JavaScript only). Data is loaded from local JSON and progress is stored in localStorage.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Backend (Auth + Progress Sync)

```bash
cd server
npm install
npm run dev
```

### Backend env
Create `server/.env`:

```
SERVER_PORT=4000
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DB
JWT_SECRET=some_long_secret
CLIENT_URL=http://localhost:3000
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_CALLBACK_URL=http://localhost:4000/auth/google/callback
```

Then initialize Prisma:

```bash
cd server
npx prisma generate
npx prisma migrate dev
```

### Frontend env (optional)
Create `.env.local` in project root:

```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Data

- Curriculum source: `public/data/it-foundation-100.json`
- Local state keys:
  - `completedLessons`
  - `quizResult`
  - `unlockedModuleId`
  - `lastActiveDate`
  - `streakCount`

## Pages

- `/` Home (modules + lessons)
- `/lesson/[id]` Lesson detail
- `/quiz/[moduleId]` Module quiz
- `/dashboard` Progress overview
