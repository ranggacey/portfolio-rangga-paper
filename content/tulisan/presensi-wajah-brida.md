---
title: "Membangun Presensi Wajah di BRIDA: dari Absensi Manual ke Kamera Browser"
date: 2026-11-28
description: "Waktu magang di BRIDA saya membangun sistem presensi digital pakai Next.js, face-api.js, dan MongoDB. Ini cerita masalahnya, kenapa teknologinya dipilih, dan pelajaran yang baru ketahuan di lapangan."
---

Waktu magang sebagai Web Developer di BRIDA Kota Semarang, Februari sampai April 2025, saya dapat tugas membangun sistem presensi digital. Sebelumnya absensi masih manual — dicatat di kertas, lalu direkap lagi. Lambat, rawan salah, dan tidak ada yang bisa mengeceknya secara real-time.

Tugas saya jelas: bikin sistem yang menggantikan proses itu. Saya memilih Next.js untuk aplikasinya, face-api.js untuk pengenalan wajah, dan MongoDB untuk menyimpan datanya.

Kenapa face-api.js? Alasan utamanya praktis. Library ini menjalankan pengenalan wajah langsung di browser, jadi tidak butuh server dengan GPU atau infrastruktur berat. Buat instansi yang servernya biasa saja, itu penting. Next.js saya pilih karena satu codebase bisa mengurus frontend dan API sekaligus — tidak perlu dua proyek untuk satu sistem. MongoDB saya pakai untuk data presensi karena strukturnya fleksibel dan gampang berkembang kalau nanti ada field baru.

Cara kerjanya sederhana dari sisi pengguna: datang, hadap kamera, selesai. Di balik itu, sistem mencocokkan wajah dengan data yang sudah terdaftar, lalu menyimpan catatan kehadirannya beserta waktunya. Rekap yang dulu dikerjakan manual jadi bisa dilihat langsung.

Pelajaran paling besar justru bukan dari kodingnya, tapi dari lapangan. Pengenalan wajah itu sensitif sama kondisi nyata. Cahaya yang kurang, sudut kamera yang miring, atau kamera HP yang buram — semuanya bisa bikin wajah yang sama gagal dikenali. Di laptop saya waktu pengembangan, semuanya jalan. Di ruangan yang sebenarnya, tidak selalu begitu.

Dari situ saya belajar tiga hal. Pertama, sistem yang bagus tetap butuh jalan keluar kalau mesin gagal. Admin harus bisa mengoreksi atau mencatat manual sebagai cadangan, karena presensi yang tidak tercatat itu masalah buat orangnya. Kedua, panduan buat pengguna itu bagian dari sistem, bukan tempelan — posisi berdiri, jarak ke kamera, pencahayaan, semuanya perlu dijelaskan. Ketiga, data wajah bukan data biasa. Sejak awal saya harus mikirin bagaimana data itu disimpan dan siapa yang bisa mengaksesnya, bukan sesudah sistem jadi.

Satu hal lagi yang saya bawa sampai sekarang: teknologi yang paling canggih tidak ada gunanya kalau orang di lapangan tidak mau atau tidak bisa memakainya tiap hari. Presensi yang bagus itu yang tidak terasa — datang, hadap kamera, selesai. Kalau pengguna harus berpikir keras supaya dikenali kamera, sistemnya yang salah, bukan penggunanya.
