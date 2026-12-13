# Cuaca Jakarta (Ionic + Vue + TypeScript)

Aplikasi sederhana untuk menampilkan prakiraan suhu per jam kota Jakarta dari API Open-Meteo.

API: `https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m`

Data yang ditampilkan: `time` (waktu) dan `temperature_2m` (suhu °C).

## Teknologi
VS Code, Node.js, Vue 3, TypeScript, JavaScript, Ionic Framework, Capacitor (Android).

## Menjalankan di browser
```bash
npm install
npm run dev
```
Buka alamat yang muncul (biasanya http://localhost:5173).

## Membuat APK (Android)
Syarat: Android Studio terpasang (sudah termasuk Android SDK & JDK 17).

```bash
npm install
npm run build          # build web -> folder dist
npx cap sync android   # salin hasil build ke proyek Android
npx cap open android   # membuka Android Studio
```
Di Android Studio:
1. Tunggu Gradle sync selesai.
2. Menu **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
3. Klik **locate** pada notifikasi. File ada di:
   `android/app/build/outputs/apk/debug/app-debug.apk`

Alternatif lewat terminal (butuh JDK 17 + ANDROID_HOME):
```bash
cd android
./gradlew assembleDebug      # Windows: gradlew.bat assembleDebug
```

Jika sudah ada `android/` dan kamu mengubah kode, ulangi `npm run build` lalu `npx cap sync android`.

## Struktur
```
src/
  main.ts                    # titik masuk aplikasi
  App.vue                    # root (ion-app + router outlet)
  router/index.ts            # routing
  views/HomePage.vue         # tampilan list suhu
  services/weatherService.ts # fetch API + format waktu
  types/weather.ts           # tipe data TypeScript
docs/PENJELASAN.md           # penjelasan, algoritma, flowchart (untuk ujian)
```
