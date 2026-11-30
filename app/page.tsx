import { hero, about, skillsIntro } from "../lib/content";

const TIMELINE = [
  {
    date: "Nov 2026 – Sekarang",
    role: "Magang IT & Web Developer",
    org: "PT Semarang Autocomp Manufacturing Indonesia",
    desc: "MagangHub Batch 3. Belajar SQL Server, PostgreSQL, dan MySQL sambil membangun website perusahaan.",
  },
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

const PROJECTS = [
  {
    title: "Stok Gudang",
    meta: "2026 · Next.js · React · Tailwind CSS · MongoDB",
    desc: "Aplikasi manajemen stok gudang berbasis web untuk mencatat barang masuk-keluar dan memantau ketersediaan stok secara real-time.",
    href: "https://stokgudang.ranggafigo.blog",
  },
  {
    title: "Presensi Magang",
    meta: "2025 · Next.js · face-api.js · MongoDB",
    desc: "Sistem presensi magang berbasis pengenalan wajah (face-api.js) untuk mendigitalisasi absensi manual.",
    href: "https://presensi.ranggafigo.blog",
  },
];

export default function Home() {
  const toc = [
    { num: "01", title: "Tentang", tag: "Profil", href: "#tentang" },
    {
      num: "02",
      title: "Proyek",
      tag: `${PROJECTS.length} proyek`,
      href: "#proyek",
    },
    {
      num: "03",
      title: "Keahlian",
      tag: `${SKILL_GROUPS.length} kelompok`,
      href: "#keahlian",
    },
    {
      num: "04",
      title: "Pengalaman",
      tag: `${TIMELINE.length} tempat kerja`,
      href: "#pengalaman",
    },
    { num: "05", title: "Kontak", tag: "Tautan", href: "#kontak" },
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
              fetchPriority="high"
              decoding="async"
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

      {/* ---------- § 02 PROYEK ---------- */}
      <section className="doc-section" id="proyek">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 02</span>
          <span className="doc-margin-label">Proyek</span>
        </div>
        <div className="doc-content">
          <h2 className="doc-h2">Proyek yang bisa dibuka.</h2>
          {PROJECTS.map((project) => (
            <div className="doc-project" key={project.title}>
              <h3>{project.title}</h3>
              <p className="doc-project-meta mono">{project.meta}</p>
              <p className="doc-project-desc">{project.desc}</p>
              <a
                className="doc-project-link"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Buka ${project.title}`}
              >
                Buka ↗
              </a>
            </div>
          ))}
          <p className="doc-note">Proyek lainnya nanti saya isi sendiri.</p>
        </div>
      </section>

      {/* ---------- § 03 KEAHLIAN ---------- */}
      <section className="doc-section" id="keahlian">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 03</span>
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

      {/* ---------- § 04 PENGALAMAN ---------- */}
      <section className="doc-section" id="pengalaman">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 04</span>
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

      {/* ---------- § 05 KONTAK ---------- */}
      <section className="doc-section" id="kontak">
        <div className="doc-margin">
          <span className="doc-margin-sec">§ 05</span>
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
              <a
                className="doc-contact-item"
                href="mailto:ranggadanceyong@gmail.com"
                aria-label="Email"
              >
                <svg
                  className="doc-contact-icon"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span className="mono">Email</span>
              </a>
            </li>
            <li>
              <a
                className="doc-contact-item"
                href="https://wa.me/6287821589222"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <svg
                  className="doc-contact-icon"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
                <span className="mono">WhatsApp</span>
              </a>
            </li>
            <li>
              <a
                className="doc-contact-item"
                href="https://github.com/ranggacey"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <svg
                  className="doc-contact-icon"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span className="mono">GitHub</span>
              </a>
            </li>
            <li>
              <a
                className="doc-contact-item"
                href="https://www.linkedin.com/in/rangga-figo-hidayat-861b74332"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg
                  className="doc-contact-icon"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span className="mono">LinkedIn</span>
              </a>
            </li>
            <li>
              <a
                className="doc-contact-item"
                href="/CV-Rangga-Figo-Hidayat.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CV"
              >
                <svg
                  className="doc-contact-icon"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                  <path d="M10 9H8" />
                  <path d="M16 13H8" />
                  <path d="M16 17H8" />
                </svg>
                <span className="mono">CV</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* ---------- KOLOFON ---------- */}
      <footer className="doc-colophon">
        <p className="doc-colophon-text mono">
          © 2026 Rangga Figo Hidayat — Demak, Jawa Tengah.
        </p>
        <span className="doc-monogram" aria-hidden="true">
          RF
        </span>
      </footer>
    </main>
  );
}
