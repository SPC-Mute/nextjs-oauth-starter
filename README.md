# Next.js OAuth Starter

A production-ready authentication starter built with Next.js 14 App Router, Auth.js v5 (NextAuth), TypeScript, and Tailwind CSS. Ships with Google and GitHub OAuth out of the box.

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 14+ | Framework (App Router) |
| Auth.js | v5 (beta) | OAuth session management |
| TypeScript | 5+ | Type safety |
| Tailwind CSS | 3+ | Styling |

## Features

- Google and GitHub OAuth sign-in
- Secure HttpOnly cookie sessions (JWT strategy)
- Middleware-based route protection
- Server Components for auth — zero client-side token exposure
- Clean, modern UI with dark theme
- TypeScript throughout

## Routes

| Route | Access | Description |
|-------|--------|-------------|
| `/` | Public | Landing / hero page |
| `/login` | Public | Sign-in page (Google + GitHub) |
| `/dashboard` | Protected | User dashboard with session info |
| `/profile` | Protected | User profile (add your own content) |
| `/api/auth/[...nextauth]` | — | Auth.js API route handler |

## Setup

### 1. Clone and install

```bash
git clone <your-repo>
cd nextjs-oauth-starter
npm install
```

### 2. Generate AUTH_SECRET

```bash
npx auth secret
```

Copy the output into `.env.local` as `AUTH_SECRET`.

### 3. Create GitHub OAuth App

1. Go to [https://github.com/settings/developers](https://github.com/settings/developers)
2. Click **New OAuth App**
3. Set **Homepage URL**: `http://localhost:3000`
4. Set **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
5. Copy **Client ID** and **Client Secret** into `.env.local`

### 4. Create Google OAuth credentials

1. Go to [https://console.cloud.google.com/apis/credentials](https://console.cloud.google.com/apis/credentials)
2. Create a new **OAuth 2.0 Client ID** (Web application)
3. Add **Authorized redirect URI**: `http://localhost:3000/api/auth/callback/google`
4. Copy **Client ID** and **Client Secret** into `.env.local`

### 5. Configure `.env.local`

```env
AUTH_SECRET=<generated above>

GITHUB_CLIENT_ID=<from GitHub>
GITHUB_CLIENT_SECRET=<from GitHub>

GOOGLE_CLIENT_ID=<from Google>
GOOGLE_CLIENT_SECRET=<from Google>
```

### 6. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── auth.ts                          # NextAuth config (providers, callbacks)
├── middleware.ts                    # Route protection middleware
├── types/
│   └── next-auth.d.ts               # Session type augmentation
├── components/
│   └── UserCard.tsx                 # Reusable user info card
└── app/
    ├── page.tsx                     # Landing page (/)
    ├── login/
    │   ├── page.tsx                 # Sign-in page (/login)
    │   └── actions.ts               # Server actions (signIn/signOut)
    ├── dashboard/
    │   └── page.tsx                 # Protected dashboard (/dashboard)
    └── api/auth/[...nextauth]/
        └── route.ts                 # Auth.js route handler
```

## Deploying to Production

For production, update your OAuth app callback URLs from `localhost:3000` to your actual domain, e.g.:

- `https://yourdomain.com/api/auth/callback/github`
- `https://yourdomain.com/api/auth/callback/google`

Also set `AUTH_URL=https://yourdomain.com` in your production environment variables.
