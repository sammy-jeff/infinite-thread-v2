# Infinite Thread

A full-stack social networking and microblogging web application built with **Next.js (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **Zustand**, and **Supabase**.

Users can publish text and media posts, follow other accounts, switch between global and subscribed feeds, engage through comments, nested thread replies, and likes, exchange real-time direct messages, and receive live notifications.

---

## Features

- **Authentication & Route Protection**: Multi-step sign-up and sign-in modals built with Next.js parallel routes, unique username validation, email verification, OAuth callback handling (`/auth/callback`), and cookie-based session protection via `@supabase/ssr` and Next.js middleware (`middleware.ts`).
- **Dual Infinite-Scroll Feeds**: Browse the global **For You** feed (`/home`) or filter to followed accounts on the **Subscribed** feed (`/subscribed?subscribed=true`), with Intersection Observer pagination (`react-intersection-observer`) and loading skeletons.
- **Posts & Media Uploads**: Create posts (`/post`) with up to 4 image or video attachments stored in Supabase Storage and previewed in an Embla carousel (`embla-carousel-react`).
- **Threaded Discussions & Reactions**: View expanded posts (`/[profile]/status`), post comments with real-time Supabase updates, reply in nested comment threads (managed via Zustand), and toggle optimistic likes on posts, comments, and replies.
- **Real-Time Direct Messaging**: Search users, start 1-on-1 conversations (`/messages`, `/messages/[message]`), send text and image/video messages, and receive incoming messages live via Supabase Realtime.
- **Profiles & Social Graph**: View user profiles (`/[profile]/[username]`), edit profile details (username, bio, website, avatar, and header banner), follow/unfollow users, browse paginated Followers/Following lists, and discover accounts via the "Who to follow" sidebar.
- **Real-Time Notifications**: Receive live unread notification badges and activity updates (`/notifications`) for reactions, comments, replies, direct messages, and new followers, with mark-as-read support.

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Framework** | Next.js 16 (App Router), React 19, TypeScript 5 |
| **Styling & UI** | Tailwind CSS 3, `tailwindcss-animate`, Radix UI / shadcn/ui, `lucide-react`, Embla Carousel, `Poppins` (`next/font`) |
| **Backend & Database** | Supabase (`@supabase/ssr`) — Auth, PostgreSQL, Realtime (`postgres_changes`), Storage |
| **State Management** | Zustand 5 (user session, real-time notifications, threaded replies) & React Context (auth onboarding flows) |
| **Validation & Utilities** | Zod, `uuid`, `clsx`, `tailwind-merge`, `class-variance-authority`, `react-intersection-observer` |
| **Testing & Linting** | Jest 29 (`jsdom`, `next/jest`), React Testing Library, ESLint (`eslint-config-next`) |

---

## Prerequisites

- **Node.js** `>= 20.9.0` (recommended: Node.js 22 LTS)
- **npm** (comes with Node.js)
- A **Supabase** project with Auth, PostgreSQL tables, Realtime, and Storage buckets configured

---

## Getting Started

### 1. Clone the repository & install dependencies

```bash
git clone <your-repository-url>
cd infinite-thread-1
npm install
```

### 2. Configure environment variables

Create a `.env.local` (or `.env`) file in the project root with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
NEXT_PUBLIC_URL=http://localhost:3000
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project API URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase project public `anon` key. |
| `NEXT_PUBLIC_URL` | Base URL of the app (used for auth email redirects and internal API fetches). |

### 3. Update image remote patterns (if using your own Supabase project)

In `next.config.mjs`, update `images.remotePatterns[0].hostname` to match your Supabase project hostname (`<your-project-ref>.supabase.co`) so Next.js `<Image />` can optimize uploaded avatars, headers, and media.

### 4. Configure Supabase Database, Storage & Realtime

Ensure your Supabase project provides the tables, storage buckets, and Realtime channels expected by the app:

- **PostgreSQL Tables**:
  - `user_profiles` (`id`, `username`, `email`, `useravatar`, `header`, `bio`, `website`, `created_at`)
  - `posts` (`id`, `user_id`, `content`, `created_at`, `updated_at`) & `media` (`id`, `post_id`, `url`, `media_type`)
  - `comments` (`id`, `post_id`, `user_id`, `content`, `created_at`, `updated_at`) & `comment_media` (`id`, `comment_id`, `url`, `media_type`)
  - `replies` (`id`, `comment_id`, `user_id`, `replying_to_id`, `content`, `created_at`, `updated_at`) & `reply_media` (`id`, `reply_id`, `url`, `media_type`)
  - `reactions` (`id`, `user_id`, `post_id`, `comment_id`, `reply_id`)
  - `followers` (`id`, `follower_id`, `followed_id`)
  - `conversations` (`id`, `user_one_id`, `user_two_id`, `user_ids`, `last_message`, `updated_at`)
  - `messages` (`id`, `conversation_id`, `sender_id`, `recipient_id`, `content`, `created_at`) & `message_media` (`id`, `message_id`, `url`, `media_type`)
  - `notifications` (`id`, `user_id`, `notification_type`, `reference_id`, `main_post_id`, `conversation_id`, `is_read`, `created_at`, `updated_at`)
- **Storage Buckets** (with public read URLs and authenticated upload/delete policies):
  - `avatars` (`public/` and `headers/` folders)
  - `posts` (`media/` folder)
  - `comments` (`media/` folder)
  - `messages` (`media/` folder)
- **Supabase Realtime**: Enable Realtime (`postgres_changes`) on the `comments`, `messages`, and `notifications` tables.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server with Turbopack (`next dev --turbo`). |
| `npm run build` | Builds the application for production (`next build`). |
| `npm run start` | Runs the compiled production server (`next start`). |
| `npm run lint` | Runs ESLint across the codebase (`next lint`). |
| `npm test` | Runs the Jest test suite (`jest`). |
| `npm run test:watch` | Runs Jest in interactive watch mode (`jest --watch`). |

---

## Project Structure

```text
infinite-thread-1/
├── app/
│   ├── (auth_pages)/            # Public auth landing, multi-step /sign-in & /sign-up parallel routes
│   ├── (protected)/             # Authenticated routes behind Supabase middleware
│   │   ├── (home_group)/        # /home ("For you") & /subscribed feeds
│   │   ├── (followings_group)/  # /followers/[profileId]/[username] & /following/[profileId]/[username]
│   │   ├── (message_group)/     # /messages & /messages/[message] real-time chat
│   │   ├── (post)/              # /[profile]/status expanded post & thread view
│   │   ├── [profile]/[username]/# User profile page & edit modal
│   │   ├── notifications/       # Activity notifications page
│   │   └── post/                # Create post modal page
│   ├── api/                     # Next.js Route Handlers (posts, comments, replies, reactions, messages, etc.)
│   ├── auth/callback/           # Supabase OAuth / session exchange callback
│   ├── actions.ts               # Next.js Server Actions (auth, posts, comments, replies, likes, follows, DMs)
│   ├── globals.css              # Global Tailwind & custom styles
│   └── layout.tsx               # Root layout (Poppins font & Toaster)
├── assets/                      # Static logos, icons, and placeholder images
├── components/
│   ├── auth_components/         # Auth form inputs & footer
│   ├── protected_pages/         # Feature components (feed, post, thread, profile, follows, messages, notifications)
│   └── ui/                      # Reusable shadcn/ui & modal/composer components
├── contexts/                    # React Context providers & Zustand stores (user, notifications, replies)
├── customs/                     # Custom Supabase Storage upload hooks
├── hooks/                       # Shared React hooks (e.g., use-toast)
├── lib/                         # Route lists, helper utilities, API helpers, and TypeScript interfaces
├── public/                      # Public static assets
├── utils/supabase/              # Supabase browser, server, and middleware client factories
├── middleware.ts                # Next.js middleware entry point for auth session & route protection
├── next.config.mjs              # Next.js configuration (Supabase image remotePatterns, compiler options)
├── jest.config.ts               # Jest configuration with next/jest and jsdom
└── tailwind.config.ts           # Tailwind CSS theme configuration
```

---

## API Routes

| Endpoint | Method | Description |
| --- | --- | --- |
| `/api/posts` | `GET` | Fetches paginated posts (`For You`, `subscribed=true`, or profile `poster_id`). |
| `/api/fetchPost` | `GET` | Fetches a single post with author profile and media by `p_id`. |
| `/api/comments` | `GET` | Fetches paginated comments for a post (`p_id`). |
| `/api/replies` | `GET` | Fetches paginated threaded replies for a comment (`c_id`). |
| `/api/getReactions/[postId]` | `GET` | Returns reaction count and entries for a post, comment, or reply (`field`). |
| `/api/conversations` | `GET` | Fetches paginated DM conversations for a user (`userId`). |
| `/api/messages` | `GET` | Fetches paginated messages and media for a conversation (`cnv_id`). |
| `/api/notifications` | `GET` | Fetches paginated notifications for the signed-in user. |
| `/api/searchusers` | `GET` | Searches `user_profiles` by username, email, or bio (`query`). |
| `/auth/callback` | `GET` | Exchanges a Supabase auth `code` for a session cookie. |

---

## Deployment

The project is configured for deployment on **Vercel** (or any Node.js host supporting Next.js):

1. Push the repository to GitHub/GitLab/Bitbucket and import it into Vercel.
2. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_URL` (set to your production URL) in your hosting provider's environment settings.
3. Add your production URL and `/auth/callback` to your Supabase project's **Authentication → URL Configuration** allowlist.
