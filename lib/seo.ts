import type { Metadata } from "next";

/**
 * SEO terpusat — portfolio Rangga Figo Hidayat (ranggafigo.blog).
 *
 * Dipasang oleh integrator ke app/layout.tsx:
 *   import { siteMetadata, personJsonLd, websiteJsonLd } from "@/lib/seo";
 *   export const metadata = siteMetadata;
 *   // JSON-LD: <script type="application/ld+json"
 *   //   dangerouslySetInnerHTML={{ __html: JSON.stringify([personJsonLd, websiteJsonLd]) }} />
 *
 * Aturan: jangan karang URL, angka, atau metrik di sini. Semua nilai di bawah
 * berasal dari data Rangga yang sudah diketahui (CV / repo / akun GitHub).
 */

export const SITE_URL = "https://ranggafigo.blog";
export const SITE_NAME = "Rangga Figo Hidayat";

/** Deskripsi unik per halaman utama — bukan kalimat generik "developer inovatif". */
const DESCRIPTION =
  "Rangga Figo Hidayat — Web Developer lulusan Teknik Informatika " +
  "Universitas Semarang. Membangun website cepat dan rapi dengan Next.js, React, " +
  "TypeScript, Laravel, dan database MySQL, PostgreSQL, MongoDB. Berbasis di Demak, Jawa Tengah.";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rangga Figo Hidayat — Web Developer",
    template: "%s | Rangga Figo Hidayat",
  },
  description: DESCRIPTION,
  authors: [{ name: "Rangga Figo Hidayat", url: SITE_URL }],
  creator: "Rangga Figo Hidayat",
  keywords: [
    "Rangga Figo Hidayat",
    "Web Developer",
    "Web Developer Demak",
    "Web Developer Semarang",
    "Next.js",
    "React",
    "TypeScript",
    "Laravel",
    "Portfolio Developer Indonesia",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Rangga Figo Hidayat — Web Developer",
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rangga Figo Hidayat — Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rangga Figo Hidayat — Web Developer",
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

/**
 * schema.org Person — identitas yang bisa dikutip AI search (ChatGPT, Perplexity,
 * Google AI Overviews). Tanpa LinkedIn: URL itu tidak diketahui, jangan ditambahkan.
 */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rangga Figo Hidayat",
  jobTitle: "Web Developer",
  description: DESCRIPTION,
  url: SITE_URL,
  email: "ranggadanceyong@gmail.com",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Semarang",
  },
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Laravel",
    "PHP",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Demak",
    addressRegion: "Jawa Tengah",
    addressCountry: "ID",
  },
  sameAs: ["https://github.com/ranggacey", SITE_URL],
};

/**
 * schema.org WebSite — tanpa SearchAction: situs ini tidak punya fitur search,
 * jadi jangan karang action pencarian.
 */
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Rangga Figo Hidayat",
  url: `${SITE_URL}/`,
  inLanguage: "id",
  author: {
    "@type": "Person",
    name: "Rangga Figo Hidayat",
    url: SITE_URL,
  },
};
