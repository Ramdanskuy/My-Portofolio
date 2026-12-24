# Portofolio Muhammad Ramdan

Website portofolio bergaya komik, berisi profil, keahlian, proyek, dan sertifikat saya. Tersedia dalam bahasa Indonesia dan Inggris.

**[Buka situs](https://ramdanskuy.github.io/My-Portofolio/)**

![Halaman beranda portofolio](docs/cover.webp)

## Fitur

- **Dua bahasa.** Pilihan pengunjung disimpan di browser.
- **Animasi mengikuti guliran dan kursor,** dibuat dengan GSAP, ScrollTrigger, dan Draggable.
- **Mode tenang.** Jika pengunjung memilih "kurangi gerakan" di perangkatnya, animasi dikurangi.

## Teknologi

HTML, JavaScript, Tailwind CSS 4, dan GSAP. Situs berjalan di GitHub Pages.

## Menjalankan di komputer sendiri

```bash
git clone https://github.com/Ramdanskuy/My-Portofolio.git
```

Buka `index.html` di browser. Untuk mengubah gaya, butuh Node.js dan npm:

```bash
cd My-Portofolio
npm install
npm run dev
```

Perintah itu memantau perubahan dan menulis ulang `output.css`. Sebelum commit, jalankan `npm run build` untuk versi ringkasnya.

## Struktur

| File | Isi |
| :-- | :-- |
| `index.html` | Isi halaman. Teks Inggris ditulis di atribut `data-en` |
| `input.css` | Sumber gaya. Jangan mengubah `output.css` secara langsung |
| `js/main.js` | Menu, formulir kontak, dan animasi |
| `js/lang.js` | Pilihan bahasa |

## Kontak

Lewat [formulir di situs](https://ramdanskuy.github.io/My-Portofolio/#contact) atau [GitHub](https://github.com/Ramdanskuy).
