# Interior Portfolio

Landing page portofolio interior yang menampilkan foto proyek berdasarkan kategori, momen pengerjaan, dan ajakan untuk mulai berdiskusi. Latar belakang memakai gradasi CSS bernuansa putih tulang dan taupe; foto interior tetap menjadi fokus.

> **Status:** Home, hero, galeri per kategori, CTA WhatsApp, dan latar gradasi CSS sudah terpasang. Preview latar tersedia di `/bg`.

## Tujuan dan pengalaman

- Menampilkan foto proyek dalam galeri horizontal per kategori: kitchen set, kamar set, ruang keluarga, backdrop TV, lemari, kabinet bawah tangga, wastafel/WC, dan momen pengerjaan.
- Menampilkan dokumentasi proses pemasangan sebagai bagian “Momen Pengerjaan”.
- Mengarahkan pengunjung ke CTA WhatsApp **“Mulai Diskusi”** atau **“Mari diskusi di WhatsApp”**.
- Menjaga foto sebagai konten utama; latar gradasi CSS berada di belakang konten dan mengikuti ukuran viewport.
- Menyediakan transisi CSS yang ringan dan menghormati preferensi reduced motion.

## Arah visual dan warna

Gunakan tema terang agar foto interior tetap menjadi fokus, dengan aksen kayu dan warna gelap untuk kontras.

| Peran | Warna | Penggunaan |
| --- | --- | --- |
| Ivory | `#F5F1E8` | Latar utama dan area konten |
| Sand | `#D8C6AE` | Panel kategori dan permukaan lembut |
| Walnut | `#6B4F3A` | Aksen kayu dan detail hangat |
| Charcoal | `#252525` | Teks utama, navigasi, dan tombol |
| Muted gold | `#B99A70` | Aksen kecil, garis, dan indikator |
| Mist blue | `#DCE7EA` | Langit/awan pada bagian pembuka |

Sebagai panduan, gunakan kira-kira **70% warna terang, 20% sand/kayu, dan 10% aksen gelap atau emas**. Gradasi latar menggunakan putih tulang di bagian tengah dan taupe yang lebih gelap di tepi atas serta bawah.

## Latar dan transisi

- `Bg.tsx` dan `Bg.css` menyediakan latar gradasi CSS tanpa Canvas atau dependensi 3D. Komponen ini digunakan di Home dan About; route `/bg` disediakan untuk preview.
- `ScrollCloudScene` menyediakan foto dan pengantar setelah hero; `CloudTransition` memberi label kategori berikutnya.
- Latar halaman tetap di belakang konten agar foto dan teks mudah dibaca.
- Kartu foto memakai transformasi perspektif CSS saat bagian masuk viewport. Galeri horizontal mendukung scroll sentuh dan tombol geser.
- Gunakan CSS responsif untuk layar kecil dan hormati `prefers-reduced-motion` pada transisi CSS.
- CTA WhatsApp menggunakan nomor bisnis dari `src/config/contact.ts`.

## Pembagian tanggung jawab file

Setiap folder kategori memiliki TSX dan CSS sendiri untuk data foto serta karakter animasinya. `CategoryGallery` menangani tata letak bersama.

```text
src/
  App.tsx
  Bg.tsx                           # Latar gradasi CSS
  Bg.css
  config/
    contact.ts                    # Nomor dan pesan awal WhatsApp
  pages/
    Home.tsx                      # Menyusun hero, latar, galeri, dan footer
    Home.css
  components/
    atmosphere/
      ScrollCloudScene.tsx        # Foto pengantar setelah hero
      CloudTransition.tsx         # Penanda kategori berikutnya
    gallery/
      CategoryGallery.tsx         # Galeri horizontal yang digunakan ulang
    hero/
      HeroSection.tsx
      HeroSection.css
  features/galleries/
    kitchen-set/
      index.tsx                   # Memetakan foto public/kitchen-set
      styles.css                  # Warna dan animasi khusus kategori
    kamar-set/
    ruang-keluarga/
    lemari/
    kabinet-bawah-tangga/
    backdrop-tv/
    wastafel-wc/
    momen-pengerjaan/
```

### Prinsip implementasi

- `Home.tsx` menyusun urutan; tiap `features/galleries/<kategori>/index.tsx` menentukan judul dan daftar foto.
- CSS kategori mengatur aksen dan gerakan masuk yang berbeda. Perubahan galeri bersama ada di `CategoryGallery.css`.
- `Bg.tsx` adalah satu-satunya latar global; halaman menggunakannya sebagai lapisan di belakang konten.
- `ScrollCloudScene` dan `CloudTransition` menggunakan CSS dan tidak membuat adegan 3D.
- Semua gambar tetap berada di folder kategori `public/`; `sampel-harga` tidak ditampilkan sebagai galeri interior.
- CTA WhatsApp mengambil nomor dan teks awal dari `src/config/contact.ts`.

## Foto yang tersedia

Foto sudah dikelompokkan di `public/`:

- `public/kamarset/`
- `public/kitchen-set/`
- `public/livingroom/`
- `public/lemari/`
- `public/kabinet-bawahtangga-area/`
- `public/backdrop-tv/`
- `public/wastafel-wc/`
- `public/saat-kerja/`

Pilih foto hasil jadi sebagai sorotan kategori, dan gunakan `saat-kerja` untuk menceritakan proses. Foto yang tampil sebaiknya dipilih dan diberi keterangan melalui `projects.ts`; jangan mengandalkan urutan file untuk menentukan konten.

## Teknologi

- React + TypeScript + Vite
- CSS untuk latar, gaya, layout, dan transisi antarelemen

## Menjalankan proyek

```bash
npm install
npm run dev
```

Pemeriksaan build:

```bash
npm run build
```
