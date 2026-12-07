import { Calendar } from "lucide-react";

import { Link } from "next-view-transitions";
import type { PostMeta } from "@/lib/posts";

// One post in a list. The whole row is the link; inside a RowList, hovering it dims the others.
export function PostRow({
  post,
  meta = false,
  dek = true,
}: {
  post: PostMeta;
  meta?: boolean;
  // The home page lists titles only.
  dek?: boolean;
}) {
  return (
    <Link className="card post-row" href={`/blog/${post.slug}`}>
      <div>
        <h3>
          {post.title}
        </h3>
        {dek ? <p className="dek">{post.description}</p> : null}
        {meta ? (
          <div className="meta">
            <span className="date">
              <Calendar size={12} /> <time dateTime={post.date}>{post.dateLabel}</time>
            </span>
            <span>{post.minutes} min</span>
            {post.tags.map((tag) => (
              <span className="tag" key={tag}>
                #{tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      {meta ? null : <time className="when" dateTime={post.date}>{post.dateLabel}</time>}
    </Link>
  );
}
