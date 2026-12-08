import type { Metadata, Viewport } from "next";
import { Caveat, Geist, Geist_Mono } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";

import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { RSS_ALTERNATE } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";
import "./helm-egg.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// Handwriting for the doodle next to the home page avatar. Not preloaded: it is 74 KB and only
// the home page uses it, and browsers fetch a font only once some text on the page needs it.
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-doodle",
  display: "swap",
  preload: false,
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} · ${SITE.jobTitle}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: [...SITE.keywords],
  category: "technology",
  // No canonical here: pages inherit it, and each page sets its own through pageMetadata().
  alternates: { types: RSS_ALTERNATE },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE.name,
    title: `${SITE.name} · ${SITE.jobTitle}`,
    description: SITE.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    site: SITE.twitterHandle,
    creator: SITE.twitterHandle,
    title: `${SITE.name} · ${SITE.jobTitle}`,
    description: SITE.description,
  },
};

// Browser chrome follows the page background in each theme.
// viewport-fit=cover lets the page paint behind the notch and home indicator; the layout pads its
// content back out with env(safe-area-inset-*). Zoom stays allowed.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${caveat.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-full font-sans">
        <ViewTransitions>
          <Providers>
            <div className="wrap">
              <SiteHeader posts={getPosts()} />
              {children}
              <SiteFooter />
            </div>
          </Providers>
        </ViewTransitions>
      </body>
    </html>
  );
}
