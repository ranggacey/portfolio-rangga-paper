// Copy portfolio Rangga Figo Hidayat — sumber tunggal untuk teks halaman.
// Dipakai oleh app/page.tsx (impor dari sini, jangan duplikasi string di page).
// Aturan: semua klaim di file ini berasal dari fakta terverifikasi.
// Daftar teknologi lengkap HANYA ada di section Keahlian — hero dan about
// tidak mengulang daftar stack verbatim.

export const hero = {
  // Satu kalimat positioning: spesifik, bisa dicek, lolos swap test
  // (developer lain tidak bisa memakai kalimat ini begitu saja).
  role: "Web Developer",
  desc: "Fresh graduate Teknik Informatika dari Universitas Semarang (USM). Fokus membangun aplikasi web yang cepat, responsif, tampilan simpel dan rapi, serta struktur kode yang gampang dirawat.",
  // Satu baris singkat pengganti daftar stack di hero.
  // Detail lengkap tetap di section Keahlian.
  stackLine: "Next.js · Laravel · MySQL · PostgreSQL · MongoDB",
};

export const about = {
  heading: "Developer yang peduli sama hasil akhir.",
  paragraphs: [
    "Saya lulusan S1 Teknik Informatika Universitas Semarang, IPK 3.81. Saya belajar koding dengan cara membangun: magang di BRIDA Kota Semarang, freelance untuk Wiro Coffee, lalu kerja di BRIDA — mengurus website PPID dari frontend, backend, sampai database.",
    "Saya paling senang mengerjakan aplikasi yang dipakai orang tiap hari. Bukan demo yang cuma bagus di screenshot, tapi sistem yang tetap jalan waktu dipakai banyak orang: presensi yang dicatat sekali hadap kamera, stok gudang yang terpantau real-time, turnamen yang bracketnya jalan sendiri.",
  ],
};

export const skillsIntro =
  "Ini peralatan yang saya pakai tiap hari. Saya tidak mengoleksi tools — tiap item di bawah ini ada karena pernah saya pakai menyelesaikan kerjaan nyata, dari landing page sampai sistem internal instansi.";
