export type Post = {
  id: string;
  title: string;
  content: string;
};

let posts: Post[] = [
  { id: "1", title: "Hello Next.js", content: "This is my first post!" },
  { id: "2", title: "Learning Next.js", content: "Next.js is super fun 🚀" },
];

export function getPosts() {
  return posts;
}

export function getPostById(id: string) {
  return posts.find((p) => p.id === id);
}

export function addPost(title: string, content: string) {
  const newPost: Post = { id: String(posts.length + 1), title, content };
  posts.push(newPost);
  return newPost;
}
