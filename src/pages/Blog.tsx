import { Link } from "react-router-dom";
import { getAllPosts } from "@/lib/blog";

const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const Blog = () => {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-background text-foreground max-w-2xl mx-auto px-6 py-16 opacity-80">
      <Link to="/" className="text-md underline">
        &larr; Back
      </Link>

      <h1 className="text-4xl mt-8">Blog</h1>

      <div className="mt-8 space-y-8">
        {posts.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className="block group"
          >
            <p className="text-sm opacity-50">{formatDate(post.date)}</p>
            <h2 className="text-xl mt-1 group-hover:underline">{post.title}</h2>
            {post.excerpt && (
              <p className="text-md opacity-60 mt-1">{post.excerpt}</p>
            )}
          </Link>
        ))}
      </div>
    </main>
  );
};

export default Blog;
