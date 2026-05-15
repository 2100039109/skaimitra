This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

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

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details..
Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Docker Setup

This project is configured to run in Docker for consistent environments across local, development, and production stages.

### Prerequisites

Ensure you have the following environment variables defined in your `.env` file or shell environment:

- `LOCAL_DB_URL`: Used by the local configuration.
- `DEV_DB_URL`: Used by the development configuration.
- `PROD_DB_URL`: Used by the production configuration.

### Deployment Commands

#### 1. Local Environment
Runs the app in development mode with hot-reloading and a local PostgreSQL container:

**pgAdmin** is also included for database management:
- **URL**: [http://localhost:5050](http://localhost:5050)
- **Username**: `admin@example.com`
- **Password**: `admin`

```bash
docker-compose up
```

#### 2. Development Environment
Builds and runs the app in production mode using the development database:
```bash
docker-compose -f docker-compose.dev.yml up -d --build
```

#### 3. Production Environment
Builds and runs the app in production mode using the production database:
```bash
docker-compose -f docker-compose.prod.yml up -d --build
```
