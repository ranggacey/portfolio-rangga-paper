import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "../../../lib/posts";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.description,
    alternates: { canonical: `https://ranggafigo.blog/tulisan/${slug}` },
    openGraph: {
      type: "article",
      title: post.meta.title,
      description: post.meta.description,
      url: `https://ranggafigo.blog/tulisan/${slug}`,
    },
  };
}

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

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { meta, html } = post;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    author: {
      "@type": "Person",
      name: "Rangga Figo Hidayat",
      url: "https://ranggafigo.blog",
    },
    mainEntityOfPage: `https://ranggafigo.blog/tulisan/${slug}`,
  };

  return (
    <main className="doc-sheet">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />

      <header className="doc-subhead">
        <div className="doc-subhead-inner">
          <Link className="doc-subhead-brand" href="/">
            Rangga Figo Hidayat
          </Link>
          <nav className="doc-subhead-nav mono" aria-label="Navigasi">
            <Link href="/tulisan">← Semua tulisan</Link>
            <Link href="/">Beranda</Link>
          </nav>
        </div>
      </header>

      <article>
        <header className="doc-article-header">
          <p className="doc-article-back mono">
            <Link href="/tulisan">← Semua tulisan</Link>
          </p>
          <h1 className="doc-article-title">{meta.title}</h1>
          <p className="doc-article-date mono">{formatDate(meta.date)}</p>
        </header>

        <div
          className="doc-prose"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>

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
