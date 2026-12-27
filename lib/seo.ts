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
  "Rangga Figo Hidayat — Web Developer, fresh graduate Teknik Informatika " +
  "Universitas Semarang (USM). Fokus membangun aplikasi web yang cepat, responsif, " +
  "simpel, dan rapi dengan Next.js, React, TypeScript, Laravel, MySQL, PostgreSQL, dan MongoDB.";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rangga Figo Hidayat — Web Developer",
    template: "%s | Rangga Figo Hidayat",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Rangga Figo Hidayat", url: SITE_URL }],
  creator: "Rangga Figo Hidayat",
  publisher: "Rangga Figo Hidayat",
  category: "technology",
  keywords: [
    "Rangga Figo Hidayat",
    "Web Developer",
    "Web Developer Demak",
    "Web Developer Semarang",
    "Frontend Developer",
    "Fullstack Web Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Laravel",
    "Portfolio Developer Indonesia",
  ],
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
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "profile",
    locale: "id_ID",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Rangga Figo Hidayat — Web Developer",
    description: DESCRIPTION,
    firstName: "Rangga Figo",
    lastName: "Hidayat",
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
 * schema.org Person — identitas terverifikasi yang dapat dibaca Google & AI search.
 */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Rangga Figo Hidayat",
  jobTitle: "Web Developer",
  description: DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/rangga-foto.webp`,
  email: "mailto:ranggadanceyong@gmail.com",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Semarang",
  },
  worksFor: {
    "@type": "Organization",
    name: "PT Semarang Autocomp Manufacturing Indonesia",
  },
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Laravel",
    "PHP",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "REST API",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Demak",
    addressRegion: "Jawa Tengah",
    addressCountry: "ID",
  },
  sameAs: [
    "https://github.com/ranggacey",
    "https://www.linkedin.com/in/rangga-figo-hidayat-861b74332",
    SITE_URL,
  ],
};

/**
 * schema.org ProfilePage — struktur halaman profil yang direkomendasikan Google Search.
 */
export const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profilepage`,
  url: `${SITE_URL}/`,
  name: "Rangga Figo Hidayat — Web Developer",
  inLanguage: "id",
  mainEntity: {
    "@id": `${SITE_URL}/#person`,
  },
  hasPart: [
    {
      "@type": "WebApplication",
      name: "Stok Gudang",
      url: "https://stokgudang.ranggafigo.blog",
      applicationCategory: "BusinessApplication",
      description:
        "Aplikasi manajemen stok gudang berbasis web untuk mencatat barang masuk-keluar dan memantau ketersediaan stok secara real-time.",
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "SoftwareSourceCode",
      name: "Manhwa Style LoRA",
      url: "https://huggingface.co/ranggacey/manhwa-style-lora-sd35",
      description:
        "Model LoRA kustom untuk Stable Diffusion 3.5 Large guna menghasilkan ilustrasi bergaya webtoon dengan warna flat, garis luar hitam tegas, dan bayangan cel-shading.",
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "WebApplication",
      name: "Presensi Magang",
      url: "https://presensi.ranggafigo.blog",
      applicationCategory: "BusinessApplication",
      description:
        "Sistem presensi magang berbasis pengenalan wajah (face-api.js) untuk mendigitalisasi absensi manual.",
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

/**
 * schema.org WebSite — tanpa SearchAction: situs ini tidak punya fitur search,
 * jadi jangan karang action pencarian.
 */
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Rangga Figo Hidayat",
  url: `${SITE_URL}/`,
  inLanguage: "id",
  author: {
    "@id": `${SITE_URL}/#person`,
  },
};
