import type { Metadata, Viewport } from "next";
import { ebGaramond, jetBrainsMono } from "../lib/fonts";
import {
  siteMetadata,
  personJsonLd,
  profilePageJsonLd,
  websiteJsonLd,
} from "../lib/seo";
import "./globals.css";

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  themeColor: "#f7f5ef",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${ebGaramond.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f7f5ef'/><text x='50' y='67' font-size='52' font-family='Georgia,serif' font-weight='500' fill='%231d1a16' text-anchor='middle'>RF</text></svg>"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              personJsonLd,
              profilePageJsonLd,
              websiteJsonLd,
            ]),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
