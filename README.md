# Interior 3D Portfolio

Landing page portofolio interior yang menampilkan foto proyek berdasarkan kategori, momen pengerjaan, dan ajakan untuk mulai berdiskusi. Pengalaman utama dirancang seperti perjalanan visual: pengunjung mulai dari langit berawan, lalu masuk ke galeri interior saat menggulir halaman.

> **Status:** Home, hero, galeri per kategori, CTA WhatsApp, dan perjalanan scroll melalui dunia awan 3D sudah terpasang. Homepage memakai dunia awan dari `CharacterViewer` sebagai satu Canvas bersama; preview mandirinya tersedia di `/c`.

## Tujuan dan pengalaman

- Menampilkan foto proyek dalam galeri horizontal per kategori: kitchen set, kamar set, ruang keluarga, backdrop TV, lemari, kabinet bawah tangga, wastafel/WC, dan momen pengerjaan.
- Menampilkan dokumentasi proses pemasangan sebagai bagian “Momen Pengerjaan”.
- Mengarahkan pengunjung ke CTA WhatsApp **“Mulai Diskusi”** atau **“Mari diskusi di WhatsApp”**.
- Mengawali perjalanan dari hero, lalu menggerakkan viewport menembus awan saat scroll dan berhenti di tiap galeri kategori.
- Menjaga foto sebagai konten utama; foto tetap berupa galeri 2D, dengan dunia awan 3D sebagai latar dan transisi antarview.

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

Sebagai panduan, gunakan kira-kira **70% warna terang, 20% sand/kayu, dan 10% aksen gelap atau emas**. Warna langit berawan pada hero bertransisi menuju ivory dan walnut saat cerita visual masuk ke bagian interior.

## Arah Three.js dan transisi

Three.js melalui React Three Fiber menampilkan dunia awan 3D dari `src/CharacterViewer.tsx`. Di homepage, satu Canvas bersama mengikuti posisi galeri dan menggerakkan kamera di antara titik berhenti kategori. Paket `three`, `@react-three/fiber`, dan `@react-three/drei` sudah ada di dependensi proyek.

- Homepage hanya memakai awan 3D dari `CharacterViewer`; jangan menambahkan Canvas atau awan CSS terpisah di tiap galeri/transisi.
- `CloudJourneyScene` mengukur posisi galeri dan menggerakkan kamera melalui dunia awan saat pengunjung scroll. Kamera berhenti di setiap kategori.
- `ScrollCloudScene` menyediakan foto dan pengantar setelah hero; `CloudTransition` memberi label kategori berikutnya. Keduanya menampilkan dunia awan bersama di belakangnya.
- Latar galeri sedikit transparan agar dunia awan tetap terlihat tanpa mengurangi keterbacaan foto dan teks.
- Kartu foto memakai transformasi perspektif CSS saat bagian masuk viewport. Galeri horizontal mendukung scroll sentuh dan tombol geser.
- Foto tetap 2D. Adegan model interior yang dapat dijelajahi bisa ditambahkan sebagai tahap terpisah.
- Gunakan CSS responsif untuk layar kecil dan hormati `prefers-reduced-motion` pada transisi CSS.
- CTA WhatsApp menggunakan nomor bisnis dari `src/config/contact.ts`.

## Pembagian tanggung jawab file

Setiap folder kategori memiliki TSX dan CSS sendiri untuk data foto serta karakter animasinya. `CategoryGallery` menangani tata letak bersama.

```text
src/
  App.tsx
  CharacterViewer.tsx              # Dunia awan 3D dan preview mandiri di /c
  config/
    contact.ts                    # Nomor dan pesan awal WhatsApp
  pages/
    Home.tsx                      # Menyusun hero, dunia awan, galeri, dan footer
    Home.css
  components/
    atmosphere/
      CloudJourneyScene.tsx       # Canvas bersama dan kamera yang mengikuti scroll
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
- `CloudJourneyScene.tsx` menggunakan `CloudWorld` dari `CharacterViewer.tsx`; homepage hanya membuat satu Canvas awan.
- `ScrollCloudScene` dan `CloudTransition` tidak membuat awan sendiri, sehingga transisi tetap konsisten dengan dunia 3D yang sama.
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
- Three.js melalui React Three Fiber dan Drei
- CSS untuk gaya, layout, dan transisi antarelemen

## Menjalankan proyek

```bash
npm install
npm run dev
```

Pemeriksaan build:

```bash
npm run build
```
