import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "../../lib/posts";

export const metadata: Metadata = {
  title: "Tulisan",
  description:
    "Tulisan pendek Rangga Figo Hidayat soal hal yang dikerjakan dan dipelajari.",
  alternates: { canonical: "https://ranggafigo.blog/tulisan" },
};

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export default function TulisanPage() {
  const posts = getAllPosts();

  return (
    <main className="doc-sheet">
      <header className="doc-subhead">
        <div className="doc-subhead-inner">
          <Link className="doc-subhead-brand" href="/">
            Rangga Figo Hidayat
          </Link>
          <nav className="doc-subhead-nav mono" aria-label="Navigasi">
            <Link href="/">← Beranda</Link>
          </nav>
        </div>
      </header>

      <section className="doc-section">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 07</span>
          <span className="doc-margin-label">Tulisan</span>
        </div>
        <div className="doc-content">
          <h1 className="doc-article-title">Catatan dari kerjaan.</h1>
          <p className="doc-p doc-muted" style={{ marginTop: "14px" }}>
            Tulisan pendek soal hal yang saya kerjakan dan pelajari.
          </p>

          <ol className="doc-posts">
            {posts.map((p, idx) => (
              <li className="doc-post-item" key={p.slug}>
                <span className="mono-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="doc-post-body">
                  <h2>
                    <Link href={`/tulisan/${p.slug}`}>{p.title}</Link>
                  </h2>
                  <p>{p.description}</p>
                  <span className="doc-post-date mono">
                    {formatDate(p.date)}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer className="doc-colophon">
        <p className="doc-colophon-text mono">
          Ditetak dengan EB Garamond &amp; JetBrains Mono di atas kertas. © 2026
          Rangga Figo Hidayat — Demak, Jawa Tengah.
        </p>
        <span className="doc-monogram" aria-hidden="true">
          RF
        </span>
      </footer>
    </main>
  );
}
