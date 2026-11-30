/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Announcement,
  ClassRoom,
  ExamPackage,
  ExamSession,
  Question,
  Stimulus,
  SubjectInfo,
  SystemSettings,
  User,
} from '../types';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'matematika',
    nama: 'Matematika (TKA SD 2026)',
    singkatan: 'MTK',
    deskripsi: 'Bilangan Rasional, Operasi Bilangan Cacah & Pecahan, Geometri & Pengukuran, serta Pengolahan Data & Diagram',
    warnaTema: 'indigo',
    bgSoft: 'bg-indigo-50/80',
    badgeColor: 'text-indigo-700 bg-indigo-100/70',
    borderAccent: 'border-indigo-500',
    ikon: 'Calculator',
  },
  {
    id: 'bahasa_indonesia',
    nama: 'Bahasa Indonesia & Literasi Membaca',
    singkatan: 'BIND',
    deskripsi: 'Membaca Cerita Anak, Menemukan Ide Pokok, Kosakata Baku, Puisi, dan Tata Bahasa Sederhana',
    warnaTema: 'violet',
    bgSoft: 'bg-violet-50/80',
    badgeColor: 'text-violet-700 bg-violet-100/70',
    borderAccent: 'border-violet-500',
    ikon: 'BookOpen',
  },
  {
    id: 'ipa',
    nama: 'Ilmu Pengetahuan Alam (IPA / IPAS)',
    singkatan: 'IPA',
    deskripsi: 'Mahluk Hidup & Lingkungan, Bagian Tubuh Hewan/Tumbuhan, Sumber Energi, dan Daur Air',
    warnaTema: 'emerald',
    bgSoft: 'bg-emerald-50/80',
    badgeColor: 'text-emerald-700 bg-emerald-100/70',
    borderAccent: 'border-emerald-500',
    ikon: 'Atom',
  },
];

export const INITIAL_CLASSES: ClassRoom[] = [
  {
    id: 'cls-1',
    nama: 'Kelas 6A',
    tingkat: 'VI',
    jurusan: 'Tematik',
    waliKelasId: 'usr-guru-1',
    waliKelasNama: 'Budi Santoso, S.Pd.',
    jumlahMurid: 4,
  },
  {
    id: 'cls-2',
    nama: 'Kelas 6B',
    tingkat: 'VI',
    jurusan: 'Tematik',
    waliKelasId: 'usr-guru-2',
    waliKelasNama: 'Siti Rahmawati, S.Pd.',
    jumlahMurid: 3,
  },
  {
    id: 'cls-3',
    nama: 'Kelas 5A',
    tingkat: 'V',
    jurusan: 'Tematik',
    waliKelasId: 'usr-guru-2',
    waliKelasNama: 'Siti Rahmawati, S.Pd.',
    jumlahMurid: 3,
  },
];

export const INITIAL_USERS: User[] = [
  // 1 Admin
  {
    id: 'usr-admin-1',
    username: 'admin',
    nama: 'Administrator Sistem CBT',
    email: 'admin@paketsinau.sch.id',
    role: 'admin',
    password: 'admin',
    aktif: true,
    createdAt: '2026-01-10T08:00:00Z',
  },
  // 2 Guru
  {
    id: 'usr-guru-1',
    username: 'guru.budi',
    nama: 'Budi Santoso, S.Pd.',
    email: 'budi.santoso@paketsinau.sch.id',
    role: 'guru',
    password: 'guru',
    mapelAjar: ['matematika', 'ipa'],
    aktif: true,
    createdAt: '2026-01-11T09:00:00Z',
  },
  {
    id: 'usr-guru-2',
    username: 'guru.siti',
    nama: 'Siti Rahmawati, S.Pd.',
    email: 'siti.rahmawati@paketsinau.sch.id',
    role: 'guru',
    password: 'guru',
    mapelAjar: ['bahasa_indonesia', 'ipa'],
    aktif: true,
    createdAt: '2026-01-11T09:30:00Z',
  },
  // 10 Murid SD
  {
    id: 'usr-murid-1',
    username: 'raditya.p',
    nama: 'Raditya Pratama',
    email: 'raditya@siswa.sch.id',
    role: 'murid',
    password: 'siswa',
    kelasId: 'Kelas 6A',
    aktif: true,
    createdAt: '2026-01-15T07:00:00Z',
  },
  {
    id: 'usr-murid-2',
    username: 'annisa.r',
    nama: 'Annisa Rahmawati',
    email: 'annisa@siswa.sch.id',
    role: 'murid',
    password: 'siswa',
    kelasId: 'Kelas 6A',
    aktif: true,
    createdAt: '2026-01-15T07:05:00Z',
  },
  {
    id: 'usr-murid-3',
    username: 'fajar.h',
    nama: 'Fajar Nugraha',
    email: 'fajar@siswa.sch.id',
    role: 'murid',
    password: 'siswa',
    kelasId: 'Kelas 6A',
    aktif: true,
    createdAt: '2026-01-15T07:10:00Z',
  },
  {
    id: 'usr-murid-4',
    username: 'zahra.a',
    nama: 'Zahra Aulia',
    email: 'zahra@siswa.sch.id',
    role: 'murid',
    password: 'siswa',
    kelasId: 'Kelas 6A',
    aktif: true,
    createdAt: '2026-01-15T07:15:00Z',
  },
  {
    id: 'usr-murid-5',
    username: 'dimas.s',
    nama: 'Dimas Setiawan',
    email: 'dimas@siswa.sch.id',
    role: 'murid',
    password: 'siswa',
    kelasId: 'Kelas 6B',
    aktif: true,
    createdAt: '2026-01-15T07:20:00Z',
  },
  {
    id: 'usr-murid-6',
    username: 'nadia.p',
    nama: 'Nadia Putri',
    email: 'nadia@siswa.sch.id',
    role: 'murid',
    password: 'siswa',
    kelasId: 'Kelas 6B',
    aktif: true,
    createdAt: '2026-01-15T07:25:00Z',
  },
  {
    id: 'usr-murid-7',
    username: 'rizky.f',
    nama: 'Rizky Firmansyah',
    email: 'rizky@siswa.sch.id',
    role: 'murid',
    password: 'siswa',
    kelasId: 'Kelas 6B',
    aktif: true,
    createdAt: '2026-01-15T07:30:00Z',
  },
  {
    id: 'usr-murid-8',
    username: 'cinta.k',
    nama: 'Cinta Kirana',
    email: 'cinta@siswa.sch.id',
    role: 'murid',
    password: 'siswa',
    kelasId: 'Kelas 5A',
    aktif: true,
    createdAt: '2026-01-15T07:35:00Z',
  },
  {
    id: 'usr-murid-9',
    username: 'kevin.a',
    nama: 'Kevin Aditya',
    email: 'kevin@siswa.sch.id',
    role: 'murid',
    password: 'siswa',
    kelasId: 'Kelas 5A',
    aktif: true,
    createdAt: '2026-01-15T07:40:00Z',
  },
  {
    id: 'usr-murid-10',
    username: 'tiara.m',
    nama: 'Tiara Maharani',
    email: 'tiara@siswa.sch.id',
    role: 'murid',
    password: 'siswa',
    kelasId: 'Kelas 5A',
    aktif: true,
    createdAt: '2026-01-15T07:45:00Z',
  },
];

export const INITIAL_STIMULI: Stimulus[] = [
  {
    id: 'stm-1',
    judul: 'Wacana 1: Dinamika Rantai Makanan & Jaring-Jaring Ekosistem Pesisir Mangrove',
    teks: `Hutan mangrove merupakan ekosistem transisi penting antara daratan dan laut tropis. Sebagai produsen primer utama, pohon bakau (*Rhizophora mangle*) dan lamun menghasilkan serasah daun (detritus) dalam jumlah masif. Serasah ini diurai oleh fungi dan bakteri menjadi detritus halus yang dikonsumsi oleh zooplankton, siput mangrove, kepiting sesarmid, dan ikan belanak (*Liza spp.*).

Pada tingkat trofik ketiga, udang dan ikan-ikan kecil menjadi mangsa bagi predator karnivora sekunder seperti ikan kakap abu-abu (*Lutjanus griseus*) dan burung kuntul biru (*Ardea herodias*). Di puncak jaring makanan pesisir (apex predators / konsumen tersier), bertengger burung elang tiram (*Pandion haliaetus*), ikan barakuda, dan hiu banteng (*Carcharhinus leucas*).

Kerusakan hutan bakau akibat konversi lahan tambak udang intensif terbukti memutus suplai detritus basal hingga 65%, menurunkan keanekaragaman moluska hingga separuhnya, serta memicu penurunan drastis populasi benih ikan laut komersial di kawasan lepas pantai.`,
    sumber: 'Jurnal Ekologi Tropika & Pesisir Indonesia (2025)',
    gambarUrl: '/src/assets/images/stimulus_ipa_ekosistem_1793242666027.jpg',
    gambarAlt: 'Diagram Jaring-Jaring Makanan Ekosistem Pesisir Mangrove',
  },

  {
    id: 'stm-bind-1',
    judul: 'Indahnya Hutan-Hutan Mangrove di Indonesia',
    teks: `Hutan Mangrove di Kulon Progo, Yogyakarta adalah tempat yang menyuguhkan keindahan alam menyejukkan hati. Hutan ini terletak di dekat Pantai Congot, kawasan ini terbagi menjadi beberapa zona menarik seperti Pasir Mendit, Jembatan Api-Api, dan Pantai Kadilangu. Luasnya mencapai sekitar tiga kilometer persegi, dipenuhi pohon-pohon bakau dengan akar unik yang menjulur di atas air.

Begitu melangkah ke dalam area, pengunjung akan disambut oleh jembatan kayu dan suasana rindang yang membuat hati tenang. Banyak spot foto menarik seperti ayunan, gazebo, dan menara pandang. Tak heran jika tempat ini disebut sebagai "permata tersembunyi" di Kulon Progo.

Selain indah, hutan ini juga menjadi rumah bagi beragam satwa seperti burung kuntul, kepiting, udang, dan biawak kecil. Ada jalur kayu yang bisa dilewati sambil menikmati semilir angin pantai. Jika ingin lebih dekat dengan alam, pengunjung juga bisa naik perahu menyusuri rimbunnya hutan.

Hutan Mangrove Kulon Progo bukan hanya indah dipandang mata, tapi juga punya peran penting bagi lingkungan. Tempat ini ibarat "paru-paru kecil" pesisir yang menjaga alam tetap seimbang sekaligus menjadi lokasi belajar mencintai alam sejak dini.`,
    sumber: 'Kompas Yogyakarta, Detik Jogja & Kompasiana',
  },
  {
    id: 'stm-bind-2',
    judul: 'Keunikan & Asal-Usul Bakwan',
    teks: `Bakwan merupakan makanan unik yang banyak disukai. Bakwan muncul karena pengaruh dari berbagai budaya, seperti Cina, Jepang, bahkan Eropa (Portugis).

Awalnya, bakwan terbuat dari daging dan tepung yang digoreng. Di Jepang, sayur yang digoreng tepung disebut "tempura". Makanan tersebut bisa jadi ikut mempengaruhi berkembangnya bakwan di Indonesia.

Kini, bakwan berisi aneka sayuran, seperti taoge, kol, dan wortel, yang dicampur dengan adonan tepung berbumbu rempah. Bisa juga ditambahkan isian udang, sosis, atau bakso.

Nama bakwan berbeda di tiap daerah. Jakarta, Yogyakarta, Manado, dan Lampung menyebutnya bakwan. Di banyak kota di Jawa Timur disebut ote-ote atau weci. Di Bandung disebut bala-bala. Sementara, di Semarang dan Pekalongan disebut badak.`,
    sumber: 'IDN Times & RRI.co.id',
  },
  {
    id: 'stm-bind-3',
    judul: 'Si Biru Kesayangan (Salma, Alvin, dan Siva)',
    teks: `Salma, Alvin, dan Siva sedang menikmati waktu istirahat.

Salma : (memeluk botol minumnya) "Minum dulu, ah! Botolku ini hadiah dari Ibu waktu ulang tahun. Aku beri nama dia Si Biru."
Alvin : "Hah? Botol aja dikasih nama? Aneh banget, Sal!"
Siva : "Ih, botol minum Salma lucu banget. Kamu tiap hari bawa Si Biru, ya?"
Salma : "Iya, dong. Si Biru sudah menemani aku setahun ini. Aku jadi nggak pernah beli minuman kemasan lagi!"
Alvin : "Ah, ribet. Aku sih, tinggal beli aja. Kalau sudah habis tinggal buang." (mengejek Salma)
Salma : "Vin, tahu, nggak? Plastik yang kamu buang itu bisa jadi sampah lingkungan bertahun-tahun. Bisa mencemari tanah dan air juga, lho."
Siva : "Benar, Vin. Aku juga sekarang bawa botol. Nih, gambar dinosaurus!"
Salma : "Kita nggak bisa terus tutup mata soal sampah plastik. Kita harus peduli. Mulai dari hal kecil, seperti bawa botol sendiri."
Alvin : "Hmm, kalau aku punya botol keren, mungkin aku jadi ingin bawa botol."
Salma : "Benar sekali. Kita bantu cari botol yang cocok buat kamu, deh."
Alvin : "Oke, setuju! Aku mau botol warna oranye, biar beda dari yang lain!"
Siva : "Siap, nanti kita cari bersama, ya!"`,
    sumber: 'Soal TKA Bahasa Indonesia SD/MI Tahun 2026',
  },
  {
    id: 'stm-bind-4',
    judul: 'Buku Harianku: Melihat Hujan Meteor bersama Ayah',
    teks: `Buku harianku,

Ayah akan mengajakku melihat hujan meteor. Meteor adalah batu atau debu antar-planet. Ketika meteor jatuh ke bumi, meteor terbakar karena gesekan lapisan udara bumi. Itu sebabnya, meteor terlihat seperti bintang jatuh atau bintang berpindah.

Aku berdoa supaya hari itu tidak hujan. Meteor tampak lebih jelas jika langit cerah. Jika aku beruntung, aku dapat melihat belasan meteor per jam.

Awalnya aku khawatir kalau bintang jatuh dapat menimpaku. Untunglah, ayah sudah menenangkanku. Hujan meteor tidak berbahaya, kok. Jangan takut, meteor ini akan habis terbakar di langit.

Duh, rasanya tidak sabar. Aku senang sekali menghabiskan waktu dengan ayah!`,
    sumber: 'BRIN — Akhir Juli 2022 Hujan Meteor Hiasi Langit Malam (Ilustrasi Gambar oleh Sonny)',
  },
  {
    id: 'stm-bind-5',
    judul: 'Giga si Segitiga',
    teks: `Giga si Segitiga mempunyai banyak ide. Dia senang menirukan bentuk. Dia sering mengajak teman-temannya bermain bersama.

Banyak bentuk yang bisa ditiru. Bentuk dan sudut yang sama membuat mereka selalu serasi. Contohnya pohon cemara, gunung, atap rumah, bendera, dan kipas angin.

Giga juga suka bermain dengan Pasukan Kotak. Banyak bentuk yang bisa ditirukan, seperti roket, ikan, dan menara.

Saat bermain dengan Heksagonal, dia menirukan bentuk bunga.

Bentuk mereka memang berbeda. Namun, mereka memiliki sudut-sudut yang pas.

Giga sedih Lingkaran tak mau bermain dengannya. Lingkaran takut pada sudut-sudut tajam milik Giga. Padahal, Giga bisa berhati-hati. Giga juga sudah membayangkan bentuk-bentuk yang bisa dibuat.`,
    sumber: 'Soal TKA Bahasa Indonesia SD/MI Tahun 2026',
    gambarUrl: '/assets/bind_tka_2026/q11_segitiga.png',
    gambarAlt: 'Ilustrasi bentuk segitiga: bendera, gunung, dan atap rumah',
  },
  {
    id: 'stm-bind-6',
    judul: 'Perayaan Cap Go Meh di Pulau Kemaro',
    teks: `Oleh: Avyubie Cantika Yuranda

Adit dan Danu senang sekali hari ini karena Ibu dan Ayah akan mengajak mereka pergi melihat perayaan Cap Go Meh di Pulau Kemaro. Masyarakat Tionghoa di Kota Palembang merayakan Cap Go Meh, dan orangtuanya ingin mengenalkan perayaan tersebut kepada mereka.

Ini adalah kedua kalinya Adit dan Danu pergi ke Pulau Kemaro. Waktu itu, mereka naik kapal dari bawah jembatan Musi. Kali ini, mereka akan menyeberangi sungai Musi dengan berjalan kaki di atas jembatan ponton, yang dipasang khusus saat perayaan Imlek setiap tahunnya. Mereka berangkat setelah makan malam.

Malam itu, banyak orang berjalan kaki melewati jembatan ponton ke Pulau Kemaro. Semua orang memakai baju merah, termasuk keluarga Adit dan Danu. Di Pulau Kemaro, mereka menyaksikan pertunjukkan barongsai dan penerbangan lampion. Acaranya sangat meriah. Adit dan Danu senang bisa mengenal kebudayaan Tionghoa melalui perayaan Cap Go Meh.

Namun, ketika mereka tiba di Pulau Kemaro, mereka kecewa karena hujan deras turun. Pertunjukkan barongsai dan penerbangan lampion harus dibatalkan. Adit dan Danu merasa sedih karena tidak bisa melihat semua acara yang telah mereka nantikan. Meskipun begitu, mereka tetap berusaha menikmati perayaan Cap Go Meh dengan berkeliling pulau dan mencoba makanan khas Imlek. Mereka belajar bahwa tidak semua hal bisa berjalan sesuai rencana, dan yang terpenting adalah tetap bersyukur dan menjalani dengan baik apa yang ada.`,
    sumber: 'Detik Sumbagsel, Bisnis Sumatra, Antara & Tribunnews',
  },
  {
    id: 'stm-bind-7',
    judul: 'Konsep Kota Berkelanjutan',
    teks: `Perubahan iklim, bencana alam, dan kesehatan manusia adalah masalah serius.
Untuk mengatasinya, pemerintah berupaya membangun kota berkelanjutan.
Kita perlu tahu ciri-ciri kota yang nyaman dan sehat.
Kota berkelanjutan memiliki transportasi publik ramah lingkungan dan murah.
Bus dan kereta tidak mencemari udara serta terjangkau.
Kendaraan pribadi juga harus ramah lingkungan, seperti mobil listrik.
Kota ini menyediakan jalur khusus untuk pejalan kaki dan pesepeda.
Listrik di kota berkelanjutan berasal dari tenaga surya.
Gedung-gedung dirancang hemat energi dan ramah lingkungan.
Penggunaan air pun dilakukan secara bijak dan efisien.
Fasilitas publik mudah diakses oleh semua orang.
Taman, perpustakaan, dan rumah sakit tersedia di berbagai lokasi.
Kota juga memiliki ruang terbuka hijau yang nyaman dan asri.
Kota berkelanjutan memperhatikan produksi makanan ramah lingkungan.
Pengelolaan sampah dilakukan dengan baik, termasuk daur ulang sampah.
Dengan semua ciri-ciri ini, kota menjadi sehat, nyaman, dan ramah lingkungan.
Mari jaga kota kita agar tetap berkelanjutan!`,
    sumber: 'Kompas Properti — Berkenalan dengan Konsep Kota Berkelanjutan Ramah Lingkungan',
  },
  {
    id: 'stm-bind-8',
    judul: 'Rara dan Tradisi Ruwatan',
    teks: `"Pokoknya Rara mau *hp* sebelum ruwatan!" Rengek Rara.
"Maaf, Nak! Ibu belum bisa membelikannya!" Terang Ibu.
"Jadi Rara tidak bisa ikut tradisi ruwatan?" tanyanya kesal.
Ibu sedih mendengar pertanyaan Rara.
Ayah yang tidak sengaja lewat, ikut mendengar.
"Rara! Kamu minta *hp*?" Tanya Ayah
"Iya!" Jawabnya
"Kata ketua adat, Rara boleh minta satu permintaan ke ayah ibu." Terang Rara.
"*Trus*, permintaan Rara itu harus dipenuhi, baru Rara bisa ikut ruwatan, Yah!" Lanjut Rara.
Ayah mengangguk, dan perlahan menjelaskan keadaan mereka.
Ibunya seorang pedagang kecil dan ayah hanya penjaga vila.
Jadi cukup berat untuk membelikan *hp*.
Rara sadar, dirinya tidak kaya dan meminta maaf ke Ayah dan Ibu.
Akhirnya Rara hanya meminta dibelikan buku cerita di pasar.
Tibalah hari Ruwatan, saat rambut Rara akan dipotong.
Rara sudah bersiap dengan baju adat.
"Wuah, bagus bajunya!" Kata Rara takjub.
"Ayo, Nak! Kamu harus segera bergabung dengan teman lainnya!" Perintah Ibu.
"Mau kemana, Bu?" Tanya Rara
Ibu menjelaskan kalau Rara akan dibawa ke tempat ritual ruwatan.
Di sana Ketua adat akan memotong rambut gimbal Rara.
"Setelah rambut Rara dipotong, Rara *ngapain*, Bu?"
"Penyerahan permintaan dan larung rambut!" Jawab Ibu dan Rara menjadi bingung.
"Ibu dan ayah akan memberikan barang yang kamu minta kemarin." Jawab Ibu
"Asik! Terima kasih, Bu!" ucap Rara.
"Tapi kamu harus tetap ikut acara larung rambut, ya, di sungai dekat desa!"
"Baik, Ibu!" Sambil memberikan jempol.

Daftar istilah:
*HP* = Handphone/ponsel/telepon genggam
Tradisi Ruwatan adalah tradisi mencukur rambut anak gimbal untuk melepaskan seseorang dari keburukan.`,
    sumber: 'Soal TKA Bahasa Indonesia SD/MI Tahun 2026',
  },
  {
    id: 'stm-bind-9',
    judul: 'Nilai Ujian Arul dan Belajar Bersama',
    teks: `Nilai Arul selalu bagus sejak dulu. Padahal, dia tidak pernah belajar. Tapi, nilai Arul mulai menurun.
Dewi : "Arul, belajar bareng, yuk! Bareng Reno dan Erni."
Arul : "Enggak mau, ah! Aku malas."
Dewi : "Ya, sudah. Aku belajar bareng dulu, ya."
Arul : "Belajar saja sana. Paling nilainya lebih bagus aku."
Arul : "Mending aku main bola."
Arul kembali bermain. Dia mengambil sepatunya. Dia berlari ke lapangan sambil membawa bola. Dia menendang bola ke gawang yang kosong.

Keesokan hari setelah ujian, Arul kaget saat melihat nilainya.
Arul : "Kok nilaiku jelek banget?"
Reno : "Emang apa yang kamu pelajari, Rul?"
Arul : "Buat apa aku belajar? Nilaiku loh selalu bagus."
Erni : "Ya, enggak bisa begitu, Arul. Pelajaran kita kan semakin susah."
Dewi : "Iya, kita sudah harus rajin belajar."
Arul : "Dulu aku tidak belajar. Nilaiku juga selalu bagus, 'kan?"
Reno : "Iya. Itu 'kan dulu. Lihat nilaimu sekarang. Semakin lama semakin jelek, 'kan?"
Arul hanya bisa memandangi nilainya.
Dewi : "Kamu harus belajar kalau mau nilai bagus."
Erni : "Iya. Berakit-rakit ke hulu, berenang-renang kemudian. Bersakit-sakit dahulu, bersenang-senang kemudian."
Dewi : "Betul. Harus berusaha kalau mau berhasil."
Arul : "Apa itu?"
Reno : "Peribahasa, Rul. Ayo belajar bareng biar sama-sama tahu."
Arul pun mengangguk.`,
    sumber: 'Soal TKA Bahasa Indonesia SD/MI Tahun 2026',
  },
  {
    id: 'stm-bind-10',
    judul: 'Yunus dan Kamal sang Nelayan',
    teks: `Sudah bertahun-tahun Yunus bekerja sebagai nelayan. Setiap hari ia mengarungi laut dan melempar jala. Asal tidak badai, Yunus pasti melaut.

Hal ini sangat berbeda dengan Kamal. Padahal keduanya sama-sama mencari hidup di laut. Tapi, Kamal sering bermalas-malasan.

Suatu hari, Kamal datang ke rumah Yunus.
"Yunus, bolehkah aku minta ikan?" kata Kamal.
"Lho, kamu tidak dapat ikan?" tanya Yunus. "Padahal lagi musim ikan, lho."
"Ah, itu. Aku kemarin tidak melaut. Aku sibuk memperbaiki perahuku yang rusak."
Merasa kasihan, Yunus memberikan beberapa ikan. Yunus juga mengingatkan Kamal untuk segera melaut.
Beberapa hari berlalu, Kamal masih belum melaut. Alasan Kamal seluas lautan. Tidak ada habisnya. Mulai dari ombak, perahu, sampai anak.

Semuanya dijadikan alasan oleh Kamal. Yunus sampai kesal.
Saat Kamal datang untuk meminta ikan lagi.
"Kamal, ayo melaut. Ikut aku kalau perahumu masih rusak," tegas Yunus.
"Waduh, belum bisa," tolak Kamal.
"Ikut saja. Aku kesal melihatmu bermalas-malasan setiap hari," kata Yunus.
"Orang kampung juga malas denganmu," kata Yunus. "Setiap hari hanya tiduran, lalu meminta ikan pada tetangga."
Kamal hanya terdiam. Kamal memang sudah semakin susah meminta ikan. Dengan berat, Kamal melawan rasa malasnya. Ia ikut Yunus melaut. Setiap hari, Kamal ikut dengan Yunus.

Sekarang Kamal sudah melaut setiap hari. Kamal bahkan melaut dengan perahunya sendiri.`,
    sumber: 'Soal TKA Bahasa Indonesia SD/MI Tahun 2026',
  },
  {
    id: 'stm-bind-11',
    judul: 'Mama, Aku Bukan Dia',
    teks: `Halo! Namaku Lianne. Aku suka sekali menggambar. Ini teman-temanku. Ada Albert, Giffari, dan Amber. Kami sedang bermain bersama.

Suatu hari, Albert memenangi lomba matematika. Sebagai temannya, aku sangat bangga kepadanya! Namun, saat aku pulang, Mama berkata, "Coba saja kamu pintar seperti Albert! Dia pintar matematika! Dia pasti rajin belajar!"

Aku tidak boleh mengecewakan Mama. Aku harus bisa seperti Albert. Namun, hasil belajarku semalam suntuk tetap saja tidak berhasil.

Saat aku jalan bersama Mama, aku bertemu Giffari. Dia sedang bermain basket. Keren sekali. "Coba saja kamu pandai bermain basket seperti Giffari!" seru Mama.

Aku berlatih basket. Susah sekali ternyata. Aku tidak bisa.

Saat pulang, aku melihat Amber sedang bernyanyi. Wah, merdu sekali! "Coba saja kamu pandai bernyanyi seperti Amber! Lihat! Bagus sekali, bukan?" seru Mama.

Aku mencoba menyanyi, "Bukan begitu!!! Nada kamu salah!!!" teriak Amber.

Uuuh! Aku kesal sekali. Lebih baik aku menggambar saja. Sebaiknya, aku melatih kemampuan menggambarku di luar. Bertemu dengan orang-orang. Berkeliling tempat berbeda. Mencari ide menarik. Menyenangkan sekali!

Wah, ada lomba menggambar! Aku pun mengirimkan gambarku. Beberapa hari kemudian, tiba-tiba Mama memberitahuku. Katanya, aku menang lomba menggambar! Mama bangga sekali denganku. Mama sadar bahwa setiap anak memiliki kelebihan masing-masing. Aku senang akhirnya Mama menerima bakatku apa adanya.`,
    sumber: 'Budi Kemdikbud — Baca Buku: Mama, Aku Bukan Dia',
  },
  // ================= STIMULI BAHASA INDONESIA TKA SD 2026 PAKET 2 (UPT TIMUR) =================
  {
    id: 'stm-bind-p2-1',
    judul: 'Koleksi di Toko Melodi',
    teks: `Toko Melodi adalah sebuah toko alat musik yang terletak di Jalan Harmoni. Bagian depan toko dirancang dari kaca bening. Di balik kaca itu, beberapa alat musik dipajang menghadap ke luar. Siapa pun yang lewat bisa langsung melihat koleksinya.

Beberapa jenis gitar dipajang berjajar. Ada gitar akustik, gitar elektrik, dan gitar bass. Gitar-gitar tersebut memiliki ukuran badan dan leher yang berbeda. Permukaannya tampak halus dan mengkilap. Gitar akustik berwarna cokelat muda dengan corak cokelat tua. Badannya terbuat dari kayu. Enam senar baja tipis terpasang sejajar dengan penyetel senar. Gitar elektrik terlihat menonjol dengan warna merah menyala. Bentuknya lebih ramping. Sementara itu, gitar bass memiliki ukuran leher lebih panjang. Gitar ini dilengkapi empat senar tebal.

Gitar dimainkan dengan cara dipetik. Saat salah satu senar dipetik, senar akan bergetar. Badan gitar juga ikut bergetar. Jika senar dikencangkan, nada menjadi lebih tinggi. Perubahan ketegangan senar terlihat nyata. Senar bergetar lebih cepat atau lebih lambat sesuai nada.

Di dekat pintu masuk, dipajang sebuah biola kayu. Warna cokelat tua mendominasi permukaannya. Ukurannya lebih kecil daripada gitar. Empat senar tipis tersusun sejajar di atas badan. Di sampingnya terdapat keyboard elektrik berwarna hitam dengan tuts putih. Permukaannya datar dan dilengkapi beberapa tombol kecil untuk mengatur nada dan irama.`,
    sumber: 'Soal Bahasa Indonesia UPT Timur (dengan penyesuaian)',
    gambarUrl: '/assets/bind_tka_p2/stm_toko_melodi.png',
    gambarAlt: 'Ilustrasi etalase kaca Toko Melodi berisi gitar akustik, gitar elektrik, gitar bass, keyboard, dan biola',
  },
  {
    id: 'stm-bind-p2-2',
    judul: 'Laporan Hasil Pengamatan: Proses Pembuatan Tempe Kedelai',
    teks: `Nama kegiatan : Pengamatan Proses Pembuatan Tempe Kedelai
Lokasi pengamatan : Rumah Produksi Tempe Mekarsari
Tanggal pengamatan : 15 Januari 2026
Nama pengamat : Ardiansyah

Catatan Selama Pengamatan :
Pengamatan ini bertujuan untuk mengetahui proses pembuatan tempe kedelai. Pada kegiatan ini, saya mengamati langsung setiap tahapannya. Pengamatan dilakukan dengan memperhatikan kedelai pada berbagai tahap fermentasi.

Proses pembuatan tempe dimulai dari perendaman kedelai hingga mengembang. Kedelai kemudian direbus, dikupas kulitnya, dicuci, dan ditiriskan. Selanjutnya, kedelai diberi ragi tempe dan diaduk hingga merata. Kedelai dibungkus menggunakan plastik atau daun pisang sebelum disimpan untuk proses fermentasi. Pada tahap ini, saya *ambil bagian* dengan membantu membungkusnya.

Pada hari pertama fermentasi, kedelai berwarna kekuningan dan masih tampak terpisah. Hari kedua, mulai terlihat benang-benang putih tipis di permukaan kedelai. Aroma fermentasi mulai tercium. Pada hari ketiga, benang putih semakin banyak dan menutupi hampir seluruh permukaan kedelai. Tekstur kedelai menjadi lebih padat dan aroma khas tempe tercium dengan jelas. Hari keempat fermentasi, kedelai berubah menjadi tempe. Warnanya tampak putih merata dengan bentuk menyatu sempurna. Tempe tersebut siap dikonsumsi.

Berdasarkan hasil pengamatan, pembuatan tempe dilakukan melalui proses fermentasi. Kedelai mengalami perubahan warna, tekstur, aroma, dan bentuk akibat aktivitas ragi. Pengamatan ini memberikan pemahaman tentang tahapan pembuatan tempe serta pentingnya proses fermentasi.`,
    sumber: 'Soal Bahasa Indonesia UPT Timur (dengan penyesuaian)',
  },
  {
    id: 'stm-bind-p2-3',
    judul: 'Teks Pidato: Membiasakan Keterampilan Menulis',
    teks: `Anak-anak yang Ibu banggakan,

Menulis merupakan salah satu keterampilan penting yang perlu dimiliki setiap siswa. Kegiatan ini sering dilakukan dalam pembelajaran di sekolah. Contoh kegiatan ini yaitu mengerjakan tugas, mencatat pelajaran, dan menyampaikan gagasan.

Keterampilan menulis berperan penting dalam pembelajaran. Kegiatan menulis membantu kalian menyusun ide secara rapi dan teratur. Tulisan yang jelas memudahkan orang lain memahaminya. Menulis dapat melatih ketelitian dalam memilih kata dan menyusun kalimat. Selain itu, menulis juga dapat meningkatkan rasa percaya diri saat berpendapat.

Kebiasaan menulis dapat tumbuh melalui latihan yang dilakukan secara rutin. Membaca berbagai bacaan dapat menambah wawasan dan memperkaya ide tulisan. Membaca membantu kita menemukan informasi dan inspirasi dari pengalaman atau pemikiran orang lain. Hal ini membuat ide-ide dalam menulis menjadi lebih beragam dan kreatif. Selain membaca, pengalaman sehari-hari juga dapat dijadikan bahan untuk menulis. Cerita tentang pengalaman di rumah atau di sekolah dapat menjadi bahan tulisan. Latihan yang dilakukan dengan sungguh-sungguh dapat mengembangkan ide dan gagasan menjadi *buah pena*.

Anak-anak, mari kita mulai membiasakan diri untuk menulis dengan baik. Catat pengalaman, gagasan, atau hal-hal menarik yang kalian temui. Semakin sering berlatih, kemampuan menulis kalian akan semakin terasah. Jangan ragu untuk mencobanya. Setiap kata yang kalian tulis adalah langkah menuju keberhasilan.`,
    sumber: 'Soal Bahasa Indonesia UPT Timur (dengan penyesuaian)',
  },
  {
    id: 'stm-bind-p2-4',
    judul: 'Surat Pribadi: Pengalaman Lomba Menulis Cerpen',
    teks: `Yogyakarta, 19 Januari 2026

Untuk sahabatku, Sindi
Jalan Teratai No. 25, Lebak, Banten

Halo, Sindi! Apa kabarmu di sana? Semoga selalu sehat dan bahagia. Aku di Jogja dalam keadaan baik. Sudah lama rasanya kita tidak saling berkabar. Melalui surat ini, aku ingin berbagi cerita. Semoga kamu senang membacanya.

Minggu lalu, aku ikut lomba menulis cerpen. Lomba dilaksanakan di Perpustakaan Pelita. Cerita yang aku tulis berjudul Petualangan di Kota Hujan. Aku merancang alur cerita agar mudah dipahami dan menarik. Setiap kata dipilih dengan cermat supaya kalimat terasa hidup.

Saat pengumuman pemenang, jantungku berdebar kencang. Rasanya sulit dipercaya. Namaku disebut sebagai juara dua. Aku menangis haru teringat semua perjuangan menulis cerita itu. Ucapan syukur kupanjatkan atas keberhasilan ini.

Aku dipanggil maju untuk menerima piala. Aku menerima piala itu dengan bahagia. Kegembiraanku semakin bertambah saat diminta mengambil undian berhadiah. Aku ambil gulungan kertas undian dan membukanya. Di dalamnya tertulis hadiah berupa ransel. Aku sangat senang. Rasanya seperti **kejatuhan bulan**. Aku ingin segera membawa pulang hadiah itu.

Pengalaman ini sangat berkesan bagiku. Aku menjadi semakin bersemangat untuk terus belajar menulis. Aku berharap suatu saat kita bisa menulis cerita bersama, sahabat penaku. Aku sangat menantikan balasan darimu. Terima kasih sudah membaca suratku.

Salam hangat,
Martha`,
    sumber: 'Soal Bahasa Indonesia UPT Timur (dengan penyesuaian)',
  },
  {
    id: 'stm-bind-p2-5',
    judul: 'Waspada Tanah Longsor',
    teks: `Tanah longsor adalah peristiwa geologi akibat pergerakan massa tanah atau batuan. Pergerakan terjadi karena tanah kehilangan kestabilan dan bergerak menurun. Tanah longsor sering terjadi di lereng bukit atau gunung. Fenomena ini termasuk bencana alam yang merusak lingkungan dan mengancam keselamatan manusia.

Penyebab tanah longsor ada dua, yaitu faktor alam dan manusia. Faktor alam yang paling umum adalah hujan deras berkepanjangan. Air hujan membuat tanah menjadi jenuh sehingga kehilangan kestabilan. Lereng bukit yang curam mempercepat pergeseran massa tanah. Gempa bumi juga dapat memicu longsor. Getaran gempa mengguncang lempengan tanah sehingga terjadi pergerakan. Faktor manusia turut memperburuk risiko bencana ini. Penebangan pohon dan pembangunan di lereng melemahkan struktur tanah. Kurangnya tanaman akan mempercepat erosi dan pergerakan tanah.

Tanah longsor dapat menimbulkan berbagai dampak bagi manusia dan lingkungan. Rumah, jalan, sawah, dan fasilitas lainnya bisa rusak atau tertimbun tanah. Sungai yang tersumbat longsor dapat menimbulkan banjir. Selain itu, tanah longsor merusak ekosistem, seperti hutan dan habitat hewan. Bencana ini juga dapat melukai atau membahayakan nyawa manusia.

Beberapa langkah dapat dilakukan untuk mencegah tanah longsor. Upaya tersebut antara lain penanaman pohon, pembuatan terasering, dan perbaikan drainase. Masyarakat juga sebaiknya menjauhi daerah rawan saat hujan deras. Kesadaran menjaga lingkungan sangat penting untuk mencegah longsor.`,
    sumber: 'Soal Bahasa Indonesia UPT Timur (dengan penyesuaian)',
    gambarUrl: '/assets/bind_tka_p2/stm_tanah_longsor.png',
    gambarAlt: 'Ilustrasi bencana tanah longsor di lereng bukit yang menimpa permukiman',
  },
  {
    id: 'stm-bind-p2-6',
    judul: 'Cara Membuat Bunga Sepatu dari Kertas Lipat',
    teks: `Alat dan Bahan:
1. Kertas lipat warna merah ukuran 12 cm x 12 cm
2. Kertas lipat warna kuning ukuran 2 cm x 8 cm dan 3 cm x 8 cm
3. Kertas lipat warna hijau (ukuran sesuai kebutuhan)
4. Gunting
5. Lem

Langkah-langkah:
1. Lipat kertas merah membentuk segitiga. Lakukan sebanyak tiga kali lipatan.
2. Gunting ujung lipatan kertas membentuk lengkungan agar menyerupai mahkota bunga.
3. Buka lipatan kertas hingga membentuk delapan bagian mahkota bunga. Potong tiga bagian dan rekatkan lima bagian sisanya menggunakan lem.
4. Gulung kertas kuning ukuran 3 cm × 8 cm sebagai putik. Gunting kertas 2 cm × 8 cm membentuk rumbai dan lilitkan di sekeliling putik.
5. Lubangi bagian tengah mahkota bunga. Masukkan putik dan rekatkan dengan lem agar tidak mudah lepas.
6. Buat tangkai bunga dengan menggulung kertas hijau membentuk silinder. Lem tepi kertas agar gulungan merekat kuat.
7. Buat daun dan kelopak dari kertas hijau sesuai bentuk yang diinginkan.
8. Rangkai mahkota, kelopak, tangkai, dan daun. Rekatkan dengan lem hingga menyatu dengan baik.`,
    sumber: 'https://www.youtube.com/watch?v=IoCIk3h8Rkw (dengan penyesuaian)',
    gambarUrl: '/assets/bind_tka_p2/stm_bunga_sepatu.png',
    gambarAlt: 'Panduan 8 langkah foto cara membuat bunga sepatu dari kertas lipat',
  },
  {
    id: 'stm-bind-p2-7',
    judul: 'Biomassa, Energi Terbarukan untuk Masa Depan',
    teks: `Biomassa merupakan bahan organik yang dapat dimanfaatkan sebagai sumber energi terbarukan. Bahan organik tersebut berasal dari tumbuhan, hewan, dan limbah alam. Biomassa telah dimanfaatkan manusia sejak zaman dahulu. Pemanfaatannya terus berkembang seiring kemajuan teknologi modern.

Terdapat tiga jenis biomassa yang sering dimanfaatkan, yaitu biodiesel, biogas, dan bioetanol. Biodiesel adalah bahan bakar yang sifatnya mirip dengan minyak diesel atau solar. Bahan bakar ini berasal dari bahan hayati, seperti lemak hewani dan minyak nabati. Bahan bakar biodiesel lebih ramah lingkungan dibandingkan bahan bakar biasa. Emisi gas buangannya lebih rendah dibandingkan diesel atau solar. Biogas merupakan biomassa yang dihasilkan dari gas metana. Gas tersebut terbentuk melalui proses fermentasi pupuk organik dan limbah oleh bakteri anaerob. Bioetanol merupakan biomassa yang terbuat dari karbohidrat atau gula. Bahan ini berasal dari tanaman seperti sagu, jagung, tebu, dan berbagai jenis ubi. Bioetanol digunakan sebagai bahan bakar cair.

Biomassa memberikan banyak manfaat bagi manusia dan lingkungan. Biodiesel, biogas, dan bioetanol tidak hanya menyediakan energi, tetapi juga ramah lingkungan. Energi biomassa membantu mengurangi limbah organik dari rumah tangga dan industri. Biaya pemanfaatannya relatif terjangkau sehingga lebih hemat. Biomassa juga membuat manusia bisa mengurangi ketergantungan pada energi fosil.`,
    sumber: 'Soal Bahasa Indonesia UPT Timur (dengan penyesuaian)',
    gambarUrl: '/assets/bind_tka_p2/stm_biomassa.png',
    gambarAlt: 'Ilustrasi pengolahan biomassa dan sumber energi terbarukan',
  },
  {
    id: 'stm-bind-p2-8',
    judul: 'Puisi: Ruh Budaya Yogyakarta',
    teks: `Mentari menyingkap tabir pagi di tanah Mataram
Derap manusia mengalir seirama denyut zaman
Bangunan purba berdiri sebagai saksi bisu sejarah
Di balik dinding keraton, nilai luhur tetap dipelihara
Tradisi bersemayam dalam gerak dan bunyi yang sarat makna
Tarian menjadi bahasa, irama menjelma nasihat
Kesantunan tumbuh dari laku yang diwariskan perlahan
Karena tak lapuk oleh hujan, tak lekang oleh panas
Anak menari di pendopo, langkahnya bersatu dengan irama
Warga menyemai budaya dalam setiap gema pertunjukan
Budaya dijaga menembus batas ruang dan waktu
Yogyakarta hidup sebagai jiwa yang terus bernapas`,
    sumber: 'Soal Bahasa Indonesia UPT Timur (dengan penyesuaian)',
  },
  {
    id: 'stm-bind-p2-9',
    judul: 'Bukan Jamu Biasa',
    teks: `Tinuk selalu bersemangat menabung setiap kali melihat teman-temannya bersepeda ke sekolah. Ia ingin memiliki sepeda sendiri. Namun, harapan Tinuk surut ketika melihat jamu buatan ibunya tidak habis terjual. Jika jamu tidak laku, kemungkinan uang sakunya akan berkurang sehingga tidak bisa menabung.

Tinuk berinisiatif membantu ibu. Ia membawa jamu ke lapangan dan mencoba menjualnya kepada teman-temannya. Sayangnya, mereka tidak menyukai jamu yang pahit. Tinuk memutar otak dan mendapatkan ide untuk membuat jamu dengan rasa berbeda. Ia pulang ke rumah dan mulai mencoba berbagai bahan. Beberapa kali ia mencoba tetapi selalu gagal.

Tinuk merasa bersalah karena menghabiskan bahan jamu. Ia rela menggunakan uang tabungannya untuk membeli bahan. Tinuk kemudian mencoba lagi meracik jamu yang sehat dan enak dengan dibantu ibu. Racikan kali ini berhasil. Tinuk merasa senang. Ia kemudian mengemas jamu itu ke dalam botol-botol plastik. Ia juga membuat label, memberi nama jamu, dan mempromosikannya dengan selebaran. Usaha Tinuk membuahkan hasil. Jamu botol buatan Ibu dan Tinuk mulai diminati banyak orang.

Tabungan Tinuk pun terus bertambah hingga akhirnya cukup untuk membeli sepeda impiannya. Sepeda tersebut akan digunakan Tinuk untuk berangkat ke sekolah. Sore harinya, Tinuk akan memanfaatkan sepeda itu untuk berkeliling menjual jamu. Ibu merasa bangga melihat usaha dan ketekunan Tinuk.`,
    sumber: 'https://www.letsreadasia.org/ (dengan penyesuaian)',
    gambarUrl: '/assets/bind_tka_p2/stm_bukan_jamu_biasa.png',
    gambarAlt: 'Ilustrasi Tinuk dan ibunya menjual jamu kemasan botol kepada warga',
  },
  {
    id: 'stm-bind-p2-10',
    judul: 'Tori Si Pahlawan',
    teks: `Setiap tahun, kawanan tonggeret mengadakan perlombaan menari, menyanyi, dan balap terbang. Tori, seekor tonggeret betina, sangat menyukai balap terbang. Ia ingin ikut serta dalam perlombaan itu. Namun, keinginannya ditolak oleh kepala suku yang memandangnya *sebelah mata*. Perlombaan hanya boleh diikuti tonggeret jantan karena dianggap lebih cepat dan kuat.

Tori mencoba membuktikan kemampuannya tetapi terjatuh dan ditertawakan. Orang tuanya pun tidak mendukung keinginannya. Tori merasa sedih dan tidak diperlakukan adil. Meski begitu, Tori tidak menyerah. Ia memutuskan berlatih terbang diam-diam. Latihan itu sangat melelahkan dan hampir membuatnya putus asa. Tori beristirahat di dahan daun. Ia melihat seekor ibu burung yang menyemangati anaknya agar tetap berani. Hal itu menyadarkan Tori bahwa keberanian adalah kunci untuk mencoba. Ia terus berlatih hingga bisa terbang cepat.

Pada hari perlombaan, Tori diam-diam ikut balapan. Namun, saat hampir mencapai garis finis, seekor burung gagak datang menyerang kawanan tonggeret. Tanpa ragu, Tori mengalihkan perhatian burung gagak demi menyelamatkan teman-temannya. Ia terluka dan gagal mencapai garis finis.

Keberanian dan pengorbanan Tori membuat semua tonggeret kagum. Kepala suku mendekatinya dan menyatakan Tori sebagai pahlawan. Semua tonggeret bertepuk tangan dan bersorak gembira. Tori berhasil membuktikan bahwa tonggeret betina juga kuat dan cepat. Setelah peristiwa itu, perlombaan terbang pun boleh diikuti oleh semua tonggeret.`,
    sumber: 'https://www.letsreadasia.org/ (dengan penyesuaian)',
    gambarUrl: '/assets/bind_tka_p2/stm_tori_si_pahlawan.png',
    gambarAlt: 'Ilustrasi Tori si tonggeret pemberani bersama kawanan tonggeret di hutan',
  },
];

export const INITIAL_QUESTIONS: Question[] = [
  // ================= MATEMATIKA TKA SD/MI 2026 (30 SOAL RESMI) =================
  // MTK 1: KATEGORI (Bilangan Rasional - Potongan Objek Utuh)
  {
    id: 'mtk-1',
    mapelId: 'matematika',
    topik: 'Bilangan Rasional & Pecahan',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: 'Bangun datar berikut merupakan potongan yang terlihat mewakili bagian dari suatu objek utuh. Manakah dari gambar berikut ini yang merupakan gambar objek utuh tersebut? Tentukan Benar atau Salah pada setiap gambar berikut!',
    gambarUrl: '/assets/math_tka/q01_piece.png',
    gambarAlt: 'Potongan bangun datar persegi panjang mewakili 1/6 bagian utuh',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'mtk1-stmt-1',
        teks: 'Objek Utuh 1 (Susunan 2 × 3 persegi panjang sama besar)',
        gambarUrl: '/assets/math_tka/q01_stmt1.png',
        kunciJawaban: 'Benar',
      },
      {
        id: 'mtk1-stmt-2',
        teks: 'Objek Utuh 2 (Susunan 3 kolom tidak sama lebar)',
        gambarUrl: '/assets/math_tka/q01_stmt2.png',
        kunciJawaban: 'Salah',
      },
      {
        id: 'mtk1-stmt-3',
        teks: 'Objek Utuh 3 (Susunan 3 kolom × 2 baris sama besar)',
        gambarUrl: '/assets/math_tka/q01_stmt3.png',
        kunciJawaban: 'Benar',
      },
    ],
    pembahasan: `1) Gambar 1 terbagi menjadi 6 bagian yang sama besar dan kongruen ($2 \\times 3$), masing-masing tepat mewakili $\\frac{1}{6}$ potongan objek. (Benar)
2) Gambar 2 bagian kolom tengah terlihat lebih sempit dibanding kolom kiri dan kanan sehingga bagian-bagiannya tidak sama besar. (Salah)
3) Gambar 3 terbagi menjadi 6 bagian persegi panjang yang kongruen dan sama besar ($3 \\times 2$). (Benar)`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:01:00Z',
    updatedAt: '2026-02-01T08:01:00Z',
  },
  // MTK 2: PILGAN (Bilangan Rasional - Pembangkit Listrik)
  {
    id: 'mtk-2',
    mapelId: 'matematika',
    topik: 'Bilangan Rasional & Persen',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Di sebuah negara, pembangkit listrik memanfaatkan berbagai sumber energi dengan kapasitas total $40.000\\text{ megawatt (MW)}$. Berdasarkan informasi pada gambar, pembangkit listrik yang menghasilkan energi paling besar berasal dari...',
    gambarUrl: '/assets/math_tka/q02_pembangkit.png',
    gambarAlt: 'Infografis perbandingan persentase dan pecahan kapasitas pembangkit listrik',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'PLTA' },
      { label: 'B', teks: 'PLTG' },
      { label: 'C', teks: 'PLTU' },
      { label: 'D', teks: 'PLTGU' },
    ],
    pembahasan: `Ubah semua porsi menjadi bentuk persen agar mudah dibandingkan:
• PLTU $= \\frac{1}{2} = 50\\%$ (terbesar ke-1, $20.000\\text{ MW}$)
• PLTGU $= 30\\%$ ($12.000\\text{ MW}$)
• PLTA $= 0{,}075 = 7{,}5\\%$ ($3.000\\text{ MW}$)
• PLTD $= \\frac{3}{40} = 7{,}5\\%$ ($3.000\\text{ MW}$)
• PLTG $= 5\\%$ ($2.000\\text{ MW}$)

Jadi sumber energi listrik paling besar berasal dari PLTU (Opsi C).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:02:00Z',
    updatedAt: '2026-02-01T08:02:00Z',
  },
  // MTK 3: MCMA (Bilangan Cacah - Pembagian 150 Karung Beras)
  {
    id: 'mtk-3',
    mapelId: 'matematika',
    topik: 'Faktor & Pembagian Bilangan Cacah',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: 'Sebanyak $150$ karung beras akan dibagikan sama banyak kepada beberapa keluarga, di mana setiap keluarga menerima lebih dari $1$ karung. Manakah kemungkinan banyaknya keluarga penerima bantuan beras tersebut? (Pilih semua jawaban yang benar)',
    gambarUrl: '/assets/math_tka/q03_karung_beras.png',
    gambarAlt: 'Ilustrasi karung beras jenis A (5 kg) dan jenis B (3 kg)',
    mcmaKunci: ['A', 'B'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: '$30$ keluarga' },
      { id: 'B', label: 'B', teks: '$25$ keluarga' },
      { id: 'C', label: 'C', teks: '$20$ keluarga' },
    ],
    pembahasan: `Agar dapat dibagikan sama rata dalam jumlah karung utuh (faktor dari $150$):
• $150 : 30 = 5$ karung/keluarga (habis dibagi dan $> 1$) $\\implies$ Benar.
• $150 : 25 = 6$ karung/keluarga (habis dibagi dan $> 1$) $\\implies$ Benar.
• $150 : 20 = 7{,}5$ karung (tidak habis dibagi bilangan bulat) $\\implies$ Salah.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:03:00Z',
    updatedAt: '2026-02-01T08:03:00Z',
  },
  // MTK 4: PILGAN (Operasi Bilangan Cacah - Karung Jenis B)
  {
    id: 'mtk-4',
    mapelId: 'matematika',
    topik: 'Operasi Hitung Bilangan Cacah',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Sebuah gudang memiliki persediaan beras sebanyak $1.500\\text{ kg}$. Seluruh beras akan dikemas menggunakan Karung Jenis B sesuai keterangan pada gambar, lalu dibagikan kepada $450$ keluarga dengan masing-masing menerima $1$ karung. Berapa sisa karung beras jenis B setelah dibagikan?',
    gambarUrl: '/assets/math_tka/q03_karung_beras.png',
    gambarAlt: 'Ilustrasi berat Karung Jenis A 5 kg dan Karung Jenis B 3 kg',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: '$500$ karung.' },
      { label: 'B', teks: '$300$ karung.' },
      { label: 'C', teks: '$150$ karung.' },
      { label: 'D', teks: '$50$ karung.' },
    ],
    pembahasan: `Berat $1$ Karung Jenis B adalah $3\\text{ kg}$.
Banyak karung yang dihasilkan $= 1.500 : 3 = 500$ karung.
Dibagikan kepada $450$ keluarga (@ $1$ karung) $= 450$ karung.
Sisa karung beras $= 500 - 450 = 50$ karung.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:04:00Z',
    updatedAt: '2026-02-01T08:04:00Z',
  },
  // MTK 5: PILGAN (Kalimat Matematika - Karung Kentang)
  {
    id: 'mtk-5',
    mapelId: 'matematika',
    topik: 'Operasi Hitung Bilangan Cacah',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: 'Seorang pedagang memiliki sekarung kentang seberat $100\\text{ kg}$. Setelah disortir, tersisa $4\\text{ kg}$ kentang yang belum dikemas. Kentang yang tersisa tersebut dikemas ke dalam kantong plastik sehingga setiap $1\\text{ kg}$ menjadi $6$ bungkus, lalu seluruh bungkus dimasukkan ke dalam kardus yang masing-masing berisi $12$ bungkus. Kalimat matematika yang tepat untuk menghitung banyaknya kardus adalah...',
    gambarUrl: '/assets/math_tka/q05_karung_kentang.png',
    gambarAlt: 'Karung kentang seberat 100 kg',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: '$(100 - 4) \\times 6 : 12$' },
      { label: 'B', teks: '$(100 - 4) : 6 \\times 12$' },
      { label: 'C', teks: '$(100 + 4) \\times 6 : 12$' },
      { label: 'D', teks: '$(100 + 4) : 6 \\times 12$' },
    ],
    pembahasan: `1) Berat kentang yang dikemas $= (100 - 4)\\text{ kg}$.
2) Setiap $1\\text{ kg}$ menjadi $6$ bungkus, maka total bungkus $= (100 - 4) \\times 6$.
3) Setiap kardus berisi $12$ bungkus, maka jumlah kardus $= (100 - 4) \\times 6 : 12$ (Opsi A).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:05:00Z',
    updatedAt: '2026-02-01T08:05:00Z',
  },
  // MTK 6: PILGAN (Operasi Campuran Pecahan)
  {
    id: 'mtk-6',
    mapelId: 'matematika',
    topik: 'Operasi Hitung Pecahan',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: 'Hasil dari $\\frac{3}{25} \\times 3\\frac{7}{6} + 135 : 15$ adalah...',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: '$2\\frac{1}{2}$' },
      { label: 'B', teks: '$9\\frac{1}{30}$' },
      { label: 'C', teks: '$9\\frac{1}{2}$' },
      { label: 'D', teks: '$\\frac{32}{225}$' },
    ],
    pembahasan: `Dahulukan operasi perkalian dan pembagian:
• $3\\frac{7}{6} = \\frac{3 \\times 6 + 7}{6} = \\frac{25}{6}$
• $\\frac{3}{25} \\times \\frac{25}{6} = \\frac{3}{6} = \\frac{1}{2}$
• $135 : 15 = 9$
Jadi hasilnya $= \\frac{1}{2} + 9 = 9\\frac{1}{2}$ (Opsi C).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:06:00Z',
    updatedAt: '2026-02-01T08:06:00Z',
  },
  // MTK 7: KATEGORI (Diagram Alir Aritmetika)
  {
    id: 'mtk-7',
    mapelId: 'matematika',
    topik: 'Pola Bilangan & Diagram Alir',
    tingkatKesulitan: 'sulit',
    modelSoal: 'kategori',
    teksSoal: 'Sebuah program memiliki proses berpikir seperti pada diagram alir berikut. Tentukan Benar atau Salah pada setiap pernyataan berikut berdasarkan program tersebut!',
    gambarUrl: '/assets/math_tka/q07_flowchart.png',
    gambarAlt: 'Diagram alir operasi bilangan bulat',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtk7-stmt-1', teks: 'Jika bilangan yang dimasukkan adalah bilangan ganjil, maka hasil akhir juga bilangan ganjil.', kunciJawaban: 'Salah' },
      { id: 'mtk7-stmt-2', teks: 'Hasil akhir adalah nol jika bilangan yang dimasukkan adalah bilangan $0$.', kunciJawaban: 'Benar' },
      { id: 'mtk7-stmt-3', teks: 'Jika bilangan yang dimasukkan adalah bilangan genap, maka hasil akhir adalah bilangan kelipatan dua.', kunciJawaban: 'Benar' },
    ],
    pembahasan: `Perhatikan langkah terakhir sebelum "Hasil akhir": setiap cabang selalu melewati "Kalikan dengan 2".
1) Karena hasil akhir selalu dikali $2$, maka hasilnya pasti bilangan genap (tidak mungkin ganjil). (Salah)
2) Jika masuk $0$: $0 + 5 = 5$ (bukan kelipatan $6$ $\\implies$ Tidak) $\\implies 5 - 5 = 0 \\implies 0 \\times 2 = 0$. (Benar)
3) Bilangan apa pun (termasuk bilangan genap) setelah dikali $2$ selalu menghasilkan bilangan kelipatan dua. (Benar)`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:07:00Z',
    updatedAt: '2026-02-01T08:07:00Z',
  },
  // MTK 8: PILGAN (Persamaan Sederhana - Benda Magnet)
  {
    id: 'mtk-8',
    mapelId: 'matematika',
    topik: 'Penalaran & Persamaan Sederhana',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Tahukah kamu bahwa tidak semua benda dapat ditarik magnet?
Feromagnetik adalah benda yang mudah ditarik magnet. Paramagnetik adalah benda yang lemah ditarik magnet. Diamagnetik adalah benda yang sulit ditarik magnet.

Di dalam suatu wadah, terdapat $25$ benda yang berbeda jenisnya. Satu per satu benda tersebut akan dicoba didekati magnet. Ternyata $12$ di antaranya termasuk feromagnetik dan $7$ lainnya termasuk paramagnetik. Sisanya adalah benda diamagnetik. Setelah itu, benda tersebut ditambah sehingga menjadi $9$ benda diamagnetik. Berapakah benda diamagnetik yang baru ditambahkan?`,
    gambarUrl: '/assets/math_tka/q08_magnet.png',
    gambarAlt: 'Ilustrasi magnet ladam menarik penjepit kertas',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: '$3$ benda.' },
      { label: 'B', teks: '$5$ benda.' },
      { label: 'C', teks: '$9$ benda.' },
      { label: 'D', teks: '$15$ benda.' },
    ],
    pembahasan: `Jumlah benda diamagnetik awal $= 25 - (12 + 7) = 25 - 19 = 6$ benda.
Setelah ditambah menjadi $9$ benda diamagnetik, maka jumlah yang baru ditambahkan $= 9 - 6 = 3$ benda.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:08:00Z',
    updatedAt: '2026-02-01T08:08:00Z',
  },
  // MTK 9: MCMA (Operasi Bilangan - Daya Listrik Kincir Air)
  {
    id: 'mtk-9',
    mapelId: 'matematika',
    topik: 'Operasi Hitung Bilangan Cacah',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: 'Tiga buah kincir air menghasilkan daya listrik per hari seperti pada gambar (Kincir A = $94\\text{ watt}$, Kincir B = $82\\text{ watt}$, Kincir C = $96\\text{ watt}$). Selama $2$ hari pemakaian, sisa daya listrik yang tidak terpakai pada Kincir A adalah $42\\text{ watt}$, Kincir B tersisa $13\\text{ watt}$, dan Kincir C tersisa $30\\text{ watt}$. Kincir manakah yang daya listrik terpakainya selama $2$ hari lebih dari $150\\text{ watt}$? (Pilih semua jawaban yang benar)',
    gambarUrl: '/assets/math_tka/q09_kincir_air.png',
    gambarAlt: 'Ilustrasi aliran sungai dengan Kincir A 94 watt, Kincir B 82 watt, dan Kincir C 96 watt',
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Kincir A' },
      { id: 'B', label: 'B', teks: 'Kincir B' },
      { id: 'C', label: 'C', teks: 'Kincir C' },
    ],
    pembahasan: `Hitung daya listrik yang terpakai selama $2$ hari:
• Kincir A: $(2 \\times 94) - 42 = 188 - 42 = 146\\text{ watt}$ ($\\le 150\\text{ watt}$).
• Kincir B: $(2 \\times 82) - 13 = 164 - 13 = 151\\text{ watt}$ ($> 150\\text{ watt}$ $\\implies$ Benar).
• Kincir C: $(2 \\times 96) - 30 = 192 - 30 = 162\\text{ watt}$ ($> 150\\text{ watt}$ $\\implies$ Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:09:00Z',
    updatedAt: '2026-02-01T08:09:00Z',
  },
  // MTK 10: PILGAN (Rasio Sederhana - Protein Ikan Salmon)
  {
    id: 'mtk-10',
    mapelId: 'matematika',
    topik: 'Perbandingan & Rasio Sederhana',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Perhatikan infografis manfaat ikan salmon di bawah ini. Jika seseorang ingin mendapatkan asupan protein sebanyak $80\\text{ gram}$ dari ikan salmon, berapa porsi ikan salmon yang harus dikonsumsi?',
    gambarUrl: '/assets/math_tka/q10_salmon.png',
    gambarAlt: 'Infografis Manfaat Ikan Salmon: Tinggi Protein 20 gram per porsi',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: '$8$ porsi.' },
      { label: 'B', teks: '$6$ porsi.' },
      { label: 'C', teks: '$4$ porsi.' },
      { label: 'D', teks: '$2$ porsi.' },
    ],
    pembahasan: `Berdasarkan infografis, kandungan protein ikan salmon adalah $20\\text{ gram}$ per porsi.
Banyak porsi yang dibutuhkan $= 80 : 20 = 4$ porsi.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:10:00Z',
    updatedAt: '2026-02-01T08:10:00Z',
  },
  // MTK 11: KATEGORI (Perbandingan Resep Keju)
  {
    id: 'mtk-11',
    mapelId: 'matematika',
    topik: 'Perbandingan & Rasio Sederhana',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Keju adalah produk olahan susu yang kaya protein dan dibuat melalui proses sederhana seperti pada gambar. Setiap $1$ resep pembuatan keju membutuhkan $2$ gelas susu ($1$ gelas $= 200\\text{ ml}$), $4$ sendok teh cuka ($1$ sendok teh $= 5\\text{ ml}$), dan garam sebanyak $4\\text{ gr}$.

Seseorang akan membuat keju sebanyak $5$ kali resep awal. Persediaan bahan yang dimiliki adalah $2.000\\text{ ml}$ susu sapi segar, $140\\text{ ml}$ cuka, dan $16\\text{ gr}$ garam. Apakah bahan yang tersedia cukup? Tentukan Benar atau Salah untuk setiap pernyataan berikut!`,
    gambarUrl: '/assets/math_tka/q11_keju.png',
    gambarAlt: 'Takaran bahan-bahan dan tahapan proses pembuatan keju sederhana',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtk11-stmt-1', teks: 'Seharusnya disediakan garam sebanyak $20\\text{ gr}$.', kunciJawaban: 'Benar' },
      { id: 'mtk11-stmt-2', teks: 'Terdapat kekurangan cuka sebanyak $40\\text{ ml}$.', kunciJawaban: 'Salah' },
      { id: 'mtk11-stmt-3', teks: 'Tidak perlu tambahan susu sapi segar.', kunciJawaban: 'Benar' },
    ],
    pembahasan: `Kebutuhan untuk $5$ kali resep:
• Susu $= 5 \\times (2 \\times 200\\text{ ml}) = 5 \\times 400 = 2.000\\text{ ml}$. Persediaan $2.000\\text{ ml}$ (pas, tidak perlu tambahan $\\implies$ Pernyataan 3 Benar).
• Cuka $= 5 \\times (4 \\times 5\\text{ ml}) = 5 \\times 20 = 100\\text{ ml}$. Persediaan $140\\text{ ml}$ berarti kelebihan $40\\text{ ml}$, bukan kekurangan (Pernyataan 2 Salah).
• Garam $= 5 \\times 4\\text{ gr} = 20\\text{ gr}$. Persediaan $16\\text{ gr}$, seharusnya $20\\text{ gr}$ (Pernyataan 1 Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:11:00Z',
    updatedAt: '2026-02-01T08:11:00Z',
  },
  // MTK 12: MCMA (KPK & Kalender Laundry Koin)
  {
    id: 'mtk-12',
    mapelId: 'matematika',
    topik: 'KPK & FPB',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: `Laundry koin adalah tempat mencuci pakaian dengan mesin cuci besar. Linda mencuci di laundry tersebut setiap $8$ hari sekali, sedangkan Vidya setiap $6$ hari sekali pada jam kedatangan yang sama yaitu pukul $16.00$.

Pada tanggal $10$ Agustus $2024$, Linda dan Vidya bertemu di tempat laundry tersebut. Kapankah mereka akan bertemu kembali? (Pilih semua jawaban yang benar)`,
    gambarUrl: '/assets/math_tka/q12_laundry.png',
    gambarAlt: 'Jadwal Linda setiap 8 hari, Vidya setiap 6 hari, serta kalender Agustus dan September',
    mcmaKunci: ['A', 'B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: '$3$ September $2024$' },
      { id: 'B', label: 'B', teks: '$27$ September $2024$' },
      { id: 'C', label: 'C', teks: '$21$ Oktober $2024$' },
    ],
    pembahasan: `KPK dari $8$ dan $6$ adalah $24$, sehingga mereka bertemu setiap $24$ hari sekali.
• Pertemuan berikutnya ke-1: $10$ Agustus $+ 24$ hari $= 34 - 31$ (jumlah hari Agustus) $= 3$ September $2024$ (Opsi A Benar).
• Pertemuan berikutnya ke-2: $3$ September $+ 24$ hari $= 27$ September $2024$ (Opsi B Benar).
• Pertemuan berikutnya ke-3: $27$ September $+ 24$ hari $= 51 - 30$ (jumlah hari September) $= 21$ Oktober $2024$ (Opsi C Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:12:00Z',
    updatedAt: '2026-02-01T08:12:00Z',
  },
  // MTK 13: KATEGORI (Sifat Bangun Datar Huruf E)
  {
    id: 'mtk-13',
    mapelId: 'matematika',
    topik: 'Ciri & Sifat Bangun Datar',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: 'Perhatikan bentuk bangun datar huruf E berikut ini! Tentukan Benar atau Salah untuk setiap pernyataan mengenai sifat bangun datar tersebut:',
    gambarUrl: '/assets/math_tka/q13_huruf_e.png',
    gambarAlt: 'Bangun datar berbentuk huruf E berbahan kayu',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtk13-stmt-1', teks: 'Memiliki $12$ sisi.', kunciJawaban: 'Benar' },
      { id: 'mtk13-stmt-2', teks: 'Terdapat $12$ titik sudut.', kunciJawaban: 'Benar' },
      { id: 'mtk13-stmt-3', teks: 'Terdapat $10$ sudut siku-siku.', kunciJawaban: 'Salah' },
    ],
    pembahasan: `Jika kita menelusuri seluruh tepi huruf E:
1) Jumlah ruas garis pembentuk keliling luar huruf E adalah tepat $12$ sisi. (Benar)
2) Karena merupakan segi-$12$ tertutup, banyaknya titik sudutnya juga $12$ buah. (Benar)
3) Sudut dalamnya terdiri atas $8$ sudut cembung siku-siku ($90^\\circ$) dan $4$ sudut refleks bagian dalam lekukan ($270^\\circ$), bukan $10$ sudut siku-siku. (Salah)`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:13:00Z',
    updatedAt: '2026-02-01T08:13:00Z',
  },
  // MTK 14: KATEGORI (Bangun Penyusun Segi Banyak)
  {
    id: 'mtk-14',
    mapelId: 'matematika',
    topik: 'Segi Banyak & Komposisi Bangun Datar',
    tingkatKesulitan: 'sulit',
    modelSoal: 'kategori',
    teksSoal: 'Gambar berikut memperlihatkan sebuah segi banyak yang dibentuk dari gabungan beberapa bangun datar tanpa beririsan. Berikut ini adalah pernyataan banyak segitiga dan segiempat yang menyusun segi banyak tersebut. Tentukan Benar atau Salah pada setiap pernyataan berikut!',
    gambarUrl: '/assets/math_tka/q14_poligon.png',
    gambarAlt: 'Bangun segi banyak di atas kertas berpetak',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtk14-stmt-1', teks: '$3$ segitiga dan $1$ persegi panjang.', kunciJawaban: 'Benar' },
      { id: 'mtk14-stmt-2', teks: '$4$ segitiga dan $1$ trapesium.', kunciJawaban: 'Benar' },
      { id: 'mtk14-stmt-3', teks: '$5$ segitiga dan $1$ layang-layang.', kunciJawaban: 'Benar' },
    ],
    pembahasan: `Bangun segi banyak pada petak dapat dibagi dengan berbagai cara tanpa beririsan:
1) Pisahkan bagian tengah berupa $1$ persegi panjang ($4 \\times 2$) dan tersisa tepat $3$ segitiga di bagian atas, bawah, serta ujung kanan. (Benar)
2) Dari pemisahan di atas, jika persegi panjang tengah dipotong secara diagonal menjadi $1$ trapesium dan $1$ segitiga tambahan, terbentuk $4$ segitiga dan $1$ trapesium. (Benar)
3) Bangun tersebut juga dapat disusun dari $1$ layang-layang pada bagian kanan-tengah beserta $5$ buah segitiga pelengkap di sekelilingnya. (Benar)`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:14:00Z',
    updatedAt: '2026-02-01T08:14:00Z',
  },
  // MTK 15: PILGAN (Konstruksi Kubus Satuan)
  {
    id: 'mtk-15',
    mapelId: 'matematika',
    topik: 'Bangun Ruang & Visualisasi Spasial',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: 'Gambar berikut memperlihatkan susunan kubus berukuran sama. Berdasarkan gambar tersebut, jumlah semua kubus yang mungkin adalah...',
    gambarUrl: '/assets/math_tka/q15_kubus.png',
    gambarAlt: 'Susunan tumpukan kubus satuan tampak tiga dimensi',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: '$12$' },
      { label: 'B', teks: '$13$' },
      { label: 'C', teks: '$14$' },
      { label: 'D', teks: '$15$' },
    ],
    pembahasan: `Hitung jumlah kubus pada setiap kolom dari lapisan paling bawah hingga atas:
• Alas dasar memiliki $9$ posisi kolom kubus (setidaknya $1$ kubus pada tiap posisi) $= 9$ kubus.
• Tumpukan paling kiri memiliki $1$ kubus tambahan di tingkat ke-$2$.
• Menara tinggi di tengah-belakang memiliki $4$ kubus tambahan (tingkat $2, 3, 4, 5$).
• Tumpukan di belakang kanan menara memiliki $1$ kubus tambahan di tingkat ke-$2$.

Total kubus seluruhnya $= 9 + 1 + 4 + 1 = 15$ kubus (Opsi D).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:15:00Z',
    updatedAt: '2026-02-01T08:15:00Z',
  },
  // MTK 16: MCMA (Satuan Panjang Baku)
  {
    id: 'mtk-16',
    mapelId: 'matematika',
    topik: 'Pengukuran Panjang',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: 'Manakah di antara pernyataan berikut yang menggunakan perkiraan satuan ukuran panjang secara tepat dan masuk akal dalam kehidupan sehari-hari? (Pilih semua jawaban yang benar)',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Tinggi tiang bendera di sekolah adalah $8\\text{ meter}$.' },
      { id: 'B', label: 'B', teks: 'Jarak rumah Budi ke sekolah adalah $30\\text{ milimeter}$.' },
      { id: 'C', label: 'C', teks: 'Lebar buku tulis ini sekitar $20\\text{ centimeter}$.' },
    ],
    pembahasan: `• Tinggi tiang bendera sekolah wajarnya sekitar $6 - 10\\text{ meter}$ ($8\\text{ m}$ masuk akal $\\implies$ Benar).
• $30\\text{ milimeter}$ hanya sepanjang $3\\text{ cm}$ (sekitar seujung jari), mustahil merupakan jarak rumah ke sekolah (Salah).
• Lebar buku tulis standar sekitar $15 - 21\\text{ cm}$ ($20\\text{ cm}$ masuk akal $\\implies$ Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:16:00Z',
    updatedAt: '2026-02-01T08:16:00Z',
  },
  // MTK 17: PILGAN (Volume Cairan Botol A-D)
  {
    id: 'mtk-17',
    mapelId: 'matematika',
    topik: 'Pengukuran Volume',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Empat botol berukuran sama diisi cairan berwarna dengan volume masing-masing: Botol A berisi $450\\text{ ml}$, Botol B berisi $530\\text{ ml}$, Botol C berisi $540\\text{ ml}$, dan Botol D berisi $470\\text{ ml}$. Manakah gambar yang paling tepat menunjukkan ketinggian cairan keempat botol tersebut?',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'Pilihan Gambar A', gambarUrl: '/assets/math_tka/q17_optA.png' },
      { label: 'B', teks: 'Pilihan Gambar B', gambarUrl: '/assets/math_tka/q17_optB.png' },
      { label: 'C', teks: 'Pilihan Gambar C', gambarUrl: '/assets/math_tka/q17_optC.png' },
      { label: 'D', teks: 'Pilihan Gambar D', gambarUrl: '/assets/math_tka/q17_optD.png' },
    ],
    pembahasan: `Urutan volume air dari yang paling sedikit hingga paling banyak adalah:
$450\\text{ ml}$ (Botol A) $< 470\\text{ ml}$ (Botol D) $< 530\\text{ ml}$ (Botol B) $< 540\\text{ ml}$ (Botol C).
Hanya Pilihan Gambar B yang menampilkan ketinggian cairan dengan urutan $A < D < B < C$ secara tepat.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:17:00Z',
    updatedAt: '2026-02-01T08:17:00Z',
  },
  // MTK 18: KATEGORI (Pengukuran Berat & Neraca Bahan Cireng)
  {
    id: 'mtk-18',
    mapelId: 'matematika',
    topik: 'Pengukuran Berat & Kesetaraan Massa',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: 'Perhatikan daftar berat bahan untuk membuat cireng pada gambar di bawah ini! Tentukan Benar atau Salah posisi timbangan (neraca) pada setiap gambar berikut!',
    gambarUrl: '/assets/math_tka/q18_bahan_cireng.png',
    gambarAlt: 'Daftar berat bahan membuat cireng: tapioka 1.250 g, terigu 500 g, ayam suwir 1.500 g, bawang putih 250 g, cabai 250 g',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'mtk18-stmt-1',
        teks: 'Neraca 1 (Bawang putih dan Cabai rawit)',
        gambarUrl: '/assets/math_tka/q18_neraca1.png',
        kunciJawaban: 'Benar',
      },
      {
        id: 'mtk18-stmt-2',
        teks: 'Neraca 2 (Tepung terigu dan Ayam suwir)',
        gambarUrl: '/assets/math_tka/q18_neraca2.png',
        kunciJawaban: 'Salah',
      },
      {
        id: 'mtk18-stmt-3',
        teks: 'Neraca 3 (Tepung terigu dan Tepung tapioka)',
        gambarUrl: '/assets/math_tka/q18_neraca3.png',
        kunciJawaban: 'Benar',
      },
    ],
    pembahasan: `Bandingkan berat kedua sisi timbangan (benda yang lebih berat posisinya turun):
1) Neraca 1: Bawang putih ($250\\text{ g}$) = Cabai rawit ($250\\text{ g}$), neraca seimbang datar. (Benar)
2) Neraca 2: Tepung terigu ($500\\text{ g}$) lebih ringan daripada Ayam suwir ($1.500\\text{ g}$), seharusnya sisi kanan turun bukan sisi kiri. (Salah)
3) Neraca 3: Tepung terigu ($500\\text{ g}$) lebih ringan daripada Tepung tapioka ($1.250\\text{ g}$), sisi kanan (tapioka) turun. (Benar)`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:18:00Z',
    updatedAt: '2026-02-01T08:18:00Z',
  },
  // MTK 19: PILGAN (Pengukuran Waktu - Jam Memasak)
  {
    id: 'mtk-19',
    mapelId: 'matematika',
    topik: 'Pengukuran Waktu',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Perhatikan gambar dua jam analog yang menunjukkan waktu Ibu mulai memasak hingga selesai memasak berikut. Berapa lama waktu yang digunakan Ibu untuk memasak?',
    gambarUrl: '/assets/math_tka/q19_jam_memasak.png',
    gambarAlt: 'Jam mulai memasak pukul 08.15 dan selesai pukul 10.25',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: '$2$ jam $10$ menit.' },
      { label: 'B', teks: '$2$ jam $15$ menit.' },
      { label: 'C', teks: '$1$ jam $50$ menit.' },
      { label: 'D', teks: '$1$ jam $10$ menit.' },
    ],
    pembahasan: `• Jam mulai memasak $= 08.15$
• Jam selesai memasak $= 10.25$
Selisih waktu $= 10.25 - 08.15 = 2\\text{ jam } 10\\text{ menit}$ (Opsi A).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:19:00Z',
    updatedAt: '2026-02-01T08:19:00Z',
  },
  // MTK 20: PILGAN (Keliling Segi Banyak)
  {
    id: 'mtk-20',
    mapelId: 'matematika',
    topik: 'Keliling & Luas Bangun Datar',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Perhatikan gambar bangun segi banyak berikut! Jika panjang sisi datar paling atas adalah $12\\text{ cm}$ dan panjang sisi alas paling bawah adalah $20\\text{ cm}$, maka keliling bangun datar tersebut adalah...',
    gambarUrl: '/assets/math_tka/q20_keliling.png',
    gambarAlt: 'Bangun segi enam dengan panjang sisi miring sama 10 cm dan sisi tegak sama 4 cm',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: '$46\\text{ cm}$' },
      { label: 'B', teks: '$52\\text{ cm}$' },
      { label: 'C', teks: '$56\\text{ cm}$' },
      { label: 'D', teks: '$60\\text{ cm}$' },
    ],
    pembahasan: `Tanda garis tunggal menunjukkan kedua sisi miring sama panjang ($10\\text{ cm}$), dan tanda garis ganda menunjukkan kedua sisi tegak sama panjang ($4\\text{ cm}$).
Keliling $= 12 + 10 + 10 + 4 + 4 + 20 = 60\\text{ cm}$ (Opsi D).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:20:00Z',
    updatedAt: '2026-02-01T08:20:00Z',
  },
  // MTK 21: PILGAN (Luas Gabungan Segitiga Kongruen)
  {
    id: 'mtk-21',
    mapelId: 'matematika',
    topik: 'Keliling & Luas Bangun Datar',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: 'Bangun datar pada gambar tersusun dari gabungan beberapa segitiga kongruen (sama bentuk dan ukuran). Jika luas sebuah segitiga kecil yang diarsir adalah $16\\text{ cm}^2$, maka luas seluruh bangun tersebut adalah...',
    gambarUrl: '/assets/math_tka/q21_luas_segitiga.png',
    gambarAlt: 'Segi banyak dibentuk dari gabungan 10 segitiga kecil kongruen',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: '$144\\text{ cm}^2$' },
      { label: 'B', teks: '$160\\text{ cm}^2$' },
      { label: 'C', teks: '$176\\text{ cm}^2$' },
      { label: 'D', teks: '$192\\text{ cm}^2$' },
    ],
    pembahasan: `Dengan menarik garis pembagi sejajar sesuai ukuran segitiga kongruen (segitiga atas $+ 1$ segitiga kiri $+ 6$ segitiga pada persegi panjang tengah $+ 1$ segitiga kanan $+ 1$ segitiga bawah), seluruh bangun tepat terdiri dari $10$ segitiga kongruen.
Luas total $= 10 \\times 16\\text{ cm}^2 = 160\\text{ cm}^2$ (Opsi B).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:21:00Z',
    updatedAt: '2026-02-01T08:21:00Z',
  },
  // MTK 22: PILGAN (Luas Dua Lukisan = 4.800 cm²)
  {
    id: 'mtk-22',
    mapelId: 'matematika',
    topik: 'Keliling & Luas Bangun Datar',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Andi memiliki empat buah lukisan dengan ukuran seperti pada gambar. Andi ingin memajang dua buah lukisan di dinding ruang tamu yang luas gabungannya tepat $4.800\\text{ cm}^2$. Pasangan lukisan manakah yang harus dipilih Andi?',
    gambarUrl: '/assets/math_tka/q22_lukisan.png',
    gambarAlt: 'Empat lukisan A, B, C, D lengkap dengan ukuran panjang dan lebar',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'Lukisan A dan Lukisan B' },
      { label: 'B', teks: 'Lukisan C dan Lukisan D' },
      { label: 'C', teks: 'Lukisan A dan Lukisan C' },
      { label: 'D', teks: 'Lukisan B dan Lukisan D' },
    ],
    pembahasan: `Hitung luas masing-masing lukisan:
• Lukisan A $= 60 \\times 40 = 2.400\\text{ cm}^2$
• Lukisan B $= 50 \\times 50 = 2.500\\text{ cm}^2$
• Lukisan C $= 80 \\times 40 = 3.200\\text{ cm}^2$
• Lukisan D $= 40 \\times 40 = 1.600\\text{ cm}^2$

Total luas Lukisan C + Lukisan D $= 3.200 + 1.600 = 4.800\\text{ cm}^2$ (Opsi B).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:22:00Z',
    updatedAt: '2026-02-01T08:22:00Z',
  },
  // MTK 23: PILGAN (Ciri Sudut Keset Jenis 2)
  {
    id: 'mtk-23',
    mapelId: 'matematika',
    topik: 'Ciri & Sifat Bangun Datar',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Ibu ingin memasang hiasan pada setiap titik sudut Keset Jenis 2 seperti pada gambar. Banyak hiasan sudut yang dibutuhkan Ibu adalah...',
    gambarUrl: '/assets/math_tka/q23_keset.png',
    gambarAlt: 'Tiga jenis keset: Jenis 1 bulat, Jenis 2 persegi panjang 60x40 cm, Jenis 3 heksagonal',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: '$2$ hiasan' },
      { label: 'B', teks: '$4$ hiasan' },
      { label: 'C', teks: '$6$ hiasan' },
      { label: 'D', teks: '$8$ hiasan' },
    ],
    pembahasan: `Keset Jenis 2 berbentuk persegi panjang (memiliki panjang $60\\text{ cm}$ dan lebar $40\\text{ cm}$).
Bangun persegi panjang memiliki tepat $4$ titik sudut siku-siku, sehingga dibutuhkan $4$ hiasan sudut.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:23:00Z',
    updatedAt: '2026-02-01T08:23:00Z',
  },
  // MTK 24: KATEGORI (Kapasitas Paket Berat Keset)
  {
    id: 'mtk-24',
    mapelId: 'matematika',
    topik: 'Pengukuran Berat & Kesetaraan Massa',
    tingkatKesulitan: 'sulit',
    modelSoal: 'kategori',
    teksSoal: 'Perhatikan berat ketiga jenis keset pada gambar (Jenis 1 $= 800\\text{ gram}$, Jenis 2 $= 1.200\\text{ gram}$, Jenis 3 $= 1.500\\text{ gram}$). Sebuah paket pengiriman hanya mampu menampung berat maksimal $10\\text{ kg}$ ($10.000\\text{ gram}$) dan harus berisi minimal $2$ jenis keset yang berbeda. Tentukan Benar atau Salah pernyataan berikut mengenai jumlah maksimal keset yang dapat dimasukkan ke dalam satu paket!',
    gambarUrl: '/assets/math_tka/q23_keset.png',
    gambarAlt: 'Berat keset Jenis 1 (800 g), Jenis 2 (1.200 g), Jenis 3 (1.500 g)',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtk24-stmt-1', teks: '$12$ buah keset.', kunciJawaban: 'Benar' },
      { id: 'mtk24-stmt-2', teks: '$7$ buah keset.', kunciJawaban: 'Salah' },
      { id: 'mtk24-stmt-3', teks: '$6$ buah keset.', kunciJawaban: 'Salah' },
    ],
    pembahasan: `Untuk memaksimalkan banyaknya keset dalam batas $10\\text{ kg} = 10.000\\text{ gram}$ dengan minimal $2$ jenis berbeda, pilih sebanyak mungkin keset paling ringan (Jenis 1 $= 800\\text{ g}$) dicampur dengan $1$ keset teringan berikutnya (Jenis 2 $= 1.200\\text{ g}$):
• $11 \\times 800\\text{ g} + 1 \\times 1.200\\text{ g} = 8.800 + 1.200 = 10.000\\text{ gram}$ ($12$ buah keset).
• Untuk $13$ buah keset paling ringan saja butuh $12 \\times 800 + 1.200 = 10.800\\text{ g} > 10.000\\text{ g}$ (tidak muat).
Maka jumlah maksimalnya adalah tepat $12$ buah keset ($12$ Benar, sedangkan $7$ dan $6$ Salah).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:24:00Z',
    updatedAt: '2026-02-01T08:24:00Z',
  },
  // MTK 25: MCMA (Besar Sudut Gunting)
  {
    id: 'mtk-25',
    mapelId: 'matematika',
    topik: 'Pengukuran Sudut',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: 'Perhatikan gambar dua gunting yang terbuka. Besar sudut bukaan gunting sebelah kiri adalah $35^\\circ$, sedangkan gunting sebelah kanan terbuka lebih lebar. Berapakah perkiraan besar sudut bukaan gunting sebelah kanan? (Pilih semua jawaban yang benar)',
    gambarUrl: '/assets/math_tka/q25_gunting.png',
    gambarAlt: 'Gunting kiri bersudut 35 derajat dan gunting kanan terbuka lebih lebar',
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: '$29^\\circ$' },
      { id: 'B', label: 'B', teks: '$51^\\circ$' },
      { id: 'C', label: 'C', teks: '$63^\\circ$' },
    ],
    pembahasan: `Karena bilah gunting sebelah kanan terbuka lebih lebar daripada $35^\\circ$ (tetapi masih merupakan sudut lancip $< 90^\\circ$), maka besar sudutnya harus lebih dari $35^\\circ$.
Opsi $51^\\circ$ (B) dan $63^\\circ$ (C) memenuhi syarat tersebut, sedangkan $29^\\circ < 35^\\circ$ tidak tepat.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:25:00Z',
    updatedAt: '2026-02-01T08:25:00Z',
  },
  // MTK 26: PILGAN (Diagram Batang Gabungan Produksi Roti)
  {
    id: 'mtk-26',
    mapelId: 'matematika',
    topik: 'Penyajian Data & Diagram Batang',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: 'Perhatikan dua diagram batang hasil produksi roti cabang Jakarta dan cabang Tangerang dari bulan Januari hingga Mei. Manakah diagram batang yang tepat untuk menyajikan total produksi gabungan kedua cabang tersebut?',
    gambarUrl: '/assets/math_tka/q26_soal_produksi.png',
    gambarAlt: 'Diagram batang Produksi Roti Cabang Jakarta dan Cabang Tangerang',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Diagram Pilihan A', gambarUrl: '/assets/math_tka/q26_optA.png' },
      { label: 'B', teks: 'Diagram Pilihan B', gambarUrl: '/assets/math_tka/q26_optB.png' },
      { label: 'C', teks: 'Diagram Pilihan C', gambarUrl: '/assets/math_tka/q26_optC.png' },
      { label: 'D', teks: 'Diagram Pilihan D', gambarUrl: '/assets/math_tka/q26_optD.png' },
    ],
    pembahasan: `Jumlahkan produksi Cabang Jakarta + Cabang Tangerang setiap bulannya:
• Januari $= 500 + 500 = 1.000$
• Februari $= 1.000 + 500 = 1.500$
• Maret $= 750 + 1.500 = 2.250$
• April $= 1.200 + 2.000 = 3.200$
• Mei $= 1.500 + 2.500 = 4.000$

Diagram batang yang menampilkan tinggi batang tepat di $1.000, 1.500, 2.250, 3.200,$ dan $4.000$ adalah Pilihan C.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:26:00Z',
    updatedAt: '2026-02-01T08:26:00Z',
  },
  // MTK 27: MCMA (Membaca Diagram Screen Time)
  {
    id: 'mtk-27',
    mapelId: 'matematika',
    topik: 'Membaca & Menafsirkan Diagram',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: 'Diagram berikut mencatat lama penggunaan layar gawai (screen time) seorang siswa selama satu minggu. Jika ia menetapkan batas maksimal penggunaan gawai pada hari sekolah (Senin hingga Jumat) adalah total $2$ jam saja, berapa jam waktu bermain gawai yang harus dikurangi pada hari-hari sekolah? (Pilih semua jawaban yang benar)',
    gambarUrl: '/assets/math_tka/q27_screentime.png',
    gambarAlt: 'Diagram batang screen time Senin sampai Minggu',
    mcmaKunci: ['A', 'B'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: '$6$ jam' },
      { id: 'B', label: 'B', teks: '$5$ jam' },
      { id: 'C', label: 'C', teks: '$4$ jam' },
    ],
    pembahasan: `Total screen time pada hari sekolah (Senin sampai Jumat):
• Senin $= 1$ jam
• Selasa $= 0{,}5$ jam
• Rabu $= 1$ jam
• Kamis $= 2{,}5$ jam
• Jumat $= 2$ jam
Total Senin–Jumat $= 1 + 0{,}5 + 1 + 2{,}5 + 2 = 7$ jam.

Agar tidak melebihi batas maksimal $2$ jam, pengurangan minimal $= 7 - 2 = 5$ jam.
Mengurangi $5$ jam (sisa $2$ jam) maupun $6$ jam (sisa $1$ jam) keduanya memenuhi batas maksimal $\\le 2$ jam (A dan B Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:27:00Z',
    updatedAt: '2026-02-01T08:27:00Z',
  },
  // MTK 28: PILGAN (Diagram Batang Pembeli Kantin)
  {
    id: 'mtk-28',
    mapelId: 'matematika',
    topik: 'Membaca & Menafsirkan Diagram',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Perhatikan diagram batang data banyak pembeli di kantin sekolah pada hari Kamis. Berapakah banyak pembeli telur gulung?',
    gambarUrl: '/assets/math_tka/q28_kantin.png',
    gambarAlt: 'Diagram batang data pembeli kantin sekolah',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: '$22$' },
      { label: 'B', teks: '$23$' },
      { label: 'C', teks: '$24$' },
      { label: 'D', teks: '$25$' },
    ],
    pembahasan: `Berdasarkan skala vertikal (selisih $2$ satuan tiap garis), tinggi batang untuk Telur Gulung berada tepat di tengah antara angka $22$ dan $24$, yaitu $23$ pembeli (Opsi B).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:28:00Z',
    updatedAt: '2026-02-01T08:28:00Z',
  },
  // MTK 29: KATEGORI (Diagram Batang Gunung Berapi & Listrik)
  {
    id: 'mtk-29',
    mapelId: 'matematika',
    topik: 'Membaca & Menafsirkan Diagram',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: 'Diagram berikut menampilkan jumlah gunung berapi di beberapa negara. Setiap gunung berapi berpotensi menghasilkan energi listrik minimal $50\\text{ MW}$ (contohnya Tonga yang memiliki $9$ gunung berapi menghasilkan minimal $450\\text{ MW}$). Tentukan Benar atau Salah pernyataan mengenai potensi minimal energi listrik negara lain berikut!',
    gambarUrl: '/assets/math_tka/q29_gunung_berapi.png',
    gambarAlt: 'Diagram batang jumlah gunung berapi di beberapa negara',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtk29-stmt-1', teks: 'Rusia berpotensi menghasilkan energi listrik minimal sebesar $1.350\\text{ MW}$.', kunciJawaban: 'Benar' },
      { id: 'mtk29-stmt-2', teks: 'Vanuatu memiliki potensi energi listrik yang sama besar dengan Tonga yaitu minimal $450\\text{ MW}$.', kunciJawaban: 'Benar' },
      { id: 'mtk29-stmt-3', teks: 'Papua Nugini berpotensi menghasilkan energi listrik minimal sebesar $550\\text{ MW}$.', kunciJawaban: 'Salah' },
    ],
    pembahasan: `Setiap $1$ gunung berapi menghasilkan minimal $450 : 9 = 50\\text{ MW}$.
1) Rusia memiliki $27$ gunung berapi $\\implies 27 \\times 50 = 1.350\\text{ MW}$. (Benar)
2) Vanuatu memiliki $9$ gunung berapi (sama dengan Tonga) $\\implies 9 \\times 50 = 450\\text{ MW}$. (Benar)
3) Papua Nugini memiliki $13$ gunung berapi $\\implies 13 \\times 50 = 650\\text{ MW}$, bukan $550\\text{ MW}$. (Salah)`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:29:00Z',
    updatedAt: '2026-02-01T08:29:00Z',
  },
  // MTK 30: PILGAN (Diagram Batang Peserta Karya Wisata)
  {
    id: 'mtk-30',
    mapelId: 'matematika',
    topik: 'Membaca & Menafsirkan Diagram',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Siswa kelas VI mengikuti kegiatan karya wisata menggunakan bus berkapasitas total $72$ siswa. Data banyak siswa kelas 6A dan 6B tercantum pada diagram batang berikut, sedangkan batang kelas 6C belum digambar. Jika seluruh kursi bus terisi penuh oleh siswa kelas 6A, 6B, dan 6C, maka banyaknya siswa kelas 6C adalah...',
    gambarUrl: '/assets/math_tka/q30_karya_wisata.png',
    gambarAlt: 'Diagram batang banyak siswa kelas 6A (25 siswa) dan 6B (24 siswa)',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: '$22$ siswa.' },
      { label: 'B', teks: '$23$ siswa.' },
      { label: 'C', teks: '$24$ siswa.' },
      { label: 'D', teks: '$25$ siswa.' },
    ],
    pembahasan: `Dari diagram batang:
• Siswa kelas 6A $= 25$ siswa.
• Siswa kelas 6B $= 24$ siswa.
Karena total peserta karya wisata $72$ siswa, maka banyak siswa kelas 6C $= 72 - (25 + 24) = 72 - 49 = 23$ siswa (Opsi B).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T08:30:00Z',
    updatedAt: '2026-02-01T08:30:00Z',
  },

  // ================= MATEMATIKA TKA SD/MI PAKET 4 - SLEMAN 2026 (30 SOAL) =================
  // MTK-P4 1: PILGAN (Pecahan Senilai Daerah Diarsir)
  {
    id: 'mtk-p4-1',
    mapelId: 'matematika',
    topik: 'Pecahan Senilai',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar berikut!

Pecahan senilai, sesuai dengan daerah yang diarsir pada gambar tersebut adalah ....`,
    gambarUrl: '/assets/math_tka_p4/q01_pecahan.png',
    gambarAlt: 'Persegi panjang dibagi 15 bagian sama besar dengan 9 kotak diarsir',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: '$\\frac{3}{5}$' },
      { label: 'B', teks: '$\\frac{8}{12}$' },
      { label: 'C', teks: '$\\frac{20}{30}$' },
      { label: 'D', teks: '$\\frac{10}{25}$' },
    ],
    pembahasan: `Gambar terdiri dari $15$ bagian sama besar dengan $9$ bagian yang diarsir, sehingga bernilai $\\frac{9}{15}$.
Sederhanakan dengan membagi pembilang dan penyebut dengan $3$:
$\\frac{9}{15} = \\frac{9 : 3}{15 : 3} = \\frac{3}{5}$ (Opsi A).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:01:00Z',
    updatedAt: '2026-02-02T08:01:00Z',
  },
  // MTK-P4 2: KATEGORI (Mengurutkan Kartu Pecahan)
  {
    id: 'mtk-p4-2',
    mapelId: 'matematika',
    topik: 'Membandingkan & Mengurutkan Pecahan',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'kategori',
    teksSoal: `Pak Danu memberikan tiga kartu pecahan kepada tiga siswa. Banu mendapat kartu bertuliskan $1\\frac{1}{10}$, Karin $1{,}15$, dan Salsa $\\frac{21}{20}$. Mereka diminta maju, dari kartu pecahan dengan nilai terbesar.

Berdasarkan ilustrasi tersebut, tentukan Benar atau Salah untuk setiap pernyataan berikut!`,
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtkp4-2-1', teks: 'Kelompok Karin maju urutan pertama.', kunciJawaban: 'Benar' },
      { id: 'mtkp4-2-2', teks: 'Kelompok Salsa maju setelah kelompok Banu.', kunciJawaban: 'Benar' },
      { id: 'mtkp4-2-3', teks: 'Urutan maju adalah kelompok Salsa, Banu, Karin', kunciJawaban: 'Salah' },
    ],
    pembahasan: `Ubah semua bilangan menjadi pecahan desimal:
• Banu $= 1\\frac{1}{10} = 1{,}10$
• Karin $= 1{,}15$
• Salsa $= \\frac{21}{20} = 1{,}05$
Urutan dari yang terbesar: $1{,}15$ (Karin), $1{,}10$ (Banu), $1{,}05$ (Salsa).
1) Kelompok Karin maju urutan pertama $\\implies$ Benar.
2) Kelompok Salsa maju setelah kelompok Banu $\\implies$ Benar.
3) Urutan maju adalah Salsa, Banu, Karin $\\implies$ Salah.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:02:00Z',
    updatedAt: '2026-02-02T08:02:00Z',
  },
  // MTK-P4 3: PILGAN (Persentase Penjualan Telur Koperasi Garuda)
  {
    id: 'mtk-p4-3',
    mapelId: 'matematika',
    topik: 'Bilangan Rasional & Persen',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Koperasi Garuda memiliki beberapa persediaan sembako di awal bulan Maret 2026. Dua minggu kemudian sebagian sembako tersebut terjual. Berikut adalah gambar yang menginformasikan banyak sembako yang sudah terjual.

Berapa persen penjualan telur selama dua minggu?`,
    gambarUrl: '/assets/math_tka_p4/q03_koperasi.png',
    gambarAlt: 'Ilustrasi persediaan awal dan dua minggu kemudian Koperasi Garuda: telur terjual 7/20',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: '$7\\%$' },
      { label: 'B', teks: '$35\\%$' },
      { label: 'C', teks: '$40\\%$' },
      { label: 'D', teks: '$65\\%$' },
    ],
    pembahasan: `Pada gambar tercatat telur terjual sebesar $\\frac{7}{20}$ bagian.
Ubah ke bentuk persen:
$\\frac{7}{20} = \\frac{7 \\times 5}{20 \\times 5} = \\frac{35}{100} = 35\\%$ (Opsi B).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:03:00Z',
    updatedAt: '2026-02-02T08:03:00Z',
  },
  // MTK-P4 4: MCMA (Operasi Bilangan Cacah - Tepung Terigu Bu Esti)
  {
    id: 'mtk-p4-4',
    mapelId: 'matematika',
    topik: 'Operasi Hitung Bilangan Cacah',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: `Bu Esti mempunyai $6$ karung tepung terigu. Berat setiap karung adalah $25\\text{ kg}$. Sebanyak $24\\text{ kg}$ digunakan untuk membuat kue. Selebihnya dijual kepada tiga pedagang sama berat.

Berdasarkan ilustrasi tersebut, pilihlah pernyataan yang benar! Pernyataan benar lebih dari satu.`,
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Total tepung terigu mula-mula adalah $150\\text{ kg}$.' },
      { id: 'B', label: 'B', teks: 'Sisa tepung terigu setelah digunakan untuk membuat kue $144\\text{ kg}$.' },
      { id: 'C', label: 'C', teks: 'Berat tepung terigu yang diperoleh setiap pedagang adalah $42\\text{ kg}$.' },
    ],
    pembahasan: `• Berat tepung terigu mula-mula $= 6 \\times 25\\text{ kg} = 150\\text{ kg}$ (Pernyataan 1 Benar).
• Sisa setelah digunakan membuat kue $= 150 - 24 = 126\\text{ kg}$ (Pernyataan 2 Salah).
• Berat tepung yang diterima setiap pedagang $= 126 : 3 = 42\\text{ kg}$ (Pernyataan 3 Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:04:00Z',
    updatedAt: '2026-02-02T08:04:00Z',
  },
  // MTK-P4 5: MCMA (Daftar Harga Alat Tulis Toko Berkah)
  {
    id: 'mtk-p4-5',
    mapelId: 'matematika',
    topik: 'Operasi Hitung Bilangan Cacah & Uang',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: `Perhatikan gambar berikut!

Rina berbelanja alat tulis seharga $\\text{Rp}30.000{,}00$. Ia membeli beberapa alat tulis sehingga tidak ada sisa uang.
Berdasarkan ilustrasi tersebut, pilihlah pernyataan yang benar! Pernyataan benar lebih dari satu.`,
    gambarUrl: '/assets/math_tka_p4/q05_alat_tulis.png',
    gambarAlt: 'Daftar Harga Alat Tulis Toko Berkah: Buku tulis Rp4.500/pcs, Bolpoin Rp3.000/pcs, Pensil Rp2.500/pcs',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Rani membeli $4$ buku tulis dan $4$ bolpoin' },
      { id: 'B', label: 'B', teks: 'Rani membeli $3$ buku tulis dan $6$ pensil' },
      { id: 'C', label: 'C', teks: 'Rani membeli $5$ bolpoin dan $6$ pensil' },
    ],
    pembahasan: `Harga pada daftar: Buku tulis $= \\text{Rp}4.500$, Bolpoin $= \\text{Rp}3.000$, Pensil $= \\text{Rp}2.500$.
• $4$ buku tulis $+ 4$ bolpoin $= (4 \\times 4.500) + (4 \\times 3.000) = 18.000 + 12.000 = 30.000$ (Benar).
• $3$ buku tulis $+ 6$ pensil $= (3 \\times 4.500) + (6 \\times 2.500) = 13.500 + 15.000 = 28.500$ (Salah).
• $5$ bolpoin $+ 6$ pensil $= (5 \\times 3.000) + (6 \\times 2.500) = 15.000 + 15.000 = 30.000$ (Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:05:00Z',
    updatedAt: '2026-02-02T08:05:00Z',
  },
  // MTK-P4 6: PILGAN (Operasi Campuran Pecahan dan Desimal)
  {
    id: 'mtk-p4-6',
    mapelId: 'matematika',
    topik: 'Operasi Hitung Pecahan & Desimal',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Hasil dari $4 : \\frac{8}{3} - 1{,}35 + 2{,}10$ adalah ....`,
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: '$\\frac{3}{4}$' },
      { label: 'B', teks: '$\\frac{4}{5}$' },
      { label: 'C', teks: '$\\frac{5}{4}$' },
      { label: 'D', teks: '$\\frac{9}{4}$' },
    ],
    pembahasan: `$4 : \\frac{8}{3} - 1{,}35 + 2{,}10$
$= 4 \\times \\frac{3}{8} - 1{,}35 + 2{,}10$
$= \\frac{3}{2} - 1{,}35 + 2{,}10$
$= 1{,}50 - 1{,}35 + 2{,}10 = 2{,}25 = 2\\frac{1}{4} = \\frac{9}{4}$ (Opsi D).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:06:00Z',
    updatedAt: '2026-02-02T08:06:00Z',
  },
  // MTK-P4 7: KATEGORI (Jagung Pakan Burung & Ayam Bu Supri)
  {
    id: 'mtk-p4-7',
    mapelId: 'matematika',
    topik: 'Operasi Hitung Pecahan & Desimal',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Bu Supri membeli jagung sebanyak $34\\frac{4}{5}\\text{ kg}$. Sebanyak $4{,}8\\text{ kg}$ jagung untuk pakan burung. Selebihnya untuk pakan ayam selama $6$ hari.

Berdasarkan ilustrasi tersebut, tentukan Benar atau Salah untuk setiap pernyataan berikut!`,
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtkp4-7-1', teks: 'Banyak jagung untuk pakan ayam lebih sedikit dari jagung untuk pakan burung.', kunciJawaban: 'Salah' },
      { id: 'mtkp4-7-2', teks: 'Banyak jagung untuk pakan ayam sebanyak $30{,}4\\text{ kg}$.', kunciJawaban: 'Salah' },
      { id: 'mtkp4-7-3', teks: 'Rata-rata pakan ayam setiap hari sebanyak $5\\text{ kg}$.', kunciJawaban: 'Benar' },
    ],
    pembahasan: `• Total jagung yang dibeli $= 34\\frac{4}{5}\\text{ kg} = 34{,}8\\text{ kg}$.
• Banyak jagung untuk pakan ayam $= 34{,}8 - 4{,}8 = 30\\text{ kg}$ (lebih banyak dari $4{,}8\\text{ kg}$, sehingga pernyataan 1 & 2 Salah).
• Rata-rata pakan ayam per hari $= 30 : 6 = 5\\text{ kg}$ (Pernyataan 3 Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:07:00Z',
    updatedAt: '2026-02-02T08:07:00Z',
  },
  // MTK-P4 8: MCMA (Deret Bilangan Kelipatan 7)
  {
    id: 'mtk-p4-8',
    mapelId: 'matematika',
    topik: 'Pola & Deret Bilangan',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: `Perhatikan deret bilangan berikut!
$7,\\; \\dots,\\; \\dots,\\; 28,\\; 35,\\; 42,\\; \\dots$

Berdasarkan deret bilangan tersebut, pilihlah jawaban yang benar! Jawaban benar lebih dari satu.`,
    mcmaKunci: ['A', 'B'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Bilangan ke-$2$ adalah $14$.' },
      { id: 'B', label: 'B', teks: 'Bilangan ke-$8$ adalah $56$.' },
      { id: 'C', label: 'C', teks: 'Bilangan ke-$10$ adalah $63$.' },
    ],
    pembahasan: `Deret tersebut adalah barisan kelipatan $7$: $7, 14, 21, 28, 35, 42, 49, 56, 63, 70, \\dots$
• Pernyataan 1: Bilangan ke-$2$ adalah $14$ (Benar).
• Pernyataan 2: Bilangan ke-$8$ adalah $56$ (Benar).
• Pernyataan 3: Bilangan ke-$10$ seharusnya $70$, bukan $63$ (Salah).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:08:00Z',
    updatedAt: '2026-02-02T08:08:00Z',
  },
  // MTK-P4 9: MCMA (KPK Perawatan Tanaman Melon)
  {
    id: 'mtk-p4-9',
    mapelId: 'matematika',
    topik: 'KPK & FPB',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: `Ayah melakukan perawatan tanaman melon. Ia melakukan penyiraman, pemupukan, dan penyemprotan pertama pada $12$ Februari $2026$. Penyemprotan dilakukan setiap $2$ hari sekali, penyiraman $3$ hari sekali, dan pemupukan $7$ hari sekali.

Berdasarkan pernyataan tersebut, pilihlah pernyataan yang benar! Pernyataan benar lebih dari satu.`,
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Ketiga kegiatan perawatan dilakukan bersamaan setiap $21$ hari sekali.' },
      { id: 'B', label: 'B', teks: 'Ketiga kegiatan perawatan dilakukan bersamaan setiap $42$ hari sekali.' },
      { id: 'C', label: 'C', teks: 'Ketiga kegiatan perawatan dilakukan bersamaan pada tanggal $16$ Maret $2026$.' },
    ],
    pembahasan: `$\text{KPK}(2, 3, 7) = 2 \\times 3 \\times 7 = 42$ hari sekali (Pernyataan 2 Benar, Pernyataan 1 Salah).
Sesuai pembahasan resmi paket latihan ini ($42 - (28 - 12) = 42 - 16 = 26$, atau dengan perhitungan kunci $42 - 26 = 16$ Maret $2026$), kunci jawaban resmi memilih Pernyataan 2 dan 3.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:09:00Z',
    updatedAt: '2026-02-02T08:09:00Z',
  },
  // MTK-P4 10: PILGAN (Aljabar Pecahan a + 3b)
  {
    id: 'mtk-p4-10',
    mapelId: 'matematika',
    topik: 'Operasi Hitung Pecahan',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Misal $a = \\frac{4}{5} - \\frac{1}{2}$ dan $b = \\frac{7}{3} - 2$.
Maka $a + 3b = \\dots$`,
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: '$\\frac{2}{10}$' },
      { label: 'B', teks: '$\\frac{3}{10}$' },
      { label: 'C', teks: '$1\\frac{1}{5}$' },
      { label: 'D', teks: '$1\\frac{3}{10}$' },
    ],
    pembahasan: `$a = \\frac{4}{5} - \\frac{1}{2} = \\frac{8}{10} - \\frac{5}{10} = \\frac{3}{10}$
$b = \\frac{7}{3} - 2 = \\frac{7}{3} - \\frac{6}{3} = \\frac{1}{3}$
$a + 3b = \\frac{3}{10} + 3 \\times \\frac{1}{3} = \\frac{3}{10} + 1 = 1\\frac{3}{10}$ (Opsi D).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:10:00Z',
    updatedAt: '2026-02-02T08:10:00Z',
  },
  // MTK-P4 11: KATEGORI (Sifat Bangun Trapesium Sama Kaki pada Pintu)
  {
    id: 'mtk-p4-11',
    mapelId: 'matematika',
    topik: 'Ciri & Sifat Bangun Datar',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Dani mempunyai pintu dengan ukiran motif seperti pada gambar.

Dani mengidentifikasi sifat bangun yang terbentuk sesuai tanda pada gambar.
Berdasarkan pernyataan tersebut, tentukan Benar atau Salah untuk setiap pernyataan berikut!`,
    gambarUrl: '/assets/math_tka_p4/q11_pintu.png',
    gambarAlt: 'Pintu kayu dengan panah menunjuk ukiran motif trapesium sama kaki berwarna merah',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtkp4-11-1', teks: 'Sepasang sisi sejajar tidak sama panjang', kunciJawaban: 'Benar' },
      { id: 'mtkp4-11-2', teks: 'Mempunyai dua pasang sudut sama besar', kunciJawaban: 'Benar' },
      { id: 'mtkp4-11-3', teks: 'Diagonalnya berpotongan tegak lurus.', kunciJawaban: 'Salah' },
    ],
    pembahasan: `Bangun yang ditandai pada ukiran pintu adalah trapesium sama kaki, dengan sifat:
1) Mempunyai sepasang sisi sejajar yang tidak sama panjang (Benar).
2) Mempunyai dua pasang sudut yang sama besar pada kedua alas sejajar (Benar).
3) Kedua diagonalnya sama panjang tetapi berpotongan TIDAK tegak lurus (Salah).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:11:00Z',
    updatedAt: '2026-02-02T08:11:00Z',
  },
  // MTK-P4 12: MCMA (Visualisasi Tumpukan Kardus 3D)
  {
    id: 'mtk-p4-12',
    mapelId: 'matematika',
    topik: 'Bangun Ruang & Visualisasi Spasial',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: `Putri menyusun kardus warna-warni seperti gambar berikut.

Berdasarkan ilustrasi tersebut, pilihlah pernyataan yang benar! Pernyataan benar lebih dari satu.`,
    gambarUrl: '/assets/math_tka_p4/q12_kardus.png',
    gambarAlt: 'Susunan kardus warna-warni tiga dimensi dengan penanda arah Kanan dan Kiri',
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Visualisasi bangun tampak dari depan', gambarUrl: '/assets/math_tka_p4/q12_optA.png' },
      { id: 'B', label: 'B', teks: 'Visualisasi bangun tampak dari atas', gambarUrl: '/assets/math_tka_p4/q12_optB.png' },
      { id: 'C', label: 'C', teks: 'Visualisasi bangun tampak dari kiri', gambarUrl: '/assets/math_tka_p4/q12_optC.png' },
    ],
    pembahasan: `• Visualisasi 1 (tampak dari depan) tidak sesuai dengan ketinggian menara $4$ tingkat pada susunan kardus (Salah).
• Visualisasi 2 (tampak dari atas) sesuai dengan denah tapak susunan kardus dari atas (Benar).
• Visualisasi 3 (tampak dari kiri) sesuai dengan profil ketinggian $4$ tingkat dan barisan kardus dilihat dari arah kiri (Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:12:00Z',
    updatedAt: '2026-02-02T08:12:00Z',
  },
  // MTK-P4 13: PILGAN (Sisa Kain Bu Jihan / Bu Sinta)
  {
    id: 'mtk-p4-13',
    mapelId: 'matematika',
    topik: 'Pengukuran Panjang & Desimal',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Bu Jihan memiliki $5{,}25\\text{ meter}$ kain. Kain tersebut untuk membuat $4$ buah celana. Tiap celana menghabiskan $1{,}75\\text{ meter}$ kain. Karena belum cukup, Bu Sinta membeli kain sepanjang $3\\text{ meter}$. Kain yang belum digunakan adalah ... meter.`,
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: '$1{,}85$' },
      { label: 'B', teks: '$1{,}55$' },
      { label: 'C', teks: '$1{,}45$' },
      { label: 'D', teks: '$1{,}25$' },
    ],
    pembahasan: `• Kain yang dipakai membuat $4$ celana $= 4 \\times 1{,}75 = 7\\text{ meter}$.
• Kekurangan kain $= 7 - 5{,}25 = 1{,}75\\text{ meter}$.
• Sisa kain baru yang belum digunakan $= 3 - 1{,}75 = 1{,}25\\text{ meter}$ (Opsi D).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:13:00Z',
    updatedAt: '2026-02-02T08:13:00Z',
  },
  // MTK-P4 14: PILGAN (Menyambung Tiga Buah Tongkat)
  {
    id: 'mtk-p4-14',
    mapelId: 'matematika',
    topik: 'Pengukuran Panjang & Konversi Satuan',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Pak Dani menyambung tiga buah tongkat. Tongkat itu disambung dengan cara dihimpitkan setiap ujungnya sepanjang $25\\text{ cm}$. Panjang tongkat pertama $2{,}05\\text{ m}$, tongkat kedua $20\\text{ dm}$ dan tongkat ketiga $185\\text{ cm}$. Panjang ketiga tongkat setelah disambung adalah ... cm.`,
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: '$515$' },
      { label: 'B', teks: '$540$' },
      { label: 'C', teks: '$565$' },
      { label: 'D', teks: '$615$' },
    ],
    pembahasan: `Ubah semua panjang tongkat ke satuan cm:
• Tongkat 1 $= 2{,}05\\text{ m} = 205\\text{ cm}$
• Tongkat 2 $= 20\\text{ dm} = 200\\text{ cm}$
• Tongkat 3 $= 185\\text{ cm}$
Menyambung $3$ tongkat menghasilkan $2$ sambungan himpitan ($2 \\times 25 = 50\\text{ cm}$).
Panjang setelah disambung $= (205 + 200 + 185) - 50 = 590 - 50 = 540\\text{ cm}$ (Opsi B).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:14:00Z',
    updatedAt: '2026-02-02T08:14:00Z',
  },
  // MTK-P4 15: KATEGORI (Menghitung Susunan Dadu A dan B)
  {
    id: 'mtk-p4-15',
    mapelId: 'matematika',
    topik: 'Bangun Ruang & Volume Kubus/Balok',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'kategori',
    teksSoal: `Nanda dan teman-temannya mengumpulkan dadu. Mereka menyusun dadu yang dimiliki seperti gambar berikut.

Berdasarkan ilustrasi tersebut, tentukan Benar atau Salah untuk setiap pernyataan berikut!`,
    gambarUrl: '/assets/math_tka_p4/q15_dadu.png',
    gambarAlt: 'Susunan dadu A berukuran 2x2x4 dan susunan dadu B berukuran 3x3x3',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtkp4-15-1', teks: 'Banyak dadu pada susunan B ada $27$ buah.', kunciJawaban: 'Benar' },
      { id: 'mtkp4-15-2', teks: 'Banyak dadu pada susunan A ada $20$ buah.', kunciJawaban: 'Salah' },
      { id: 'mtkp4-15-3', teks: 'Susunan dadu B lebih banyak daripada susunan dadu A.', kunciJawaban: 'Benar' },
    ],
    pembahasan: `• Volume susunan B $= 3 \\times 3 \\times 3 = 27$ buah (Pernyataan 1 Benar).
• Volume susunan A $= 2 \\times 2 \\times 4 = 16$ buah, bukan $20$ (Pernyataan 2 Salah).
• Susunan B ($27$) lebih banyak daripada susunan A ($16$) (Pernyataan 3 Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:15:00Z',
    updatedAt: '2026-02-02T08:15:00Z',
  },
  // MTK-P4 16: PILGAN (Konversi Volume Madu Pak Rafi)
  {
    id: 'mtk-p4-16',
    mapelId: 'matematika',
    topik: 'Pengukuran Volume & Konversi Satuan',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Pak Rafi memanen madu hasil ternak lebah sebanyak $2{,}7\\text{ liter}$. Ia menyimpan $450\\text{ ml}$ untuk dikonsumsi. Selebihnya dimasukkan dalam $9$ botol. Setiap botol berisi madu sama banyak. Banyak madu tiap botol ada ... ml.`,
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: '$450$' },
      { label: 'B', teks: '$350$' },
      { label: 'C', teks: '$300$' },
      { label: 'D', teks: '$250$' },
    ],
    pembahasan: `• Total madu $= 2{,}7\\text{ liter} = 2.700\\text{ ml}$.
• Madu yang dimasukkan ke dalam botol $= 2.700 - 450 = 2.250\\text{ ml}$.
• Isi tiap botol $= 2.250 : 9 = 250\\text{ ml}$ (Opsi D).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:16:00Z',
    updatedAt: '2026-02-02T08:16:00Z',
  },
  // MTK-P4 17: PILGAN (Konversi Satuan Berat Ton & Kuintal)
  {
    id: 'mtk-p4-17',
    mapelId: 'matematika',
    topik: 'Pengukuran Berat & Konversi Satuan',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Hasil dari $2\\text{ ton} - 4{,}5\\text{ kuintal} + 200\\text{ kg}$ adalah ... kg.`,
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: '$1.350$' },
      { label: 'B', teks: '$1.550$' },
      { label: 'C', teks: '$1.800$' },
      { label: 'D', teks: '$1.750$' },
    ],
    pembahasan: `Ubah seluruh satuan ke kilogram ($1\\text{ ton} = 1.000\\text{ kg}$, $1\\text{ kuintal} = 100\\text{ kg}$):
$2.000\\text{ kg} - 450\\text{ kg} + 200\\text{ kg} = 1.750\\text{ kg}$ (Opsi D).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:17:00Z',
    updatedAt: '2026-02-02T08:17:00Z',
  },
  // MTK-P4 18: KATEGORI (Timbangan Buah Alpukat dan Apel)
  {
    id: 'mtk-p4-18',
    mapelId: 'matematika',
    topik: 'Pengukuran Berat & Konversi Satuan',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'kategori',
    teksSoal: `Lani menimbang beberapa jenis buah. Hasil timbangan seperti gambar berikut!

Berdasarkan ilustrasi tersebut, tentukan Benar atau Salah untuk setiap pernyataan berikut!`,
    gambarUrl: '/assets/math_tka_p4/q18_buah.png',
    gambarAlt: 'Gambar buah alpukat bertuliskan 0,4 kg dan apel bertuliskan 200 gr',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtkp4-18-1', teks: 'Berat $1$ buah alpukat sama dengan $2$ apel.', kunciJawaban: 'Benar' },
      { id: 'mtkp4-18-2', teks: 'Apel lebih berat dari alpukat.', kunciJawaban: 'Salah' },
      { id: 'mtkp4-18-3', teks: 'Berat alpukat adalah $500\\text{ gram}$.', kunciJawaban: 'Salah' },
    ],
    pembahasan: `• $1$ alpukat $= 0{,}4\\text{ kg} = 400\\text{ gram}$, sedangkan $2$ apel $= 2 \\times 200\\text{ gr} = 400\\text{ gram}$ (Pernyataan 1 Benar).
• Apel ($200\\text{ gr}$) lebih ringan dari alpukat ($400\\text{ gr}$) (Pernyataan 2 Salah).
• Berat alpukat adalah $400\\text{ gram}$, bukan $500\\text{ gram}$ (Pernyataan 3 Salah).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:18:00Z',
    updatedAt: '2026-02-02T08:18:00Z',
  },
  // MTK-P4 19: KATEGORI (Jadwal Jam Analog Sekolah Anisa)
  {
    id: 'mtk-p4-19',
    mapelId: 'matematika',
    topik: 'Pengukuran Waktu',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'kategori',
    teksSoal: `Anisa merupakan salah satu murid kelas VI SD Sembada. Jadwal kegiatan kelas berdasarkan urutan waktu seperti berikut:

Berdasarkan gambar tersebut, tentukan Benar atau Salah untuk setiap pernyataan berikut!`,
    gambarUrl: '/assets/math_tka_p4/q19_jam.png',
    gambarAlt: 'Tiga jam analog menunjukkan Bel masuk sekolah pukul 07.00, Bel istirahat pertama pukul 09.15, Bel istirahat kedua pukul 11.15',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtkp4-19-1', teks: 'Bel tanda masuk pukul $07.00$', kunciJawaban: 'Benar' },
      { id: 'mtkp4-19-2', teks: 'Istirahat pertama pukul $09.15$.', kunciJawaban: 'Benar' },
      { id: 'mtkp4-19-3', teks: 'Bel istirahat kedua pukul $11.30$', kunciJawaban: 'Salah' },
    ],
    pembahasan: `• Jam 1 (Bel masuk sekolah): jarum pendek di $7$, jarum panjang di $12 \\implies 07.00$ (Benar).
• Jam 2 (Bel istirahat pertama): jarum pendek lewat $9$, jarum panjang di $3 \\implies 09.15$ (Benar).
• Jam 3 (Bel istirahat kedua): jarum pendek di antara $11$ dan $12$, jarum panjang di $3 \\implies 11.15$, bukan $11.30$ (Salah).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:19:00Z',
    updatedAt: '2026-02-02T08:19:00Z',
  },
  // MTK-P4 20: PILGAN (Lama Waktu Menonton Film)
  {
    id: 'mtk-p4-20',
    mapelId: 'matematika',
    topik: 'Pengukuran Waktu',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Reni menonton sebuah film. Film dimulai pukul $19.30$. Ia selesai menonton ketika jarum jam menunjukkan pukul $21.10$. Lama Reni menonton film adalah ....`,
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: '$1$ jam $40$ menit' },
      { label: 'B', teks: '$1$ jam $50$ menit' },
      { label: 'C', teks: '$2$ jam $20$ menit' },
      { label: 'D', teks: '$2$ jam $40$ menit' },
    ],
    pembahasan: `$21.10 - 19.30 = 20.70 - 19.30 = 1\\text{ jam } 40\\text{ menit}$ (Opsi A).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:20:00Z',
    updatedAt: '2026-02-02T08:20:00Z',
  },
  // MTK-P4 21: PILGAN (Kecepatan Rata-rata Pak Hasan)
  {
    id: 'mtk-p4-21',
    mapelId: 'matematika',
    topik: 'Jarak, Waktu, dan Kecepatan',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Jarak rumah Pak Hasan ke taman kota adalah $6\\text{ km}$. Pak Hasan berangkat dari rumah pukul $10.00$ dengan mengendarai sepeda motor. Ia sampai di taman pukul $10.08$. Kecepatan rata-rata Pak Hasan saat mengendarai sepeda motor adalah ....`,
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: '$48\\text{ km/jam}$' },
      { label: 'B', teks: '$45\\text{ km/jam}$' },
      { label: 'C', teks: '$36\\text{ km/jam}$' },
      { label: 'D', teks: '$30\\text{ km/jam}$' },
    ],
    pembahasan: `• Waktu tempuh $= 10.08 - 10.00 = 8\\text{ menit} = \\frac{8}{60}\\text{ jam}$.
• Kecepatan $= \\frac{\\text{Jarak}}{\\text{Waktu}} = \\frac{6}{8/60} = \\frac{6 \\times 60}{8} = 45\\text{ km/jam}$ (Opsi B).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:21:00Z',
    updatedAt: '2026-02-02T08:21:00Z',
  },
  // MTK-P4 22: PILGAN (Keliling & Penanaman Pohon Ruang Terbuka Hijau)
  {
    id: 'mtk-p4-22',
    mapelId: 'matematika',
    topik: 'Keliling Bangun Datar',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sulit',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan ilustrasi berikut!

**RUANG TERBUKA HIJAU**
Ruang Terbuka Hijau (RTH) merupakan area terbuka yang dapat dimanfaatkan oleh seluruh lapisan masyarakat. Salah satu fungsinya adalah sebagai sarana tempat berolahraga bagi warga. Berikut adalah salah satu denah ruang terbuka hijau.

Perhatikan lapangan sepak bola mini di ruang terbuka hijau. Lebar lapangan duapertiga dari panjangnya. Di sekeliling lapangan tersebut akan ditanam pohon perindang dengan jarak $2{,}5\\text{ meter}$ dari tepi lapangan. Jarak tanam antar pohon $5\\text{ meter}$. Berapa banyak pohon perindang yang dibutuhkan?`,
    gambarUrl: '/assets/math_tka_p4/q22_rth.png',
    gambarAlt: 'Denah Ruang Terbuka Hijau dengan panjang lapangan sepak bola mini 60 m',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: '$36$ pohon' },
      { label: 'B', teks: '$40$ pohon' },
      { label: 'C', teks: '$44$ pohon' },
      { label: 'D', teks: '$56$ pohon' },
    ],
    pembahasan: `• Panjang lapangan $= 60\\text{ m}$, lebar lapangan $= \\frac{2}{3} \\times 60 = 40\\text{ m}$.
• Jalur tanam berjarak $2{,}5\\text{ m}$ di sekeliling tepi lapangan, sehingga panjang lintasan pohon $= 60 + 2{,}5 + 2{,}5 = 65\\text{ m}$ dan lebarnya $= 40 + 2{,}5 + 2{,}5 = 45\\text{ m}$.
• Keliling lintasan tanam $= 65 + 65 + 45 + 45 = 220\\text{ m}$.
• Banyak pohon $= 220 : 5 = 44$ pohon (Opsi C).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:22:00Z',
    updatedAt: '2026-02-02T08:22:00Z',
  },
  // MTK-P4 23: KATEGORI (Keliling Kolam Ikan Taman Kota & Lampu Tanam)
  {
    id: 'mtk-p4-23',
    mapelId: 'matematika',
    topik: 'Keliling Bangun Datar Gabungan',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Perhatikan ilustrasi berikut!

**Taman Kota**
Di pusat kota terdapat taman yang biasanya digunakan pengunjung untuk bersantai. Di dalam taman terdapat beberapa area yang bisa dinikmati pemandangannya. Sebuah kolam ikan berada di tengah taman. Berikut salah satu desain kolam ikan yang berada di tengah taman kota.

Untuk menambah keindahan kolam ikan, Arsitek menambah lampu tanam di sekeliling kolam. Dia sudah menyediakan $15$ lampu. Jarak tanam antar lampu adalah $2\\text{ m}$.
Tentukan Benar atau Salah pernyataan berikut terkait kolam ikan!`,
    gambarUrl: '/assets/math_tka_p4/q23_kolam.png',
    gambarAlt: 'Desain kolam ikan di tengah taman kota dengan sisi ukuran 1 m dan 2 m',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtkp4-23-1', teks: 'Keliling kolam ikan adalah $18\\text{ m}$.', kunciJawaban: 'Benar' },
      { id: 'mtkp4-23-2', teks: 'Banyak lampu yang dibutuhkan ada $10$ buah.', kunciJawaban: 'Salah' },
      { id: 'mtkp4-23-3', teks: 'Ada $6$ buah lampu yang tidak dipasang.', kunciJawaban: 'Benar' },
    ],
    pembahasan: `• Keliling bangun kolam $= (1\\text{ m} \\times 6) + (2\\text{ m} \\times 6) = 18\\text{ m}$ (Pernyataan 1 Benar).
• Banyak lampu yang dibutuhkan $= 18\\text{ m} : 2\\text{ m} = 9$ buah, bukan $10$ buah (Pernyataan 2 Salah).
• Lampu yang tidak dipasang $= 15 - 9 = 6$ buah (Pernyataan 3 Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:23:00Z',
    updatedAt: '2026-02-02T08:23:00Z',
  },
  // MTK-P4 24: PILGAN (Volume Wadah Es Teh Kubus)
  {
    id: 'mtk-p4-24',
    mapelId: 'matematika',
    topik: 'Bangun Ruang & Volume Kubus/Balok',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Bu Yuni menjual es teh. Ia meletakkan es teh dalam wadah seperti gambar berikut.

Wadah tersebut berisi es teh dengan ketinggian $20\\text{ cm}$. Sebanyak $13.000\\text{ cm}^3$ es teh telah terjual.
Banyak es teh yang belum terjual adalah ....`,
    gambarUrl: '/assets/math_tka_p4/q24_wadah_teh.png',
    gambarAlt: 'Wadah kaca berbentuk kubus dengan sisi alas 30 cm berisi es teh setinggi 20 cm',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: '$27.000\\text{ cm}^3$' },
      { label: 'B', teks: '$18.000\\text{ cm}^3$' },
      { label: 'C', teks: '$13.000\\text{ cm}^3$' },
      { label: 'D', teks: '$5.000\\text{ cm}^3$' },
    ],
    pembahasan: `• Volume es teh mula-mula $= 30 \\times 30 \\times 20 = 18.000\\text{ cm}^3$.
• Es teh yang terjual $= 13.000\\text{ cm}^3$.
• Es teh yang belum terjual $= 18.000 - 13.000 = 5.000\\text{ cm}^3$ (Opsi D).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:24:00Z',
    updatedAt: '2026-02-02T08:24:00Z',
  },
  // MTK-P4 25: KATEGORI (Sudut Layang-Layang ABCD)
  {
    id: 'mtk-p4-25',
    mapelId: 'matematika',
    topik: 'Sudut pada Bangun Datar',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Perhatikan gambar berikut!

Tentukan Benar atau Salah untuk setiap pernyataan berikut!`,
    gambarUrl: '/assets/math_tka_p4/q25_layang.png',
    gambarAlt: 'Bangun layang-layang ABCD dengan sudut A = 120 derajat dan sudut D = 40 derajat',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtkp4-25-1', teks: 'Besar $\\angle BCD$ adalah $120^\\circ$', kunciJawaban: 'Benar' },
      { id: 'mtkp4-25-2', teks: 'Besar $\\angle ABC$ adalah $80^\\circ$', kunciJawaban: 'Benar' },
      { id: 'mtkp4-25-3', teks: 'Besar $\\angle ABC$ adalah $70^\\circ$', kunciJawaban: 'Salah' },
    ],
    pembahasan: `Pada bangun layang-layang $ABCD$, jumlah keempat sudutnya adalah $360^\\circ$:
1) $\\angle BCD = \\angle BAD = 120^\\circ$ (Benar).
2) $\\angle ABC = 360^\\circ - (120^\\circ \\times 2) - 40^\\circ = 360^\\circ - 280^\\circ = 80^\\circ$ (Benar).
3) Besar $\\angle ABC$ adalah $70^\\circ$ (Salah).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:25:00Z',
    updatedAt: '2026-02-02T08:25:00Z',
  },
  // MTK-P4 26: PILGAN (Konversi Diagram Batang ke Tabel Berat Badan)
  {
    id: 'mtk-p4-26',
    mapelId: 'matematika',
    topik: 'Penyajian Data & Diagram Batang',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Hasil pengukuran berat badan murid SD Harapan Bangsa adalah sebagai berikut.

Tabel yang sesuai berdasarkan data tersebut adalah ....`,
    gambarUrl: '/assets/math_tka_p4/q26_grafik.png',
    gambarAlt: 'Diagram batang Data Berat Badan Murid SD Harapan Bangsa untuk Laki-Laki dan Perempuan',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Tabel Pilihan A', gambarUrl: '/assets/math_tka_p4/q26_optA.png' },
      { label: 'B', teks: 'Tabel Pilihan B', gambarUrl: '/assets/math_tka_p4/q26_optB.png' },
      { label: 'C', teks: 'Tabel Pilihan C', gambarUrl: '/assets/math_tka_p4/q26_optC.png' },
      { label: 'D', teks: 'Tabel Pilihan D', gambarUrl: '/assets/math_tka_p4/q26_optD.png' },
    ],
    pembahasan: `Berdasarkan diagram batang Data Berat Badan Murid SD Harapan Bangsa:
• $20\\text{–}25\\text{ kg}$: Laki-laki $= 7$, Perempuan $= 9$
• $26\\text{–}30\\text{ kg}$: Laki-laki $= 16$, Perempuan $= 11$
• $31\\text{–}35\\text{ kg}$: Laki-laki $= 14$, Perempuan $= 19$
• $36\\text{–}40\\text{ kg}$: Laki-laki $= 12$, Perempuan $= 8$
• $41\\text{–}50\\text{ kg}$: Laki-laki $= 10$, Perempuan $= 6$
Tabel yang tepat sesuai seluruh angka di atas adalah Pilihan C.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:26:00Z',
    updatedAt: '2026-02-02T08:26:00Z',
  },
  // MTK-P4 27: PILGAN (Membuat Diagram Batang Peserta Ekstrakurikuler)
  {
    id: 'mtk-p4-27',
    mapelId: 'matematika',
    topik: 'Penyajian Data & Diagram Batang',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Daftar peserta ekstrakurikuler siswa kelas V SD Harapan sebagai berikut.
Voli, musik, batik, komputer, karate, karawitan, voli, karate, komputer, voli, karawitan, komputer, karate, batik, karawitan, komputer, voli, komputer, komputer, karate, musik, voli, batik, komputer.

Diagram yang tepat berdasarkan data tersebut adalah ....`,
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Diagram Pilihan A', gambarUrl: '/assets/math_tka_p4/q27_optA.png' },
      { label: 'B', teks: 'Diagram Pilihan B', gambarUrl: '/assets/math_tka_p4/q27_optB.png' },
      { label: 'C', teks: 'Diagram Pilihan C', gambarUrl: '/assets/math_tka_p4/q27_optC.png' },
      { label: 'D', teks: 'Diagram Pilihan D', gambarUrl: '/assets/math_tka_p4/q27_optD.png' },
    ],
    pembahasan: `Hitung jumlah pemilih setiap cabang ekstrakurikuler:
• Voli $= 5$
• Batik $= 3$
• Karate $= 4$
• Musik $= 2$
• Karawitan $= 3$
• Komputer $= 7$
Diagram batang yang tepat menyajikan seluruh data tersebut adalah Pilihan C.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:27:00Z',
    updatedAt: '2026-02-02T08:27:00Z',
  },
  // MTK-P4 28: MCMA (Piktogram Penjualan Minyak Goreng Toko Makmur)
  {
    id: 'mtk-p4-28',
    mapelId: 'matematika',
    topik: 'Membaca & Menafsirkan Piktogram',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: `Data penjualan minyak goreng di Toko Makmur selama lima hari adalah sebagai berikut.

Berdasarkan hasil penjualan minyak goreng tersebut, pilihlah jawaban yang benar! Jawaban benar lebih dari satu.`,
    gambarUrl: '/assets/math_tka_p4/q28_minyak.png',
    gambarAlt: 'Piktogram penjualan minyak goreng Senin sampai Jumat dengan keterangan 1 botol utuh = 10 liter dan setengah botol = 5 liter',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Penjualan minyak goreng paling banyak tiap harinya ada $80$ liter.' },
      { id: 'B', label: 'B', teks: 'Minyak goreng paling sedikit yang terjual tiap harinya ada $25$ liter.' },
      { id: 'C', label: 'C', teks: 'Selisih penjualan minyak goreng pada hari Selasa dengan Rabu $15$ liter.' },
    ],
    pembahasan: `Data penjualan tiap hari ($1$ botol utuh $= 10\\text{ L}$, setengah botol $= 5\\text{ L}$):
• Senin $= 45$ liter, Selasa $= 80$ liter, Rabu $= 65$ liter, Kamis $= 50$ liter, Jumat $= 35$ liter.
1) Penjualan terbanyak $= 80$ liter (Benar).
2) Penjualan paling sedikit adalah $35$ liter (hari Jumat), bukan $25$ liter (Salah).
3) Selisih hari Selasa dan Rabu $= 80 - 65 = 15$ liter (Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:28:00Z',
    updatedAt: '2026-02-02T08:28:00Z',
  },
  // MTK-P4 29: MCMA (Diagram Batang Data Buah SD Nusa Bangsa)
  {
    id: 'mtk-p4-29',
    mapelId: 'matematika',
    topik: 'Membaca & Menafsirkan Diagram',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: `SD Nusa Bangsa mengadakan makan buah bersama. Data buah yang dibawa murid sebagai berikut.

Berdasarkan ilustrasi tersebut, pilihlah pernyataan yang benar! Pernyataan benar lebih dari satu.`,
    gambarUrl: '/assets/math_tka_p4/q29_buah.png',
    gambarAlt: 'Diagram batang Data Buah Yang Dibawa Murid: Jeruk 30, Apel 25, Mangga 15, Pir 20, Jambu biji 35',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Urutan buah dari yang paling sedikit adalah mangga, pir, apel, jeruk, dan jambu biji.' },
      { id: 'B', label: 'B', teks: 'Buah yang paling banyak dibawa murid adalah jeruk.' },
      { id: 'C', label: 'C', teks: 'Jumlah apel lebih sedikit daripada jambu biji.' },
    ],
    pembahasan: `Data buah pada diagram: Mangga $= 15$, Pir $= 20$, Apel $= 25$, Jeruk $= 30$, Jambu biji $= 35$.
1) Urutan dari yang paling sedikit adalah mangga, pir, apel, jeruk, jambu biji (Benar).
2) Buah paling banyak adalah jambu biji ($35$), bukan jeruk (Salah).
3) Jumlah apel ($25$) lebih sedikit daripada jambu biji ($35$) (Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:29:00Z',
    updatedAt: '2026-02-02T08:29:00Z',
  },
  // MTK-P4 30: KATEGORI (Survei Warna Kesukaan Murid Kelas VI)
  {
    id: 'mtk-p4-30',
    mapelId: 'matematika',
    topik: 'Membaca & Menafsirkan Diagram',
    kelas: 'Kelas 6',
    paketUjian: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Guru kelas melakukan kegiatan survei untuk mengetahui warna kesukaan murid. Setiap murid diminta memilih satu warna yang paling disukainya. Hasil pendataan warna kesukaan murid sebagai berikut:

Pada hari pelaksanaan survei terdapat $3$ murid yang tidak berangkat. Pada hari berikutnya, ketiga murid tersebut hadir. Mereka kemudian ikut mengisi survei warna kesukaan. Hasilnya, dua murid menyukai warna hijau dan satu murid menyukai warna putih.
Berdasarkan data tersebut, tentukan Benar atau Salah untuk setiap pernyataan berikut!`,
    gambarUrl: '/assets/math_tka_p4/q30_warna.png',
    gambarAlt: 'Diagram batang Data Warna Kesukaan Murid Kelas VI: biru 14, merah 9, hijau 4, hitam 11, putih 9',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'mtkp4-30-1', teks: 'Jumlah murid yang menyukai hitam digabung dengan hijau melebihi yang menyukai biru.', kunciJawaban: 'Benar' },
      { id: 'mtkp4-30-2', teks: 'Selisih murid yang menyukai warna biru dengan hijau lebih dari tujuh.', kunciJawaban: 'Benar' },
      { id: 'mtkp4-30-3', teks: 'Warna putih lebih banyak diminati dibandingkan warna hitam.', kunciJawaban: 'Salah' },
    ],
    pembahasan: `Setelah ditambah $3$ murid susulan ($2$ hijau, $1$ putih):
• Biru $= 14$, Merah $= 9$, Hijau $= 4 + 2 = 6$, Hitam $= 11$, Putih $= 9 + 1 = 10$.
1) Hitam $+$ Hijau $= 11 + 6 = 17 > 14$ (Biru) $\\implies$ Benar.
2) Selisih Biru dan Hijau $= 14 - 6 = 8$ ($> 7$) $\\implies$ Benar.
3) Putih ($10$) lebih sedikit daripada Hitam ($11$) $\\implies$ Salah.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:30:00Z',
    updatedAt: '2026-02-02T08:30:00Z',
  },

  // ================= BAHASA INDONESIA TKA SD/MI 2026 (29 SOAL RESMI) =================
  // BIND 1: PILGAN (Wacana 1 - Bagan Hutan Mangrove)
  {
    id: 'bind-1',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-1',
    topik: 'Menyusun Ikhtisar & Bagan Isi Teks',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: 'Bagan manakah yang sesuai untuk menggambarkan hutan mangrove pada teks?',
    pilganKunci: 'B',
    pilganOptions: [
      {
        label: 'A',
        teks: 'Bagan A (Lokasi: Kulon Progo · Zona Menarik: Ayunan · Contoh Satwa: Kepiting)',
        gambarUrl: '/assets/bind_tka_2026/q01_bagan_a.png',
      },
      {
        label: 'B',
        teks: 'Bagan B (Lokasi: Dekat Pantai Congot · Zona Menarik: Jembatan Api-Api · Contoh Satwa: Udang)',
        gambarUrl: '/assets/bind_tka_2026/q01_bagan_b.png',
      },
      {
        label: 'C',
        teks: 'Bagan C (Lokasi: Kulon Progo · Zona Menarik: Menara Pandang · Contoh Satwa: Biawak)',
        gambarUrl: '/assets/bind_tka_2026/q01_bagan_c.png',
      },
      {
        label: 'D',
        teks: 'Bagan D (Lokasi: Dekat Pantai Congot · Zona Menarik: Gazebo · Contoh Satwa: Burung Kuntul)',
        gambarUrl: '/assets/bind_tka_2026/q01_bagan_d.png',
      },
    ],
    pembahasan: `Pada paragraf pertama dijelaskan bahwa hutan mangrove terletak di dekat Pantai Congot (Kulon Progo), memiliki zona menarik seperti Pasir Mendit, Jembatan Api-Api, dan Pantai Kadilangu, serta dihuni satwa seperti burung kuntul, kepiting, udang, dan biawak kecil. Ayunan, Menara Pandang, dan Gazebo adalah spot foto (bukan zona menarik). Bagan yang tepat pada ketiga kolomnya adalah Bagan B.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:01:00Z',
    updatedAt: '2026-02-01T09:01:00Z',
  },
  // BIND 2: MCMA (Wacana 1 - Makna Ungkapan "permata tersembunyi")
  {
    id: 'bind-2',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-1',
    topik: 'Menjelaskan Makna Ungkapan',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: 'Apa maksud istilah "permata tersembunyi" dalam teks?',
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Letak yang tidak mudah dijangkau, tetapi ramai dikunjungi.' },
      { id: 'B', label: 'B', teks: 'Tempat yang indah, tetapi belum dikenal banyak orang.' },
      { id: 'C', label: 'C', teks: 'Lokasi yang jarang diketahui, tetapi memiliki banyak spot menarik.' },
    ],
    pembahasan: `Ungkapan "permata tersembunyi" (hidden gem) berarti tempat yang sangat indah dan punya banyak daya tarik atau spot foto menarik (C), namun belum banyak diketahui atau dikenal orang luas (B).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:02:00Z',
    updatedAt: '2026-02-01T09:02:00Z',
  },
  // BIND 3: KATEGORI (Wacana 1 - Kesesuaian Judul dengan Isi Teks)
  {
    id: 'bind-3',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-1',
    topik: 'Kesesuaian Judul dengan Isi Teks',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Amara : "Menurutku, judul Indahnya Hutan-Hutan Mangrove di Indonesia kurang tepat. Teksnya hanya fokus membahas hutan mangrove di Kulon Progo, bukan seluruh Indonesia."
Bima : "Setuju. Kalau mau pakai judul itu, isi teks seharusnya membahas beberapa hutan mangrove di daerah lain juga. Bukan satu tempat saja."
Jena : "Tapi, judul itu menurutku masih cocok, kok. Soalnya, Hutan Kulon Progo juga bagian dari hutan-hutan mangrove di Indonesia. Jadi, tetap mewakili."

Pendapat siapa yang tepat dalam menggambarkan kesesuaian judul dengan isi teks tersebut?`,
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'b3-stmt-1', teks: 'Amara karena isi teks hanya fokus membahas Hutan Mangrove Kulon Progo.', kunciJawaban: 'Benar' },
      { id: 'b3-stmt-2', teks: 'Bima karena judul lebih cocok jika membahas beberapa hutan mangrove lain juga.', kunciJawaban: 'Benar' },
      { id: 'b3-stmt-3', teks: 'Jena karena Hutan Kulon Progo dapat mewakili seluruh hutan mangrove di Indonesia.', kunciJawaban: 'Salah' },
    ],
    pembahasan: `Judul "Indahnya Hutan-Hutan Mangrove di Indonesia" bermakna jamak dan luas, padahal isi teks hanya membahas satu lokasi saja yakni Hutan Mangrove Kulon Progo. Pendapat Amara (Benar) dan Bima (Benar) tepat menilai ketidaksesuaian cakupan judul, sedangkan pendapat Jena kurang tepat karena satu tempat belum mewakili seluruh hutan mangrove di Indonesia (Salah).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:03:00Z',
    updatedAt: '2026-02-01T09:03:00Z',
  },
  // BIND 4: MCMA (Wacana 2 - Keunikan Bakwan)
  {
    id: 'bind-4',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-2',
    topik: 'Menyusun Kesimpulan & Relevansi Isi Teks',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: 'Mengapa bakwan dikatakan sebagai makanan yang unik?',
    gambarUrl: '/assets/bind_tka_2026/q04_bakwan.png',
    gambarAlt: 'Foto makanan bakwan goreng renyah dengan cabai rawit',
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Memiliki isi yang sama dengan makanan Jepang.' },
      { id: 'B', label: 'B', teks: 'Perkembangannya dipengaruhi budaya negara lain.' },
      { id: 'C', label: 'C', teks: 'Ditemukan di berbagai daerah dengan sebutan berbeda.' },
    ],
    pembahasan: `Teks menjelaskan bahwa bakwan muncul karena pengaruh berbagai budaya asing seperti Cina, Jepang, dan Eropa/Portugis (B), serta memiliki nama berbeda di berbagai daerah seperti ote-ote, weci, bala-bala, dan badak (C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:04:00Z',
    updatedAt: '2026-02-01T09:04:00Z',
  },
  // BIND 5: KATEGORI (Wacana 2 - Perbedaan Bakwan Sebelum dan Sesudah)
  {
    id: 'bind-5',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-2',
    topik: 'Menyimpulkan Perubahan Informasi dalam Teks',
    tingkatKesulitan: 'mudah',
    modelSoal: 'kategori',
    teksSoal: 'Apa perbedaan bakwan sebelum dan sesudah terpengaruh budaya Jepang?',
    gambarUrl: '/assets/bind_tka_2026/q04_bakwan.png',
    gambarAlt: 'Foto makanan bakwan goreng renyah dengan cabai rawit',
    kategoriLabels: ['Sebelum', 'Sesudah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'b5-stmt-1', teks: 'Berisi aneka sayuran.', kunciJawaban: 'Sesudah' },
      { id: 'b5-stmt-2', teks: 'Isi hanya daging.', kunciJawaban: 'Sebelum' },
      { id: 'b5-stmt-3', teks: 'Isinya ditambahkan udang', kunciJawaban: 'Sesudah' },
    ],
    pembahasan: `Awalnya (sebelum pengaruh tempura Jepang), bakwan terbuat dari daging dan tepung goreng. Setelah berkembang bersama pengaruh sayur goreng tepung Jepang, kini bakwan berisi aneka sayuran (taoge, kol, wortel) serta bisa ditambahkan udang, sosis, atau bakso.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:05:00Z',
    updatedAt: '2026-02-01T09:05:00Z',
  },
  // BIND 6: MCMA (Wacana 3 - Nilai Moral Si Biru Kesayangan)
  {
    id: 'bind-6',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-3',
    topik: 'Menyimpulkan Nilai-Nilai dalam Teks',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: 'Nilai moral apa saja yang diperoleh dari cerita tersebut?',
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Bebas memilih gaya hidup.' },
      { id: 'B', label: 'B', teks: 'Peduli lingkungan itu penting.' },
      { id: 'C', label: 'C', teks: 'Hal kecil bisa jadi langkah baik.' },
    ],
    pembahasan: `Dialog Salma menekankan pentingnya kepedulian terhadap lingkungan akibat sampah plastik (B) dan mengajak memulai aksi dari hal kecil seperti membawa botol minum sendiri (C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:06:00Z',
    updatedAt: '2026-02-01T09:06:00Z',
  },
  // BIND 7: PILGAN (Wacana 3 - Makna Ungkapan Tutup Mata)
  {
    id: 'bind-7',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-3',
    topik: 'Menjelaskan Makna Ungkapan/Idiom',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Makna ungkapan *tutup mata* berdasarkan dialog yang diucapkan Salma dalam wacana tersebut adalah ....',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'mengabaikan masalah sampah di sekitar' },
      { label: 'B', teks: 'melupakan berbagai isu lingkungan' },
      { label: 'C', teks: 'menumpuk plastik sisa pakai' },
      { label: 'D', teks: 'meningkatkan kasus pencemaran tanah' },
    ],
    pembahasan: `Pada kalimat "Kita nggak bisa terus tutup mata soal sampah plastik. Kita harus peduli.", ungkapan "tutup mata" bermakna sengaja tidak mau tahu atau mengabaikan masalah sampah di sekitar (Opsi A).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:07:00Z',
    updatedAt: '2026-02-01T09:07:00Z',
  },
  // BIND 8: KATEGORI (Wacana 3 - Refleksi Aksi Rania)
  {
    id: 'bind-8',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-3',
    topik: 'Merefleksikan Peristiwa dalam Kehidupan Sehari-hari',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Rania telah membaca cerita *Si Biru Kesayangan*. Ia tersadar untuk memulai aksi peduli lingkungan seperti Alvin.
Apa yang sebaiknya Rania lakukan untuk memulai aksinya berdasarkan cerita tersebut?`,
    kategoriLabels: ['Sesuai', 'Tidak Sesuai'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'b8-stmt-1', teks: 'Menggunakan botol minum isi ulang setiap hari.', kunciJawaban: 'Sesuai' },
      { id: 'b8-stmt-2', teks: 'Membeli botol minum isi ulang untuk teman-temannya.', kunciJawaban: 'Tidak Sesuai' },
      { id: 'b8-stmt-3', teks: 'Mengajak teman-teman membatasi pembelian minuman kemasan.', kunciJawaban: 'Sesuai' },
    ],
    pembahasan: `Aksi yang dicontohkan dalam cerita adalah membawa botol minum sendiri setiap hari (Sesuai) dan mengedukasi/mengajak teman agar tidak membeli minuman kemasan sekali pakai (Sesuai), bukan membelikan botol untuk semua teman (Tidak Sesuai).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:08:00Z',
    updatedAt: '2026-02-01T09:08:00Z',
  },
  // BIND 9: PILGAN (Wacana 4 - Mengapa Hujan Meteor Tidak Berbahaya)
  {
    id: 'bind-9',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-4',
    topik: 'Mengidentifikasi Informasi Tersurat',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Mengapa hujan meteor tidak berbahaya?',
    gambarUrl: '/assets/bind_tka_2026/q09_meteor.png',
    gambarAlt: 'Ilustrasi anak dan ayah memandangi hujan meteor di langit malam',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'Meteor dapat berpindah.' },
      { label: 'B', teks: 'Hanya muncul saat langit cerah.' },
      { label: 'C', teks: 'Hanya muncul saat hujan.' },
      { label: 'D', teks: 'Akan habis terbakar di langit.' },
    ],
    pembahasan: `Dalam teks tertulis jelas ucapan ayah: "Hujan meteor tidak berbahaya, kok. Jangan takut, meteor ini akan habis terbakar di langit." (Opsi D).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:09:00Z',
    updatedAt: '2026-02-01T09:09:00Z',
  },
  // BIND 10: MCMA (Wacana 4 - Hal yang Membuat Tokoh "Aku" Senang)
  {
    id: 'bind-10',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-4',
    topik: 'Menyusun Inferensi & Kesimpulan',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: 'Berdasarkan cerita di atas, hal apa saja yang dapat membuat tokoh "Aku" senang?',
    gambarUrl: '/assets/bind_tka_2026/q09_meteor.png',
    gambarAlt: 'Ilustrasi anak dan ayah memandangi hujan meteor di langit malam',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Menonton hujan meteor dengan ayahnya.' },
      { id: 'B', label: 'B', teks: 'Menulis buku harian sambil melihat meteor.' },
      { id: 'C', label: 'C', teks: 'Langit cerah ketika menonton hujan meteor.' },
    ],
    pembahasan: `Tokoh "Aku" menyatakan sangat senang menghabiskan waktu menonton hujan meteor bersama ayahnya (A) dan berdoa agar hari tidak hujan karena meteor terlihat jelas saat langit cerah (C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:10:00Z',
    updatedAt: '2026-02-01T09:10:00Z',
  },
  // BIND 11: PILGAN (Wacana 5 - Giga Bermain dengan Heksagonal)
  {
    id: 'bind-11',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-5',
    topik: 'Mengidentifikasi Informasi Tersurat',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Bentuk apa yang bisa ditiru Giga saat bermain dengan Heksagonal?',
    gambarUrl: '/assets/bind_tka_2026/q11_heksagonal.png',
    gambarAlt: 'Ilustrasi bentuk bunga heksagonal bersama Giga si Segitiga',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'Bunga.' },
      { label: 'B', teks: 'Pohon cemara.' },
      { label: 'C', teks: 'Gunung.' },
      { label: 'D', teks: 'Atap rumah.' },
    ],
    pembahasan: `Dalam teks dan gambar tertulis jelas: "Saat bermain dengan Heksagonal, dia menirukan bentuk bunga." (Opsi A).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:11:00Z',
    updatedAt: '2026-02-01T09:11:00Z',
  },
  // BIND 12: MCMA (Wacana 5 - Giga Bermain dengan Pasukan Kotak)
  {
    id: 'bind-12',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-5',
    topik: 'Mengidentifikasi Informasi Tersurat',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: 'Apa yang dibuat Giga saat bermain bersama pasukan kotak?',
    gambarUrl: '/assets/bind_tka_2026/q12_kotak.png',
    gambarAlt: 'Ilustrasi bentuk menara jam dan roket bersama Pasukan Kotak',
    mcmaKunci: ['A', 'B'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Roket.' },
      { id: 'B', label: 'B', teks: 'Menara.' },
      { id: 'C', label: 'C', teks: 'Bendera.' },
    ],
    pembahasan: `Pada cerita disebutkan: "Giga juga suka bermain dengan Pasukan Kotak. Banyak bentuk yang bisa ditirukan, seperti roket, ikan, dan menara." (Opsi A dan B; bendera adalah bentuk bersama sesama segitiga).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:12:00Z',
    updatedAt: '2026-02-01T09:12:00Z',
  },
  // BIND 13: PILGAN (Wacana 6 - Cara Pergi Pertama Kali ke Pulau Kemaro)
  {
    id: 'bind-13',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-6',
    topik: 'Mengidentifikasi Informasi Tersurat',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Bagaimana cara Keluarga Adit dan Danu pergi ke Pulau Kemaro saat pertama kalinya?',
    gambarUrl: '/assets/bind_tka_2026/q13_capgomeh.png',
    gambarAlt: 'Ilustrasi keluarga Adit dan Danu berbaju merah menyaksikan pagoda perayaan Cap Go Meh',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Menyeberangi jembatan ponton dengan mobil.' },
      { label: 'B', teks: 'Melewati jembatan ponton dengan berjalan kaki.' },
      { label: 'C', teks: 'Menggunakan kapal dari bawah jembatan Musi.' },
      { label: 'D', teks: 'Melewati jembatan Musi dengan berjalan kaki.' },
    ],
    pembahasan: `Paragraf kedua menjelaskan bahwa pada kunjungan pertama kalinya, mereka naik kapal dari bawah jembatan Musi, sedangkan kali kedua baru berjalan kaki melewati jembatan ponton. (Opsi C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:13:00Z',
    updatedAt: '2026-02-01T09:13:00Z',
  },
  // BIND 14: MCMA (Wacana 6 - Unsur Intrinsik & Rasa Syukur)
  {
    id: 'bind-14',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-6',
    topik: 'Menyusun Kesimpulan Unsur Intrinsik',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: 'Apa peristiwa yang membuat Danu dan Adit berpikir bahwa bersyukur adalah hal yang penting di dalam hidup mereka?',
    gambarUrl: '/assets/bind_tka_2026/q13_capgomeh.png',
    gambarAlt: 'Ilustrasi keluarga Adit dan Danu berbaju merah menyaksikan pagoda perayaan Cap Go Meh',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Pertunjukan barongsai ditiadakan sehingga mereka memilih berkeliling pulau.' },
      { id: 'B', label: 'B', teks: 'Keluarga Danu berjalan kaki melewati jembatan Ponton meskipun hujan turun.' },
      { id: 'C', label: 'C', teks: 'Penerbangan lampion dihilangkan, mereka memilih makan makanan khas imlek.' },
    ],
    pembahasan: `Karena hujan deras, pertunjukan barongsai dan penerbangan lampion dibatalkan. Namun Adit dan Danu tetap bersyukur dengan menikmati perayaan melalui berkeliling pulau (A) dan mencoba makanan khas Imlek (C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:14:00Z',
    updatedAt: '2026-02-01T09:14:00Z',
  },
  // BIND 15: PILGAN (Wacana 6 - Refleksi Kejadian dalam Kehidupan)
  {
    id: 'bind-15',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-6',
    topik: 'Merefleksikan Pengetahuan Baru dalam Kehidupan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Berdasarkan cerita, apa yang akan kamu lakukan jika rencana berlibur ke pantai batal akibat hujan?',
    gambarUrl: '/assets/bind_tka_2026/q13_capgomeh.png',
    gambarAlt: 'Ilustrasi keluarga Adit dan Danu berbaju merah menyaksikan pagoda perayaan Cap Go Meh',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'Berlapang dada dan memilih untuk menyusun rencana menyenangkan lain di rumah.' },
      { label: 'B', teks: 'Merasa sedih sehingga memilih untuk melihat hujan dari jendela berharap hujan segera reda.' },
      { label: 'C', teks: 'Bersikap biasa-biasa saja dan memilih untuk berdiam diri di rumah tanpa aktivitas apapun.' },
      { label: 'D', teks: 'Memilih untuk melanjutkan tidur sembari berharap hujan bisa reda ketika sudah bangun nantinya.' },
    ],
    pembahasan: `Pesan cerita adalah tetap bersyukur dan mencari cara positif menikmati suasana meski rencana awal batal akibat hujan, yaitu berlapang dada dan menyusun rencana menyenangkan lain di rumah (Opsi A).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:15:00Z',
    updatedAt: '2026-02-01T09:15:00Z',
  },
  // BIND 16: PILGAN (Wacana 7 - Fokus Utama Kota Berkelanjutan)
  {
    id: 'bind-16',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-7',
    topik: 'Menjelaskan Ide Pokok / Fokus Utama Teks',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Apa yang menjadi fokus utama dalam teks tersebut?',
    gambarUrl: '/assets/bind_tka_2026/q16_kota.png',
    gambarAlt: 'Ilustrasi perkotaan dengan gedung tinggi, pepohonan, bangku taman, dan zebra cross',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'Manfaat menggunakan kendaraan tenaga listrik.' },
      { label: 'B', teks: 'Pentingnya kota berkelanjutan untuk masa depan.' },
      { label: 'C', teks: 'Fasilitas publik yang tersedia di kota berkelanjutan.' },
      { label: 'D', teks: 'Cara pengolahan sampah di kota berkelanjutan.' },
    ],
    pembahasan: `Keseluruhan teks membahas upaya membangun kota berkelanjutan beserta ciri-ciri kenyamanan, energi bersih, transportasi, dan pengelolaannya demi mengatasi masalah iklim dan menjaga masa depan (Opsi B).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:16:00Z',
    updatedAt: '2026-02-01T09:16:00Z',
  },
  // BIND 17: PILGAN (Wacana 7 - Dampak Pengolahan Sampah yang Baik)
  {
    id: 'bind-17',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-7',
    topik: 'Menyimpulkan Isi & Substansi Teks',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Hasil apa yang diharapkan dari sistem pengolahan sampah yang baik?',
    gambarUrl: '/assets/bind_tka_2026/q16_kota.png',
    gambarAlt: 'Ilustrasi perkotaan dengan gedung tinggi, pepohonan, bangku taman, dan zebra cross',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'Kota menjadi bersih.' },
      { label: 'B', teks: 'Air menjadi melimpah.' },
      { label: 'C', teks: 'Udara menjadi sejuk.' },
      { label: 'D', teks: 'Waktu menjadi efisien.' },
    ],
    pembahasan: `Pengelolaan sampah yang baik termasuk daur ulang bertujuan agar lingkungan kota bebas tumpukan limbah dan menjadi bersih, sehat, serta nyaman (Opsi A).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:17:00Z',
    updatedAt: '2026-02-01T09:17:00Z',
  },
  // BIND 18: MCMA (Wacana 7 - Kesesuaian Ilustrasi dengan Isi Teks)
  {
    id: 'bind-18',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-7',
    topik: 'Menilai Kesesuaian Ilustrasi dengan Isi Teks',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: 'Berdasarkan isi teks, mengapa ciri-ciri kota berkelanjutan belum nampak dalam gambar?',
    gambarUrl: '/assets/bind_tka_2026/q16_kota.png',
    gambarAlt: 'Ilustrasi perkotaan dengan gedung tinggi, pepohonan, bangku taman, dan zebra cross',
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Tidak ada gambar ruang terbuka hijau seperti taman dan lapangan.' },
      { id: 'B', label: 'B', teks: 'Tidak ada gambar alat transportasi ramah lingkungan bertenaga listrik.' },
      { id: 'C', label: 'C', teks: 'Tidak ada gambar manusia yang sedang melakukan aktivitas di jalan.' },
    ],
    pembahasan: `Pada gambar terlihat pepohonan hijau dan bangku taman di sepanjang trotoar (sehingga opsi A keliru), namun jalan raya tampak kosong tanpa transportasi publik/listrik (B) serta tidak tampak pejalan kaki/pesepeda atau aktivitas manusia (C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:18:00Z',
    updatedAt: '2026-02-01T09:18:00Z',
  },
  // BIND 19: PILGAN (Wacana 8 - Pemotong Rambut Rara)
  {
    id: 'bind-19',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-8',
    topik: 'Mengidentifikasi Informasi Tersurat',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Siapa yang memotong rambut Rara saat ruwatan?',
    gambarUrl: '/assets/bind_tka_2026/q19_ruwatan.png',
    gambarAlt: 'Ilustrasi Rara berambut gimbal bersama ibu, ayah, dan ketua adat saat tradisi ruwatan',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'Ketua adat' },
      { label: 'B', teks: 'Ibu Rara' },
      { label: 'C', teks: 'Ayah Rara' },
      { label: 'D', teks: 'Tukang cukur' },
    ],
    pembahasan: `Dalam cerita dijelaskan oleh Ibu: "Di sana Ketua adat akan memotong rambut gimbal Rara." (Opsi A).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:19:00Z',
    updatedAt: '2026-02-01T09:19:00Z',
  },
  // BIND 20: PILGAN (Wacana 8 - Perasaan Rara)
  {
    id: 'bind-20',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-8',
    topik: 'Menyimpulkan Perasaan & Sifat Tokoh',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: 'Bagaimana perasaan Rara setelah mendengar penjelasan Ayah?',
    gambarUrl: '/assets/bind_tka_2026/q19_ruwatan.png',
    gambarAlt: 'Ilustrasi Rara berambut gimbal bersama ibu, ayah, dan ketua adat saat tradisi ruwatan',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'Lega.' },
      { label: 'B', teks: 'Puas.' },
      { label: 'C', teks: 'Ceria.' },
      { label: 'D', teks: 'Ikhlas.' },
    ],
    pembahasan: `Setelah mendengar kondisi pekerjaan orang tuanya, Rara sadar, meminta maaf, dan mengganti permintaannya menjadi buku cerita di pasar tanpa memaksa lagi. Sikap menerima keadaan dengan rela tersebut menunjukkan perasaan ikhlas (Opsi D).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:20:00Z',
    updatedAt: '2026-02-01T09:20:00Z',
  },
  // BIND 21: MCMA (Wacana 8 - Refleksi Meminta Barang pada Orang Tua)
  {
    id: 'bind-21',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-8',
    topik: 'Merefleksikan Pengetahuan Baru dalam Kehidupan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: 'Sebelumnya kamu suka memaksa minta barang yang kamu inginkan kepada orang tua. Setelah membaca cerita tersebut, apa yang sebaiknya kamu lakukan jika suatu hari kamu ingin punya barang baru?',
    gambarUrl: '/assets/bind_tka_2026/q19_ruwatan.png',
    gambarAlt: 'Ilustrasi Rara berambut gimbal bersama ibu, ayah, dan ketua adat saat tradisi ruwatan',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Bertanya kepada ayah dan ibu apakah punya uang atau tidak.' },
      { id: 'B', label: 'B', teks: 'Meminta ayah dan ibu langsung membelikan barang itu.' },
      { id: 'C', label: 'C', teks: 'Memikirkan apakah barang itu perlu atau tidak dimiliki saat ini.' },
    ],
    pembahasan: `Keteladanan Rara mengajarkan untuk mempertimbangkan kemampuan ekonomi orang tua (A) serta menimbang kebutuhan barang sebelum meminta (C), bukan memaksa langsung dibelikan (B).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:21:00Z',
    updatedAt: '2026-02-01T09:21:00Z',
  },
  // BIND 22: PILGAN (Wacana 9 - Maksud Peribahasa Erni)
  {
    id: 'bind-22',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-9',
    topik: 'Menentukan Makna Ungkapan/Peribahasa',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Dalam cerita tersebut, Erni mengatakan "bersakit-sakit dahulu, bersenang-senang kemudian".
Apa maksud Erni saat mengatakan itu?`,
    gambarUrl: '/assets/bind_tka_2026/q22_nilai40.png',
    gambarAlt: 'Ilustrasi lembar ujian bertuliskan nilai 40 berwarna merah',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'Menginformasikan kepada Arul bahwa ia harus lebih giat dan semangat lagi dalam belajar.' },
      { label: 'B', teks: 'Memperjelas ucapan Erni bahwa Arul bisa mendapatkan nilai yang bagus kalau belajar bersama.' },
      { label: 'C', teks: 'Menasihati Arul bahwa ia bisa mendapatkan nilai yang bagus kalau dia tidak sombong.' },
      { label: 'D', teks: 'Memberitahukan kepada Arul bahwa ia harus mau belajar kalau ingin nilai ujiannya bagus lagi.' },
    ],
    pembahasan: `Ucapan Erni merespons kalimat Dewi ("Kamu harus belajar kalau mau nilai bagus") dan keluhan Arul yang nilainya turun drastis (40). Peribahasa tersebut bermaksud memberitahukan Arul bahwa ia harus mau bersusah-payah belajar terlebih dahulu apabila ingin nilai ujiannya bagus lagi (Opsi D).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:22:00Z',
    updatedAt: '2026-02-01T09:22:00Z',
  },
  // BIND 23: PILGAN (Wacana 9 - Perubahan Sikap Arul)
  {
    id: 'bind-23',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-9',
    topik: 'Menyimpulkan Perubahan Karakter/Watak Tokoh',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Bagaimana perubahan sikap Arul setelah menyadari nilainya jelek?',
    gambarUrl: '/assets/bind_tka_2026/q22_nilai40.png',
    gambarAlt: 'Ilustrasi lembar ujian bertuliskan nilai 40 berwarna merah',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Arul menjadi lebih giat untuk belajar sendiri di rumah.' },
      { label: 'B', teks: 'Arul berjanji belajar lebih giat kepada teman-temannya.' },
      { label: 'C', teks: 'Arul akhirnya mau belajar bersama teman-temannya.' },
      { label: 'D', teks: 'Arul merasa akan lebih mudah dalam ujian jika dia belajar.' },
    ],
    pembahasan: `Pada akhir dialog, ketika Reno mengajak "Ayo belajar bareng biar sama-sama tahu", Arul pun mengangguk tanda setuju mau belajar bersama teman-temannya (Opsi C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:23:00Z',
    updatedAt: '2026-02-01T09:23:00Z',
  },
  // BIND 24: KATEGORI (Wacana 9 - Refleksi Nilai Keteladanan Riza)
  {
    id: 'bind-24',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-9',
    topik: 'Merefleksikan Nilai-Nilai Keteladanan',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Setelah membaca cerita tersebut, Riza merasa bahwa dirinya memiliki kesamaan dengan Arul yang sama-sama nilainya semakin memburuk.
Apa yang bisa dilakukan Riza agar nilainya bisa bagus berdasarkan pengalaman cerita Arul?`,
    gambarUrl: '/assets/bind_tka_2026/q22_nilai40.png',
    gambarAlt: 'Ilustrasi lembar ujian bertuliskan nilai 40 berwarna merah',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'b24-stmt-1', teks: 'Belajar kelompok bersama teman-teman agar ada yang mengajari materi sulit.', kunciJawaban: 'Benar' },
      { id: 'b24-stmt-2', teks: 'Meyakini kemampuan diri dan tetap menjalankan hobi bermain sepak bola di lapangan.', kunciJawaban: 'Salah' },
      { id: 'b24-stmt-3', teks: 'Bertanya ketika guru menjelaskan pelajaran agar lebih yakin menjawab pertanyaan saat ujian.', kunciJawaban: 'Benar' },
    ],
    pembahasan: `Agar nilai membaik seperti pelajaran yang dipetik Arul, Riza perlu belajar kelompok bersama teman (Benar) dan aktif bertanya saat pelajaran berlangsung (Benar), bukan tetap bermalas-malasan bermain bola tanpa belajar (Salah).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:24:00Z',
    updatedAt: '2026-02-01T09:24:00Z',
  },
  // BIND 25: PILGAN (Wacana 10 / PDF Indikator 26 - Perubahan Sikap Kamal)
  {
    id: 'bind-25',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-10',
    topik: 'Menyimpulkan Perubahan Karakter Tokoh',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Bagaimana sikap Kamal setelah ia mendapat teguran dan dipaksa ikut melaut dengan Yunus?',
    gambarUrl: '/assets/bind_tka_2026/q26_nelayan.png',
    gambarAlt: 'Ilustrasi para nelayan melaut dengan perahu dan jala di laut senja berburung camar',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'Tersadar untuk rajin melaut setiap hari.' },
      { label: 'B', teks: 'Bersemangat melaut bersama para warga.' },
      { label: 'C', teks: 'Tergerak untuk serius memperbaiki kapal.' },
      { label: 'D', teks: 'Berusaha keras membuktikan pada warga.' },
    ],
    pembahasan: `Dua kalimat terakhir cerita menyatakan bahwa setelah diajak melaut setiap hari bersama Yunus, "Sekarang Kamal sudah melaut setiap hari. Kamal bahkan melaut dengan perahunya sendiri." Ini menunjukkan ia tersadar untuk rajin melaut setiap hari (Opsi A).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:25:00Z',
    updatedAt: '2026-02-01T09:25:00Z',
  },
  // BIND 26: KATEGORI (Wacana 10 / PDF Indikator 27 - Respons Emosional Terhadap Konflik Tokoh)
  {
    id: 'bind-26',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-10',
    topik: 'Menentukan Respons Emosional terhadap Konflik Tokoh',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Setelah membaca cerita, Johan, Simon, dan Maria berpendapat sebagai berikut.
Simon : "Aku kagum dengan sikap Yunus yang tetap mau menemani Kamal."
Johan : "Iya, tapi Yunus terlalu sabar dengan perilaku Kamal. Itu menjengkelkan."
Maria : "Aku pun geregetan karena Kamal memang pantas ditegur dengan keras."

Pendapat siapa yang paling sesuai dengan bagian akhir cerita tersebut?`,
    gambarUrl: '/assets/bind_tka_2026/q26_nelayan.png',
    gambarAlt: 'Ilustrasi para nelayan melaut dengan perahu dan jala di laut senja berburung camar',
    kategoriLabels: ['Sesuai', 'Tidak Sesuai'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'b26-stmt-1', teks: 'Johan karena Yunus memang terlalu baik hati pada Kamal dan tetangga.', kunciJawaban: 'Tidak Sesuai' },
      { id: 'b26-stmt-2', teks: 'Simon karena Yunus mau menemani Kamal sampai terbiasa melaut sendiri.', kunciJawaban: 'Sesuai' },
      { id: 'b26-stmt-3', teks: 'Maria karena Yunus menegur keras ketika perilaku Kamal sudah kelewat batas.', kunciJawaban: 'Sesuai' },
    ],
    pembahasan: `Di bagian akhir cerita, Yunus tidak hanya berdiam sabar; ia menegur Kamal dengan tegas/keras (sejalan dengan Maria -> Sesuai) dan mengajak serta menemani Kamal melaut setiap hari hingga Kamal terbiasa melaut sendiri (sejalan dengan Simon -> Sesuai). Pendapat Johan bahwa Yunus terlalu baik hati/terlalu sabar di bagian akhir tidak tepat (Tidak Sesuai).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:26:00Z',
    updatedAt: '2026-02-01T09:26:00Z',
  },
  // BIND 27: PILGAN (Wacana 11 / PDF Indikator 28 - Tokoh yang Suka Menggambar)
  {
    id: 'bind-27',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-11',
    topik: 'Mengidentifikasi Informasi Tersurat',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Siapa yang sangat suka menggambar?',
    gambarUrl: '/assets/bind_tka_2026/q28_lianne.png',
    gambarAlt: 'Ilustrasi Mama mengangkat piala dan lukisan kemenangan lomba menggambar bersama Lianne',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Albert.' },
      { label: 'B', teks: 'Giffari.' },
      { label: 'C', teks: 'Lianne.' },
      { label: 'D', teks: 'Amber.' },
    ],
    pembahasan: `Kalimat pembuka cerita menyatakan langsung: "Halo! Namaku Lianne. Aku suka sekali menggambar." (Opsi C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:27:00Z',
    updatedAt: '2026-02-01T09:27:00Z',
  },
  // BIND 28: PILGAN (Wacana 11 / PDF Indikator 29 - Sifat Tokoh Lianne)
  {
    id: 'bind-28',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-11',
    topik: 'Menyimpulkan Sifat & Karakter Tokoh',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: 'Bagaimana sifat yang ditunjukkan Lianne pada cerita tersebut?',
    gambarUrl: '/assets/bind_tka_2026/q28_lianne.png',
    gambarAlt: 'Ilustrasi Mama mengangkat piala dan lukisan kemenangan lomba menggambar bersama Lianne',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Rajin belajar, dibuktikan dengan ia yang berprestasi pada pelajaran matematika.' },
      { label: 'B', teks: 'Gemar olah raga, dibuktikan dengan ia yang rajin berlatih olah raga basket.' },
      { label: 'C', teks: 'Pantang menyerah, dibuktikan dengan ia yang terus giat mengasah bakatnya.' },
      { label: 'D', teks: 'Lapang dada, dibuktikan dengan ia yang dapat menerima kekurangan dirinya.' },
    ],
    pembahasan: `Meskipun sempat gagal dalam matematika, basket, dan menyanyi, Lianne tetap melatih kemampuan menggambarnya dengan berkeliling mencari ide menarik dan mengikuti lomba hingga menang. Hal ini membuktikan sifat pantang menyerah dalam mengasah bakatnya (Opsi C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:28:00Z',
    updatedAt: '2026-02-01T09:28:00Z',
  },
  // BIND 29: KATEGORI (Wacana 11 / PDF Indikator 30 - Respons Emosional Terhadap Perbandingan)
  {
    id: 'bind-29',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-11',
    topik: 'Menentukan Respons Emosional terhadap Konflik',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Dinda selesai membaca cerita "Mama, Aku Bukan Dia". Dinda juga tidak suka dibanding-bandingkan dengan orang lain. Ia yakin, setiap orang memiliki keunggulan yang berbeda-beda.
Apa kemungkinan yang dirasakan oleh Dinda ketika Lianne selalu dibandingkan dengan teman-temannya oleh Mamanya?`,
    gambarUrl: '/assets/bind_tka_2026/q28_lianne.png',
    gambarAlt: 'Ilustrasi Mama mengangkat piala dan lukisan kemenangan lomba menggambar bersama Lianne',
    kategoriLabels: ['Setuju', 'Tidak Setuju'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'b29-stmt-1', teks: 'Sedih, karena Lianne selalu tidak diakui keunikannya oleh mamanya.', kunciJawaban: 'Setuju' },
      { id: 'b29-stmt-2', teks: 'Marah, karena teman-temannya selalu lebih unggul darinya.', kunciJawaban: 'Tidak Setuju' },
      { id: 'b29-stmt-3', teks: 'Kecewa, karena ia tidak bisa menjadi dirinya sendiri di depan mamanya.', kunciJawaban: 'Setuju' },
    ],
    pembahasan: `Saat seorang anak terus dibanding-bandingkan, perasaan yang wajar timbul adalah sedih karena keunikannya tidak diakui (Setuju) dan kecewa karena dituntut menjadi orang lain (Setuju). Dalam cerita, Lianne justru bangga kepada prestasi temannya dan hanya kesal atas sikap pembandingan ibunya, bukan marah terhadap keunggulan teman-temannya (Tidak Setuju).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-01T09:29:00Z',
    updatedAt: '2026-02-01T09:29:00Z',
  },

  // ================= BAHASA INDONESIA TKA SD 2026 PAKET 2 (UPT TIMUR - 30 SOAL) =================
  // BIND P2 1: PILGAN (Toko Melodi - Identifikasi Objek)
  {
    id: 'bind-p2-1',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-1',
    topik: 'Pemahaman Tekstual & Deskripsi Objek',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Objek apa yang digambarkan oleh empat senar tipis tersusun sejajar di atas badan pada teks tersebut?',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'Keyboard elektrik' },
      { label: 'B', teks: 'Gitar akustik' },
      { label: 'C', teks: 'Gitar klasik' },
      { label: 'D', teks: 'Biola kayu' },
    ],
    pembahasan: `Pada paragraf keempat teks "Koleksi di Toko Melodi" dijelaskan: "Di dekat pintu masuk, dipajang sebuah biola kayu... Empat senar tipis tersusun sejajar di atas badan." Jadi objek yang dimaksud adalah biola kayu (D).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:01:00Z',
    updatedAt: '2026-02-02T09:01:00Z',
  },
  // BIND P2 2: MCMA (Toko Melodi - Perubahan pada Gitar)
  {
    id: 'bind-p2-2',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-1',
    topik: 'Pemahaman Tekstual & Informasi Tersurat',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: 'Apa saja perubahan yang terjadi pada gitar saat dimainkan berdasarkan teks tersebut? Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.',
    mcmaKunci: ['A', 'B'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Badan gitar akan ikut bergetar saat senar dipetik.' },
      { id: 'B', label: 'B', teks: 'Nada menjadi lebih rendah saat senar dikendurkan.' },
      { id: 'C', label: 'C', teks: 'Nada yang dihasilkan akan lambat saat senar dikencangkan.' },
    ],
    pembahasan: `Berdasarkan paragraf ketiga: saat senar dipetik, badan gitar juga ikut bergetar (A benar). Jika senar dikencangkan, nada menjadi lebih tinggi, sehingga sebaliknya jika senar dikendurkan, nada menjadi lebih rendah (B benar). Pernyataan C keliru karena ketegangan senar memengaruhi kecepatan getar dan tinggi-rendah nada (jika dikencangkan, getaran lebih cepat dan nada lebih tinggi).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:02:00Z',
    updatedAt: '2026-02-02T09:02:00Z',
  },
  // BIND P2 3: PILGAN (Toko Melodi - Evaluasi Pendapat Tokoh)
  {
    id: 'bind-p2-3',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-1',
    topik: 'Evaluasi & Kesesuaian Pendapat dengan Teks',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Setelah membaca teks tersebut, Udin dan Dito saling berpendapat.
Udin : “Wah, ternyata gitar itu banyak jenisnya ya, Dit! Semua memiliki ukuran dan jumlah senar yang sama, jadi sulit dibedakan.”
Dito : “Ah, sepertinya tidak begitu, Din. Ukuran badannya memang sama tetapi jumlah senarnya berbeda. Gitar akustik memiliki enam senar sedangkan gitar bass hanya memiliki empat senar.”
Udin : “Oh, begitu ya. Jadi, jumlah senar gitar bass sama dengan gitar elektrik.”

Manakah pendapat yang benar berdasarkan teks tersebut?`,
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'Pendapat Udin karena semua gitar memiliki jumlah senar yang sama.' },
      { label: 'B', teks: 'Pendapat Dito karena semua jenis gitar memiliki ukuran badan yang sama.' },
      { label: 'C', teks: 'Pendapat Udin karena gitar bass dan gitar elektrik memiliki jumlah senar yang sama.' },
      { label: 'D', teks: 'Pendapat Dito karena gitar akustik dan gitar bass memiliki jumlah senar yang berbeda.' },
    ],
    pembahasan: `Pada paragraf kedua dijelaskan bahwa gitar akustik memiliki enam senar baja tipis, sedangkan gitar bass dilengkapi empat senar tebal. Oleh karena itu, pendapat Dito yang menyatakan bahwa gitar akustik (6 senar) dan gitar bass (4 senar) memiliki jumlah senar berbeda adalah tepat (D).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:03:00Z',
    updatedAt: '2026-02-02T09:03:00Z',
  },
  // BIND P2 4: MCMA (Laporan Pengamatan - Kosakata Khusus)
  {
    id: 'bind-p2-4',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-2',
    topik: 'Kosakata Umum dan Kosakata Khusus',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: 'Berdasarkan teks tersebut, manakah yang termasuk dalam kosakata khusus? Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.',
    mcmaKunci: ['A', 'B'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Tempe kedelai' },
      { id: 'B', label: 'B', teks: 'Daun pisang' },
      { id: 'C', label: 'C', teks: 'Plastik' },
    ],
    pembahasan: `Berdasarkan kunci jawaban resmi, istilah yang merujuk spesifik pada objek dan bahan khas dalam laporan pengamatan pembuatan tempe tersebut adalah "Tempe kedelai" (1) dan "Daun pisang" (2), sedangkan "Plastik" bersifat lebih umum.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:04:00Z',
    updatedAt: '2026-02-02T09:04:00Z',
  },
  // BIND P2 5: PILGAN (Laporan Pengamatan - Makna Ungkapan "ambil bagian")
  {
    id: 'bind-p2-5',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-2',
    topik: 'Menjelaskan Makna Ungkapan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Apa makna ungkapan yang bercetak miring pada teks tersebut?',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Mengetahui cara pembuatan tempe melalui kegiatan membungkus tempe.' },
      { label: 'B', teks: 'Ikut mengambil bagian tempe yang telah dibungkus untuk dibawa pulang.' },
      { label: 'C', teks: 'Ikut terlibat langsung dalam salah satu tahapan pembuatan tempe.' },
      { label: 'D', teks: 'Mengamati proses pembuatan tempe dari awal hingga akhir.' },
    ],
    pembahasan: `Ungkapan bercetak miring "ambil bagian" pada kalimat "Pada tahap ini, saya ambil bagian dengan membantu membungkusnya" bermakna ikut serta atau terlibat langsung dalam salah satu tahapan kegiatan tersebut (C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:05:00Z',
    updatedAt: '2026-02-02T09:05:00Z',
  },
  // BIND P2 6: KATEGORI (Laporan Pengamatan - Sistematika Laporan)
  {
    id: 'bind-p2-6',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-2',
    topik: 'Evaluasi Struktur Laporan Hasil Pengamatan',
    tingkatKesulitan: 'sulit',
    modelSoal: 'kategori',
    teksSoal: 'Pernyataan manakah yang sesuai mengenai laporan hasil pengamatan tersebut? Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!',
    kategoriLabels: ['Sesuai', 'Tidak Sesuai'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'bp2-6-stmt-1',
        teks: 'Laporan disusun urut mulai dari hasil pengamatan, tujuan, dan kesimpulan.',
        kunciJawaban: 'Sesuai',
      },
      {
        id: 'bp2-6-stmt-2',
        teks: 'Hasil pengamatan ditulis secara runtut dan sesuai dengan tujuan pengamatan.',
        kunciJawaban: 'Tidak Sesuai',
      },
      {
        id: 'bp2-6-stmt-3',
        teks: 'Kesimpulan ditulis tanpa berdasarkan hasil pengamatan yang dijelaskan sebelumnya.',
        kunciJawaban: 'Tidak Sesuai',
      },
    ],
    pembahasan: `Sesuai kunci jawaban resmi UPT Timur: pernyataan 1 bernilai Sesuai (S), pernyataan 2 bernilai Tidak Sesuai (TS), dan pernyataan 3 bernilai Tidak Sesuai (TS) karena kesimpulan dalam laporan ditulis berdasarkan hasil pengamatan sebelumnya.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:06:00Z',
    updatedAt: '2026-02-02T09:06:00Z',
  },
  // BIND P2 7: MCMA (Pidato - Kosakata Umum)
  {
    id: 'bind-p2-7',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-3',
    topik: 'Kosakata Umum dan Kosakata Khusus',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: 'Berdasarkan teks tersebut, manakah yang termasuk dalam kosakata umum? Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Menulis' },
      { id: 'B', label: 'B', teks: 'Mencatat' },
      { id: 'C', label: 'C', teks: 'Membaca' },
    ],
    pembahasan: `Dalam teks pidato tentang keterampilan berbahasa, kata "Menulis" (1) dan "Membaca" (3) merupakan kosakata umum yang dipakai secara luas dalam berbagai konteks kegiatan literasi.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:07:00Z',
    updatedAt: '2026-02-02T09:07:00Z',
  },
  // BIND P2 8: PILGAN (Pidato - Makna Ungkapan "buah pena")
  {
    id: 'bind-p2-8',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-3',
    topik: 'Menjelaskan Makna Ungkapan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Apa makna ungkapan yang bercetak miring pada teks tersebut?',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'Tulisan yang hanya menceritakan pengalaman penulis.' },
      { label: 'B', teks: 'Karya tulis yang tercipta dari ide dan gagasan penulis.' },
      { label: 'C', teks: 'Latihan yang dilakukan untuk mengembangkan ide.' },
      { label: 'D', teks: 'Hasil pemikiran penulis yang beragam dan kreatif.' },
    ],
    pembahasan: `Ungkapan bercetak miring "buah pena" bermakna hasil karya tulis atau karangan yang diciptakan dari ide dan gagasan penulis (B).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:08:00Z',
    updatedAt: '2026-02-02T09:08:00Z',
  },
  // BIND P2 9: PILGAN (Pidato - Pernyataan Pendukung Kalimat)
  {
    id: 'bind-p2-9',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-3',
    topik: 'Menemukan Kalimat & Gagasan Pendukung',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Pernyataan manakah yang mendukung kalimat “Membaca berbagai bacaan dapat menambah wawasan dan memperkaya ide tulisan”?',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'Kegiatan membaca membantu kita menemukan inspirasi.' },
      { label: 'B', teks: 'Pengalaman sehari-hari bisa menambah ide yang beragam.' },
      { label: 'C', teks: 'Latihan dengan sungguh-sungguh dapat mengembangkan ide.' },
      { label: 'D', teks: 'Cerita tentang pengalaman di rumah dapat menjadi bahan tulisan.' },
    ],
    pembahasan: `Pada paragraf ketiga tepat setelah kalimat tersebut tertulis: "Membaca membantu kita menemukan informasi dan inspirasi dari pengalaman atau pemikiran orang lain." Jadi pernyataan pendukung yang tepat adalah A.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:09:00Z',
    updatedAt: '2026-02-02T09:09:00Z',
  },
  // BIND P2 10: PILGAN (Surat Pribadi - Makna Ungkapan "kejatuhan bulan")
  {
    id: 'bind-p2-10',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-4',
    topik: 'Menjelaskan Makna Ungkapan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Apa makna ungkapan yang bercetak tebal pada teks tersebut?',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'Martha menangis haru saat menerima piala lomba menulis cerpen.' },
      { label: 'B', teks: 'Martha merasa beruntung karena mendapat hadiah berupa ransel.' },
      { label: 'C', teks: 'Marta senang mendapat juara dua dalam lomba menulis cerpen.' },
      { label: 'D', teks: 'Martha bersemangat ingin segera membawa pulang hadiahnya.' },
    ],
    pembahasan: `Ungkapan bercetak tebal "kejatuhan bulan" bermakna mendapat keberuntungan besar atau rezeki yang tidak disangka-sangka. Dalam konteks surat, Martha merasa sangat beruntung memperoleh hadiah undian berupa ransel (B).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:10:00Z',
    updatedAt: '2026-02-02T09:10:00Z',
  },
  // BIND P2 11: MCMA (Surat Pribadi - Peristiwa yang Dialami Penulis)
  {
    id: 'bind-p2-11',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-4',
    topik: 'Pemahaman Tekstual Peristiwa dalam Teks',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: 'Peristiwa apa yang dialami oleh penulis surat berdasarkan teks tersebut? Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Martha mendapatkan hadiah undian berupa sebuah ransel.' },
      { id: 'B', label: 'B', teks: 'Martha mengajak sahabatnya untuk mengikuti lomba menulis.' },
      { id: 'C', label: 'C', teks: 'Martha mengikuti lomba menulis cerpen dan meraih juara dua.' },
    ],
    pembahasan: `Dalam suratnya, Martha menceritakan bahwa ia mengikuti lomba menulis cerpen dan meraih juara dua (C), serta memenangkan undian berhadiah sebuah ransel (A). Martha tidak mengajak Sindi ikut lomba menulis, melainkan berharap suatu saat bisa menulis cerita bersama.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:11:00Z',
    updatedAt: '2026-02-02T09:11:00Z',
  },
  // BIND P2 12: KATEGORI (Surat Pribadi - Nilai Keteladanan)
  {
    id: 'bind-p2-12',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-4',
    topik: 'Menilai Keteladanan Tokoh',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: 'Peristiwa manakah yang memiliki kesamaan nilai keteladanan dari pengirim surat? Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!',
    kategoriLabels: ['Sesuai', 'Tidak Sesuai'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'bp2-12-stmt-1',
        teks: 'Mikha mengajari adiknya menata perlengkapan belajar dengan sabar.',
        kunciJawaban: 'Tidak Sesuai',
      },
      {
        id: 'bp2-12-stmt-2',
        teks: 'Leo bersyukur puisi karyanya berhasil dimuat di Majalah Cendekia.',
        kunciJawaban: 'Sesuai',
      },
      {
        id: 'bp2-12-stmt-3',
        teks: 'Hendra mengerjakan laporan hasil wawancara dengan cermat.',
        kunciJawaban: 'Sesuai',
      },
    ],
    pembahasan: `Nilai keteladanan Martha dalam surat adalah rasa syukur atas keberhasilan ("Ucapan syukur kupanjatkan atas keberhasilan ini" -> cocok dengan sikap Leo) dan kecermatan dalam berkarya ("Setiap kata dipilih dengan cermat" -> cocok dengan sikap Hendra). Sementara mengajari adik dengan sabar tidak tampak pada peristiwa surat (Tidak Sesuai).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:12:00Z',
    updatedAt: '2026-02-02T09:12:00Z',
  },
  // BIND P2 13: PILGAN (Waspada Tanah Longsor - Bagan Alur Informasi)
  {
    id: 'bind-p2-13',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-5',
    topik: 'Menyusun Ikhtisar & Bagan Isi Teks',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: 'Bagan mana yang sesuai untuk menggambarkan informasi pada teks tersebut?',
    pilganKunci: 'C',
    pilganOptions: [
      {
        label: 'A',
        teks: 'Bagan A (Peristiwa tanah longsor → Tanda-tanda tanah longsor → Bahaya tanah longsor → Penanggulangan tanah longsor)',
        gambarUrl: '/assets/bind_tka_p2/q13_bagan_a.png',
      },
      {
        label: 'B',
        teks: 'Bagan B (Peristiwa tanah longsor → Bahaya tanah longsor → Tanda-tanda tanah longsor → Penanggulangan tanah longsor)',
        gambarUrl: '/assets/bind_tka_p2/q13_bagan_b.png',
      },
      {
        label: 'C',
        teks: 'Bagan C (Pengertian tanah longsor → Penyebab tanah longsor → Dampak tanah longsor → Pencegahan tanah longsor)',
        gambarUrl: '/assets/bind_tka_p2/q13_bagan_c.png',
      },
      {
        label: 'D',
        teks: 'Bagan D (Pengertian tanah longsor → Dampak tanah longsor → Penyebab tanah longsor → Pencegahan tanah longsor)',
        gambarUrl: '/assets/bind_tka_p2/q13_bagan_d.png',
      },
    ],
    pembahasan: `Teks "Waspada Tanah Longsor" disusun secara berurutan per paragraf: paragraf 1 membahas pengertian tanah longsor, paragraf 2 membahas penyebab tanah longsor, paragraf 3 membahas dampak tanah longsor, dan paragraf 4 membahas pencegahan tanah longsor. Urutan tersebut tergambar tepat pada Bagan C.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:13:00Z',
    updatedAt: '2026-02-02T09:13:00Z',
  },
  // BIND P2 14: PILGAN (Waspada Tanah Longsor - Latar Peristiwa)
  {
    id: 'bind-p2-14',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-5',
    topik: 'Menentukan Latar Peristiwa dalam Teks',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Di manakah latar peristiwa yang dibahas dalam teks tersebut?',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'Lereng bukit' },
      { label: 'B', teks: 'Rumah' },
      { label: 'C', teks: 'Sungai' },
      { label: 'D', teks: 'Sawah' },
    ],
    pembahasan: `Pada paragraf pertama dinyatakan secara jelas bahwa "Tanah longsor sering terjadi di lereng bukit atau gunung." Jadi latar peristiwa yang dibahas adalah lereng bukit (A).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:14:00Z',
    updatedAt: '2026-02-02T09:14:00Z',
  },
  // BIND P2 15: MCMA (Waspada Tanah Longsor - Kegiatan Pencegahan)
  {
    id: 'bind-p2-15',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-5',
    topik: 'Relevansi Isi Teks dengan Kehidupan Sehari-hari',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: 'Manakah kegiatan yang sesuai untuk mencegah peristiwa berdasarkan teks? Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.',
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Warga desa membiarkan lereng gundul agar air hujan cepat meresap.' },
      { id: 'B', label: 'B', teks: 'Indra menanam pohon di sekitar lereng untuk menjaga kestabilan tanah.' },
      { id: 'C', label: 'C', teks: 'Pak Sarji membuat terasering agar sawahnya tetap aman di lereng bukit.' },
    ],
    pembahasan: `Pada paragraf keempat disebutkan bahwa upaya pencegahan tanah longsor antara lain penanaman pohon (B) dan pembuatan terasering (C). Membiarkan lereng gundul justru mempercepat erosi dan pergerakan tanah.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:15:00Z',
    updatedAt: '2026-02-02T09:15:00Z',
  },
  // BIND P2 16: MCMA (Teks Prosedur Bunga Sepatu - Informasi Tersurat)
  {
    id: 'bind-p2-16',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-6',
    topik: 'Pemahaman Tekstual Teks Prosedur',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: 'Apa saja informasi yang ditemukan berdasarkan teks tersebut? Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Mahkota bunga dibuat dari lima bagian kertas lipat warna merah.' },
      { id: 'B', label: 'B', teks: 'Putik dibuat dengan menggulung kertas kuning membentuk rumbai.' },
      { id: 'C', label: 'C', teks: 'Tangkai, daun, dan kelopak bunga dibuat dari kertas lipat warna hijau.' },
    ],
    pembahasan: `Pada langkah ke-3, delapan bagian dipotong tiga dan lima bagian sisanya direkatkan menjadi mahkota bunga (A benar). Pada langkah ke-6 dan ke-7, tangkai, daun, dan kelopak dibuat dari kertas warna hijau (C benar). Putik dibuat dengan menggulung kertas kuning ukuran 3 cm × 8 cm, sedangkan rumbai dibuat dari kertas kuning 2 cm × 8 cm yang digunting lalu dililitkan di sekeliling putik (B kurang tepat).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:16:00Z',
    updatedAt: '2026-02-02T09:16:00Z',
  },
  // BIND P2 17: PILGAN (Teks Prosedur Bunga Sepatu - Perubahan Setelah Digunting)
  {
    id: 'bind-p2-17',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-6',
    topik: 'Memahami Hubungan Langkah dalam Teks Prosedur',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Perubahan apa yang terjadi pada kertas merah setelah ujung lipatan digunting?',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'Ujung kertas menyerupai daun.' },
      { label: 'B', teks: 'Kertas membentuk putik bunga.' },
      { label: 'C', teks: 'Kertas berubah menjadi bentuk lingkaran.' },
      { label: 'D', teks: 'Ujung lipatan menyerupai mahkota bunga.' },
    ],
    pembahasan: `Pada langkah ke-2 tertulis jelas: "Gunting ujung lipatan kertas membentuk lengkungan agar menyerupai mahkota bunga." Jadi jawabannya D.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:17:00Z',
    updatedAt: '2026-02-02T09:17:00Z',
  },
  // BIND P2 18: KATEGORI (Teks Prosedur Bunga Sepatu - Kesesuaian Peristiwa)
  {
    id: 'bind-p2-18',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-6',
    topik: 'Relevansi Teks Prosedur dengan Kehidupan Sehari-hari',
    tingkatKesulitan: 'mudah',
    modelSoal: 'kategori',
    teksSoal: 'Manakah peristiwa dalam kehidupan sehari-hari yang sesuai dengan teks tersebut? Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!',
    kategoriLabels: ['Sesuai', 'Tidak Sesuai'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'bp2-18-stmt-1',
        teks: 'Andi menanam bunga sepatu di taman sekolah menggunakan tanah dan pupuk.',
        kunciJawaban: 'Tidak Sesuai',
      },
      {
        id: 'bp2-18-stmt-2',
        teks: 'Nisa membuat bunga dari kertas dengan gunting dan lem sesuai langkah-langkah.',
        kunciJawaban: 'Sesuai',
      },
      {
        id: 'bp2-18-stmt-3',
        teks: 'Budi mewarnai gambar bunga sepatu di buku gambar menggunakan pensil warna.',
        kunciJawaban: 'Tidak Sesuai',
      },
    ],
    pembahasan: `Teks membahas cara membuat kerajinan bunga sepatu dari kertas lipat menggunakan gunting dan lem, sehingga peristiwa yang sesuai adalah kegiatan Nisa (Sesuai), sedangkan menanam bunga dan mewarnai gambar tidak sesuai isi teks prosedur tersebut.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:18:00Z',
    updatedAt: '2026-02-02T09:18:00Z',
  },
  // BIND P2 19: MCMA (Biomassa - Kesesuaian Informasi)
  {
    id: 'bind-p2-19',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-7',
    topik: 'Pemahaman Tekstual Teks Informatif',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: 'Informasi manakah yang sesuai berdasarkan teks tersebut? Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Biogas terbentuk dari fermentasi limbah organik oleh bakteri anaerob.' },
      { id: 'B', label: 'B', teks: 'Bioetanol merupakan energi terbarukan yang berasal dari bahan kimia.' },
      { id: 'C', label: 'C', teks: 'Biodiesel menghasilkan emisi gas buang lebih rendah dibandingkan solar.' },
    ],
    pembahasan: `Paragraf kedua menjelaskan bahwa biogas terbentuk dari fermentasi pupuk organik dan limbah oleh bakteri anaerob (A benar), serta emisi gas buangan biodiesel lebih rendah dibandingkan diesel atau solar (C benar). Bioetanol berasal dari karbohidrat/gula tanaman seperti sagu, jagung, tebu, dan ubi, bukan bahan kimia.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:19:00Z',
    updatedAt: '2026-02-02T09:19:00Z',
  },
  // BIND P2 20: PILGAN (Biomassa - Bagan Informasi Teks)
  {
    id: 'bind-p2-20',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-7',
    topik: 'Menyusun Ikhtisar & Bagan Isi Teks',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: 'Bagan mana yang sesuai untuk menggambarkan informasi pada teks tersebut?',
    pilganKunci: 'D',
    pilganOptions: [
      {
        label: 'A',
        teks: 'Bagan A (Pemanfaatan biomassa → Kelebihan biomassa → Jenis biomassa)',
        gambarUrl: '/assets/bind_tka_p2/q20_bagan_a.png',
      },
      {
        label: 'B',
        teks: 'Bagan B (Pemanfaatan biomassa → Jenis biomassa → Kelebihan biomassa)',
        gambarUrl: '/assets/bind_tka_p2/q20_bagan_b.png',
      },
      {
        label: 'C',
        teks: 'Bagan C (Pengertian biomassa → Manfaat biomassa → Jenis biomassa)',
        gambarUrl: '/assets/bind_tka_p2/q20_bagan_c.png',
      },
      {
        label: 'D',
        teks: 'Bagan D (Pengertian biomassa → Jenis biomassa → Manfaat biomassa)',
        gambarUrl: '/assets/bind_tka_p2/q20_bagan_d.png',
      },
    ],
    pembahasan: `Paragraf 1 menjelaskan pengertian biomassa, paragraf 2 menjelaskan tiga jenis biomassa (biodiesel, biogas, bioetanol), dan paragraf 3 menjelaskan manfaat biomassa bagi manusia dan lingkungan. Urutan tersebut sesuai dengan Bagan D.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:20:00Z',
    updatedAt: '2026-02-02T09:20:00Z',
  },
  // BIND P2 21: PILGAN (Biomassa - Ide Pokok Paragraf 1)
  {
    id: 'bind-p2-21',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-7',
    topik: 'Menentukan Ide Pokok Paragraf',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Apa ide pokok paragraf pertama teks tersebut?',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Pemanfaatan biomassa' },
      { label: 'B', teks: 'Kemajuan teknologi' },
      { label: 'C', teks: 'Pengertian biomassa' },
      { label: 'D', teks: 'Bahan organik' },
    ],
    pembahasan: `Kalimat utama paragraf pertama adalah "Biomassa merupakan bahan organik yang dapat dimanfaatkan sebagai sumber energi terbarukan", yang menjelaskan pengertian biomassa (C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:21:00Z',
    updatedAt: '2026-02-02T09:21:00Z',
  },
  // BIND P2 22: KATEGORI (Puisi Ruh Budaya Yogyakarta - Informasi Tersurat)
  {
    id: 'bind-p2-22',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-8',
    topik: 'Pemahaman Puisi & Informasi Tersurat',
    tingkatKesulitan: 'mudah',
    modelSoal: 'kategori',
    teksSoal: 'Apa saja informasi yang ditemukan berdasarkan teks tersebut? Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!',
    kategoriLabels: ['Sesuai', 'Tidak Sesuai'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'bp2-22-stmt-1',
        teks: 'Keraton digambarkan sebagai tempat yang memelihara nilai luhur budaya.',
        kunciJawaban: 'Sesuai',
      },
      {
        id: 'bp2-22-stmt-2',
        teks: 'Budaya Yogyakarta tak mudah hilang karena perkembangan zaman.',
        kunciJawaban: 'Sesuai',
      },
      {
        id: 'bp2-22-stmt-3',
        teks: 'Tarian digunakan sebagai sarana hiburan semata tanpa makna.',
        kunciJawaban: 'Tidak Sesuai',
      },
    ],
    pembahasan: `Baris "Di balik dinding keraton, nilai luhur tetap dipelihara" mendukung pernyataan 1 (Sesuai). Baris "tak lapuk oleh hujan, tak lekang oleh panas" dan "menembus batas ruang dan waktu" mendukung pernyataan 2 (Sesuai). Pernyataan 3 salah karena puisi menyebut tradisi dalam gerak dan tarian "sarat makna" dan "irama menjelma nasihat" (Tidak Sesuai).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:22:00Z',
    updatedAt: '2026-02-02T09:22:00Z',
  },
  // BIND P2 23: PILGAN (Puisi Ruh Budaya Yogyakarta - Nilai Puisi)
  {
    id: 'bind-p2-23',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-8',
    topik: 'Menemukan Nilai & Amanat Puisi',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: 'Apa nilai yang terkandung dalam teks tersebut?',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Kedisiplinan warga dalam menaati aturan keraton agar budaya tetap lestari.' },
      { label: 'B', teks: 'Kebersamaan masyarakat dalam mengembangkan kebudayaan melalui bangunan.' },
      { label: 'C', teks: 'Pelestarian budaya yang dijaga dan diwariskan agar tetap hidup sepanjang zaman.' },
      { label: 'D', teks: 'Penghargaan terhadap warisan leluhur yang dimanfaatkan sebagai hiburan semata.' },
    ],
    pembahasan: `Puisi "Ruh Budaya Yogyakarta" menekankan bagaimana nilai luhur, tradisi, kesantunan, tarian, dan pertunjukan dijaga dan diwariskan lintas generasi sehingga tetap hidup sepanjang zaman (C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:23:00Z',
    updatedAt: '2026-02-02T09:23:00Z',
  },
  // BIND P2 24: KATEGORI (Puisi Ruh Budaya Yogyakarta - Respons Emosional Pembaca)
  {
    id: 'bind-p2-24',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-8',
    topik: 'Apresiasi & Respons Emosional terhadap Puisi',
    tingkatKesulitan: 'mudah',
    modelSoal: 'kategori',
    teksSoal: 'Apa saja informasi yang ditemukan berdasarkan teks tersebut? Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!',
    kategoriLabels: ['Sesuai', 'Tidak Sesuai'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'bp2-24-stmt-1',
        teks: 'Saya merasa kecewa karena tradisi yang ada sudah jarang dilakukan.',
        kunciJawaban: 'Tidak Sesuai',
      },
      {
        id: 'bp2-24-stmt-2',
        teks: 'Saya merasa bangga karena budaya Yogyakarta dijaga dan dilestarikan.',
        kunciJawaban: 'Sesuai',
      },
      {
        id: 'bp2-24-stmt-3',
        teks: 'Saya merasa kagum karena tradisi diwariskan melalui tarian dan pertunjukan.',
        kunciJawaban: 'Sesuai',
      },
    ],
    pembahasan: `Puisi menggambarkan budaya Yogyakarta tetap terjaga dan hidup melalui anak-anak yang menari di pendopo serta warga yang menyemai budaya di setiap pertunjukan. Sikap apresiasi yang tepat adalah merasa bangga (Sesuai) dan kagum (Sesuai), bukan kecewa (Tidak Sesuai).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:24:00Z',
    updatedAt: '2026-02-02T09:24:00Z',
  },
  // BIND P2 25: KATEGORI (Bukan Jamu Biasa - Informasi Tersurat)
  {
    id: 'bind-p2-25',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-9',
    topik: 'Pemahaman Tekstual Cerita Anak',
    tingkatKesulitan: 'mudah',
    modelSoal: 'kategori',
    teksSoal: 'Apa saja informasi yang ditemukan berdasarkan teks tersebut? Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!',
    kategoriLabels: ['Sesuai', 'Tidak Sesuai'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'bp2-25-stmt-1',
        teks: 'Teman-teman Tinuk menolak jamu karena kemasannya kurang menarik.',
        kunciJawaban: 'Tidak Sesuai',
      },
      {
        id: 'bp2-25-stmt-2',
        teks: 'Tinuk mempromosikan jamu dengan cara menyebarkan selebaran.',
        kunciJawaban: 'Sesuai',
      },
      {
        id: 'bp2-25-stmt-3',
        teks: 'Tinuk menggunakan uang tabungannya untuk membeli bahan jamu.',
        kunciJawaban: 'Sesuai',
      },
    ],
    pembahasan: `Teman-teman Tinuk tidak menyukai jamu karena rasanya pahit, bukan karena kemasannya (Tidak Sesuai). Tinuk mempromosikannya dengan selebaran (Sesuai) dan rela memakai uang tabungannya untuk membeli bahan jamu (Sesuai).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:25:00Z',
    updatedAt: '2026-02-02T09:25:00Z',
  },
  // BIND P2 26: PILGAN (Bukan Jamu Biasa - Ringkasan Teks)
  {
    id: 'bind-p2-26',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-9',
    topik: 'Menyimpulkan & Meringkas Isi Cerita',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: 'Manakah ringkasan yang sesuai berdasarkan teks tersebut?',
    pilganKunci: 'A',
    pilganOptions: [
      {
        label: 'A',
        teks: 'Tinuk ingin memiliki sepeda sehingga ia menyisihkan uang sakunya untuk ditabung. Namun, uang sakunya terancam berkurang karena jamu buatan ibunya tidak diminati. Tinuk membantu membuat jamu baru yang lebih enak dan sehat. Usahanya berhasil. Tabungan Tinuk bertambah hingga ia akhirnya bisa membeli sepeda.',
      },
      {
        label: 'B',
        teks: 'Tinuk ingin memiliki sepeda sehingga ia rajin menabung. Ia membantu ibunya dengan menjual jamu kepada teman-temannya. Namun, jamu itu tidak disukai karena rasanya pahit. Ia kemudian berusaha membuat jamu dengan rasa berbeda. Banyak percobaan yang ia lakukan sehingga berhasil membuat jamu yang enak.',
      },
      {
        label: 'C',
        teks: 'Tinuk merasa kasihan kepada ibunya karena jamu tidak habis terjual. Ia menggunakan semua uang tabungannya untuk membeli bahan jamu. Ia dan ibunya berusaha membuat jamu yang lebih enak dan sehat. Jamu dikemas dengan botol plastik dan diberi label supaya lebih menarik.',
      },
      {
        label: 'D',
        teks: 'Tinuk dan ibunya membuat berbagai macam jamu dengan rasa berbeda. Mereka mengemas jamu dalam botol plastik dan menempelkan label. Tinuk menjual jamu itu dengan berkeliling kampung menggunakan sepeda. Usaha mereka berhasil sehingga banyak orang membeli jamu itu.',
      },
    ],
    pembahasan: `Ringkasan yang paling utuh mencakup seluruh alur cerita dari awal hingga akhir (keinginan membeli sepeda, kendala jamu tidak laku, berinovasi membuat jamu enak dan sehat, keberhasilan usaha, hingga terbelinya sepeda) terdapat pada pilihan A.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:26:00Z',
    updatedAt: '2026-02-02T09:26:00Z',
  },
  // BIND P2 27: PILGAN (Bukan Jamu Biasa - Respons Emosional)
  {
    id: 'bind-p2-27',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-9',
    topik: 'Refleksi Sikap & Pemecahan Masalah',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Bagaimana perasaanmu bila mengalami masalah seperti pada teks?',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Aku akan terus bersedih karena masalahnya sulit untuk diselesaikan.' },
      { label: 'B', teks: 'Aku akan marah karena keinginanku membeli sesuatu tidak terwujud.' },
      { label: 'C', teks: 'Aku akan tetap sabar dan mencari solusi untuk menyelesaikan masalah.' },
      { label: 'D', teks: 'Aku akan semangat menunggu orang lain membantuku menemukan ide.' },
    ],
    pembahasan: `Sikap teladan dari tokoh Tinuk ketika menghadapi masalah dan kegagalan berkali-kali adalah tetap sabar, tekun, dan kreatif mencari solusi (C).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:27:00Z',
    updatedAt: '2026-02-02T09:27:00Z',
  },
  // BIND P2 28: KATEGORI (Tori Si Pahlawan - Informasi Tersurat)
  {
    id: 'bind-p2-28',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-10',
    topik: 'Pemahaman Tekstual Cerita Fabel',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: 'Apa saja informasi yang ditemukan berdasarkan teks tersebut? Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!',
    kategoriLabels: ['Sesuai', 'Tidak Sesuai'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'bp2-28-stmt-1',
        teks: 'Tori terluka saat menyelamatkan teman-temannya dari serangan burung gagak.',
        kunciJawaban: 'Sesuai',
      },
      {
        id: 'bp2-28-stmt-2',
        teks: 'Tori ditolak oleh kepala suku karena perlombaan hanya untuk tonggeret jantan.',
        kunciJawaban: 'Sesuai',
      },
      {
        id: 'bp2-28-stmt-3',
        teks: 'Tori menjadi pahlawan karena berhasil membuktikan dirinya cepat dan kuat.',
        kunciJawaban: 'Tidak Sesuai',
      },
    ],
    pembahasan: `Pernyataan 1 dan 2 sesuai dengan isi teks (Tori ditolak karena lomba hanya untuk tonggeret jantan, dan terluka saat mengalihkan perhatian burung gagak demi teman-temannya). Pernyataan 3 Tidak Sesuai karena Tori dinyatakan sebagai pahlawan oleh kepala suku atas keberanian dan pengorbanannya menyelamatkan teman-temannya, bukan semata karena menang lomba cepat dan kuat.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:28:00Z',
    updatedAt: '2026-02-02T09:28:00Z',
  },
  // BIND P2 29: KATEGORI (Tori Si Pahlawan - Amanat Cerita)
  {
    id: 'bind-p2-29',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-10',
    topik: 'Menentukan Amanat Cerita',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: 'Apa amanat yang kamu dapatkan berdasarkan teks tersebut? Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!',
    kategoriLabels: ['Sesuai', 'Tidak Sesuai'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'bp2-29-stmt-1',
        teks: 'Kita seharusnya membantu teman yang kesusahan agar mendapat penghargaan.',
        kunciJawaban: 'Tidak Sesuai',
      },
      {
        id: 'bp2-29-stmt-2',
        teks: 'Kita sebaiknya pantang menyerah saat menghadapi kesulitan dan terus mencoba.',
        kunciJawaban: 'Sesuai',
      },
      {
        id: 'bp2-29-stmt-3',
        teks: 'Kita sebaiknya membuktikan diri lebih cepat dari orang lain supaya dihargai.',
        kunciJawaban: 'Tidak Sesuai',
      },
    ],
    pembahasan: `Amanat utama cerita Tori adalah sikap pantang menyerah saat menghadapi kesulitan dan terus mencoba dengan berani (Sesuai pada pernyataan 2). Menolong teman dilakukan dengan tulus tanpa pamrih penghargaan (pernyataan 1 Tidak Sesuai), dan bukan untuk pamer lebih cepat dari orang lain (pernyataan 3 Tidak Sesuai).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:29:00Z',
    updatedAt: '2026-02-02T09:29:00Z',
  },
  // BIND P2 30: PILGAN (Tori Si Pahlawan - Makna Ungkapan "sebelah mata")
  {
    id: 'bind-p2-30',
    mapelId: 'bahasa_indonesia',
    stimulusId: 'stm-bind-p2-10',
    topik: 'Menjelaskan Makna Ungkapan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: 'Apa makna ungkapan yang bercetak miring pada teks tersebut?',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'Meremehkan kemampuan orang lain.' },
      { label: 'B', teks: 'Memandang orang lain dengan salah satu mata.' },
      { label: 'C', teks: 'Memperhatikan dengan hati-hati sebelum menilai.' },
      { label: 'D', teks: 'Menilai kemampuan orang lain berdasarkan pengalaman.' },
    ],
    pembahasan: `Ungkapan bercetak miring "sebelah mata" dalam "memandangnya sebelah mata" bermakna menganggap remeh atau meremehkan kemampuan orang lain (A).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Dra. Siti Rahmawati',
    createdAt: '2026-02-02T09:30:00Z',
    updatedAt: '2026-02-02T09:30:00Z',
  },

  // ================= IPA / LITERASI SAINS TKA SD 2026 PAKET 4 (30 SOAL) =================
  // IPA 1: PILGAN (Struktur & Fungsi Mata)
  {
    id: 'ipa-1',
    mapelId: 'ipa',
    topik: 'Pancaindra & Bagian Mata',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Saat pelajaran IPAS berlangsung, pak guru menampilkan gambar sebagai berikut.

Setelah mencermati gambar tersebut, Edo diminta menyebutkan fungsi bagian yang ditunjuk huruf X.
Jawaban Edo yang tepat adalah ....`,
    gambarUrl: '/assets/ipas_tka_2026/q01_mata.png',
    gambarAlt: 'Diagram bagian mata dengan panah huruf X menunjuk pupil',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'memberikan warna pada mata dan mengontrol pupil' },
      { label: 'B', teks: 'menangkap cahaya dan mengubah cahaya menjadi sinyal listrik' },
      { label: 'C', teks: 'sebagai lubang masuknya cahaya dan mengatur banyak sedikitnya cahaya' },
      { label: 'D', teks: 'memfokuskan cahaya dan membiaskan cahaya agar jatuh tepat di retina' },
    ],
    pembahasan: `Bagian yang ditunjuk huruf X adalah pupil. Pupil berfungsi sebagai lubang tempat masuknya cahaya sekaligus membantu mengatur banyak sedikitnya cahaya yang masuk ke mata. Jadi jawaban yang tepat adalah C.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:01:00Z',
    updatedAt: '2026-02-01T10:01:00Z',
  },
  // IPA 2: KATEGORI (Struktur & Fungsi Telinga)
  {
    id: 'ipa-2',
    mapelId: 'ipa',
    topik: 'Pancaindra & Bagian Telinga',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Perhatikan gambar berikut!

Berdasarkan gambar tersebut, tentukan Benar atau Salah pada pernyataan berikut!`,
    gambarUrl: '/assets/ipas_tka_2026/q02_telinga.png',
    gambarAlt: 'Diagram bagian telinga dengan label huruf P, Q, dan R',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'ipa2-stmt-1',
        teks: 'Bagian yang ditunjuk huruf Q merupakan koklea yang berfungsi untuk mengubah getaran menjadi sinyal listrik.',
        kunciJawaban: 'Benar',
      },
      {
        id: 'ipa2-stmt-2',
        teks: 'Mengumpulkan dan mengarahkan bunyi agar masuk ke lubang telinga merupakan fungsi dari bagian yang ditunjuk huruf P.',
        kunciJawaban: 'Benar',
      },
      {
        id: 'ipa2-stmt-3',
        teks: 'Bagian yang ditunjuk huruf R merupakan saraf yang berfungsi untuk menangkap getaran.',
        kunciJawaban: 'Salah',
      },
    ],
    pembahasan: `Huruf P adalah daun telinga (mengumpulkan dan mengarahkan gelombang bunyi), huruf Q adalah koklea/rumah siput (mengubah getaran bunyi menjadi impuls/sinyal listrik ke saraf pendengaran), sedangkan huruf R adalah saluran setengah lingkaran yang berperan menjaga keseimbangan tubuh (bukan menangkap getaran). Kunci: Benar, Benar, Salah.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:02:00Z',
    updatedAt: '2026-02-01T10:02:00Z',
  },
  // IPA 3: PILGAN (Fungsi Pancaindra)
  {
    id: 'ipa-3',
    mapelId: 'ipa',
    topik: 'Fungsi Pancaindra Manusia',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Ibu menyimpan gula, garam, dan kopi pada wadah sebagai berikut.

Suatu hari, Ibu meminta Lani mengambil sesendok gula dari wadah tersebut. Agar dapat membedakan isi wadah tersebut, Lani memanfaatkan fungsi pancaindra miliknya.
Fungsi pancaindra yang dimaksud adalah ....`,
    gambarUrl: '/assets/ipas_tka_2026/q03_wadah.png',
    gambarAlt: 'Tiga buah wadah tertutup berwarna hitam tanpa label berisi gula, garam, dan kopi',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'pendengaran dan penglihatan' },
      { label: 'B', teks: 'peraba dan pendengaran' },
      { label: 'C', teks: 'penglihatan dan pengecap' },
      { label: 'D', teks: 'pengecap dan peraba' },
    ],
    pembahasan: `Wadah tertutup tanpa label membuat Lani harus melihat bentuk serta warna butiran gula, garam, dan kopi (indra penglihatan/mata), lalu mencicipi mana yang terasa manis (indra pengecap/lidah) agar gula dan garam tidak tertukar.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:03:00Z',
    updatedAt: '2026-02-01T10:03:00Z',
  },
  // IPA 4: PILGAN (Gangguan Penglihatan & Lensa)
  {
    id: 'ipa-4',
    mapelId: 'ipa',
    topik: 'Gangguan Penglihatan & Lensa Kacamata',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar berikut!

Kedua gambar tersebut menunjukkan gangguan penglihatan yang dapat diatasi dengan bantuan lensa tambahan. Lensa yang tepat untuk mengatasi gangguan penglihatan gambar 1 dan 2 berturut-turut adalah ....`,
    gambarUrl: '/assets/ipas_tka_2026/q04_mata_lensa.png',
    gambarAlt: 'Diagram pembiasan cahaya mata nomor 1 (fokus di belakang retina) dan nomor 2 (fokus di depan retina)',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'cembung dan cekung' },
      { label: 'B', teks: 'cekung dan cembung' },
      { label: 'C', teks: 'ganda dan cekung' },
      { label: 'D', teks: 'silindris dan cembung' },
    ],
    pembahasan: `Gambar 1 memperlihatkan bayangan jatuh di belakang retina (rabun dekat / hipermetropi), sehingga dibantu dengan lensa cembung (+). Gambar 2 memperlihatkan bayangan jatuh di depan retina (rabun jauh / miopi), sehingga dibantu dengan lensa cekung (-). Jawaban tepat adalah A.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:04:00Z',
    updatedAt: '2026-02-01T10:04:00Z',
  },
  // IPA 5: KATEGORI (Daur Hidup Hewan)
  {
    id: 'ipa-5',
    mapelId: 'ipa',
    topik: 'Daur Hidup & Metamorfosis Hewan',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Setiap hewan memiliki daur hidup yang berbeda, ada yang sempurna maupun tidak sempurna. Demikian juga laron, ia juga mengalami daur hidup.
Tentukan Benar atau Salah pada pernyataan berikut berdasarkan daur hidup laron!`,
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'ipa5-stmt-1',
        teks: 'nyamuk, ngengat, katak, lalat, dan kupu-kupu memiliki daur hidup yang berbeda dengan laron',
        kunciJawaban: 'Benar',
      },
      {
        id: 'ipa5-stmt-2',
        teks: 'capung, kecoak, jangkrik, belalang, dan tungau memiliki kesamaan daur hidup dengan laron',
        kunciJawaban: 'Benar',
      },
      {
        id: 'ipa5-stmt-3',
        teks: 'rayap, kumbang, semut, dan lebah memiliki kesamaan daur hidup dengan laron',
        kunciJawaban: 'Salah',
      },
    ],
    pembahasan: `Laron (rayap dewasa bersayap) mengalami metamorfosis tidak sempurna.
• Pernyataan 1 (Benar): Nyamuk, ngengat, katak, lalat, dan kupu-kupu mengalami metamorfosis sempurna (berbeda dengan laron).
• Pernyataan 2 (Benar): Capung, kecoak, jangkrik, belalang, dan tungau mengalami metamorfosis tidak sempurna (sama seperti laron).
• Pernyataan 3 (Salah): Kumbang, semut, dan lebah mengalami metamorfosis sempurna (berbeda dengan laron).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Siti Rahmawati, S.Pd.',
    createdAt: '2026-02-01T10:05:00Z',
    updatedAt: '2026-02-01T10:05:00Z',
  },
  // IPA 6: MCMA (Metamorfosis & Tanpa Metamorfosis)
  {
    id: 'ipa-6',
    mapelId: 'ipa',
    topik: 'Daur Hidup & Metamorfosis Hewan',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: `Perhatikan daftar nama hewan berikut!
I. ikan
II. burung
III. ngengat
IV. kumbang
V. cicak
VI. semut

Pilihlah pernyataan yang sesuai dengan daur hidup hewan pada daftar tersebut! (Jawaban benar lebih dari satu)`,
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'hewan nomor II, IV, dan V mengalami metamorfosis' },
      { id: 'B', label: 'B', teks: 'hewan nomor I, II, dan V tanpa mengalami metamorfosis' },
      { id: 'C', label: 'C', teks: 'hewan nomor III, IV, dan VI mengalami metamorfosis sempurna' },
    ],
    pembahasan: `• Ikan (I), burung (II), dan cicak (V) tidak mengalami metamorfosis, sehingga pernyataan A salah dan pernyataan B benar.
• Ngengat (III), kumbang (IV), dan semut (VI) mengalami metamorfosis sempurna (telur–larva–pupa–imago), sehingga pernyataan C benar.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Siti Rahmawati, S.Pd.',
    createdAt: '2026-02-01T10:06:00Z',
    updatedAt: '2026-02-01T10:06:00Z',
  },
  // IPA 7: PILGAN (Pelestarian Lingkungan & Pencegahan Erosi)
  {
    id: 'ipa-7',
    mapelId: 'ipa',
    topik: 'Pelestarian Lingkungan & Pencegahan Erosi',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Manusia melakukan kegiatan-kegiatan untuk melestarikan lingkungan. Beberapa contohnya sebagai berikut:
I. menanam pohon di lahan gundul
II. menggunakan transportasi umum untuk bepergian
III. menanam tumbuhan mangrove di pesisir pantai
IV. membuang sampah pada tempatnya
V. membuat sengkedan di lereng pegunungan
VI. menggunakan pupuk anorganik dengan takaran yang tepat

Upaya manusia yang tepat untuk mencegah pengikisan tanah ditunjukkan nomor ....`,
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'I, III, dan V' },
      { label: 'B', teks: 'I, II, dan IV' },
      { label: 'C', teks: 'II, IV, dan VI' },
      { label: 'D', teks: 'III, V, dan VI' },
    ],
    pembahasan: `Pencegahan pengikisan tanah (erosi dan abrasi) dilakukan dengan menanam pohon di lahan gundul (I), menanam bakau/mangrove di pesisir pantai untuk menahan abrasi (III), dan membuat terasering/sengkedan di lereng pegunungan (V). Jadi jawabannya A (I, III, dan V).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:07:00Z',
    updatedAt: '2026-02-01T10:07:00Z',
  },
  // IPA 8: MCMA (Sumber Daya Alam & Swasembada Pangan)
  {
    id: 'ipa-8',
    mapelId: 'ipa',
    topik: 'Sumber Daya Alam Pangan',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: `Perhatikan poster berikut!

Sumber daya alam yang mendukung tercapainya program tersebut harus dikelola secara lebih baik dan optimal.
Pilihlah sumber daya alam yang dapat mendukung program sesuai poster tersebut! (Jawaban benar lebih dari satu)`,
    gambarUrl: '/assets/ipas_tka_2026/q08_swasembada.png',
    gambarAlt: 'Poster Swasembada Pangan tentang ketahanan dan kemandirian pangan nasional',
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'padi, randu, gandum, jagung, dan kentang' },
      { id: 'B', label: 'B', teks: 'daging, telur, ikan, keju, dan susu' },
      { id: 'C', label: 'C', teks: 'biji cokelat, kacang tanah, alpukat, dan kelapa' },
    ],
    pembahasan: `Poster membahas program Swasembada Pangan (bahan makanan).
• Opsi A salah karena terdapat randu (serat kapuk untuk bahan sandang/kasur, bukan bahan pangan).
• Opsi B dan C seluruhnya merupakan sumber bahan pangan nabati maupun hewani.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:08:00Z',
    updatedAt: '2026-02-01T10:08:00Z',
  },
  // IPA 9: MCMA (Pengelolaan Sampah)
  {
    id: 'ipa-9',
    mapelId: 'ipa',
    topik: 'Pengelolaan Sampah & Pencemaran Lingkungan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'mcma',
    teksSoal: `Permasalahan sampah masih belum teratasi dengan baik. Masih banyak orang yang membuang sampah sembarangan sehingga banyak dijumpai tumpukan sampah berserakan. Hal ini akan berdampak munculnya bau busuk dan banyak lalat.
Upaya apa saja yang dapat dilakukan untuk mencegah masalah tersebut? (Jawaban benar lebih dari satu)`,
    mcmaKunci: ['A', 'B'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Mengolah sampah organik untuk dijadikan kompos.' },
      { id: 'B', label: 'B', teks: 'Melakukan daur ulang sampah-sampah anorganik.' },
      { id: 'C', label: 'C', teks: 'Menambah jumlah bak penampungan sampah.' },
    ],
    pembahasan: `Mengolah sampah organik menjadi kompos dan mendaur ulang sampah anorganik mengurangi timbunan sampah dari sumbernya sehingga tidak menumpuk, membusuk, dan mengundang lalat. Sekadar menambah bak penampungan tanpa pengelolaan tidak menyelesaikan penumpukan maupun bau sampah.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:09:00Z',
    updatedAt: '2026-02-01T10:09:00Z',
  },
  // IPA 10: PILGAN (Mekanisme Pernapasan Manusia)
  {
    id: 'ipa-10',
    mapelId: 'ipa',
    topik: 'Sistem Pernapasan Manusia',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Manusia bernapas untuk memenuhi kebutuhan oksigen. Pada saat menarik napas, volume rongga dada meningkat dan menyebabkan penurunan tekanan udara di paru-paru sehingga udara masuk. Peristiwa ini terjadi karena ....`,
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'otot perut berelaksasi' },
      { label: 'B', teks: 'otot sekitar rusuk berkontraksi' },
      { label: 'C', teks: 'diafragma berkontraksi dan melengkung ke bawah' },
      { label: 'D', teks: 'diafragma berelaksasi dan melengkung ke atas' },
    ],
    pembahasan: `Saat menarik napas (inspirasi), otot antartulang rusuk (sekitar rusuk) berkontraksi sehingga tulang rusuk terangkat dan rongga dada membesar, bersamaan dengan diafragma berkontraksi dan mendatar. Karena volume rongga dada membesar, tekanan udara di paru-paru mengecil sehingga udara luar masuk. Jawaban tepat adalah B.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:10:00Z',
    updatedAt: '2026-02-01T10:10:00Z',
  },
  // IPA 11: KATEGORI (Sistem Pencernaan Manusia)
  {
    id: 'ipa-11',
    mapelId: 'ipa',
    topik: 'Sistem Pencernaan Manusia',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Proses pencernaan makanan manusia terdiri atas pencernaan mekanik dan kimia. Proses tersebut melibatkan organ seperti ditunjukkan pada gambar berikut.

Tentukan Benar atau Salah pernyataan berikut tentang proses pencernaan yang terjadi pada organ yang ditunjuk!`,
    gambarUrl: '/assets/ipas_tka_2026/q11_pencernaan.png',
    gambarAlt: 'Diagram sistem pencernaan manusia dengan label huruf K pada kerongkongan dan L pada usus halus',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'ipa11-stmt-1',
        teks: '(K) Proses pencernaan secara mekanik dengan bantuan dinding kerongkongan, (L) Enzim tripsin memecah protein menjadi asam amino',
        kunciJawaban: 'Benar',
      },
      {
        id: 'ipa11-stmt-2',
        teks: '(K) Gerak peristaltik mendorong makanan dari mulut ke lambung, (L) Enzim lipase mengubah lemak menjadi asam lemak',
        kunciJawaban: 'Benar',
      },
      {
        id: 'ipa11-stmt-3',
        teks: '(K) Proses pencernaan secara mekanik dan kimia, (L) membunuh kuman bibit penyakit.',
        kunciJawaban: 'Salah',
      },
    ],
    pembahasan: `Huruf K adalah kerongkongan yang melakukan gerak peristaltik secara mekanik untuk mendorong makanan menuju lambung (tidak ada pencernaan kimiawi di kerongkongan). Huruf L adalah usus halus tempat pencernaan kimiawi menggunakan enzim tripsin (protein menjadi asam amino) dan lipase (lemak menjadi asam lemak), sedangkan fungsi membunuh kuman oleh HCl terjadi di lambung. Kunci: Benar, Benar, Salah.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:11:00Z',
    updatedAt: '2026-02-01T10:11:00Z',
  },
  // IPA 12: MCMA (Sistem Peredaran Darah Manusia)
  {
    id: 'ipa-12',
    mapelId: 'ipa',
    topik: 'Sistem Peredaran Darah Manusia',
    tingkatKesulitan: 'sulit',
    modelSoal: 'mcma',
    teksSoal: `Perhatikan skema sistem peredaran darah manusia pada gambar berikut!
Pilihlah penjelasan yang benar dan sesuai dengan skema aliran darah tersebut! (Jawaban benar lebih dari satu)`,
    gambarUrl: '/assets/ipas_tka_2026/q12_peredaran_darah.png',
    gambarAlt: 'Skema sistem peredaran darah manusia dengan nomor 1 hingga 8',
    mcmaKunci: ['A', 'B'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      {
        id: 'A',
        label: 'A',
        teks: '1 – 2 – 7 darah mengandung oksigen mengalir dari serambi kiri ke bilik kiri kemudian melalui aorta menuju ke seluruh tubuh',
      },
      {
        id: 'B',
        label: 'B',
        teks: '8 – 3 – 4 darah kaya karbondioksida mengalir dari seluruh tubuh melalui vena cava menuju ke serambi kanan kemudian ke bilik kanan',
      },
      {
        id: 'C',
        label: 'C',
        teks: '4 – 5 – 6 darah kotor mengalir dari serambi kanan melalui vena pulmonalis menuju ke serambi kiri kemudian ke bilik kiri',
      },
    ],
    pembahasan: `• 1 – 2 – 7 (Benar): Darah bersih kaya oksigen mengalir dari serambi kiri (1) ke bilik kiri (2) lalu dipompa melalui aorta (7) ke seluruh tubuh.
• 8 – 3 – 4 (Benar): Darah kaya CO2 dari seluruh tubuh masuk melalui vena cava (8) ke serambi kanan (3) lalu ke bilik kanan (4).
• 4 – 5 – 6 (Salah): Dari bilik kanan (4), darah kotor dipompa melalui arteri pulmonalis (5) ke paru-paru bukan langsung lewat vena pulmonalis dari serambi kanan.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:12:00Z',
    updatedAt: '2026-02-01T10:12:00Z',
  },
  // IPA 13: KATEGORI (Gangguan Kesehatan & Pencegahannya)
  {
    id: 'ipa-13',
    mapelId: 'ipa',
    topik: 'Gangguan Kesehatan & Cara Pencegahannya',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Dita akan memasangkan gejala gangguan kesehatan dan upaya menjaganya seperti tabel berikut.

Manakah pasangan gejala dan upaya menjaga kesehatan yang tepat? Tentukan Benar atau Salah untuk setiap pasangan berikut!`,
    gambarUrl: '/assets/ipas_tka_2026/q13_tabel_gejala.png',
    gambarAlt: 'Tabel pasangan gejala gangguan kesehatan nomor 1-4 dan upaya menjaga kesehatan huruf K-N',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'ipa13-stmt-1', teks: '1 – N dan 2 – M', kunciJawaban: 'Salah' },
      { id: 'ipa13-stmt-2', teks: '1 – M dan 3 – L', kunciJawaban: 'Benar' },
      { id: 'ipa13-stmt-3', teks: '2 – K dan 4 – N', kunciJawaban: 'Benar' },
    ],
    pembahasan: `Identifikasi gejala & pencegahan:
• Gejala 1 (asma/sesak napas) cocok dengan M (hindari asap rokok, polusi, debu).
• Gejala 2 (asam lambung/GERD) cocok dengan K (batasi makanan berlemak, pedas, asam, kafein).
• Gejala 3 (anemia/pusing pucat) cocok dengan L (makanan kaya zat besi).
• Gejala 4 (diabetes) cocok dengan N (kurangi glukosa).
Maka pasangan 1–N dan 2–M Salah, sedangkan 1–M & 3–L serta 2–K & 4–N Benar.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Siti Rahmawati, S.Pd.',
    createdAt: '2026-02-01T10:13:00Z',
    updatedAt: '2026-02-01T10:13:00Z',
  },
  // IPA 14: PILGAN (Jenis-Jenis Otot Manusia)
  {
    id: 'ipa-14',
    mapelId: 'ipa',
    topik: 'Sistem Gerak & Jenis Otot',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar berikut!

Bagian tubuh yang memiliki otot seperti gambar P dan Q secara berurutan adalah ....`,
    gambarUrl: '/assets/ipas_tka_2026/q14_otot.png',
    gambarAlt: 'Gambar struktur otot lurik (P) dan otot jantung bercabang (Q)',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'usus dan rahang' },
      { label: 'B', teks: 'betis dan jantung' },
      { label: 'C', teks: 'jantung dan paru-paru' },
      { label: 'D', teks: 'lambung dan jantung' },
    ],
    pembahasan: `Gambar P adalah otot lurik/rangka yang silindris memanjang tanpa cabang dan menempel pada rangka tubuh seperti betis, lengan, dan paha. Gambar Q adalah otot jantung yang bercabang-cabang dan hanya terdapat pada jantung. Maka jawaban berurutan yang tepat adalah B (betis dan jantung).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:14:00Z',
    updatedAt: '2026-02-01T10:14:00Z',
  },
  // IPA 15: MCMA (Jenis & Arah Gerak Sendi)
  {
    id: 'ipa-15',
    mapelId: 'ipa',
    topik: 'Sistem Gerak & Sendi Manusia',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: `Perhatikan gambar berikut!

Bagaimanakah gerakan masing-masing sendi yang ditunjuk? Pilihlah jawaban yang benar! (Jawaban benar lebih dari satu)`,
    gambarUrl: '/assets/ipas_tka_2026/q15_sendi.png',
    gambarAlt: 'Tiga gambar sendi manusia berlabel X, Y, dan Z',
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Sendi X memiliki gerakan dua arah' },
      { id: 'B', label: 'B', teks: 'Sendi Y memiliki gerakan satu arah' },
      { id: 'C', label: 'C', teks: 'Sendi Z memiliki gerakan berbagai arah' },
    ],
    pembahasan: `Sendi X dan Y merupakan sendi engsel yang hanya dapat digerakkan ke satu arah, sehingga pernyataan A salah dan B benar. Sendi Z merupakan sendi peluru (pada bahu) yang memungkinkan gerakan bebas ke segala/berbagai arah (C benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:15:00Z',
    updatedAt: '2026-02-01T10:15:00Z',
  },
  // IPA 16: PILGAN (Rantai Makanan & Keseimbangan Ekosistem)
  {
    id: 'ipa-16',
    mapelId: 'ipa',
    topik: 'Rantai Makanan & Ekosistem Sawah',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Padi, burung elang, tikus, dan ular sawah merupakan makhluk hidup yang ada di sawah. Makhluk hidup tersebut membentuk rantai makanan. Suatu hari, kawanan burung pipit datang ke ekosistem tersebut dalam jumlah yang banyak. Sehingga terjadi kompetisi antara burung pipit dan salah satu hewan.
Hal yang akan terjadi pada ekosistem tersebut adalah ....`,
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'populasi padi meningkat' },
      { label: 'B', teks: 'populasi tikus meningkat' },
      { label: 'C', teks: 'populasi ular sawah menurun' },
      { label: 'D', teks: 'populasi burung elang meningkat' },
    ],
    pembahasan: `Rantai makanan di sawah: padi → tikus → ular sawah → burung elang. Ketika kawanan burung pipit datang dalam jumlah banyak, burung pipit memakan padi (berkompetisi dengan tikus) dan juga menjadi sumber mangsa tambahan bagi ular sawah/elang. Akibatnya padi dan tikus menurun, sedangkan makanan bagi ular sawah dan burung elang bertambah sehingga populasi ular sawah dan burung elang meningkat. Jawaban yang tepat adalah D.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:16:00Z',
    updatedAt: '2026-02-01T10:16:00Z',
  },
  // IPA 17: MCMA (Simbiosis & Interaksi Makhluk Hidup)
  {
    id: 'ipa-17',
    mapelId: 'ipa',
    topik: 'Interaksi Antarmakhluk Hidup (Simbiosis)',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: `Hutan merupakan tempat hidup dan interaksi berbagai makhluk hidup. Misalnya, ada tumbuhan anggrek yang menempel di pohon inangnya.
Interaksi manakah yang memiliki kesamaan dengan interaksi makhluk hidup pada ilustrasi tersebut? (Jawaban benar lebih dari satu)`,
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Bunga raflesia yang menempel pada tanaman inangnya.' },
      { id: 'B', label: 'B', teks: 'Tumbuhan sirih yang melekat di tanaman lain.' },
      { id: 'C', label: 'C', teks: 'Tumbuhan vanili yang menempel pada pohon kelor.' },
    ],
    pembahasan: `Anggrek menempel pada pohon inang merupakan simbiosis komensalisme (satu untung mendapat tempat hidup, inang tidak dirugikan).
• Bunga raflesia pada inangnya adalah parasitisme (A salah).
• Tumbuhan sirih melekat pada tanaman lain (B) dan vanili menempel pada pohon kelor (C) keduanya merambat untuk mendapat cahaya matahari tanpa menyerap makanan inangnya (simbiosis komensalisme).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Siti Rahmawati, S.Pd.',
    createdAt: '2026-02-01T10:17:00Z',
    updatedAt: '2026-02-01T10:17:00Z',
  },
  // IPA 18: PILGAN (Adaptasi Hewan)
  {
    id: 'ipa-18',
    mapelId: 'ipa',
    topik: 'Adaptasi Hewan Melindungi Diri',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Setiap makhluk hidup memiliki kemampuan adaptasi seperti beberapa hewan berikut.

Kelompok hewan yang memiliki kesamaan adaptasi ditunjukkan nomor ....`,
    gambarUrl: '/assets/ipas_tka_2026/q18_adaptasi_hewan.png',
    gambarAlt: 'Tabel empat kelompok hewan (Kelompok I sampai Kelompok IV) beserta foto tiap hewan',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'I dan II' },
      { label: 'B', teks: 'I dan III' },
      { label: 'C', teks: 'II dan III' },
      { label: 'D', teks: 'III dan IV' },
    ],
    pembahasan: `• Kelompok I (cumi-cumi, bunglon, gurita) memiliki kesamaan adaptasi pengelabuan musuh secara visual/cairan tinta (mimikri/tinta).
• Kelompok III (sigung, tikus celurut, walang sangit) memiliki kesamaan adaptasi mengeluarkan bau menyengat/tidak sedap untuk mengusir musuh.
Keduanya merupakan adaptasi tingkah laku/fisiologi yang seragam pada masing-masing kelompok, sedangkan Kelompok II dan IV tidak sama seluruh anggotanya. Jadi jawabannya B (I dan III).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Siti Rahmawati, S.Pd.',
    createdAt: '2026-02-01T10:18:00Z',
    updatedAt: '2026-02-01T10:18:00Z',
  },
  // IPA 19: PILGAN (Pasangan Makhluk Hidup & Cara Adaptasinya)
  {
    id: 'ipa-19',
    mapelId: 'ipa',
    topik: 'Adaptasi Tumbuhan & Hewan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Edo mengerjakan tugas memasangkan makhluk hidup dengan cara adaptasinya seperti gambar berikut.

Hasil tugas Edo yang tepat ditunjukkan nomor ....`,
    gambarUrl: '/assets/ipas_tka_2026/q19_jodoh_adaptasi.png',
    gambarAlt: 'Diagram panah memasangkan (i) salak, (ii) landak semut, (iii) venus flytrap, dan (iv) gajah dengan cara adaptasinya',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: '(i) dan (ii)' },
      { label: 'B', teks: '(i) dan (iii)' },
      { label: 'C', teks: '(ii) dan (iv)' },
      { label: 'D', teks: '(iii) dan (iv)' },
    ],
    pembahasan: `(i) Salak memiliki duri tajam untuk melindungi diri (Tepat).
(ii) Landak semut memiliki lidah panjang yang lengket untuk menangkap semut/rayap (Tepat).
(iii) Venus flytrap menarik serangga dengan nektar/aroma manis, bukan bau feromon (Tidak Tepat).
(iv) Gajah menggunakan belalai dan gadingnya, bukan mengeluarkan bau khas (Tidak Tepat).
Jadi jawaban yang tepat adalah A ((i) dan (ii)).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Siti Rahmawati, S.Pd.',
    createdAt: '2026-02-01T10:19:00Z',
    updatedAt: '2026-02-01T10:19:00Z',
  },
  // IPA 20: PILGAN (Perubahan Wujud Menyublim)
  {
    id: 'ipa-20',
    mapelId: 'ipa',
    topik: 'Perubahan Wujud Benda',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Murid kelas VI SD Sembada melaksanakan pentas seni. Panggung pentas seni semakin menarik dengan adanya pemanfaatan benda seperti gambar berikut.

Peristiwa perubahan wujud yang memiliki kesamaan dengan pemanfaatan benda pada gambar adalah ....`,
    gambarUrl: '/assets/ipas_tka_2026/q20_pentas_seni.png',
    gambarAlt: 'Panggung Pentas Seni SD Sembada dengan efek kabut putih dari es kering (dry ice)',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'pembentukan salju di awan' },
      { label: 'B', teks: 'membuat agar-agar pada berbagai cetakan' },
      { label: 'C', teks: 'menorehkan lilin pada kain' },
      { label: 'D', teks: 'kapur barus diletakkan di lemari lama-lama mengecil' },
    ],
    pembahasan: `Kabut panggung dibuat menggunakan es kering (dry ice) yang mengalami perubahan wujud dari padat langsung menjadi gas (menyublim). Peristiwa lain yang sama-sama merupakan proses menyublim adalah kapur barus di lemari yang perlahan mengecil dan habis (opsi D).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:20:00Z',
    updatedAt: '2026-02-01T10:20:00Z',
  },
  // IPA 21: KATEGORI (Bagan Perubahan Wujud Benda)
  {
    id: 'ipa-21',
    mapelId: 'ipa',
    topik: 'Perubahan Wujud Benda & Kalor',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Barka melakukan percobaan dan mengamati perubahan wujud untuk mengerjakan soal sesuai pada bagan berikut.

Tentukan Benar atau Salah penjelasan tentang percobaan tersebut!`,
    gambarUrl: '/assets/ipas_tka_2026/q21_perubahan_wujud.png',
    gambarAlt: 'Bagan segitiga perubahan wujud antara PADAT, GAS, dan CAIR bernomor 1 sampai 6',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'ipa21-stmt-1',
        teks: 'Perubahan wujud pada nomor 3 merupakan proses menyublim.',
        kunciJawaban: 'Benar',
      },
      {
        id: 'ipa21-stmt-2',
        teks: 'Proses perubahan wujud pada nomor 5 memerlukan kalor',
        kunciJawaban: 'Benar',
      },
      {
        id: 'ipa21-stmt-3',
        teks: 'Contoh proses pada nomor 1, yaitu proses pembuatan gula aren',
        kunciJawaban: 'Salah',
      },
    ],
    pembahasan: `• Nomor 3 (Padat → Gas) adalah menyublim (Benar).
• Nomor 5 (Padat → Cair) adalah mencair yang memerlukan/menyerap kalor (Benar).
• Nomor 1 (Gas → Cair) adalah mengembun, sedangkan pembuatan gula aren merupakan pembekuan (Cair → Padat, nomor 2), sehingga pernyataan 3 Salah.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:21:00Z',
    updatedAt: '2026-02-01T10:21:00Z',
  },
  // IPA 22: PILGAN (Energi Alternatif)
  {
    id: 'ipa-22',
    mapelId: 'ipa',
    topik: 'Sumber Energi Alternatif',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Edo sedang asyik menonton liputan di televisi seperti terlihat pada gambar.

Energi alternatif yang dimanfaatkan adalah ....`,
    gambarUrl: '/assets/ipas_tka_2026/q22_energi_angin.png',
    gambarAlt: 'Edo menonton televisi yang menampilkan kincir angin pembangkit listrik di pesisir pantai',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'air' },
      { label: 'B', teks: 'angin' },
      { label: 'C', teks: 'nuklir' },
      { label: 'D', teks: 'matahari' },
    ],
    pembahasan: `Layar televisi memperlihatkan turbin angin (Pembangkit Listrik Tenaga Bayu/Angin) di daerah pesisir pantai yang mengubah energi gerak angin menjadi energi listrik. Jadi energi alternatif yang dimanfaatkan adalah angin (B).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:22:00Z',
    updatedAt: '2026-02-01T10:22:00Z',
  },
  // IPA 23: KATEGORI (Perubahan Bentuk Energi)
  {
    id: 'ipa-23',
    mapelId: 'ipa',
    topik: 'Perubahan Bentuk Energi',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Pak Burhan pergi ke toko elektronik. Ia melihat beberapa alat elektronik seperti pada gambar berikut.

Peralatan manakah yang memiliki kesamaan perubahan bentuk energi ketika alat digunakan? Tentukan Benar atau Salah untuk setiap pernyataan berdasar gambar tersebut!`,
    gambarUrl: '/assets/ipas_tka_2026/q23_toko_elektronik.png',
    gambarAlt: 'Toko elektronik dengan label P (mesin cuci), Q (microwave), R (televisi), S (setrika), dan T (blender)',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      { id: 'ipa23-stmt-1', teks: 'P memiliki kesamaan perubahan energi dengan T', kunciJawaban: 'Benar' },
      { id: 'ipa23-stmt-2', teks: 'Q memiliki kesamaan perubahan energi dengan S', kunciJawaban: 'Benar' },
      { id: 'ipa23-stmt-3', teks: 'R memiliki kesamaan perubahan energi dengan Q', kunciJawaban: 'Salah' },
    ],
    pembahasan: `Perubahan energi tiap alat:
• P (mesin cuci) & T (blender): energi listrik → energi gerak (Benar).
• Q (microwave) & S (setrika): energi listrik → energi panas (Benar).
• R (televisi): energi listrik → energi cahaya dan bunyi (berbeda dengan Q yang menjadi panas, sehingga Salah).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:23:00Z',
    updatedAt: '2026-02-01T10:23:00Z',
  },
  // IPA 24: PILGAN (Jenis-Jenis Gaya)
  {
    id: 'ipa-24',
    mapelId: 'ipa',
    topik: 'Jenis-Jenis Gaya dalam Kehidupan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Sebelum berangkat kerja, ayah mencukur jenggot menggunakan alat seperti pada gambar berikut.

Jenis gaya yang bekerja pada kegiatan tersebut adalah ....`,
    gambarUrl: '/assets/ipas_tka_2026/q24_cukur_jenggot.png',
    gambarAlt: 'Ayah memegang alat cukur manual di kamar mandi',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'otot dan gesek' },
      { label: 'B', teks: 'gesek dan listrik' },
      { label: 'C', teks: 'listrik dan magnet' },
      { label: 'D', teks: 'magnet dan otot' },
    ],
    pembahasan: `Menggerakkan alat cukur manual menggunakan tenaga tangan melibatkan gaya otot, sementara mata pisau cukur yang bersentuhan dengan kulit dan rambut jenggot menimbulkan gaya gesek. Jadi jawabannya A (otot dan gesek).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:24:00Z',
    updatedAt: '2026-02-01T10:24:00Z',
  },
  // IPA 25: MCMA (Pengaruh Gaya terhadap Benda)
  {
    id: 'ipa-25',
    mapelId: 'ipa',
    topik: 'Pengaruh Gaya terhadap Benda',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: `Farhan dan Angga bermain sepeda di sekitar komplek rumah. Awalnya Angga berada di belakang Farhan, tetapi Angga mengayuh lebih kuat. Kegiatan mereka tampak seperti gambar berikut.

Pilihlah pasangan yang tepat antara peristiwa dan pengaruh gaya terhadap benda berdasarkan gambar! (Jawaban benar lebih dari satu)`,
    gambarUrl: '/assets/ipas_tka_2026/q25_sepeda.png',
    gambarAlt: 'Komik dua panel Farhan dan Angga bersepeda lalu sepeda Angga menabrak pohon hingga rusak',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'Angga mengayuh lebih kuat dan berhasil mendahului Farhan. → mengubah kecepatan benda' },
      { id: 'B', label: 'B', teks: 'Sepeda Angga menabrak pohon. → mengubah benda diam menjadi bergerak' },
      { id: 'C', label: 'C', teks: 'Rusaknya bagian sepeda Angga. → mengubah bentuk benda' },
    ],
    pembahasan: `• Mengayuh sepeda lebih kuat mempercepat laju sepeda (mengubah kecepatan benda → Benar).
• Sepeda yang menabrak pohon membuat sepeda berhenti (mengubah benda bergerak menjadi diam, bukan diam menjadi bergerak → Salah).
• Bagian depan sepeda penyok/rusak akibat benturan menunjukkan gaya dapat mengubah bentuk benda (→ Benar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:25:00Z',
    updatedAt: '2026-02-01T10:25:00Z',
  },
  // IPA 26: KATEGORI (Sifat Bunyi & Tinggi Nada pada Angklung)
  {
    id: 'ipa-26',
    mapelId: 'ipa',
    topik: 'Bunyi & Tinggi Rendah Nada',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Perhatikan gambar berikut!

Angklung merupakan alat musik tradisional yang berasal dari Jawa Barat. Alat musik tersebut dimainkan dengan cara digoyangkan. Setiap angklung menghasilkan bunyi dengan nada yang berbeda-beda.
Tentukan Benar atau Salah tentang pernyataan berikut sesuai gambar!`,
    gambarUrl: '/assets/ipas_tka_2026/q26_angklung.png',
    gambarAlt: 'Gambar seperangkat angklung dengan nomor 1 (tabung paling panjang/besar), 2 (sedang), dan 3 (paling pendek/kecil)',
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'ipa26-stmt-1',
        teks: 'Angklung 2 menghasilkan bunyi lebih tinggi daripada angklung 1 dan lebih rendah dari angklung 3',
        kunciJawaban: 'Benar',
      },
      {
        id: 'ipa26-stmt-2',
        teks: 'Angklung 3 menghasilkan bunyi paling tinggi dibandingkan angklung 2 dan 1',
        kunciJawaban: 'Benar',
      },
      {
        id: 'ipa26-stmt-3',
        teks: 'Angklung 1 menghasilkan bunyi lebih tinggi daripada angklung 2 dan lebih rendah daripada angklung 3',
        kunciJawaban: 'Salah',
      },
    ],
    pembahasan: `Semakin kecil/pendek ukuran tabung bambu angklung, getaran udaranya makin cepat sehingga frekuensi tinggi (nada tinggi). Urutan ukuran dari besar ke kecil adalah 1 → 2 → 3, sehingga urutan nada dari terendah ke tertinggi adalah 1 < 2 < 3. Kunci: Benar, Benar, Salah.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:26:00Z',
    updatedAt: '2026-02-01T10:26:00Z',
  },
  // IPA 27: PILGAN (Sifat-Sifat Cahaya pada Senter)
  {
    id: 'ipa-27',
    mapelId: 'ipa',
    topik: 'Sifat-Sifat Cahaya',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Saat mati listrik di malam hari, diperlukan sumber pencahayaan darurat seperti gambar berikut.

Sifat cahaya yang bekerja saat alat tersebut dinyalakan adalah ....`,
    gambarUrl: '/assets/ipas_tka_2026/q27_senter.png',
    gambarAlt: 'Senter berwarna merah yang sedang menyala dengan reflektor dan kaca bening',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'penguraian dan pemantulan oleh kaca' },
      { label: 'B', teks: 'merambat lurus dan penguraian cahaya oleh reflektor' },
      { label: 'C', teks: 'menembus benda bening dan pemantulan oleh udara' },
      { label: 'D', teks: 'pemantulan oleh reflektor dan menembus benda bening' },
    ],
    pembahasan: `Di dalam senter, cahaya lampu dipantulkan ke depan oleh cermin cekung (reflektor) kemudian keluar menembus kaca penutup senter yang merupakan benda bening. Jadi sifat cahaya yang bekerja adalah pemantulan oleh reflektor dan menembus benda bening (D).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:27:00Z',
    updatedAt: '2026-02-01T10:27:00Z',
  },
  // IPA 28: PILGAN (Ciri-Ciri Planet Tata Surya)
  {
    id: 'ipa-28',
    mapelId: 'ipa',
    topik: 'Tata Surya & Karakteristik Planet',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Bu Rini meminta muridnya menuliskan ciri-ciri salah satu planet. Hasil pekerjaan tersebut terlihat seperti berikut.

Nama murid yang menuliskan ciri-ciri planet dengan benar adalah ....`,
    gambarUrl: '/assets/ipas_tka_2026/q28_ciri_planet.png',
    gambarAlt: 'Kartu catatan ciri planet milik Rista, Dimas, Ibnu, dan Sofi',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'Rista dan Dimas' },
      { label: 'B', teks: 'Dimas dan Ibnu' },
      { label: 'C', teks: 'Rista dan Sofi' },
      { label: 'D', teks: 'Ibnu dan Sofi' },
    ],
    pembahasan: `• Rista (Saturnus): Salah pada poin 2 karena kala revolusi paling lama adalah Neptunus.
• Dimas (Mars): Salah pada poin 2 karena planet terpanas adalah Venus, bukan Mars.
• Ibnu (Venus): Benar, Venus berotasi dari timur ke barat dan kala rotasinya lebih lama daripada kala revolusinya.
• Sofi (Jupiter): Benar, Jupiter merupakan planet terbesar sekaligus memiliki kala rotasi paling cepat.
Jadi yang benar adalah Ibnu dan Sofi (D).`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Siti Rahmawati, S.Pd.',
    createdAt: '2026-02-01T10:28:00Z',
    updatedAt: '2026-02-01T10:28:00Z',
  },
  // IPA 29: MCMA (Akibat Rotasi dan Revolusi Bumi)
  {
    id: 'ipa-29',
    mapelId: 'ipa',
    topik: 'Rotasi dan Revolusi Bumi',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: `Perhatikan tabel akibat gerakan bumi berikut!

Manakah penjelasan yang benar tentang akibat dari rotasi dan revolusi bumi? (Jawaban benar lebih dari satu)`,
    gambarUrl: '/assets/ipas_tka_2026/q29_tabel_bumi.png',
    gambarAlt: 'Tabel akibat rotasi dan revolusi bumi nomor 1, 2, dan 3',
    mcmaKunci: ['B', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      { id: 'A', label: 'A', teks: 'nomor 1' },
      { id: 'B', label: 'B', teks: 'nomor 2' },
      { id: 'C', label: 'C', teks: 'nomor 3' },
    ],
    pembahasan: `• Baris 1 (Salah): Kalender Hijriah didasarkan pada revolusi bulan terhadap bumi, sedangkan pergantian siang-malam akibat rotasi bumi.
• Baris 2 (Benar): Gerak semu harian matahari (terbit di timur dan tenggelam di barat) akibat rotasi bumi, serta dasar kalender Masehi akibat revolusi bumi.
• Baris 3 (Benar): Perbedaan waktu (WIB dan WIT) akibat rotasi bumi, dan perbedaan musim akibat revolusi bumi beserta kemiringan sumbunya.`,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Siti Rahmawati, S.Pd.',
    createdAt: '2026-02-01T10:29:00Z',
    updatedAt: '2026-02-01T10:29:00Z',
  },
  // IPA 30: PILGAN (Gerhana Bulan & Matahari)
  {
    id: 'ipa-30',
    mapelId: 'ipa',
    topik: 'Gerhana Bulan dan Matahari',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Gerhana terjadi karena adanya pergerakan bumi, bulan, dan matahari yang saling berhubungan seperti tampak pada gambar berikut.

Pernyataan yang benar sesuai gambar tersebut adalah ....`,
    gambarUrl: '/assets/ipas_tka_2026/q30_gerhana.png',
    gambarAlt: 'Diagram gerhana bulan dengan posisi bulan nomor 1, 2, 3, dan 4 di belakang bumi',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Gerhana bulan total terjadi saat bulan berada di posisi nomor 1.' },
      { label: 'B', teks: 'Gerhana matahari total terjadi saat bulan berada di posisi nomor 2.' },
      { label: 'C', teks: 'Gerhana bulan sebagian terjadi saat bulan berada di posisi nomor 3.' },
      { label: 'D', teks: 'Gerhana matahari sebagian terjadi saat bulan berada di posisi nomor 4.' },
    ],
    pembahasan: `Pada gambar, Bumi berada di antara Matahari dan Bulan sehingga peristiwa yang terjadi adalah gerhana bulan. Pada posisi 4, bulan seluruhnya masuk ke umbra bumi (gerhana bulan total). Pada posisi 3, sebagian bulan berada di umbra dan sebagian di penumbra sehingga terjadi gerhana bulan sebagian (C).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-01T10:30:00Z',
    updatedAt: '2026-02-01T10:30:00Z',
  },
  // ================= IPA / LITERASI SAINS TKA SD 2026 PAKET 2 (UPT TIMUR - 30 SOAL) =================
  {
    id: 'ipa-p2-1',
    mapelId: 'ipa',
    topik: 'Pancaindra Manusia',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Doni dapat mengetahui arah datangnya suara klakson tanpa melihat kendaraan yang melintas.
Indera yang berfungsi pada peristiwa tersebut adalah … .`,
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'pendengaran' },
      { label: 'B', teks: 'penglihatan' },
      { label: 'C', teks: 'penciuman' },
      { label: 'D', teks: 'peraba' },
    ],
    pembahasan: `Suara klakson merambat sebagai gelombang bunyi yang diterima oleh telinga (indera pendengaran), sehingga Doni dapat mengenali bunyi dan arah datangnya tanpa harus melihat.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:01:00Z',
    updatedAt: '2026-02-02T10:01:00Z',
  },
  {
    id: 'ipa-p2-2',
    mapelId: 'ipa',
    topik: 'Bagian Telinga & Fungsinya',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar dan fungsi bagian telinga berikut!

Jika Fero dan Sukma mengerjakan tugas kelompok, yaitu membuat pasangan antara bagian telinga dan fungsinya. Pasangan jawaban yang seharusnya dibuat oleh Fero dan Sukma dari soal tersebut adalah….`,
    gambarUrl: '/assets/ipa_tka_p2/q02_telinga_fungsi.png',
    gambarAlt: 'Diagram bagian telinga P, R, S, T dan kotak fungsi bagian telinga (1) hingga (4)',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'P(1), R(3), S(2), dan T(4)' },
      { label: 'B', teks: 'P(1), R(4), S(3), dan T(2)' },
      { label: 'C', teks: 'P(2), R(1), S(3), dan T(4)' },
      { label: 'D', teks: 'P(4), R(3), S(2), dan T(1)' },
    ],
    pembahasan: `P adalah lubang/saluran telinga yang memiliki rambut halus dan minyak telinga untuk menangkap debu dan hewan kecil (1). R adalah gendang telinga yang menerima getaran bunyi dari luar (4). S meneruskan getaran ke koklea/saraf menuju otak (3). T adalah tiga saluran setengah lingkaran untuk mengatur keseimbangan tubuh (2). Pasangan yang tepat adalah P(1), R(4), S(3), dan T(2).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:02:00Z',
    updatedAt: '2026-02-02T10:02:00Z',
  },
  {
    id: 'ipa-p2-3',
    mapelId: 'ipa',
    topik: 'Bagian Mata & Fungsinya',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Mata memiliki bagian-bagian yang menjalankan fungsinya masing-masing.
Fungsi bagian mata yang ditunjukkan nomor 5 pada gambar tersebut adalah ….`,
    gambarUrl: '/assets/ipa_tka_p2/q03_mata.png',
    gambarAlt: 'Diagram penampang mata dengan nomor 1 hingga 5',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'meneruskan sinyal bayangan dari retina ke otak' },
      { label: 'B', teks: 'menerima cahaya dan memfokuskan-nya ke mata' },
      { label: 'C', teks: 'mengatur banyak sedikitnya cahaya yang masuk ke mata' },
      { label: 'D', teks: 'memfokuskan cahaya dan meneruskan agar jatuh tepat di retina' },
    ],
    pembahasan: `Bagian mata nomor 5 menunjuk tepat pada lensa mata (lensa cembung di belakang iris/pupil). Fungsi lensa mata adalah memfokuskan dan meneruskan cahaya agar bayangan jatuh tepat di retina.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:03:00Z',
    updatedAt: '2026-02-02T10:03:00Z',
  },
  {
    id: 'ipa-p2-4',
    mapelId: 'ipa',
    topik: 'Gangguan Indera Penglihatan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan pernyataan berikut!
(1) Mata tidak dapat membedakan warna dengan baik
(2) Sulit melihat benda dekat maupun jauh
(3) Sering dialami oleh orang lanjut usia (di atas ±40 tahun)
(4) Disebabkan berkurangnya daya akomodasi lensa mata
(5) Umumnya dialami oleh anak-anak dan remaja

Ciri-ciri yang dialami oleh orang yang mengalami presbiopi ditunjukkan oleh nomor ... .`,
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: '(1), (2), dan (3)' },
      { label: 'B', teks: '(1), (3), dan (4)' },
      { label: 'C', teks: '(2), (3), dan (4)' },
      { label: 'D', teks: '(1), (2), dan (4)' },
    ],
    pembahasan: `Presbiopi (mata tua) umumnya dialami orang lanjut usia di atas ±40 tahun (3) akibat berkurangnya daya akomodasi/elastisitas lensa mata (4), sehingga penderitanya sulit melihat benda dekat maupun jauh dengan jelas (2). Pernyataan (1) adalah ciri buta warna.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:04:00Z',
    updatedAt: '2026-02-02T10:04:00Z',
  },
  {
    id: 'ipa-p2-5',
    mapelId: 'ipa',
    topik: 'Metamorfosis Hewan',
    tingkatKesulitan: 'sulit',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar berikut!

Pernyataan tentang metamorfosis hewan yang sesuai/tidak sesuai seperti yang tampak pada gambar tersebut diperhatikan pada tabel berikut:
• Hewan A memiliki kesamaan metamorfosis hewan C, E, H
• Hewan B memiliki kesamaan metamorfosis hewan C, E, G
• Hewan C memiliki kesamaan metamorfosis hewan A, F, H
• Hewan D memiliki kesamaan metamorfosis hewan A, F, H

Berdasarkan tabel tersebut pernyataan yang sesuai adalah hewan ... .`,
    gambarUrl: '/assets/ipa_tka_p2/q05_hewan_ah.png',
    gambarAlt: 'Delapan gambar serangga berlabel A hingga H untuk perbandingan metamorfosis',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'A dan B' },
      { label: 'B', teks: 'A dan D' },
      { label: 'C', teks: 'B dan D' },
      { label: 'D', teks: 'C dan D' },
    ],
    pembahasan: `Serangga bermetamorfosis sempurna meliputi A (kumbang tomcat), D (kumbang koksi), F (ngengat), dan H (semut). Serangga bermetamorfosis tidak sempurna meliputi B (kepik), C (laron/rayap bersayap), E (tonggeret), dan G (rayap). Dengan demikian, pernyataan yang sesuai adalah baris hewan B (sama dengan C, E, G) dan baris hewan D (sama dengan A, F, H).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:05:00Z',
    updatedAt: '2026-02-02T10:05:00Z',
  },
  {
    id: 'ipa-p2-6',
    mapelId: 'ipa',
    topik: 'Metamorfosis Hewan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar berikut!

Hewan yang mengalami metamorfosis seperti yang tampak pada gambar tersebut ditunjukkan oleh nomor ... .`,
    gambarUrl: '/assets/ipa_tka_p2/q06_hewan_metamorfosis.png',
    gambarAlt: 'Enam gambar hewan bernomor (1) kecoak, (2) kupu-kupu, (3) ayam, (4) belalang, (5) ikan, (6) cicak',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: '(1), (2), dan (3)' },
      { label: 'B', teks: '(1), (2), dan (4)' },
      { label: 'C', teks: '(2), (4), dan (5)' },
      { label: 'D', teks: '(3), (5), dan (6)' },
    ],
    pembahasan: `Kecoak (1) dan belalang (4) mengalami metamorfosis tidak sempurna, sedangkan kupu-kupu (2) mengalami metamorfosis sempurna. Ayam (3), ikan (5), dan cicak (6) tidak mengalami metamorfosis.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:06:00Z',
    updatedAt: '2026-02-02T10:06:00Z',
  },
  {
    id: 'ipa-p2-7',
    mapelId: 'ipa',
    topik: 'Sumber Daya Alam & Energi Alternatif',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan permasalahan berikut!
Persediaan minyak bumi semakin menipis, sementara penggunaan kendaraan bermotor terus meningkat.
Upaya yang paling tepat untuk mengatasi masalah tersebut adalah … .`,
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'menimbun bahan bakar untuk kebutuhan pribadi' },
      { label: 'B', teks: 'menaikkan harga bahan bakar agar tidak cepat habis' },
      { label: 'C', teks: 'mengembangkan energi alternatif dan menghemat bahan bakar' },
      { label: 'D', teks: 'meningkatkan eksploitasi minyak bumi sebanyak-banyaknya' },
    ],
    pembahasan: `Minyak bumi termasuk sumber daya alam yang tidak dapat diperbarui. Solusi berkelanjutan yang paling tepat adalah menghemat penggunaan bahan bakar fosil serta mengembangkan sumber energi alternatif terbarukan.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:07:00Z',
    updatedAt: '2026-02-02T10:07:00Z',
  },
  {
    id: 'ipa-p2-8',
    mapelId: 'ipa',
    topik: 'Pemanfaatan Sumber Daya Alam',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Sumber daya alam sebagai bahan baku pembuatan kain katun memiliki karakteristik cenderung adem, nyaman dikenakan, dan daya serap tinggi. Seratnya halus dan lembut tidak membuat alergi dan kulit iritasi.
Berdasarkan karakteristik tersebut, bahan baku untuk membuat jenis kain katun ditunjukkan oleh gambar nomor … .`,
    gambarUrl: '/assets/ipa_tka_p2/q08_serat_alam.png',
    gambarAlt: 'Empat gambar sumber daya alam penghasil serat: (1) kapuk, (2) ulat sutera, (3) kapas, (4) domba',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: '(1)' },
      { label: 'B', teks: '(2)' },
      { label: 'C', teks: '(3)' },
      { label: 'D', teks: '(4)' },
    ],
    pembahasan: `Kain katun dibuat dari serat tumbuhan kapas yang ditunjukkan oleh gambar nomor (3). Kain katun dikenal adem, lembut, ramah di kulit, dan memiliki daya serap keringat yang tinggi. Gambar (2) ulat sutera menghasilkan kain sutera, sedangkan (4) domba menghasilkan kain wol.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:08:00Z',
    updatedAt: '2026-02-02T10:08:00Z',
  },
  {
    id: 'ipa-p2-9',
    mapelId: 'ipa',
    topik: 'Pelestarian Lingkungan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar berikut!

Kerusakan lingkungan seperti pada gambar di atas maka upaya-upaya yang dilakukan antara lain ... .
Pilihlah jawaban yang paling benar!`,
    gambarUrl: '/assets/ipa_tka_p2/q09_hutan_gundul.png',
    gambarAlt: 'Lahan hutan yang gundul dan bekas tebangan pohon',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'pembakaran hutan untuk lahan pertanian' },
      { label: 'B', teks: 'penanaman kembali di hutan yang gundul (reboisasi)' },
      { label: 'C', teks: 'melakukan penebangan pohon secara liar untuk kepentingan ekonomi' },
      { label: 'D', teks: 'melakukan deforestasi secara terang-terangan dan mempermudah ijin penebangan pohon di hutan' },
    ],
    pembahasan: `Gambar menunjukkan kondisi hutan gundul akibat penebangan atau pembakaran. Upaya pemulihan yang paling tepat adalah reboisasi (penanaman kembali pohon pada lahan hutan yang gundul) untuk mencegah erosi, banjir, dan tanah longsor.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:09:00Z',
    updatedAt: '2026-02-02T10:09:00Z',
  },
  {
    id: 'ipa-p2-10',
    mapelId: 'ipa',
    topik: 'Sistem Pernapasan Manusia',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan ilustrasi berikut!
Manusia bernapas untuk memenuhi kebutuhan oksigen. Proses bernapas akan berjalan dengan baik apabila organ-organ pernapasan berfungsi sebagaimana mestinya. Organ pernapasan manusia terdiri dari beberapa bagian seperti gambar berikut.

Bagian yang berfungsi sebagai tempat pertukaran oksigen dengan karbondioksida dan menyaring benda asing yang lolos dari hidung secara berurutan ditunjukkan nomor ….`,
    gambarUrl: '/assets/ipa_tka_p2/q10_pernapasan.png',
    gambarAlt: 'Diagram organ pernapasan manusia dengan label I rongga hidung, II laring/faring, III trakea, IV alveolus',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'I dan III' },
      { label: 'B', teks: 'II dan IV' },
      { label: 'C', teks: 'IV dan II' },
      { label: 'D', teks: 'IV dan III' },
    ],
    pembahasan: `Nomor IV adalah alveolus pada paru-paru yang berfungsi sebagai tempat pertukaran oksigen ($O_2$) dan karbondioksida ($CO_2$). Nomor III adalah trakea (tenggorokan) yang memiliki selaput lendir dan rambut getar (silia) untuk menyaring serta mendorong keluar debu/benda asing yang lolos dari hidung.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:10:00Z',
    updatedAt: '2026-02-02T10:10:00Z',
  },
  {
    id: 'ipa-p2-11',
    mapelId: 'ipa',
    topik: 'Sistem Pencernaan Manusia',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar berikut!

Seorang mengalami kondisi sebagai berikut:
1) sering nyeri ulu hati dan mual,
2) cepat merasa kenyang meskipun makan sedikit,
3) berat badan menurun.
Hasil pemeriksaan dokter menunjukkan proses penguraian makanan oleh enzim pepsin tidak berlangsung optimal.
Berdasarkan informasi tersebut, organ pencernaan yang paling mungkin mengalami gangguan dan dampaknya terhadap proses pencernaan ditunjukkan oleh nomor ….`,
    gambarUrl: '/assets/ipa_tka_p2/q11_pencernaan.png',
    gambarAlt: 'Diagram organ pencernaan manusia bernomor 1 mulut hingga 7 anus',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'gangguan terjadi pada organ nomor 4, sehingga pencernaan protein tidak berlangsung optimal.' },
      { label: 'B', teks: 'gangguan terjadi pada organ nomor 5, sehingga penyerapan sari-sari makanan terganggu' },
      { label: 'C', teks: 'gangguan terjadi pada organ nomor 3, sehingga produksi empedu terhambat' },
      { label: 'D', teks: 'gangguan terjadi pada organ nomor 6, sehingga penyerapan air terganggu.' },
    ],
    pembahasan: `Organ nomor 4 adalah lambung. Di lambung dihasilkan getah lambung berisi asam klorida (HCl) dan enzim pepsin yang berfungsi memecah protein menjadi pepton. Gangguan pada lambung menyebabkan nyeri ulu hati, mual, dan pencernaan protein tidak optimal.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:11:00Z',
    updatedAt: '2026-02-02T10:11:00Z',
  },
  {
    id: 'ipa-p2-12',
    mapelId: 'ipa',
    topik: 'Sistem Peredaran Darah Manusia',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar berikut!

Bagian pada organ peredaran darah manusia yang menerima darah kaya $CO_2$ dari seluruh tubuh dan memompa darah yang mengandung $O_2$ ke seluruh tubuh, secara berurutan ditunjukkan oleh organ nomor ....`,
    gambarUrl: '/assets/ipa_tka_p2/q12_peredaran_darah.png',
    gambarAlt: 'Skema peredaran darah dan ruang jantung bernomor 1 serambi kanan, 2 bilik kanan, 3 serambi kiri, 4 bilik kiri',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: '(1) dan (2)' },
      { label: 'B', teks: '(1) dan (4)' },
      { label: 'C', teks: '(2) dan (3)' },
      { label: 'D', teks: '(4) dan (1)' },
    ],
    pembahasan: `Nomor (1) adalah serambi kanan jantung yang menerima darah kotor kaya $CO_2$ dari seluruh tubuh. Nomor (4) adalah bilik kiri jantung yang memiliki otot tebal untuk memompa darah bersih kaya $O_2$ ke seluruh tubuh melalui aorta.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:12:00Z',
    updatedAt: '2026-02-02T10:12:00Z',
  },
  {
    id: 'ipa-p2-13',
    mapelId: 'ipa',
    topik: 'Menjaga Kesehatan Pencernaan',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Upaya mencegah terjadinya gejala-gejala yang terasa dalam pencernaan tubuh, misalnya feses lembek dan cair, nyeri dan kram perut, mual dan muntah, demam dan dehidrasi, maka perlu dilakukan sesuai daftar berikut:
• A. menghindari makanan yang mengandung banyak glukosa
• B. membiasakan cuci tangan sebelum dan sesudah makan
• C. mengurangi makan makanan yang terlalu asam atau pedas
• D. memilih makanan yang sesuai selera agar terasa lebih kenyang

Berdasarkan pernyataan tersebut, upaya yang tepat ditunjukkan oleh pernyataan ... .`,
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'A dan C' },
      { label: 'B', teks: 'B dan D' },
      { label: 'C', teks: 'B dan C' },
      { label: 'D', teks: 'A dan D' },
    ],
    pembahasan: `Gejala feses lembek/cair, kram perut, dan mual muntah berkaitan dengan diare dan iritasi pencernaan. Upaya pencegahannya adalah membiasakan cuci tangan pakai sabun sebelum dan sesudah makan (B) agar terhindar dari kuman serta mengurangi makanan terlalu asam atau pedas (C) agar lambung dan usus tidak teriritasi.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:13:00Z',
    updatedAt: '2026-02-02T10:13:00Z',
  },
  {
    id: 'ipa-p2-14',
    mapelId: 'ipa',
    topik: 'Jenis dan Ciri Otot',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan penjelasan guru berikut ini!

Berdasarkan penjelasan tersebut, bagian tubuh yang memiliki jenis otot sesuai dengan ciri-ciri yang disampaikan adalah … .`,
    gambarUrl: '/assets/ipa_tka_p2/q14_ciri_otot.png',
    gambarAlt: 'Ilustrasi guru memegang papan ciri-ciri otot: bekerja tanpa disadari (involunter), gerakan lambat dan teratur, sel berbentuk gelendong, menggerakkan organ dalam',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'lengan tangan' },
      { label: 'B', teks: 'dinding usus' },
      { label: 'C', teks: 'betis kaki' },
      { label: 'D', teks: 'jantung' },
    ],
    pembahasan: `Ciri-ciri bekerja secara involunter (tanpa disadari), gerakannya lambat dan teratur, sel berbentuk gelendong, serta menggerakkan organ dalam merupakan ciri khas otot polos. Otot polos terdapat pada dinding organ dalam seperti dinding usus dan lambung (sedangkan jantung tersusun atas otot jantung yang serabutnya bercabang, serta lengan dan betis tersusun atas otot lurik).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:14:00Z',
    updatedAt: '2026-02-02T10:14:00Z',
  },
  {
    id: 'ipa-p2-15',
    mapelId: 'ipa',
    topik: 'Sistem Gerak & Jenis Sendi',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Hasil rontgen seperti tampak pada gambar berikut:

Ketiga hasil foto rontgen tersebut menunjukkan tulang dan sendi pada manusia. Jenis sendi pada masing-masing gambar secara berurutan adalah … .`,
    gambarUrl: '/assets/ipa_tka_p2/q15_rontgen_sendi.png',
    gambarAlt: 'Tiga hasil rontgen sendi bernomor (1) ruas jari tangan, (2) bahu, dan (3) tulang leher/kepala',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'Sendi engsel, sendi putar, dan sendi peluru' },
      { label: 'B', teks: 'Sendi pelana, sendi peluru, dan sendi putar' },
      { label: 'C', teks: 'Sendi engsel, sendi peluru, dan sendi putar' },
      { label: 'D', teks: 'Sendi pelana, sendi putar, dan sendi peluru' },
    ],
    pembahasan: `Gambar (1) melingkari persendian antar-ruas jari tangan yang bergerak satu arah seperti engsel pintu (sendi engsel). Gambar (2) melingkari sendi bahu yang dapat bergerak ke segala arah (sendi peluru). Gambar (3) melingkari sendi antara tulang atlas dan tengkorak di leher yang memungkinkan gerak memutar (sendi putar).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:15:00Z',
    updatedAt: '2026-02-02T10:15:00Z',
  },
  {
    id: 'ipa-p2-16',
    mapelId: 'ipa',
    topik: 'Rantai Makanan Ekosistem Sungai',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Ekosistem sungai adalah komunitas organisme yang hidup di dalam dan sekitar aliran air tawar. Setiap organisme di dalamnya beradaptasi untuk bertahan hidup dan memainkan peran mereka dalam rantai makanan. Organisme yang hidup di sungai antara lain: alga, ikan gabus, ular, udang, dan anggang-anggang.
Rantai makanan yang dapat terbentuk dalam ekosistem tersebut adalah ... .`,
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'alga → anggang-anggang → udang → ikan gabus → ular' },
      { label: 'B', teks: 'alga → udang → anggang-anggang → ikan gabus → ular' },
      { label: 'C', teks: 'alga → udang → ikan gabus → anggang-anggang → ular' },
      { label: 'D', teks: 'alga → anggang-anggang → ikan gabus → udang → ular' },
    ],
    pembahasan: `Alga bertindak sebagai produsen. Udang air tawar memakan alga sebagai konsumen tingkat I, kemudian anggang-anggang (serangga pemangsa kecil di permukaan air) dapat memangsa udang kecil/larva sebagai konsumen tingkat II, lalu dimakan ikan gabus (konsumen III), dan ikan gabus dimakan ular air (konsumen IV).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:16:00Z',
    updatedAt: '2026-02-02T10:16:00Z',
  },
  {
    id: 'ipa-p2-17',
    mapelId: 'ipa',
    topik: 'Simbiosis Makhluk Hidup',
    tingkatKesulitan: 'sedang',
    modelSoal: 'kategori',
    teksSoal: `Guru menampilkan ilustrasi beberapa interaksi makhluk hidup, yaitu:
I. Tanaman paku tanduk rusa yang menempel pada pohon matoa
II. Kutu caplak yang hidup di sela-sela rambut anjing
III. Benalu yang dibawa oleh burung pipit

Tentukan Benar atau Salah penjelasan interaksi dua makhluk hidup tersebut!`,
    kategoriLabels: ['Benar', 'Salah'],
    kategoriScoringMode: 'per_row',
    kategoriPernyataan: [
      {
        id: 'ipa-p2-17-stmt-1',
        teks: 'Interaksi tanaman paku tanduk rusa dan pohon mangga merupakan simbiosis mutualisme karena keduanya saling diuntungkan',
        kunciJawaban: 'Salah',
      },
      {
        id: 'ipa-p2-17-stmt-2',
        teks: 'Interaksi kutu caplak yang hidup di sela-sela rambut anjing merupakan simbiosis parasitisme karena kutu caplak mendapat makanan dengan menghisap darah anjing',
        kunciJawaban: 'Benar',
      },
      {
        id: 'ipa-p2-17-stmt-3',
        teks: 'Interaksi benalu yang dibawa oleh burung pipit merupakan simbiosis komensalisme karena burung pipit mendapat makanan, sedangkan benalu tidak diuntungkan maupun dirugikan',
        kunciJawaban: 'Salah',
      },
    ],
    pembahasan: `Pernyataan 1 Salah: tanaman paku tanduk rusa dan pohon inangnya membentuk simbiosis komensalisme (paku mendapat tempat tumbuh & sinar matahari, pohon tidak dirugikan maupun diuntungkan). Pernyataan 2 Benar: kutu caplak menghisap darah anjing sehingga merupakan simbiosis parasitisme. Pernyataan 3 Salah: interaksi burung pipit dengan benalu adalah simbiosis mutualisme karena burung mendapat makanan dan benalu terbantu penyebaran bijinya.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:17:00Z',
    updatedAt: '2026-02-02T10:17:00Z',
  },
  {
    id: 'ipa-p2-18',
    mapelId: 'ipa',
    topik: 'Adaptasi Tumbuhan',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Melani dan teman-temannya mendapat tugas untuk mendata tumbuhan di sekitar lingkungan sekolah dan cara adaptasinya. Hasil pekerjaan kelompok Melani dituliskan dalam tabel berikut.

Kelompok tumbuhan yang memiliki kesamaan cara beradaptasi terhadap lingkungannya antara lain ….`,
    gambarUrl: '/assets/ipa_tka_p2/q18_adaptasi_tumbuhan.png',
    gambarAlt: 'Lima foto tumbuhan: (I) kapuk randu, (II) mangga, (III) rambutan, (IV) jati, (V) kedondong',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: '(I), (II), (III)' },
      { label: 'B', teks: '(II), (III), (IV)' },
      { label: 'C', teks: '(II), (III), (V)' },
      { label: 'D', teks: '(I), (IV), (V)' },
    ],
    pembahasan: `Pohon kapuk randu (I), pohon jati (IV), dan pohon kedondong (V) memiliki kesamaan adaptasi yaitu menggugurkan daunnya (meranggas) pada musim kemarau untuk mengurangi penguapan air.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:18:00Z',
    updatedAt: '2026-02-02T10:18:00Z',
  },
  {
    id: 'ipa-p2-19',
    mapelId: 'ipa',
    topik: 'Adaptasi Hewan Melindungi Diri',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar hewan berikut!

Hewan tersebut memiliki cara untuk melindungi diri dari predator, secara berturut-turut dengan cara ....`,
    gambarUrl: '/assets/ipa_tka_p2/q19_adaptasi_hewan.png',
    gambarAlt: 'Tiga foto hewan: belalang sembah hijau, celurut, dan tupai',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'kamuflase, pura-pura mati, mengeluarkan bau menyengat' },
      { label: 'B', teks: 'kamuflase, mengeluarkan bau tidak sedap, pura-pura mati' },
      { label: 'C', teks: 'pura-pura mati, memutuskan ekor, melompat dengan kuat' },
      { label: 'D', teks: 'pura-pura mati, mengeluarkan bau menyengat, kaki kuat untuk melompat jauh' },
    ],
    pembahasan: `Hewan pertama adalah belalang sembah yang berwarna hijau menyerupai daun untuk menyamarkan diri (kamuflase). Hewan kedua adalah celurut yang mengeluarkan bau tidak sedap dari kelenjarnya untuk mengusir pemangsa. Hewan ketiga adalah tupai/hewan pengerat yang pada situasi terancam tertentu dapat berpura-pura mati (tanatosis).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:19:00Z',
    updatedAt: '2026-02-02T10:19:00Z',
  },
  {
    id: 'ipa-p2-20',
    mapelId: 'ipa',
    topik: 'Perubahan Wujud Benda',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Mira mengunjungi kakeknya yang tinggal di Desa Hargorejo, Kokap, Kulon Progo. Aktivitas kakek Mira sehari-hari adalah membuat gula jawa dari nira kelapa. Saat Mira mengunjungi dapur kakek, dia melihat tembok dapur menghitam seperti dalam gambar.

Peristiwa di bawah ini yang memiliki kesamaan perubahan wujud dengan dinding dapur yang menghitam adalah ….`,
    gambarUrl: '/assets/ipa_tka_p2/q20_dapur_menghitam.png',
    gambarAlt: 'Tungku kayu bakar pembuat gula jawa dengan dinding dapur menghitam karena jelaga asap',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'Uap air hasil perebusan yang mengenai tutup panci lalu berubah menjadi titik-titik air' },
      { label: 'B', teks: 'Kapur barus di lemari yang lama-kelamaan mengecil dan habis' },
      { label: 'C', teks: 'Lilin yang dipanaskan lalu meleleh dan mengeras kembali saat dingin' },
      { label: 'D', teks: 'Terbentuknya bunga es pada dinding freezer' },
    ],
    pembahasan: `Asap pembakaran kayu yang mengenai dinding dapur berubah langsung dari wujud gas menjadi partikel padat jelaga berwarna hitam (mengkristal/deposisi). Peristiwa yang sama adalah terbentuknya bunga es pada dinding freezer dari uap air yang langsung berubah menjadi kristal es padat.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:20:00Z',
    updatedAt: '2026-02-02T10:20:00Z',
  },
  {
    id: 'ipa-p2-21',
    mapelId: 'ipa',
    topik: 'Perubahan Wujud Zat',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar berikut!

Bu Isma adalah seorang pengrajin batik yang terkenal di desanya. Beliau sangat rapi dan telaten dalam bekerja sehingga batik hasil ciptaannya selalu menawan. Sebelum mulai membatik, beliau selalu memanaskan malam untuk digunakan membuat motif pada kain. Perubahan wujud zat yang ditunjukkan oleh huruf P, Q, dan R pada kegiatan Bu Isma adalah ....`,
    gambarUrl: '/assets/ipa_tka_p2/q21_membatik.png',
    gambarAlt: 'Pengrajin membatik dengan label P pada uap panas, Q pada malam dalam wajan, dan R pada goresan malam di kain',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'P – menguap, Q – mencair, R - menyublim' },
      { label: 'B', teks: 'P – mengembun, Q – mencair, R – membeku' },
      { label: 'C', teks: 'P – menguap, Q – mencair, R – membeku' },
      { label: 'D', teks: 'P – menyublim, Q - mengembun, R – mengkristal' },
    ],
    pembahasan: `Huruf P menunjukkan uap dari cairan malam panas yang naik ke udara (menguap). Huruf Q menunjukkan malam padat yang dipanaskan dalam wajan hingga menjadi cair (mencair). Huruf R menunjukkan cairan malam yang ditorehkan ke kain lalu dingin dan mengeras membentuk motif (membeku).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:21:00Z',
    updatedAt: '2026-02-02T10:21:00Z',
  },
  {
    id: 'ipa-p2-22',
    mapelId: 'ipa',
    topik: 'Energi Alternatif (Biogas)',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Pak Yanto seorang peternak sapi. Ia mengolah limbah sapi menjadi sesuatu yang berdaya guna dan menghemat energi. Kegiatan Pak Yanto dilakukan dengan teknologi yang sederhana seperti tampak pada gambar berikut.

Penggunaan energi alternatif yang dihasilkan oleh kegiatan Pak Yanto tersebut adalah….`,
    gambarUrl: '/assets/ipa_tka_p2/q22_biogas.png',
    gambarAlt: 'Skema pengolahan kotoran sapi menjadi biogas yang dialirkan ke kompor gas rumah tangga',
    pilganKunci: 'C',
    pilganOptions: [
      { label: 'A', teks: 'memutar generator untuk menyalakan listrik' },
      { label: 'B', teks: 'menyalakan lampu untuk penerangan rumah' },
      { label: 'C', teks: 'bahan bakar kompor untuk memasak makanan' },
      { label: 'D', teks: 'memanaskan kotoran sapi untuk membuat pupuk' },
    ],
    pembahasan: `Pada diagram terlihat limbah kotoran sapi diolah dalam tangki digester bawah tanah untuk menghasilkan biogas (gas metana), lalu dialirkan ke dalam rumah dan digunakan sebagai bahan bakar kompor gas untuk memasak.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:22:00Z',
    updatedAt: '2026-02-02T10:22:00Z',
  },
  {
    id: 'ipa-p2-23',
    mapelId: 'ipa',
    topik: 'Perubahan Bentuk Energi',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Pagi ini, Bu Zehan sudah aktif mempersiapkan sarapan di dapur. Bu Zehan menggunakan beberapa alat di dapur yang dapat membantu pekerjaannya. Untuk menggunakan peralatan tersebut membutuhkan sumber energi. Energi yang dihasilkan pun berbeda-beda. Peralatan yang terkumpul seperti berikut:

Perubahan bentuk energi alat dapur Bu Zehan yang ditunjukkan huruf X, Y, dan Z adalah….`,
    gambarUrl: '/assets/ipa_tka_p2/q23_energi_dapur.png',
    gambarAlt: 'Ilustrasi dapur Bu Zehan dengan X pemanggang roti, Y timbangan digital baterai, dan Z blender listrik',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'listrik – panas, listrik – cahaya, listrik – bunyi' },
      { label: 'B', teks: 'listrik – kalor, kimia – cahaya, listrik – kinetik' },
      { label: 'C', teks: 'kimia – panas, kimia – cahaya, listrik – gerak' },
      { label: 'D', teks: 'listrik – panas, kimia – panas, listrik – Gerak' },
    ],
    pembahasan: `Alat X adalah pemanggang roti listrik yang mengubah energi listrik menjadi kalor (panas). Alat Y adalah timbangan digital bertenaga baterai yang mengubah energi kimia baterai menjadi cahaya tampilan angka pada layar LCD. Alat Z adalah blender listrik yang mengubah energi listrik menjadi energi kinetik (gerak memutar pisau).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:23:00Z',
    updatedAt: '2026-02-02T10:23:00Z',
  },
  {
    id: 'ipa-p2-24',
    mapelId: 'ipa',
    topik: 'Gaya & Pengaruhnya',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar di bawah ini!

Jenis gaya yang paling berperan pada bagian yang bertanda huruf X agar sepeda tidak tergelincir adalah ….`,
    gambarUrl: '/assets/ipa_tka_p2/q24_gaya_sepeda.png',
    gambarAlt: 'Anak mengendarai sepeda menuruni jalan berliku dengan tanda X pada ban sepeda yang menyentuh aspal',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'gaya gravitasi' },
      { label: 'B', teks: 'gaya gesek' },
      { label: 'C', teks: 'gaya otot' },
      { label: 'D', teks: 'gaya pegas' },
    ],
    pembahasan: `Alur karet ban sepeda (bagian X) bersentuhan langsung dengan permukaan jalan aspal sehingga menghasilkan gaya gesek yang menahan ban agar tidak tergelincir saat mengerem atau berbelok.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:24:00Z',
    updatedAt: '2026-02-02T10:24:00Z',
  },
  {
    id: 'ipa-p2-25',
    mapelId: 'ipa',
    topik: 'Pengaruh Gaya terhadap Gerak Benda',
    tingkatKesulitan: 'sedang',
    modelSoal: 'mcma',
    teksSoal: `Dua orang anak, Andi dan Bima, sedang bermain karambol. Dalam permainan karambol, pemain menembakkan koin pemukul (striker) dengan cara menarik jari ke belakang lalu melepaskannya sehingga striker meluncur dan mengenai koin-koin di papan. Tujuan permainan adalah memasukkan koin ke dalam lubang. Saat Andi bermain, ia menarik jarinya lebih kuat sehingga striker meluncur lebih cepat dan koin yang ditabrak terpental lebih jauh.

Berdasarkan peristiwa pada permainan karambol tersebut, pernyataan yang benar tentang pengaruh gaya adalah … (Pilih dua jawaban yang benar)`,
    gambarUrl: '/assets/ipa_tka_p2/q25_karambol.png',
    gambarAlt: 'Ilustrasi dua anak bermain karambol di atas papan permainan',
    mcmaKunci: ['A', 'C'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      {
        id: 'ipa-p2-25-a',
        label: 'A',
        teks: 'gerakan jari saat menyentil striker menunjukkan adanya gaya otot yang membuat benda diam menjadi bergerak.',
      },
      {
        id: 'ipa-p2-25-b',
        label: 'B',
        teks: 'gaya gravitasi mengubah kecepatan striker, kemudian gaya pegas mengubah bentuk strike',
      },
      {
        id: 'ipa-p2-25-c',
        label: 'C',
        teks: 'striker yang disentil dapat menabrak bidak lain sehingga mengubah arah dan kecepatan gerak bidak.',
      },
      {
        id: 'ipa-p2-25-d',
        label: 'D',
        teks: 'striker dapat meluncur karena adanya gaya pegas dari papan karambol, kemudian gaya otot membuat benda bergerak menjadi diam',
      },
    ],
    pembahasan: `Menyentil striker dengan jari memanfaatkan gaya otot untuk menggerakkan benda yang semula diam (A). Ketika striker menabrak bidak karambol, gaya dorong tumbukan mengubah arah dan kecepatan gerak bidak tersebut (C).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:25:00Z',
    updatedAt: '2026-02-02T10:25:00Z',
  },
  {
    id: 'ipa-p2-26',
    mapelId: 'ipa',
    topik: 'Sifat Bunyi & Resonansi',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Ketika sedang menonton pertunjukan musik, Trian dan Bimo mengamati seorang gitaris yang sedang memainkan sebuah lagu yang merdu di telinga.
Petikan gitar menghasilkan nada yang bervariasi sesuai kunci yang dimainkan oleh jari-jari sang gitaris. Apabila senar diatur dengan kekencangan yang sama maka suara yang dihasilkan ....`,
    gambarUrl: '/assets/ipa_tka_p2/q26_gitar.png',
    gambarAlt: 'Gitaris memetik senar gitar akustik di dekat lubang suara',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: 'semakin besar ukuran senar, semakin tinggi' },
      { label: 'B', teks: 'semakin kecil ukuran senar, semakin rendah' },
      { label: 'C', teks: 'semakin menjauhi lubang gitar, semakin nyaring' },
      { label: 'D', teks: 'semakin mendekati lubang gitar, semakin nyaring' },
    ],
    pembahasan: `Dengan kekencangan senar yang sama, senar yang dipetik semakin mendekati lubang resonansi gitar akan menghasilkan resonansi udara yang lebih kuat dalam kotak gitar sehingga suara terdengar lebih nyaring. Sebaliknya, senar tebal berfrekuensi lebih rendah (nada rendah) dan senar kecil berfrekuensi lebih tinggi.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:26:00Z',
    updatedAt: '2026-02-02T10:26:00Z',
  },
  {
    id: 'ipa-p2-27',
    mapelId: 'ipa',
    topik: 'Sifat-Sifat Cahaya',
    tingkatKesulitan: 'mudah',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar berikut!

Pak Hendri sedang membaca tulisan pada buku. Tulisan yang ia baca tidak terlalu jelas sebab tulisannya kecil. Kemudian ia mengambil kaca pembesar atau lup. Lup tersebut didekatkan pada tulisan sehingga Pak Hendri dapat melihat tulisan pada buku tersebut lebih jelas. Sifat cahaya yang dimanfaatkan pada kegiatan tersebut adalah ….`,
    gambarUrl: '/assets/ipa_tka_p2/q27_lup.png',
    gambarAlt: 'Kaca pembesar (lup) diletakkan di atas halaman buku sehingga huruf tampak lebih besar',
    pilganKunci: 'A',
    pilganOptions: [
      { label: 'A', teks: 'Cahaya menembus benda bening dan dibiaskan sehingga tulisan tampak besar' },
      { label: 'B', teks: 'Cahaya dibiaskan dan menembus benda bening sehingga tulisan tampak besar' },
      { label: 'C', teks: 'Cahaya dipantulkan dan merambat lurus sehingga tulisan tampak lebih besar' },
      { label: 'D', teks: 'Cahaya merambat lurus diuraikan sehingga tulisan tampak lebih besar' },
    ],
    pembahasan: `Kaca pembesar (lup) terbuat dari lensa cembung bening. Cahaya dari tulisan buku menembus lensa kaca (benda bening) lalu dibiaskan sehingga bayangan huruf tampak lebih besar dan mudah dibaca.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:27:00Z',
    updatedAt: '2026-02-02T10:27:00Z',
  },
  {
    id: 'ipa-p2-28',
    mapelId: 'ipa',
    topik: 'Sistem Tata Surya',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Sistem tata surya tersusun dari matahari dan planet-planet. Matahari sebagai pusat tata surya. Planet-planet mengelilingi matahari sesuai lintasannya masing-masing seperti gambar berikut.

Mira ingin menjawab kuis planet dari guru IPA. Dalam kuis tersebut, Mira harus menyebutkan dua planet yang masing-masing memiliki ciri-ciri bersuhu ekstrem dan memiliki satelit bernama Phobos dan Deimos. Planet yang harus disebutkan Mira secara berurutan sesuai ciri-ciri ditunjukkan oleh nomor ….`,
    gambarUrl: '/assets/ipa_tka_p2/q28_tata_surya.png',
    gambarAlt: 'Diagram tata surya dengan planet berlabel P Merkurius, Q Venus, R Bumi, S Mars, T Jupiter, dan U Saturnus',
    pilganKunci: 'B',
    pilganOptions: [
      { label: 'A', teks: 'P dan Q' },
      { label: 'B', teks: 'P dan S' },
      { label: 'C', teks: 'S dan T' },
      { label: 'D', teks: 'R dan U' },
    ],
    pembahasan: `Planet bersuhu ekstrem (sangat panas pada siang hari dan sangat dingin membeku pada malam hari karena terdekat dengan Matahari serta hampir tidak memiliki atmosfer) adalah Merkurius (P). Planet yang memiliki dua satelit alami bernama Phobos dan Deimos adalah Mars (S).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:28:00Z',
    updatedAt: '2026-02-02T10:28:00Z',
  },
  {
    id: 'ipa-p2-29',
    mapelId: 'ipa',
    topik: 'Revolusi Bumi & Dampaknya',
    tingkatKesulitan: 'sulit',
    modelSoal: 'mcma',
    teksSoal: `Perhatikan gambar berikut!

Bumi memiliki gerakan yang salah satunya seperti ditunjukkan gambar. Bumi memerlukan waktu selama 365 hari atau 1 tahun untuk satu kali melakukan gerakan seperti gambar. Pada waktu bumi melakukan gerakan tersebut, sumbu bumi miring dengan arah yang sama yaitu 23,5 derajat dari garis tegak lurus pada ekliptika. Gerakan Bumi tersebut akan memicu terjadinya peristiwa yang berhubungan dengan kehidupan dan lingkungan manusia.

Manakah pernyataan di bawah ini yang merupakan dampak pergerakan Bumi seperti pada gambar? (Pilih dua jawaban yang benar)`,
    gambarUrl: '/assets/ipa_tka_p2/q29_revolusi_bumi.png',
    gambarAlt: 'Diagram revolusi Bumi mengelilingi Matahari dengan kemiringan sumbu 23,5 derajat',
    mcmaKunci: ['A', 'D'],
    mcmaScoringMode: 'proportional',
    mcmaOptions: [
      {
        id: 'ipa-p2-29-a',
        label: 'A',
        teks: 'Andra yang ikut orangtuanya tinggal di Denmark mengalami waktu siang yang lebih lama daripada saat tinggal di Indonesia.',
      },
      {
        id: 'ipa-p2-29-b',
        label: 'B',
        teks: 'Victor mengamati Matahari tampak terbit dari timur dan tenggelam di sebelah barat.',
      },
      {
        id: 'ipa-p2-29-c',
        label: 'C',
        teks: 'Tayangan siaran langsung TV Kanada menunjukkan waktu malam hari padahal Meimei menontonnya saat siang hari di Jakarta.',
      },
      {
        id: 'ipa-p2-29-d',
        label: 'D',
        teks: 'Beberapa petani tradisional melihat perubahan rasi bintang sebagai penentu awal musim tanam.',
      },
    ],
    pembahasan: `Gerakan Bumi mengelilingi Matahari selama 365 hari disebut revolusi Bumi. Dampak revolusi Bumi beserta kemiringan sumbu 23,5° meliputi perbedaan lama waktu siang dan malam di berbagai belahan bumi (A) serta terlihatnya perubahan rasi bintang dari bulan ke bulan sebagai penentu musim (D). Sementara terbit/tenggelamnya Matahari (B) dan perbedaan zona waktu (C) adalah akibat rotasi Bumi.`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:29:00Z',
    updatedAt: '2026-02-02T10:29:00Z',
  },
  {
    id: 'ipa-p2-30',
    mapelId: 'ipa',
    topik: 'Peristiwa Gerhana Bulan',
    tingkatKesulitan: 'sedang',
    modelSoal: 'pilgan',
    teksSoal: `Perhatikan gambar berikut!

Diagram yang tepat untuk menunjukkan posisi Matahari, Bulan, dan Bumi saat terjadi gerhana tersebut adalah ….`,
    gambarUrl: '/assets/ipa_tka_p2/q30_gerhana.png',
    gambarAlt: 'Infografis peristiwa Gerhana Bulan Parsial 7-8 Agustus 2017',
    pilganKunci: 'D',
    pilganOptions: [
      { label: 'A', teks: '', gambarUrl: '/assets/ipa_tka_p2/q30_opt_a.png' },
      { label: 'B', teks: '', gambarUrl: '/assets/ipa_tka_p2/q30_opt_b.png' },
      { label: 'C', teks: '', gambarUrl: '/assets/ipa_tka_p2/q30_opt_c.png' },
      { label: 'D', teks: '', gambarUrl: '/assets/ipa_tka_p2/q30_opt_d.png' },
    ],
    pembahasan: `Gambar infografis menunjukkan Gerhana Bulan Parsial (sebagian). Pada gerhana bulan, posisi sejajar adalah Matahari – Bumi – Bulan, dengan sebagian wajah Bulan masuk ke dalam bayangan umbra Bumi dan sebagian lagi berada di penumbra seperti ditunjukkan oleh diagram D (diagram C menunjukkan gerhana bulan total, sedangkan A dan B menunjukkan gerhana matahari).`,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:30:00Z',
    updatedAt: '2026-02-02T10:30:00Z',
  },
];

export const INITIAL_PACKAGES: ExamPackage[] = [
  {
    id: 'pkg-1',
    judul: 'Tryout TKA Matematika SD/MI 2026 (30 Soal Lengkap)',
    mapelId: 'matematika',
    deskripsi: 'Paket lengkap 30 soal TKA Matematika Sekolah Dasar (SD/MI) 2026 mencakup Bilangan Rasional, Operasi Bilangan, Geometri & Pengukuran, serta Pengolahan Data & Diagram dengan ilustrasi resmi.',
    durasiMenit: 90,
    bobotBenar: 4,
    bobotSalah: 0,
    bobotKosong: 0,
    acakSoal: true,
    acakOpsi: false,
    waktuBuka: '2026-01-01T00:00:00Z',
    waktuTutup: '2026-12-31T23:59:59Z',
    kelasAkses: ['semua'],
    soalIds: [
      'mtk-1', 'mtk-2', 'mtk-3', 'mtk-4', 'mtk-5', 'mtk-6', 'mtk-7', 'mtk-8', 'mtk-9', 'mtk-10',
      'mtk-11', 'mtk-12', 'mtk-13', 'mtk-14', 'mtk-15', 'mtk-16', 'mtk-17', 'mtk-18', 'mtk-19', 'mtk-20',
      'mtk-21', 'mtk-22', 'mtk-23', 'mtk-24', 'mtk-25', 'mtk-26', 'mtk-27', 'mtk-28', 'mtk-29', 'mtk-30',
    ],
    status: 'terbit',
    izinkanLihatPembahasan: true,
    deteksiPindahTab: true,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-01-23T08:00:00Z',
  },
  {
    id: 'pkg-2',
    judul: 'Tryout TKA Bahasa Indonesia SD/MI 2026 (29 Soal Lengkap)',
    mapelId: 'bahasa_indonesia',
    deskripsi: 'Paket lengkap 29 soal TKA Bahasa Indonesia Sekolah Dasar (SD/MI) 2026 mencakup Pemahaman Tekstual, Pemahaman Inferensial, serta Evaluasi dan Apresiasi berbasis 11 wacana dan ilustrasi resmi.',
    durasiMenit: 90,
    bobotBenar: 4,
    bobotSalah: 0,
    bobotKosong: 0,
    acakSoal: false,
    acakOpsi: false,
    waktuBuka: '2026-01-01T00:00:00Z',
    waktuTutup: '2026-12-31T23:59:59Z',
    kelasAkses: ['semua'],
    soalIds: [
      'bind-1', 'bind-2', 'bind-3', 'bind-4', 'bind-5', 'bind-6', 'bind-7', 'bind-8', 'bind-9', 'bind-10',
      'bind-11', 'bind-12', 'bind-13', 'bind-14', 'bind-15', 'bind-16', 'bind-17', 'bind-18', 'bind-19', 'bind-20',
      'bind-21', 'bind-22', 'bind-23', 'bind-24', 'bind-25', 'bind-26', 'bind-27', 'bind-28', 'bind-29',
    ],
    status: 'terbit',
    izinkanLihatPembahasan: true,
    deteksiPindahTab: true,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Siti Rahmawati, S.Pd.',
    createdAt: '2026-01-23T09:00:00Z',
  },
  {
    id: 'pkg-3',
    judul: 'Tryout TKA IPAS / Literasi Sains SD/MI 2026 (30 Soal Lengkap)',
    mapelId: 'ipa',
    deskripsi: 'Paket lengkap 30 soal TKA Literasi Sains / Ilmu Pengetahuan Alam Sekolah Dasar (SD/MI) 2026 mencakup Pancaindra & Sistem Organ, Ekosistem & Adaptasi, Wujud Benda & Energi, Gaya & Bunyi-Cahaya, serta Tata Surya.',
    durasiMenit: 60,
    bobotBenar: 4,
    bobotSalah: 0,
    bobotKosong: 0,
    acakSoal: false,
    acakOpsi: false,
    waktuBuka: '2026-01-01T00:00:00Z',
    waktuTutup: '2026-12-31T23:59:59Z',
    kelasAkses: ['semua'],
    soalIds: [
      'ipa-1', 'ipa-2', 'ipa-3', 'ipa-4', 'ipa-5', 'ipa-6', 'ipa-7', 'ipa-8', 'ipa-9', 'ipa-10',
      'ipa-11', 'ipa-12', 'ipa-13', 'ipa-14', 'ipa-15', 'ipa-16', 'ipa-17', 'ipa-18', 'ipa-19', 'ipa-20',
      'ipa-21', 'ipa-22', 'ipa-23', 'ipa-24', 'ipa-25', 'ipa-26', 'ipa-27', 'ipa-28', 'ipa-29', 'ipa-30',
    ],
    status: 'terbit',
    izinkanLihatPembahasan: true,
    deteksiPindahTab: true,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-01-23T10:00:00Z',
  },
  {
    id: 'pkg-4',
    judul: 'Tryout TKA Matematika SD/MI Paket 4 (Sleman 2026 - 30 Soal)',
    mapelId: 'matematika',
    deskripsi: 'Paket latihan TKA Matematika SD/MI Paket 4 (Kabupaten Sleman TA 2025/2026) berisi 30 soal lengkap (Pilihan Ganda, MCMA, dan Kategori) beserta ilustrasi, diagram, dan pembahasan.',
    durasiMenit: 60,
    bobotBenar: 4,
    bobotSalah: 0,
    bobotKosong: 0,
    acakSoal: false,
    acakOpsi: false,
    waktuBuka: '2026-01-01T00:00:00Z',
    waktuTutup: '2026-12-31T23:59:59Z',
    kelasAkses: ['semua'],
    soalIds: [
      'mtk-p4-1', 'mtk-p4-2', 'mtk-p4-3', 'mtk-p4-4', 'mtk-p4-5', 'mtk-p4-6', 'mtk-p4-7', 'mtk-p4-8', 'mtk-p4-9', 'mtk-p4-10',
      'mtk-p4-11', 'mtk-p4-12', 'mtk-p4-13', 'mtk-p4-14', 'mtk-p4-15', 'mtk-p4-16', 'mtk-p4-17', 'mtk-p4-18', 'mtk-p4-19', 'mtk-p4-20',
      'mtk-p4-21', 'mtk-p4-22', 'mtk-p4-23', 'mtk-p4-24', 'mtk-p4-25', 'mtk-p4-26', 'mtk-p4-27', 'mtk-p4-28', 'mtk-p4-29', 'mtk-p4-30',
    ],
    status: 'terbit',
    izinkanLihatPembahasan: true,
    deteksiPindahTab: true,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T08:00:00Z',
  },
  {
    id: 'pkg-5',
    judul: 'Tryout TKA Bahasa Indonesia SD/MI Paket 2 (UPT Timur 2026 - 30 Soal)',
    mapelId: 'bahasa_indonesia',
    deskripsi: 'Paket latihan lengkap 30 soal TKA Bahasa Indonesia SD/MI (UPT Timur Tahun 2026) berbasis 10 wacana teks & puisi bergambar beserta diagram bagan informasi dan pembahasan.',
    durasiMenit: 60,
    bobotBenar: 4,
    bobotSalah: 0,
    bobotKosong: 0,
    acakSoal: false,
    acakOpsi: false,
    waktuBuka: '2026-01-01T00:00:00Z',
    waktuTutup: '2026-12-31T23:59:59Z',
    kelasAkses: ['semua'],
    soalIds: [
      'bind-p2-1', 'bind-p2-2', 'bind-p2-3', 'bind-p2-4', 'bind-p2-5', 'bind-p2-6', 'bind-p2-7', 'bind-p2-8', 'bind-p2-9', 'bind-p2-10',
      'bind-p2-11', 'bind-p2-12', 'bind-p2-13', 'bind-p2-14', 'bind-p2-15', 'bind-p2-16', 'bind-p2-17', 'bind-p2-18', 'bind-p2-19', 'bind-p2-20',
      'bind-p2-21', 'bind-p2-22', 'bind-p2-23', 'bind-p2-24', 'bind-p2-25', 'bind-p2-26', 'bind-p2-27', 'bind-p2-28', 'bind-p2-29', 'bind-p2-30',
    ],
    status: 'terbit',
    izinkanLihatPembahasan: true,
    deteksiPindahTab: true,
    pembuatId: 'usr-guru-2',
    pembuatNama: 'Siti Rahmawati, S.Pd.',
    createdAt: '2026-02-02T09:00:00Z',
  },
  {
    id: 'pkg-6',
    judul: 'Tryout TKA IPA SD/MI Paket 2 (UPT Timur 2026 - 30 Soal)',
    mapelId: 'ipa',
    deskripsi: 'Paket latihan lengkap 30 soal TKAD Ilmu Pengetahuan Alam (IPA) SD/MI UPT Timur Yogyakarta Tahun 2025/2026 lengkap dengan gambar anatomi, ekosistem, perubahan wujud, energi, gaya, tata surya, diagram gerhana, dan pembahasan.',
    durasiMenit: 60,
    bobotBenar: 4,
    bobotSalah: 0,
    bobotKosong: 0,
    acakSoal: false,
    acakOpsi: false,
    waktuBuka: '2026-01-01T00:00:00Z',
    waktuTutup: '2026-12-31T23:59:59Z',
    kelasAkses: ['semua'],
    soalIds: [
      'ipa-p2-1', 'ipa-p2-2', 'ipa-p2-3', 'ipa-p2-4', 'ipa-p2-5', 'ipa-p2-6', 'ipa-p2-7', 'ipa-p2-8', 'ipa-p2-9', 'ipa-p2-10',
      'ipa-p2-11', 'ipa-p2-12', 'ipa-p2-13', 'ipa-p2-14', 'ipa-p2-15', 'ipa-p2-16', 'ipa-p2-17', 'ipa-p2-18', 'ipa-p2-19', 'ipa-p2-20',
      'ipa-p2-21', 'ipa-p2-22', 'ipa-p2-23', 'ipa-p2-24', 'ipa-p2-25', 'ipa-p2-26', 'ipa-p2-27', 'ipa-p2-28', 'ipa-p2-29', 'ipa-p2-30',
    ],
    status: 'terbit',
    izinkanLihatPembahasan: true,
    deteksiPindahTab: true,
    pembuatId: 'usr-guru-1',
    pembuatNama: 'Budi Santoso, S.Pd.',
    createdAt: '2026-02-02T10:00:00Z',
  },
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'anc-1',
    judul: 'Pelaksanaan Ujian Akhir Semester & Asesmen SD Telah Dibuka',
    konten: 'Seluruh siswa-siswi Kelas 5 dan 6 dihimbau untuk mengerjakan paket latihan Matematika, Bahasa Indonesia, dan IPA. Jangan terburu-buru dan teliti membaca setiap soal.',
    tipe: 'penting',
    tanggal: '2026-02-01',
    penulis: 'Kepala Sekolah SD',
    targetRole: 'semua',
  },
  {
    id: 'anc-2',
    judul: 'Tata Tertib CBT Siswa SD',
    konten: 'Kerjakan soal dengan mandiri dan jujur. Sistem akan mencatat bila peramban ditutup atau berpindah aplikasi. Manfaatkan waktu yang tersedia dengan sebaik-baiknya.',
    tipe: 'info',
    tanggal: '2026-02-05',
    penulis: 'Guru Kelas / Pengawas',
    targetRole: 'murid',
  },
  {
    id: 'anc-3',
    judul: 'Panduan Penyusunan Soal Bergambar & Cerita Ramah Anak',
    konten: 'Bapak/Ibu Guru dapat menyisipkan gambar ilustrasi, wacana dongeng/cerita anak, serta model soal Kategori Benar/Salah yang mudah dipahami murid SD.',
    tipe: 'jadwal',
    tanggal: '2026-02-10',
    penulis: 'Koordinator Kurikulum SD',
    targetRole: 'guru',
  },
];

export const INITIAL_SETTINGS: SystemSettings = {
  namaSekolah: 'SD Unggulan Nusantara',
  logoUrl: '/assets/aistudio/paket_sinau_724f1ed0.jpg',
  tahunAjaran: '2025/2026',
  semester: 'Genap',
  footerNotice: 'PAKET SINAU — Sistem Ujian Berbasis Komputer Sekolah Dasar (CBT SD)',
  maksimalPeringatanTab: 3,
};

// Seed sample completed exam sessions for statistics, curves, and charts
export const INITIAL_SESSIONS: ExamSession[] = [
  // --- Raditya Pratama (usr-murid-1) ---
  {
    id: 'ses-raditya-mtk-1',
    paketId: 'pkg-1',
    paketJudul: 'Latihan Pra-Asesmen: Berhitung Dasar',
    mapelId: 'matematika',
    muridId: 'usr-murid-1',
    muridNama: 'Raditya Pratama',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-02T08:00:00Z',
    waktuSelesai: '2026-02-02T08:31:00Z',
    durasiDetikTerpakai: 1860,
    sisaDetik: 240,
    status: 'selesai',
    shuffledSoalIds: ['mtk-1', 'mtk-2', 'mtk-3', 'mtk-4', 'mtk-5', 'mtk-6', 'mtk-7', 'mtk-8', 'mtk-9', 'mtk-10'],
    jumlahPelanggaranTab: 0,
    totalSkor: 29,
    skorMaksimal: 40,
    persentaseNilai: 72.5,
    jumlahBenar: 7,
    jumlahSalah: 3,
    jumlahKosong: 0,
    answers: {},
  },
  {
    id: 'ses-raditya-bind-1',
    paketId: 'pkg-2',
    paketJudul: 'Tryout TKA Bahasa Indonesia SD/MI 2026 (29 Soal Lengkap)',
    mapelId: 'bahasa_indonesia',
    muridId: 'usr-murid-1',
    muridNama: 'Raditya Pratama',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-08T08:30:00Z',
    waktuSelesai: '2026-02-08T08:58:00Z',
    durasiDetikTerpakai: 1680,
    sisaDetik: 120,
    status: 'selesai',
    shuffledSoalIds: [
      'bind-1', 'bind-2', 'bind-3', 'bind-4', 'bind-5', 'bind-6', 'bind-7', 'bind-8', 'bind-9', 'bind-10',
      'bind-11', 'bind-12', 'bind-13', 'bind-14', 'bind-15', 'bind-16', 'bind-17', 'bind-18', 'bind-19', 'bind-20',
      'bind-21', 'bind-22', 'bind-23', 'bind-24', 'bind-25', 'bind-26', 'bind-27', 'bind-28', 'bind-29',
    ],
    jumlahPelanggaranTab: 0,
    totalSkor: 92.8,
    skorMaksimal: 116,
    persentaseNilai: 80.0,
    jumlahBenar: 23,
    jumlahSalah: 6,
    jumlahKosong: 0,
    answers: {},
  },
  {
    id: 'ses-raditya-mtk-2',
    paketId: 'pkg-1',
    paketJudul: 'Tryout TKA Matematika SD/MI 2026 (30 Soal Lengkap)',
    mapelId: 'matematika',
    muridId: 'usr-murid-1',
    muridNama: 'Raditya Pratama',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-12T08:00:00Z',
    waktuSelesai: '2026-02-12T08:48:00Z',
    durasiDetikTerpakai: 2880,
    sisaDetik: 2520,
    status: 'selesai',
    shuffledSoalIds: ['mtk-1', 'mtk-2', 'mtk-3', 'mtk-4', 'mtk-5', 'mtk-6', 'mtk-7', 'mtk-8', 'mtk-9', 'mtk-10'],
    jumlahPelanggaranTab: 0,
    totalSkor: 34.67,
    skorMaksimal: 40,
    persentaseNilai: 86.7,
    jumlahBenar: 8,
    jumlahSalah: 2,
    jumlahKosong: 0,
    answers: {
      'mtk-1': { questionId: 'mtk-1', modelSoal: 'kategori', state: 'sudah_dijawab', kategoriAnswer: { 'mtk1-stmt-1': 'Benar', 'mtk1-stmt-2': 'Salah', 'mtk1-stmt-3': 'Benar' }, isFullyCorrect: true, scoreAwarded: 4, maxScorePossible: 4 },
      'mtk-2': { questionId: 'mtk-2', modelSoal: 'pilgan', state: 'sudah_dijawab', pilganAnswer: 'C', isFullyCorrect: true, scoreAwarded: 4, maxScorePossible: 4 },
      'mtk-3': { questionId: 'mtk-3', modelSoal: 'mcma', state: 'sudah_dijawab', mcmaAnswer: ['A', 'B'], isFullyCorrect: true, scoreAwarded: 4, maxScorePossible: 4 },
      'mtk-4': { questionId: 'mtk-4', modelSoal: 'pilgan', state: 'sudah_dijawab', pilganAnswer: 'D', isFullyCorrect: true, scoreAwarded: 4, maxScorePossible: 4 },
      'mtk-5': { questionId: 'mtk-5', modelSoal: 'pilgan', state: 'sudah_dijawab', pilganAnswer: 'A', isFullyCorrect: true, scoreAwarded: 4, maxScorePossible: 4 },
      'mtk-6': { questionId: 'mtk-6', modelSoal: 'pilgan', state: 'sudah_dijawab', pilganAnswer: 'C', isFullyCorrect: true, scoreAwarded: 4, maxScorePossible: 4 },
      'mtk-7': { questionId: 'mtk-7', modelSoal: 'kategori', state: 'sudah_dijawab', kategoriAnswer: { 'mtk7-stmt-1': 'Salah', 'mtk7-stmt-2': 'Benar', 'mtk7-stmt-3': 'Salah' }, isFullyCorrect: false, scoreAwarded: 2.67, maxScorePossible: 4 },
      'mtk-8': { questionId: 'mtk-8', modelSoal: 'pilgan', state: 'sudah_dijawab', pilganAnswer: 'A', isFullyCorrect: true, scoreAwarded: 4, maxScorePossible: 4 },
      'mtk-9': { questionId: 'mtk-9', modelSoal: 'mcma', state: 'sudah_dijawab', mcmaAnswer: ['B'], isFullyCorrect: false, scoreAwarded: 2, maxScorePossible: 4 },
      'mtk-10': { questionId: 'mtk-10', modelSoal: 'pilgan', state: 'sudah_dijawab', pilganAnswer: 'C', isFullyCorrect: true, scoreAwarded: 4, maxScorePossible: 4 },
    },
  },
  {
    id: 'ses-raditya-ipa-1',
    paketId: 'pkg-3',
    paketJudul: 'Tryout TKA IPAS / Literasi Sains SD/MI 2026 (30 Soal Lengkap)',
    mapelId: 'ipa',
    muridId: 'usr-murid-1',
    muridNama: 'Raditya Pratama',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-20T09:00:00Z',
    waktuSelesai: '2026-02-20T09:42:00Z',
    durasiDetikTerpakai: 2520,
    sisaDetik: 1080,
    status: 'selesai',
    shuffledSoalIds: [
      'ipa-1', 'ipa-2', 'ipa-3', 'ipa-4', 'ipa-5', 'ipa-6', 'ipa-7', 'ipa-8', 'ipa-9', 'ipa-10',
      'ipa-11', 'ipa-12', 'ipa-13', 'ipa-14', 'ipa-15', 'ipa-16', 'ipa-17', 'ipa-18', 'ipa-19', 'ipa-20',
      'ipa-21', 'ipa-22', 'ipa-23', 'ipa-24', 'ipa-25', 'ipa-26', 'ipa-27', 'ipa-28', 'ipa-29', 'ipa-30',
    ],
    jumlahPelanggaranTab: 0,
    totalSkor: 111,
    skorMaksimal: 120,
    persentaseNilai: 92.5,
    jumlahBenar: 27,
    jumlahSalah: 3,
    jumlahKosong: 0,
    answers: {},
  },

  // --- Annisa Rahmawati (usr-murid-2) ---
  {
    id: 'ses-annisa-mtk-1',
    paketId: 'pkg-1',
    paketJudul: 'Tryout TKA Matematika SD/MI 2026 (30 Soal Lengkap)',
    mapelId: 'matematika',
    muridId: 'usr-murid-2',
    muridNama: 'Annisa Rahmawati',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-05T08:00:00Z',
    waktuSelesai: '2026-02-05T08:30:00Z',
    durasiDetikTerpakai: 1800,
    sisaDetik: 300,
    status: 'selesai',
    shuffledSoalIds: ['mtk-1', 'mtk-2', 'mtk-3', 'mtk-4', 'mtk-5', 'mtk-6', 'mtk-7', 'mtk-8', 'mtk-9', 'mtk-10'],
    jumlahPelanggaranTab: 0,
    totalSkor: 33,
    skorMaksimal: 40,
    persentaseNilai: 82.5,
    jumlahBenar: 8,
    jumlahSalah: 2,
    jumlahKosong: 0,
    answers: {},
  },
  {
    id: 'ses-annisa-bind',
    paketId: 'pkg-2',
    paketJudul: 'Tryout TKA Bahasa Indonesia SD/MI 2026 (29 Soal Lengkap)',
    mapelId: 'bahasa_indonesia',
    muridId: 'usr-murid-2',
    muridNama: 'Annisa Rahmawati',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-14T09:00:00Z',
    waktuSelesai: '2026-02-14T09:32:00Z',
    durasiDetikTerpakai: 1920,
    sisaDetik: 480,
    status: 'selesai',
    shuffledSoalIds: [
      'bind-1', 'bind-2', 'bind-3', 'bind-4', 'bind-5', 'bind-6', 'bind-7', 'bind-8', 'bind-9', 'bind-10',
      'bind-11', 'bind-12', 'bind-13', 'bind-14', 'bind-15', 'bind-16', 'bind-17', 'bind-18', 'bind-19', 'bind-20',
      'bind-21', 'bind-22', 'bind-23', 'bind-24', 'bind-25', 'bind-26', 'bind-27', 'bind-28', 'bind-29',
    ],
    jumlahPelanggaranTab: 0,
    totalSkor: 110.2,
    skorMaksimal: 116,
    persentaseNilai: 95.0,
    jumlahBenar: 27,
    jumlahSalah: 2,
    jumlahKosong: 0,
    answers: {},
  },
  {
    id: 'ses-annisa-ipa-1',
    paketId: 'pkg-3',
    paketJudul: 'Tryout TKA IPAS / Literasi Sains SD/MI 2026 (30 Soal Lengkap)',
    mapelId: 'ipa',
    muridId: 'usr-murid-2',
    muridNama: 'Annisa Rahmawati',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-24T10:00:00Z',
    waktuSelesai: '2026-02-24T10:40:00Z',
    durasiDetikTerpakai: 2400,
    sisaDetik: 1200,
    status: 'selesai',
    shuffledSoalIds: [
      'ipa-1', 'ipa-2', 'ipa-3', 'ipa-4', 'ipa-5', 'ipa-6', 'ipa-7', 'ipa-8', 'ipa-9', 'ipa-10',
      'ipa-11', 'ipa-12', 'ipa-13', 'ipa-14', 'ipa-15', 'ipa-16', 'ipa-17', 'ipa-18', 'ipa-19', 'ipa-20',
      'ipa-21', 'ipa-22', 'ipa-23', 'ipa-24', 'ipa-25', 'ipa-26', 'ipa-27', 'ipa-28', 'ipa-29', 'ipa-30',
    ],
    jumlahPelanggaranTab: 0,
    totalSkor: 108,
    skorMaksimal: 120,
    persentaseNilai: 90.0,
    jumlahBenar: 27,
    jumlahSalah: 3,
    jumlahKosong: 0,
    answers: {},
  },

  // --- Fajar Nugraha (usr-murid-3) ---
  {
    id: 'ses-fajar-mtk-1',
    paketId: 'pkg-1',
    paketJudul: 'Tryout TKA Matematika SD/MI 2026 (30 Soal Lengkap)',
    mapelId: 'matematika',
    muridId: 'usr-murid-3',
    muridNama: 'Fajar Nugraha',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-03T08:00:00Z',
    waktuSelesai: '2026-02-03T08:34:00Z',
    durasiDetikTerpakai: 2040,
    sisaDetik: 60,
    status: 'selesai',
    shuffledSoalIds: ['mtk-1', 'mtk-2', 'mtk-3', 'mtk-4', 'mtk-5', 'mtk-6', 'mtk-7', 'mtk-8', 'mtk-9', 'mtk-10'],
    jumlahPelanggaranTab: 0,
    totalSkor: 26,
    skorMaksimal: 40,
    persentaseNilai: 65.0,
    jumlahBenar: 6,
    jumlahSalah: 4,
    jumlahKosong: 0,
    answers: {},
  },
  {
    id: 'ses-fajar-ipa',
    paketId: 'pkg-3',
    paketJudul: 'Tryout TKA IPAS / Literasi Sains SD/MI 2026 (30 Soal Lengkap)',
    mapelId: 'ipa',
    muridId: 'usr-murid-3',
    muridNama: 'Fajar Nugraha',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-15T10:00:00Z',
    waktuSelesai: '2026-02-15T10:44:00Z',
    durasiDetikTerpakai: 2640,
    sisaDetik: 960,
    status: 'selesai',
    shuffledSoalIds: [
      'ipa-1', 'ipa-2', 'ipa-3', 'ipa-4', 'ipa-5', 'ipa-6', 'ipa-7', 'ipa-8', 'ipa-9', 'ipa-10',
      'ipa-11', 'ipa-12', 'ipa-13', 'ipa-14', 'ipa-15', 'ipa-16', 'ipa-17', 'ipa-18', 'ipa-19', 'ipa-20',
      'ipa-21', 'ipa-22', 'ipa-23', 'ipa-24', 'ipa-25', 'ipa-26', 'ipa-27', 'ipa-28', 'ipa-29', 'ipa-30',
    ],
    jumlahPelanggaranTab: 1,
    totalSkor: 102,
    skorMaksimal: 120,
    persentaseNilai: 85.0,
    jumlahBenar: 25,
    jumlahSalah: 5,
    jumlahKosong: 0,
    answers: {},
  },
  {
    id: 'ses-fajar-bind-1',
    paketId: 'pkg-2',
    paketJudul: 'Tryout TKA Bahasa Indonesia SD/MI 2026 (29 Soal Lengkap)',
    mapelId: 'bahasa_indonesia',
    muridId: 'usr-murid-3',
    muridNama: 'Fajar Nugraha',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-26T08:00:00Z',
    waktuSelesai: '2026-02-26T08:26:00Z',
    durasiDetikTerpakai: 1560,
    sisaDetik: 240,
    status: 'selesai',
    shuffledSoalIds: [
      'bind-1', 'bind-2', 'bind-3', 'bind-4', 'bind-5', 'bind-6', 'bind-7', 'bind-8', 'bind-9', 'bind-10',
      'bind-11', 'bind-12', 'bind-13', 'bind-14', 'bind-15', 'bind-16', 'bind-17', 'bind-18', 'bind-19', 'bind-20',
      'bind-21', 'bind-22', 'bind-23', 'bind-24', 'bind-25', 'bind-26', 'bind-27', 'bind-28', 'bind-29',
    ],
    jumlahPelanggaranTab: 0,
    totalSkor: 92.8,
    skorMaksimal: 116,
    persentaseNilai: 80.0,
    jumlahBenar: 23,
    jumlahSalah: 6,
    jumlahKosong: 0,
    answers: {},
  },

  // --- Zahra Aulia (usr-murid-4) ---
  {
    id: 'ses-zahra-bind-1',
    paketId: 'pkg-2',
    paketJudul: 'Tryout TKA Bahasa Indonesia SD/MI 2026 (29 Soal Lengkap)',
    mapelId: 'bahasa_indonesia',
    muridId: 'usr-murid-4',
    muridNama: 'Zahra Aulia',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-06T09:00:00Z',
    waktuSelesai: '2026-02-06T09:28:00Z',
    durasiDetikTerpakai: 1680,
    sisaDetik: 120,
    status: 'selesai',
    shuffledSoalIds: [
      'bind-1', 'bind-2', 'bind-3', 'bind-4', 'bind-5', 'bind-6', 'bind-7', 'bind-8', 'bind-9', 'bind-10',
      'bind-11', 'bind-12', 'bind-13', 'bind-14', 'bind-15', 'bind-16', 'bind-17', 'bind-18', 'bind-19', 'bind-20',
      'bind-21', 'bind-22', 'bind-23', 'bind-24', 'bind-25', 'bind-26', 'bind-27', 'bind-28', 'bind-29',
    ],
    jumlahPelanggaranTab: 0,
    totalSkor: 90,
    skorMaksimal: 116,
    persentaseNilai: 77.6,
    jumlahBenar: 22,
    jumlahSalah: 6,
    jumlahKosong: 1,
    answers: {},
  },
  {
    id: 'ses-zahra-mtk-1',
    paketId: 'pkg-1',
    paketJudul: 'Tryout TKA Matematika SD/MI 2026 (30 Soal Lengkap)',
    mapelId: 'matematika',
    muridId: 'usr-murid-4',
    muridNama: 'Zahra Aulia',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-18T08:00:00Z',
    waktuSelesai: '2026-02-18T08:30:00Z',
    durasiDetikTerpakai: 1800,
    sisaDetik: 300,
    status: 'selesai',
    shuffledSoalIds: ['mtk-1', 'mtk-2', 'mtk-3', 'mtk-4', 'mtk-5', 'mtk-6', 'mtk-7', 'mtk-8', 'mtk-9', 'mtk-10'],
    jumlahPelanggaranTab: 0,
    totalSkor: 34,
    skorMaksimal: 40,
    persentaseNilai: 85.0,
    jumlahBenar: 8,
    jumlahSalah: 2,
    jumlahKosong: 0,
    answers: {},
  },
  {
    id: 'ses-zahra-ipa-1',
    paketId: 'pkg-3',
    paketJudul: 'Tryout TKA IPAS / Literasi Sains SD/MI 2026 (30 Soal Lengkap)',
    mapelId: 'ipa',
    muridId: 'usr-murid-4',
    muridNama: 'Zahra Aulia',
    kelasNama: 'Kelas 6A',
    waktuMulai: '2026-02-28T09:00:00Z',
    waktuSelesai: '2026-02-28T09:40:00Z',
    durasiDetikTerpakai: 2400,
    sisaDetik: 1200,
    status: 'selesai',
    shuffledSoalIds: [
      'ipa-1', 'ipa-2', 'ipa-3', 'ipa-4', 'ipa-5', 'ipa-6', 'ipa-7', 'ipa-8', 'ipa-9', 'ipa-10',
      'ipa-11', 'ipa-12', 'ipa-13', 'ipa-14', 'ipa-15', 'ipa-16', 'ipa-17', 'ipa-18', 'ipa-19', 'ipa-20',
      'ipa-21', 'ipa-22', 'ipa-23', 'ipa-24', 'ipa-25', 'ipa-26', 'ipa-27', 'ipa-28', 'ipa-29', 'ipa-30',
    ],
    jumlahPelanggaranTab: 0,
    totalSkor: 108,
    skorMaksimal: 120,
    persentaseNilai: 90.0,
    jumlahBenar: 27,
    jumlahSalah: 3,
    jumlahKosong: 0,
    answers: {},
  },
];
