# Portfolio Website

This project is a personal portfolio and interactive resume built with Next.js. It presents Pascalis Bangkit Finaldi's profile, experience, technical stack, and selected work in a single-page interface, while also including small playground pages used to explore UI motion and browser APIs.

## Purpose

The main goal of this project is to serve as both:

- a professional portfolio site for showcasing background, experience, and projects
- a small experimentation space for frontend interaction demos such as text-to-speech and Framer Motion animation studies

## Features

- Animated landing page with a portfolio/resume detail view
- Personal profile, experience history, and tech stack sections
- Project links for external work and internal demo pages
- Theme toggle powered by Zustand state
- Text-to-speech playground using the browser speech synthesis API
- Framer Motion playground for simple animation experiments

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- DaisyUI
- Framer Motion
- Zustand
- MongoDB

## Development

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in the browser.

## MongoDB Setup

This project can load the portfolio content from MongoDB instead of keeping personal information and experience data hardcoded in the page.

1. Copy `.env.example` to `.env.local`
2. Set `MONGODB_URI` to your MongoDB connection string
3. Optionally change `MONGODB_DB_NAME` if you do not want to use the default `portfolio` database
4. Run `npm run seed:portfolio` to create the `portfolio_content` collection and insert the initial document

The app reads portfolio content through `/api/portfolio`. If the collection does not exist yet, the server code will create it and upsert the default document once MongoDB is configured.

## Available Scripts

- `npm run dev` starts the development server
- `npm run build` creates a production build
- `npm run start` runs the production server
- `npm run lint` runs ESLint
- `npm run seed:portfolio` creates or updates the MongoDB portfolio document
