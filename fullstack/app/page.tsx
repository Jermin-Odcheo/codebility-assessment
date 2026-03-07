import Link from "next/link";
import { posts } from "@/data/posts";

const categoryColors: Record<string, string> = {
  Framework: "bg-blue-100 text-blue-700",
  Styling: "bg-pink-100 text-pink-700",
  Backend: "bg-green-100 text-green-700",
  "Data Fetching": "bg-purple-100 text-purple-700",
};

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Hero */}
      <section className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
          Welcome to the Blog
        </h1>
        <p className="text-lg text-gray-500">
          Practical guides and insights on modern web development with Next.js.
        </p>
      </section>

      {/* Post Grid */}
      <div className="grid gap-6 sm:grid-cols-2">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col"
          >
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                    categoryColors[post.category] ??
                    "bg-gray-100 text-gray-600"
                  }`}
                >
                  {post.category}
                </span>
                <time className="text-xs text-gray-400">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </time>
              </div>
              <h2 className="text-lg font-bold text-gray-800 mb-2 leading-snug">
                {post.title}
              </h2>
              <p className="text-sm text-gray-500 flex-1 mb-4">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs text-gray-400">
                  By {post.author}
                </span>
                <Link
                  href={`/posts/${post.id}`}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Read more →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

