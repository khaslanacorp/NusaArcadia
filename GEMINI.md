# Project Context: NusaArcadia (MVP - BUDAYA GO! 2026)

> **Instruksi Wajib untuk AI Agent:** Baca dan pahami seluruh dokumen ini sebelum membuat, mengubah, atau me-refactor kode. Pastikan setiap fitur yang dibangun mematuhi arsitektur, aturan gamifikasi (anti pay-to-win), dan alur UI/UX yang telah ditetapkan.

---

## 1. Identitas & Visi Produk
- **Nama Produk:** NusaArcadia
- **Tagline:** *Main. Kenal. Lestarikan.*
- **Deskripsi:** Platform web edukasi budaya berbasis gamifikasi yang mengonversi *screen time* harian generasi muda (usia 13–30 tahun) menjadi kebiasaan belajar **10 Objek Pemajuan Kebudayaan (OPK)** (UU No. 5 Tahun 2017) serta menyalurkan apresiasi tersebut ke ekosistem ekonomi pelaku budaya lokal (**Direktori Niaga Budaya**).
- **Target Deployment MVP:** Web App responsif (*mobile-first*, *zero-install* via browser), di-host di Railway (Free Tier) untuk demonstrasi kompetisi **BUDAYA GO! 2026**.

---

## 2. Tech Stack & Arsitektur Teknis
- **Backend:** Laravel (PHP 8.2+)
- **Frontend:** React (dirender via **Inertia.js**) + Tailwind CSS
- **Database:** MySQL (Relasional)
- **Realtime Communication:** WebSocket via **Laravel Reverb** (server) & **Laravel Echo** (client) untuk fitur **Duel 1v1** (dan *Party Quiz* pasca-MVP).
- **Autentikasi:** Google OAuth (Laravel Socialite) — *"Satu akun Google untuk seluruh perjalananmu di web dan mobile"* + autentikasi standar Laravel sebagai fallback.
- **AI Integration (Arca AI):** Integrasi LLM pihak ketiga via API dengan *system prompt* yang dibatasi khusus pada topik kebudayaan Indonesia & 10 OPK, wajib menyertakan sumber rujukan, dan dibatasi **kuota 5 pertanyaan/hari** untuk akun gratis.

---

## 3. Aturan Bisnis & Mekanika Gamifikasi (CRITICAL)
1. **Prinsip Anti Pay-to-Win:**
   - Progres level, EXP, evolusi **Pusaka Satwa**, dan posisi **Leaderboard** murni ditentukan oleh akurasi dan aktivitas belajar kuis.
   - **Token Artha** TIDAK diperjualbelikan. Didapatkan dari menyelesaikan *streak* mingguan (7 hari berturut-turut = +1 Token Artha) atau alokasi keanggotaan NusaPass (+8 Token Artha). Token digunakan untuk membuka Pusaka Satwa baru (*Rarity Class* lebih tinggi) dan kustomisasi visual.
2. **10 Objek Pemajuan Kebudayaan (OPK):**
   - Setiap soal kuis, Lore Card, dan entri Direktori wajib dipetakan ke salah satu dari 10 OPK: *Tradisi Lisan, Manuskrip, Adat Istiadat, Ritus, Pengetahuan Tradisional, Teknologi Tradisional, Seni, Bahasa, Permainan Rakyat, Olahraga Tradisional*.
   - Setiap butir soal dan Lore Card wajib menyimpan atribut **Daerah Asal** dan **Sumber Rujukan** eksplisit (misal: *UU No. 5/2017, Kemenbud*).
3. **Pusaka Satwa (Maskot Berevolusi) — Ruang Lingkup MVP (3 Maskot Awal):**
   - **Sembara (Sembara Rimba):** Adaptasi celurut hantu jawa (*Crocidura umbra*) — Representasi **Jawa Barat** (OPK Tradisi Lisan & Pengetahuan Tradisional).
   - **Anoa Zirah:** Adaptasi anoa (*Bubalus depressicornis*) — Representasi **Sulawesi**.
   - **Ora Sebae:** Adaptasi komodo (*Varanus komodoensis*) — Representasi **Nusa Tenggara (NTT)**.
   - Setiap maskot memiliki **3 Tahap Evolusi** (*Tahap 1, Tahap 2, Tahap 3*) berdasarkan akumulasi EXP (misal: `340 / 900 EXP`) dan membuka **Lore Card** (misal: *Lore 2 dari 6*).
4. **Sistem Poin & EXP (Sesuai UI Mockup):**
   - **Kuis Harian (5 soal, ±3 menit):** Base `+30 EXP` + bonus akurasi/combo (hingga `+70 EXP`). Menjaga **Streak Harian**.
   - **Duel 1v1 Real-time (5 soal, 10 detik/soal):** Menang mendapat `+50 EXP` & `+25 Poin Peringkat`. Kalah tetap mendapat EXP dari jawaban benar. Terdapat fitur *Combo* beruntun (`+10 EXP`) dan *Quick Emote* (*Semangat, Mantap, Makasih, Kaget*).
5. **Kepatuhan & Etika Data:**
   - Kepatuhan pada **UU No. 27 Tahun 2022 (UU PDP)** (minimalisasi data, persetujuan orang tua/wali untuk usia 13–17 tahun).
   - Data pelaku budaya di Direktori ditampilkan atas persetujuan pemilik (*consent-based*), dengan hak cipta penuh tetap pada pelaku budaya.

---

## 4. Peta Halaman & Alur Pengguna (Berdasarkan UI/UX MVP)

### A. Publik & Autentikasi
1. **Landing Page (`/`):**
   - Hero section: *"Budaya kita, petualanganmu"* + ilustrasi 3 maskot (Sembara, Anoa Zirah, Ora Sebae).
   - Highlight fitur: 01 Kuis Harian, 02 Duel & Party Quiz, 03 Cerita & Koleksi.
   - Preview Direktori Budaya (Sanggar Tenun Gedogan Ibu Ratna) & Preview Arca AI.
   - FAQ ringkas & CTA ke Login/Daftar.
2. **Halaman Login / Register (`/login`):**
   - Opsi utama: *"Lanjutkan dengan Google"* (auto-create account jika pengguna baru).

### B. Ruang Belajar (Authenticated User - Layout Desktop Sidebar & Mobile Bottom Nav)
*Navigasi Utama:* `Beranda`, `Direktori`, `Duel`, `Koleksi`, `Arca AI`, `Party Quiz` (Preview/Locked atau Basic di MVP), serta widget *floating/sidebar* **"Ada pertanyaan? Tanya Arca AI"**.

3. **Beranda / Dashboard (`/dashboard`):**
   - **Kartu Maskot Aktif:** Menampilkan nama maskot (misal: *Sembara · Tahap 2*), Level (`Lv 7`), dan progress bar EXP menuju evolusi berikutnya (`340/900 EXP`).
   - **Misi Hari Ini:** Kartu kuis harian (judul, kategori OPK, jumlah soal, estimasi waktu, reward EXP) + tombol `Mulai kuis`.
   - **Widget Streak Harian:** Indikator nyala kunang-kunang (Senin–Minggu, misal: *Streak 5 hari*).
   - **Peringkat Minggu Ini (Mini Leaderboard):** Top 3 pengguna + link `Lihat semua`.
   - **Kartu Akses Cepat:** Duel 1v1, Koleksi Pusaka (`3 dari 12 terbuka`), Direktori, dan Tanya Arca AI.
4. **Alur Kuis Harian (`/quiz/{id}` & `/quiz/{id}/result`):**
   - **Halaman Pengerjaan Soal:** Progress bar (`Soal 2 dari 5`), badge kategori OPK, pertanyaan pilihan ganda (A, B, C, D), sumber materi (`UU No. 5/2017, Kemenbud`), tombol `Tandai untuk Arca` (untuk ditanyakan ke AI setelah kuis), dan tombol `Lanjut`.
   - **Halaman Hasil Kuis:** Skor benar (`4/5`), total EXP didapat (`+70 EXP`), update progress bar evolusi, update Streak (`Streak 6 hari`), daftar ringkasan materi yang dipelajari (*Yang kamu pelajari*), tombol `Lihat pembahasan`, `Buka koleksi`, dan `Kembali ke Beranda`.
5. **Koleksi Pusaka & Lore Card (`/collection` & `/collection/{pet_id}/lore`):**
   - **Halaman Koleksi:** Filter wilayah (*Semua, Jawa, Sulawesi, NTT*) & rarity (*Pusaka, Langka, Umum*). Grid kartu maskot (terbuka vs *Tersegel* dengan syarat buka). Bagian *Lore Terbaru*.
   - **Detail Lore Card:** Visual maskot, tahap evolusi (`Tahap 1 — Tahap 2 — Tahap 3`), narasi sejarah/ekologi daerah, kutipan hikmah, badge sumber & verifikasi kurasi, serta tombol `Baca dengan Arca`.
6. **Mode Duel 1v1 (`/duel`, `/duel/matchmaking`, `/duel/room/{code}`):**
   - **Lobi Duel:** Info profil & poin peringkat pengguna, pemilih topik kuis (*Acak 10 OPK* atau per kategori OPK), tombol `Cari Lawan Acak` (matchmaking), fitur `Buat Kode Tantangan` / `Masukkan kode teman` (contoh: `DUEL89`), dan daftar `Teman Online` untuk ditantang langsung.
   - **Layar Matchmaking & VS:** Animasi pencarian penantang seimbang (`Estimasi waktu: 00:08`), lalu layar *Lawan Ditemukan* (perbandingan Level, Akurasi %, dan Maskot kedua pemain) dengan hitungan mundur `3...`.
   - **Arena Duel Real-time:** Skor real-time kedua pemain, timer `10 detik / soal`, indikator `COMBO x2`, pilihan jawaban A–D, dan bar `Kirim semangat / Gunakan emote`.
7. **Arca AI (`/arca-ai`):**
   - Antarmuka chat interaktif dengan indikator sisa kuota harian (`3/5 pertanyaan tersisa hari ini`).
   - Setiap balasan AI wajib menampilkan badge **Sumber Rujukan** (`Lihat rujukan`), chip **Topik lanjutan**, dan *disclaimer*: *"Arca bisa keliru. Selalu cek sumbernya."*
   - Prompt cepat (*starter questions*) berdasarkan kategori OPK.
8. **Direktori Niaga Budaya (`/directory` & `/directory/{slug}`):**
   - **Halaman Direktori:** Search bar, filter kategori (*Semua, Kriya, Seni Rupa, Sastra, Kuliner, Pertunjukan*), filter daerah, bagian *"Rekomendasi dari Kuis [Topik Terakhir]"* (menghubungkan hasil belajar dengan pelaku budaya), dan daftar kartu pelaku budaya terverifikasi.
   - **Detail Profil Pelaku Budaya:** Banner karya, nama usaha/sanggar/maestro, lokasi, badge OPK, *Kisah & Nilai Budaya (Lore)*, pernyataan *Atribusi & Hak Cipta*, **Etalase Karya Unggulan** (nama karya + kisaran harga), tombol `Hubungi via WhatsApp / Toko` (mencatat analitik klik rujukan), dan tombol `Tanya Arca AI tentang Karya Ini`.
9. **Ruang Pelaku Budaya / Merchant Dashboard (`/directory/manage` & `/directory/manage/edit`):**
   - Statistik dampak bulanan (`Kunjungan Profil` dan `Klik Rujukan Kontak`).
   - Manajemen daftar etalase (status `Publik / Tayang` atau `Draf`), tombol `+ Tambah Entri Baru`, `Edit`, `Pratinjau`, `Hapus`.
   - Form Tambah/Edit Profil & Karya: Upload maks. 5 foto, Nama Usaha/Sanggar, Kategori OPK, Provinsi & Kota, Cerita/Lore (maks. 500 karakter), Nomor WhatsApp / Tautan Lokapasar, dan **Checkbox Persetujuan Hak Cipta & Penayangan**.
10. **Party Quiz (`/party-quiz`) — *(UI Preview / Post-MVP Priority)*:**
    - Lobi kuis grup dengan Kode Ruang (misal: `NUSA24`), daftar pemain siap (maks. 20), pengaturan jumlah soal & waktu (`5 soal · 20 detik · Mode kelas`), dan kontrol khusus Host.

---

## 5. Rancangan Entitas Database Utama (MySQL)
Gunakan struktur relasional berikut saat membuat *migrations* dan *models* di Laravel:
- `users`: `id`, `name`, `email`, `google_id`, `avatar`, `role` (`learner`, `cultural_actor`, `admin`), `level`, `exp`, `rank_points`, `token_artha`, `streak_count`, `last_activity_date`, `is_nusapass` (boolean), `arca_daily_quota_used`.
- `pusaka_satwas`: `id`, `name`, `species_name`, `region`, `opk_category`, `rarity` (`umum`, `langka`, `pusaka`), `description`, `stage_1_image`, `stage_2_image`, `stage_3_image`.
- `user_pusaka_satwas`: `id`, `user_id`, `pusaka_satwa_id`, `current_stage` (1-3), `current_exp`, `is_active` (boolean), `unlocked_at`.
- `lore_cards`: `id`, `pusaka_satwa_id`, `order_number`, `title`, `opk_tags` (JSON), `narrative`, `quote`, `reference_source`, `unlock_stage_required`.
- `questions`: `id`, `opk_category`, `region`, `difficulty`, `question_text`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_option`, `explanation`, `reference_source`.
- `quiz_sessions`: `id`, `user_id`, `type` (`daily`, `duel`, `party`), `opk_category`, `score`, `exp_earned`, `completed_at`.
- `duel_rooms`: `id`, `room_code`, `player_1_id`, `player_2_id`, `opk_category`, `status` (`waiting`, `ongoing`, `finished`), `player_1_score`, `player_2_score`, `winner_id`.
- `cultural_directories`: `id`, `user_id`, `business_name`, `maestro_name`, `province`, `city`, `opk_categories` (JSON), `lore_story`, `contact_link` (WA/Marketplace), `is_verified`, `status` (`draft`, `published`), `consent_agreed_at`, `views_count`, `contact_clicks_count`.
- `directory_products`: `id`, `cultural_directory_id`, `name`, `price_range`, `image_url`.
- `arca_chat_logs`: `id`, `user_id`, `user_message`, `ai_response`, `references_cited` (JSON), `created_at`.

---

## 6. Panduan Gaya Kode & UI/UX untuk Agent
- **Design System (Berdasarkan Mockup):**
  - Nuansa warna lembut (*earthy & calm*): Dominan hijau zamrud/sage (`#1B6B5A` / `#0F5132`), latar belakang krem/putih tulang lembut (`#F7F9F8` / `#FDFBF7`), aksen ungu lembut untuk Sembara, cokelat hangat untuk Anoa Zirah, dan terakota untuk Ora Sebae.
  - Sudut kartu membulat (*rounded-2xl* / *rounded-3xl*), bayangan halus, tipografi bersih dan ramah dibaca di layar kecil (*mobile-first*).
- **Konvensi Laravel + Inertia React:**
  - Gunakan *Inertia Form Helper* (`useForm`) untuk seluruh form submission.
  - Pisahkan komponen UI yang dapat digunakan ulang di `resources/js/Components/` (misal: `MascotCard.jsx`, `StreakWidget.jsx`, `ArcaFloatingButton.jsx`, `OpkBadge.jsx`).
  - Letakkan halaman utama di `resources/js/Pages/` sesuai pembagian modul di Bagian 4.
  - Pastikan setiap endpoint API atau controller memvalidasi input menggunakan Laravel `FormRequest`.