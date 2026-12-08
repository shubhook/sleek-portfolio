"use client";

import { clsx as cn } from "clsx";
import { Check, ListFilter, Rss, X } from "lucide-react";
import { useSearchParams } from "next/navigation";

import { PostRow } from "@/components/post-row";
import { RowList } from "@/components/row-list";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { PostMeta } from "@/lib/posts";

type Props = {
  posts: PostMeta[];
  tags: { name: string; count: number }[];
};

function setTag(tag: string | null) {
  const url = new URL(window.location.href);
  if (tag) url.searchParams.set("tag", tag);
  else url.searchParams.delete("tag");
  window.history.replaceState(null, "", url);
}

export function BlogIndex(props: Props) {
  const param = useSearchParams().get("tag");
  const active = props.tags.some((tag) => tag.name === param) ? param : null;
  return <BlogList {...props} active={active} />;
}

export function BlogList({ posts, tags, active }: Props & { active: string | null }) {
  const shown = active ? posts.filter((post) => post.tags.includes(active)) : posts;

  return (
    <>
      <div className="toolbar">
        <div className="filter">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={cn("btn soft", active && "accent")}
                aria-label={active ? `Filtered by ${active}. Change filter` : "Filter by tag"}
                title={active ? `#${active}` : undefined}
              >
                <ListFilter size={16} />
                <span className="filter-label">{active ? `#${active}` : "Filter"}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="filter-menu">
              <DropdownMenuItem onSelect={() => setTag(null)}>
                <span>All posts</span>
                <span className="n">{posts.length}</span>
                <span className="check">{active ? null : <Check size={16} />}</span>
              </DropdownMenuItem>
              {tags.map((tag) => (
                <DropdownMenuItem key={tag.name} onSelect={() => setTag(tag.name)}>
                  <span>#{tag.name}</span>
                  <span className="n">{tag.count}</span>
                  <span className="check">
                    {active === tag.name ? <Check size={16} /> : null}
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {active ? (
            <button
              type="button"
              className="filter-clear"
              onClick={() => setTag(null)}
              aria-label="Clear filter"
            >
              <X size={16} />
            </button>
          ) : null}
        </div>
        <a className="btn soft" href="/feed.xml">
          <Rss size={16} /> RSS
        </a>
      </div>
      {shown.length > 0 ? (
        <RowList>
          {shown.map((post) => (
            <PostRow post={post} meta key={post.slug} />
          ))}
        </RowList>
      ) : (
        <p className="empty-note">No posts yet.</p>
      )}
    </>
  );
}
