import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Link } from "next-view-transitions";

// Section heading in the style "work / 03", with an optional "All ..." link on the right.
export function SectionLabel({
  title,
  count,
  href,
  linkLabel,
}: {
  title: string;
  count?: number | string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="section-label">
      <h2>
        {title}
        {count != null ? (
          <span className="count">
            {typeof count === "number" ? String(count).padStart(2, "0") : count}
          </span>
        ) : null}
      </h2>
      {href && linkLabel ? (
        <Link className="section-more" href={href}>
          {linkLabel} <ArrowRight size={12} />
        </Link>
      ) : null}
    </div>
  );
}
