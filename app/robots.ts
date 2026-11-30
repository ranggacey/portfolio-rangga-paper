import type { MetadataRoute } from "next";

/**
 * robots.txt — izinkan semua crawler (termasuk crawler AI search), dan tunjuk
 * ke sitemap. Tidak ada halaman yang perlu disembunyikan di portfolio ini.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    host: "https://ranggafigo.blog",
    sitemap: "https://ranggafigo.blog/sitemap.xml",
  };
}
