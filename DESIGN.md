---
name: TyDesign
version: 3.2.2
description: Standar desain umum yang lengkap dan detail untuk aplikasi apa pun. Terang, putih/abu, satu aksen yang bisa diganti per produk, tidak semak, terasa native di tiap perangkat.
colors:
  # Satu aksen. Ganti nilai accent dan turunannya per produk; struktur tidak berubah.
  accent: "#2563EB"
  accent-hover: "#1D4ED8"
  accent-active: "#1E40AF"
  accent-soft: "#EFF6FF"
  accent-border: "#BFDBFE"
  # Cincin fokus keyboard: minimal 3:1 terhadap latar (WCAG non-text).
  # accent-border terlalu pucat untuk ini (1,42:1 di putih).
  focus-ring: "#2563EB"
  on-accent: "#FFFFFF"
  # Netral terang
  background: "#F8FAFC"
  surface: "#FFFFFF"
  surface-muted: "#F1F5F9"
  border: "#E2E8F0"
  border-strong: "#CBD5E1"
  text: "#0F172A"
  text-secondary: "#475569"
  text-muted: "#64748B"
  text-disabled: "#94A3B8"
  # Status. Warna status tidak pernah jadi aksen dekoratif.
  success: "#16A34A"
  success-soft: "#F0FDF4"
  success-text: "#15803D"
  warning: "#D97706"
  warning-soft: "#FFFBEB"
  warning-text: "#B45309"
  danger: "#DC2626"
  danger-soft: "#FEF2F2"
  danger-text: "#B91C1C"
  info: "#0284C7"
  info-soft: "#F0F9FF"
  info-text: "#0369A1"
  # Gelap (bila produk memakai tema gelap; aksen tetap satu)
  dark-background: "#0B1220"
  dark-surface: "#111827"
  dark-surface-muted: "#1F2937"
  dark-border: "#334155"
  dark-text: "#F8FAFC"
  dark-text-secondary: "#CBD5E1"
typography:
  font-family: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
  font-mono: "ui-monospace, 'SF Mono', 'Cascadia Code', Consolas, monospace"
  display: { font-size: 32px, line-height: 1.15, font-weight: 700 }
  title: { font-size: 20px, line-height: 1.3, font-weight: 650 }
  heading: { font-size: 16px, line-height: 1.4, font-weight: 650 }
  body: { font-size: 14px, line-height: 1.55, font-weight: 400 }
  body-strong: { font-size: 14px, line-height: 1.55, font-weight: 600 }
  small: { font-size: 13px, line-height: 1.45, font-weight: 400 }
  caption: { font-size: 12px, line-height: 1.4, font-weight: 500 }
  number-large: { font-size: 28px, line-height: 1.1, font-weight: 700 }
  number-phone: { font-size: 24px, line-height: 1.1, font-weight: 700 }
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  page-desktop: 24px
  page-tablet: 20px
  page-phone: 16px
  section: 24px
  card-padding: 20px
  card-padding-phone: 16px
  list-row-min: 56px
  table-row: 48px
  table-row-compact: 40px
radius:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  pill: 999px
shadow:
  card: "0 1px 2px rgb(15 23 42 / 0.04), 0 8px 24px rgb(15 23 42 / 0.06)"
  raised: "0 4px 12px rgb(15 23 42 / 0.08), 0 16px 40px rgb(15 23 42 / 0.10)"
  floating: "0 8px 32px rgb(15 23 42 / 0.16)"
breakpoints:
  phone: "<640px"
  tablet-portrait: "640px-1023px"
  tablet-landscape: "1024px-1279px"
  laptop: "1280px-1535px"
  desktop-wide: ">=1536px"
layout:
  sidebar-width: 264px
  sidebar-collapsed: 72px
  rail-width: 72px
  navbar-height: 56px
  bottom-nav-height: 64px
  content-max-width: 1440px
  reading-max-width: 720px
  form-max-width: 640px
  dialog-max-width: 640px
  touch-target-min: 44px
  control-height: 44px
  control-height-compact: 36px
motion:
  duration-fast: 120ms
  duration-base: 200ms
  duration-slow: 320ms
  easing-standard: "cubic-bezier(0.2, 0, 0, 1)"
  easing-spring: "cubic-bezier(0.34, 1.4, 0.4, 1)"
  stagger-step: 40ms
z-index:
  content: 0
  sticky-header: 20
  bottom-nav: 30
  fab: 35
  drawer: 40
  sheet: 50
  dialog: 60
  popover: 70
  toast: 80
---

# TyDesign — Standar Desain Umum

Standar ini berlaku untuk aplikasi apa pun yang kita buat, apa pun warnanya.
Produk boleh beda aksen, tapi keputusan desainnya sama: kapan tabel, kapan
daftar, kapan pagination, kapan select, kapan toggle, HP itu apa, tablet
tegak masuk mana. Semua dijawab di sini dengan ambang angka, supaya aplikasi
berikutnya tidak mulai dari nol dan tidak beda-beda sendiri.

Cara membaca: tiap aturan penting ada contoh penggunaannya. Contoh memakai
situasi umum, bukan nama aplikasi tertentu. Kalau keadaan nyata tidak cocok
dengan ambang di sini, ikuti prinsipnya, bukan angkanya membabi buta.

Tingkat aturan ditandai di aturan penting:

- **[WAJIB]** tidak boleh dilanggar tanpa keputusan tercatat (ADR). Biasanya
  soal aksesibilitas, keamanan, data tidak hilang, dan kejujuran tampilan.
- **[BAWAAN]** pilihan awal yang dipakai bila tidak ada alasan khusus.
  Boleh diganti dengan alasan yang jelas untuk jenis aplikasi itu (bab 31).
- **[PENGECUALIAN]** keadaan di mana aturan bawaan memang tidak berlaku,
  beserta penggantinya. Pengecualian tidak meluas ke keadaan lain.

Aturan tanpa tanda dibaca sebagai bawaan. Aturan penting juga disertai
contoh **Benar**, contoh **Salah**, dan **Cara uji** supaya banyak agent
memakai standar ini dengan hasil yang sama.

## 1. Prinsip inti

- **Tidak semak.** Ruang bernapas wajib terlihat di screenshot. Kalau layar
  terasa penuh, yang dibuang isinya, bukan jaraknya yang dipadatkan.
- **Bahasa manusia, tanpa subteks.** Judul cukup judul. Kalimat penjelasan di
  bawah judul, paragraf pembuka, dan teks bantuan yang mengulang judul
  dihapus. Yang boleh tinggal: label, status, angka, waktu, peringatan,
  konfirmasi bahaya, pesan error, teks pembaca layar.
- **Satu fungsi, satu tempat.** Judul, label, statistik, pencarian, saringan,
  progres, tombol, menu, dan pengaturan tidak muncul dua kali di layar yang
  sama. Pengaturan semua di satu tempat, tidak pencar di halaman-halaman.
- **Label tidak duplikat.** Satu label satu tempat: judul halaman, judul
  kartu, label field, nama menu, status, dan angka yang sama tidak diulang
  di tempat lain dengan kata yang sama atau mirip. Subteks yang mengulang
  label di atasnya dihapus. Placeholder tidak berisi teks labelnya. Nama
  benda tidak memuat info yang sudah punya field sendiri, misalnya lokasi
  ditulis lagi di nama padahal ada field lokasi. Field yang nilainya bisa
  disusun dari field lain dihapus, disusun sistem di belakang.
- **Audit duplikat sebelum kirim.** Sapu satu layar dan tanya tiap elemen:
  judul ini sudah ada di bilah atas? angka ini sudah ada di kartu? tombol
  tambah ini sudah ada di tempat lain? pencarian ini sudah dicakup pencarian
  header? saringan ini sudah diwakili kartu statistik atau chip? menu ini
  sudah ada di sidebar atau navigasi bawah? Dua panel yang isinya sama
  dibedakan fungsinya atau salah satu dihapus. Kontrol yang sama di bilah
  atas dan sidebar dihapus salah satu. Daftar yang sama di dua tempat:
  satu jadi daftar, tempat lain cukup satu baris tautan. Dua pintu status
  yang sama digabung satu. Pengecualian sempit: duplikat yang benar-benar
  mempercepat pekerjaan utama dan tidak menyemak boleh, misalnya tombol
  tambah di bilah atas desktop dan tombol melayang di HP, karena perangkatnya
  beda, bukan dua-duanya di layar yang sama.
- **Satu pintu per pekerjaan.** Satu form per pekerjaan, dijangkau dari semua
  pintu masuk. Form cepat dan form lengkap dari pekerjaan yang sama digabung.
- **Input sesedikit mungkin, sisanya otomatis.** Nilai yang bisa diturunkan
  dari konteks, pilihan yang diingat, dan bawaan yang masuk akal tidak
  ditanyakan.
- **Sedikit ketukan.** Hitung ketukan dari buka layar sampai selesai, rancang
  untuk angka itu. Fitur utama di depan, bukan di menu ketiga.
- **Alur dulu, baru gaya.** Mengganti kulit bukan perbaikan kalau alurnya
  ribet. Menyederhanakan berarti mengurangi langkah dan field, bukan
  menambah mekanisme baru. Bila penyederhanaan terasa makin rumit, kembali
  ke bentuk asal dan hapus teks-teksnya.
- **Angka nyata dan konsisten.** Statistik hanya dari data, total dan
  rinciannya cocok antar kartu. Data contoh ditandai contoh. Yang belum
  terbukti dinyatakan apa adanya, tidak ditampilkan seolah jalan; fitur
  belum aktif keluar dari navigasi atau diberi penanda jelas, bukan tampil
  aktif.
- **Fitur utama di depan.** Pekerjaan utama aplikasi tampil dulu dan paling
  menonjol; yang sekunder menyusul, masuk titik tiga, lipatan, atau menu
  Lainnya. Redesign harus terlihat berubah di layout dan alur; perubahan
  motion atau kulit yang tidak terlihat bukan redesign.
- **Yang bisa diklik terlihat bisa diklik.** Yang tidak bisa, jangan
  berpura-pura. Kartu yang membuka detail adalah target klik seluruhnya.

## 2. Perangkat: HP, tablet, desktop itu apa

Definisi ini yang dipakai di semua aturan sesudahnya. Ukuran adalah lebar
layar dalam px CSS, bukan ukuran fisik perangkat.

| Kelas | Lebar | Input utama | Navigasi | Perlakuan |
|---|---|---|---|---|
| HP | di bawah 640 | sentuh | navigasi bawah | native mobile penuh |
| Tablet tegak | 640–1023, tegak | sentuh | navigasi bawah atau rail | HP besar |
| Tablet miring | 1024–1279, miring | sentuh, kadang keyboard | rail atau sidebar ringkas | desktop ringkas |
| Laptop | 1280–1535 | mouse + keyboard | sidebar | desktop |
| Desktop lebar | 1536 ke atas | mouse + keyboard | sidebar | desktop, isi dibatasi 1440 |

Aturan kerasnya:

- **HP adalah native mobile.** Bukan desktop diperkecil. Navigasi bawah,
  sheet dari bawah, daftar baris, satu kolom, target sentuh 44px, aksi utama
  terjangkau ibu jari. HP miring tetap HP: layout HP, hanya lebih lebar;
  sheet dan dialog tetap tidak terpotong kakinya.
- **Tablet tegak masuk HP besar.** Perlakuannya sama seperti HP: navigasi
  bawah atau rail ikon di kiri, daftar baris, sheet, satu-dua kolom kartu.
  Bedanya hanya ruang lebih lega: kartu statistik boleh 3–4 sebaris, form
  boleh dua kolom pendek, detail boleh dua panel bila daftar tetap terlihat.
  Tablet tegak tidak memakai tabel lebar dan tidak memakai sidebar penuh.
- **Tablet miring masuk desktop ringkas.** Sidebar ringkas 72px yang bisa
  dibuka, atau sidebar penuh yang bisa dilipat. Tabel boleh, tapi kolom
  dibatasi yang penting. Target sentuh tetap 44px karena masih disentuh.
- **Laptop dan desktop** memakai sidebar 264px yang bisa dilipat jadi 72px,
  tabel lengkap, hover, tooltip, jalan pintas keyboard.
- Keputusan layout berdasarkan lebar dan kemampuan sentuh, bukan nama
  perangkat. Jendela browser sempit di laptop diperlakukan seperti tablet
  atau HP sesuai lebarnya.
- Tiap kelas punya layout sendiri. Satu layout yang menyusut terus dari
  desktop ke HP adalah cacat, begitu juga layout HP direntangkan di desktop
  sampai ada ruang kosong jomplang di samping.

Contoh: halaman daftar pesanan. Di HP: navigasi bawah, chip status, daftar
baris. Di tablet tegak: sama, tapi kartu ringkasan 4 sebaris dan daftar
lebih lebar. Di tablet miring: rail kiri, tabel 5 kolom. Di laptop: sidebar
penuh, tabel 7 kolom, panel saring di kanan.

### Pas layar (fit-to-screen)

- Halaman aplikasi pas satu layar: bilah atas dan navigasi tetap, **isi yang
  menggulir di dalam areanya**, bukan seluruh halaman memanjang tanpa
  kendali. Kepala tabel, kepala daftar, dan kaki sheet menempel.
- Satu daerah gulir utama per layar. Daerah gulir dalam hanya untuk isi
  kartu, sheet, atau panel yang memang terbatas tingginya.
- Isi tidak pernah tertutup navigasi bawah atau tombol melayang: beri
  bantalan bawah sebesar tinggi navigasi ditambah jarak.
- Lebar isi maksimal 1440px. Di layar lebih lebar, sisa ruang jadi margin,
  bukan kartu yang melebar tanpa batas. Teks bacaan maksimal 720px, form
  maksimal 640px.
- Zoom tampilan 80–125 persen didukung untuk aplikasi padat data. Huruf
  diperbesar 200 persen tidak memotong isi.
- **[WAJIB] Breakpoint saja tidak menentukan perangkat.** Lebar hanya
  tebakan awal; perilaku nyata yang menentukan. Wajib diuji dan tetap
  bisa dipakai: HP miring (tinggi pendek, sheet dan dialog tidak terpotong
  kaki, aksi utama tetap terlihat), layar kecil 320px, tablet dengan
  keyboard fisik (fokus, jalan pintas, dan target tetap masuk akal),
  zoom 400% (isi mengalir satu kolom, tanpa gulir mendatar untuk membaca),
  dan layar saat keyboard virtual terbuka (bab 35). Sentuh dan mouse bisa
  hidup bersama; hover tidak pernah satu-satunya jalan.
- Benar: HP miring membuka sheet, kaki tombol simpan tetap terlihat.
  Salah: layout dipilih dari nama perangkat, tablet berkibor diperlakukan
  HP murni dan fokus keyboard hilang.
- Cara uji: putar HP, kecilkan jendela ke 320px, zoom 400%, buka keyboard
  virtual di form, dan selesaikan pekerjaan utama di tiap keadaan.

## 3. Warna dan tema

- Dasar terang: latar `background`, permukaan `surface`, bidang redup
  `surface-muted`, garis `border`. Putih dan abu memegang hampir seluruh
  layar; warna tidak dipakai mengecat bidang besar.
- **Satu warna aksen per produk.** Aksen untuk aksi utama, keadaan aktif,
  fokus, terpilih, tautan, progres. Turunannya hanya dari aksen itu:
  `accent-hover`, `accent-active`, `accent-soft`, `accent-border`.
- Mengganti produk = mengganti token `accent` dan turunannya. Netral,
  status, jarak, bentuk, dan semua aturan di dokumen ini tidak berubah.
  Warna beda, standar tetap sama.
- Aksen harus cukup gelap untuk teks putih di atasnya (kontras 4.5:1) dan
  cukup terbaca sebagai teks di atas putih. Aksen kuning terang misalnya
  tidak lolos; gelapkan sampai lolos, jangan korbankan keterbacaan.
- Warna status hanya untuk status: `success` berhasil/selesai, `warning`
  perlu perhatian, `danger` salah/bahaya/lewat batas, `info` keterangan.
  Status tidak disampaikan warna saja; selalu ada teks atau ikon.
- Latar lembut status untuk chip, banner, field salah. **[WAJIB]** Teks
  status memakai token teks khusus `success-text`, `warning-text`,
  `danger-text`, `info-text`, bukan warna status mentahnya. Warna mentah
  hanya untuk ikon besar, garis, dan bidang. Alasannya terukur: hijau
  mentah terhadap putih hanya 3,30:1, kuning 3,19:1, biru info 4,10:1,
  semuanya di bawah 4,5:1 untuk teks normal. Token teksnya lulus:
  `success-text` #15803D = 5,02:1 di putih dan 4,79:1 di `success-soft`;
  `warning-text` #B45309 = 5,02:1 dan 4,84:1 di `warning-soft`;
  `info-text` #0369A1 = 5,93:1 dan 5,57:1 di `info-soft`;
  `danger-text` #B91C1C = 6,47:1 dan 5,91:1 di `danger-soft`.
- Warna mengikuti brand produk sendiri. Tata letak referensi boleh
  diadopsi, warnanya tetap warna sendiri; tidak ada warna tiba-tiba dari
  referensi. Turunan hanya dari aksen itu, jangan campur warna lain yang
  tidak perlu. Hijau hanya untuk sukses bila aksen bukan hijau, merah hanya
  salah/bahaya/lewat batas. Warna dipakai khusus untuk yang disorot;
  tampilan formal tidak warna-warni. Warna badge mengikuti makna statusnya,
  jangan diganti hitam.
- Tema gelap memakai token `dark-*`, aksen sama. Sediakan tema gelap hanya
  bila seluruh layar, termasuk grafik dan gambar, ikut gelap. Setengah gelap
  lebih buruk daripada terang semua. Pilihan tema: ikut sistem, terang,
  gelap, diingat per pengguna. Ikon hover tidak boleh putih di atas putih
  di tema mana pun; kartu terbaca di terang dan gelap.
- Kontras minimum: teks utama 4.5:1, teks besar dan ikon penting 3:1, border
  field yang sedang fokus terlihat jelas di kedua tema.
- Mengganti warna berarti menyapu semuanya: hover, fokus, aktif, progres,
  antrean, grafik. Tidak boleh ada sisa warna lama di satu tempat.

Contoh: produk A aksen biru, produk B aksen ungu, produk C aksen hijau tua.
Ketiganya tetap latar putih/abu yang sama, kartu yang sama, tombol utama
berwarna aksen masing-masing, status tetap hijau/kuning/merah yang sama.

### Kontras dan pasangan warna yang aman

- Teks normal kontras minimal 4,5:1, teks besar dan ikon bermakna minimal
  3:1, di tema terang dan gelap sama-sama diuji, bukan ditebak.
- Warna tidak pernah satu-satunya penanda: status, error, dan grafik selalu
  punya teks, ikon, atau pola pendamping. Merah-hijau saja dilarang.
- Mode gelap bukan inversi warna mentah: token semantik per tema, permukaan
  dan border tetap terpisah jelas, scrim diukur terhadap latar nyata.
- Benar: chip "Berhasil" teks `success-text` di `success-soft` (4,79:1).
  Salah: teks hijau mentah #16A34A di putih (3,30:1) terlihat segar tapi
  tidak terbaca sebagian pengguna.
- Cara uji: hitung kontras tiap pasangan teks/latar dengan rumus WCAG,
  bukan mata; pasangan di bawah 4,5:1 untuk teks normal gagal, teks besar
  dan ikon bermakna di bawah 3:1 gagal.
- Blur hanya penanda lapisan yang tertutup di belakangnya, bukan dekorasi.

## 4. Tipografi, teks, dan bahasa

- Satu keluarga huruf sans untuk seluruh antarmuka. Mono hanya untuk kode,
  nomor seri, dan nilai teknis yang harus sejajar digitnya.
- Skala tetap dari token: `display` 32, `title` 20, `heading` 16, `body` 14,
  `small` 13, `caption` 12. Isi tidak pernah di bawah 12px, termasuk di HP.
- Angka utama besar (`number-large` 28 desktop, `number-phone` 24 HP)
  dengan label kecil di atasnya, bukan sebaliknya.
- Judul halaman hanya di bilah atas. Isi tidak mengulang judulnya. Judul
  bagian hanya bila memang ada beberapa bagian yang perlu dibedakan; satu
  kesatuan informasi jadi satu kartu tanpa judul-judul seksi di dalamnya.
- Label duplikat dilarang, lihat bab 1. Label pengantar huruf besar
  (eyebrow) di atas judul dihapus. Tulisan "(opsional)" dihapus; yang wajib
  ditandai bintang bila campur. Ejaan baku konsisten di semua label.
- Bahasa mengikuti audiens pembacanya, bukan bahasa tim pembuat. Nama fitur
  dan menu ringkas dan jelas; nama yang jelek diganti, pembeda cukup chip.
  Sapaan dan label waktu harus benar dan memperbarui sendiri; label
  perkiraan atau offline dinyatakan jujur.
- Label bahasa manusia, bukan kode mentah. Nilai enum dan kode status
  diterjemahkan: bukan `HIGH`, tapi "Tinggi"; bukan `IN_PROGRESS`, tapi
  "Berjalan". ID internal tidak ditampilkan.
- Nilai kosong disembunyikan. Detail hanya menampilkan field yang ada
  datanya. Bukan tanda strip, bukan "tidak ada", bukan baris kosong.
- Nama benda atau orang yang susunannya jelas dibuat otomatis dari datanya,
  tidak diketik ulang sebagai field bebas. Lokasi tidak masuk ke nama.
- Angka format Indonesia: ribuan pakai titik (1.250), desimal pakai koma.
  Tanggal "26 Des 2026", waktu "14.30". Relatif untuk yang dekat: "5 menit
  lalu", "besok", "3 hari lagi"; lewat seminggu pakai tanggal.
- Lebar baris bacaan maksimal sekitar 72 karakter. Teks panjang dipotong
  elipsis dengan cara melihat utuhnya, tidak terpotong setengah huruf.
- Tombol memakai kata kerja yang jelas: "Simpan", "Tambah Barang", "Kirim
  Laporan". Bukan "OK", bukan "Ya" untuk aksi penting.

### Angka dan token panjang

- Kolom angka memakai angka tabular supaya digit sejajar dan mudah
  dibandingkan. Format angka dan tanggal mengikuti bahasa pengguna.
- Token panjang seperti URL, kode, dan ID melipat aman di dalam wadahnya,
  tidak mendorong layout dan tidak memicu scroll mendatar.
- Teks terpotong hanya bila ada jalan melihat utuhnya: ketuk, tooltip
  desktop, atau halaman detail. Judul pendek dibuat seimbang dua baris,
  bukan satu kata yatim di baris kedua.

## 5. Jarak, bentuk, elevasi

- Skala jarak kelipatan 4: 4, 8, 12, 16, 24, 32. Jarak halaman 24 desktop,
  20 tablet, 16 HP. Antar bagian 24. Isi kartu 20, HP 16.
- Radius: 8 chip kecil/thumbnail, 12 input/tombol, 16 kartu, 20 sheet/dialog,
  pill untuk chip filter dan penanda status.
- Garis pemisah 1px `border`. Terpilih/aktif ditandai border aksen 2px,
  bukan hanya latar berubah.
- Kedalaman untuk memisahkan lapisan, bukan menghias: kartu `shadow.card`,
  dialog/sheet/dropdown `shadow.raised`, tombol melayang/toast
  `shadow.floating`. Satu lapisan melayang pada satu waktu; dialog di atas
  dialog dilarang, ganti isi dialog yang sama atau buka sheet.
- Peredup dialog/sheet hitam sekitar 40 persen. Ketuk luar menutup, kecuali
  ada isian belum tersimpan.
- Ikon dan panah aksi di dalam padding kartu, tidak menyentuh atau keluar
  border kartu. Gambar dan cover tampil utuh tidak terpotong; sisa ruang
  diisi dari gambarnya sendiri. Pratinjau benda mendatar ditampilkan
  mendatar dan besar, bukan kecil menurun.
- Urutan lapisan mengikuti token `z-index`. Toast paling atas, lalu popover,
  dialog, sheet, drawer, tombol melayang, navigasi bawah, kepala menempel.


## 6. Navigasi dan bilah atas

### Desktop dan laptop

- Sidebar kiri 264px: logo/nama di atas, menu berkelompok, pengguna dan
  pengaturan di bawah. Bisa dilipat jadi 72px ikon saja; keadaan lipat
  diingat per pengguna. Bagian menu panjang bisa dilipat (collapse).
- Menu aktif: latar `accent-soft`, teks aksen, penanda bentuk di kiri.
  Bukan warna saja.
- Jumlah menu utama idealnya 5–9. Lebih dari itu kelompokkan; kelompok yang
  jarang dipakai dilipat. Menu tidak boleh menggulir tanpa kendali: yang
  panjang dilipat, bukan dibiarkan.
- Bilah atas 56px menempel: judul halaman di kiri, pencarian menyusut jadi
  ikon, aksi halaman dan profil di kanan. Judul hanya di sini.

### HP dan tablet tegak

- Navigasi bawah tetap 64px, **maksimal 5 tujuan**, label selalu terlihat,
  tujuan aktif ditandai warna dan bentuk ikon terisi. Lebih dari 5 tujuan:
  yang utama 4 di bawah, sisanya masuk tujuan "Lainnya" yang membuka daftar.
- Navigasi bawah tidak hilang di halaman mana pun, termasuk detail. Isi
  diberi bantalan bawah supaya baris terakhir tidak tertutup.
- Bilah atas HP menempel (sticky, lihat di bawah): judul, maksimal dua ikon
  aksi di kanan (cari dan satu lagi). Aksi lain masuk menu titik tiga.
  Kembali adalah panah di kiri bila halaman ini dibuka dari halaman lain.
- Navigasi bawah fix menempel di bawah sebagai bagian layout, bukan
  melayang atau menggantung.
- Aksi utama halaman boleh tombol melayang di atas navigasi bawah, dengan
  syarat bab 16. Refresh mempertahankan posisi dan fokus; pengguna tidak
  dilempar ke beranda.

### Sticky header (kepala menempel)

Bilah atas menempel di semua perangkat, desktop dan HP, dan tetap terlihat
selama isi menggulir. Ini aturan wajib, bukan pilihan.

- **Isinya hanya yang inti:** judul halaman di kiri (satu tempat, tidak
  diulang di isi), pencarian menyusut jadi ikon, satu aksi utama halaman
  bila ada, menu titik tiga, dan profil di kanan. Titik tiga horizontal,
  sejajar satu baris dengan profil di sebelah kirinya, tidak menurun.
  Halaman detail: panah kembali di kiri menggantikan atau mendahului judul.
- **Saat menggulir:** header tetap di atas, isi lewat di belakangnya. Begitu
  isi mulai menggulir, header mendapat garis pemisah bawah atau bayangan
  tipis supaya batasnya jelas; di posisi paling atas rata tanpa bayangan.
  Perubahan bayangan halus, tidak berkedip.
- **Yang menempel dan yang sembunyi:** judul, aksi utama, dan pencarian
  tetap terlihat. Kontrol yang tidak penting menyembunyi atau menyusut saat
  menggulir turun dan kembali saat naik, memakai ambang dua arah supaya
  tidak glitch atau bergetar di batas. Search mengecil jadi ikon dan
  membuka saat diklik; di HP search memang ikon, bukan kolom besar memakan
  baris.
- **Bar chip dan saringan** boleh ikut menempel tepat di bawah header,
  menggulir menyamping dengan tepi memudar, isi lewat di belakangnya.
  Header ditambah bar chip tidak boleh memakan lebih dari sekitar seperlima
  tinggi layar HP.
- **Tidak dobel:** karena judul sudah di header menempel, isi halaman
  langsung ke kartu atau daftar, tanpa judul besar lagi, tanpa progres atau
  statistik yang sudah ada di kartu. Kepala tabel menempel di bawah header,
  bukan tertutup header.
- Panel dropdown dari header melayang di bawahnya: toolbar tetap terlihat,
  halaman tidak terdorong turun, tidak ada penutup abu menutupi judul atau
  isi. Penempatan profil dan titik tiga natural seperti aplikasi umum.

Contoh: daftar panjang di HP digulir ke bawah, judul dan ikon cari tetap di
atas dengan garis pemisah tipis, chip status menempel di bawahnya, daftar
lewat di belakang keduanya. Judul tidak muncul lagi di atas daftar.

### Tablet miring

- Rail 72px ikon berlabel kecil, atau sidebar 264 yang bisa dilipat.
  Navigasi bawah tidak dipakai di tablet miring; ruang bawah untuk isi.
- Detail boleh dua panel: daftar kiri 320–400px, detail kanan. Di HP dan
  tablet tegak detail adalah layar penuh tersendiri.

Contoh: aplikasi gudang punya menu Beranda, Barang, Masuk, Keluar, Laporan,
Pengaturan. Desktop: enam menu di sidebar. HP: Beranda, Barang, Masuk,
Keluar, Lainnya (Laporan dan Pengaturan di dalamnya).

### Navigasi yang bisa dipercaya

- Setiap layar penting punya tautan langsung yang bisa dibagikan dan dibuka
  ulang di keadaan yang sama.
- Tombol kembali memulihkan posisi scroll, saringan, dan isian, bukan
  mengulang dari awal.
- Aksi berbahaya dipisah dari navigasi biasa, tidak bersebelahan dengan
  menu yang sering diketuk.
- Menu yang bukan hak pengguna tidak ditampilkan sama sekali. Menjelaskan
  kenapa menu tidak tersedia membocorkan struktur; jelaskan hanya bila
  pengguna berhak tetapi isinya memang kosong.
- Fokus keyboard tidak pernah tertutup header menempel: beri ruang gulir di
  atas elemen yang menerima fokus.

## 7. Kartu dan kartu statistik

- Satu bahasa kartu di semua menu: permukaan putih, radius 16, bayangan
  kartu, label kecil di atas, isi besar, baris lega. Bukan tiap menu gaya
  sendiri, bukan kartu yang terkesan buru-buru selesai.
- Bukan kartu per item yang semak. Daftar panjang adalah baris berpemisah di
  dalam satu kartu, atau strip datar terbagi. Satu kartu satu kelompok.
  **Tidak ada kartu di dalam kartu**: kartu bersarang dibongkar jadi baris
  berpemisah atau bagian tanpa kotak di dalam kartu yang sama. Satu kesatuan
  informasi satu kartu, tanpa judul-judul seksi di dalamnya.
- Angka ringkasan boleh satu strip datar terbagi, bukan banyak kartu KPI,
  bila angkanya saling terkait dan tidak perlu diketuk satu-satu.
- Kartu sebaris sama tinggi dengan batas atas. Yang pendek menyusut, yang
  panjang menggulir di dalam kartunya. Tidak ada lubang kosong di baris
  kartu: kalau satu kartu jauh lebih pendek, gabung atau pindahkan isinya.

### Kartu statistik ("ini berapa, ini berapa")

Pola ringkasan angka di atas daftar/dashboard:

- Isi kartu: label kecil bahasa manusia, angka besar, dan bila perlu satu
  baris pembanding singkat. Tanpa subteks penjelasan.
- Jumlah sebaris: HP 2 kolom, tablet tegak 3–4, desktop 4–6. Lebih dari 6
  kartu statistik di satu layar berarti sebagian bukan statistik penting;
  pindahkan ke laporan.
- Kartu statistik yang mewakili saringan **bisa diketuk untuk menyaring**
  daftar di bawahnya, dan terlihat bisa diketuk. Keadaan terpilih ditandai
  border aksen. Ketuk lagi melepas saringan. Ini cara tercepat menjawab
  "yang bermasalah mana saja".
- Angka berubah dengan rolling numbers, bukan melompat. Angka nol tetap
  ditampilkan bila kartunya memang penanda keadaan; kartu yang datanya belum
  ada tidak ditampilkan.
- Statistik tidak dobel: angka yang sama tidak muncul di kartu dan di judul
  daftar dan di chip sekaligus. Pilih satu tempat, biasanya kartu. Angka
  pendamping cukup di kartu yang sama dengan angka utama. Kartu yang bisa
  diketuk menyaring tidak didobel chip saringan untuk saringan yang sama,
  lihat bab 11.

Contoh: di atas daftar tugas ada kartu "Semua 128", "Berjalan 42",
"Lewat tenggat 7", "Selesai minggu ini 31". Ketuk "Lewat tenggat" menyaring
daftar jadi 7 itu saja.

## 8. Daftar, kartu daftar, atau tabel: memilih bentuk

Keputusan berdasarkan jumlah kolom yang benar-benar perlu dibandingkan dan
perangkatnya, bukan kebiasaan.

| Keadaan | Bentuk |
|---|---|
| Perlu membandingkan banyak kolom sejajar (angka, tanggal, status) dan layarnya lebar | Tabel |
| Tiap item punya judul, meta, status; dibaca satu per satu | Daftar baris |
| Item punya gambar/cover dan pilihan visualnya penting | Kartu daftar (grid) |
| HP dan tablet tegak, hampir selalu | Daftar baris |
| Data di bawah 10 item dan sederhana | Daftar baris, tanpa pagination |

Aturan kerasnya:

- **HP tidak memakai tabel lebar.** Tabel di HP diubah jadi daftar baris:
  judul, satu baris meta, penanda status di kanan, chevron. Tabel yang
  ditumpuk jadi pasangan label:nilai berulang adalah cacat.
- Tabel hanya di tablet miring ke atas, dan hanya bila kolomnya memang
  dibandingkan. Tabel 2 kolom sebenarnya daftar; buat daftar.
- Kartu daftar (grid) hanya bila gambar atau warna item membantu memilih.
  Grid kartu untuk data teks biasa membuang ruang dan memperlambat memindai.
  Kolom grid: HP 2, tablet tegak 3, desktop 4–6.
- Satu daftar satu bentuk. Tidak campur tabel di atas dan kartu di bawah
  untuk data yang sama.
- Urutan bawaan: yang paling perlu dilihat dulu. Lewat batas dan tenggat
  terdekat di atas, bukan urutan dibuat, bukan abjad, kecuali daftar memang
  kamus nama.

Contoh: daftar karyawan dengan jabatan, unit, status, tanggal masuk perlu
dibandingkan antar orang, jadi tabel di desktop dan daftar baris di HP.
Daftar pengumuman dibaca satu per satu, jadi daftar baris di semua perangkat.
Galeri foto kegiatan jadi grid kartu karena gambarnya yang dipilih.

## 9. Tabel

- Kepala kolom menempel saat menggulir. Baris 48px, padat 40px hanya untuk
  tabel data sangat banyak di desktop. Garis pemisah antar baris, tanpa
  garis vertikal.
- Kolom: yang paling dikenali di kiri (nama/judul), status dan aksi di
  kanan. Angka rata kanan, teks rata kiri, status dan tanggal tidak
  berantakan posisinya. Maksimal sekitar 7 kolom terlihat; sisanya masuk
  detail atau pilihan kolom.
- Kolom prioritas: tentukan urutan pentingnya. Layar menyempit, kolom
  kurang penting hilang duluan, bukan tabel menggulir menyamping tanpa
  kendali. Gulir menyamping hanya untuk tabel yang memang lebar datanya,
  dengan kolom nama menempel di kiri.
- Sortir: kepala kolom yang bisa disortir terlihat bisa diklik, arah sortir
  ditandai panah. Sortir bawaan sesuai bab 8. Sortir tidak mengacak posisi
  pengguna; halaman kembali ke pertama sesudah sortir berubah.
- Aksi baris: satu aksi utama terlihat, sisanya menu titik tiga di kanan.
  Seluruh baris membuka detail bila memang ada detailnya.
- Baris terpilih untuk aksi massal: checkbox di kiri muncul saat mode pilih
  atau selalu di desktop padat data. Aksi massal muncul sebagai bilah
  melayang di bawah, menyebut jumlah terpilih.
- Total dan ringkasan tabel di kaki yang menempel, bukan di halaman lain.
- Tabel kosong, loading, dan hasil saringan kosong mengikuti bab 18.

Contoh: tabel stok 6 kolom (Barang, Kategori, Lokasi, Stok, Status, aksi).
Di tablet miring Kategori hilang. Di HP jadi daftar baris: nama barang,
meta "Lokasi · Stok 12", penanda status di kanan.

### Tabel yang bisa diurutkan dan dibaca mesin

- Kepala kolom yang bisa diurutkan menunjukkan arah urut dan terbaca
  pembaca layar sebagai keadaan urut, bukan hanya panah gambar.
- Teks rata kiri, angka rata kanan, status di tengah, aksi di kanan.
- Striping, hover, dan penanda terpilih tidak dipakai bertiga sekaligus:
  satu penanda yang jelas supaya tidak semak.

## 10. Pagination dan server-side

### Kapan pagination, kapan gulir terus, kapan muat semua

| Jumlah data | Perlakuan |
|---|---|
| Sampai 50 item | Muat semua, tanpa pagination |
| 51–500 item, daftar dibaca santai (HP) | Muat bertahap saat menggulir, 20–30 sekali muat |
| Di atas 500, atau pengguna perlu melompat dan tahu total | Pagination bernomor |
| Tabel kerja desktop, data berapa pun di atas satu halaman | Pagination bernomor |
| Hasil pencarian/saringan | Ikuti aturan yang sama dari jumlah hasilnya |

- Pagination bernomor wajib menampilkan: total data ("128 barang"),
  rentang yang tampil ("1–25 dari 128"), tombol sebelum/sesudah, dan nomor
  halaman dengan elipsis untuk halaman banyak. Halaman aktif ditandai jelas.
- Ukuran halaman: desktop 25 bawaan, boleh dipilih 10/25/50/100. HP 20.
  Pilihan ukuran halaman diingat.
- Gulir tak berujung hanya untuk daftar santai, bukan tabel kerja: pengguna
  tabel perlu tahu sudah sampai mana dan bisa kembali ke posisi semula.
  Gulir tak berujung wajib ada penanda memuat di bawah dan berhenti jujur
  di akhir ("Sudah semua").
- Ganti halaman: isi lama tetap tampil sampai isi baru siap atau diganti
  skeleton seukuran daftar, posisi gulir kembali ke atas daftar, fokus tidak
  hilang. Halaman tidak berkedip kosong.
- Saringan, sortir, atau pencarian berubah: kembali ke halaman pertama.
- Posisi daftar dipertahankan saat kembali dari detail: halaman, saringan,
  dan posisi gulir sama seperti ditinggalkan.

### Kapan server-side

Server-side berarti saring, sortir, cari, dan pagination dikerjakan server,
browser hanya menerima satu halaman hasil.

| Jumlah data total | Cara |
|---|---|
| Sampai 500 baris ringan | Boleh client-side, semua dimuat sekali |
| 500–5.000 | Server-side untuk pagination dan cari; saring ringan boleh client |
| Di atas 5.000, atau data terus bertambah | Server-side semuanya |

- Ambang diturunkan bila barisnya berat (banyak kolom, gambar) atau
  penggunanya banyak di jaringan lambat. Ragu-ragu, pilih server-side.
- Pencarian server-side memakai jeda ketik (debounce) 300ms, membatalkan
  permintaan lama, dan menampilkan penanda memuat kecil di bidang cari,
  bukan mengosongkan daftar tiap ketikan.
- Hitungan kartu statistik dan chip saringan datang dari server sebagai
  angka, bukan dihitung dari halaman yang sedang tampil.
- Ekspor mengambil seluruh hasil saringan dari server, bukan halaman yang
  sedang tampil saja, dan menyebut jumlahnya sebelum mengunduh. Daftar dan
  ekspor tidak terpotong diam-diam; bila ada batas, batasnya dinyatakan.

Contoh: daftar barang 311 unit dimuat semua sekali, cari dan saring di
browser terasa seketika. Daftar transaksi 80.000 baris wajib server-side:
pagination 25 per halaman, cari dengan jeda 300ms, total dari server.

## 11. Pencarian, saringan, sortir

- Pencarian satu tempat per daftar. Bila pencarian header sudah mencakup
  daftar itu, pencarian lokal di daftar dihapus.
- Saringan satu tempat dan ringkas, tidak dobel: kartu statistik yang bisa
  diketuk menyaring, chip saringan, dan sheet filter tidak menampilkan
  saringan yang sama bertiga. Pilih satu jalan utama per saringan, biasanya
  chip untuk yang sering dan kartu statistik hanya bila angkanya memang
  ringkasan yang menyaring, bukan keduanya untuk status yang sama. Filter
  lanjutan dilipat di satu tombol Saring dengan hitungan aktif, jangan
  disebar di beberapa baris atau tempat. Di HP pencarian menyusut jadi ikon di
  bilah atas atau satu bidang di atas daftar; tidak memakan layar pertama
  bersama tab dan chip sekaligus. Maksimal dua baris kontrol sebelum daftar
  HP, semuanya dihitung.
- Chip saringan untuk saringan yang paling sering: status, kategori,
  periode. Baris chip menggulir menyamping, tepi memudar, scrollbar
  tersembunyi, dan boleh menempel di bawah sticky header. Chip aktif jelas,
  ketuk lagi melepas. Semua chip atau tab yang setara harus terlihat atau
  jelas bisa digulir; tidak ada yang offside terpotong di lebar HP umum
  360, 390, dan 430.
- Saringan lanjutan masuk sheet/drawer filter dengan hitungan filter aktif
  di tombolnya, tombol Terapkan dan Bersihkan. Saringan tidak tersembunyi
  tanpa tanda: yang aktif selalu terlihat sebagai chip atau hitungan.
- Periode waktu memakai pilihan cepat (Hari ini, Minggu ini, Bulan ini)
  sebelum kalender rentang. Kalender rentang hanya bila memang perlu
  tanggal bebas.
- Hasil kosong karena saringan dibedakan dari data memang kosong, dengan
  tombol membersihkan saringan. Lihat bab 18.
- Keadaan saringan, sortir, dan halaman tersimpan di alamat halaman atau
  sesi, supaya kembali dari detail dan membagikan tautan tidak mengulang
  dari nol.


## 12. Form

- Label di atas field, singkat, bahasa manusia, tidak duplikat dengan judul
  form atau subteks. Placeholder adalah contoh isi singkat, bukan pengganti
  label dan tidak berisi teks yang sama dengan labelnya. Tanpa teks bantuan
  dekoratif, tanpa tulisan "(opsional)" berulang.
- Satu kolom di HP selalu. Desktop dua kolom hanya untuk field pendek yang
  berpasangan alami (tanggal mulai/selesai, kota/kode pos); field panjang
  tetap satu kolom. Form maksimal lebar 640px.
- Urutan field mengikuti urutan berpikir pengguna, yang wajib dan paling
  menentukan di atas. Field yang muncul karena pilihan sebelumnya tampil di
  bawah pemicunya, bukan di tempat lain.
- Hanya field wajib dan aksi inti yang tampil. Sisanya dilipat di bagian
  Detail. Field tidak wajib tidak diberi tulisan "opsional" berulang;
  tandai yang wajib saja bila campur.
- Nilai yang bisa diturunkan terisi otomatis dan bisa diubah: tanggal hari
  ini, pengguna yang login, lokasi terakhir, pilihan terakhir. Tidak
  ditanyakan dari kosong. Tapi otomatis tidak menebak yang berisiko: jangan
  memilih pilihan pertama diam-diam, jangan mengisi nilai baik atau bawaan
  yang belum diperiksa. Saran otomatis ditandai sebagai saran, belum
  terpilih, satu ketuk untuk memakai. Isian manual tidak ditimpa hasil
  otomatis, foto, atau AI; koreksi pengguna yang menang.
- Banyak item sekaligus disimpan sekali: baris per item dalam satu form,
  bukan mengulang form yang sama berkali-kali.
- **[WAJIB]** Keadaan field dari warna border **ditambah tanda bukan
  warna**: terisi border aksen tebal 2px, kosong border biasa, salah
  border merah tebal dengan latar merah lembut, label merah, **ikon
  peringatan, dan pesan singkat di bawah field yang menjelaskan
  kesalahannya** ("Jumlah harus lebih dari 0", bukan "Tidak valid").
  Warna saja bertentangan dengan aksesibilitas: pengguna buta warna dan
  layar silau tidak melihat bedanya. Pesan yang sama dibacakan pembaca
  layar dan terhubung ke field-nya; fokus pindah ke field salah pertama;
  ringkasan error tidak dobel dengan tanda di field.
- Benar: border merah + ikon + "Tanggal selesai sebelum tanggal mulai".
  Salah: border merah saja, pengguna menebak salahnya di mana.
- Cara uji: tampilkan form salah dalam skala abu; kesalahan dan sebabnya
  harus tetap ketahuan tanpa warna.
- Validasi saat field ditinggalkan dan saat simpan, bukan meneriaki saat
  masih mengetik. Simpan gagal tidak menghilangkan isian.
- Kotak teks besar selebar layar, membesar mengikuti isi, gampang diketik.
  Penghitung karakter hanya bila ada batas nyata.
- Tombol simpan menempel di kaki sheet/form HP, terjangkau satu tangan,
  label kata kerja jelas. Selama memproses tombol nonaktif dengan penanda
  berputar, tidak bisa dikirim dua kali.
- Keluar dari form berisi meminta konfirmasi. Draf form panjang tersimpan
  otomatis dan ditawarkan saat kembali.
- Form semak di HP menjadi wizard: satu keputusan per layar, penanda
  "1 dari 5", kembali tidak menghapus isian, ringkasan sebelum simpan.
  Wizard dipakai bila field lebih dari sekitar 8 atau ada langkah yang
  bergantung pilihan sebelumnya. Di bawah itu satu form biasa lebih cepat.
  Wizard mengurangi keputusan per layar, bukan menambah langkah.

Contoh: form tambah barang 6 field adalah satu form. Form pendaftaran
anggota 14 field dengan pilihan jenis yang mengubah field berikutnya adalah
wizard 4 langkah.

### Form yang tidak menghukum pengguna

- Jangan memvalidasi sebelum pengguna selesai: periksa saat meninggalkan
  kolom atau saat simpan, bukan tiap ketukan pertama.
- Pesan error hilang begitu isian diperbaiki. Isian tidak hilang saat
  simpan gagal. Tombol simpan tidak dimatikan di awal; kliknya menunjukkan
  yang harus diperbaiki, dan tombol hanya mati selama permintaan berjalan.
- Format pemaaf: spasi dan strip pada nomor telepon, kode, dan nomor kartu
  diabaikan, bukan ditolak. Tempel (paste) tidak pernah diblokir, termasuk
  di kolom kata sandi dan kode sekali pakai.
- Enter saat menyusun aksara (IME) bukan perintah simpan.
- Jangan minta ulang data yang sudah diisi di langkah sebelumnya. Masuk
  (login) menerima tempel dan pengelola kata sandi.
- Form panjang menyimpan draf otomatis dan memberi tahu bila ada perubahan
  belum tersimpan sebelum pengguna pergi.
- Read-only dan disabled berbeda rupa dan makna: read-only bisa disalin,
  disabled tidak bisa diapa-apakan dan alasannya jelas.
- Tanda wajib cukup bintang saja, tanpa tulisan "(wajib)" yang mendobel.
  Bantuan kolom hanya bila formatnya tidak jelas dari label, dan diganti
  pesan error saat salah, bukan menumpuk dua baris.
- Validator warna tetap, ditambah ikon dan pesan error singkat di bawah
  kolom hanya saat salah, supaya warna bukan satu-satunya penanda.

## 13. Pilihan input: select, combo, radio, toggle, dan kawan-kawan

Ini pohon keputusannya. Jawab berurutan:

1. Nyala/mati dan langsung berlaku tanpa tombol simpan? **Toggle.**
2. Ya/tidak di dalam form yang disimpan bersama field lain? **Checkbox**
   atau segmented Ya/Tidak.
3. Satu pilihan dari 2–5 dan semua pilihan penting terlihat? **Radio**
   (daftar tegak) atau **segmented** (sebaris, pilihan pendek).
4. Satu pilihan dari 6–15, namanya dikenal? **Select box.**
5. Satu pilihan dari lebih dari 15, atau pengguna tahu namanya dan ingin
   mengetik? **Combo box** (ketik untuk menyaring).
6. Banyak pilihan boleh dipilih sekaligus? **Checkbox** (sedikit) atau
   **chip pilihan** (banyak, ringkas), combo multi-pilih bila ratusan.
7. Angka dalam rentang dan ketepatan tidak kritis? **Slider.** Angka pasti
   dan kecil? **Stepper** atau input angka.
8. Tanggal/waktu? **Pemilih tanggal/waktu** bawaan perangkat di HP.

### Toggle (switch)

- Untuk pengaturan nyala/mati yang **langsung berlaku** saat digeser, tanpa
  simpan. Label menyebut hal yang dinyalakan, keadaan terlihat dari posisi
  dan warna.
- Jangan untuk pilihan di form yang masih harus disimpan, jangan untuk
  ya/tidak yang akibatnya besar tanpa konfirmasi, jangan berderet untuk
  memilih satu dari banyak.
- Contoh: "Notifikasi WhatsApp" nyala/mati di pengaturan. Bukan untuk
  "Jenis kelamin" dan bukan untuk "Setuju syarat".

### Checkbox

- Untuk ya/tidak di dalam form, dan memilih banyak dari daftar pendek
  (sampai sekitar 8) yang semua terlihat. Kotak 20px, target ketuk baris
  penuh 44px.
- Keadaan sebagian (indeterminate) hanya untuk "pilih semua" di tabel.
- Contoh: "Tampilkan di halaman publik" di form simpan; memilih hari kerja
  Senin–Jumat.

### Radio button

- Satu pilihan dari 2–5 yang semua harus terlihat karena bedanya penting
  dan pengguna perlu membandingkan. Daftar tegak, label boleh dua baris,
  pilihan terpilih ditandai titik dan border aksen pada barisnya.
- Jangan lebih dari 5; selebihnya select/combo. Jangan untuk nyala/mati.
- Contoh: tingkat prioritas Rendah/Sedang/Tinggi; cara bayar Tunai/Transfer/
  QRIS dengan keterangan singkat tiap pilihan.

### Segmented control

- Satu pilihan dari 2–4 yang labelnya pendek dan sekelas: tampilan,
  periode, ya/tidak. Sebaris dalam satu wadah, yang aktif berlatar aksen
  atau putih terangkat.
- Di HP maksimal 3 segmen supaya label tidak terpotong. Bukan untuk pilihan
  berlabel panjang.
- Contoh: "Hari ini | Minggu ini | Bulan ini"; "Daftar | Kalender".

### Chip pilihan

- Banyak pilihan ringkas yang boleh dipilih beberapa, atau satu pilihan
  cepat yang sering diganti. Chip aktif berlatar aksen. Baris chip
  menggulir menyamping di HP.
- Untuk saringan daftar, chip adalah bentuk baku. Untuk form, chip hanya
  bila pilihannya pendek dan jumlahnya di bawah sekitar 12.
- Contoh: saring status Semua/Berjalan/Selesai; memilih kategori
  pengumuman.

### Kontrol native per perangkat

Pilihan memakai kontrol yang terasa native di perangkatnya: chip, segmented,
dan sheet pilihan di HP, bukan select bawaan browser yang terasa web dan
bukan dropdown kecil desktop dipaksakan ke HP. Select box di bawah ini
berarti bidang pemilihnya; di HP ia membuka sheet daftar, di desktop
dropdown. Pemilih data besar memakai pencarian server-side, bukan daftar
100 pertama; yang terpilih jadi chip yang bisa dihapus.

### Select box

- Satu pilihan dari 6–15 yang namanya sudah dikenal dan tidak perlu
  diketik. Di HP membuka sheet daftar pilihan, bukan dropdown kecil
  desktop. Pilihan terpilih ditandai centang.
- Jangan untuk 2–5 pilihan penting (pakai radio/segmented), jangan untuk
  ratusan pilihan (pakai combo), jangan menyembunyikan pilihan yang akibatnya
  besar.
- Contoh: memilih provinsi dari daftar pendek wilayah kerja; memilih tahun
  anggaran.

### Combo box

- Satu atau banyak pilihan dari daftar panjang (di atas 15, sampai ribuan)
  yang pengguna tahu namanya: ketik untuk menyaring, hasil muncul di bawah,
  pilih dengan ketuk atau papan ketik. Pencarian server-side dengan jeda
  300ms bila datanya besar.
- Tampilkan keterangan pembeda di hasil (unit, kota, kode) supaya pilihan
  mirip tidak tertukar. Keadaan tidak ditemukan menawarkan jalan keluar,
  misalnya tombol tambah baru bila memang boleh.
- Nilai terpilih tampil sebagai chip di dalam bidang untuk multi-pilih,
  bisa dihapus satu-satu.
- Contoh: memilih penanggung jawab dari 200 pegawai; memilih barang dari
  katalog ribuan. Select box untuk ini adalah cacat.

### Slider, stepper, input angka

- Slider untuk nilai rentang yang terasa, bukan dihitung: kecerahan,
  volume, persentase perkiraan. Nilai angka tetap ditampilkan.
- Stepper (− nilai +) untuk jumlah kecil 0–20: jumlah unit, jumlah peserta.
- Input angka dengan papan ketik angka di HP untuk nilai pasti besar:
  harga, stok, tahun. Format ribuan tampil saat tidak sedang diketik.
- Contoh: jumlah barang masuk 3 memakai stepper; harga beli memakai input
  angka; ambang peringatan 80 persen memakai slider plus angka.

### Tanggal dan waktu

- HP memakai pemilih bawaan perangkat. Desktop boleh kalender popover.
  Format tampil Indonesia, format simpan baku.
- Rentang tanggal: pilihan cepat dulu, kalender rentang sesudahnya.
  Tanggal akhir tidak boleh sebelum tanggal mulai; yang salah ditandai
  merah, bukan diam-diam ditukar.
- Contoh: tenggat tugas satu tanggal; laporan periode memakai chip
  "Bulan ini" dan kalender rentang sebagai pilihan terakhir.

### Unggah berkas, foto, kamera

- Tile tambah foto kecil, sejajar thumbnail di semua tempat dan pas dengan
  kotaknya. Desktop mendukung seret-letakkan banyak berkas, tempel dari
  papan klip, dan seret untuk mengurut ulang; HP ketuk membuka
  kamera/galeri. Jenis dan ukuran berkas disebut sebelum memilih, bukan
  sesudah gagal; berkas bukan foto atau terlalu besar ditolak singkat.
- Sesudah jepret, kamera tertutup sendiri kembali ke form; keadaan
  memproses langsung terlihat supaya tidak diunggah dua kali.
- Hasil baca otomatis (OCR/AI) terpetakan ke field dan ditandai sebagai
  saran. Isian manual tidak ditimpa diam-diam. Yang tidak terbaca
  dikosongkan untuk diisi manusia, bukan dikarang.
- Gambar tampil utuh, bisa diurut ulang, dihapus dengan konfirmasi ringan
  dan urungkan.

### Keadaan semua input

- Kosong, terisi, fokus, salah, nonaktif, dan memuat pilihan dirancang
  untuk tiap kontrol. Pilihan yang sedang dimuat menampilkan skeleton atau
  penanda kecil, bukan daftar kosong yang menipu.
- Nonaktif disertai alasan yang bisa ditemukan pengguna; kontrol mati tanpa
  penjelasan adalah cacat.

## 14. Tombol dan aksi

- Tiga tingkat: utama (latar aksen), sekunder (putih berborder), teks/ikon.
  Bahaya merah hanya untuk aksi merusak. **Satu tombol utama per layar**
  atau per dialog.
- Tinggi 44px, bantalan horizontal 16px. Desktop padat boleh 36px untuk
  aksi sekunder di tabel. Label kata kerja jelas, ikon pendamping bila
  membantu, bukan menggantikan label untuk aksi penting di HP.
- Keadaan lengkap: hover, tekan, fokus cincin aksen, nonaktif redup tidak
  bisa diklik, memproses berputar tanpa berubah ukuran.
- Aksi sekunder dan merusak masuk menu titik tiga paling kanan bila layar
  sudah punya aksi utama, bukan barisan tombol tambahan. Tombol tambah yang
  sama tidak ada dua; satu urusan tautan atau bagikan cukup satu tombol,
  jangan banyak tombol membingungkan. Aksi merusak selalu konfirmasi menyebut benda yang dihapus,
  dan bila bisa dibatalkan tawarkan urungkan.
- Tombol yang membuka sheet/dialog tidak berpura-pura menyimpan. Label
  sesuai yang terjadi saat ditekan.

Contoh: halaman detail punya tombol utama "Selesaikan", sekunder "Ubah",
dan titik tiga berisi "Duplikat", "Arsipkan", "Hapus" merah di paling bawah.

## 15. Chip, badge, avatar, progres

- Chip filter pill; aktif berlatar aksen atau `accent-soft` berborder
  aksen. Hitungan di chip hanya bila membantu memilih, dan angkanya nyata.
- Badge status: titik/ikon plus teks singkat, latar lembut warna status.
  Status menyimpang yang penting cukup penanda kecil jelas; rincian di
  detail. Badge tidak berderet lebih dari dua di satu baris daftar.
- Avatar: foto bila ada, inisial berwarna turunan aksen bila tidak. Ukuran
  32 daftar, 40 detail, 24 tumpukan anggota. Tumpukan maksimal 4 lalu "+3".
  Nama selalu bisa ditemukan, tidak hanya avatar.
- Progress bar: rel `surface-muted`, isi aksen, persen di kanan bar atau di
  ujungnya, satu tempat saja tidak dobel. Lewat batas berubah merah hanya
  bila memang aturan produknya begitu. Tinggi 8px, radius pill.
- Penanda jumlah (badge angka) di menu/tab hanya untuk yang perlu tindakan,
  bukan semua angka. Nol tidak ditampilkan.


## 16. Tab, accordion, collapse, dan lapisan melayang

### Tab

- Tab untuk membagi satu benda jadi beberapa pandangan sejajar, maksimal
  sekitar 5, label pendek. Di HP tab menggulir menyamping dengan tepi
  memudar. Tab aktif ditandai garis aksen dan teks tebal.
- Bukan untuk langkah berurutan (itu wizard), bukan untuk saringan (itu
  chip), bukan menyembunyikan aksi utama.
- **Tidak ada tab di dalam tab.** Tab bersarang dibongkar: tingkat kedua jadi
  chip saringan, accordion, atau daftar biasa. Begitu juga tidak ada kartu
  di dalam kartu dan tidak ada dialog di atas dialog; bersarang adalah tanda
  strukturnya perlu disederhanakan.
- Detail di HP satu layar tanpa tab bila isinya muat digulir: satu tombol
  besar untuk keadaan sekarang, sisanya dilipat di bawah.

### Accordion dan collapse

- Bagian dan panel panjang bisa dilipat. Yang utama terbuka, lanjutan
  tertutup. Keadaan lipat diingat selama sesi, dan per pengguna bila
  pengaturannya menetap.
- Kepala lipatan adalah target ketuk penuh 44px, panah berputar mengikuti
  keadaan, animasi tinggi mulus 200ms tanpa melompat.
- Collapse untuk bagian dan panel, bukan memaksa daftar utama HP dilipat.
  Daftar status di HP boleh berkelompok lipat bila kelompok selesai panjang.
- Sidebar, kelompok menu, panel saring, dan bagian detail semuanya memakai
  pola lipat yang sama.

### Sheet, drawer, dialog, popover

- **Sheet bawah HP**: modal HP adalah sheet penuh 100dvh, kepala tetap, isi
  menggulir di dalam, kaki Tutup/Simpan menempel terjangkau satu tangan.
  Sheet pilihan pendek boleh setengah layar dan bisa ditarik. Kaki tidak
  terpotong di HP pendek atau miring.
- **Dialog desktop/tablet**: di tengah, lebar mengikuti isi, maksimal 640px
  form dan 480px konfirmasi. Fokus terperangkap, Esc menutup, fokus kembali
  ke pemicu.
- **Drawer**: panel samping untuk saringan dan detail ringkas di desktop/
  tablet miring. Isinya satu keputusan jelas dengan Terapkan dan Bersihkan.
- **Popover/menu titik tiga**: menempel natural di bawah pemicunya, melayang
  di atas isi, tidak mendorong halaman, tidak keluar layar, tidak menutupi
  bilah atas. Di HP menu aksi panjang menjadi sheet.
- Satu lapisan melayang pada satu waktu. Ketuk luar dan tombol kembali
  menutup lapisan teratas dulu, bukan keluar halaman.

### Tooltip, toast, banner, tombol melayang

- Tooltip hanya desktop untuk tombol ikon dan keterangan singkat. Di HP
  tidak ada tooltip; label harus terlihat.
- Toast satu baris singkat, di atas pada HP, pojok bawah desktop, hilang
  sendiri 3–4 detik, tidak menutupi aksi utama. Popup dan banner juga tidak
  menutupi aksi utama yang sedang dipakai. Aksi yang bisa dibatalkan
  menawarkan Urungkan. Toast tidak membocorkan tautan rahasia, token, atau
  kata sandi.
- Banner untuk keadaan yang menetap: offline, data contoh, pemeliharaan.
  Satu banner pada satu waktu, bisa ditutup bila tidak kritis.
- Tombol melayang (FAB) hanya untuk satu aksi utama halaman daftar di HP.
  Menyusut jadi ikon saat menggulir turun, label kembali saat naik atau
  berhenti. Tidak menutupi isi: baris terakhir tetap terbaca penuh.
  Desktop tidak memakai FAB; aksinya di bilah atas.

Contoh: daftar barang di HP punya FAB "+ Barang". Detail barang tidak punya
FAB; aksinya tombol besar di kaki layar.

### Lapisan melayang yang sopan

- Dialog memerangkap fokus di dalamnya, Esc menutup, dan fokus kembali ke
  tombol yang membukanya.
- Satu umpan balik satu tempat: toast, banner, dan pesan sebaris tidak
  dipakai bersamaan untuk kejadian yang sama. Toast hanya keberhasilan
  ringan dan hilang 3-5 detik; error menetap sampai diperbaiki atau
  ditutup. Toast dengan tombol Urungkan diberi waktu lebih lama.
- Konfirmasi hanya untuk tindakan yang tidak bisa dibatalkan. Bila ada
  Urungkan, jangan dialog juga. Satu mekanisme, bukan dua.

## 17. Grafik, kalender, garis waktu

- Grafik hanya bila bentuknya menjawab pertanyaan lebih cepat daripada
  angka. Satu grafik satu pertanyaan, judulnya pertanyaan itu dalam bahasa
  manusia.
- Jenisnya: batang untuk membandingkan kategori, garis untuk perubahan
  waktu, donat hanya untuk bagian dari keseluruhan dengan maksimal 5
  bagian, angka besar saja bila yang penting satu nilai.
- Warna grafik turunan aksen dan netral; status hanya untuk seri status.
  Sumbu dan label terbaca, nilai persis bisa dilihat saat disentuh/diarahkan.
- HP: grafik satu kolom, label tidak bertumpuk; yang tidak muat jadi daftar
  angka. Grafik tidak menggulir menyamping.
- Kalender untuk data yang memang tanggal: agenda, tenggat, jadwal. HP
  agenda daftar dulu, kalender bulan sebagai pandangan kedua. Desktop boleh
  kalender penuh dengan acara sebagai chip.
- Garis waktu untuk riwayat berurutan: titik, waktu, kejadian, pelaku.
  Terbaru di atas kecuali cerita memang dibaca dari awal.

### Grafik yang jujur dan terbaca

- Jenis grafik mengikuti pertanyaan: tren garis, perbandingan batang,
  bagian dari keseluruhan hanya bila kategori sedikit (maksimal lima untuk
  lingkaran), sebaran titik.
- Label langsung di data atau legenda, pilih satu, bukan keduanya dobel.
  Sumbu berlabel dan terbaca, garis bantu tipis, angka terformat lokal.
- Data besar diagregasi sebelum digambar. Grafik punya ringkasan teks untuk
  pembaca layar dan alternatif tabel bila angkanya penting.
- Keadaan kosong, loading, dan error grafik dirancang seperti keadaan
  layar lain, bukan kotak kosong.
- Peta, bila dipakai: atribusi wajib, alternatif teks, bisa dioperasikan
  tanpa seret, warna bukan satu-satunya penanda, popup berisi teks bukan
  HTML mentah, penanda berkelompok saat rapat, hormat reduced motion.

## 18. Keadaan kosong, loading, error, offline

- Setiap layar dirancang empat keadaannya: ada data, kosong, loading,
  error. Loading memakai skeleton berbentuk seperti isinya, bukan pemutar
  di tengah layar kosong. Skeleton tidak berkedip kasar.
- Kosong dibedakan dua: **memang belum ada data** (satu kalimat + tombol
  membuat yang pertama) dan **saringan terlalu sempit** (satu kalimat +
  tombol membersihkan saringan). Tanpa ilustrasi besar memakan layar.
- Error menyebut apa yang gagal dalam bahasa manusia dan menawarkan coba
  lagi. Isian dan posisi pengguna tidak hilang. Kode error teknis tidak
  ditampilkan ke pengguna biasa.
- Offline dinyatakan jujur dengan banner. Yang menunggu terkirim ditandai
  "menunggu", bukan pura-pura terkirim. Saat tersambung lagi, antrean
  terkirim dan kabarnya singkat.
- Fitur belum aktif tidak tampil sebagai aktif: keluar dari navigasi atau
  penanda jelas. Tombol yang belum jalan tidak dipasang.

### Performa yang terasa pengguna

- Gambar format modern, ukuran sesuai tampilannya, ruangnya dicadangkan
  supaya isi tidak melompat saat gambar datang.
- Skeleton untuk menunggu lebih dari sekitar satu detik; di bawah itu
  tampilkan langsung tanpa kedipan skeleton.
- Umpan balik ketukan terasa di bawah 100ms: keadaan tekan, spinner tombol,
  atau perubahan optimistis yang jujur bila gagal.
- Pencarian diberi jeda ketik sekitar 300ms sebelum meminta ke server.
- Daftar sangat panjang di dalam satu halaman boleh dirender sebagian
  (virtualisasi) sebagai teknik tak terlihat, bukan alasan mengganti
  pagination menjadi scroll tanpa akhir.

## 19. Scroll dan collapse

- **[BAWAAN]** Scrollbar disembunyikan di daerah yang gulirnya jelas:
  halaman, baris chip, modal, sheet, sidebar, isi kartu. Menggulir roda,
  sentuh, dan papan ketik tetap jalan; fokus tetap terlihat; posisi gulir
  bisa ditebak dari kepala menempel dan tepi memudar.
- **[WAJIB] Scrollbar tidak mutlak disembunyikan.** Daerah gulir yang sulit
  ditemukan wajib punya indikator yang terlihat: tabel lebar yang menggulir
  menyamping, panel kode/log panjang, dan daerah gulir dalam yang tidak
  jelas batasnya memakai scrollbar tipis yang terlihat, atau indikator
  posisi plus tepi memudar dan bayangan yang menunjukkan masih ada isi.
  Pengguna tidak boleh menebak ada kolom tersembunyi di kanan.
- Benar: tabel 12 kolom punya scrollbar mendatar tipis dan kolom pertama
  menempel. Salah: tabel terpotong rapi tanpa tanda, kolom status di kanan
  tidak pernah ketahuan.
- Cara uji: pengguna baru harus bisa menjawab "masih ada isi di kanan/bawah?"
  tanpa mencoba menggulir dulu.
- Kontrol penting menempel: sticky header (bab 6), kepala tabel, kaki sheet,
  bilah aksi massal. Yang tidak penting menyembunyi saat menggulir.
  Pencarian menyusut jadi ikon. Kepala menyusut memakai ambang dua arah
  supaya tidak bergetar di batas.
- Bagian yang sekali diatur atau jarang dibuka dibuat collapse, tertutup
  secara bawaan, keadaannya diingat per pengguna dan konteks, panah berputar
  mengikuti keadaan. Tapi daftar utama di HP tidak dilipat; daftar biasa
  dengan chip status di bawahnya lebih sederhana dan langsung terlihat.
  Kelompok menu sidebar panjang dilipat, bukan dibiarkan menggulir tanpa
  kendali; tombol lipat sidebar di dekat akun, bermorph ke rail.
- Gulir menyamping hanya bila datanya memang begitu: baris chip, papan
  kolom, garis waktu, tabel sangat lebar. Kepala yang harus terlihat tidak
  ikut hilang.
- Tidak ada gulir bersarang yang berebut. Satu daerah gulir utama per layar.
- Daftar panjang memakai pagination atau muat bertahap sesuai bab 10, bukan
  memuat ribuan baris sekaligus sampai halaman berat.

## 20. Motion

- Motion lengkap dan native: shared element daftar ke detail, spring untuk
  sheet dan tombol, morph perubahan bentuk kontrol, stagger halus daftar
  masuk, layout animation saat urutan/ukuran berubah, rolling numbers angka
  berubah, exit saat elemen pergi, skeleton saat menunggu.
- Arah mengikuti asal: detail naik, tutup turun, sheet dari bawah, tab
  mengikuti urutan tab, drawer dari sisinya.
- Durasi token: 120ms hover/tekan, 200ms kebanyakan transisi, 320ms sheet
  dan pindah layar. Stagger 40ms per item, berhenti sesudah beberapa item.
- Animasi menyusut dan menggulir tidak glitch, berkedip, atau melompat.
  Perubahan keadaan tampil seketika; menu tidak terpotong dan tidak keluar
  layar. Animasi tidak menunda pekerjaan: pengguna bisa mengetuk sebelum
  animasi selesai.
- Data berubah tampil saat itu juga tanpa refresh: angka dan daftar
  terupdate di tempat, perubahan dari pengguna lain muncul sendiri. Refresh
  dan kembali menjaga posisi, fokus, dan konteks; pengguna tidak dilempar
  ke beranda.
- Sheet dan drawer bisa diseret untuk menutup, Esc menutup drawer dan
  dialog. Pill navigasi dan segmented bermorph mengikuti pilihan.
- **Reduced motion dihormati** dari pengaturan sistem, dengan pilihan
  pengguna Sistem, Kurangi, atau Penuh bila tersedia. Gerak besar diganti
  pudar singkat.
- Motion tidak menutupi layout semak. Layar semak tetap gagal.

### Gerak yang bisa disela

- Animasi keluar lebih cepat dari masuk, sekitar 60-70% durasinya.
  Urutan berjenjang (stagger) 30-50ms antar unsur, bukan serentak semua.
- Animasi bisa disela dan tidak pernah mengunci masukan. Kebenaran keadaan
  tidak bergantung pada peristiwa animasi selesai.
- Arah gerak sama dengan arah hierarki: maju masuk dari kanan atau bawah,
  kembali sebaliknya. Dialog dan sheet muncul dari pemicunya.
- Maksimal satu-dua unsur bergerak mencolok dalam satu layar. Karosel
  berputar sendiri bukan pola bawaan; bila ada, bisa dijeda.

## 21. Ikon

- Satu set ikon garis konsisten: ketebalan sama, sudut membulat. Ukuran
  20px bilah/daftar, 24px aksi utama, 16px di chip.
- Navigasi dan aksi penting selalu ikon plus label. Tombol ikon saja wajib
  label aksesibel dan tooltip desktop.
- Ikon tidak mengisi ruang kosong sebagai hiasan. Ikon status selalu
  berpasangan teks.

### Ikon satu bahasa

- Satu sistem ikon, satu ketebalan garis, satu gaya isi/garis per tingkat.
  Ikon dekoratif disembunyikan dari pembaca layar; ikon bermakna berlabel;
  tombol ikon punya nama dan keadaan.
- Ukuran ikon mengikuti token, sejajar garis dasar teks, kontras ikon
  bermakna minimal 3:1, diuji terbaca pada 16, 24, dan 48px.
- Logo pihak lain memakai berkas resmi, bukan digambar ulang.

## 22. Aksesibilitas

- Target sentuh minimal 44px, jarak cukup antar target. Aksi utama HP
  terjangkau satu tangan; yang merusak tidak di jempol tanpa konfirmasi.
- Kontras bab 3. Aktif, terpilih, status tidak warna saja.
- Fokus papan ketik terlihat walau scrollbar disembunyikan. Urutan tab
  urutan baca. Dialog memerangkap dan mengembalikan fokus. Esc dan tombol
  kembali berperilaku seperti yang diharapkan.
- Label pembaca layar dipertahankan walau teks terlihat dihapus. Gambar
  bermakna berteks alternatif, gambar hias ditandai hias.
- Huruf 200 persen dan zoom 80–125 persen tidak memotong atau menumpuk isi.

### WCAG 2.2 AA sebagai lantai

- **[WAJIB]** Patokan minimumnya WCAG 2.2 tingkat AA
  (https://www.w3.org/TR/WCAG22/): kontras teks 4,5:1 (teks besar 3:1),
  semua fungsi bisa dioperasikan keyboard tanpa jebakan fokus, fokus
  terlihat dan tidak tertutup sticky header, target minimal 24x24px
  (standar ini memakai 44px untuk sentuh), dan tidak ada isi yang hanya
  disampaikan warna, posisi, atau bentuk saja.
- **[WAJIB] Buta warna dirancang, bukan ditambal.** Status, grafik, dan
  validasi selalu berpasangan teks/ikon/pola; pasangan merah-hijau tidak
  pernah jadi satu-satunya pembeda. Uji tampilan dalam simulasi
  deuteranopia dan skala abu sebelum kirim.
- **[WAJIB] Reflow 320px.** Pada lebar 320px CSS (setara zoom 400% di
  layar 1280px) isi mengalir satu kolom tanpa gulir mendatar untuk
  membaca dan tanpa isi hilang/tertumpuk. Pengecualian hanya isi yang
  memang dua dimensi: tabel data, peta, kanvas editor, grafik lebar;
  itu pun kepala dan kontrolnya tetap terjangkau.
- **[WAJIB] Keyboard penuh.** Urutan tab sama urutan baca, jalan pintas
  tidak menabrak pembaca layar, dialog memerangkap dan mengembalikan
  fokus, Esc dan kembali berperilaku wajar, seret selalu punya alternatif
  tombol/keyboard, dan tidak ada fungsi yang hanya muncul saat hover.
- Benar: seluruh alur simpan selesai hanya dengan keyboard, fokus selalu
  terlihat. Salah: tombol aksi hanya muncul saat hover dan tidak bisa
  dicapai Tab.
- Cara uji: cabut mouse, selesaikan pekerjaan utama dengan keyboard;
  kecilkan ke 320px; simulasi buta warna; periksa kontras dengan angka.

### Aksesibilitas yang terukur

- **[WAJIB] Cincin fokus terlihat.** Warna cincin fokus minimal 3:1
  terhadap latar di sekitarnya (token `focus-ring`, bukan warna border
  lembut yang pucat), tebal minimal 2px dengan offset. Sesudah tindakan
  yang mengganti isi di tempat, misalnya pindah halaman pagination,
  fokus keyboard dipertahankan pada kontrol aktifnya, tidak hilang ke
  awal halaman.
- Urutan fokus sama dengan urutan visual. Tautan lewati ke isi utama ada di
  halaman panjang. Hierarki judul berurutan, tidak melompat tingkat.
- Seret (drag) selalu punya alternatif tombol atau keyboard. Gestur khusus
  punya alternatif yang terlihat.
- Target sentuh HP minimal 44px dengan jarak antar target minimal 8px;
  di desktop pointer patokannya 24x24px. Yang wajib area sentuhnya, bukan
  ukuran visualnya: perluas area ketuk tanpa membesarkan gambar.
- Teks membesar mengikuti pengaturan sistem tanpa memotong isi. Zoom
  peramban tidak dimatikan.
- Bantuan konsisten tempatnya. Lencana angka yang berubah diumumkan utuh
  ke pembaca layar tanpa memindahkan fokus.
- Satu gestur utama per wilayah; gestur sistem tidak diblokir; ambang seret
  cukup jauh supaya tidak salah geser saat menggulir.

## 23. PWA: splash screen, ikon, install, offline

Aplikasi web yang bisa dipasang harus terasa seperti aplikasi asli sejak
detik pertama dibuka, bukan halaman web yang menyamar.

### Splash screen

- Isinya hanya logo di tengah dan nama aplikasi di bawahnya. Tanpa slogan,
  tanpa nomor versi besar, tanpa teks berlebih. Logo sekitar 96–128px di HP,
  tidak memenuhi layar dan tidak kekecilan.
- Warna latar splash sama persis dengan warna latar aplikasi
  (`background`), dan warna tema bilah status sama, supaya tidak ada kedip
  putih lalu berubah. Tema gelap memakai splash gelap dengan latar token
  gelap yang sama.
- Splash tampil sekejap selama aplikasi menyiapkan layar pertama, lalu
  morph atau fade halus ke halaman pertama: logo menyusut ke tempatnya di
  bilah atas atau memudar 200–320ms. Splash tidak menahan loading dan tidak
  dibuat menunggu dengan sengaja; aplikasi siap, splash pergi.
- Jangan animasi berputar, jangan bilah progres palsu. Kalau loading memang
  lama, layar pertama tampil dengan skeleton, bukan splash ditahan.
- Ukuran gambar yang disiapkan:
  - Android dan manifest: ikon 192 dan 512, splash dibuat sistem dari ikon
    dan warna latar manifest, jadi warna latar manifest wajib sama dengan
    latar aplikasi.
  - iOS tidak membaca manifest untuk splash; siapkan
    `apple-touch-startup-image` untuk ukuran utama: 1290×2796, 1179×2556,
    1170×2532, 1284×2778, 750×1334 untuk iPhone, dan 2048×2732, 1668×2388,
    1536×2048 untuk iPad. Gambar dibuat dari logo yang sama di tengah latar
    yang sama, bukan desain berbeda per ukuran.
- Logo di splash dan ikon memakai gambar yang sama. Nama di splash sama
  dengan nama pendek di manifest.

Contoh: aplikasi dibuka dari layar utama, latar putih sama dengan aplikasi,
logo biru di tengah, nama di bawahnya, lalu memudar masuk ke daftar yang
sudah berisi skeleton sebentar. Tidak ada layar putih kosong di antaranya.

### Ikon aplikasi

- Siapkan 192 dan 512 untuk manifest, 180 untuk apple-touch-icon, dan
  favicon 32/16 untuk tab browser. Semua dari gambar induk yang sama.
- Ikon maskable: gambar penting aman di zona tengah 80 persen, latar
  memenuhi seluruh kotak, karena Android memotongnya jadi lingkaran atau
  bentuk lain. Logo tidak menyentuh tepi dan tidak terpotong.
- Ikon tidak memakai teks kecil yang tidak terbaca di ukuran layar utama.

### Manifest

- Isi wajib: nama lengkap, nama pendek maksimal sekitar 12 karakter untuk
  label layar utama, ikon 192/512 termasuk maskable, `display: standalone`,
  warna tema sama dengan bilah atas, warna latar sama dengan latar
  aplikasi, alamat mulai ke halaman utama, orientasi mengikuti jenis
  aplikasi (tegak untuk HP operator, bebas untuk yang memang miring).
- Pintasan (shortcuts) hanya untuk 2–4 pekerjaan paling sering, label kata
  kerja jelas, membuka langsung form atau halaman pekerjaannya. Bukan
  daftar semua menu.
- Tangkapan layar di manifest boleh untuk dialog install yang lebih
  meyakinkan, gambarnya layar asli terbaru, bukan mockup lama.

### Install

- Ajakan install muncul di dalam aplikasi sebagai popup atau banner kecil
  dengan tombol **Install** langsung di situ. Dilarang menyuruh pengguna
  membuka menu browser dan mencari sendiri.
- Ditampilkan sesudah pengguna merasakan manfaatnya, misalnya kunjungan
  kedua atau sesudah pekerjaan pertama selesai, bukan detik pertama.
- Bisa ditutup, dan penutupan diingat: tidak muncul lagi minimal beberapa
  minggu. Sudah terpasang, ajakan tidak pernah tampil.
- iOS yang tidak punya tombol install otomatis: tampilkan petunjuk singkat
  bergambar di popup yang sama, tetap di dalam aplikasi.

### Offline dan pembaruan

- Offline: halaman dan data terakhir tetap bisa dibuka, banner jujur
  menyatakan offline, perubahan menunggu terkirim ditandai menunggu.
  Bukan halaman error browser.
- Versi baru siap: kabar kecil "Versi baru siap" dengan tombol **Muat
  Ulang**, muncul saat aman, tidak memaksa di tengah form berisi. Data dan
  isian pengguna tidak hilang karena pembaruan.
- Cache hanya untuk kulit aplikasi dan data yang aman basi. Data yang harus
  segar selalu dicek ke server saat tersambung.

## 24. Proses: sampel, referensi, regresi, QA

Standar ini juga mengatur cara tampilan diputuskan dan dikirim, karena
sebagian besar cacat lahir dari proses, bukan komponen.

- **Role, policy, dan alur dipetakan dulu**, tunggu persetujuan, baru UI.
  Pilihan yang tergantung atasan dibuat dinamis dengan saklar atau template
  yang mudah diganti, tidak di-hardcode, dan tetap sederhana. Yang sudah
  diputuskan tidak ditanyakan lagi.
- **Selera dan layout memakai sampel bernomor.** Beri beberapa sampel,
  pasang hanya yang dipilih, walau bukan rekomendasi. Persetujuan per
  perangkat: pilihan desktop tidak menyetujui versi HP-nya, sampel HP
  dinilai sendiri. Semua sampel boleh ditolak; kembali ke versi sebelumnya
  ditambah satu penyesuaian yang disebut. Arah yang belum pasti selain
  selera: satu versi konkret untuk dinilai.
- **Referensi adalah spesifikasi literal.** Screenshot atau branch yang
  diberikan dicocokkan berdampingan, tidak ditafsir longgar. Dari referensi
  ambil yang cocok; regresi di dalamnya jangan ikut dibawa. Tata letak
  referensi boleh diadopsi, warnanya tetap warna sendiri.
- **Jangan regresi.** Edit baru tidak merusak tampilan yang sudah disetujui
  sebelumnya dan tidak mengembalikan bentuk lama yang sudah diganti. Ubah
  hanya dimensi yang disebut; restyle tidak mengubah logika, API, auth,
  data, atau warna bila tidak diminta. Fitur yang sudah diminta tetap ada
  saat menyederhanakan, jangan ikut hilang.
- **Keputusan berubah dicatat** sebagai ADR baru yang menggantikan lama;
  ADR lama tidak dihapus atau ditimpa diam-diam, indeksnya mutakhir.
- **[WAJIB] QA lulus berdasarkan kriteria, bukan jumlah putaran.** Putaran
  pemeriksaan diulang sampai kriteria kelulusan di bawah terpenuhi semua:
  tidak harus sepuluh kali kalau sudah lulus lebih dulu, dan tidak boleh
  berhenti di putaran ke berapa pun kalau masih ada yang gagal. Tiap
  putaran: screenshot desktop dan HP dilihat satu per satu, temuan
  diperbaiki, lalu diperiksa lagi. Ukuran cek: HP 320, 360, 390, 430,
  tablet 768 dan 1024, desktop 1440, zoom 80, 90, 100, 125, dan 400
  persen, modal juga HP pendek dan miring, keyboard virtual terbuka.
  Klik alur nyata, bukan hanya screenshot, angka overflow, atau test lulus.
- **Kriteria kelulusan QA** (semua harus ya): pekerjaan utama selesai di HP
  dan desktop tanpa jalan buntu; tidak ada temuan semak/duplikat/label
  mentah/lubang kosong pada sapuan terakhir; keadaan kosong, loading,
  error, offline, sesi habis, dan konflik data tampil benar; keyboard
  saja bisa menyelesaikan alur utama dan fokus terlihat; kontras pasangan
  teks lulus angka; reflow 320px tanpa gulir mendatar untuk membaca;
  tidak ada regresi dari tampilan yang sudah disetujui; batas yang belum
  terbukti di perangkat asli dinyatakan polos. Satu saja tidak, QA belum
  lulus dan putaran lanjut.
- **Sapu sebelum kirim:** semak, subteks, label duplikat, judul dobel,
  statistik dobel, fungsi dobel, tombol dobel, pencarian dobel, filter
  dobel, menu dobel, tab dalam tab, kartu dalam kartu, label mentah, lubang
  kosong, tab offside, tombol terpotong, panah keluar kartu, angka tidak
  konsisten, sticky header jalan dan smooth, indikator gulir jelas di daerah yang sulit ditemukan,
  collapse ada, regresi referensi lama. Jangan klaim revisi selesai sebelum
  menyapu seluruh artefak, termasuk caption, footer, dan lampiran.
- **Hasil dikirim sebagai PDF** yang bisa langsung dilihat, hanya bagian
  yang dikerjakan, sebelum dan sesudah, termasuk temuan QA dan pentest,
  perbaikannya, dan batas yang belum terbukti. Demo yang tidak bisa dibuka
  tidak dikirim. Paket lengkap dan file yang dijanjikan benar-benar ada.
- **Lokal dulu, push sesudah persetujuan.** Perombakan dikerjakan dan dicek
  lokal, pengguna memeriksa hasilnya, baru push. Pentest untuk aplikasi
  sendiri, dilaporkan serangan yang dicoba dan gagal, bukan kata tertahan
  saja. Verifikasi seperti penerima: build dari salinan bersih dan cek live
  sesudah deploy. Data contoh untuk screenshot dinyatakan contoh; uji dengan
  foto dan artefak asli, bukan hanya data sintetis. Batas yang belum
  terbukti di perangkat asli dinyatakan polos.
- **Audit berkala** memberi saran saja tanpa mengubah kode sampai
  diperintah, lalu saran sebelumnya diaudit lagi berulang, hasil akhirnya
  PDF.

### Galeri interaktif dan pengujian otomatis [BAWAAN]

Standar ini disertai galeri komponen yang benar-benar bisa dicoba
(`examples/index.html`), bukan mockup: input form asli dengan validasi
berpesan, pilihan input bekerja, tabel dan pagination bisa diklik,
sticky header, collapse, sheet, dialog, toast, keadaan kosong/loading,
dan splash. Token galeri dihasilkan dari frontmatter dokumen ini
(`tools/tokens.mjs`), satu sumber, dan pengujian gagal bila galeri
menyimpang dari token.

Pengujian otomatis (`node tests/run.mjs`) memeriksa hal yang bisa
diukur: sinkron token, kontras teks minimal 4,5:1 dan cincin fokus minimal 3:1, tidak ada luapan
menyamping di lebar 320/390/768/1024/1440, navigasi keyboard dan fokus
terlihat, fokus terkurung di sheet dan dialog dan kembali ke tombol
pembuka sesudah Esc, pesan kesalahan form dan label terhubung,
pagination dan saringan bekerja dan fokus keyboard tetap di tombol
halaman aktif sesudah pindah halaman, angka kartu statistik sama dengan
jumlah daftar saringannya (dihitung dari data yang sama, tidak pernah
diketik tangan), HP menampilkan daftar judul-meta-status bukan tabel
berkolom tersembunyi, serta visual regression desktop dan HP terhadap
acuan dengan toleransi 1,5% piksel.

Visual regression dipatok supaya stabil lintas mesin: satu lingkungan
utuh, bukan hanya versi browser. Lingkungan sahnya adalah OS runner CI
yang dipatok persis (`ubuntu-24.04`, lihat `PINNED_OS` di
`tests/run.mjs`), Chromium versi tertentu (`PINNED_CHROMIUM`, dipasang
persis di CI), dan font galeri terbundle (`examples/fonts/`, subset
Noto Sans), bukan font yang kebetulan terpasang di mesin. Acuan dibuat
di lingkungan yang sama dengan CI itu, dan lingkungannya dicatat di
`tests/baselines/ENVIRONMENT.md`. Di OS atau browser lain, misalnya
Windows dengan Edge, hasil visual dilaporkan terlewat beserta
selisihnya, bukan lulus diam-diam dan bukan gagal, karena renderer dan
rasterisasi fontnya memang berbeda antar OS. Acuan visual tidak pernah
dibuat atau diperbarui otomatis dan tidak pernah ditulis CI;
memperbaruinya perintah manual eksplisit
(`node tests/run.mjs --update-baselines`) hanya di lingkungan terpatok
itu, sesudah screenshot dilihat satu per satu. Agent yang mengubah
standar atau galeri wajib menjalankan pengujian ini.

## 25. Bahasa antarmuka manusia

Teks antarmuka ditulis seperti manusia bicara ke rekan kerja: polos,
langsung, bisa dipindai sekilas. Makna tidak berubah: nama, angka, tanggal,
tenggat, pengecualian, dan tingkat kepastian dipertahankan persis. Uji baca
keras: kalau operator tidak akan mengucapkan kalimat itu ke rekannya, tulis
ulang. Teks yang sudah bekerja tidak diutak-atik.

### Yang dibuang dari teks antarmuka

- Kata pujian kosong dan penghubung formal: "solusi komprehensif",
  "menghadirkan pengalaman", "secara mulus", "terdepan", "penting untuk
  dicatat". Ganti pujian dengan fakta yang bisa dilakukan.
- Pembuka panggung: "Selamat datang!", "Berikut adalah", "Harap
  diperhatikan bahwa", "Oops!", "Sukses!", "Semoga membantu", "Jangan ragu
  untuk". Langsung ke fakta atau tindakan.
- Kontras buatan: "Bukan sekadar daftar, tapi pusat kendali" menjadi
  "Inventaris". Kontras hanya bila dua sisinya nyata dan memberi info.
- Tiga kata sifat pengisi: "cepat, aman, dan terpercaya" sebagai subjudul
  dibuang. Tiga unsur nyata yang berbeda tetap dipertahankan.
- Nominalisasi dan kata kerja rumit: "lakukan pengisian formulir" menjadi
  "isi formulir"; "melakukan pencarian" menjadi "cari"; "berfungsi
  sebagai" dan "dilengkapi dengan fitur" diganti kata sederhana atau
  dibuang di label.
- Kualifikasi bertumpuk: "mungkin dapat berpotensi gagal" menjadi tingkat
  kepastian sebenarnya, satu penanda cukup. Ketidakpastian asli dan
  peringatan keselamatan tidak dikikis demi singkat.
- Strip panjang sebagai penghubung universal di subjudul dan bantuan:
  ganti koma, titik dua, atau titik. Tebal bukan dekorasi. Judul sentence
  case, tanpa emoji per bagian.
- Narasi dokumen sendiri: "Tabel di bawah menampilkan" menjadi judul
  tabelnya saja. Judul tidak diulang kalimat pertama di bawahnya.

### Per elemen

- Tombol: kata kerja dan objeknya. Tombol berbahaya menyebut tindakannya,
  "Hapus Barang", bukan "Ya, lanjutkan". "Klik di sini untuk" tidak pernah.
- Label: kata benda fungsi, satu tempat, tidak diulang placeholder,
  bantuan, atau subjudul. Placeholder hanya contoh format, misalnya
  "mis. 31/12/2026".
- Judul: nama fungsi, tanpa slogan. Subjudul hanya bila menambah info yang
  tidak ada di judul.
- Error: apa yang gagal, sebabnya bila diketahui, langkah berikutnya.
  Sebab tidak dikarang. Contoh: "Tanggal tidak valid. Pakai format
  31/12/2026." dan "Gagal menyimpan. Koneksi putus, coba lagi."
- Keadaan kosong: nyatakan kosong dan satu tindakan. "Belum ada barang."
  dengan tombol "Tambah Barang", tanpa motivasi dan perjalanan.
- Toast: hasil dan objek atau jumlah. "312 barang terimpor. 2 baris
  dilewati.", tanpa perayaan.
- Konfirmasi: tindakan, objek, akibat yang tidak bisa dibalik; tombol
  mengulang kata kerjanya. Judul "Hapus 3 barang?", isi "Barang yang
  dihapus tidak bisa dipulihkan.", tombol "Batal" dan "Hapus".
- Bantuan: hanya format, batas, atau akibat yang belum terlihat. Label
  yang sudah jelas tidak diberi teks bantuan.
- Permintaan maaf hanya bila memang kesalahan sistem, dan sebut persis apa
  yang terjadi, bukan "mohon maaf atas ketidaknyamanannya".
- Sapaan Anda atau kamu dipilih per aplikasi dan konsisten. Detail spesifik
  yang membantu mengenali objek dipertahankan; detail lucu tidak.

Bagian penulisan prosa panjang, meniru suara penulis, dan humor personal
tidak masuk standar antarmuka: antarmuka ditulis banyak orang dan harus
konsisten serta bisa dipindai.

## 26. Token, tema, dan styling teknis

Token tiga lapis, satu arah turun, tidak ada nilai mentah di komponen:

1. Primitif: nilai mentah warna, jarak kelipatan 4, tipografi, radius,
   bayangan, durasi, skala z-index.
2. Semantik: latar, permukaan, teks, aksen, status, border, ring, beserta
   varian tema gelapnya. Nama yang fungsinya sama digabung: satu fungsi,
   satu token.
3. Komponen: token tombol, input, kartu, badge, dialog, tabel, diturunkan
   dari semantik, bukan nilai baru.

Aturan mainnya:

- Nama token berpola kategori-item-varian-keadaan. Komponen tidak menulis
  hex, px acak, atau bayangan sendiri di luar token.
- Prioritas keadaan komponen: disabled di atas loading, di atas active,
  di atas focus, di atas hover, di atas default. Ring fokus memakai token
  `focus-ring` (minimal 3:1 terhadap latar), 2px dengan offset 2px. Transisi warna sekitar 150ms, gerak dan bayangan 200ms.
- Tema gelap cukup mengganti token semantik. Satu tempat pengaturan tema,
  tidak ada saklar dobel, pilihan diingat.
- Token diekspor ke format baku (CSS variables atau DTCG) dari satu sumber.
  Mengubah brand berarti mengubah sumber, menurunkan token, lalu
  memverifikasi hasil, bukan menyunting tiga tempat manual.
- Skala z-index baku: isi, header menempel, dropdown, sheet/dialog,
  popover, tooltip, toast. Tidak ada angka z-index karangan per komponen.
- Komponen dari pustaka mana pun dipetakan sebagai pola perilaku, bukan
  kewajiban vendor: dialog memerangkap fokus, menu bisa diarahkan panah,
  tab dan accordion terbaca pembaca layar, perintah cari hanya bila memang
  pintu pencarian utama dan tidak mendobel pencarian halaman.
- Anatomi komponen tidak wajib berdeskripsi: judul dan isi utama dahulu,
  deskripsi hanya bila memuat info baru atau akibat berbahaya. Penjelasan
  khusus pembaca layar boleh tersembunyi visual.
- Ukuran kecil komponen hanya untuk desktop padat. Di HP target sentuh dan
  teks minimal bab aksesibilitas tetap menang atas spesifikasi pustaka.
- Query wadah (container query) dipakai supaya kartu dan tabel menyesuaikan
  ruang komponennya, bukan hanya lebar layar. Tablet tegak tetap HP besar
  walau lebarnya melewati breakpoint desktop kecil.

## 27. Brand dan logo

Brand ditetapkan sebelum token, token sebelum implementasi, logo sebelum
identitas terapan. Sampel logo dan ikon dibuat bernomor, dipilih, baru
dipasang. Hasil pertama tidak langsung dipakai.

- Jenis logo dipilih sadar: wordmark, lettermark, pictorial, abstract,
  mascot, emblem, atau combination. Berkas wajib vektor, latar transparan,
  varian horizontal, bertumpuk, ikon saja, wordmark, warna penuh, reversed,
  dan monokrom.
- Logo terbaca pada 16px sebagai favicon, jelas hitam-putih, bekerja satu
  warna, tanpa detail kecil yang hilang. Ini mengikat ikon aplikasi dan
  splash bab PWA.
- Ruang kosong di sekitar logo proporsional, ukuran minimum diuji
  keterbacaannya, latar yang disetujui jelas. Dilarang meregangkan,
  memutar, memberi bayangan atau gradien, dan mewarnai ulang logo.
- Di navbar HP logo penuh tidak memaksa semak: pakai ikon saja atau lockup
  ringkas.
- Warna brand didokumentasikan dengan nilai dan kontrasnya, diuji grayscale
  dan buta warna. Psikologi warna bahan pertimbangan, bukan resep: warna
  brand aplikasi menang, aturan umum tidak memaksakan warna tertentu.
  Rasio warna pemasaran tidak berlaku di antarmuka operator yang netral
  dengan aksen kecil; warna status di luar rasio brand.
- Tipografi brand untuk media besar boleh berskala display; antarmuka
  aplikasi memakai skala ringkas bab tipografi.
- Suara brand ditulis sebagai daftar "terdengar seperti" dan "tidak
  terdengar seperti", nada per konteks, istilah konsisten, istilah
  terlarang. Pesan pemasaran dan elevator pitch tidak masuk label operator.
- Aset brand satu berkas per varian, nama konsisten, sumber terpisah dari
  ekspor, arsip lama tidak dihapus, versi jelas. Lisensi gambar dan font
  diperiksa sebelum dipakai.

## 28. Banner, cover, foto sosial, dan poster

Satu fokus, satu pesan, satu tindakan. Banner bukan halaman yang diperkecil.

- Hierarki tiga zona: identitas, pesan atau visual utama, tindakan. Zona
  aman tengah sekitar 70-80% supaya potongan platform tidak memakan isi.
- Judul, subteks, tombol, dan logo bukan paket wajib. Subteks dibuang bila
  tidak menambah info; logo tidak diulang bila nama dan avatar platform
  sudah menampilkannya.
- Maksimal dua font. Ukuran teks diskalakan terhadap kanvas, bukan angka
  tetap untuk semua ukuran. Kontras tinggi dan terbaca sebagai thumbnail.
- Satu desain tidak diregangkan ke semua ukuran: varian tiap format dibuat
  dan diuji potongannya masing-masing. Tabel ukuran platform diverifikasi
  ulang saat produksi, bukan dianggap abadi.
- Gaya bawaan bersih: minimal, geometris, datar, berbasis foto, atau
  editorial. Gaya neon, kaca, kacau, dan sejenisnya hanya pilihan kampanye
  eksplisit, bukan bahasa aplikasi.
- Cetak: 300 DPI, CMYK, bleed 3-5mm, jarak pandang menentukan ukuran huruf.
  Banner cetak memakai QR atau alamat, bukan tombol palsu.
- Teks akhir tidak dibakar ke gambar hasil generate: letakkan sebagai teks
  vektor atau HTML supaya bisa diubah dan dibaca.
- Opsi dibuat bernomor secukupnya dan dipilih, lalu ekspor diverifikasi:
  dimensi tepat, potongan aman, font tidak pecah, kontras lolos.
- Poster karya visual boleh padat dan visual-first; itu pengecualian media,
  bukan pola antarmuka operator yang tidak semak.

## 29. Slides dan presentasi

Layout dipilih menurut tujuan slide, bukan dekorasi: judul, masalah,
solusi, kisi fitur, metrik, perbandingan, garis waktu, tim, kutipan, belah
dua, angka besar, tangkapan layar, harga, penutup. Struktur mengikuti
forumnya: update berkala, rapat tim, dewan, lokakarya, konferensi, studi
kasus, demo produk.

- Slide data, tabel, dan penjelasan rata kiri. Rata tengah hanya judul,
  kutipan, angka besar, dan penutup.
- Satu angka besar hanya untuk satu metrik nyata. Angka, logo pelanggan,
  dan testimoni tidak dikarang. Formula persuasi tidak dipakai di laporan
  internal dan teknis.
- Subjudul slide judul hanya konteks penting: tanggal, forum, pembicara.
  Bukan subteks hiasan.
- Token warna dan font yang sama dengan standar ini; grafik mengikuti bab
  grafik, tanpa warna mentah dan tanpa pustaka wajib.
- Deck 16:9 dengan daerah aman; isi tidak meluap dan tidak disembunyikan
  overflow. Tidak muat berarti pecah slide atau kurangi isi, lalu periksa
  tangkapan layarnya satu per satu.
- Penanda posisi satu saja: bilah progres atau nomor, bukan keduanya dobel.
  Navigasi tombol dan panah yang jelas; klik di mana saja tidak dipakai
  karena bertabrakan dengan tautan dan seleksi teks. Target tombol cukup
  besar di HP.
- Animasi seperlunya, hormat reduced motion, dan hasil cetak atau PDF
  statis tetap utuh. Dibaca di HP tegak berarti versi baca portrait, bukan
  deck 16:9 diperkecil.

## 30. Identitas terapan

Identitas terapan menurunkan brand ke benda nyata. Pilih yang relevan saja,
bukan kewajiban membuat semua benda:

- Alat tulis dan dokumen: kop surat, kartu nama, amplop, map, stempel.
- Orang dan ruang: kartu identitas, lanyard, seragam, papan nama,
  penunjuk arah dan wayfinding.
- Kendaraan, kemasan, acara: stiker kendaraan, label kemasan, backdrop,
  umbul-umbul, sertifikat.
- Digital: avatar, sampul, tanda tangan surel, templat dokumen dan slides.

Aturannya: logo dan warna dari bab brand tanpa diubah, keterbacaan diuji
pada ukuran dan jarak nyata, bahan dan warna cetak dibuktikan contoh fisik
atau proof, bukan mockup gambar. Mockup hanya bahan memilih arah, bukan
bukti ukuran, bahan, atau keterbacaan. Berkas produksi vektor dengan bleed
dan profil warna cetak disimpan terpisah dari pratinjau.

## 31. Jenis aplikasi: standar sama, bentuk tidak dipaksakan

**[WAJIB]** Tentukan jenis aplikasi sebelum memilih layout. Standar ini
mengatur keputusan, bukan memaksa semua aplikasi jadi dashboard.

| Jenis | Bentuk bawaan | Yang tidak dipaksakan |
|---|---|---|
| Operator/dashboard | Sidebar atau navigasi bawah, daftar, kartu statistik, sticky header | Hero besar, teks pemasaran |
| Landing page | Alur baca tegak, satu tindakan utama, bukti, harga/FAQ bila perlu | Sidebar, tabel kerja, kartu statistik operator |
| Editor | Kanvas/dokumen di tengah, panel alat bisa dilipat, simpan otomatis | Kartu statistik, pagination daftar |
| Analitik | Saringan menempel, grafik dan tabel saling menyaring, rentang waktu jelas | Navigasi bawah lima menu bila alatnya desktop |
| Publik/layanan | Cari atau tindakan utama di depan, bahasa paling sederhana, tanpa login bila bisa | Menu internal, istilah pegawai |
| Transaksi | Langkah pendek, ringkasan, konfirmasi, bukti hasil | Dashboard penuh sebelum transaksi selesai |
| Media/bacaan | Isi di tengah maks 720px, kontrol mundur saat membaca | Panel kerja permanen |

- **[BAWAAN]** Aturan komponen berlaku lintas jenis; aturan layout hanya
  berlaku pada jenis yang disebut. **[PENGECUALIAN]** Aplikasi campuran
  memakai bentuk per wilayah: wilayah operator ikut dashboard, wilayah
  publik ikut publik, jangan dicampur dalam satu layar.
- Benar: editor dokumen membuka kanvas dan panel gaya; tidak ada kartu
  statistik. Salah: editor dipaksa punya sidebar dashboard, empat kartu
  angka, dan tabel riwayat di layar utama.
- Cara uji: sebutkan jenis aplikasi dan pekerjaan utama dalam satu kalimat;
  elemen layar pertama yang tidak mendukung pekerjaan itu harus bisa
  dijelaskan atau dibuang.

## 32. Keamanan UX: login, sesi, hak akses, privasi

Keamanan yang tidak terlihat pengguna bukan alasan membuat pengguna bingung.
Pengguna harus selalu tahu ia masuk sebagai siapa, boleh apa, dan kenapa
sesuatu tidak bisa dilakukan.

- **[WAJIB] Login sederhana dan jujur.** Satu pintu masuk utama; SSO tampil
  sebagai tombol jelas dengan nama penyedianya, bukan form kedua yang
  membingungkan. Kata sandi bisa ditempel, pengelola kata sandi didukung,
  tombol lihat kata sandi ada. Pesan gagal tidak membocorkan apakah akun
  ada: "Email atau kata sandi tidak cocok", bukan "email tidak terdaftar".
- **[WAJIB] MFA tidak menghukum.** Kode bisa ditempel utuh, kotak kode
  berpindah sendiri, kirim ulang ada jeda dan hitungan mundur, pilihan
  cadangan (aplikasi autentikator, kode pemulihan) jelas. Jangan memaksa
  MFA ulang untuk tindakan biasa dalam sesi yang baru diverifikasi;
  minta lagi hanya untuk tindakan sensitif (ganti kata sandi, ubah hak
  akses, ekspor data besar).
- **[WAJIB] Sesi habis tidak menghilangkan pekerjaan.** Peringatkan sebelum
  habis bila bisa; saat habis, tampilkan dialog masuk lagi di tempat,
  isian dan posisi tetap. Sesudah masuk lagi, kembali ke layar dan isian
  yang sama. Jangan melempar ke beranda dengan form kosong.
- **[WAJIB] Hak akses terlihat dari perilaku, bukan dari error.** Menu dan
  tombol yang tidak boleh dipakai pengguna tidak ditampilkan, kecuali
  pengguna perlu tahu fitur itu ada: tampil nonaktif dengan alasan singkat
  dan jalan meminta akses. Klik yang selalu berakhir "tidak berhak" adalah
  cacat. Sembunyikan di tampilan tidak menggantikan pemeriksaan di server.
- **[WAJIB] Privasi di permukaan.** Data sensitif (nomor identitas, telepon,
  alamat, tautan rahasia) ditampilkan seperlunya, disamarkan sebagian bila
  hanya untuk dikenali, dan tidak masuk toast, judul halaman, URL, atau
  kabar salin. Tombol salin hanya mengabari "Tautan disalin", tidak
  menampilkan tautannya. Ekspor dan unduhan data orang lain dicatat dan
  alasannya jelas.
- **[BAWAAN]** Tampilkan nama dan peran pengguna yang login di menu akun,
  dengan jalan keluar yang jelas. Perangkat/sesi aktif bisa dilihat dan
  dikeluarkan dari pengaturan keamanan.
- **[PENGECUALIAN]** Halaman publik tanpa login tidak boleh meminta data
  pribadi hanya untuk melihat informasi umum.
- Benar: sesi habis saat mengisi form panjang, dialog masuk lagi muncul,
  isian utuh, simpan lanjut. Salah: simpan gagal "401", halaman pindah ke
  login, isian hilang.
- Cara uji: buat sesi kedaluwarsa di tengah form; masuk dengan peran
  terbatas dan sapu semua menu/tombol; salin tautan rahasia dan periksa
  toast serta URL tidak membocorkannya.

## 33. Transaksi data: gagal, bentrok, ganda, urungkan

Bab ini mengatur apa yang pengguna lihat ketika data berubah di dunia
nyata, bukan hanya rupa tombol Simpan.

- **[WAJIB] Simpan gagal: isian utuh, sebab jelas, jalan keluar ada.**
  Bedakan gagal jaringan, gagal validasi, dan gagal hak akses. Tampilkan
  pesan di dekat tindakan, tombol coba lagi, dan jangan menandai berhasil
  sebelum server mengiyakan. Perubahan optimistis yang gagal harus kembali
  ke keadaan semula dan dikabari, bukan diam-diam beda dari server.
- **[WAJIB] Cegah transaksi ganda.** Tombol kirim nonaktif selama proses
  dengan penanda berjalan; ketuk dua kali, Enter berulang, dan kirim ulang
  sesudah jaringan putus tidak membuat dua catatan. Setiap transaksi punya
  penanda unik dari klien supaya pengiriman ulang dikenali server sebagai
  transaksi yang sama. Hasil akhir menampilkan bukti: nomor, waktu, ringkasan.
- **[WAJIB] Konflik edit ditampilkan sebagai perbandingan, bukan ditimpa
  diam-diam.** Contoh: dua pegawai membuka barang yang sama; pegawai A
  mengubah lokasi dan menyimpan; pegawai B, yang masih melihat data lama,
  mengubah jumlah lalu menyimpan. Yang B lihat bukan "berhasil" palsu dan
  bukan error mentah, melainkan layar bentrok: field yang bentrok saja,
  tiga kolom terbaca manusia — nilai awal, nilai terbaru dari A (dengan nama
  dan waktu), nilai B — lalu pilihan per field atau sekaligus: pakai
  terbaru, pakai punyaku, atau gabung bila fieldnya beda. Field yang tidak
  bentrok tetap tersimpan. Sesudah memilih, tampilkan hasil akhir dan siapa
  mengubah apa di riwayat.
- **[BAWAAN]** Cegah bentrok sebelum terjadi bila murah: tampilkan "sedang
  diedit [nama]" pada data yang dibuka orang lain, muat ulang data saat
  form dibuka lama, dan kunci hanya untuk pekerjaan yang memang tidak boleh
  bersamaan, dengan alasan dan batas waktu kunci yang terlihat.
- **[WAJIB] Urungkan untuk yang bisa diurungkan.** Hapus, pindah status, dan
  ubah massal memberi toast dengan tombol Urungkan selama beberapa detik,
  atau tempat sampah/arsip yang bisa dipulihkan. Konfirmasi hanya untuk
  yang benar-benar tidak bisa kembali, dan tombolnya mengulang kata
  kerjanya: "Hapus permanen", bukan "Ya".
- **[BAWAAN]** Setiap perubahan penting masuk riwayat: siapa, kapan, field
  apa, dari nilai apa ke nilai apa. Riwayat terbaca manusia, bukan kode.
- **[PENGECUALIAN]** Transaksi keuangan/terkunci periode tidak diurungkan
  dari tampilan; jalan keluarnya transaksi pembalik yang tercatat.
- Benar: B melihat perbandingan lokasi dan jumlah, memilih, riwayat
  mencatat keduanya. Salah: simpanan B menimpa lokasi A tanpa kabar, atau
  B ditolak "data sudah berubah" dan harus mengisi ulang dari nol.
- Cara uji: dua sesi mengedit data sama bersamaan; putus jaringan saat
  simpan lalu sambung lagi; ketuk kirim dua kali; hapus lalu urungkan.

## 34. Import dan ekspor

- **[WAJIB] Import selalu pratinjau dulu.** Unggah berkas, tampilkan pemetaan
  kolom, beberapa baris contoh hasil bacaan, jumlah baris, dan masalah yang
  ditemukan, sebelum apa pun masuk. Pengguna bisa membatalkan tanpa sisa.
- **[WAJIB] Duplikat dideteksi dan diputuskan pengguna.** Tampilkan baris
  yang mirip/sama dengan data ada, pilihan per kelompok: lewati, timpa,
  atau buat baru. Jangan diam-diam menggandakan atau menimpa.
- **[WAJIB] Hasil sebagian dilaporkan apa adanya.** "128 masuk, 7 gagal"
  dengan daftar gagal per baris dan sebabnya dalam bahasa manusia, bisa
  diunduh sebagai laporan untuk diperbaiki lalu diimpor ulang. Baris yang
  benar tidak ikut gagal karena baris lain salah, kecuali import memang
  harus utuh dan itu dinyatakan sebelum mulai.
- **[BAWAAN]** Sediakan templat berkas dan contoh isi. Batas ukuran dan
  jumlah baris dinyatakan sebelum unggah, bukan sesudah gagal. Import besar
  berjalan di latar dengan progres dan kabar selesai; pengguna boleh pergi.
- **[WAJIB] Ekspor menghormati saringan dan hak akses yang terlihat.**
  Ekspor mengekspor yang sedang disaring, menyebut jumlah dan rentangnya
  sebelum unduh, format tanggal/angka terbaca di spreadsheet, dan tidak
  terpotong diam-diam: bila ada batas, nyatakan dan beri jalan membagi.
- **[PENGECUALIAN]** Ekspor data sensitif boleh meminta verifikasi ulang dan
  dicatat; alasannya ditampilkan, bukan ditolak tanpa kata.
- Benar: pratinjau menunjukkan 3 duplikat dan 2 baris salah, pengguna
  memilih lewati duplikat, 128 masuk, laporan 2 gagal diunduh. Salah:
  unggah langsung masuk, duplikat mengganda, gagal hanya "import gagal".
- Cara uji: berkas berisi duplikat, baris salah, kolom tertukar, dan baris
  melebihi batas; ekspor dengan saringan aktif dan hitung hasilnya.

## 35. Interaksi perangkat nyata: keyboard, safe area, kamera, printer

- **[WAJIB] Keyboard virtual tidak menutupi yang diketik.** Field aktif dan
  tombol simpan tetap terlihat saat keyboard HP terbuka; layar menggulir
  secukupnya, sheet menyusut atau naik, bukan tertutup separuh. Jenis
  keyboard mengikuti isi: angka untuk angka, email untuk email, telepon
  untuk telepon. Tombol berikutnya/selesai berpindah field dengan urutan
  masuk akal.
- **[WAJIB] Safe area dihormati.** Isi dan tombol tidak masuk takik, lubang
  kamera, atau garis gestur bawah; bantalan memakai safe-area perangkat.
  Navigasi bawah dan kaki sheet duduk di atas garis gestur, bukan di
  bawahnya.
- **[WAJIB] Izin diminta pada saatnya, dengan alasan.** Kamera, lokasi, dan
  notifikasi diminta saat fitur dipakai, didahului satu kalimat kenapa.
  Ditolak bukan jalan buntu: tampilkan cara mengaktifkan di pengaturan dan
  alternatif manual yang tetap bisa menyelesaikan pekerjaan.
- **[WAJIB] QR/kamera punya jalan manual.** Pindai berhasil memberi umpan
  balik bunyi/getar/tanda dan langsung lanjut; kamera tertutup sendiri
  sesudah jepret/pindai berhasil supaya pengguna tahu sudah tertangkap.
  Gagal pindai, kamera ditolak, atau label rusak: ketik kode atau unggah
  foto sebagai pengganti, hasil akhirnya sama.
- **[WAJIB] Printer tidak menggantung pekerjaan.** Keadaan printer
  (tersambung, mencetak, gagal, kertas habis) terlihat; gagal cetak
  menawarkan coba lagi, ganti ukuran, unduh PDF, atau catat manual.
  Pekerjaan utama tidak dianggap gagal hanya karena label gagal tercetak.
- **[BAWAAN]** Getaran pendek untuk berhasil/gagal pindai dan transaksi,
  bisa dimatikan, tidak untuk setiap ketukan.
- **[PENGECUALIAN]** Perangkat khusus (pemindai genggam, timbangan) boleh
  punya alur sendiri, tapi hasil dan riwayatnya masuk pola yang sama.
- Benar: izin kamera ditolak, layar menawarkan ketik kode dan pekerjaan
  selesai. Salah: layar hitam "izin ditolak" tanpa jalan lain.
- Cara uji: buka form di HP kecil dengan keyboard terbuka; tolak izin
  kamera; matikan printer di tengah cetak; putar HP saat sheet terbuka.

## 36. Performa terukur

Performa adalah bagian desain: layar lambat terasa rusak walau rupanya bagus.

- **[WAJIB] Target Core Web Vitals pada persentil ke-75 pengguna nyata:**
  LCP (isi utama tampil) ≤2,5 detik, INP (respons ketukan) ≤200ms,
  CLS (isi melompat) ≤0,1. Diukur di perangkat dan jaringan pengguna
  sebenarnya, bukan hanya laptop pembuat. Rujukan: web.dev/articles/vitals.
- **[WAJIB] Jaringan lambat dan perangkat kelas bawah adalah keadaan
  normal yang dirancang.** Uji dengan jaringan 4G lambat dan HP kelas bawah:
  isi utama tampil dulu, gambar dan bagian bawah menyusul, skeleton sesuai
  bentuk isi, tidak ada layar putih menunggu semuanya.
- **[BAWAAN]** Anggaran praktis: JavaScript awal sekecil mungkin untuk
  halaman publik; gambar format modern ukuran sesuai tampil dan ruangnya
  dicadangkan; daftar panjang pagination/server-side bab 10; pencarian
  jeda 300ms; umpan balik ketukan terasa di bawah 100ms walau hasil server
  belum datang.
- **[WAJIB]** Tidak ada lompatan isi: tempat gambar, iklan, banner, dan
  font dicadangkan; banner yang datang terlambat tidak mendorong tombol
  yang sedang mau diketuk.
- **[PENGECUALIAN]** Editor dan analitik berat boleh memuat alatnya bertahap,
  tapi kerangka dan isi utama tetap tampil dalam target, dengan progres
  yang jujur.
- Benar: di 4G lambat judul dan daftar tampil, gambar menyusul tanpa
  menggeser tombol. Salah: layar putih 4 detik lalu semua muncul dan
  tombol berpindah saat mau diketuk.
- Cara uji: ukur LCP/INP/CLS persentil 75; uji manual jaringan dilambatkan
  dan CPU diperlambat; catat angka sebelum/sesudah perubahan besar.

## 37. Pola halaman

Pola yang sama untuk halaman yang sama, supaya pengguna dan agent tidak
menebak ulang.

- **Login [WAJIB]:** satu kartu tengah, logo, email, kata sandi dengan
  tombol lihat, tombol masuk utama, SSO bila ada, lupa kata sandi, pesan
  gagal manusia. Tanpa menu, tanpa statistik, tanpa subteks pemasaran.
- **Dashboard [BAWAAN]:** kartu statistik yang bisa diketuk menyaring di
  atas, pekerjaan yang butuh perhatian berikutnya, daftar terbaru terakhir.
  Angka tidak dobel; dashboard menjawab "apa yang harus saya lakukan",
  bukan memamerkan semua grafik.
- **Daftar [BAWAAN]:** sticky header, chip saringan, daftar/tabel bab 8,
  pagination bab 10, satu tombol tambah. HP daftar di layar pertama.
- **Detail [WAJIB]:** judul dan status di atas, aksi utama terlihat, isi
  berkelompok seperlunya, riwayat di bawah atau tab. Field kosong
  disembunyikan. Kembali menjaga posisi daftar.
- **Pengaturan [WAJIB]:** satu tempat, kelompok jelas, perubahan langsung
  berlaku atau tombol simpan yang jelas, yang berbahaya terpisah dan
  berkonfirmasi. Pengaturan tidak pencar di halaman lain.
- **Onboarding [BAWAAN]:** hanya langkah yang menghalangi pemakaian pertama,
  bisa dilewati, progres terlihat, tidak meminta data yang belum perlu.
  Selesai langsung ke pekerjaan utama, bukan tur sepuluh layar.
- **Notifikasi [WAJIB]:** daftar terbaca manusia, belum dibaca jelas,
  ketuk membuka konteksnya, tandai dibaca tidak menghilangkan isi,
  pengaturan notifikasi di pengaturan. Lencana angka jujur dan terupdate.
- **Halaman publik [WAJIB]:** tindakan atau cari di depan, bahasa paling
  sederhana, tanpa login untuk informasi umum, kontak dan bantuan mudah
  ditemukan, cepat di jaringan lambat.
- **[PENGECUALIAN]** Landing page dan editor mengikuti bab 31, bukan pola
  dashboard.
- Benar: halaman detail barang dan detail pesanan susunannya sama. Salah:
  tiap menu detailnya beda susunan, aksi utama kadang di atas kadang di
  titik tiga.
- Cara uji: buka pola yang sama di tiga menu; susunan, posisi aksi, dan
  keadaan kosongnya harus sama.

## 38. Lokalisasi: waktu, uang, bilangan, bahasa panjang, RTL

- **[WAJIB] Waktu memakai zona pengguna dan dinyatakan.** Tanggal/waktu
  ditampilkan dalam zona pengguna; bila beda zona penting (jadwal lintas
  kota, tenggat), sebutkan zonanya. Simpan waktu mutlak, tampilkan lokal.
  "Besok" dan "hari ini" mengikuti hari pengguna, bukan server.
- **[WAJIB] Uang dan bilangan mengikuti bahasa.** Rupiah: "Rp1.250.000",
  ribuan titik, desimal koma, tanpa ",00" bila tidak ada sen yang berarti.
  Satuan menempel jelas: "12 kg", "3 hari", "80 Mbps". Angka di tabel
  sejajar kanan/tabular.
- **[BAWAAN] Bahasa panjang tidak merusak layout.** Label bahasa lain bisa
  30–50% lebih panjang: tombol dan chip membesar atau melipat rapi, tidak
  terpotong diam-diam, navigasi tidak bertumpuk. Uji dengan teks terpanjang
  yang masuk akal.
- **[BAWAAN] RTL disiapkan dari token arah.** Gunakan awal/akhir logis,
  bukan kiri/kanan mentah, untuk margin, ikon arah, dan urutan. Angka dan
  kode tetap terbaca benar di tengah teks RTL.
- **[PENGECUALIAN]** Aplikasi satu bahasa satu zona boleh menyederhanakan,
  tapi format angka/tanggal tetap konsisten di semua layar.
- Benar: tenggat "26 Des 2026, 14.30 WIB" untuk pengguna di zona lain
  dikonversi dan zonanya disebut. Salah: jam server tampil apa adanya dan
  pengguna salah membaca tenggat.
- Cara uji: ganti zona perangkat; tampilkan nilai rupiah besar dan kecil;
  panjangkan label 50%; cermin layout RTL dan periksa ikon arah.

## 39. Interaksi AI: saran, sumber, koreksi, jalan manual

- **[WAJIB] Hasil AI adalah saran, bukan keputusan diam-diam.** Isian dari
  AI/foto/OCR ditandai sebagai saran yang bisa diubah; yang menentukan
  tetap pengguna. Koreksi pengguna tidak ditimpa hasil AI berikutnya.
- **[WAJIB] Sumber dan ketidakpastian terlihat.** Jawaban AI menyebut dari
  data/dokumen mana, dan bila tidak yakin, katakan tidak yakin dengan
  pilihan untuk memeriksa, bukan mengarang angka, nama, atau tanggal.
  Data yang tidak ada dinyatakan tidak ada.
- **[WAJIB] Selalu ada jalan manual.** AI gagal, lambat, atau tidak tersedia:
  pekerjaan tetap bisa selesai dengan cara biasa, tanpa layar buntu.
  Keadaan memproses terlihat dan bisa dibatalkan untuk proses panjang.
- **[BAWAAN]** Tampilkan beda sebelum/sesudah untuk suntingan AI, terima
  sebagian bila bisa, dan catat di riwayat mana yang dari AI dan mana
  koreksi manusia.
- **[WAJIB] Privasi AI dinyatakan.** Data apa yang dikirim ke layanan AI,
  terutama foto dan dokumen berisi data orang, dinyatakan sebelum kirim
  pertama; data sensitif tidak dikirim tanpa persetujuan yang jelas.
- **[PENGECUALIAN]** Otomasi AI berisiko rendah yang sudah disetujui boleh
  berjalan di latar, tapi hasilnya tetap bisa dilihat, dikoreksi, dan
  diurungkan.
- Benar: foto label dibaca, field terisi sebagai saran bertanda, pengguna
  membetulkan satu field, koreksinya menang. Salah: hasil AI langsung
  tersimpan, angka karangan tampil seperti fakta.
- Cara uji: beri foto buram dan data kosong; matikan layanan AI; periksa
  saran bertanda, sumber disebut, dan jalan manual selesai.


## 40. Lakukan dan Jangan

Lakukan:

- Lega dulu: buang isi sebelum memadatkan jarak.
- Satu fungsi satu tempat; satu pintu per pekerjaan; pengaturan satu tempat.
- Layout sendiri per perangkat; tablet tegak sebagai HP besar.
- Tabel hanya di layar lebar dan hanya untuk dibandingkan; HP daftar baris.
- Pagination dan server-side sesuai ambang jumlah data.
- Pilih kontrol dari pohon keputusan bab 13, bukan kebiasaan.
- Sembunyikan scrollbar di daerah yang jelas; beri indikator terlihat di
  tabel lebar dan daerah gulir yang sulit ditemukan; lipat panel panjang;
  sticky header selalu menempel dengan judul, cari, dan aksi utama terlihat.
- Audit duplikat tiap layar: judul, label, statistik, tombol, pencarian,
  saringan, menu, masing-masing satu tempat.
- Sampel bernomor per perangkat untuk selera; referensi dicocokkan literal;
  jangan regresi dari yang sudah disetujui.
- Tandai field salah dengan border merah, ikon, dan pesan singkat;
  teks status memakai token teks status yang lulus 4,5:1.
- Kartu statistik bisa diketuk menyaring; angka tidak dobel.
- Motion lengkap arah native, reduced motion dihormati.
- Empat keadaan layar selalu dirancang.
- Lihat screenshot desktop dan HP satu per satu, klik alur nyata, sebelum
  menyatakan selesai.

Jangan:

- Jangan semak, jangan subteks dekoratif, jangan label duplikat, jangan
  dobel judul/statistik/pencarian/saringan/progres/tombol/menu.
- Jangan tab di dalam tab, kartu di dalam kartu, dialog di atas dialog,
  judul seksi di dalam satu kartu, placeholder sama dengan label.
- Jangan header hilang saat menggulir, jangan judul diulang di isi, jangan
  warna tiba-tiba dari referensi.
- Jangan HP desktop diperkecil atau desktop HP direntangkan.
- Jangan tabel lebar di HP, jangan select untuk ratusan pilihan, jangan
  toggle untuk form yang harus disimpan, jangan radio lebih dari lima.
- Jangan menyembunyikan indikator gulir di tabel lebar, jangan panel
  panjang tanpa collapse, jangan menu menggulir tanpa kendali.
- Jangan kode mentah, ID internal, strip untuk nilai kosong.
- Jangan tombol melayang atau navigasi bawah menutupi isi.
- Jangan menanyakan yang bisa otomatis, jangan menambah langkah atas nama
  penyederhanaan.
- Jangan motion menutupi layout semak, jangan mengarang angka, jangan fitur
  belum aktif tampil aktif.
- Jangan toast membocorkan rahasia, jangan sesi habis menghilangkan isian,
  jangan konflik edit ditimpa diam-diam, jangan transaksi ganda.
- Jangan memaksakan layout dashboard ke landing page, editor, analitik,
  dan halaman publik.

## 41. Checklist akhir per halaman

Perangkat dan layout:

- [ ] Aplikasi operator: HP native mobile, navigasi bawah maks 5, daftar
      di layar pertama, maks dua baris kontrol, sheet penuh, satu kolom.
      Jenis aplikasi lain mengikuti pola bab 31, bukan dipaksa daftar.
- [ ] Tablet tegak seperti HP besar; tablet miring desktop ringkas;
      aplikasi operator desktop sidebar bisa collapse, isi maks 1440,
      tidak ada lubang kosong. Landing, editor, analitik, dan publik
      memakai navigasi jenisnya sendiri (bab 31).
- [ ] Halaman pas layar, isi menggulir di areanya, kepala/kaki menempel
- [ ] Sticky header menempel di HP dan desktop, smooth tidak glitch, garis
      pemisah saat menggulir, judul/cari/aksi utama tetap terlihat

Isi dan bentuk:

- [ ] Judul hanya di bilah atas, tanpa subteks, label tidak duplikat, tidak
      ada dobel statistik/tombol/pencarian/saringan/menu
- [ ] Tidak ada tab dalam tab, kartu dalam kartu, dialog atas dialog
- [ ] Daftar/tabel/kartu dipilih sesuai bab 8; HP tidak tabel lebar
- [ ] Pagination/muat bertahap dan server-side sesuai ambang bab 10
- [ ] Kartu satu bahasa, sebaris sama tinggi, statistik bisa menyaring
- [ ] Label bahasa manusia, angka dan tanggal format Indonesia, kosong
      disembunyikan

Form dan kontrol:

- [ ] Kontrol dipilih dari pohon keputusan bab 13
- [ ] Form hanya field wajib dan aksi inti; sisanya dilipat atau otomatis
- [ ] Terisi border aksen, kosong biasa, salah merah berikon dan berpesan;
      simpan menempel;
      keluar berisi konfirmasi
- [ ] Satu tombol utama; aksi merusak konfirmasi dan bisa diurungkan

Gerak dan keadaan:

- [ ] Scrollbar tersembunyi di daerah jelas, indikator terlihat di tabel
      lebar/daerah sulit ditemukan; panel panjang bisa collapse
- [ ] Motion mulus arah native, reduced motion dihormati, tidak glitch
- [ ] Kosong, loading skeleton, error, offline dirancang dengan jalan keluar
- [ ] Tombol melayang dan navigasi bawah tidak menutupi isi
- [ ] Target 44px, kontras lolos, fokus terlihat, label pembaca layar ada
- [ ] PWA: splash logo tengah latar sama dengan aplikasi, ikon maskable aman,
      install langsung di popup, offline dan kabar versi baru manusia
- [ ] Screenshot desktop dan HP dilihat satu per satu; alur nyata diklik
- [ ] Sampel dipilih per perangkat; referensi dicocokkan berdampingan; tidak
      ada regresi dari tampilan yang sudah disetujui
- [ ] QA lulus kriteria bab 24 (bukan sekadar jumlah putaran), sapu
      duplikat dan label mentah, PDF hanya bagian yang dikerjakan, lokal
      dulu push sesudah persetujuan

Bahasa, token, brand, dan media:

- [ ] Teks antarmuka bahasa manusia: tanpa pembuka panggung, pujian kosong,
      subteks pengulangan; error menyebut gagal, sebab, langkah berikutnya;
      angka dan fakta tidak berubah
- [ ] Token tiga lapis dipakai, tidak ada nilai mentah di komponen; tema
      gelap bila ada memakai token semantik dan kontrasnya diuji sendiri
- [ ] Form tidak menghukum: validasi tidak prematur, isian tidak hilang,
      tempel tidak diblokir, format pemaaf, draf form panjang tersimpan
- [ ] Aksesibilitas terukur: kontras 4,5:1, fokus tidak tertutup header,
      seret punya alternatif, zoom tidak dimatikan, teks sistem membesar
- [ ] Brand dan logo: vektor transparan, varian lengkap, terbaca 16px dan
      hitam-putih, ruang kosong aman, aset berlisensi jelas
- [ ] Banner/cover/poster: satu fokus satu tindakan, zona aman, varian tiap
      ukuran diuji potongannya, ekspor dimensi tepat
- [ ] Slides: layout menurut tujuan, angka nyata, isi tidak meluap,
      penanda posisi satu, versi baca HP bila dibaca di HP
- [ ] Identitas terapan: hanya yang relevan, proof fisik untuk cetak,
      mockup tidak dianggap bukti produksi

Perilaku nyata (v3.1):

- [ ] Jenis aplikasi disebut; layout tidak dipaksakan dashboard; aturan
      wajib/bawaan/pengecualian dihormati
- [ ] Aksesibilitas WCAG 2.2 AA: keyboard penuh, fokus terlihat, buta
      warna aman, reflow 320px, kontras teks status lulus 4,5:1
- [ ] Login/SSO/MFA manusia; sesi habis tidak menghilangkan isian; hak
      akses tidak berakhir error; privasi tidak bocor ke toast/URL
- [ ] Simpan gagal isian utuh; transaksi tidak ganda; konflik edit tampil
      sebagai perbandingan; hapus bisa diurungkan
- [ ] Import pratinjau, duplikat diputuskan pengguna, hasil sebagian
      beraporan; ekspor sesuai saringan dan tidak terpotong diam-diam
- [ ] Keyboard virtual dan safe area aman; izin kamera beralasan dan ada
      jalan manual; printer gagal tidak menggantung pekerjaan
- [ ] Performa: LCP ≤2,5 detik, INP ≤200ms, CLS ≤0,1 persentil 75;
      jaringan lambat dan perangkat kelas bawah diuji
- [ ] Pola halaman konsisten: login, dashboard, detail, pengaturan,
      onboarding, notifikasi, publik
- [ ] Zona waktu, rupiah, satuan, bahasa panjang, dan RTL tidak merusak
- [ ] AI sebagai saran bersumber, ketidakpastian jujur, koreksi menang,
      jalan manual selalu ada
