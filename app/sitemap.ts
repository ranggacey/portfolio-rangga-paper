import type { MetadataRoute } from "next";
import posts from "../content/tulisan/index.json";

/**
 * Sitemap — homepage + /tulisan + semua postingan blog.
 *
 * Daftar postingan dibaca dari content/tulisan/index.json (ditulis agen konten).
 * Bentuk entri yang diharapkan:
 *   [{ "slug": "judul-tulisan", "date": "2026-11-28", "lastmod": "2026-11-28" }, ...]
 * Field tanggal opsional (lastmod / updated / updatedAt / date); kalau tidak ada,
 * dipakai tanggal saat build. URL postingan diasumsikan /tulisan/<slug>.
 *
 * CATATAN INTEGRATOR: file content/tulisan/index.json HARUS ada sebelum `next build`,
 * kalau belum, build gagal di import ini. Isi file itu urusan agen konten — jangan
 * karang slug di sini.
 */

type PostIndexEntry = {
  slug: string;
  date?: string;
  lastmod?: string;
  updated?: string;
  updatedAt?: string;
};

const BASE_URL = "https://ranggafigo.blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const postEntries: MetadataRoute.Sitemap = (
    posts as PostIndexEntry[]
  ).map((post) => ({
    url: `${BASE_URL}/tulisan/${post.slug}`,
    lastModified:
      post.lastmod ?? post.updated ?? post.updatedAt ?? post.date ?? new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/tulisan`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...postEntries,
  ];
}
