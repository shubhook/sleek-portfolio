import { LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import { siBuymeacoffee, siGithub, siX, type SimpleIcon } from "simple-icons";

import { SITE } from "@/lib/site";

function Brand({ icon }: { icon: SimpleIcon }) {
  return (
    <svg width={15} height={15} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d={icon.path} />
    </svg>
  );
}

// simple-icons dropped LinkedIn at LinkedIn's request, so that logo comes from Phosphor.
const SOCIAL: { label: string; href: string; icon: ReactNode; external: boolean }[] = [
  { label: "X", href: SITE.twitter, icon: <Brand icon={siX} />, external: true },
  { label: "GitHub", href: SITE.github, icon: <Brand icon={siGithub} />, external: true },
  {
    label: "LinkedIn",
    href: SITE.linkedin,
    icon: <LinkedinLogo size={15} weight="fill" aria-hidden />,
    external: true,
  },
  { label: "Email", href: `mailto:${SITE.email}`, icon: <Mail size={15} aria-hidden />, external: false },
  {
    label: "Buy me a coffee",
    href: SITE.buyMeACoffee,
    icon: <Brand icon={siBuymeacoffee} />,
    external: true,
  },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-base">
        <p className="footer-copy">
          © {year} {SITE.name}. All rights reserved.
        </p>
        <ul className="footer-social">
          {SOCIAL.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                aria-label={item.label}
                title={item.label}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {item.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
