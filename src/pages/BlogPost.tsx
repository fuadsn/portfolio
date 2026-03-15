import { Link, useParams, Navigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getPostBySlug } from "@/lib/blog";

const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <main className="min-h-screen bg-background text-foreground max-w-2xl mx-auto px-6 py-16 opacity-80">
      <Link to="/blog" className="text-md underline">
        &larr; Back
      </Link>

      <article className="mt-8">
        <p className="text-sm opacity-50">{formatDate(post.date)}</p>
        <h1 className="text-4xl mt-2">{post.title}</h1>

        <div className="prose mt-8">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </article>
    </main>
  );
};

export default BlogPost;
