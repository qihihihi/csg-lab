# CSG Lab — Context Sensitive Grammar

Website pembelajaran interaktif untuk materi Context Sensitive Grammar (CSG) dan Linear Bounded Automaton (LBA).

## Struktur project

```text
CSG_Lab_Source/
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


## Fitur

- Tema skeuomorphism dengan warna biru.
- Dark mode dan light mode; preferensi tema tersimpan di browser.
- Animasi pembuka aturan produksi CSG.
- Video pembelajaran Google Drive tetap.
- Materi CSG dan hierarki Chomsky.
- Contoh bahasa `a^n b^n c^n` dan Copy Language.
- Simulasi derivasi dan Linear Bounded Automaton.
- Kuis interaktif.

