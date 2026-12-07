import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";

import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
  title: {
    default: "Shubham Khakha",
    template: "%s · Shubham Khakha",
  },
  description: "I write software.",
  metadataBase: new URL(SITE.url),
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.name,
    description: "I write software.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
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
