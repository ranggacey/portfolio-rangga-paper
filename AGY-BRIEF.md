# BRIEF — Portfolio kertas (dibangun oleh Antigravity CLI)

## Konteks
- Folder proyek: folder ini (`~/workspace/portfolio-rangga-paper`). Ini SALINAN dari
  `portfolio-rangga-next` — JANGAN sentuh folder aslinya.
- Pemilik: Rangga Figo Hidayat, Web Developer, Demak, Jawa Tengah.
- Tujuan: bangun ulang homepage + halaman tulisan sebagai "dokumen kertas"
  (printed document), Next.js (App Router, sudah ada), TANPA deploy.

## Aturan keras
1. JANGAN deploy (no Vercel, no git push, no perintah `vercel`).
2. Role HANYA "Web Developer" — kata "fullstack" / "Full-Stack" DILARANG di mana pun
   (teks, title, SEO, komentar).
3. JANGAN ada teks "ala ..." / referensi film di situs.
4. JANGAN karang fakta — semua isi dari `lib/content.ts`, data di `app/page.tsx`
   (TIMELINE, CERTS, SKILL_GROUPS), dan `lib/posts.ts`.
5. Hanya 3 warna: kertas `#f7f5ef`, tinta `#1d1a16`, oxblood `#6e2b26`.
   TIDAK ADA warna lain, tidak ada gradien, tidak ada glow, tidak ada glassmorphism.
6. HANYA kerjakan di folder ini.

## Yang DILARANG (ciri AI slop — jangan sampai ada satu pun)
- Hero dengan badge/pill, headline gradien, 2 tombol CTA, layout rata tengah.
- Kartu-kartu (card grid), tag/pill, progress bar, stats row ("X tahun, Y proyek").
- Timeline dengan titik di garis vertikal.
- Bento grid, glassmorphism, gradien warna, glow, animasi scroll, fade-up.
- Testimoni, badge "Available for work", CTA besar "Let's work together".
- Judul section gaya "eyebrow kecil + judul besar tebal rata tengah".

## Sistem desain
- Latar: file `public/paper-plaster.jpg` (SUDAH ADA — tile tekstur plester/kertas dari
  foto asli, 2160x1198, mirror seamless). Pakai sebagai `background-image` body,
  `background-size` ±540px, di atas `background-color: #f7f5ef`. Teks harus tetap
  terbaca (teksturnya sudah redup).
- Font: EB Garamond via `next/font/google` (display + body serif; weight 400/500/600
  + italic) — gaya serif buku klasik, seperti font kartu David Van Patten (Romalian).
  JetBrains Mono (sudah ada di `lib/fonts.ts`) untuk label/tanggal/angka: 11–12px,
  uppercase, letter-spacing 0.14–0.32em. TIDAK ADA font lain. Hapus pemakaian
  Fraunces & Space Grotesk; hapus script Sakuga VFX dari `app/layout.tsx`.
- `::selection` oxblood dengan teks kertas. Link: tinta + underline; hover oxblood.
  Tanpa animasi (kecuali `scroll-behavior: smooth` untuk anchor).

## Layout — "Surat / Dokumen" (satu halaman panjang + halaman tulisan)
1. **Masthead (letterhead)**: garis ganda di atas (border-top 3px + 1px dengan gap
   kecil), lalu nama "Rangga Figo Hidayat" (EB Garamond 500, clamp 40–64px, rata kiri),
   di bawahnya "Web Developer" italic Garamond; di kanan (desktop) blok mono kecil:
   "Demak, Jawa Tengah — 2026" + email. Lalu garis tipis. Lalu paragraf pembuka
   dari `hero.desc` (`lib/content.ts`), Garamond ~20px/1.65, max-width 60ch.
   TANPA tombol.
2. **Daftar Isi**: judul kecil mono "Daftar Isi". Baris-baris: nomor oxblood mono
   (01–08), judul Garamond ~20px, dotted leader (border-bottom 1px dotted, flex-1),
   tag mono kanan. Isi: 01 Tentang — Profil; 02 Sekarang — Kini; 03 Prinsip Kerja;
   04 Proyek — 1 proyek; 05 Pengalaman — 3 tempat kerja; 06 Keahlian — 4 kelompok;
   07 Tulisan — 3 tulisan; 08 Kontak.
3. **Section**: grid 160px (kolom margin) + 1fr (konten), hairline di atas tiap section.
   Kolom margin: "§ 01" oxblood mono + label caps mono kecil. Judul section Garamond
   ~30px. Body Garamond 19px/1.7, warna tinta; teks sekunder #57524a.
4. **Tentang** (id=tentang): 2 paragraf dari `about.paragraphs` + fakta sebagai
   baris-baris hairline (label mono kiri, nilai serif kanan): Domisili / Pendidikan /
   Email / Telepon.
5. **Sekarang** (id=sekarang): 2 entri dari `now.items`, dipisah hairline
   (judul Garamond + desc).
6. **Prinsip kerja**: 3 entri bernomor 1–3 dari `principles`, stacked, hairline.
7. **Proyek** (id=proyek): SATU proyek, TANPA kartu: judul Garamond "Presensi Magang",
   baris meta mono "2025 · Next.js · face-api.js · MongoDB", 1 paragraf deskripsi,
   link teks biasa bergaris bawah "Buka presensi.ranggafigo.blog ↗", lalu catatan
   italic "Proyek lainnya nanti saya isi sendiri."
8. **Pengalaman** (id=pengalaman): baris ledger — kiri tanggal mono, kanan role + org +
   1 kalimat desc; hairline antar baris. Sertifikasi di bawah: daftar dengan dotted
   leader ke tanggal mono kanan.
9. **Keahlian** (id=keahlian): paragraf `skillsIntro` + glosarium: label mono + item
   digabung " · " (Garamond).
10. **Tulisan** (id=tulisan): daftar bernomor 01–03 dari `lib/posts`, link ke
    `/tulisan/[slug]`: judul Garamond + desc + tanggal mono; hairline antar baris.
11. **Kontak** (id=kontak): satu kalimat pendek + 3 link teks (Email / WhatsApp /
    GitHub) sebagai daftar mono — TANPA tombol. **Kolofon**: hairline, teks mono kecil:
    "Ditetak dengan EB Garamond & JetBrains Mono di atas kertas. © 2026 Rangga Figo
    Hidayat — Demak, Jawa Tengah." + monogram "RF" oxblood Garamond.

## Responsif
- Desktop: grid kolom margin 160px seperti di atas, konten max-width ±1080px,
  padding samping 40px.
- ≤900px: label margin pindah ke atas konten (stack), bukan kolom kiri.
- ≤640px: nama ±40px, body 18px, padding 20px. Semua tetap satu kolom,
  tanpa overflow horizontal.

## File yang diubah
- `app/globals.css` (tulis ulang total — hapus semua gaya lama: demo-*, paper-*,
  hero, kartu, marquee, Sakuga, animasi).
- `app/page.tsx` (tulis ulang total sesuai layout di atas; data TIMELINE/CERTS/
  SKILL_GROUPS tetap dipakai).
- `app/layout.tsx` (font baru; hapus `<Script>` Sakuga; favicon: RF tinta di atas
  kertas #f7f5ef).
- `lib/fonts.ts` (EB Garamond + JetBrains Mono saja).
- `app/tulisan/page.tsx` + `app/tulisan/[slug]/page.tsx` (gaya dokumen yang sama:
  sheet, masthead kecil, judul serif, tanggal mono; pertahankan metadata + JSON-LD).
- `lib/seo.ts`: JANGAN diubah.
- `public/paper-plaster.jpg`: SUDAH ADA, jangan dibuat ulang.

## Verifikasi (wajib sebelum selesai)
1. Jalankan `npm run build` di folder ini; perbaiki semua error sampai build sukses.
2. JANGAN menjalankan server yang dibiarkan hidup; JANGAN deploy.
3. Laporkan: file yang diubah + hasil build + hal yang belum sempat dicek.
