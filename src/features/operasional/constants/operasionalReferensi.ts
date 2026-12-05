export interface OperasionalReferensiData {
  penerima: string[];
  periode: string[];
  gelombang: string[];
  jalurPendaftaran: string[];
  sistemKuliah: string[];
  programStudi: string[];
  unitKerja: string[];
  statusMahasiswa: string[];
  aturanAkademik: string[];
  jenisAkun: string[];
  frekuensi: string[];
  kelompok: string[];
  kelompokUkt: string[];
  angkatan: string[];
  statusKuliah: string[];
  statusTagihan: string[];
  jenisTagihan: string[];
}

export const OPERASIONAL_REFERENSI: OperasionalReferensiData = {
  penerima: ["Mahasiswa", "Pendaftar"],
  periode: [
    "-- Semua --",
    "2026 Ganjil",
    "2026 Genap",
    "2025 Ganjil",
    "2025 Genap",
    "2024 Ganjil",
    "2024 Genap",
    "2023 Ganjil",
    "2023 Genap",
  ],
  gelombang: [
    "-- Semua Gelombang --",
    "Gelombang 1",
    "Gelombang 2",
    "Gelombang 3",
    "KIP A",
    "KIP B",
    "KIP C",
  ],
  jalurPendaftaran: [
    "-- Semua --",
    "BEASISWA KIP",
    "SELEKSI MANDIRI",
    "BEASISWA PRESTASI",
    "SBMPTN",
    "SNMPTN",
    "PMDK",
    "Undangan",
    "Reguler",
    "Transfer",
  ],
  sistemKuliah: [
    "-- Semua Sistem Kuliah --",
    "Reguler",
    "Reguler Sore",
    "Kelas Karyawan",
    "Karyawan RPL",
  ],
  programStudi: [
    "-- Semua --",
    "Universitas Ibn Khaldun",
    "S1 - Akuntansi",
    "S1 - Ilmu Hukum",
    "S1 - Teknik Sipil",
    "S1 - Teknik Informatika",
    "S1 - Sistem Informasi",
    "S1 - Manajemen",
    "S2 - Pendidikan Agama Islam (S2)",
  ],
  unitKerja: [
    "Universitas Ibn Khaldun",
    "Fakultas Agama Islam",
    "Fakultas Keguruan dan Ilmu Pendidikan",
    "Fakultas Ekonomi dan Bisnis",
    "Fakultas Teknik dan Sains",
    "Fakultas Hukum",
    "Fakultas Ilmu Kesehatan",
    "Sekolah Pascasarjana",
  ],
  statusMahasiswa: [
    "-- Semua --",
    "Aktif",
    "Cuti",
    "Non Aktif",
    "Lulus",
    "Keluar",
    "Drop Out",
  ],
  aturanAkademik: [
    "KHS - Melihat KHS",
    "KRS - Melakukan KRS",
    "UAS - Mengikuti UAS",
    "UTS - Mengikuti UTS",
    "Perwalian - Melakukan Perwalian",
    "KKN - Mengikuti KKN",
  ],
  jenisAkun: [
    "-- Semua --",
    "Biaya Kuliah",
    "Biaya Registrasi",
    "Biaya Wisuda",
    "UKT",
  ],
  frekuensi: ["-- Semua --", "Harian", "Bulanan", "Semesteran", "Tahunan"],
  kelompok: [
    "-- Semua Kelompok --",
    "01 - Kuliah",
    "UKT",
    "SPP",
    "Denda",
    "Wisuda",
    "Praktikum",
  ],
  kelompokUkt: [
    "-- Semua Kelompok UKT --",
    "Kelompok UKT 1",
    "Kelompok UKT 2",
    "Kelompok UKT 3",
    "Kelompok UKT 4",
    "Kelompok UKT 5",
  ],
  angkatan: [
    "-- Semua --",
    "2027 Ganjil",
    "2026 Ganjil",
    "2026 Genap",
    "2025 Ganjil",
    "2025 Genap",
    "2024 Ganjil",
    "2023 Ganjil",
    "2022 Ganjil",
  ],
  statusKuliah: [
    "-- Semua Status Kuliah --",
    "Tidak Memiliki AKM",
    "Aktif",
    "Cuti",
    "Sedang Double Degree",
    "Kampus Merdeka",
    "Non Aktif",
    "Lulus",
    "Keluar",
    "Drop Out",
  ],
  statusTagihan: [
    "-- Semua Status Tagihan --",
    "Lunas",
    "Belum Lunas",
    "Menunggu Pembayaran",
    "Dibatalkan",
  ],
  jenisTagihan: [
    "-- Semua Jenis Tagihan --",
    "BPP Pokok",
    "BPP SKS",
    "UKT",
    "Praktikum",
    "Wisuda",
  ],
};

