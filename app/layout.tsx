import type { Metadata } from "next";
import { Newsreader, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const siteUrl = "https://halelaw.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Alexandra Hale, Attorney at Law, P.C. — Civil Litigation & Real Estate, New York",
    template: "%s — Alexandra Hale, Attorney at Law, P.C.",
  },
  description:
    "Alexandra Hale, Attorney at Law, P.C. — a New York boutique practice in commercial litigation, business disputes, real estate, title, and entertainment law. In private practice since 1998.",
  keywords: [
    "New York boutique attorney",
    "New York commercial litigation lawyer",
    "real estate title attorney NYC",
    "business dispute lawyer New York",
    "entertainment law attorney",
  ],
  authors: [{ name: "Alexandra Hale" }],
  openGraph: {
    title: "Alexandra Hale, Attorney at Law, P.C.",
    description:
      "A New York boutique practice in commercial litigation, business disputes, real estate, title, and entertainment law. In private practice since 1998.",
    url: siteUrl,
    siteName: "Alexandra Hale, Attorney at Law, P.C.",
    locale: "en_US",
    type: "website",
  },
  robots: { index: false, follow: false, nocache: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${hanken.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-ink">
        {children}
      </body>
    </html>
  );
}
