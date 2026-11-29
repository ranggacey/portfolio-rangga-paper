// Copy portfolio Rangga Figo Hidayat — sumber tunggal untuk teks halaman.
// Dipakai oleh app/page.tsx (impor dari sini, jangan duplikasi string di page).
// Aturan: semua klaim di file ini berasal dari fakta terverifikasi.
// Daftar teknologi lengkap HANYA ada di section Keahlian — hero dan about
// tidak mengulang daftar stack verbatim.

export const hero = {
  // Satu kalimat positioning: spesifik, bisa dicek, lolos swap test
  // (developer lain tidak bisa memakai kalimat ini begitu saja).
  role: "Web Developer",
  desc: "Saya Rangga, developer dari Demak. Kerjaan saya: aplikasi web yang dipakai orang beneran — sistem presensi instansi, stok gudang, sampai platform turnamen stickman.",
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

export const now = {
  heading: "Sekarang.",
  items: [
    {
      title: "Magang IT & Web Developer — PT Semarang Autocomp Manufacturing Indonesia",
      desc: "MagangHub Batch 3, mulai November 2026. Belajar SQL Server, PostgreSQL, dan MySQL sambil membangun website perusahaan.",
    },
    {
      title: "Melatih LoRA gambar gaya manhwa",
      desc: "Proyek pribadi: melatih model SD 3.5 Large dengan Kohya di Colab GPU L4. Dataset 402 panel, caption ditulis dan dicek satu per satu. Sudah sampai versi v3.5, training 10 epoch.",
    },
  ],
};

export const principles = [
  {
    title: "Dibangun sampai dipakai",
    desc: "Selesai itu bukan waktu demo jalan di laptop saya, tapi waktu orang lain bisa memakainya tanpa saya di sebelahnya.",
  },
  {
    title: "Cepat dulu, cantik belakangan",
    desc: "Website yang lambat ditinggal orang sebelum sempat dilihat bagus atau tidak. Performa itu fitur, bukan hiasan.",
  },
  {
    title: "Data dulu, baru koding",
    desc: "Skema database dan alur data dipikirkan dulu sebelum tulis kode. Perbaikan di tengah jalan selalu lebih mahal dari rencana di awal.",
  },
];

export const skillsIntro =
  "Ini peralatan yang saya pakai tiap hari. Saya tidak mengoleksi tools — tiap item di bawah ini ada karena pernah saya pakai menyelesaikan kerjaan nyata, dari landing page sampai sistem internal instansi.";
