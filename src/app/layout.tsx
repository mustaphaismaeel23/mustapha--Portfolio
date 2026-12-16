import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `${site.brand} | ${site.title}`,
  description: site.description,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://dev-musteey-portfolio.vercel.app"),
  openGraph: {
    title: `${site.brand} | ${site.title}`,
    description: site.description,
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}