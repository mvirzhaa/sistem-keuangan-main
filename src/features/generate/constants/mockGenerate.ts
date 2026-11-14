import type {
  DetailMonitoringGenerateTagihanItem,
  DetailMonitoringGenerateTagihanPendaftarItem,
} from "../services/generate.api";
import { matchesGenerateUnitFilter } from "./generateReferensi";

export const MOCK_DETAIL_MONITORING_GENERATE_TAGIHAN_MAHASISWA: DetailMonitoringGenerateTagihanItem[] = [
  {
    "id": "1",
    "nim": "231106040901",
    "nama": "MUHAMMAD ALIF FADILLAH",
    "periodeMasuk": "2023 Ganjil",
    "unit": "S1 - Teknik Informatika",
    "fakultas": "Fakultas Teknik",
    "status": "A",
    "sks": 21,
    "jenisAkun": "1018 - UKT",
    "nominalTarif": 4750000,
    "nominalPotongan": 500000,
    "nominalSekarang": 4250000,
    "cicilanKe": 1,
    "periodeTagihan": "2027 Genap",
    "gelombang": "Gelombang 1",
    "jalur": "Mandiri",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "2",
    "nim": "231106040902",
    "nama": "SITI AISYAH NURUL HUDA",
    "periodeMasuk": "2023 Ganjil",
    "unit": "S1 - Akuntansi",
    "fakultas": "Fakultas Ekonomi dan Bisnis",
    "status": "A",
    "sks": 20,
    "jenisAkun": "1018 - UKT",
    "nominalTarif": 4250000,
    "nominalPotongan": 0,
    "nominalSekarang": 4250000,
    "cicilanKe": 1,
    "periodeTagihan": "2027 Genap",
    "gelombang": "Gelombang 1",
    "jalur": "SNMPTN",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "3",
    "nim": "231106040903",
    "nama": "DIMAS PRASETYO AJI",
    "periodeMasuk": "2023 Ganjil",
    "unit": "S1 - Ilmu Hukum",
    "fakultas": "Fakultas Hukum",
    "status": "A",
    "sks": 22,
    "jenisAkun": "1018 - UKT",
    "nominalTarif": 4500000,
    "nominalPotongan": 750000,
    "nominalSekarang": 3750000,
    "cicilanKe": 1,
    "periodeTagihan": "2025 Genap",
    "gelombang": "Gelombang 2",
    "jalur": "Mandiri",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "4",
    "nim": "231106040904",
    "nama": "NURUL HIDAYATI",
    "periodeMasuk": "2022 Ganjil",
    "unit": "S1 - Pendidikan Agama Islam",
    "fakultas": "Fakultas Keguruan dan Ilmu Pendidikan",
    "status": "A",
    "sks": 24,
    "jenisAkun": "1061 - SPP",
    "nominalTarif": 3800000,
    "nominalPotongan": 0,
    "nominalSekarang": 3800000,
    "cicilanKe": 1,
    "periodeTagihan": "2025 Genap",
    "gelombang": "Gelombang 1",
    "jalur": "SBMPTN",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "5",
    "nim": "231106040905",
    "nama": "FACHRI ARDIANSYAH",
    "periodeMasuk": "2023 Ganjil",
    "unit": "S1 - Manajemen",
    "fakultas": "Fakultas Ekonomi dan Bisnis",
    "status": "A",
    "sks": 20,
    "jenisAkun": "1018 - UKT",
    "nominalTarif": 4500000,
    "nominalPotongan": 0,
    "nominalSekarang": 4500000,
    "cicilanKe": 2,
    "periodeTagihan": "2025 Genap",
    "gelombang": "Gelombang 1",
    "jalur": "Mandiri",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "6",
    "nim": "231106040906",
    "nama": "ZAHRA NABILA KUSUMA",
    "periodeMasuk": "2023 Ganjil",
    "unit": "S1 - Kesehatan Masyarakat",
    "fakultas": "Fakultas Ilmu Kesehatan",
    "status": "A",
    "sks": 19,
    "jenisAkun": "1018 - UKT",
    "nominalTarif": 4800000,
    "nominalPotongan": 1000000,
    "nominalSekarang": 3800000,
    "cicilanKe": 1,
    "periodeTagihan": "2027 Genap",
    "gelombang": "Gelombang 2",
    "jalur": "Prestasi",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "7",
    "nim": "221106040810",
    "nama": "BAGAS DWI SAPUTRA",
    "periodeMasuk": "2022 Ganjil",
    "unit": "S1 - Teknik Elektro",
    "fakultas": "Fakultas Teknik",
    "status": "A",
    "sks": 21,
    "jenisAkun": "1250 - Biaya KKN",
    "nominalTarif": 1250000,
    "nominalPotongan": 0,
    "nominalSekarang": 1250000,
    "cicilanKe": 1,
    "periodeTagihan": "2025 Genap",
    "gelombang": "Gelombang 1",
    "jalur": "Mandiri",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "8",
    "nim": "211106040702",
    "nama": "INTAN PERMATASARI",
    "periodeMasuk": "2021 Ganjil",
    "unit": "S1 - Pendidikan Guru Sekolah Dasar",
    "fakultas": "Fakultas Keguruan dan Ilmu Pendidikan",
    "status": "A",
    "sks": 6,
    "jenisAkun": "7133 - Sidang Skripsi",
    "nominalTarif": 1750000,
    "nominalPotongan": 250000,
    "nominalSekarang": 1500000,
    "cicilanKe": 1,
    "periodeTagihan": "2026 Genap",
    "gelombang": "Gelombang 1",
    "jalur": "SBMPTN",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "9",
    "nim": "231106040915",
    "nama": "RAYHAN KURNIAWAN",
    "periodeMasuk": "2023 Ganjil",
    "unit": "S1 - Bisnis Digital",
    "fakultas": "Fakultas Ekonomi dan Bisnis",
    "status": "A",
    "sks": 20,
    "jenisAkun": "1018 - UKT",
    "nominalTarif": 4500000,
    "nominalPotongan": 500000,
    "nominalSekarang": 4000000,
    "cicilanKe": 1,
    "periodeTagihan": "2027 Genap",
    "gelombang": "Gelombang 1",
    "jalur": "Mandiri",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "10",
    "nim": "231106040920",
    "nama": "PUTRI FEBRIYANTI",
    "periodeMasuk": "2023 Ganjil",
    "unit": "S1 - Teknik Sipil",
    "fakultas": "Fakultas Teknik",
    "status": "A",
    "sks": 22,
    "jenisAkun": "1160 - Biaya Praktikum",
    "nominalTarif": 850000,
    "nominalPotongan": 0,
    "nominalSekarang": 850000,
    "cicilanKe": 1,
    "periodeTagihan": "2025 Genap",
    "gelombang": "Gelombang 3",
    "jalur": "Mandiri",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "11",
    "nim": "241106040921",
    "nama": "RIANDI SIDDIK HARAHAP",
    "periodeMasuk": "2024 Ganjil",
    "unit": "S1 - Teknik Informatika",
    "fakultas": "Fakultas Teknik",
    "status": "A",
    "sks": 21,
    "jenisAkun": "1018 - UKT",
    "nominalTarif": 4750000,
    "nominalPotongan": 0,
    "nominalSekarang": 4750000,
    "cicilanKe": 1,
    "periodeTagihan": "2025 Genap",
    "gelombang": "Gelombang 1",
    "jalur": "Mandiri",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "12",
    "nim": "241106040922",
    "nama": "SITI SALMA NURHOLIS",
    "periodeMasuk": "2024 Ganjil",
    "unit": "S1 - Pendidikan Bahasa Inggris",
    "fakultas": "Fakultas Keguruan dan Ilmu Pendidikan",
    "status": "A",
    "sks": 20,
    "jenisAkun": "1018 - UKT",
    "nominalTarif": 4100000,
    "nominalPotongan": 1000000,
    "nominalSekarang": 3100000,
    "cicilanKe": 1,
    "periodeTagihan": "2026 Genap",
    "gelombang": "Gelombang 2",
    "jalur": "SNMPTN",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "13",
    "nim": "241106040923",
    "nama": "YOGA PUTRA PRATAMA",
    "periodeMasuk": "2024 Ganjil",
    "unit": "S1 - Teknik Mesin",
    "fakultas": "Fakultas Teknik",
    "status": "A",
    "sks": 22,
    "jenisAkun": "1160 - Biaya Praktikum",
    "nominalTarif": 950000,
    "nominalPotongan": 0,
    "nominalSekarang": 950000,
    "cicilanKe": 1,
    "periodeTagihan": "2025 Genap",
    "gelombang": "Gelombang 1",
    "jalur": "Mandiri",
    "sistemKuliah": "Kelas Karyawan",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "14",
    "nim": "231106040924",
    "nama": "NAURAH AZIZAH KAMILAH",
    "periodeMasuk": "2023 Ganjil",
    "unit": "S1 - Komunikasi dan Penyiaran Islam",
    "fakultas": "Fakultas Agama Islam",
    "status": "A",
    "sks": 20,
    "jenisAkun": "1061 - SPP",
    "nominalTarif": 3700000,
    "nominalPotongan": 500000,
    "nominalSekarang": 3200000,
    "cicilanKe": 1,
    "periodeTagihan": "2025 Genap",
    "gelombang": "Gelombang 1",
    "jalur": "Prestasi",
    "sistemKuliah": "Reguler",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "15",
    "nim": "231106040925",
    "nama": "M. IHSAN KAMIL",
    "periodeMasuk": "2023 Ganjil",
    "unit": "S1 - Perbankan dan Keuangan Digital",
    "fakultas": "Fakultas Ekonomi dan Bisnis",
    "status": "A",
    "sks": 18,
    "jenisAkun": "1018 - UKT",
    "nominalTarif": 4300000,
    "nominalPotongan": 0,
    "nominalSekarang": 4300000,
    "cicilanKe": 1,
    "periodeTagihan": "2026 Genap",
    "gelombang": "Gelombang 2",
    "jalur": "SBMPTN",
    "sistemKuliah": "Online",
    "frekuensi": "Tiap Transaksi"
  }
];

export const MOCK_DETAIL_MONITORING_GENERATE_TAGIHAN_PENDAFTAR: DetailMonitoringGenerateTagihanPendaftarItem[] = [
  {
    "id": "1",
    "kodePendaftar": "REG2027001",
    "nama": "ADITYA PRATAMA",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SBMPTN",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Teknik Informatika",
    "unit": "Fakultas Teknik",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 500000,
    "nominalPotongan": 0,
    "nominalSekarang": 500000,
    "cicilanKe": 1,
    "status": "Belum Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "2",
    "kodePendaftar": "REG2027002",
    "nama": "NURUL AINI",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SNMPTN",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Sistem Informasi",
    "unit": "Fakultas Teknik",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 500000,
    "nominalPotongan": 50000,
    "nominalSekarang": 450000,
    "cicilanKe": 1,
    "status": "Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "3",
    "kodePendaftar": "REG2027003",
    "nama": "FAISAL AKBAR",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SBMPTN",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Teknik Sipil",
    "unit": "Fakultas Teknik",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 500000,
    "nominalPotongan": 0,
    "nominalSekarang": 500000,
    "cicilanKe": 1,
    "status": "Belum Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "4",
    "kodePendaftar": "REG2027004",
    "nama": "SITI AISYAH",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Mandiri",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Manajemen",
    "unit": "Fakultas Ekonomi dan Bisnis",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 500000,
    "nominalPotongan": 0,
    "nominalSekarang": 500000,
    "cicilanKe": 1,
    "status": "Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "5",
    "kodePendaftar": "REG2027005",
    "nama": "BAGAS WICAKSONO",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 2",
    "jalurPendaftaran": "SBMPTN",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Akuntansi",
    "unit": "Fakultas Ekonomi dan Bisnis",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 500000,
    "nominalPotongan": 0,
    "nominalSekarang": 500000,
    "cicilanKe": 1,
    "status": "Belum Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "6",
    "kodePendaftar": "REG2027006",
    "nama": "DINA MARIANA",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Prestasi",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Ilmu Hukum",
    "unit": "Fakultas Hukum",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 500000,
    "nominalPotongan": 100000,
    "nominalSekarang": 400000,
    "cicilanKe": 1,
    "status": "Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "7",
    "kodePendaftar": "REG2027007",
    "nama": "REZA RAHARDIAN",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SBMPTN",
    "sistemKuliah": "Kelas Karyawan",
    "unitDiterima": "S1 - Teknik Elektro",
    "unit": "Fakultas Teknik",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 600000,
    "nominalPotongan": 0,
    "nominalSekarang": 600000,
    "cicilanKe": 1,
    "status": "Belum Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "8",
    "kodePendaftar": "REG2027008",
    "nama": "FITRI HANDAYANI",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Mandiri",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Pendidikan Agama Islam",
    "unit": "Fakultas Agama Islam",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 450000,
    "nominalPotongan": 0,
    "nominalSekarang": 450000,
    "cicilanKe": 1,
    "status": "Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "9",
    "kodePendaftar": "REG2027009",
    "nama": "HENDRA WIJAYA",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 2",
    "jalurPendaftaran": "SBMPTN",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Kesehatan Masyarakat",
    "unit": "Fakultas Ilmu Kesehatan",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 500000,
    "nominalPotongan": 0,
    "nominalSekarang": 500000,
    "cicilanKe": 1,
    "status": "Belum Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "10",
    "kodePendaftar": "REG2027010",
    "nama": "TIARA ANDINI",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SNMPTN",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Bisnis Digital",
    "unit": "Fakultas Ekonomi dan Bisnis",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 500000,
    "nominalPotongan": 0,
    "nominalSekarang": 500000,
    "cicilanKe": 1,
    "status": "Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "11",
    "kodePendaftar": "REG2027011",
    "nama": "DIMAS SAPUTRA",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SBMPTN",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Teknik Mesin",
    "unit": "Fakultas Teknik",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 500000,
    "nominalPotongan": 0,
    "nominalSekarang": 500000,
    "cicilanKe": 1,
    "status": "Belum Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "12",
    "kodePendaftar": "REG2027012",
    "nama": "ANISA RAHMAWATI",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SBMPTN",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Pendidikan Guru Sekolah Dasar",
    "unit": "Fakultas Keguruan dan Ilmu Pendidikan",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 450000,
    "nominalPotongan": 0,
    "nominalSekarang": 450000,
    "cicilanKe": 1,
    "status": "Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "13",
    "kodePendaftar": "REG2027013",
    "nama": "FARHAN MAULANA HAKIM",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 2",
    "jalurPendaftaran": "Mandiri",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Teknik Mesin",
    "unit": "Fakultas Teknik",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 450000,
    "nominalPotongan": 0,
    "nominalSekarang": 450000,
    "cicilanKe": 1,
    "status": "Belum Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "14",
    "kodePendaftar": "REG2027014",
    "nama": "NADIA PUTRI LARASATI",
    "periode": "2026 Genap",
    "periodeTagihan": "2026 Genap",
    "periodeMasuk": "2026",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SNMPTN",
    "sistemKuliah": "Reguler",
    "unitDiterima": "S1 - Komunikasi dan Penyiaran Islam",
    "unit": "Fakultas Agama Islam",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 400000,
    "nominalPotongan": 100000,
    "nominalSekarang": 300000,
    "cicilanKe": 1,
    "status": "Lunas",
    "frekuensi": "Tiap Transaksi"
  },
  {
    "id": "15",
    "kodePendaftar": "REG2027015",
    "nama": "BAYU PRAMUDYA",
    "periode": "2027 Genap",
    "periodeTagihan": "2027 Genap",
    "periodeMasuk": "2027",
    "gelombang": "Gelombang 3",
    "jalurPendaftaran": "Mandiri",
    "sistemKuliah": "Kelas Karyawan",
    "unitDiterima": "S1 - Kesehatan Masyarakat",
    "unit": "Fakultas Ilmu Kesehatan",
    "jenisAkun": "1200 - Biaya Pendaftaran",
    "nominalTarif": 500000,
    "nominalPotongan": 0,
    "nominalSekarang": 500000,
    "cicilanKe": 1,
    "status": "Belum Lunas",
    "frekuensi": "Tiap Transaksi"
  }
];

export function getMockDetailMonitoringGenerateTagihanMahasiswa(
  params?: Record<string, any>,
): DetailMonitoringGenerateTagihanItem[] {
  let list = [...MOCK_DETAIL_MONITORING_GENERATE_TAGIHAN_MAHASISWA];
  const {
    q,
    unit,
    status,
    periodeTagihan,
    periodeMasuk,
    gelombang,
    jalur,
    sistemKuliah,
    frekuensi,
  } = params || {};

  if (unit && unit !== "Universitas Ibn Khaldun" && !String(unit).includes("Semua")) {
    list = list.filter((item) =>
      matchesGenerateUnitFilter(String(unit), item.unit, item.fakultas),
    );
  }
  if (status && !String(status).includes("Semua")) {
    list = list.filter((item) => item.status?.toLowerCase() === String(status).toLowerCase());
  }
  if (periodeTagihan && !String(periodeTagihan).includes("Semua")) {
    list = list.filter((item) =>
      item.periodeTagihan?.toLowerCase().includes(String(periodeTagihan).toLowerCase()),
    );
  }
  if (periodeMasuk && !String(periodeMasuk).includes("Semua")) {
    list = list.filter((item) =>
      item.periodeMasuk?.toLowerCase().includes(String(periodeMasuk).toLowerCase()),
    );
  }
  if (gelombang && !String(gelombang).includes("Semua")) {
    list = list.filter((item) =>
      item.gelombang?.toLowerCase().includes(String(gelombang).toLowerCase()),
    );
  }
  if (jalur && !String(jalur).includes("Semua")) {
    list = list.filter((item) =>
      item.jalur?.toLowerCase().includes(String(jalur).toLowerCase()),
    );
  }
  if (sistemKuliah && !String(sistemKuliah).includes("Semua")) {
    list = list.filter((item) =>
      item.sistemKuliah?.toLowerCase().includes(String(sistemKuliah).toLowerCase()),
    );
  }
  if (frekuensi && !String(frekuensi).includes("Semua")) {
    list = list.filter(
      (item) =>
        !item.frekuensi ||
        item.frekuensi.toLowerCase() === String(frekuensi).toLowerCase(),
    );
  }
  if (q) {
    const keyword = String(q).toLowerCase();
    list = list.filter(
      (item) =>
        item.nim?.toLowerCase().includes(keyword) ||
        item.nama?.toLowerCase().includes(keyword) ||
        item.unit?.toLowerCase().includes(keyword) ||
        item.jenisAkun?.toLowerCase().includes(keyword),
    );
  }
  return list;
}

export function getMockDetailMonitoringGenerateTagihanPendaftar(
  params?: Record<string, any>,
): DetailMonitoringGenerateTagihanPendaftarItem[] {
  let list = [...MOCK_DETAIL_MONITORING_GENERATE_TAGIHAN_PENDAFTAR];
  const { q, unit, status, periodeTagihan, periodeMasuk, gelombang, jalur, sistemKuliah } = params || {};

  if (unit && unit !== "Universitas Ibn Khaldun" && !String(unit).includes("Semua")) {
    list = list.filter((item) =>
      matchesGenerateUnitFilter(String(unit), item.unitDiterima, item.unit),
    );
  }
  if (status && !String(status).includes("Semua")) {
    list = list.filter((item) => item.status?.toLowerCase() === String(status).toLowerCase());
  }
  if (periodeTagihan && !String(periodeTagihan).includes("Semua")) {
    list = list.filter(
      (item) =>
        item.periode?.toLowerCase().includes(String(periodeTagihan).toLowerCase()) ||
        item.periodeTagihan?.toLowerCase().includes(String(periodeTagihan).toLowerCase()),
    );
  }
  if (periodeMasuk && !String(periodeMasuk).includes("Semua")) {
    list = list.filter((item) =>
      item.periodeMasuk?.toLowerCase().includes(String(periodeMasuk).toLowerCase()),
    );
  }
  if (gelombang && !String(gelombang).includes("Semua")) {
    list = list.filter((item) =>
      item.gelombang?.toLowerCase().includes(String(gelombang).toLowerCase()),
    );
  }
  if (jalur && !String(jalur).includes("Semua")) {
    list = list.filter((item) =>
      item.jalurPendaftaran?.toLowerCase().includes(String(jalur).toLowerCase()),
    );
  }
  if (sistemKuliah && !String(sistemKuliah).includes("Semua")) {
    list = list.filter((item) =>
      item.sistemKuliah?.toLowerCase().includes(String(sistemKuliah).toLowerCase()),
    );
  }
  if (q) {
    const keyword = String(q).toLowerCase();
    list = list.filter(
      (item) =>
        item.kodePendaftar?.toLowerCase().includes(keyword) ||
        item.nama?.toLowerCase().includes(keyword) ||
        item.unitDiterima?.toLowerCase().includes(keyword) ||
        item.jalurPendaftaran?.toLowerCase().includes(keyword) ||
        item.jenisAkun?.toLowerCase().includes(keyword),
    );
  }
  return list;
}

export function generateMockTagihanMahasiswa(payload: {
  unitId?: string;
  frekuensi?: string;
  items?: string[];
}): { success: boolean; message: string; generated: number } {
  const count = Array.isArray(payload?.items) ? payload.items.length : 0;
  return {
    success: true,
    message: `Berhasil generate ${count} item tagihan mahasiswa`,
    generated: count,
  };
}

export function batalkanMockTagihanMahasiswa(payload: {
  unitId?: string;
  frekuensi?: string;
  items?: string[];
}): { success: boolean; message: string; cancelled: number } {
  const count = Array.isArray(payload?.items) ? payload.items.length : 0;
  return {
    success: true,
    message: `Berhasil membatalkan ${count} item tagihan mahasiswa`,
    cancelled: count,
  };
}
