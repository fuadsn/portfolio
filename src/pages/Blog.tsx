import { Link } from "react-router-dom";
import SitePage, { BlogAlbumCredit } from "@/components/SitePage";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export default function Blog() {
  const posts = getAllPosts();

  return (
    <SitePage section="blog" title="Blog · Fuad Sanin">
      <main className="inner blog-main" id="main">
        <h1 className="outline-title">Blog</h1>
        {posts.length === 0 && <p className="empty-blog">No posts yet.</p>}
        {posts.map((post) => (
          <article className="entry" key={post.slug}>
            <time className="meta" dateTime={post.date}>{formatPostDate(post.date)}</time>
            <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
            {post.excerpt && <p>{post.excerpt}</p>}
          </article>
        ))}
      </main>
      <BlogAlbumCredit />
    </SitePage>
  );
}
