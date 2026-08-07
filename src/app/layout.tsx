import type { Metadata } from "next";

import "./globals.css";

import Footer from "@/components/footer";
import Header from "@/components/header";
import PageViews from "@/components/page-views";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    // Pages set only their own name; the suffix is applied here so it can never
    // drift between 24 route files.
    default: siteName,
    template: `%s — ${siteName}`,
  },
  description: siteDescription,
  icons: {
    icon: "/favicon.svg",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName,
    title: siteName,
    description: siteDescription,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="px-5 sm:px-8 lg:px-10">
          <Header />

          <main>{children}</main>

          <Footer />
        </div>

        <PageViews />
      </body>
    </html>
  );
}
