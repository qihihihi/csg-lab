# CSG Lab — Context Sensitive Grammar

Website pembelajaran interaktif untuk materi Context Sensitive Grammar (CSG) dan Linear Bounded Automaton (LBA).

## Struktur project

```text
CSG_Lab_Git_Source/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── main.js
├── README.md
└── .gitignore
```

## Menjalankan secara lokal

Project ini adalah website statis HTML, CSS, dan JavaScript. Tidak membutuhkan `npm install`.

Cara paling mudah:
1. Buka folder project di VS Code.
2. Buka `index.html` menggunakan Live Server.

Atau jalankan server Python dari folder project:

```bash
python -m http.server 5500
```

Lalu buka `http://localhost:5500`.

## Video pembelajaran

Video Google Drive sudah ditetapkan langsung pada `index.html` dan tidak dapat diganti dari antarmuka website.

```html
<iframe
  src="https://drive.google.com/file/d/1HsaN9l-_mSAE4uImVQz4oBK2XROFlT0-/preview"
  title="Video pembelajaran Context Sensitive Grammar"
  allow="autoplay"
  allowfullscreen
  loading="lazy">
</iframe>
```

Agar dapat diputar oleh pengunjung, izin berbagi file Google Drive harus disetel ke **Anyone with the link — Viewer**. Jika pemutar tertanam tidak didukung oleh browser atau Drive membatasi akses, tersedia tautan fallback untuk membuka video langsung di Google Drive.

## Fitur

- Tema skeuomorphism dengan warna biru.
- Dark mode dan light mode; preferensi tema tersimpan di browser.
- Animasi pembuka aturan produksi CSG.
- Video pembelajaran Google Drive tetap.
- Materi CSG dan hierarki Chomsky.
- Contoh bahasa `a^n b^n c^n` dan Copy Language.
- Simulasi derivasi dan Linear Bounded Automaton.
- Kuis interaktif.

## Push ke GitHub

Jalankan perintah berikut dari folder yang berisi `index.html`:

```bash
git init
git add .
git commit -m "Initial commit: CSG Lab learning website"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

Ganti URL remote dengan URL repository GitHub milikmu.

## Deploy ke Vercel

Import repository GitHub ke Vercel. Karena ini website statis:
- Framework preset: **Other**
- Build command: kosongkan
- Output directory: `.`
- Root directory: `/`

Tidak diperlukan perintah build.


## Pembaruan layout (fix label bertumpuk)
Label dekoratif “KONTEKS KIRI” dan “KONTEKS KANAN” sudah dihapus langsung dari HTML,
bukan hanya disembunyikan pada ukuran layar tertentu. CSS juga memiliki aturan pengaman
`display: none !important` agar label lama tidak menutupi judul.

Setelah mengganti file di hosting, lakukan hard refresh:
- Windows: `Ctrl + F5`
- Chrome DevTools: klik kanan tombol reload > Empty Cache and Hard Reload

Pastikan file `index.html` dan `assets/css/styles.css` dari ZIP terbaru berada pada folder/repository yang sama.
