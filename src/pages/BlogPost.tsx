import { useEffect } from "react";
import { inject, pageview } from "@vercel/analytics";
import { Link, Navigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SitePage, { BlogAlbumCredit } from "@/components/SitePage";
import { formatPostDate, getPostBySlug } from "@/lib/blog";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug && getPostBySlug(slug);

  const publishedSlug = post && post.slug;

  useEffect(() => {
    if (!import.meta.env.PROD || !publishedSlug) return;
    const path = "/blog/" + encodeURIComponent(publishedSlug) + "/";
    inject({ disableAutoTrack: true });
    pageview({ path, route: path });
  }, [publishedSlug]);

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
        <p className="back"><Link to="/blog">Back to blog</Link></p>
      </main>
      <BlogAlbumCredit />
    </SitePage>
  );
}
