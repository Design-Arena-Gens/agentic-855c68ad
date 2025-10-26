# Smart Tutor

Smart Tutor is a full-stack learning companion that blends a modern React-powered UI with a lightweight Express API and Firebase integration. Learners can sign up, visualize their progress, explore curated resources, and chat with an AI mentor that provides rule-based guidance tailored to their focus areas.

## Features
- **Authentication**: Email/password and Google sign-in with Firebase Authentication.
- **Personalized dashboard**: Visual progress tracking with charts, weak-area highlights, and actionable recommendations.
- **Learning resources**: Topic-specific content cards enriched with user-created learning paths pulled from Firestore.
- **AI mentor chat**: Interactive chat interface backed by a rule-based Express endpoint and Firestore chat logging.
- **Express API**: Serverless-ready Express router exposed through Next.js API routes (`/api/chat`, `/api/progress`, `/api/users`, `/api/health`).

## Project Structure

```
app/                       # Next.js App Router entry points
components/                # Reusable UI, providers, and client page shells
components/pages/          # Client components rendered by app routes
lib/                       # Firebase helpers
pages/api/                 # Express-backed API routes
public/                    # Static assets (optional placeholder)
```

## Prerequisites
- Node.js **20.x** (Next.js 14 currently requires Node 18/20 for production builds).
- npm 9+
- A Firebase project with Authentication (Email/Password + Google) and Firestore enabled.

> 💡 If your global Node version differs, you can run builds with a compatible runtime using `npx -y node@20 -- node_modules/next/dist/bin/next build`.

## Environment Variables
Duplicate `.env.example` to `.env.local` and supply your Firebase project settings:

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

The app gracefully handles missing configuration in development by surfacing guidance on the login screen, but production deployments must provide real credentials.

## Local Development

```bash
npm install
npm run dev
```

Then visit `http://localhost:3000`.

## Quality Gates
- `npm run lint` — Next.js + ESLint checks.
- `npx -y node@20 -- node_modules/next/dist/bin/next build` — production build (ensures the project compiles under Node 20).

## Express API Endpoints
The backend logic lives in `lib/server/app.ts` and is mounted through Next.js API routes.

| Route            | Method | Description |
| ---------------- | ------ | ----------- |
| `/api/health`    | GET    | Basic health check |
| `/api/users`     | POST   | Creates/updates a user profile payload |
| `/api/progress`  | GET    | Retrieves in-memory (or Firestore-backed) progress snapshot |
| `/api/progress`  | POST   | Stores progress data |
| `/api/chat`      | POST   | Returns rule-based tutor responses |

## Deployment
1. Build: `npx -y node@20 -- node_modules/next/dist/bin/next build`
2. Deploy to Vercel (production command provided by the automation harness):
   ```bash
   vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-855c68ad
   ```
3. After deployment, verify:
   ```bash
   curl https://agentic-855c68ad.vercel.app
   ```

## Roadmap Ideas
- Swap the rule-based chatbot with an LLM-backed Edge Function.
- Persist richer analytics (streaks, badges) in Firestore.
- Add curriculum authoring tools for mentors.
