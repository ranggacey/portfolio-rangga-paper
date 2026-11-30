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
