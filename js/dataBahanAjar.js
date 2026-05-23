const upbjjList = ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar", "Bandung", "Yogyakarta", "Medan"];

const kategoriList = ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"];

const pengirimanList = [
  { kode: "JNE-REG", nama: "JNE Regular" },
  { kode: "JNE-EXP", nama: "JNE Express" }
];

const paket = [
  {
    kode: "PAKET-UT-001",
    nama: "PAKET IPS Dasar",
    isi: ["EKMA4116", "EKMA4115"],
    harga: 120000
  },
  {
    kode: "PAKET-UT-002",
    nama: "PAKET IPA Dasar",
    isi: ["BIOL4201", "FISIP4001"],
    harga: 140000
  },
  {
    kode: "PAKET-UT-003",
    nama: "PAKET Manajemen Lengkap",
    isi: ["EKMA4116", "EKMA4115", "ADBI4434"],
    harga: 195000
  },
  {
    kode: "PAKET-UT-004",
    nama: "PAKET Pendidikan Anak",
    isi: ["PAUD4401", "PDGK4502"],
    harga: 145000
  }
];

const stok = [
  {
    kode: "EKMA4116",
    judul: "Pengantar Manajemen",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A3",
    harga: 65000,
    qty: 28,
    safety: 20,
    catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
  },
  {
    kode: "EKMA4115",
    judul: "Pengantar Akuntansi",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A4",
    harga: 60000,
    qty: 7,
    safety: 15,
    catatanHTML: "<strong>Cover baru</strong>"
  },
  {
    kode: "BIOL4201",
    judul: "Biologi Umum (Praktikum)",
    kategori: "Praktikum",
    upbjj: "Surabaya",
    lokasiRak: "R3-B2",
    harga: 80000,
    qty: 12,
    safety: 10,
    catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
  },
  {
    kode: "FISIP4001",
    judul: "Dasar-Dasar Sosiologi",
    kategori: "MK Pilihan",
    upbjj: "Makassar",
    lokasiRak: "R2-C1",
    harga: 55000,
    qty: 2,
    safety: 8,
    catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
  },
  {
    kode: "ADBI4434",
    judul: "Manajemen Strategik",
    kategori: "MK Pilihan",
    upbjj: "Jakarta",
    lokasiRak: "R1-B2",
    harga: 78000,
    qty: 0,
    safety: 10,
    catatanHTML: "<b style='color:red'>STOK HABIS</b> &mdash; tunggu kiriman pusat"
  },
  {
    kode: "PAUD4401",
    judul: "Perkembangan Anak Usia Dini",
    kategori: "MK Wajib",
    upbjj: "Bandung",
    lokasiRak: "R4-A1",
    harga: 70000,
    qty: 204,
    safety: 80,
    catatanHTML: "<i>Edisi 4</i>"
  },
  {
    kode: "PDGK4502",
    judul: "Pengembangan Kurikulum & Pembelajaran",
    kategori: "Problem-Based",
    upbjj: "Yogyakarta",
    lokasiRak: "R4-B3",
    harga: 75000,
    qty: 88,
    safety: 40,
    catatanHTML: "<i>Edisi 1</i>"
  },
  {
    kode: "MATA4101",
    judul: "Kalkulus I",
    kategori: "Praktikum",
    upbjj: "Medan",
    lokasiRak: "R3-C4",
    harga: 65000,
    qty: 0,
    safety: 25,
    catatanHTML: "<b>Habis</b> &mdash; permintaan tinggi"
  },
  {
    kode: "SKOM4101",
    judul: "Pengantar Sosiologi",
    kategori: "MK Pilihan",
    upbjj: "Denpasar",
    lokasiRak: "R2-A7",
    harga: 60000,
    qty: 60,
    safety: 30,
    catatanHTML: "<b>Stok aman</b>"
  },
  {
    kode: "FISI4101",
    judul: "Pengantar Ilmu Politik",
    kategori: "MK Pilihan",
    upbjj: "Padang",
    lokasiRak: "R2-A9",
    harga: 62000,
    qty: 90,
    safety: 30,
    catatanHTML: "<i>Edisi 2</i>"
  },
  {
    kode: "KIMI4421",
    judul: "Kimia Organik",
    kategori: "Praktikum",
    upbjj: "Surabaya",
    lokasiRak: "R3-C6",
    harga: 82000,
    qty: 22,
    safety: 25,
    catatanHTML: "Menipis"
  },
  {
    kode: "MKDU4111",
    judul: "Pendidikan Kewarganegaraan",
    kategori: "MK Wajib",
    upbjj: "Makassar",
    lokasiRak: "R1-D4",
    harga: 50000,
    qty: 15,
    safety: 30,
    catatanHTML: "Catatan: cek tanggal kadaluarsa cetakan"
  }
];

// Tracking DO disimpan sebagai object yang di-key oleh nomorDO
const tracking = {
  "DO2025-0001": {
    nim: "123456789",
    nama: "Rina Wulandari",
    status: "Dalam Perjalanan",
    ekspedisi: "JNE Regular",
    tanggalKirim: "2025-08-25",
    paket: "PAKET-UT-001",
    total: 120000,
    perjalanan: [
      { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
      { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
      { waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
    ]
  },
  "DO2025-0002": {
    nim: "052475207",
    nama: "Dhimas Atha Abdillah",
    status: "Diterima",
    ekspedisi: "JNE Express",
    tanggalKirim: "2025-09-01",
    paket: "PAKET-UT-002",
    total: 140000,
    perjalanan: [
      { waktu: "2025-09-01 08:30:00", keterangan: "Penerimaan di Loket Pusat" },
      { waktu: "2025-09-01 15:00:00", keterangan: "Tiba di Hub Bandung" },
      { waktu: "2025-09-02 10:15:00", keterangan: "Selesai Antar. Penerima: Dhimas Atha Abdillah" }
    ]
  }
};
