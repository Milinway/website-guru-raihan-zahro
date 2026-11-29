/* ============================================================
   DATA UCAPAN PER ORANG (27 siswa, urut absen)
   ------------------------------------------------------------
   - Foto bulat  : assets/head/NN.webp    (NN = nomor absen, 01–27)
   - Foto profil : assets/profil/NN.webp  (sudah ada nama di gambar)
   - Ganti isi "pesan" tiap orang di bawah ini dengan ucapan aslinya.
   ============================================================ */
const fitrah = "mangat ustadrehan walaupun sering teriak mulu";
const syamil = "Makasih ya ust ustadz udah ngajarin kita semua. Terima kasih atas bimbingannya selama ini, semoga selalu menjadi guru yang hebat dan menginspirasi banyak orang. Selamat Hari Guru!";
const rustu = "makasih atas segala bimbingannya dan semoga ustadz dan ustadzah sehat selalu dan selalu mengingat kami";
const mujek = "semoga ustadzah zahro cepat nikah dan selalu sehat, terima kasih atas bimbingannya selama ini, selamat hari guru!";
const nabil = "lopyu ustd ustzh";
const pojan = "Ungkapan terima kasih yang sebesar besarnya saya ucapkan untuk Ustadz dan Ustadzah yang selalu sabar menghadapi kami dengan segala tingkah dan cerita. Terima kasih sudah menjadi tempat kami belajar, bertanya, dan memperbaiki diri. Semoga setiap ilmu yang diberikan menjadi amal jariyah, setiap lelah menjadi pahala, dan setiap kebaikan dibalas dengan keberkahan dari Allah SWT. Semoga semangat mendidiknya nggak pernah padam. Barakallahu fiikum, Ustadz dan Ustadzah";
const fatih = "buat ust rehan semoga makin sabar menghadapi kami semua yang agak agak, buat ustadzah zahro semoga cepat nikah dan dilancarkan rezekinya <3";
const zikri = "Selamat Hari Guru! Terima kasih sudah selalu sabar ngajarin, membimbing, dan berbagi banyak ilmu. Semoga Ustadz/ah selalu sehat dan bahagia. Terima kasih sudah jadi bagian penting dalam perjalanan kami.";
const zaldi = "Selamat Hari guru ustadz dan Ustadzah, semoga ustadz dan ustadzah sehat selalu";
const najib = "semangat trus ust ustadzah lov u <3";
const achni = "selamat hari guru, wish u the best";
const danish = "panjang umur ust ustadzah selamat hari guru";
const reza = "terima kasih ust ustadzah atas bimbingannya selama ini, semoga selalu sehat dan bahagia. selamat hari guru!";
const angga = "semoga sukses hingga bertemu di surga nanti";
const mamat = "Selamat Hari Guru, U Zahro! Terima kasih banyak sudah menjadi guru yang sabar dalam membimbing dan mengajari kami. Terima kasih karena selama ini U Zahro tidak pernah lelah menghadapi tingkah laku kami, mengingatkan kami ketika salah, dan tetap berusaha memberikan yang terbaik untuk kami. Maaf kalau selama ini saya sering membuat U Zahro kesal, terkadang kurang memperhatikan saat dijelaskan, atau melakukan hal-hal yang mungkin membuat U Zahro kecewa. Saya sadar bahwa menjadi seorang guru bukanlah hal yang mudah, apalagi harus menghadapi banyak murid dengan sifat dan tingkah laku yang berbeda-beda. Saya orang yang tidak selalu bisa menunjukkan rasa terima kasih secara langsung, tetapi saya sangat menghargai setiap ilmu, nasihat, dan kesabaran yang U Zahro berikan. Semoga semua hal baik yang U Zahro ajarkan bisa menjadi bekal untuk masa depan saya. Semoga U Zahro selalu sehat, dimudahkan urusannya, dan selalu diberikan kesabaran dalam menjalani hari-hari. Semoga U Zahro selalu bah";
const deden = "";
const raihan = "selamat sidrap ku 😎🤙 selamat al furqon ku 🕌🫰";
const viqram = "semoga ilmu yang kalian berikan bermanfaat hingga kami sukses, selamat hari guru ustadz dan ustadzah ku";
const chalim = "Selamat Hari Guru, ustad Rehan sma ustadzah Zahro! Terima kasih banyak sudah sabar ngajarin dan ngebimbing selama ini. Sehat selalu dan berkah terus ilmunya ustad/zah";
const zx = "Terima kasih saya ucapkan kepada ustdadz dan ustadzah atas ilmu dan kesabaran dalam mendidik kami, semoga segala perjuangan dan kesabaran yang telah ustadz dan ustadzah berikan, allah membalas berlipat-ganda di yaumil akhir kelak";
const hilmi = "Terima kasih ustadz dan ustadzah yang telah menjadi salah satu alasan mengapa ruang kelas bukan sekadar tempat belajar, melainkan tempat kami bertumbuh";
const dani = "semoga apa yang selalu dzah zahro lakukan buat kita selalu dikenang sepanjang masa";
const PESAN_CONTOH = "Selamat Hari Guru! Terima kasih atas bimbingan dan dedikasi Anda dalam mendidik kami. Semoga selalu sehat dan bahagia. 🙏📚";
const vio = "Terima Kasih Saya Ucapkan, Barakallah fii Ilmi, Semoga Allah membalas setiap ilmu yang diajarkan dengan pahala jariyah yang terus mengalir dan Semoga setiap langkah pengabdian bernilai ibadah dan membawa keberkahan Ustadz Dan Ustadzah";
const alep = "";
const alif = "selamats guru harie weeeey, sehat selalu panjang umur guru terhebat 12";
const ferry = "hepi techer dey ust dan zah";
const nanda = "selamat paling selamat amor sidrap,selamat paling selamat juga best guru yg gak pernah marah sedikit pun";

const SISWA = [
  { nama: "Ahmad Faiz Fitrah Athallah", pesan: fitrah },
  { nama: "Ahmad Mudzaky Al Magroiby", pesan: mujek },
  { nama: "Airlangga Dwi Satriyanto", pesan: angga },
  { nama: "Alif Fatih Sudrajat", pesan: alif },
  { nama: "Ananda Putra Vharis", pesan: nanda },
  { nama: "Danish Mirza Al Athar", pesan: danish },
  { nama: "Fachreza Aqmal Liyan Pradana", pesan: reza },
  { nama: "Fathi Hylmi Dzakwan", pesan: hilmi },
  { nama: "Fauzan Lathyf Sujana", pesan: pojan },
  { nama: "Ferry Dwi Putra", pesan: PESAN_CONTOH },
  { nama: "Khairan Najib Anwar", pesan: najib },
  { nama: "Muhammad Achni Irham Alfansyah", pesan: achni },
  { nama: "Muhammad Al Fatih Chalim", pesan: chalim },
  { nama: "Muhammad Denhaaq Putra Silalahi", pesan: deden },
  { nama: "Muhammad Fatih Ilham Asy Syathir", pesan: fatih },
  { nama: "Muhammad Fauzan Fadilah", pesan: zx },
  { nama: "Muhammad Nabil Rafi' Kumara", pesan: nabil },
  { nama: "Muhammad Rizky Allif Ayatullah", pesan: PESAN_CONTOH },
  { nama: "Muhammad Sahrudin Armadani", pesan: dani },
  { nama: "Muhammad Viqram Al Amin Saputra", pesan: viqram},
  { nama: "Muhammad Zikri Ramadhani", pesan: zikri },
  { nama: "Muqsith Abdul Aziz", pesan: mamat},
  { nama: "Pastika Fayyadh Gaviota", pesan: vio },
  { nama: "Raihan Rafan Al Tamis", pesan: raihan },
  { nama: "Rizaldi Maulana Ridho", pesan: zaldi },
  { nama: "Rustu Ahmad Hafizh", pesan: rustu },
  { nama: "Syamil Hilmi Abdillah", pesan: syamil },
];
