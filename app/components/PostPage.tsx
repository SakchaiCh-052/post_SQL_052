"use client";
import { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  content: string;
  published: boolean | number;
  authorId: number;
};

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  async function loadPosts() {
    const res = await fetch("/api/posts");
    const data = await res.json();
    setPosts(data);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    const payload = {
      title,
      content,
      authorId: 1,
    };

    if (editId) {
      await fetch("/api/posts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editId, ...payload }),
      });
    } else {
      await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    setTitle("");
    setContent("");
    setEditId(null);
    loadPosts();
  }

  async function remove(id: number) {
    if (!confirm("Delete post?")) return;

    await fetch("/api/posts", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    loadPosts();
  }

  function startEdit(post: Post) {
    setEditId(post.id);
    setTitle(post.title);
    setContent(post.content);
  }

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div className="w-full min-h-screen bg-white text-gray-700 p-10">

      <h1 className="text-3xl font-bold mb-10">
        Post Manager
      </h1>

      {/* form */}
      <form
        onSubmit={submit}
        className="border border-gray-300 p-6 mb-10"
      >
        <div className="mb-4">
          <label className="block mb-1">Title</label>
          <input
            className="w-full border border-gray-300 p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Content</label>
          <textarea
            className="w-full border border-gray-300 p-2"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="border border-gray-500 px-5 py-2"
        >
          {editId ? "Update Post" : "Add Post"}
        </button>
      </form>

      {/* posts */}
      <div className="space-y-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="border border-gray-300 p-6"
          >
            <h2 className="text-xl font-semibold mb-2">
              {post.title}
            </h2>

            <p className="mb-4">
              {post.content}
            </p>

            <div className="flex gap-6 text-sm">
              <button
                onClick={() => startEdit(post)}
                className="text-gray-600"
              >
                edit
              </button>

              <button
                onClick={() => remove(post.id)}
                className="text-gray-600"
              >
                delete
              </button>
            </div>
          </div>
        ))}

        {posts.length === 0 && (
          <p>No posts</p>
        )}
      </div>

    </div>
  );
}