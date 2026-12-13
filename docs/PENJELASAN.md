# Dokumentasi Aplikasi Cuaca Jakarta

## 1. Deskripsi Aplikasi
Aplikasi mobile sederhana yang mengambil data prakiraan suhu per jam kota Jakarta
(lintang -6.2, bujur 106.8) dari API online Open-Meteo, lalu menampilkannya dalam bentuk
daftar (list) berisi waktu pengukuran dan suhu dalam derajat Celsius.

## 2. Software dan Framework yang Digunakan
| No | Nama | Fungsi |
|----|------|--------|
| 1 | Visual Studio Code | Editor untuk menulis kode |
| 2 | Node.js & npm | Menjalankan tools dan mengelola paket |
| 3 | Vue.js 3 | Framework JavaScript untuk membuat tampilan (komponen) |
| 4 | TypeScript | Superset JavaScript dengan tipe data, mengurangi error |
| 5 | JavaScript | Bahasa dasar yang dijalankan di browser/WebView |
| 6 | Ionic Framework | Kumpulan komponen UI mobile (ion-list, ion-item, dll.) |
| 7 | Capacitor | Membungkus aplikasi web menjadi aplikasi native Android/iOS |
| 8 | Android Studio / Gradle | Membangun (build) file APK |
| 9 | Open-Meteo API | Sumber data cuaca (REST API, format JSON) |

## 3. Struktur dan Fungsi File
- `weather.ts` : mendefinisikan tipe data respons API (`WeatherResponse`) dan data per baris (`HourlyItem`).
- `weatherService.ts` : fungsi `fetchWeather()` untuk memanggil API dan `formatTime()` untuk merapikan format waktu.
- `HomePage.vue` : halaman utama yang memanggil service dan menampilkan hasilnya.
- `App.vue`, `main.ts`, `router/index.ts` : konfigurasi aplikasi dan navigasi.
- `capacitor.config.ts` : pengaturan konversi ke Android (appId, appName, webDir).

## 4. Format Data dari API (JSON)
```json
{
  "hourly_units": { "time": "iso8601", "temperature_2m": "°C" },
  "hourly": {
    "time": ["2026-12-13T00:00", "2026-12-13T01:00", "..."],
    "temperature_2m": [26.4, 26.1, "..."]
  }
}
```
Array `time` dan `temperature_2m` memiliki urutan sama: data ke-i pada `time` berpasangan
dengan data ke-i pada `temperature_2m`.

## 5. Algoritma
**Algoritma utama (pseudocode):**
```
1. MULAI
2. Aplikasi dibuka, halaman Home ditampilkan
3. Set loading = true, error = kosong
4. Kirim permintaan HTTP GET ke URL Open-Meteo
5. JIKA respons gagal (koneksi putus / status bukan 200)
      Set error = pesan kesalahan
      Tampilkan pesan error dan tombol "Coba Lagi"
      (jika tombol ditekan, kembali ke langkah 3)
   JIKA BERHASIL
      Ubah respons menjadi objek JSON
      Untuk i = 0 sampai jumlah data time - 1
          Buat item = { time[i], temperature_2m[i] }
          Masukkan item ke daftar items
      Selesai ulang
6. Set loading = false
7. Tampilkan items dalam bentuk list (waktu dan suhu)
   - suhu >= 32 : warna merah
   - suhu >= 28 : warna kuning
   - lainnya    : warna hijau
8. Pengguna dapat tarik layar ke bawah (pull to refresh) untuk memuat ulang -> langkah 4
9. SELESAI
```

## 6. Flowchart
Flowchart dalam bentuk Mermaid (otomatis tampil di GitHub; untuk kertas, gambar ulang
dengan simbol standar: oval = mulai/selesai, jajar genjang = input/output,
persegi = proses, belah ketupat = keputusan).

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka aplikasi / halaman Home]
    B --> C[loading = true]
    C --> D[/Request GET ke API Open-Meteo/]
    D --> E{Request berhasil?}
    E -- Tidak --> F[/Tampilkan pesan error + tombol Coba Lagi/]
    F --> G{Tombol ditekan?}
    G -- Ya --> C
    G -- Tidak --> Z([Selesai])
    E -- Ya --> H[Parse respons menjadi JSON]
    H --> I[Gabungkan array time dan temperature_2m menjadi list items]
    I --> J[loading = false]
    J --> K[/Tampilkan list: waktu dan suhu °C/]
    K --> L{Tarik layar untuk refresh?}
    L -- Ya --> D
    L -- Tidak --> Z
```

## 7. Alur Konversi Web Menjadi APK
```mermaid
flowchart LR
    A[Kode Vue + TypeScript + Ionic] --> B[npm run build]
    B --> C[Folder dist - HTML, JS, CSS]
    C --> D[npx cap sync android]
    D --> E[Proyek Android di folder android/]
    E --> F[Android Studio: Build APK]
    F --> G[(app-debug.apk)]
```
Langkah ringkas:
1. `npm run build` mengubah kode TypeScript/Vue menjadi file web statis di folder `dist`.
2. `npx cap sync android` menyalin `dist` ke proyek Android (dibuka lewat WebView).
3. Android Studio (Gradle) mengompilasi proyek menjadi file `app-debug.apk`.
4. APK dipasang di HP Android (aktifkan "install dari sumber tidak dikenal").

## 8. Cara Kerja Singkat Komponen
- **ion-header / ion-toolbar** : bagian judul di atas.
- **ion-list + ion-item** : daftar data; `v-for` mengulang item sebanyak data.
- **ion-spinner** : indikator loading.
- **ion-refresher** : tarik untuk memuat ulang.
- **ref()** (Vue) : variabel reaktif; saat nilainya berubah, tampilan ikut diperbarui.
- **async/await + fetch** : mengambil data dari internet tanpa membekukan aplikasi.
- **try/catch/finally** : menangani error dan memastikan loading selalu dimatikan.

## 9. Kesimpulan
Dengan Vue + TypeScript + Ionic, satu basis kode web dapat dijalankan di browser dan dikemas
menjadi aplikasi Android (APK) menggunakan Capacitor.
