import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";

import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";
import "./globals.css";
import "./helm-egg.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// Handwriting for the doodle next to the home page avatar.
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-doodle",
  display: "swap",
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

// Runs before the first paint. Uses the theme saved by the toggle; with nothing saved, follows the OS.
const themeScript = `try{var t=localStorage.theme;if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${caveat.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
