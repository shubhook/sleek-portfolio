import type { Metadata } from "next";
import localFont from "next/font/local";
import { ViewTransitions } from "next-view-transitions";

import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";
import "./globals.css";

const hanken = localFont({
  src: "../fonts/HankenGrotesk.woff2",
  variable: "--font-hanken",
  display: "swap",
  weight: "400 700",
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

const themeScript = `try{if(localStorage.theme==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hanken.variable} h-full antialiased`} suppressHydrationWarning>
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
