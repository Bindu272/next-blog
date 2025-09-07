import { NextResponse } from "next/server";
import { addPost, getPosts } from "@/lib/posts";

// GET → return all posts
export async function GET() {
  const posts = getPosts();
  return NextResponse.json(posts);
}

// POST → add a new post
export async function POST(req: Request) {
  const { title, content } = await req.json();

  if (!title || !content) {
    return NextResponse.json({ error: "Title and content required" }, { status: 400 });
  }

  const newPost = addPost(title, content);
  return NextResponse.json(newPost, { status: 201 });
}
