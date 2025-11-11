 
# Sistem Manajemen Nilai Mahasiswa

Aplikasi web berbasis React dan Python Pyramid untuk mengelola data nilai mahasiswa dengan fitur autentikasi Google dan email/password.

## Fitur

- Autentikasi pengguna dengan Google OAuth atau email/password
- Manajemen data mahasiswa (Tambah, Edit, Hapus)
- Perhitungan nilai akhir otomatis (30% UTS + 40% UAS + 30% Tugas)
- Penentuan grade otomatis (A, B, C, D, E)
- Tampilan data dalam bentuk tabel dan kartu
- Filter data berdasarkan grade
- Statistik kelas (jumlah, rata-rata, nilai tertinggi/terendah)
- Visualisasi data dengan grafik distribusi grade
- Desain UI modern dengan Glassmorphism

## Setup Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API and Google Sign-In API
4. Go to "Credentials" and create OAuth 2.0 Client ID
5. Set authorized origins to:
   - `http://localhost:3000` (for development)
   - `http://localhost:5173` (for Vite dev server)
   - Your production domain
6. Set authorized redirect URIs to:
   - `http://localhost:3000`
   - `http://localhost:5173`
   - Your production domain
7. Copy the Client ID and update it in:
   - `frontend/src/components/LoginForm.jsx`
   - `frontend/src/components/SignupForm.jsx`
   - `frontend/index.html` (meta tag)

## Struktur Proyek
