import { getPostById } from "@/lib/posts";
import Link from "next/link";

type PostPageProps = {
  params: { id: string };
};

export default function PostPage({ params }: PostPageProps) {
  const post = getPostById(params.id);

  if (!post) {
    return <h1 className="p-8 text-red-500">Post not found 😢</h1>;
  }

  return (
    <main className="p-8">
      <Link href="/" className="text-blue-600 hover:underline">
        ← Back to Home
      </Link>
      <h1 className="text-3xl font-bold mt-4 mb-4">{post.title}</h1>
      <p className="text-gray-700">{post.content}</p>
    </main>
  );
}
