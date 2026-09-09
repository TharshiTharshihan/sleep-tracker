
# SleepTracker

SleepTracker is a personal sleep journal built with Next.js. It lets authenticated users record how long they slept, describe how they felt, and keep their sleep data associated with their account.

## Features

- Clerk authentication with sign-in, sign-up, and user profile controls
- Sleep quality options including Refreshed, Tired, Neutral, Exhausted, and Energetic
- Sleep duration tracking from 0 to 12 hours in 0.5-hour increments
- Date-based records, with an existing record updated when the same date is submitted
- PostgreSQL persistence through Prisma ORM
- Responsive pages for the home, about, and contact sections

## Tech Stack

- [Next.js](https://nextjs.org/) 15 with the App Router and TypeScript
- [React](https://react.dev/) 19
- [Clerk](https://clerk.com/) for authentication
- [Prisma](https://www.prisma.io/) with PostgreSQL
- [Tailwind CSS](https://tailwindcss.com/) for styling

## Prerequisites

- Node.js 20 or later
- npm
- A PostgreSQL database
- A Clerk application

## Getting Started

1. Install dependencies:

	```bash
	npm install
	```

2. Create a `.env.local` file in the project root:

	```env
	DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
	NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_publishable_key"
	CLERK_SECRET_KEY="your_secret_key"
	```

	Copy the Clerk values from the API keys page of your Clerk dashboard. Keep `CLERK_SECRET_KEY` private and do not commit `.env.local`.

3. Generate the Prisma client and apply the database migrations:

	```bash
	npx prisma generate
	npx prisma migrate dev
	```

4. Start the development server:

	```bash
	npm run dev
	```

5. Open [http://localhost:3000](http://localhost:3000) in your browser and sign in.

## Using the App

After signing in, use the **Track Your Sleep** form on the home page to:

1. Choose a sleep quality.
2. Select the date being recorded.
3. Set the number of hours slept.
4. Submit the record.

The server action validates the form, associates the record with the authenticated Clerk user, and refreshes the home page after saving. Submitting the same date again updates that date's record for the user.

## Available Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page for guests and sleep tracking dashboard for signed-in users |
| `/about` | Information about SleepTracker |
| `/contact` | Contact page |
| `/sign-in` | Clerk sign-in flow |
| `/sign-up` | Clerk sign-up flow |

## Project Structure

```text
app/
  actions/addSleepRecord.ts  # Server action for creating or updating records
  about/                      # About page
  contact/                    # Contact page
  sign-in/                    # Clerk sign-in route
  sign-up/                    # Clerk sign-up route
  page.tsx                    # Main dashboard and guest view
components/                   # Shared UI components
lib/db.ts                     # Prisma client singleton
prisma/schema.prisma          # User and sleep record models
```

## Useful Commands

```bash
npm run dev       # Start the development server
npm run build     # Build the production application
npm run start     # Start the production server
npm run lint      # Run the configured lint command
npx prisma studio # Inspect database records locally
```

## Data Model

Each `Record` stores a sleep-quality description, sleep duration, date, and the Clerk user ID that owns it. User records are deleted automatically when the related user is deleted. The `User` model stores the Clerk ID, email, optional name and profile image, and timestamps.

## Deployment

The app can be deployed to platforms that support Next.js, such as Vercel. Configure the production `DATABASE_URL` and Clerk keys in the hosting provider's environment variables, then run the production build. Apply committed Prisma migrations to the production database before starting the application.

## Learn More

- [Next.js documentation](https://nextjs.org/docs)
- [Clerk Next.js documentation](https://clerk.com/docs/quickstarts/nextjs)
- [Prisma documentation](https://www.prisma.io/docs)

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
