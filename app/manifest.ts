import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rangga Figo Hidayat — Web Developer",
    short_name: "Rangga Figo",
    description:
      "Portofolio Rangga Figo Hidayat — Web Developer, fresh graduate Teknik Informatika Universitas Semarang (USM).",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f5ef",
    theme_color: "#f7f5ef",
    lang: "id",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "16x16 32x32 48x48",
        type: "image/x-icon",
      },
    ],
  };
}
