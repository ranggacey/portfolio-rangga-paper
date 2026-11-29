---
title: "Melatih LoRA Manhwa Sendiri: Kenapa Caption Manual Menentukan Hasil"
date: 2026-11-28
description: "Saya melatih LoRA gaya manhwa pakai SD 3.5 Large dan Kohya di Colab. Versi awal gagal bukan karena modelnya, tapi karena captionnya salah — dan itu pelajaran paling mahal di proyek ini."
---

Sejak November 2026 saya melatih LoRA sendiri untuk gambar gaya manhwa. Modelnya SD 3.5 Large, dilatih pakai Kohya di GPU L4 Colab, datasetnya 402 panel. Sekarang sudah sampai versi v3.5, training 10 epoch.

Di awal saya mengira bagian tersulit itu setting trainingnya. Ternyata bukan. Bagian tersulit — dan yang paling menentukan hasil — adalah caption. Model belajar dari pasangan gambar dan caption. Kalau captionnya salah, model belajar asosiasi yang salah. Tidak ada setting training yang bisa memperbaiki data yang salah.

Saya belajar ini dengan cara yang mahal. Caption di versi awal ditulis per seksi chapter, bukan per panel. Akibatnya caption satu panel bisa nempel ke panel lain. Ada caption yang mengarang "four cats" padahal di gambarnya tidak ada kucing sama sekali. Kata "young man" muncul 97 kali, padahal karakter utamanya balita dua tahun. Layang-layang — benda paling penting di cerita — tidak pernah disebut sama sekali. Label framing-nya juga bertentangan sendiri di 40 persen caption.

Hasilnya kelihatan langsung di gambar. Bara, karakter balita dua tahun, selalu ke-render jadi remaja. Jambul putih kecil di kepalanya tidak pernah muncul. Layang-layang malah digambar jadi orang. Tiga ronde perbaikan prompt tidak menyelesaikan apa-apa, karena masalahnya bukan di prompt — masalahnya di data.

Jadi saya menulis ulang captionnya. Semua 402 panel dibuka satu per satu, caption ditulis dari apa yang terlihat di gambar, bukan dari ingatan soal ceritanya. Nama orang dan benda pakai frasa yang sama persis setiap kali: Bara itu balita dua tahun dengan jambul putih kecil, Si Layang itu layang-layang kertas, bukan orang. Satu caption, satu adegan. Teks dan balon percakapan tidak pernah masuk data training — itu ditempel belakangan, waktu panel dirakit.

Pelajaran yang saya bawa: di fine-tuning, data itu produknya. Model cuma mengikuti apa yang diajarkan. Caption yang asal-asalan bikin model yang asal-asalan, dan tidak ada trik training yang bisa menambal itu. Saya juga belajar kapan harus berhenti mengutak-atik prompt. Kalau cacatnya sama terus tiga kali, masalahnya struktural — perbaiki datanya, jangan promptnya.

Proyek ini masih jalan. Versi v3.5 sedang training, dan verdictnya nanti ditentukan panel hasil render, bukan perasaan saya soal trainingnya. Tapi satu hal sudah pasti: kalau v3.5 lebih bagus dari v3.4, itu karena captionnya lebih benar.
