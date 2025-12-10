# 🚀 Template Next.js | Food App Architecture

![GitHub last commit](https://img.shields.io/github/last-commit/ial07/template-nextjs)
![License](https://img.shields.io/github/license/ial07/template-nextjs)
![GitHub stars](https://img.shields.io/github/stars/ial07/template-nextjs?style=social)

Template Next.js modern ini dirancang untuk membangun aplikasi *Javascript* yang *scalable* dan *maintainable*. Template ini menggunakan **Next.js 16** terbaru dan mengadopsi prinsip arsitektur **Separation of Concerns (SoC)** dengan struktur berbasis fitur (Domain/Feature-based) dan lapisan UI yang bersih.

## ✨ Teknologi Utama

* **Framework:** Next.js 16 (React)
* **Styling:** Tailwind CSS
* **UI Components:** shadcn/ui
* **State Management/Data Fetching:** React Query (TanStack Query)
* **Tipe:** TypeScript

## 🎯 Arsitektur: Separation of Concerns (SoC)

Aplikasi ini menggunakan struktur berbasis fitur untuk memastikan logika bisnis, *state*, dan UI tetap terisolasi dan mudah diuji/diperbarui. Ini adalah panduan singkat struktur folder:

| Folder | Deskripsi |
| :--- | :--- |
| `app/` | Routing Next.js (Server Components). |
| `components/` | Komponen UI yang dapat digunakan kembali (*reusable*), seperti tombol, kartu, dll. (termasuk ekstensi Shadcn/ui). |
| `features/` | **Lapisan Fitur/Domain (Client-side logic).** Berisi semua logika bisnis dan *state* untuk fitur tertentu (misalnya `auth`, `users`, `detail`). |
| `lib/` | *Utility functions*, konfigurasi tema, *hooks* kustom global (misalnya `cn`, `useSmoothScroll`). |
| `types/` | Semua definisi TypeScript global untuk *entities* dan *responses*. |

## ⚙️ Persiapan dan Instalasi

Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi di lingkungan lokal Anda.

### Prasyarat

Pastikan Anda telah menginstal versi berikut pada sistem Anda:

* **Node.js:** Versi 18.x atau lebih tinggi (disarankan versi LTS).
* **npm atau yarn:** Manajer paket untuk instalasi.

### Langkah 1: Clone Repositori

Buka terminal atau *command prompt* dan *clone* repositori berikut:

```bash
git clone [https://github.com/ial07/template-nextjs.git](https://github.com/ial07/template-nextjs.git)
cd template-nextjs
````

### Langkah 2: Instal Dependensi

Instal semua paket yang diperlukan menggunakan npm atau yarn:

```bash
# Menggunakan npm
npm install

# ATAU Menggunakan yarn
yarn install
```

### Langkah 3: Konfigurasi Variabel Lingkungan

Buat file `.env.local` di *root* proyek Anda untuk menyimpan variabel lingkungan yang sensitif:

```bash
touch .env.local
```

Tambahkan variabel yang diperlukan (sesuaikan dengan kebutuhan API *backend* Anda):

```env
# Contoh Variabel Lingkungan
NEXT_PUBLIC_API_URL=http://localhost:3000/api
# Tambahkan kunci API atau kredensial database di sini
```

### Langkah 4: Jalankan Aplikasi

Setelah semua dependensi terinstal, jalankan proyek dalam mode pengembangan:

```bash
# Menggunakan npm
npm run dev

# ATAU Menggunakan yarn
yarn dev
```

Aplikasi akan berjalan di `http://localhost:3000`.

## 🛠️ Script yang Tersedia

Dalam direktori proyek, Anda dapat menjalankan:

| Script | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan aplikasi dalam mode pengembangan dengan *hot reloading*. |
| `npm run build` | Membuat *build* produksi untuk deployment. |
| `npm start` | Menjalankan *build* produksi yang sudah dibuat sebelumnya. |
| `npm run lint` | Menjalankan *linter* ESLint untuk memeriksa kualitas kode. |
| `npm run format` | Menjalankan Prettier untuk memformat kode secara otomatis. |

```
```
