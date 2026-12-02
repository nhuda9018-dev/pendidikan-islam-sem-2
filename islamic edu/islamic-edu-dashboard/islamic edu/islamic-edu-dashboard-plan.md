# Plan: Dashboard Pendidikan Islam Semester 2

## Overview

Bina dashboard ringkas untuk pelajar Pendidikan Islam Semester 2 menggunakan HTML + Bootstrap 5 + Vanilla JavaScript. Dashboard merangkumi dua feature utama:

1. **Ringkasan Subjek** — senarai topik dengan status kemajuan dan progress bar
2. **Jadual & Tugasan** — senarai tugasan dengan maklumat deadline dan jenis tugasan

Data disimpan dalam memori sahaja (tiada localStorage / backend) — ini adalah prototaip.

---

## Sub-Task 1: Setup Projek & Layout Asas

**Intent:** Cipta struktur fail projek dan layout dashboard utama menggunakan Bootstrap 5.

**Expected Outcomes:**
- Fail `index.html`, `style.css`, dan `app.js` wujud dalam folder `islamic-edu-dashboard/`
- Halaman boleh dibuka dalam browser dan papar layout dua kolum (Feature 1 kiri, Feature 2 kanan)
- Bootstrap 5 dimuatkan melalui CDN
- Header dashboard dengan tajuk "Dashboard Pendidikan Islam — Semester 2" dipapar

**Todo List:**
- [ ] Cipta folder `islamic-edu-dashboard/`
- [ ] Cipta `index.html` dengan Bootstrap 5 CDN, layout dua kolum menggunakan Bootstrap Grid
- [ ] Cipta `style.css` untuk warna tema dan spacing tambahan
- [ ] Cipta `app.js` sebagai fail JavaScript kosong yang dilink ke HTML
- [ ] Tambah header dengan tajuk dashboard

**Relevant Context:**
- Bootstrap 5 CDN: https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css
- Layout: `container > row > col-md-6` untuk dua kolum sejajar

**Status:** [ ] pending

---

## Sub-Task 2: Feature 1 — Ringkasan Subjek (UI + Interaktiviti)

**Intent:** Bina kad Ringkasan Subjek dengan senarai topik, kawalan status, borang tambah/edit topik, dan progress bar auto-kira.

**Expected Outcomes:**
- Senarai topik dipapar dalam kad Bootstrap, setiap topik ada nama, bab, dan dropdown status
- Status boleh ditukar antara: Belum Mula, Dalam Proses, Selesai
- Badge warna berbeza untuk setiap status (merah / kuning / hijau)
- Progress bar dikira secara automatik berdasarkan bilangan topik Selesai
- Borang tambah topik baru (nama topik + bab) berfungsi
- Butang padam topik tersedia pada setiap baris
- Data topik permulaan (default) ada beberapa contoh bab Pendidikan Islam

**Todo List:**
- [ ] Bina struktur HTML kad "Ringkasan Subjek" dalam `index.html`
- [ ] Tambah progress bar Bootstrap di bahagian atas kad
- [ ] Tambah borang input (nama topik + bab + butang Tambah) dalam kad
- [ ] Dalam `app.js`, cipta array data topik dengan nilai contoh (Akidah, Fiqh, Sirah, Akhlak, Al-Quran)
- [ ] Tulis fungsi `renderTopics()` untuk render senarai topik ke DOM
- [ ] Tulis fungsi `updateProgress()` untuk kira dan kemaskini progress bar
- [ ] Tambah event listener pada dropdown status — panggil `updateProgress()` bila berubah
- [ ] Tambah event listener pada borang tambah topik
- [ ] Tambah fungsi padam topik

**Relevant Context:**
- Bootstrap Badge: `<span class="badge bg-success">Selesai</span>`
- Bootstrap Progress: `<div class="progress"><div class="progress-bar" style="width: 60%"></div></div>`
- Status values: `pending`, `in-progress`, `done`

**Status:** [ ] pending

---

## Sub-Task 3: Feature 2 — Jadual & Tugasan (UI + Interaktiviti)

**Intent:** Bina kad Jadual & Tugasan dengan senarai tugasan, borang tambah tugasan, maklumat jenis dan deadline, serta amaran visual untuk tugasan yang hampir tamat tempoh.

**Expected Outcomes:**
- Senarai tugasan dipapar dalam kad Bootstrap
- Setiap tugasan ada: nama tugasan, jenis (Kuiz / Esei / Hafazan), dan tarikh deadline
- Badge jenis tugasan berwarna berbeza untuk setiap jenis
- Tugasan yang deadlinenya dalam tempoh 3 hari atau kurang dipapar dengan badge amaran merah "⚠️ Hampir tamat"
- Tugasan yang sudah lepas deadline dipapar dengan badge "❌ Tamat tempoh"
- Borang tambah tugasan baru (nama + jenis + tarikh) berfungsi
- Butang padam tugasan tersedia pada setiap baris

**Todo List:**
- [ ] Bina struktur HTML kad "Jadual & Tugasan" dalam `index.html`
- [ ] Tambah borang input (nama tugasan + dropdown jenis + input tarikh + butang Tambah)
- [ ] Dalam `app.js`, cipta array data tugasan dengan beberapa contoh
- [ ] Tulis fungsi `renderTasks()` untuk render senarai tugasan ke DOM
- [ ] Tulis fungsi `getDeadlineStatus(deadline)` yang pulangkan status: normal / hampir / tamat
- [ ] Gunakan `getDeadlineStatus()` semasa render untuk papar badge amaran
- [ ] Tambah event listener pada borang tambah tugasan
- [ ] Tambah fungsi padam tugasan
- [ ] Susun tugasan mengikut tarikh deadline (paling dekat dahulu)

**Relevant Context:**
- Jenis tugasan: `Kuiz`, `Esei`, `Hafazan`
- Badge jenis: Kuiz = `bg-primary`, Esei = `bg-info`, Hafazan = `bg-warning`
- Perbandingan tarikh: gunakan `new Date()` dan bandingkan dengan `Date.now()`
- Threshold amaran: ≤ 3 hari = hampir tamat, < hari ini = tamat tempoh

**Status:** [ ] pending

---

## Struktur Fail

```
islamic-edu-dashboard/
├── index.html
├── style.css
└── app.js
```

## Susunan Sub-Task

Sub-Task 1 → Sub-Task 2 → Sub-Task 3

Setiap sub-task mesti siap dan disemak oleh pengguna sebelum meneruskan ke sub-task berikutnya.
