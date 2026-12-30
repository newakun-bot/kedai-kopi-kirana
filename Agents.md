# PRD: Website Coffee Kirana

| Atribut | Isi |
|---|---|
| Versi | 1.1 (draf) |
| Tanggal | 26 Desember 2026 |
| Pemilik dokumen | Team Leader |
| Status | Menunggu data dari pemilik kedai (lihat bagian 12) |

Nama dan logo mengikuti materi Coffee Kirana. Nomor WhatsApp dan alamat masih placeholder.

## 1. Ringkasan

Website satu halaman untuk mengiklankan kopi, menunjukkan lokasi kedai, dan mengarahkan pemesanan ke WhatsApp. Dibangun dengan HTML, CSS, dan JavaScript native, tanpa framework, database, atau backend.

**Masalah:** calon pelanggan perlu satu tautan yang menjawab tiga hal: kopi apa yang dijual, di mana kedainya, dan bagaimana memesannya.

## 2. Tujuan dan ukuran keberhasilan

| Tujuan | Ukuran |
|---|---|
| Pemesanan mudah | Dari halaman ke chat WhatsApp cukup 1 ketukan |
| Kedai mudah ditemukan | Rute Google Maps terbuka dalam 1 ketukan |
| Cepat di ponsel | LCP ≤ 2,5 dtk, INP ≤ 200 ms, CLS ≤ 0,1 |
| Mudah dirawat | Ganti harga atau menu cukup dengan menyunting `index.html` |

## 3. Ruang lingkup

**Masuk v1:** hero (logo, slogan, tombol pesan), menu unggulan, cerita singkat, lokasi dan jam buka, footer.

**Tidak masuk v1:** database, login, keranjang, pembayaran online, panel admin, stok real-time, blog.

## 4. Pengguna

| Pengguna | Kebutuhan |
|---|---|
| Orang di sekitar kedai | Melihat harga lalu memesan |
| Pengunjung baru | Mencari alamat, rute, dan jam buka |
| Pemilik kedai | Menerima pesanan di WhatsApp dengan format yang jelas |

## 5. Struktur halaman

| Urutan | Bagian | Isi |
|---|---|---|
| 1 | Header | Logo, tautan Menu dan Lokasi, tombol Pesan |
| 2 | Hero | Judul "Lagi butuh fokus atau cuma mau ngobrol santai?", pendukung "Coffee Kirana siap nemenin dari tegukan pertama.", foto kopi asli, tombol "Pesan via WhatsApp" |
| 3 | Menu unggulan | 4–8 produk: nama, deskripsi 1 baris, harga, tombol pesan |
| 4 | Jeda | "Tugas numpuk, kerjaan antre? Tarik napas dulu, buka Coffee Kirana-mu." ditambah asal biji dan cara seduh, maksimal 3 kalimat |
| 5 | Lokasi | Alamat, jam buka, peta, tombol "Buka rute" |
| 6 | Footer | Nomor WhatsApp, media sosial, tahun |

Di ponsel, tombol pesan menempel di bagian bawah layar tanpa menutupi konten.

## 6. Kebutuhan fungsional

| ID | Kebutuhan | Kriteria penerimaan |
|---|---|---|
| F-01 | Pesan umum | Membuka WhatsApp ke nomor kedai dengan pesan terisi |
| F-02 | Pesan per produk | Pesan terisi memuat nama produk yang dipilih |
| F-03 | Tanpa JavaScript | Semua tombol pesan dan rute tetap berfungsi |
| F-04 | Peta | Iframe Google Maps dimuat dengan `loading="lazy"` |
| F-05 | Rute | Tautan membuka Google Maps pada titik kedai |
| F-06 | Responsif | Tidak ada scroll horizontal mulai lebar 320 px |

### Alur pemesanan

1. Pengunjung mengetuk tombol pesan.
2. WhatsApp atau WhatsApp Web terbuka dengan pesan terisi.
3. Pengunjung melengkapi jumlah, lalu menekan kirim.
4. Kedai mengonfirmasi pesanan dan pembayaran lewat chat.

Format tautan: nomor internasional tanpa `+`, angka 0 di depan, spasi, atau strip. Nomor `0812...` ditulis `62812...`. Teks pesan harus di-URL-encode.

```html
<!-- Pesan: "Halo Coffee Kirana, saya mau pesan Es Kopi Susu. Jumlah: " -->
<a class="btn-order"
   href="https://wa.me/62XXXXXXXXXXX?text=Halo%20Coffee%20Kirana%2C%20saya%20mau%20pesan%20Es%20Kopi%20Susu.%20Jumlah%3A%20">
  Pesan Es Kopi Susu
</a>
```

Tautan rute:

```text
https://www.google.com/maps/search/?api=1&query=LATITUDE,LONGITUDE
```

## 7. Desain

### Arah visual

Hangat dan lugas, seperti papan menu kedai. Foto produk asli, tata letak rata kiri, dan daftar menu bergaya daftar harga (bukan deretan kartu seragam).

**Hindari (AI slop):**

- gradasi ungu atau biru, glassmorphism, efek glow
- ilustrasi atau foto kopi buatan AI
- emoji sebagai ikon
- tiga kartu "fitur unggulan" berikon
- kalimat kosong seperti "Rasakan pengalaman kopi tak terlupakan"
- testimoni atau angka pelanggan karangan
- animasi muncul di setiap bagian

### Warna

Hijau dan emas diambil dari logo (sampel dari file JPEG, konfirmasi dengan file master). Cokelat dan hitam kopi menjadi warna pendukung.

| Token | Hex | Pemakaian |
|---|---|---|
| `--hijau` | `#193624` | Warna utama: judul, tombol, latar gelap |
| `--emas` | `#CEAD68` | Ornamen dan aksen di latar gelap |
| `--krem` | `#F4F0E5` | Latar utama |
| `--cokelat` | `#4B2E1F` | Bagian menu dan footer |
| `--espresso` | `#17110D` | Teks isi |

| Kombinasi teks / latar | Rasio kontras | Keputusan |
|---|---|---|
| Hijau / Krem | 11,57 : 1 | Aman |
| Krem / Cokelat | 10,79 : 1 | Aman |
| Emas / Hijau | 6,15 : 1 | Aman |
| Emas / Cokelat | 5,73 : 1 | Aman |
| Emas / Krem | 1,88 : 1 | Dilarang untuk teks dan ikon penting |

### Logo dan ornamen

- Latar logo: krem.
- Di latar gelap, perlu versi logo terang dari desainer.
- Bintang empat sudut dipakai sebagai pemisah bagian.
- Ornamen daun kopi hanya di hero.

### Tipografi

**Rekomendasi:** `Playfair Display` untuk judul dan `Source Sans 3` untuk isi, mendekati gaya huruf pada materi promosi. Font asli materi perlu dikonfirmasi ke desainernya.

**Alternatif:** `Poppins` untuk semua teks.

Nama "COFFEE KIRANA" memakai gambar logo, bukan diketik ulang. Maksimal 3 file font `.woff2`, disimpan di server sendiri, dengan `font-display: swap`.

## 8. Teknologi

| Area | Pilihan |
|---|---|
| Markup | HTML semantik |
| Gaya | CSS native: custom properties, nesting, `clamp()`, Grid, container queries |
| Skrip | JavaScript ES modules, hanya bila perlu |
| Gambar | AVIF dengan cadangan WebP, atribut `width` dan `height` wajib |
| Logo | SVG |
| Hosting | Hosting statis dengan HTTPS (Cloudflare, Netlify, atau GitHub Pages) |

Tidak memakai jQuery, Bootstrap, atau proses build.

**Dukungan browser:** fitur inti harus berstatus Baseline. Fitur yang baru tersedia hanya boleh sebagai tambahan yang tidak merusak halaman bila tidak didukung.

**Verifikasi dokumentasi:** Context7 belum terhubung saat PRD ini dibuat, jadi belum dipakai. Sebelum coding, developer mengecek ulang API dan fitur CSS lewat Context7 atau MDN. Context7 berguna untuk dokumentasi library; status dukungan browser tetap dicek di MDN atau Baseline.

### Struktur folder

```text
kedai-kopi/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js        # opsional
├── assets/
│   ├── logo.svg
│   ├── fonts/
│   └── img/
├── favicon.svg
└── robots.txt
```

## 9. Kebutuhan non-fungsional

- **Aksesibilitas:** WCAG 2.2 AA, navigasi keyboard, fokus terlihat, `alt` pada gambar, area sentuh minimal 44 × 44 px (standar tim).
- **SEO lokal:** `title`, meta description, Open Graph, dan data terstruktur JSON-LD `CafeOrCoffeeShop` (alamat, koordinat, jam buka).
- **Performa:** total muatan awal di bawah 500 KB, di luar peta.
- **Privasi:** tidak ada formulir atau penyimpanan data pribadi di website.

## 10. Tim dan pembagian tugas

| Urutan | Tugas | Penanggung jawab | Selesai bila |
|---|---|---|---|
| 1 | Kumpulkan data dan aset | Team Leader | Semua item bagian 12 lengkap |
| 2 | Wireframe dan desain mobile | UI/UX Designer | Disetujui pemilik |
| 3 | Implementasi | Frontend Developer | F-01 sampai F-06 terpenuhi |
| 4 | Pengujian | QA | Lolos daftar di bagian 11 |
| 5 | Rilis dan serah terima | Developer + Team Leader | Online, pemilik bisa mengganti harga |

## 11. Definition of Done

- [ ] Semua tombol WhatsApp diuji di Android, iPhone, dan desktop
- [ ] Nomor, alamat, jam, dan harga dikonfirmasi pemilik
- [ ] Diuji di Chrome, Safari, Firefox, dan Edge
- [ ] Lighthouse mobile ≥ 90 untuk Performance, Accessibility, dan SEO
- [ ] Tidak ada placeholder yang tersisa

## 12. Data yang dibutuhkan dari pemilik

- [x] Nama kedai: Coffee Kirana
- [ ] File master logo (SVG atau PNG transparan); yang diterima baru JPEG
- [ ] Konfirmasi slogan resmi
- [ ] Nomor WhatsApp pemesanan
- [ ] Tautan Google Maps (menyusul)
- [ ] Jam buka
- [ ] Daftar menu dan harga
- [ ] Foto produk dan kedai
- [ ] Akun media sosial dan nama domain (bila ada)

## 13. Risiko

| Risiko | Mitigasi |
|---|---|
| Harga di website usang | Tunjuk satu orang untuk memperbarui setiap ada perubahan |
| Pesanan masuk di luar jam buka | Cantumkan jam buka dan aktifkan pesan otomatis di WhatsApp Business |
| Nomor WhatsApp berganti | Cari dan ganti semua tautan `wa.me`, lalu uji ulang |
| Peta memperlambat halaman | Muat secara lazy dan sediakan tombol rute |

## 14. Referensi

- [WhatsApp: How to use click to chat](https://faq.whatsapp.com/5913398998672934/)
- [web.dev: Baseline](https://web.dev/baseline)
