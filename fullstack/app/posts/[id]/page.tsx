import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/data/posts";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return posts.map((post) => ({ id: String(post.id) }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const post = posts.find((p) => p.id === Number(id));
  if (!post) return { title: "Post Not Found" };
  return { title: post.title, description: post.excerpt };
}

const categoryColors: Record<string, string> = {
  Framework: "bg-blue-100 text-blue-700",
  Styling: "bg-pink-100 text-pink-700",
  Backend: "bg-green-100 text-green-700",
  "Data Fetching": "bg-purple-100 text-purple-700",
};

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const post = posts.find((p) => p.id === Number(id));

  if (!post) notFound();

  // Convert simple markdown-like headings and code blocks for display
  const paragraphs = post.content.split("\n\n");

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 transition-colors mb-8"
      >
        ← Back to all posts
      </Link>

      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span
            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
              categoryColors[post.category] ?? "bg-gray-100 text-gray-600"
            }`}
          >
            {post.category}
          </span>
          <time className="text-xs text-gray-400">
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight mb-3">
          {post.title}
        </h1>
        <p className="text-gray-500 text-base">{post.excerpt}</p>
        <div className="mt-4 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
            {post.author.charAt(0)}
          </div>
          <span className="text-sm text-gray-600 font-medium">
            {post.author}
          </span>
        </div>
      </header>

      <hr className="border-gray-200 mb-8" />

      {/* Content */}
      <article className="prose prose-gray max-w-none">
        {paragraphs.map((paragraph, index) => {
          if (paragraph.startsWith("## ")) {
            return (
              <h2
                key={index}
                className="text-xl font-bold text-gray-800 mt-8 mb-3"
              >
                {paragraph.slice(3)}
              </h2>
            );
          }
          if (paragraph.startsWith("```")) {
            const lines = paragraph.split("\n");
            const code = lines.slice(1, lines.lastIndexOf("```")).join("\n");
            return (
              <pre
                key={index}
                className="bg-gray-900 text-gray-100 rounded-xl p-4 overflow-x-auto text-sm my-4"
              >
                <code>{code}</code>
              </pre>
            );
          }
          return (
            <p key={index} className="text-gray-700 leading-relaxed mb-4">
              {paragraph}
            </p>
          );
        })}
      </article>

      {/* Navigation */}
      <div className="mt-12 pt-8 border-t border-gray-200 flex justify-between gap-4">
        {post.id > 1 && (
          <Link
            href={`/posts/${post.id - 1}`}
            className="flex-1 p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-colors"
          >
            <span className="text-xs text-gray-400 block mb-1">
              ← Previous Post
            </span>
            <span className="text-sm font-medium text-gray-700">
              {posts.find((p) => p.id === post.id - 1)?.title}
            </span>
          </Link>
        )}
        {post.id < posts.length && (
          <Link
            href={`/posts/${post.id + 1}`}
            className="flex-1 p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-colors text-right"
          >
            <span className="text-xs text-gray-400 block mb-1">
              Next Post →
            </span>
            <span className="text-sm font-medium text-gray-700">
              {posts.find((p) => p.id === post.id + 1)?.title}
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}

