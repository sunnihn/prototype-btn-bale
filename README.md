# SAGUNG by balé BTN (prototipe demo)

SAGUNG berarti "Satu Balé, Sagung Impian". Tagline: "Jaga Hari Ini. Wujudkan Esok Hari."

Ini adalah prototipe demo untuk proposal BCC MIST FEB UI ke-23, "Beyond Banking: The Future of balé by BTN". Prototipe ini bukan produk resmi BTN, tidak terhubung ke sistem BTN, dan tidak memanggil API bank apa pun. Semua saldo, transaksi, nama, dan produk adalah data simulasi.

## Cara menjalankan

Prototipe ini situs statis dengan tiga berkas utama: `index.html`, `style.css`, dan `script.js`. Tidak ada proses build dan tidak ada dependensi selain font Poppins dari Google Fonts (tampilan tetap berfungsi dengan font cadangan jika tidak ada internet).

- Lokal: buka `index.html` di peramban, atau jalankan `python3 -m http.server` di folder ini lalu buka `http://localhost:8000`.
- GitHub Pages: unggah keempat berkas ke repositori, aktifkan Pages dari cabang utama, folder root.
- Vercel: impor repositori sebagai proyek statis. Framework preset diisi "Other", tanpa build command, output directory dikosongkan.

## Tiga mekanisme SAGUNG

**SANGU (Jaga Hari Ini).** Pengguna menentukan saldo minimum untuk kebutuhan harian. Saldo minimum bukan deposito, bukan jaminan, dan tidak mengunci uang. Ia hanya menentukan kapan tabungan otomatis boleh berjalan. Pembayaran tetap boleh dilakukan walau saldo turun di bawah minimum, dan saat itu tabungan otomatis dilewati.

**WUWUH (Sedikit demi Sedikit).** Empat cara menabung sukarela: pembulatan (Rp1.000, Rp5.000, atau Rp10.000), gajian (jumlah tetap atau persen, lewat simulasi BALEPAYDAY), terjadwal (harian, mingguan, bulanan, dengan tombol simulasi), dan manual. Ada batas bulanan, tujuan tabungan, izin tabungan sebagian, jeda, pengingat yang bisa dibisukan, dan riwayat. Tabungan otomatis tidak aktif sebelum pengguna menyetujui secara eksplisit, dan persetujuan bisa dicabut.

**NDADI (Impianmu Boleh Berubah).** Pengguna membuat banyak impian dari sembilan kategori, mengubah target, menambah atau menarik dana (untuk impian fleksibel), menjeda, memindahkan tujuan WUWUH, dan melihat riwayat serta perkiraan. Bagian "Jelajahi Pilihan Finansialmu" menampilkan produk BTN sebagai pilihan opsional tanpa angka bunga, biaya, atau keputusan persetujuan karangan. Produk yang terbatas butuh persetujuan terpisah dan tidak ada impian yang otomatis menjadi deposito, investasi, pinjaman, atau KPR.

## Rumus mesin tabungan

Setelah transaksi yang memenuhi syarat berstatus berhasil:

```
saldo_setelah_bayar = saldo_sebelum_bayar - pembayaran
surplus             = max(0, saldo_setelah_bayar - saldo_minimum_SANGU)
tabungan_aktual     = min(tabungan_diminta, sisa_batas_bulanan, surplus)
```

Jika izin tabungan sebagian mati dan jumlah penuh tidak bisa ditabung, tabungan dilewati. Saldo minimum dan sisa batas dicek ulang tepat sebelum setiap tabungan. Pembayaran yang sudah berhasil tidak pernah dibatalkan hanya karena tabungan gagal.

Aturan keamanan transaksi: transaksi tertunda dan gagal tidak memicu tabungan. Setiap transaksi hanya boleh menghasilkan satu tabungan (kunci anti-ganda). Transaksi yang dibalik mengembalikan pembayaran dan tabungan terkait satu kali saja. Saldo, riwayat, progres NDADI, notifikasi, dan total bulanan selalu diperbarui bersama lewat satu fungsi yang sama.

## Alur untuk juri

1. Di layar masuk, tekan "Masuk sebagai Pengguna Demo".
2. Buka SANGU dari beranda dan atur saldo minimum.
3. Buka NDADI dan buat impian baru.
4. Buka WUWUH, setujui tabungan otomatis, lalu aktifkan pembulatan.
5. Buka QRIS, tekan "Simulasi pindai (demo)", dan bayar. Lihat ringkasan surplus sebelum membayar dan hasil tabungan sesudahnya.
6. Lihat progres NDADI dan "Perjalanan Sagungmu" untuk tinjauan kebiasaan bulanan.
7. Untuk transaksi kedua yang tabungannya dilewati, buka Profil, lalu "Pengaturan demo SAGUNG", dan jalankan skenario C.

## Pengaturan demo

Buka Profil, lalu "Pengaturan demo SAGUNG". Di sana juri dapat:

- Memilih hasil pembayaran QRIS berikutnya: berhasil, tertunda, gagal, dibalik, atau saldo tidak cukup.
- Memaksa jumlah tabungan yang diminta.
- Menjalankan skenario wajib: saldo Rp1.200.000, bayar Rp300.000, saldo minimum Rp750.000, tabungan diminta Rp200.000. Skenario A memberi izin sebagian dan menabung Rp150.000 (saldo akhir Rp750.000). Skenario B tanpa izin sebagian dan tabungan Rp0, dengan pesan bahwa tabungan dilewati untuk menjaga saldo kebutuhan harian.
- Menguji saldo dekat saldo minimum, batas bulanan hampir habis, menyelesaikan pembayaran tertunda, membalikkan pembayaran, dan simulasi gaji masuk.
- Mengganti persona: Navigator, Starter, Builder, atau Established Customer. Semuanya memakai mekanisme yang sama dan hanya berbeda pada impian dan preferensi awal.
- Mereset seluruh data demo.

Kata sandi demo adalah `bale123`, PIN demo `123456`, dan kode OTP boleh angka enam digit apa saja. Tidak ada kredensial asli yang diminta atau disimpan.

## Penyimpanan data

Data fiktif disimpan di `localStorage` dengan kunci `sagung_demo_v1`, sehingga status prototipe balé sebelumnya (kunci `bale_demo_v4`) tidak tertimpa. Tombol "Reset data demo" di Profil menghapus data SAGUNG dan mengembalikannya ke awal.

## Aksesibilitas dan tampilan

Prototipe mempertahankan bingkai ponsel, navigasi bawah (Beranda, Rekening, Transfer, QRIS, Profil), tombol QRIS merah, mode malam, Mode Sederhana, dan pengaturan ukuran huruf. Tombol ikon punya label, dialog bisa ditutup dengan Escape, dan tata letak diuji tanpa gulir horizontal pada lebar 360 piksel.

## Batasan

- Hanya pembayaran QRIS yang memicu tabungan pembulatan. Transfer, top up, dan tagihan tetap berjalan seperti prototipe balé.
- Deskripsi produk BTN bersifat umum dan hanya untuk simulasi. Ketentuan resmi perlu dikonfirmasi kepada BTN.
- Prototipe ini tidak menggantikan sistem inti perbankan, kepatuhan, atau persetujuan regulator.
