import Link from "next/link";
import { hero, about, now, principles, skillsIntro } from "../lib/content";
import { getAllPosts } from "../lib/posts";

const TIMELINE = [
  {
    date: "Agu 2026 – Okt 2026",
    role: "Web Developer",
    org: "BRIDA Kota Semarang",
    desc: "Mengembangkan dan memelihara website PPID BRIDA: penyesuaian frontend, pengembangan backend, dan pengelolaan database.",
  },
  {
    date: "Apr 2025 – Mei 2025",
    role: "Frontend Web Developer (Freelance)",
    org: "Wiro Coffee, Kab. Semarang",
    desc: "Membangun landing page responsif Next.js untuk green beans Desa Wirogomo, lengkap dengan galeri produk dan optimasi SEO.",
  },
  {
    date: "Feb 2025 – Apr 2025",
    role: "Web Developer Magang",
    org: "BRIDA Kota Semarang",
    desc: "Membangun sistem presensi digital berbasis web (Next.js + face-api.js) dan mengelola database MongoDB.",
  },
];

const CERTS = [
  {
    name: "Information Technology Specialist (ITS): Databases",
    date: "Feb 2026",
  },
  { name: "Developing Machine Learning Model to API", date: "Apr 2026" },
  { name: "TOEFL Prediction Test", date: "2023" },
  { name: "Business English Course", date: "2023" },
];

const SKILL_GROUPS = [
  {
    label: "Bahasa",
    items: ["JavaScript (ES6+)", "TypeScript", "PHP", "SQL", "HTML & CSS"],
  },
  {
    label: "Framework & Runtime",
    items: ["Next.js", "React.js", "Node.js", "Laravel", "Svelte"],
  },
  { label: "Database", items: ["MySQL", "PostgreSQL", "MongoDB"] },
  {
    label: "Tools & Lainnya",
    items: [
      "Git & GitHub",
      "REST API",
      "VS Code",
      "Postman",
      "Optimasi Database",
    ],
  },
];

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

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export default function Home() {
  const posts = getAllPosts();

  const toc = [
    { num: "01", title: "Tentang", tag: "Profil", href: "#tentang" },
    { num: "02", title: "Sekarang", tag: "Kini", href: "#sekarang" },
    {
      num: "03",
      title: "Prinsip Kerja",
      tag: `${principles.length} prinsip`,
      href: "#prinsip",
    },
    { num: "04", title: "Proyek", tag: "1 proyek", href: "#proyek" },
    {
      num: "05",
      title: "Pengalaman",
      tag: `${TIMELINE.length} tempat kerja`,
      href: "#pengalaman",
    },
    {
      num: "06",
      title: "Keahlian",
      tag: `${SKILL_GROUPS.length} kelompok`,
      href: "#keahlian",
    },
    {
      num: "07",
      title: "Tulisan",
      tag: `${posts.length} tulisan`,
      href: "#tulisan",
    },
    { num: "08", title: "Kontak", tag: "Tautan", href: "#kontak" },
  ];

  return (
    <main className="doc-sheet">
      {/* ---------- MASTHEAD (LETTERHEAD) ---------- */}
      <header className="doc-masthead" id="beranda">
        <div className="doc-masthead-inner">
          <div className="doc-masthead-id">
            <h1 className="doc-name">Rangga Figo Hidayat</h1>
            <p className="doc-role">{hero.role}</p>
          </div>
          <div className="doc-masthead-aside">
            <div className="doc-masthead-meta mono">
              <span>Demak, Jawa Tengah — 2026</span>
              <a href="mailto:ranggadanceyong@gmail.com">
                ranggadanceyong@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/rangga-figo-hidayat-861b74332"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/ranggacey"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href="/CV-Rangga-Figo-Hidayat.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lihat CV
              </a>
            </div>
            <img
              className="doc-masthead-photo"
              src="/rangga-foto.jpg"
              alt="Rangga Figo Hidayat"
              width={120}
              height={120}
            />
          </div>
        </div>
        <div className="doc-intro">
          <p>{hero.desc}</p>
        </div>
      </header>

      {/* ---------- DAFTAR ISI ---------- */}
      <nav className="doc-toc" aria-label="Daftar Isi">
        <p className="doc-toc-title mono">Daftar Isi</p>
        <ol className="doc-toc-list">
          {toc.map((item) => (
            <li className="doc-toc-row" key={item.num}>
              <a href={item.href}>
                <span className="doc-toc-num mono-num">{item.num}</span>
                <span className="doc-toc-label">{item.title}</span>
                <span className="doc-toc-leader" aria-hidden="true" />
                <span className="doc-toc-tag mono">{item.tag}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* ---------- § 01 TENTANG ---------- */}
      <section className="doc-section" id="tentang">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 01</span>
          <span className="doc-margin-label">Tentang</span>
        </div>
        <div className="doc-content">
          <h2 className="doc-h2">{about.heading}</h2>
          {about.paragraphs.map((p) => (
            <p className="doc-p" key={p.slice(0, 24)}>
              {p}
            </p>
          ))}
          <dl className="doc-facts">
            <div className="doc-fact-row">
              <dt className="mono">Domisili</dt>
              <dd>Demak, Jawa Tengah</dd>
            </div>
            <div className="doc-fact-row">
              <dt className="mono">Pendidikan</dt>
              <dd>S1 Teknik Informatika, Universitas Semarang</dd>
            </div>
            <div className="doc-fact-row">
              <dt className="mono">Email</dt>
              <dd>
                <a href="mailto:ranggadanceyong@gmail.com">
                  ranggadanceyong@gmail.com
                </a>
              </dd>
            </div>
            <div className="doc-fact-row">
              <dt className="mono">Telepon</dt>
              <dd>0878-2158-9222</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ---------- § 02 SEKARANG ---------- */}
      <section className="doc-section" id="sekarang">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 02</span>
          <span className="doc-margin-label">Sekarang</span>
        </div>
        <div className="doc-content">
          <h2 className="doc-h2">{now.heading}</h2>
          <div className="doc-stack">
            {now.items.map((item) => (
              <div className="doc-entry" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- § 03 PRINSIP KERJA ---------- */}
      <section className="doc-section" id="prinsip">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 03</span>
          <span className="doc-margin-label">Prinsip Kerja</span>
        </div>
        <div className="doc-content">
          <h2 className="doc-h2">Prinsip kerja.</h2>
          <div className="doc-stack">
            {principles.map((pr, idx) => (
              <div className="doc-principle" key={pr.title}>
                <span className="mono-num">{idx + 1}.</span>
                <div>
                  <h3>{pr.title}</h3>
                  <p>{pr.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- § 04 PROYEK ---------- */}
      <section className="doc-section" id="proyek">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 04</span>
          <span className="doc-margin-label">Proyek</span>
        </div>
        <div className="doc-content">
          <h2 className="doc-h2">Satu proyek yang bisa dibuka.</h2>
          <div className="doc-project">
            <h3>Presensi Magang</h3>
            <p className="doc-project-meta mono">
              2025 · Next.js · face-api.js · MongoDB
            </p>
            <p className="doc-project-desc">
              Sistem presensi magang berbasis pengenalan wajah (face-api.js)
              untuk mendigitalisasi absensi manual.
            </p>
            <a
              className="doc-project-link"
              href="https://presensi.ranggafigo.blog"
              target="_blank"
              rel="noopener noreferrer"
            >
              Buka presensi.ranggafigo.blog ↗
            </a>
          </div>
          <p className="doc-note">Proyek lainnya nanti saya isi sendiri.</p>
        </div>
      </section>

      {/* ---------- § 05 PENGALAMAN ---------- */}
      <section className="doc-section" id="pengalaman">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 05</span>
          <span className="doc-margin-label">Pengalaman</span>
        </div>
        <div className="doc-content">
          <h2 className="doc-h2">Jejak kerja.</h2>
          <div className="doc-ledger">
            {TIMELINE.map((t) => (
              <div className="doc-ledger-row" key={t.date + t.role}>
                <span className="doc-ledger-date mono">{t.date}</span>
                <div className="doc-ledger-body">
                  <h3>
                    {t.role}{" "}
                    <span className="doc-ledger-org">— {t.org}</span>
                  </h3>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="doc-sublabel mono">Sertifikasi</p>
          <ul className="doc-certs">
            {CERTS.map((c) => (
              <li key={c.name}>
                <span className="doc-cert-name">{c.name}</span>
                <span className="doc-toc-leader" aria-hidden="true" />
                <span className="doc-cert-date mono">{c.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- § 06 KEAHLIAN ---------- */}
      <section className="doc-section" id="keahlian">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 06</span>
          <span className="doc-margin-label">Keahlian</span>
        </div>
        <div className="doc-content">
          <h2 className="doc-h2">Tools yang saya pakai tiap hari.</h2>
          <p className="doc-p">{skillsIntro}</p>
          <dl className="doc-glossary">
            {SKILL_GROUPS.map((g) => (
              <div className="doc-glossary-row" key={g.label}>
                <dt className="mono">{g.label}</dt>
                <dd>{g.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- § 07 TULISAN ---------- */}
      <section className="doc-section" id="tulisan">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 07</span>
          <span className="doc-margin-label">Tulisan</span>
        </div>
        <div className="doc-content">
          <h2 className="doc-h2">Catatan dari kerjaan.</h2>
          <p className="doc-p doc-muted">
            Tulisan pendek soal hal yang saya kerjakan dan pelajari.
          </p>
          <ol className="doc-posts">
            {posts.map((p, idx) => (
              <li className="doc-post-item" key={p.slug}>
                <span className="mono-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="doc-post-body">
                  <h3>
                    <Link href={`/tulisan/${p.slug}`}>{p.title}</Link>
                  </h3>
                  <p>{p.description}</p>
                  <span className="doc-post-date mono">
                    {formatDate(p.date)}
                  </span>
                </div>
              </li>
            ))}
          </ol>
          <p className="doc-posts-more">
            <Link href="/tulisan">Lihat arsip tulisan →</Link>
          </p>
        </div>
      </section>

      {/* ---------- § 08 KONTAK ---------- */}
      <section className="doc-section" id="kontak">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 08</span>
          <span className="doc-margin-label">Kontak</span>
        </div>
        <div className="doc-content">
          <h2 className="doc-h2">Kontak.</h2>
          <p className="doc-p">
            Saya sedang mencari peluang kerja full-time. Paling cepat dibalas
            lewat email atau WhatsApp.
          </p>
          <ul className="doc-contact-list">
            <li>
              <span className="doc-contact-label mono">Email</span>
              <a
                className="doc-contact-link"
                href="mailto:ranggadanceyong@gmail.com"
              >
                ranggadanceyong@gmail.com
              </a>
            </li>
            <li>
              <span className="doc-contact-label mono">WhatsApp</span>
              <a
                className="doc-contact-link"
                href="https://wa.me/6287821589222"
                target="_blank"
                rel="noopener noreferrer"
              >
                0878-2158-9222
              </a>
            </li>
            <li>
              <span className="doc-contact-label mono">GitHub</span>
              <a
                className="doc-contact-link"
                href="https://github.com/ranggacey"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/ranggacey
              </a>
            </li>
            <li>
              <span className="doc-contact-label mono">LinkedIn</span>
              <a
                className="doc-contact-link"
                href="https://www.linkedin.com/in/rangga-figo-hidayat-861b74332"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/rangga-figo-hidayat-861b74332
              </a>
            </li>
            <li>
              <span className="doc-contact-label mono">CV</span>
              <a
                className="doc-contact-link"
                href="/CV-Rangga-Figo-Hidayat.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lihat CV
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* ---------- KOLOFON ---------- */}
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
