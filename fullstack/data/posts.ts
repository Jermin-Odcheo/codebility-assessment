export interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
}

export const posts: Post[] = [
  {
    id: 1,
    title: "Getting Started with Next.js",
    excerpt:
      "Learn the basics of Next.js and how to create your first app with the App Router.",
    content: `Next.js is a React framework that enables server-side rendering and generating static websites for React-based web applications.

It provides a powerful set of features including file-based routing, API routes, image optimization, and more — all with zero configuration.

## Why Next.js?

Next.js was created to solve some of the most common challenges in building React applications:

- **Performance**: Server-side rendering (SSR) and static site generation (SSG) help deliver faster pages.
- **SEO**: SSR ensures search engines can crawl your content easily.
- **Developer Experience**: Hot reloading, built-in TypeScript support, and an intuitive file system routing make development a breeze.

## Getting Started

To create a new Next.js app, run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

Then navigate to your project and start the development server:

\`\`\`bash
cd my-app
npm run dev
\`\`\`

Your app will be available at http://localhost:3000.

## App Router

The App Router, introduced in Next.js 13, uses React Server Components by default and offers a more intuitive layout system. Files inside the \`app/\` directory map to routes automatically.

Next.js is the go-to choice for building production-ready React applications with confidence.`,
    date: "2025-04-15",
    author: "Jane Doe",
    category: "Framework",
  },
  {
    id: 2,
    title: "Styling in Next.js",
    excerpt:
      "Explore different ways to style your Next.js application — from CSS Modules to Tailwind CSS.",
    content: `There are multiple ways to style your Next.js application. Choosing the right one depends on your team's preferences and the scale of your project.

## CSS Modules

CSS Modules scope styles locally to the component by default. This prevents naming collisions and makes styles predictable.

\`\`\`css
/* styles/Button.module.css */
.button {
  background-color: #0070f3;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
}
\`\`\`

\`\`\`tsx
import styles from './Button.module.css';
export default function Button() {
  return <button className={styles.button}>Click me</button>;
}
\`\`\`

## Tailwind CSS

Tailwind CSS is a utility-first CSS framework that lets you style directly in your HTML/JSX using predefined classes. It is tree-shaken in production, resulting in tiny CSS bundles.

\`\`\`tsx
export default function Button() {
  return (
    <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
      Click me
    </button>
  );
}
\`\`\`

## Global Styles

You can also use global styles in \`app/globals.css\`. This is ideal for base resets and typography.

No matter which approach you choose, Next.js supports them all out of the box.`,
    date: "2025-04-16",
    author: "John Smith",
    category: "Styling",
  },
  {
    id: 3,
    title: "Understanding API Routes in Next.js",
    excerpt:
      "Build powerful backend endpoints directly inside your Next.js project using Route Handlers.",
    content: `Next.js allows you to build full-stack applications by creating API endpoints inside your project. In the App Router, these are called Route Handlers.

## Creating a Route Handler

Create a file at \`app/api/hello/route.ts\`:

\`\`\`typescript
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Hello, World!' });
}
\`\`\`

Visit \`/api/hello\` and you'll get back:

\`\`\`json
{ "message": "Hello, World!" }
\`\`\`

## Supported Methods

Route Handlers support all HTTP methods: GET, POST, PUT, PATCH, DELETE, HEAD, and OPTIONS.

\`\`\`typescript
export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ received: body });
}
\`\`\`

## Dynamic Routes

You can create dynamic API routes using the same file-based convention:

\`app/api/posts/[id]/route.ts\` handles requests like \`/api/posts/1\`.

\`\`\`typescript
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  return NextResponse.json({ postId: id });
}
\`\`\`

API Routes make Next.js a true fullstack framework, letting you handle data fetching, authentication, and more — all in one repo.`,
    date: "2025-04-17",
    author: "Alice Johnson",
    category: "Backend",
  },
  {
    id: 4,
    title: "Data Fetching Strategies in Next.js",
    excerpt:
      "Master server-side rendering, static generation, and client-side fetching in Next.js.",
    content: `One of Next.js's greatest strengths is its flexible data fetching strategies. You can choose the best approach for each page or even each component.

## Server Components (Default)

In the App Router, all components are React Server Components by default. You can fetch data directly inside them:

\`\`\`tsx
async function getPosts() {
  const res = await fetch('https://api.example.com/posts');
  return res.json();
}

export default async function Page() {
  const posts = await getPosts();
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}
\`\`\`

## Static Site Generation (SSG)

To generate static pages at build time, simply fetch data in a Server Component without any dynamic behaviour. Next.js will cache and pre-render the result.

## Incremental Static Regeneration (ISR)

ISR lets you update static pages after deployment without a full rebuild:

\`\`\`tsx
const res = await fetch('https://api.example.com/posts', {
  next: { revalidate: 60 }, // Re-generate at most every 60 seconds
});
\`\`\`

## Client-Side Fetching

For data that should be fetched in the browser (e.g., user-specific data), use the \`'use client'\` directive and a library like SWR or React Query:

\`\`\`tsx
'use client';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function Profile() {
  const { data } = useSWR('/api/user', fetcher);
  return <div>{data?.name}</div>;
}
\`\`\`

Choosing the right strategy ensures your app is fast, scalable, and SEO-friendly.`,
    date: "2025-04-18",
    author: "Bob Williams",
    category: "Data Fetching",
  },
];

