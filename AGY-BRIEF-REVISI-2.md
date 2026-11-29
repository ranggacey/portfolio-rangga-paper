# Revisi porto kertas v1.2 — posisi foto pindah sejajar meta

Konteks: revisi v1.1 sudah live, tapi posisi foto SALAH menurut rangga.
Foto sekarang ada di kanan ATAS masthead (di atas blok meta). Itu bukan yang dimau.

## Yang dimau rangga
Foto bulat PINDAH ke SEBELAH KANAN blok meta — sejajar (vertically centered)
dengan baris-baris meta (DEMAK, JAWA TENGAH — 2026 / email / LinkedIn / GitHub /
Lihat CV). Di sebelah kanan baris-baris itu ada space kosong — foto di situ.

## Implementasi
- Desktop: kolom kanan masthead jadi satu baris horizontal (flex row):
  blok meta di kiri (tetap rata kanan seperti sekarang) + foto bulat di kanannya.
  Foto terpusat vertikal terhadap blok meta.
- Mobile: di bawah nama/role, blok meta di kiri + foto bulat di kanan dalam
  satu baris, foto terpusat vertikal terhadap blok meta. Jangan sampai foto
  menabrak teks atau terpotong.
- Ukuran foto TETAP: 120px desktop / 80px mobile, bulat (border-radius 50%,
  object-fit cover), border tinta 1px. File tetap `public/rangga-foto.jpg`.
- JANGAN ubah isi lain (teks, tautan, urutan meta, warna, section lain).
- JANGAN deploy.

## Verifikasi wajib
- Jalankan `npm run build` sampai sukses.
- Laporkan file apa saja yang diubah + hasil build.
