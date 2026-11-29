# Revisi porto kertas v1.1 — foto + tautan kontak

Konteks: situs di folder ini sudah jadi (dibangun dari AGY-BRIEF.md, build sukses).
Kerjakan revisi kecil di bawah ini saja. JANGAN ubah yang lain.

## 1. Foto bulat di masthead (kanan atas)
- File foto SUDAH ada: `public/rangga-foto.jpg` (foto formal asli rangga, 480×640).
- Tampilkan BULAT: `border-radius: 50%`, `object-fit: cover`, di kanan atas masthead
  — di spot kosong sebelah kanan blok meta (yang dilingkari di screenshot HP).
- Ukuran: desktop ±120px, mobile ±80px.
- Border tipis tinta 1px (#1d1a16) supaya nyatu dengan gaya dokumen.
- Jangan ubah isi fotonya (jangan crop manual, jangan hapus background merah).

## 2. Blok meta masthead (kanan, di bawah foto, rata kanan, tetap mono)
Urutan dari atas ke bawah, DITUMPUK (bukan dijejer ke samping):
1. `DEMAK, JAWA TENGAH — 2026` (tetap seperti sekarang)
2. Email: `ranggadanceyong@gmail.com` (mailto, tetap seperti sekarang)
3. LinkedIn: `https://www.linkedin.com/in/rangga-figo-hidayat-861b74332` (label "LinkedIn")
4. GitHub: `https://github.com/ranggacey` (label "GitHub")
5. `Lihat CV` → tautan ke `/CV-Rangga-Figo-Hidayat.pdf` (file sudah ada di public/),
   buka di tab baru.

## 3. Section Kontak (§08)
- Tambahkan baris LinkedIn (URL yang sama) dan `Lihat CV` (/CV-Rangga-Figo-Hidayat.pdf,
  tab baru) di daftar kontak yang sudah ada (Email / WhatsApp / GitHub).

## Aturan keras (tetap berlaku)
- 3 warna saja (kertas #f7f5ef, tinta #1d1a16, oxblood #6e2b26).
- JANGAN ADA kata "fullstack" / "Full-Stack" di mana pun.
- JANGAN ada teks "ala ..." / referensi film.
- Jangan tambah fakta karangan. Jangan tambah section baru.
- Mobile: foto tetap di kanan atas masthead (±80px), nama dan meta menumpuk
  di bawahnya — jangan sampai teks terpotong atau meluber keluar layar.
- JANGAN deploy.

## Verifikasi wajib
- Jalankan `npm run build` sampai sukses.
- Laporkan file apa saja yang diubah + hasil build.
