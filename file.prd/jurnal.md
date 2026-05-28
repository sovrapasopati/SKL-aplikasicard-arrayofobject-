# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [M.Sovra Aludjava Pasopati]
**Kelas:** [11 B]
**Nama Proyek:** Dashboard Santri Teladan (Aplikasi Card Array of Objects)
**Link Vercel:** [-]

---

### 1. Definisi Stack & Arsitektur

* **Lingkungan Pengembangan:** ReactJS dengan Vite
* **Routing:** `react-router-dom` (Menggunakan `<Routes>` dan `<Route>` v6)
* **Styling:** CSS Murni (File eksternal `App.css` dan `SantriCard.css`)
* **Manajemen State:** `useState` (Untuk efek membalik kartu pada level komponen)
* **AI Code Editor / LLM Assistant:** [Tulis nama AI yang kamu pakai, misal: ChatGPT / Trae / Claude]

#### Alasan Pemisahan Komponen:
Saya memisahkan struktur kode menjadi komponen modular seperti `SantriList`, `SantriCard`, dan halaman `DetailPage`. Pemisahan ini ditujukan agar arsitektur kode bersih dan efisien. 

Sebagai contoh, logika visual untuk membalik kartu (`flipped`) diisolasi penuh di dalam `SantriCard.jsx`. Dengan cara ini, ketika salah satu kartu diklik untuk berputar, hanya kartu spesifik tersebut yang memicu render ulang state internalnya. Hal ini menjaga performa aplikasi tetap ringan karena tidak perlu memicu render ulang keseluruhan komponen daftar (`SantriList`) atau halaman utama (`HomePage`).

**Struktur folder `src/` milik saya:**
```text
src/
├── components/
│   ├── SantriList.jsx
│   └── SantriCard.jsx
├── data/
│   └── santriData.js
├── pages/
│   └── DetailPage.jsx
├── App.css
├── App.jsx
├── index.css
├── main.jsx
└── SantriCard.css

---

### 2. Strategi Prompting

Prompt 1 (Fokus pada Logika / State):
"Saya memiliki komponen SantriCard di React yang bisa berputar (flip) saat diklik menggunakan state 'flipped'. Di dalam kartu bagian belakang, saya ingin menambahkan tombol 'Lihat Lebih Banyak' yang akan mengarahkan user ke rute '/santri/:id' menggunakan useNavigate dari react-router-dom. Bagaimana cara mencegah agar ketika tombol tersebut diklik, kartu tidak malah berputar kembali ke depan?"

Prompt 2 (Fokus pada UI / Routing):
"Buat struktur routing di App.jsx menggunakan react-router-dom v6. Halaman utama '/' akan merender komponen HomePage yang membungkus komponen , dan halaman rute kedua '/santri/:id' akan merender DetailPage."

Hasil Evaluasi Prompt:
AI berhasil memberikan struktur routing dasar dengan tepat menggunakan sintaks v6. Namun, untuk logika navigasi di dalam kartu, AI awalnya memberikan fungsi navigasi biasa yang menyebabkan efek double-trigger (kartu berputar sekaligus berpindah halaman). Saya harus mengoreksinya dengan meminta bantuan khusus: "Gunakan event propagation untuk menghentikan klik tembus ke pembungkus luarnya." Setelah itu, AI menyarankan penambahan e.stopPropagation() yang langsung menyelesaikan masalah.

---

### 3. Log Problem Solving

Deskripsi Error / Bug:
Ketika tombol "Lihat Lebih Banyak" di bagian belakang kartu diklik, aplikasi mengalami kegagalan fungsi di mana kartu mendadak berputar kembali ke depan sejenak sebelum berpindah halaman. Hal ini membuat transisi visual navigasi terlihat patah dan tidak rapi.

Langkah Investigasi:
Saya menganalisis susunan elemen HTML (DOM) pada kartu. Komponen tombol <button className="btn-lihat-lebih"> berada di dalam pembungkus kartu utama yang memiliki pendengar klik onClick={handleFlip}. Melalui pemeriksaan console.log, saya menyadari terjadinya fenomena Event Bubbling di JavaScript, di mana setiap kali tombol diklik, event tersebut diteruskan/bocor ke elemen induknya sehingga fungsi membalik kartu ikut tereksekusi secara bersamaan.

Kolaborasi dengan AI:
Saya mengarahkan AI dengan instruksi: "Fungsi navigate(/santri/${id}) bekerja, tapi memicu fungsi onClick={handleFlip} milik induknya berjalan juga. Bagaimana cara membatasi klik tombol agar tidak bocor dan mengeksekusi fungsi di elemen pembungkusnya?"

Solusi Akhir:
Logika pemecahannya adalah dengan menyisipkan parameter event (e) ke dalam handler fungsi tombol detail, lalu mengeksekusi metode e.stopPropagation() tepat sebelum fungsi navigate dijalankan. Metode ini memotong rantai penyebaran event klik agar berhenti di tingkat tombol saja dan tidak merembet ke elemen induk visual kartu.