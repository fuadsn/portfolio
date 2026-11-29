import { Link, Navigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SitePage, { BlogAlbumCredit } from "@/components/SitePage";
import { formatPostDate, getPostBySlug } from "@/lib/blog";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug && getPostBySlug(slug);

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <SitePage section="blog" title={`${post.title} · Fuad Sanin`} post>
      <main className="inner essay" id="main">
        <article>
          <header>
            <p className="meta">
              <Link to="/blog">Blog</Link> · <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            </p>
            <h1>{post.title}</h1>
          </header>
          <div className="article-prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
          </div>
        </article>
        <div className="back essay-links">
          <Link to="/blog">Back to blog</Link>
          <a href={`/blog-covers/${post.slug}/story.jpg`} download={`${post.slug}-story.jpg`}>Save Story cover</a>
        </div>
      </main>
      <BlogAlbumCredit />
    </SitePage>
  );
}
