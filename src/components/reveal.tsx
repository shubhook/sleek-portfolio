"use client";

import * as React from "react";

// Sets data-shown="true" on its element the first time it scrolls into view, so CSS can
// run an entrance animation once.
export function Reveal({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & {
  [key: `data-${string}`]: unknown;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-shown={shown} {...rest}>
      {children}
    </div>
  );
}
