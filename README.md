# 👨‍🎓 Website Profil & Portofolio Mahasiswa — React Component-Based UI

Aplikasi web profil dan portofolio mahasiswa interaktif yang dibangun menggunakan **React 18, Vite, TypeScript (JSX/TSX), dan Responsive CSS** dengan menerapkan arsitektur **Component-Based UI Development**.

---

## 📋 Pemenuhan Ketentuan Tugas

### 1. Menggunakan React & Vite (Minimal 5 Komponen Terpisah + Reusable Components)
Proyek ini memecah antarmuka menjadi **9 komponen React terpisah** di dalam folder `src/components/`:

| No | Nama Komponen | File | Jenis Komponen | Fungsi Utama |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `Badge` | `src/components/Badge.tsx` | **Reusable Component** | Menampilkan label status, NIM, kategori proyek, dan level keahlian dengan variasi warna (`variant`). |
| 2 | `StatCard` | `src/components/StatCard.tsx` | **Reusable Component** | Menampilkan kartu statistik ringkasan (Total Proyek, Proyek Selesai, Jumlah Skill, IPK). |
| 3 | `SectionHeader` | `src/components/SectionHeader.tsx` | **Reusable Component** | Menampilkan judul seksi, badge kategori seksi, subjudul, dan tombol aksi secara konsisten. |
| 4 | `ProjectCard` | `src/components/ProjectCard.tsx` | **Reusable Component** | Menampilkan kartu setiap item proyek portofolio beserta tombol aksi interaktif. |
| 5 | `Navbar` | `src/components/Navbar.tsx` | Layout & Navigation | Menampilkan Nama & NIM mahasiswa, menu navigasi, tautan Aplikasi React, dan tombol Dark/Light Mode. |
| 6 | `HeroProfile` | `src/components/HeroProfile.tsx` | Feature Component | Menampilkan profil utama mahasiswa, toggle tampil/sembunyikan biodata lengkap, dan form edit Nama & NIM. |
| 7 | `ProjectForm` | `src/components/ProjectForm.tsx` | Feature Component | Formulir interaktif untuk menambahkan proyek portofolio baru beserta validasi input. |
| 8 | `SkillSection` | `src/components/SkillSection.tsx` | Feature Component | Menampilkan daftar keahlian mahasiswa dengan filter kategori, tambah skill, dan hapus skill. |
| 9 | `Footer` | `src/components/Footer.tsx` | Layout Component | Menampilkan identitas Nama & NIM mahasiswa, tautan GitHub, link Aplikasi React, dan tombol Reset Data. |

---

### 2. Penerapan Konsep React

| Konsep React | Lokasi File | Penjelasan Implementasi |
| :--- | :--- | :--- |
| **Components** | `src/components/*.tsx`, `src/App.tsx` | Memecah tampilan menjadi 9 komponen modular dan terpisah di file berbeda. |
| **Props** | Seluruh komponen di `src/components/` | Mengirim data (`profile`, `project`, `skills`, `label`, `variant`, `value`) dan callback function dari parent (`App.tsx`) ke child component. |
| **State (`useState`)** | `src/App.tsx`, `HeroProfile.tsx`, `ProjectCard.tsx`, `ProjectForm.tsx`, `SkillSection.tsx` | Mengelola data dinamis: profil/NIM mahasiswa, daftar proyek, daftar keahlian, kata kunci pencarian, filter kategori/status, visibilitas detail biodata, dan mode gelap/terang. |
| **Event Handling** | Seluruh komponen interaktif | Menangani `onClick` (tombol tambah, hapus, ubah status, filter, navigasi), `onChange` (input pencarian, select filter, form input), dan `onSubmit` (simpan proyek, simpan profil/NIM, tambah skill). |
| **Conditional Rendering** | `HeroProfile.tsx`, `ProjectCard.tsx`, `App.tsx`, `SkillSection.tsx` | Menampilkan/menyembunyikan biodata lengkap (`showDetailBio && ...`), form tambah proyek (`showAddProjectForm && ...`), rincian fitur proyek (`showHighlights && ...`), serta *Empty State* ketika hasil filter kosong. |
| **List Rendering** | `App.tsx`, `ProjectCard.tsx`, `SkillSection.tsx`, `Navbar.tsx` | Merender array menggunakan `.map()` dan prop `key` unik untuk daftar proyek (`filteredProjects`), kartu statistik (`statCards`), tech stack (`project.techStack`), dan daftar keahlian (`filteredSkills`). |

---

### 3. Fitur Interaktif (6 Fitur Interaktif)

1. **Menambahkan Data**: Menambahkan proyek portofolio baru melalui `ProjectForm` dan menambahkan keahlian baru di `SkillSection`.
2. **Menghapus Data**: Menghapus proyek portofolio atau item keahlian dari daftar disertai konfirmasi.
3. **Mencari & Memfilter Data**: Mencari proyek secara *real-time* berdasarkan kata kunci (judul, deskripsi, teknologi) serta memfilter berdasarkan Kategori (`Semua`, `Web App`, `UI/UX`, `Mobile`, `Backend`), Status (`Selesai`, `Dalam Pengembangan`), dan Proyek Unggulan (`⭐`).
4. **Mengubah Status Data**: Mengubah status proyek antara `Selesai` dan `Dalam Pengembangan`, serta menandai/menghapus tanda Proyek Unggulan (`★` / `☆`).
5. **Menampilkan atau Menyembunyikan Informasi**: Tombol *toggle* untuk menampilkan/menyembunyikan informasi biodata akademik lengkap di `HeroProfile`, rincian fitur pada tiap `ProjectCard`, serta membuka/menutup form tambah proyek.
6. **Edit Nama & NIM Mahasiswa + Dark/Light Mode**: Mengubah Nama, NIM, Program Studi, dan URL Aplikasi React secara langsung dari antarmuka (tersimpan otomatis di `LocalStorage`).

---

## 🚀 Cara Menjalankan & Build Proyek

```bash
# 1. Masuk ke direktori proyek
cd portofolio-mahasiswa-app

# 2. Instal seluruh dependencies
npm install

# 3. Jalankan development server
npm run dev

# 4. Build untuk publikasi / hosting produksi (menghasilkan folder dist/)
npm run build
```

---

## 🌐 Panduan Publikasi ke Website Pribadi

1. Jalankan perintah `npm run build` hingga menghasilkan folder **`dist/`**.
2. Unggah isi folder **`dist/`** ke hosting website pribadi Anda (misalnya ke subfolder `public_html/portofolio/` atau `public_html/react-app/`).
3. Karena `vite.config.ts` sudah dikonfigurasi menggunakan `base: './'` dan dilengkapi `public/.htaccess`, aplikasi React dapat berjalan lancar di domain utama maupun di dalam subfolder website pribadi.
4. Pada halaman utama website pribadi Anda, tambahkan tautan (link) menuju aplikasi React ini, contohnya:

```html
<a href="/portofolio/" target="_blank" rel="noopener noreferrer">
  🚀 Buka Aplikasi React — Portofolio Mahasiswa (Tubagus Rofiudin)
</a>
```
