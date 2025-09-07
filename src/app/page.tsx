import Link from "next/link";
import { getPosts } from "@/lib/posts";

export default function Home() {
  const posts = getPosts();

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-6">NextBlog 📝</h1>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id} className="border p-4 rounded-lg shadow-sm">
            <Link href={`/posts/${post.id}`} className="text-xl font-semibold hover:underline">
              {post.title}
            </Link>
            <p className="text-gray-600">{post.content.slice(0, 60)}...</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
