# portoila

Web portofolio pribadi **Adila Putri Anjani (diloo / @ongiilaa)**. Situs statis yang menampilkan profil singkat, daftar proyek pilihan dari GitHub, dan form kontak.

## Fitur
- **Profil** — perkenalan singkat dan tautan ke GitHub.
- **Proyek Pilihan** — kartu proyek yang bisa diklik untuk membuka panel detail (slide-over) berisi penjelasan singkat, screenshot hasil/output, dan tautan ke repositori GitHub.
- **Kontak** — form yang membuka aplikasi email (`mailto:`) untuk mengirim pesan.
- **Desain** — tema navy & putih dengan tekstur denim tipis, responsif (mobile & desktop), tanpa framework build.

## Proyek yang Ditampilkan
| Proyek | Stack | Deskripsi singkat |
|---|---|---|
| [UI-UMKM-MAHASISWA](https://github.com/ongiilaa/UI-UMKM-MAHASISWA) | UI/UX | Antarmuka platform UMKM untuk mahasiswa di sekitar UIN Salatiga. |
| [ollashop](https://github.com/ongiilaa/ollashop) | Dart / Flutter | Aplikasi mobile coffee shop/olshop dengan halaman onboarding. |
| [swagger-API](https://github.com/ongiilaa/swagger-API) | Node.js / Express / Swagger | REST API CRUD data mahasiswa dengan dokumentasi Swagger UI (OpenAPI 3.0). |
| [Sqlite](https://github.com/ongiilaa/Sqlite) | C++ / SQLite | Eksplorasi implementasi database SQLite dengan C++. |
| [perkopian-new](https://github.com/ongiilaa/perkopian-new) | Web (HTML/CSS/JS) | Web katalog bertema perkopian/kafe. |

## Teknologi
- HTML, CSS, JavaScript (vanilla)
- [Tailwind CSS](https://tailwindcss.com/) (CDN) + Google Fonts (Plus Jakarta Sans)
- Deploy static di [Vercel](https://vercel.com/) (`vercel.json`)

## Struktur Folder
```text
.
├── index.html      # Halaman utama
├── style.css       # Style kustom (tema navy, tekstur denim, modal)
├── script.js       # Data proyek, modal detail, form kontak
├── bebas.png       # Foto profil
├── images/         # Screenshot hasil/output tiap proyek
├── vercel.json     # Konfigurasi Vercel
└── .gitignore
```

## Menjalankan Secara Lokal
Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Deploy ke Vercel
1. Push repo ini ke GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → import repo `portoila`.
3. Framework: **Other**, Build Command & Output Directory: kosong → **Deploy**.
4. Situs akan tersedia di `https://<nama-project>.vercel.app`.

## Kustomisasi
- **Screenshot proyek:** taruh gambar di folder `images/` lalu sesuaikan nama filenya di `script.js` (field `image` pada objek `projects`):
  - `images/ui-umkm.png`
  - `images/ollashop.png`
  - `images/swagger-api.png`
  - `images/sqlite.png`
  - `images/perkopian-new.png`
- **Email kontak:** ganti nilai `to` di `script.js` agar form `mailto:` mengarah ke email kamu.
- **Data proyek:** tambah/ubah entri pada objek `projects` di `script.js` dan kartu terkait di `index.html`.

## Author
**Adila Putri Anjani (diloo)** — [@ongiilaa](https://github.com/ongiilaa)
