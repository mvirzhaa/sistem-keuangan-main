import type {
  DepositData,
  PembayaranDetailData,
  PotonganDanBeasiswaData,
  SaldoDepositMahasiswaItem,
  TagihanItemData,
  TransaksiKeuanganData,
  VirtualAccountData,
  VoucherData,
} from "../services/transaksi.api";

export interface TransaksiMahasiswaOption {
  id?: string;
  nim: string;
  nama: string;
  prodi: string;
  programStudi?: string;
  fakultas?: string;
}

export const MOCK_MAHASISWA_TRANSAKSI: TransaksiMahasiswaOption[] = [
  { id: "1", nim: "261107010010", nama: "ZHAHRA TUSIFA", prodi: "S1 - Kesehatan Masyarakat", programStudi: "S1 - Kesehatan Masyarakat", fakultas: "FIKES" },
  { id: "2", nim: "231106051399", nama: "ZIYAD RAIS", prodi: "S1 - Teknik Informatika", programStudi: "S1 - Teknik Informatika", fakultas: "FTS" },
  { id: "3", nim: "241203010997", nama: "LISKA FARIANDI DWIPUTRO", prodi: "S1 - Manajemen", programStudi: "S1 - Manajemen", fakultas: "FEB" },
  { id: "4", nim: "221105010088", nama: "ANISA PUTRI", prodi: "S1 - Akuntansi", programStudi: "S1 - Akuntansi", fakultas: "FEB" },
  { id: "5", nim: "211105010366", nama: "AHMAD NABIL MUASSYAF KAMIL", prodi: "S1 - Teknik Informatika", programStudi: "S1 - Teknik Informatika", fakultas: "FTS" },
  { id: "6", nim: "231106040904", nama: "RIANDI SIDDIK HARAHAP", prodi: "S1 - Teknik Informatika", programStudi: "S1 - Teknik Informatika", fakultas: "FTS" },
  { id: "7", nim: "241105012115", nama: "SYITS AHMAD YASIR", prodi: "S1 - Pendidikan Agama Islam", programStudi: "S1 - Pendidikan Agama Islam", fakultas: "FAI" },
  { id: "8", nim: "251105020005", nama: "MUHAMMAD RA'SYAD", prodi: "S1 - Teknik Informatika", programStudi: "S1 - Teknik Informatika", fakultas: "FTS" },
  { id: "9", nim: "231106020993", nama: "AGUN", prodi: "S1 - Teknik Informatika", programStudi: "S1 - Teknik Informatika", fakultas: "FTS" },
  { id: "10", nim: "231104010484", nama: "ADELIA FAKHIRA", prodi: "S1 - Manajemen", programStudi: "S1 - Manajemen", fakultas: "FEB" },
  { id: "11", nim: "231106040942", nama: "YOGA PUTRA PRATAMA", prodi: "S1 - Teknik Informatika", programStudi: "S1 - Teknik Informatika", fakultas: "FTS" },
  { id: "12", nim: "251106050012", nama: "BIMA MAHARDIKA", prodi: "S1 - Sistem Informasi", programStudi: "S1 - Sistem Informasi", fakultas: "FTS" },
  { id: "13", nim: "251106050024", nama: "MUHAMMAD LANTANG ASY'ARI", prodi: "S1 - Sistem Informasi", programStudi: "S1 - Sistem Informasi", fakultas: "FTS" },
  { id: "14", nim: "221104011915", nama: "ANGGA IRAWAN", prodi: "S1 - Hukum Ekonomi Syariah", programStudi: "S1 - Hukum Ekonomi Syariah", fakultas: "FAI" },
  { id: "15", nim: "221104021745", nama: "ENRICO SULTAN FAATHIR", prodi: "S1 - Teknik Sipil", programStudi: "S1 - Teknik Sipil", fakultas: "FTS" },
];

export const MOCK_TAGIHAN: TagihanItemData[] = [
  {
    "id": "1792211926363",
    "kodeTagihan": "INV/20261/1012486",
    "nim": "231106040904",
    "nama": "RIANDI SIDDIK HARAHAP",
    "prodi": "S1 - Teknik Informatika",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "SELEKSI MANDIRI",
    "periodeMasuk": "20261",
    "gelombang": "Gelombang 1",
    "penerima": "Mahasiswa",
    "kelompok": "Kelompok 1",
    "jenis": "1010",
    "jenisTagihan": "1010 - SPP",
    "cicilan": 1,
    "bulan": "November",
    "tahun": "2026",
    "nominal": 2000000000,
    "denda": 0,
    "potongan": 0,
    "potonganLangsung": 0,
    "potonganBeasiswa": 0,
    "bayar": 0,
    "lunas": false,
    "statusPembayaran": "belum_lunas",
    "tglTagihan": "2026-10-17",
    "tglTerbit": "2026-10-17",
    "tglJatuhTempo": "2026-10-24",
    "tglAkhirDispensasi": "2026-10-31",
    "keterangan": "-",
    "periodeTagihan": "2026 Ganjil",
    "angkatan": "2026",
    "riwayatPembayaran": [],
    "riwayatPotongan": []
  },
  {
    "id": "1792211695050",
    "kodeTagihan": "INV/20261/9183295",
    "nim": "231106040904",
    "nama": "RIANDI SIDDIK HARAHAP",
    "prodi": "S1 - Teknik Informatika",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "SELEKSI MANDIRI",
    "periodeMasuk": "20261",
    "gelombang": "Gelombang 1",
    "penerima": "Mahasiswa",
    "kelompok": "Kelompok 1",
    "jenis": "1011",
    "jenisTagihan": "1011 - Uang Gedung Tahap 1",
    "cicilan": 1,
    "bulan": "November",
    "tahun": "2026",
    "nominal": 200000,
    "denda": 0,
    "potongan": 0,
    "potonganLangsung": 0,
    "potonganBeasiswa": 0,
    "bayar": 0,
    "lunas": false,
    "statusPembayaran": "belum_lunas",
    "tglTagihan": "2026-10-17",
    "tglTerbit": "2026-10-17",
    "tglJatuhTempo": "2026-10-18",
    "tglAkhirDispensasi": "2026-10-24",
    "keterangan": "-",
    "periodeTagihan": "2026 Ganjil",
    "angkatan": "2026",
    "riwayatPembayaran": [],
    "riwayatPotongan": []
  },
  {
    "id": "1",
    "kodeTagihan": "INV/20252/0005833",
    "nim": "261107010010",
    "nama": "ZHAHRA TUSIFA",
    "prodi": "S1 - Kesehatan Masyarakat",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "SELEKSI MANDIRI",
    "periodeMasuk": "20261",
    "gelombang": "Gelombang 1",
    "penerima": "Mahasiswa",
    "kelompok": "Kelompok 1",
    "jenis": "1011",
    "jenisTagihan": "1011 - Uang Gedung Tahap 1",
    "cicilan": 1,
    "bulan": "-",
    "tahun": "-",
    "nominal": 4500000,
    "denda": 0,
    "potongan": 0,
    "potonganLangsung": 0,
    "potonganBeasiswa": 0,
    "bayar": 4500000,
    "lunas": true,
    "statusPembayaran": "lunas",
    "tglTagihan": "27 Februari 2026, 10:22:42",
    "tglTerbit": "-",
    "tglJatuhTempo": "-",
    "tglAkhirDispensasi": "-",
    "keterangan": "-",
    "periodeTagihan": "2026 Ganjil",
    "angkatan": "2026",
    "riwayatPembayaran": [
      {
        "no": 1,
        "kodePembayaran": "PAY/20261/0003360",
        "periode": "20261",
        "metodePembayaran": "EduFin",
        "channel": "Tokopedia",
        "isOnline": true,
        "tanggal": "2026-09-03 14:31:31",
        "nominal": 2300000,
        "isBatal": false
      }
    ],
    "riwayatPotongan": []
  },
  {
    "id": "2",
    "kodeTagihan": "INV/20232/0000126",
    "nim": "231106051399",
    "nama": "ZIYAD RAIS",
    "prodi": "S1 - Teknik Informatika",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "SELEKSI MANDIRI",
    "periodeMasuk": "20231",
    "gelombang": "Gelombang 1",
    "penerima": "Mahasiswa",
    "kelompok": "Kelompok 1",
    "jenis": "1090",
    "jenisTagihan": "1090 - Sumbangan Fasilitas",
    "cicilan": 1,
    "bulan": "-",
    "tahun": "-",
    "nominal": 1000000,
    "denda": 0,
    "potongan": 0,
    "potonganLangsung": 0,
    "potonganBeasiswa": 0,
    "bayar": 1000000,
    "lunas": true,
    "statusPembayaran": "lunas",
    "tglTagihan": "15 Maret 2024, 09:12:00",
    "tglTerbit": "-",
    "tglJatuhTempo": "-",
    "tglAkhirDispensasi": "-",
    "keterangan": "-",
    "periodeTagihan": "2024 Genap",
    "angkatan": "2023"
  },
  {
    "id": "3",
    "kodeTagihan": "INV/20241/0005401",
    "nim": "231105060041",
    "nama": "ANNISA AGUSTIN",
    "prodi": "S1 - Sistem Informasi",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "BEASISWA PRESTASI",
    "periodeMasuk": "20241",
    "gelombang": "Gelombang 2",
    "penerima": "Mahasiswa",
    "kelompok": "Kelompok 2",
    "jenis": "SKS",
    "jenisTagihan": "1020 - SPP Variabel / SKS",
    "cicilan": 1,
    "bulan": "Feb 2025",
    "tahun": "2025",
    "nominal": 1200000,
    "denda": 0,
    "potongan": 0,
    "potonganLangsung": 0,
    "potonganBeasiswa": 0,
    "bayar": 1200000,
    "lunas": true,
    "statusPembayaran": "lunas",
    "tglTagihan": "10 Februari 2025, 14:30:15",
    "tglTerbit": "-",
    "tglJatuhTempo": "-",
    "tglAkhirDispensasi": "-",
    "keterangan": "-",
    "periodeTagihan": "2024 Genap",
    "angkatan": "2023"
  },
  {
    "id": "4",
    "kodeTagihan": "INV/20242/0009122",
    "nim": "221105010088",
    "nama": "ANISA PUTRI",
    "prodi": "S1 - Akuntansi",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "BEASISWA KIP",
    "periodeMasuk": "20221",
    "gelombang": "Gelombang 1",
    "penerima": "Mahasiswa",
    "kelompok": "Kelompok 1",
    "jenis": "1000",
    "jenisTagihan": "1000 - UKT KIP Kuliah (A)",
    "cicilan": 1,
    "bulan": "Jan 2026",
    "tahun": "2026",
    "nominal": 2400000,
    "denda": 0,
    "potongan": 0,
    "potonganLangsung": 0,
    "potonganBeasiswa": 0,
    "bayar": 0,
    "lunas": false,
    "statusPembayaran": "belum_lunas",
    "tglTagihan": "15 Januari 2026, 11:20:00",
    "tglTerbit": "-",
    "tglJatuhTempo": "30 Januari 2026",
    "tglAkhirDispensasi": "-",
    "keterangan": "Menunggu pembayaran",
    "periodeTagihan": "2025 Genap",
    "angkatan": "2022",
    "riwayatPembayaran": [],
    "riwayatPotongan": []
  },
  {
    "id": "5",
    "kodeTagihan": "INV/20261/0017786",
    "nim": "241203010997",
    "nama": "LISKA FARIANDI DWIPUTRO",
    "prodi": "S1 - Manajemen",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "SELEKSI MANDIRI",
    "periodeMasuk": "20261",
    "gelombang": "Gelombang 1",
    "penerima": "Mahasiswa",
    "kelompok": "Kelompok 1",
    "jenis": "Heregistrasi",
    "jenisTagihan": "Heregistrasi",
    "cicilan": 1,
    "bulan": "-",
    "tahun": "-",
    "nominal": 100000,
    "denda": 0,
    "potongan": 0,
    "potonganLangsung": 0,
    "potonganBeasiswa": 0,
    "bayar": 100000,
    "lunas": true,
    "statusPembayaran": "lunas",
    "tglTagihan": "03 September 2026, 14:20:00",
    "tglTerbit": "-",
    "tglJatuhTempo": "-",
    "tglAkhirDispensasi": "-",
    "keterangan": "-",
    "periodeTagihan": "2026 Ganjil",
    "angkatan": "2026",
    "riwayatPembayaran": [
      {
        "no": 1,
        "kodePembayaran": "PAY/20261/0003360",
        "periode": "20261",
        "metodePembayaran": "EduFin",
        "channel": "Tokopedia",
        "isOnline": true,
        "tanggal": "2026-09-03 14:31:31",
        "nominal": 2300000,
        "isBatal": false
      }
    ],
    "riwayatPotongan": []
  },
  {
    "id": "1792211926730",
    "kodeTagihan": "INV/20261/0030730",
    "nim": "231106040904",
    "nama": "RIANDI SIDDIK HARAHAP",
    "prodi": "S1 - Teknik Informatika",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "SELEKSI MANDIRI",
    "periodeMasuk": "20261",
    "gelombang": "Gelombang 1",
    "penerima": "Mahasiswa",
    "kelompok": "01 - Kuliah",
    "jenis": "SKS",
    "jenisTagihan": "SKS - SKS",
    "cicilan": 1,
    "bulan": "",
    "tahun": "2026",
    "nominal": 1200000,
    "denda": 0,
    "potongan": 0,
    "bayar": 0,
    "sisaTagihan": 1200000,
    "lunas": false,
    "statusPembayaran": "belum_lunas",
    "tglTagihan": "2026-10-17",
    "tglTerbit": "2026-10-17",
    "tglJatuhTempo": "2025-07-13",
    "periodeTagihan": "20261"
  },
  {
    "id": "1792211926731",
    "kodeTagihan": "INV/20261/0030731",
    "nim": "231106040904",
    "nama": "RIANDI SIDDIK HARAHAP",
    "prodi": "S1 - Teknik Informatika",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "SELEKSI MANDIRI",
    "periodeMasuk": "20261",
    "gelombang": "Gelombang 1",
    "penerima": "Mahasiswa",
    "kelompok": "01 - Kuliah",
    "jenis": "1210",
    "jenisTagihan": "1210 - Ujian Akhir Semester",
    "cicilan": 1,
    "bulan": "",
    "tahun": "2026",
    "nominal": 600000,
    "denda": 0,
    "potongan": 0,
    "bayar": 0,
    "sisaTagihan": 600000,
    "lunas": false,
    "statusPembayaran": "belum_lunas",
    "tglTagihan": "2026-10-17",
    "tglTerbit": "2026-10-17",
    "tglJatuhTempo": "2025-07-13",
    "periodeTagihan": "20261"
  },
  {
    "id": "10",
    "kodeTagihan": "INV/20261/0030810",
    "nim": "241106040118",
    "nama": "NANDA PUTRI PERTIWI",
    "prodi": "S1 - Sistem Informasi",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "BEASISWA PRESTASI",
    "periodeMasuk": "20241",
    "gelombang": "Gelombang 2",
    "penerima": "Mahasiswa",
    "kelompok": "01 - Kuliah",
    "jenis": "1020",
    "jenisTagihan": "1020 - SPP",
    "cicilan": 2,
    "bulan": "November",
    "tahun": "2026",
    "nominal": 1800000,
    "denda": 0,
    "potongan": 200000,
    "bayar": 0,
    "sisaTagihan": 1600000,
    "lunas": false,
    "statusPembayaran": "belum_lunas",
    "tglTagihan": "2026-10-20",
    "tglTerbit": "2026-10-20",
    "tglJatuhTempo": "2026-11-20",
    "tglAkhirDispensasi": "-",
    "periodeTagihan": "2026 Ganjil",
    "angkatan": "2024"
  },
  {
    "id": "11",
    "kodeTagihan": "INV/20261/0030811",
    "nim": "251102030709",
    "nama": "SITI NURHALIZA AZIZAH",
    "prodi": "S1 - Akuntansi",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "BEASISWA KIP",
    "periodeMasuk": "20251",
    "gelombang": "Gelombang 1",
    "penerima": "Mahasiswa",
    "kelompok": "UKT",
    "jenis": "1000",
    "jenisTagihan": "1000 - UKT KIP Kuliah (A)",
    "cicilan": 1,
    "bulan": "September",
    "tahun": "2026",
    "nominal": 2400000,
    "denda": 0,
    "potongan": 2400000,
    "bayar": 0,
    "sisaTagihan": 0,
    "lunas": true,
    "statusPembayaran": "potongan_penuh",
    "tglTagihan": "2026-09-01",
    "tglTerbit": "2026-09-01",
    "tglJatuhTempo": "-",
    "tglAkhirDispensasi": "-",
    "periodeTagihan": "2026 Ganjil",
    "angkatan": "2025"
  },
  {
    "id": "12",
    "kodeTagihan": "INV/20261/0030901",
    "nim": "4102541234",
    "nama": "DEDE FEBRIANDI",
    "prodi": "S1 - Teknik Informatika",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "BEASISWA KIP",
    "periodeMasuk": "20251",
    "gelombang": "Gelombang 1",
    "penerima": "Pendaftar",
    "kelompok": "01 - Kuliah",
    "jenis": "FRM",
    "jenisTagihan": "FRM - Formulir",
    "cicilan": 1,
    "bulan": "Oktober",
    "tahun": "2026",
    "nominal": 300000,
    "denda": 0,
    "potongan": 0,
    "bayar": 300000,
    "sisaTagihan": 0,
    "lunas": true,
    "statusPembayaran": "lunas",
    "tglTagihan": "2026-10-01",
    "tglTerbit": "2026-10-01",
    "tglJatuhTempo": "2026-10-07",
    "tglAkhirDispensasi": "-",
    "periodeTagihan": "2026 Ganjil",
    "angkatan": "2026"
  },
  {
    "id": "13",
    "kodeTagihan": "INV/20261/0030902",
    "nim": "4102541235",
    "nama": "AGUS MUHAMMAD RIZAL",
    "prodi": "S1 - Teknik Informatika",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "SELEKSI MANDIRI",
    "periodeMasuk": "20251",
    "gelombang": "Gelombang 1",
    "penerima": "Pendaftar",
    "kelompok": "01 - Kuliah",
    "jenis": "1011",
    "jenisTagihan": "1011 - Uang Gedung Tahap 1",
    "cicilan": 1,
    "bulan": "November",
    "tahun": "2026",
    "nominal": 3500000,
    "denda": 0,
    "potongan": 500000,
    "bayar": 0,
    "sisaTagihan": 3000000,
    "lunas": false,
    "statusPembayaran": "belum_lunas",
    "tglTagihan": "2026-10-12",
    "tglTerbit": "2026-10-12",
    "tglJatuhTempo": "2026-11-12",
    "tglAkhirDispensasi": "-",
    "periodeTagihan": "2026 Ganjil",
    "angkatan": "2026"
  },
  {
    "id": "14",
    "kodeTagihan": "INV/20261/0030903",
    "nim": "4102541236",
    "nama": "AHID MUHAMMAD RIDWAN",
    "prodi": "S1 - Manajemen",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "SELEKSI MANDIRI",
    "periodeMasuk": "20251",
    "gelombang": "Gelombang 1",
    "penerima": "Pendaftar",
    "kelompok": "01 - Kuliah",
    "jenis": "FRM",
    "jenisTagihan": "FRM - Formulir",
    "cicilan": 1,
    "bulan": "November",
    "tahun": "2026",
    "nominal": 300000,
    "denda": 0,
    "potongan": 0,
    "bayar": 0,
    "sisaTagihan": 300000,
    "lunas": false,
    "statusPembayaran": "belum_lunas",
    "tglTagihan": "2026-10-14",
    "tglTerbit": "2026-10-14",
    "tglJatuhTempo": "2026-11-01",
    "tglAkhirDispensasi": "-",
    "periodeTagihan": "2026 Ganjil",
    "angkatan": "2026"
  },
  {
    "id": "15",
    "kodeTagihan": "INV/20261/0030904",
    "nim": "4102541243",
    "nama": "FARHAN MAULANA AKBAR",
    "prodi": "S1 - Sistem Informasi",
    "sistemKuliah": "Reguler",
    "jalurPendaftaran": "SELEKSI MANDIRI",
    "periodeMasuk": "20261",
    "gelombang": "Gelombang 1",
    "penerima": "Pendaftar",
    "kelompok": "01 - Kuliah",
    "jenis": "1020",
    "jenisTagihan": "1020 - SPP",
    "cicilan": 1,
    "bulan": "November",
    "tahun": "2026",
    "nominal": 2500000,
    "denda": 0,
    "potongan": 0,
    "bayar": 2500000,
    "sisaTagihan": 0,
    "lunas": true,
    "statusPembayaran": "lunas",
    "tglTagihan": "2026-10-18",
    "tglTerbit": "2026-10-18",
    "tglJatuhTempo": "2026-10-25",
    "tglAkhirDispensasi": "-",
    "periodeTagihan": "2026 Ganjil",
    "angkatan": "2026"
  }
];

export const MOCK_PEMBAYARAN: PembayaranDetailData[] = [
  {
    "id": "5",
    "kodePembayaran": "PAY/20261/0008415",
    "nim": "242103022158",
    "nama": "SYARIFUDDIN",
    "periode": "20261",
    "periodePembayaran": "2026 Ganjil",
    "metodePembayaran": "EduFin",
    "channel": "Bank Muamalat",
    "online": true,
    "tanggal": "14 November 2026, 10:04:56",
    "nominal": 1600000,
    "biayaAdmin": 4000,
    "batal": false,
    "eksekutor": "-",
    "dokumenPendukung": "-",
    "keterangan": "-",
    "penerima": "Mahasiswa",
    "angkatan": "2024",
    "programStudi": "S2 - Hukum Bisnis (S2)",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "virtualAccountList": [
      {
        "no": 1,
        "kodeVirtualAccount": "7099060000048858",
        "metodePembayaran": "EduFin",
        "tanggalVA": "14 November 2026, 10:00:00",
        "tanggalJatuhTempo": "18 November 2026, 23:59:59",
        "tanggalBayar": "14 November 2026, 10:04:56",
        "status": "Lunas",
        "nominal": 1600000,
        "nominalBayar": 1600000
      }
    ],
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20261/0005594",
        "jenisTagihan": "1020 - SPP",
        "cicilan": 1,
        "bulan": "November - 2026",
        "nominal": 1600000,
        "denda": 0,
        "potongan": 0,
        "bayar": 1600000
      }
    ]
  },
  {
    "id": "1",
    "kodePembayaran": "PAY/20261/0007876",
    "nim": "231105080118",
    "nama": "ALFIAN MUBHARAK",
    "periode": "20261",
    "periodePembayaran": "2026 Ganjil",
    "metodePembayaran": "EduFin",
    "channel": "Shopee",
    "online": true,
    "tanggal": "17 Oktober 2026, 12:50:02",
    "nominal": 720000,
    "biayaAdmin": 4000,
    "batal": false,
    "eksekutor": "-",
    "dokumenPendukung": "-",
    "keterangan": "-",
    "penerima": "Mahasiswa",
    "angkatan": "2023",
    "programStudi": "S1 - Ilmu Al-Qur'an dan Tafsir",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "virtualAccountList": [
      {
        "no": 1,
        "kodeVirtualAccount": "231105080118",
        "metodePembayaran": "EduFin",
        "tanggalVA": "17 Oktober 2026, 12:48:26",
        "tanggalJatuhTempo": "21 Oktober 2026, 23:59:59",
        "tanggalBayar": "17 Oktober 2026, 12:50:02",
        "status": "Lunas",
        "nominal": 720000,
        "nominalBayar": 720000
      }
    ],
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20261/0026347",
        "jenisTagihan": "SKS - SKS",
        "cicilan": 1,
        "bulan": "-",
        "nominal": 720000,
        "denda": 0,
        "potongan": 0,
        "bayar": 720000
      }
    ]
  },
  {
    "id": "2",
    "kodePembayaran": "PAY/20242/0010883",
    "nim": "181106041185",
    "nama": "SULTAN RIZALDI",
    "periode": "20242",
    "periodePembayaran": "2024 Genap",
    "metodePembayaran": "SevimaPay",
    "channel": "Shopee",
    "online": true,
    "tanggal": "8 Jul 2025, 16:53:55",
    "nominal": 1500000,
    "biayaAdmin": 2500,
    "batal": false,
    "eksekutor": "-",
    "dokumenPendukung": "-",
    "keterangan": "-",
    "penerima": "Mahasiswa",
    "angkatan": "2024",
    "programStudi": "S1 - Sistem Informasi",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SNMPTN",
    "sistemKuliah": "Reguler",
    "virtualAccountList": [
      {
        "no": 1,
        "kodeVirtualAccount": "181106041185",
        "metodePembayaran": "SevimaPay",
        "tanggalVA": "8 Jul 2025, 15:30:00",
        "tanggalJatuhTempo": "12 Jul 2025, 23:59:59",
        "tanggalBayar": "8 Jul 2025, 16:53:55",
        "status": "Lunas",
        "nominal": 1500000,
        "nominalBayar": 1500000
      }
    ],
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20242/0018890",
        "jenisTagihan": "UKT - Uang Kuliah Tunggal",
        "cicilan": 1,
        "bulan": "-",
        "nominal": 1500000,
        "denda": 0,
        "potongan": 0,
        "bayar": 1500000
      }
    ]
  },
  {
    "id": "3",
    "kodePembayaran": "PAY/20242/0010884",
    "nim": "211105020110",
    "nama": "AZKIA RAHMANIA FITRI",
    "periode": "20242",
    "periodePembayaran": "2024 Genap",
    "metodePembayaran": "SevimaPay",
    "channel": "Bank Muamalat",
    "online": true,
    "tanggal": "8 Jul 2025, 17:10:51",
    "nominal": 1350000,
    "biayaAdmin": 3000,
    "batal": false,
    "eksekutor": "-",
    "dokumenPendukung": "-",
    "keterangan": "-",
    "penerima": "Mahasiswa",
    "angkatan": "2021",
    "programStudi": "S1 - Akuntansi",
    "gelombang": "Gelombang 2",
    "jalurPendaftaran": "SELEKSI MANDIRI",
    "sistemKuliah": "Reguler",
    "virtualAccountList": [
      {
        "no": 1,
        "kodeVirtualAccount": "211105020110",
        "metodePembayaran": "SevimaPay",
        "tanggalVA": "8 Jul 2025, 16:00:00",
        "tanggalJatuhTempo": "12 Jul 2025, 23:59:59",
        "tanggalBayar": "8 Jul 2025, 17:10:51",
        "status": "Lunas",
        "nominal": 1350000,
        "nominalBayar": 1350000
      }
    ],
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20242/0019012",
        "jenisTagihan": "SPP - Biaya Pendidikan Pokok",
        "cicilan": 1,
        "bulan": "-",
        "nominal": 1350000,
        "denda": 0,
        "potongan": 0,
        "bayar": 1350000
      }
    ]
  },
  {
    "id": "4",
    "kodePembayaran": "PAY/20242/0010885",
    "nim": "221106013200",
    "nama": "ALFITO DHEANOVA",
    "periode": "20242",
    "periodePembayaran": "2024 Genap",
    "metodePembayaran": "SevimaPay",
    "channel": "Shopee",
    "online": true,
    "tanggal": "8 Jul 2025, 17:22:08",
    "nominal": 350000,
    "biayaAdmin": 2500,
    "batal": false,
    "eksekutor": "-",
    "dokumenPendukung": "-",
    "keterangan": "-",
    "penerima": "Mahasiswa",
    "angkatan": "2022",
    "programStudi": "S1 - Teknik Informatika",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "virtualAccountList": [
      {
        "no": 1,
        "kodeVirtualAccount": "221106013200",
        "metodePembayaran": "SevimaPay",
        "tanggalVA": "8 Jul 2025, 16:45:00",
        "tanggalJatuhTempo": "12 Jul 2025, 23:59:59",
        "tanggalBayar": "8 Jul 2025, 17:22:08",
        "status": "Lunas",
        "nominal": 350000,
        "nominalBayar": 350000
      }
    ],
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20242/0020115",
        "jenisTagihan": "Praktikum - Praktikum IT",
        "cicilan": 1,
        "bulan": "-",
        "nominal": 350000,
        "denda": 0,
        "potongan": 0,
        "bayar": 350000
      }
    ]
  },
  {
    "id": "6",
    "kodePembayaran": "PAY/20261/0008102",
    "nim": "251106050012",
    "nama": "BIMA MAHARDIKA",
    "periode": "20261",
    "periodePembayaran": "2026 Ganjil",
    "metodePembayaran": "Kasir BASK UIKA",
    "channel": "BPRS Amanah Ummah",
    "online": false,
    "tanggal": "15 November 2026, 09:15:20",
    "nominal": 1250000,
    "biayaAdmin": 0,
    "batal": false,
    "eksekutor": "Kasir BASK UIKA",
    "dokumenPendukung": "-",
    "keterangan": "Pembayaran cicilan SPP langsung di BPRS Amanah Ummah",
    "penerima": "Mahasiswa",
    "angkatan": "2025",
    "programStudi": "S1 - Sistem Informasi",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20261/0031102",
        "jenisTagihan": "1012 - SPP Bulanan",
        "cicilan": 1,
        "bulan": "November 2026",
        "nominal": 1250000,
        "denda": 0,
        "potongan": 0,
        "bayar": 1250000
      }
    ]
  },
  {
    "id": "7",
    "kodePembayaran": "PAY/20261/0008103",
    "nim": "241102010512",
    "nama": "NAURAH AZIZAH KAMILAH",
    "periode": "20261",
    "periodePembayaran": "2026 Ganjil",
    "metodePembayaran": "EduFin",
    "channel": "BPRS Amanah Ummah",
    "online": true,
    "tanggal": "15 November 2026, 11:02:11",
    "nominal": 850000,
    "biayaAdmin": 2500,
    "batal": false,
    "eksekutor": "System",
    "dokumenPendukung": "-",
    "keterangan": "Pembayaran Praktikum melalui BPRS Amanah Ummah",
    "penerima": "Mahasiswa",
    "angkatan": "2024",
    "programStudi": "S1 - Pendidikan Bahasa Inggris",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20261/0031210",
        "jenisTagihan": "7125 - Praktikum Bahasa",
        "cicilan": 1,
        "bulan": "-",
        "nominal": 850000,
        "denda": 0,
        "potongan": 0,
        "bayar": 850000
      }
    ]
  },
  {
    "id": "8",
    "kodePembayaran": "PAY/20261/0008104",
    "nim": "4102541234",
    "nama": "DEDE FEBRIANDI",
    "periode": "20261",
    "periodePembayaran": "2026 Ganjil",
    "metodePembayaran": "Kasir BASK UIKA",
    "channel": "BPRS Amanah Ummah",
    "online": false,
    "tanggal": "16 November 2026, 08:40:00",
    "nominal": 300000,
    "biayaAdmin": 0,
    "batal": false,
    "eksekutor": "Kasir BASK UIKA",
    "dokumenPendukung": "-",
    "keterangan": "Pembayaran formulir pendaftaran PMB",
    "penerima": "Pendaftar",
    "angkatan": "2026",
    "programStudi": "S1 - Teknik Informatika",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20261/0040101",
        "jenisTagihan": "1001 - Formulir Pendaftaran",
        "cicilan": 1,
        "bulan": "-",
        "nominal": 300000,
        "denda": 0,
        "potongan": 0,
        "bayar": 300000
      }
    ]
  },
  {
    "id": "9",
    "kodePembayaran": "PAY/20261/0008105",
    "nim": "251106040016",
    "nama": "DEFFA SAPTA NUGRAHA",
    "periode": "20261",
    "periodePembayaran": "2026 Ganjil",
    "metodePembayaran": "Kasir BASK UIKA",
    "channel": "BPRS Amanah Ummah",
    "online": false,
    "tanggal": "16 November 2026, 13:20:45",
    "nominal": 1500000,
    "biayaAdmin": 0,
    "batal": false,
    "eksekutor": "Kasir BASK UIKA",
    "dokumenPendukung": "-",
    "keterangan": "Pembayaran registrasi ulang semester ganjil",
    "penerima": "Mahasiswa",
    "angkatan": "2025",
    "programStudi": "S1 - Teknik Informatika",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20261/0031305",
        "jenisTagihan": "1011 - Registrasi Ulang",
        "cicilan": 1,
        "bulan": "-",
        "nominal": 1500000,
        "denda": 0,
        "potongan": 0,
        "bayar": 1500000
      }
    ]
  },
  {
    "id": "10",
    "kodePembayaran": "PAY/20261/0008106",
    "nim": "231107010728",
    "nama": "MUTIARA MAULANI",
    "periode": "20261",
    "periodePembayaran": "2026 Ganjil",
    "metodePembayaran": "EduFin",
    "channel": "Shopee",
    "online": true,
    "tanggal": "17 November 2026, 10:12:30",
    "nominal": 1975000,
    "biayaAdmin": 3000,
    "batal": false,
    "eksekutor": "System",
    "dokumenPendukung": "-",
    "keterangan": "Pembayaran PBL dan LKP via Shopee",
    "penerima": "Mahasiswa",
    "angkatan": "2023",
    "programStudi": "S1 - Kesehatan Masyarakat",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "virtualAccountList": [
      {
        "no": 1,
        "kodeVirtualAccount": "8801023110701072",
        "metodePembayaran": "EduFin",
        "tanggalVA": "17 November 2026, 10:00:00",
        "tanggalJatuhTempo": "17 November 2026, 23:59:59",
        "tanggalBayar": "17 November 2026, 10:12:30",
        "status": "Lunas",
        "nominal": 1975000,
        "nominalBayar": 1975000
      }
    ],
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20261/0029955",
        "jenisTagihan": "7126 - PBL dan LKP",
        "cicilan": 2,
        "bulan": "-",
        "nominal": 1000000,
        "denda": 0,
        "potongan": 0,
        "bayar": 1000000
      },
      {
        "no": 2,
        "kodeTagihan": "INV/20261/0032516",
        "jenisTagihan": "7126 - PBL dan LKP",
        "cicilan": 3,
        "bulan": "-",
        "nominal": 975000,
        "denda": 0,
        "potongan": 0,
        "bayar": 975000
      }
    ]
  },
  {
    "id": "11",
    "kodePembayaran": "PAY/20261/0008107",
    "nim": "261107020016",
    "nama": "ANNISA LANGIT RAMADHANI",
    "periode": "20261",
    "periodePembayaran": "2026 Ganjil",
    "metodePembayaran": "EduFin",
    "channel": "Tokopedia",
    "online": true,
    "tanggal": "17 November 2026, 14:25:00",
    "nominal": 2000000,
    "biayaAdmin": 2500,
    "batal": false,
    "eksekutor": "System",
    "dokumenPendukung": "-",
    "keterangan": "Pembayaran UKT via Tokopedia",
    "penerima": "Mahasiswa",
    "angkatan": "2026",
    "programStudi": "S1 - Teknik Informatika",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SNMPTN",
    "sistemKuliah": "Reguler",
    "virtualAccountList": [
      {
        "no": 1,
        "kodeVirtualAccount": "8802026110702001",
        "metodePembayaran": "EduFin",
        "tanggalVA": "17 November 2026, 14:00:00",
        "tanggalJatuhTempo": "18 November 2026, 23:59:59",
        "tanggalBayar": "17 November 2026, 14:25:00",
        "status": "Lunas",
        "nominal": 2000000,
        "nominalBayar": 2000000
      }
    ],
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20261/0033001",
        "jenisTagihan": "1010 - UKT Semester Ganjil",
        "cicilan": 1,
        "bulan": "November 2026",
        "nominal": 2000000,
        "denda": 0,
        "potongan": 0,
        "bayar": 2000000
      }
    ]
  },
  {
    "id": "12",
    "kodePembayaran": "PAY/20261/0008108",
    "nim": "4102541235",
    "nama": "SITI AMINAH",
    "periode": "20261",
    "periodePembayaran": "2026 Ganjil",
    "metodePembayaran": "EduFin",
    "channel": "Bank Muamalat",
    "online": true,
    "tanggal": "18 November 2026, 09:50:12",
    "nominal": 300000,
    "biayaAdmin": 0,
    "batal": false,
    "eksekutor": "System",
    "dokumenPendukung": "-",
    "keterangan": "Pembayaran formulir pendaftar via Bank Muamalat",
    "penerima": "Pendaftar",
    "angkatan": "2026",
    "programStudi": "S1 - Akuntansi",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "virtualAccountList": [
      {
        "no": 1,
        "kodeVirtualAccount": "7099060000049912",
        "metodePembayaran": "EduFin",
        "tanggalVA": "18 November 2026, 09:30:00",
        "tanggalJatuhTempo": "18 November 2026, 23:59:59",
        "tanggalBayar": "18 November 2026, 09:50:12",
        "status": "Lunas",
        "nominal": 300000,
        "nominalBayar": 300000
      }
    ],
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20261/0040102",
        "jenisTagihan": "1001 - Formulir Pendaftaran",
        "cicilan": 1,
        "bulan": "-",
        "nominal": 300000,
        "denda": 0,
        "potongan": 0,
        "bayar": 300000
      }
    ]
  },
  {
    "id": "13",
    "kodePembayaran": "PAY/20261/0008109",
    "nim": "4102541236",
    "nama": "RAHMAT HIDAYAT",
    "periode": "20261",
    "periodePembayaran": "2026 Ganjil",
    "metodePembayaran": "EduFin",
    "channel": "Shopee",
    "online": true,
    "tanggal": "18 November 2026, 11:15:40",
    "nominal": 1500000,
    "biayaAdmin": 3000,
    "batal": false,
    "eksekutor": "System",
    "dokumenPendukung": "-",
    "keterangan": "Pembayaran uang gedung tahap awal pendaftar",
    "penerima": "Pendaftar",
    "angkatan": "2026",
    "programStudi": "S1 - Hukum",
    "gelombang": "Gelombang 2",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "virtualAccountList": [
      {
        "no": 1,
        "kodeVirtualAccount": "8801041025412360",
        "metodePembayaran": "EduFin",
        "tanggalVA": "18 November 2026, 11:00:00",
        "tanggalJatuhTempo": "19 November 2026, 23:59:59",
        "tanggalBayar": "18 November 2026, 11:15:40",
        "status": "Lunas",
        "nominal": 1500000,
        "nominalBayar": 1500000
      }
    ],
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20261/0040103",
        "jenisTagihan": "1011 - Uang Gedung Tahap 1",
        "cicilan": 1,
        "bulan": "-",
        "nominal": 1500000,
        "denda": 0,
        "potongan": 0,
        "bayar": 1500000
      }
    ]
  },
  {
    "id": "14",
    "kodePembayaran": "PAY/20252/0007901",
    "nim": "231106040942",
    "nama": "YOGA PUTRA PRATAMA",
    "periode": "20252",
    "periodePembayaran": "2025 Genap",
    "metodePembayaran": "EduFin",
    "channel": "Tokopedia",
    "online": true,
    "tanggal": "19 Mei 2026, 16:05:33",
    "nominal": 1100000,
    "biayaAdmin": 2500,
    "batal": false,
    "eksekutor": "System",
    "dokumenPendukung": "-",
    "keterangan": "Pembayaran SKS semester genap via Tokopedia",
    "penerima": "Mahasiswa",
    "angkatan": "2023",
    "programStudi": "S1 - Teknik Informatika",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "virtualAccountList": [
      {
        "no": 1,
        "kodeVirtualAccount": "8802023110604094",
        "metodePembayaran": "EduFin",
        "tanggalVA": "19 Mei 2026, 15:45:00",
        "tanggalJatuhTempo": "19 Mei 2026, 23:59:59",
        "tanggalBayar": "19 Mei 2026, 16:05:33",
        "status": "Lunas",
        "nominal": 1100000,
        "nominalBayar": 1100000
      }
    ],
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20252/0025104",
        "jenisTagihan": "1013 - Biaya SKS",
        "cicilan": 1,
        "bulan": "-",
        "nominal": 1100000,
        "denda": 0,
        "potongan": 0,
        "bayar": 1100000
      }
    ]
  },
  {
    "id": "15",
    "kodePembayaran": "PAY/20251/0006542",
    "nim": "242103022158",
    "nama": "SYARIFUDDIN",
    "periode": "20251",
    "periodePembayaran": "2025 Ganjil",
    "metodePembayaran": "EduFin",
    "channel": "Bank Muamalat",
    "online": true,
    "tanggal": "12 Oktober 2025, 08:30:19",
    "nominal": 3500000,
    "biayaAdmin": 0,
    "batal": false,
    "eksekutor": "System",
    "dokumenPendukung": "-",
    "keterangan": "Pembayaran SPP Pascasarjana",
    "penerima": "Mahasiswa",
    "angkatan": "2024",
    "programStudi": "S2 - Hukum Bisnis (S2)",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "virtualAccountList": [
      {
        "no": 1,
        "kodeVirtualAccount": "7099060000040112",
        "metodePembayaran": "EduFin",
        "tanggalVA": "12 Oktober 2025, 08:00:00",
        "tanggalJatuhTempo": "13 Oktober 2025, 23:59:59",
        "tanggalBayar": "12 Oktober 2025, 08:30:19",
        "status": "Lunas",
        "nominal": 3500000,
        "nominalBayar": 3500000
      }
    ],
    "tagihanList": [
      {
        "no": 1,
        "kodeTagihan": "INV/20251/0018220",
        "jenisTagihan": "1012 - SPP Pascasarjana",
        "cicilan": 1,
        "bulan": "Oktober 2025",
        "nominal": 3500000,
        "denda": 0,
        "potongan": 0,
        "bayar": 3500000
      }
    ]
  }
];

export const MOCK_TRANSAKSI_KEUANGAN: TransaksiKeuanganData[] = [
  {
    "id": "1",
    "no": 1,
    "kodeTransaksi": "INV/20242/0026899",
    "jenisTransaksi": "INV",
    "periode": "20242",
    "periodeNama": "2024 Genap",
    "tanggal": "5 Jul 2025, 10:58:59",
    "idPengguna": "211105010366",
    "nama": "AHMAD NABIL MUASSYAF KAMIL",
    "uraian": "Tagihan Semester Genap 2024/2025",
    "debet": null,
    "kredit": 300000
  },
  {
    "id": "2",
    "no": 2,
    "kodeTransaksi": "DEP/20242/0014201",
    "jenisTransaksi": "DEP",
    "periode": "20242",
    "periodeNama": "2024 Genap",
    "tanggal": "10 Jul 2025, 14:20:15",
    "idPengguna": "211105010045",
    "nama": "SITI NURHALIZA",
    "uraian": "Deposit Saldo Mahasiswa",
    "debet": 1500000,
    "kredit": null
  },
  {
    "id": "3",
    "no": 3,
    "kodeTransaksi": "PAY/20242/0087112",
    "jenisTransaksi": "PAY",
    "periode": "20242",
    "periodeNama": "2024 Genap",
    "tanggal": "12 Jul 2025, 09:15:30",
    "idPengguna": "211105010102",
    "nama": "MUHAMMAD RIZKY",
    "uraian": "Pembayaran UKT Bank BSI",
    "debet": 2500000,
    "kredit": null
  },
  {
    "id": "4",
    "no": 4,
    "kodeTransaksi": "INV/20251/0034120",
    "jenisTransaksi": "INV",
    "periode": "20251",
    "periodeNama": "2025 Ganjil",
    "tanggal": "15 Jan 2026, 11:00:22",
    "idPengguna": "221105010088",
    "nama": "ANISA PUTRI",
    "uraian": "Tagihan UKT Semester Ganjil",
    "debet": null,
    "kredit": 4200000
  },
  {
    "id": "5",
    "no": 5,
    "kodeTransaksi": "PAY/20251/0045890",
    "jenisTransaksi": "PAY",
    "periode": "20251",
    "periodeNama": "2025 Ganjil",
    "tanggal": "20 Jan 2026, 13:45:10",
    "idPengguna": "221105010088",
    "nama": "ANISA PUTRI",
    "uraian": "Pembayaran UKT VA Bank Mandiri",
    "debet": 4200000,
    "kredit": null
  },
  {
    "id": "6",
    "no": 6,
    "kodeTransaksi": "DEP/20251/0019844",
    "jenisTransaksi": "DEP",
    "periode": "20251",
    "periodeNama": "2025 Ganjil",
    "tanggal": "25 Jan 2026, 16:30:00",
    "idPengguna": "231105010012",
    "nama": "FARHAN RAMADHAN",
    "uraian": "Deposit Pengembalian Praktikum",
    "debet": 500000,
    "kredit": null
  },
  {
    "id": "7",
    "no": 7,
    "kodeTransaksi": "INV/20252/0055102",
    "jenisTransaksi": "INV",
    "periode": "20252",
    "periodeNama": "2025 Genap",
    "tanggal": "10 Aug 2026, 08:30:15",
    "idPengguna": "231105010012",
    "nama": "FARHAN RAMADHAN",
    "uraian": "Tagihan Semester Genap",
    "debet": null,
    "kredit": 3500000
  },
  {
    "id": "8",
    "no": 8,
    "kodeTransaksi": "PAY/20252/0061240",
    "jenisTransaksi": "PAY",
    "periode": "20252",
    "periodeNama": "2025 Genap",
    "tanggal": "14 Aug 2026, 10:11:45",
    "idPengguna": "231105010012",
    "nama": "FARHAN RAMADHAN",
    "uraian": "Pembayaran Semester Genap",
    "debet": 3500000,
    "kredit": null
  },
  {
    "id": "9",
    "no": 9,
    "kodeTransaksi": "INV/20261/0078901",
    "jenisTransaksi": "INV",
    "periode": "20261",
    "periodeNama": "2026 Ganjil",
    "tanggal": "1 Sep 2026, 14:05:00",
    "idPengguna": "241105010199",
    "nama": "DINA MARIANA",
    "uraian": "Tagihan UKT Mahasiswa Baru",
    "debet": null,
    "kredit": 5000000
  },
  {
    "id": "10",
    "no": 10,
    "kodeTransaksi": "PAY/20261/0082103",
    "jenisTransaksi": "PAY",
    "periode": "20261",
    "periodeNama": "2026 Ganjil",
    "tanggal": "5 Sep 2026, 11:20:18",
    "idPengguna": "241105010199",
    "nama": "DINA MARIANA",
    "uraian": "Pembayaran UKT Bank BSI",
    "debet": 5000000,
    "kredit": null
  },
  {
    "id": "11",
    "no": 11,
    "kodeTransaksi": "INV/20261/0083410",
    "jenisTransaksi": "INV",
    "periode": "20261",
    "periodeNama": "2026 Ganjil",
    "tanggal": "12 Sep 2026, 09:05:10",
    "idPengguna": "231106040904",
    "nama": "RIANDI SIDDIK HARAHAP",
    "uraian": "Tagihan Praktikum Jaringan Komputer",
    "debet": null,
    "kredit": 450000
  },
  {
    "id": "12",
    "no": 12,
    "kodeTransaksi": "PAY/20261/0084112",
    "jenisTransaksi": "PAY",
    "periode": "20261",
    "periodeNama": "2026 Ganjil",
    "tanggal": "15 Sep 2026, 13:18:40",
    "idPengguna": "231106040904",
    "nama": "RIANDI SIDDIK HARAHAP",
    "uraian": "Pembayaran Praktikum via BPRS Amanah Ummah",
    "debet": 450000,
    "kredit": null
  },
  {
    "id": "13",
    "no": 13,
    "kodeTransaksi": "DEP/20261/0085021",
    "jenisTransaksi": "DEP",
    "periode": "20261",
    "periodeNama": "2026 Ganjil",
    "tanggal": "20 Sep 2026, 10:45:00",
    "idPengguna": "241106040118",
    "nama": "NANDA PUTRI PERTIWI",
    "uraian": "Deposit Kelebihan Pembayaran SPP",
    "debet": 300000,
    "kredit": null
  },
  {
    "id": "14",
    "no": 14,
    "kodeTransaksi": "INV/20261/0086330",
    "jenisTransaksi": "INV",
    "periode": "20261",
    "periodeNama": "2026 Ganjil",
    "tanggal": "2 Okt 2026, 08:15:25",
    "idPengguna": "4102541234",
    "nama": "DEDE FEBRIANDI",
    "uraian": "Tagihan Formulir Pendaftaran PMB",
    "debet": null,
    "kredit": 300000
  },
  {
    "id": "15",
    "no": 15,
    "kodeTransaksi": "PAY/20261/0087905",
    "jenisTransaksi": "PAY",
    "periode": "20261",
    "periodeNama": "2026 Ganjil",
    "tanggal": "5 Okt 2026, 15:40:12",
    "idPengguna": "4102541234",
    "nama": "DEDE FEBRIANDI",
    "uraian": "Pembayaran Formulir Pendaftaran via Shopee",
    "debet": 300000,
    "kredit": null
  }
];

export const MOCK_DEPOSIT: DepositData[] = [
  {
    "id": "1",
    "kodeDeposit": "DEP/20261/0000031",
    "nim": "251106050012",
    "nama": "Bima Mahardika",
    "periode": "20261",
    "periodeDeposit": "2026 Ganjil",
    "tanggal": "16 Okt 2026, 13:31:02",
    "metodePembayaran": "Deposit",
    "channel": "",
    "masuk": null,
    "keluar": 150000,
    "posisiTransaksi": "Keluar",
    "eksekutor": "Bank Amanah Ummah 2 (AU2)",
    "uraian": "",
    "dokumenPendukung": "",
    "penerima": "Mahasiswa",
    "angkatan": "2025",
    "programStudi": "S1 - Sistem Informasi",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "2",
    "kodeDeposit": "DEP/20261/0000030",
    "nim": "251106050024",
    "nama": "MUHAMMAD LANTANG ASY'ARI",
    "periode": "20261",
    "periodeDeposit": "2026 Ganjil",
    "tanggal": "15 Okt 2026, 14:41:26",
    "metodePembayaran": "Kasir BASK UIKA",
    "channel": "",
    "masuk": 150000,
    "keluar": null,
    "posisiTransaksi": "Masuk",
    "eksekutor": "Kasir BASK UIKA",
    "uraian": "",
    "dokumenPendukung": "",
    "penerima": "Mahasiswa",
    "angkatan": "2025",
    "programStudi": "S1 - Sistem Informasi",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "3",
    "kodeDeposit": "DEP/20242/0000038",
    "nim": "221104011915",
    "nama": "ANGGA IRAWAN",
    "periode": "20242",
    "periodeDeposit": "2024 Genap",
    "tanggal": "19 Jun 2025, 17:00:28",
    "metodePembayaran": "Deposit",
    "channel": "",
    "masuk": null,
    "keluar": 820000,
    "posisiTransaksi": "Keluar",
    "eksekutor": "Bank Amanah Ummah 2 (AU2)",
    "uraian": "",
    "dokumenPendukung": "",
    "penerima": "Mahasiswa",
    "angkatan": "2022",
    "programStudi": "S1 - Teknik Informatika",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler Pagi"
  },
  {
    "id": "4",
    "kodeDeposit": "DEP/20242/0000039",
    "nim": "221104021745",
    "nama": "ENRICO SULTAN FAATHIR",
    "periode": "20242",
    "periodeDeposit": "2024 Genap",
    "tanggal": "2 Jul 2025, 10:20:49",
    "metodePembayaran": "Deposit",
    "channel": "",
    "masuk": null,
    "keluar": 350000,
    "posisiTransaksi": "Keluar",
    "eksekutor": "Bank Amanah Ummah 2 (AU2)",
    "uraian": "",
    "dokumenPendukung": "",
    "penerima": "Mahasiswa",
    "angkatan": "2022",
    "programStudi": "S1 - Sistem Informasi",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler Pagi"
  },
  {
    "id": "5",
    "kodeDeposit": "DEP/20261/0000053",
    "nim": "231106040942",
    "nama": "YOGA PUTRA PRATAMA",
    "periode": "20261",
    "periodeDeposit": "2026 Ganjil",
    "tanggal": "12 Jan 2026, 00:00:00",
    "metodePembayaran": "Kasir BASK UIKA",
    "channel": "Kasir BASK UIKA",
    "masuk": 450000,
    "keluar": null,
    "posisiTransaksi": "Masuk",
    "eksekutor": "Kasir BASK UIKA",
    "uraian": "Deposit pembayaran mahasiswa",
    "dokumenPendukung": "-",
    "penerima": "Mahasiswa",
    "angkatan": "2023",
    "programStudi": "S1 - Teknik Informatika",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "6",
    "kodeDeposit": "DEP/20261/0000054",
    "nim": "241102010512",
    "nama": "NAURAH AZIZAH KAMILAH",
    "periode": "20261",
    "periodeDeposit": "2026 Ganjil",
    "tanggal": "14 Jan 2026, 10:15:00",
    "metodePembayaran": "Kasir BASK UIKA",
    "channel": "Kasir BASK UIKA",
    "masuk": 1000000,
    "keluar": null,
    "posisiTransaksi": "Masuk",
    "eksekutor": "Kasir BASK UIKA",
    "uraian": "Deposit pembayaran SPP semester ganjil",
    "dokumenPendukung": "-",
    "penerima": "Mahasiswa",
    "angkatan": "2024",
    "programStudi": "S1 - Pendidikan Bahasa Inggris",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "7",
    "kodeDeposit": "DEP/20261/0000055",
    "nim": "4102541234",
    "nama": "DEDE FEBRIANDI",
    "periode": "20261",
    "periodeDeposit": "2026 Ganjil",
    "tanggal": "15 Jan 2026, 11:20:00",
    "metodePembayaran": "Kasir BASK UIKA",
    "channel": "Kasir BASK UIKA",
    "masuk": 500000,
    "keluar": null,
    "posisiTransaksi": "Masuk",
    "eksekutor": "Kasir BASK UIKA",
    "uraian": "Deposit awal pendaftar baru",
    "dokumenPendukung": "-",
    "penerima": "Pendaftar",
    "angkatan": "2026",
    "programStudi": "S1 - Teknik Informatika",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "8",
    "kodeDeposit": "DEP/20261/0000056",
    "nim": "242103022158",
    "nama": "SYARIFUDDIN",
    "periode": "20252",
    "periodeDeposit": "2025 Genap",
    "tanggal": "20 Jan 2026, 09:05:00",
    "metodePembayaran": "Deposit",
    "channel": "Bank Syariah Indonesia",
    "masuk": null,
    "keluar": 1200000,
    "posisiTransaksi": "Keluar",
    "eksekutor": "Bank Syariah Indonesia",
    "uraian": "Pemotongan saldo deposit untuk tagihan UKT",
    "dokumenPendukung": "-",
    "penerima": "Mahasiswa",
    "angkatan": "2024",
    "programStudi": "S2 - Hukum Bisnis (S2)",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "9",
    "kodeDeposit": "DEP/20261/0000057",
    "nim": "4102541235",
    "nama": "SITI AMINAH",
    "periode": "20261",
    "periodeDeposit": "2026 Ganjil",
    "tanggal": "22 Jan 2026, 14:30:00",
    "metodePembayaran": "Kasir BASK UIKA",
    "channel": "Kasir BASK UIKA",
    "masuk": 750000,
    "keluar": null,
    "posisiTransaksi": "Masuk",
    "eksekutor": "Kasir BASK UIKA",
    "uraian": "Deposit daftar ulang PMB",
    "dokumenPendukung": "-",
    "penerima": "Pendaftar",
    "angkatan": "2026",
    "programStudi": "S1 - Akuntansi",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "10",
    "kodeDeposit": "DEP/20261/0000058",
    "nim": "251106040016",
    "nama": "DEFFA SAPTA NUGRAHA",
    "periode": "20261",
    "periodeDeposit": "2026 Ganjil",
    "tanggal": "25 Jan 2026, 13:10:00",
    "metodePembayaran": "Bank Syariah Indonesia",
    "channel": "Bank Syariah Indonesia",
    "masuk": 300000,
    "keluar": null,
    "posisiTransaksi": "Masuk",
    "eksekutor": "Bank Syariah Indonesia",
    "uraian": "Kelebihan pembayaran tagihan praktikum",
    "dokumenPendukung": "-",
    "penerima": "Mahasiswa",
    "angkatan": "2025",
    "programStudi": "S1 - Teknik Informatika",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "11",
    "kodeDeposit": "DEP/20261/0000059",
    "nim": "231107010728",
    "nama": "MUTIARA MAULANI",
    "periode": "20261",
    "periodeDeposit": "2026 Ganjil",
    "tanggal": "2 Feb 2026, 15:45:00",
    "metodePembayaran": "Deposit",
    "channel": "",
    "masuk": null,
    "keluar": 450000,
    "posisiTransaksi": "Keluar",
    "eksekutor": "Kasir BASK UIKA",
    "uraian": "Alokasi saldo deposit untuk pembayaran LKP",
    "dokumenPendukung": "-",
    "penerima": "Mahasiswa",
    "angkatan": "2023",
    "programStudi": "S1 - Kesehatan Masyarakat",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "12",
    "kodeDeposit": "DEP/20261/0000060",
    "nim": "4102541236",
    "nama": "RAHMAT HIDAYAT",
    "periode": "20261",
    "periodeDeposit": "2026 Ganjil",
    "tanggal": "5 Feb 2026, 09:00:00",
    "metodePembayaran": "Deposit",
    "channel": "",
    "masuk": null,
    "keluar": 300000,
    "posisiTransaksi": "Keluar",
    "eksekutor": "Kasir BASK UIKA",
    "uraian": "Penggunaan deposit pendaftar untuk formulir",
    "dokumenPendukung": "-",
    "penerima": "Pendaftar",
    "angkatan": "2026",
    "programStudi": "S1 - Hukum",
    "gelombang": "Gelombang 2",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "13",
    "kodeDeposit": "DEP/20252/0000061",
    "nim": "261107020016",
    "nama": "ANNISA LANGIT RAMADHANI",
    "periode": "20252",
    "periodeDeposit": "2025 Genap",
    "tanggal": "10 Feb 2026, 10:40:00",
    "metodePembayaran": "Kasir BASK UIKA",
    "channel": "Kasir BASK UIKA",
    "masuk": 600000,
    "keluar": null,
    "posisiTransaksi": "Masuk",
    "eksekutor": "Kasir BASK UIKA",
    "uraian": "Deposit titipan SPP",
    "dokumenPendukung": "-",
    "penerima": "Mahasiswa",
    "angkatan": "2026",
    "programStudi": "S1 - Teknik Informatika",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SNMPTN",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "14",
    "kodeDeposit": "DEP/20251/0000062",
    "nim": "211102010735",
    "nama": "RADEN RENA AMELIA",
    "periode": "20251",
    "periodeDeposit": "2025 Ganjil",
    "tanggal": "15 Okt 2025, 11:30:00",
    "metodePembayaran": "Bank Syariah Indonesia",
    "channel": "Bank Syariah Indonesia",
    "masuk": 300000,
    "keluar": null,
    "posisiTransaksi": "Masuk",
    "eksekutor": "Bank Syariah Indonesia",
    "uraian": "Deposit saldo mahasiswa bahasa inggris",
    "dokumenPendukung": "-",
    "penerima": "Mahasiswa",
    "angkatan": "2021",
    "programStudi": "S1 - Pendidikan Bahasa Inggris",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "15",
    "kodeDeposit": "DEP/20251/0000063",
    "nim": "4102541237",
    "nama": "NURUL HIDAYAH",
    "periode": "20251",
    "periodeDeposit": "2025 Ganjil",
    "tanggal": "18 Okt 2025, 14:15:00",
    "metodePembayaran": "Kasir BASK UIKA",
    "channel": "Kasir BASK UIKA",
    "masuk": 400000,
    "keluar": null,
    "posisiTransaksi": "Masuk",
    "eksekutor": "Kasir BASK UIKA",
    "uraian": "Deposit pendaftar gelombang 1",
    "dokumenPendukung": "-",
    "penerima": "Pendaftar",
    "angkatan": "2025",
    "programStudi": "S1 - Manajemen",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  }
];

export const MOCK_SALDO_DEPOSIT_MAHASISWA: SaldoDepositMahasiswaItem[] = [
  {
    "id": "1",
    "no": 1,
    "nim": "211102010735",
    "nama": "RADEN RENA AMELIA",
    "prodi": "S1 - Pendidikan Bahasa Inggris",
    "saldo": 300000
  },
  {
    "id": "2",
    "no": 2,
    "nim": "221104021745",
    "nama": "ENRICO SULTAN FAATHIR",
    "prodi": "S1 - Akuntansi",
    "saldo": 248500
  },
  {
    "id": "3",
    "no": 3,
    "nim": "251106040016",
    "nama": "DEFFA SAPTA NUGRAHA",
    "prodi": "S1 - Teknik Informatika",
    "saldo": 150000
  },
  {
    "id": "4",
    "no": 4,
    "nim": "242103022158",
    "nama": "SYARIFUDDIN",
    "prodi": "S2 - Hukum Bisnis (S2)",
    "saldo": 6750000
  },
  {
    "id": "5",
    "no": 5,
    "nim": "251106050024",
    "nama": "MUHAMMAD LANTANG ASY'ARI",
    "prodi": "S1 - Sistem Informasi",
    "saldo": 150000
  },
  {
    "id": "6",
    "no": 6,
    "nim": "251106040021",
    "nama": "AHMAD FAUZAN HAFIZH",
    "prodi": "S1 - Teknik Informatika",
    "saldo": 150000
  },
  {
    "id": "7",
    "no": 7,
    "nim": "231106040961",
    "nama": "MUHAMMAD RAFI SYA`BANA",
    "prodi": "S1 - Teknik Informatika",
    "saldo": 150000
  },
  {
    "id": "8",
    "no": 8,
    "nim": "251106040010",
    "nama": "Zibran Arbani",
    "prodi": "S1 - Teknik Informatika",
    "saldo": 100000
  },
  {
    "id": "9",
    "no": 9,
    "nim": "221106042883",
    "nama": "FAKHRI FAJAR HIDAYAT",
    "prodi": "S1 - Teknik Informatika",
    "saldo": 150000
  },
  {
    "id": "10",
    "no": 10,
    "nim": "211105010240",
    "nama": "SITI NUR ANGGRAENI",
    "prodi": "S1 - Pendidikan Agama Islam",
    "saldo": 25000
  },
  {
    "id": "11",
    "no": 11,
    "nim": "231104012649",
    "nama": "SATRIA ZIDANE RESTU RAHMAN",
    "prodi": "S1 - Manajemen",
    "saldo": 1320000
  },
  {
    "id": "12",
    "no": 12,
    "nim": "201104010175",
    "nama": "M SYAHRUL FAUZAN",
    "prodi": "S1 - Manajemen",
    "saldo": 800000
  },
  {
    "id": "13",
    "no": 13,
    "nim": "211102010745",
    "nama": "WIDY MAHARANI",
    "prodi": "S1 - Pendidikan Bahasa Inggris",
    "saldo": 300000
  },
  {
    "id": "14",
    "no": 14,
    "nim": "211105010189",
    "nama": "NURUL HIDAYAH",
    "prodi": "S1 - Pendidikan Agama Islam",
    "saldo": 190000
  },
  {
    "id": "15",
    "no": 15,
    "nim": "201104010710",
    "nama": "ZAINI DZIKRILLAH",
    "prodi": "S1 - Manajemen",
    "saldo": 580000
  }
];

export const MOCK_VIRTUAL_ACCOUNT: VirtualAccountData[] = [
  {
    "id": "1",
    "kodeVA": "7099060000009635",
    "nim": "241203012022",
    "nama": "YUDHA DENIYANTO",
    "channel": "Bank Muamalat",
    "tglJatuhTempo": "13 Jul 2025, 23:59:59",
    "nominal": 1110000,
    "bayar": null,
    "tglBayar": null,
    "status": "AKTIF",
    "penerimaTagihan": "Mahasiswa",
    "kelompokTagihan": "SPP",
    "metodePembayaran": "VA",
    "angkatan": "2021",
    "unitKerja": "Universitas Ibn Khaldun",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Mandiri",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "2",
    "kodeVA": "7099060000009636",
    "nim": "1911040108118",
    "nama": "MUHAMMAD FAUZAN ADZKI",
    "channel": "Bank Muamalat",
    "tglJatuhTempo": "13 Jul 2025, 23:59:59",
    "nominal": 700000,
    "bayar": 700000,
    "tglBayar": "10 Jul 2025, 14:00:54",
    "status": "LUNAS",
    "penerimaTagihan": "Mahasiswa",
    "kelompokTagihan": "SPP",
    "metodePembayaran": "VA",
    "angkatan": "2021",
    "unitKerja": "Universitas Ibn Khaldun",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Mandiri",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "3",
    "kodeVA": "241105012115",
    "nim": "241105012115",
    "nama": "SYITS AHMAD YASIR",
    "channel": "Shopee",
    "tglJatuhTempo": "21 Oktober 2026, 23:59:59",
    "nominal": 200000,
    "bayar": null,
    "tglBayar": null,
    "status": "AKTIF",
    "penerimaTagihan": "Mahasiswa",
    "kelompokTagihan": "",
    "metodePembayaran": "Shopee",
    "angkatan": "2024",
    "unitKerja": "Fakultas Teknik",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Mandiri",
    "sistemKuliah": "Reguler",
    "prodi": "Pendidikan Agama Islam",
    "tglVA": "17 Oktober 2026, 21:54:17",
    "paymentUrl": "",
    "tagihanList": [
      {
        "kodeTagihan": "INV/20261/0032863",
        "jenisTagihan": "5067 - Remedial Teaching",
        "periode": "20261",
        "bulan": "",
        "angsuran": 1,
        "nominal": 200000,
        "denda": 0,
        "potongan": 0,
        "jumlahBayar": 200000,
        "sisaTagihan": 200000
      }
    ]
  },
  {
    "id": "4",
    "kodeVA": "7099060000041533",
    "nim": "251105050028",
    "nama": "NABILAH",
    "channel": "Bank Muamalat",
    "tglJatuhTempo": "21 Okt 2026, 23:59:59",
    "nominal": 2160000,
    "bayar": 2160000,
    "tglBayar": "17 Okt 2026, 21:16:34",
    "status": "LUNAS",
    "penerimaTagihan": "Mahasiswa",
    "kelompokTagihan": "UKT",
    "metodePembayaran": "VA",
    "angkatan": "2025",
    "unitKerja": "Fakultas Ekonomi",
    "gelombang": "Gelombang 2",
    "jalurPendaftaran": "SBMPTN",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "5",
    "kodeVA": "261106010025",
    "nim": "261106010025",
    "nama": "SHASKYA ZAHRATU SITA",
    "channel": "Shopee",
    "tglJatuhTempo": "21 Okt 2026, 23:59:59",
    "nominal": 6500000,
    "bayar": null,
    "tglBayar": null,
    "status": "AKTIF",
    "penerimaTagihan": "Mahasiswa",
    "kelompokTagihan": "SPP",
    "metodePembayaran": "Transfer",
    "angkatan": "2026",
    "unitKerja": "Fakultas Teknik",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SNMPTN",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "6",
    "kodeVA": "251105020005",
    "nim": "251105020005",
    "nama": "MUHAMMAD RA'SYAD",
    "channel": "Tokopedia",
    "tglJatuhTempo": "21 Okt 2026, 23:59:59",
    "nominal": 1890000,
    "bayar": null,
    "tglBayar": null,
    "status": "AKTIF",
    "penerimaTagihan": "Mahasiswa",
    "kelompokTagihan": "UKT",
    "metodePembayaran": "QRIS",
    "angkatan": "2025",
    "unitKerja": "Fakultas Teknik",
    "gelombang": "Gelombang 2",
    "jalurPendaftaran": "Mandiri",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "7",
    "kodeVA": "231106020993",
    "nim": "231106020993",
    "nama": "AGUN",
    "channel": "Shopee",
    "tglJatuhTempo": "21 Okt 2026, 23:59:59",
    "nominal": 2100000,
    "bayar": 2100000,
    "tglBayar": "17 Okt 2026, 17:58:21",
    "status": "LUNAS",
    "penerimaTagihan": "Mahasiswa",
    "kelompokTagihan": "SPP",
    "metodePembayaran": "Transfer",
    "angkatan": "2023",
    "unitKerja": "Fakultas Teknik",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Mandiri",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "8",
    "kodeVA": "231104010484",
    "nim": "231104010484",
    "nama": "ADELIA FAKHIRA",
    "channel": "Shopee",
    "tglJatuhTempo": "21 Okt 2026, 23:59:59",
    "nominal": 3600000,
    "bayar": null,
    "tglBayar": null,
    "status": "AKTIF",
    "penerimaTagihan": "Mahasiswa",
    "kelompokTagihan": "UKT",
    "metodePembayaran": "Transfer",
    "angkatan": "2023",
    "unitKerja": "Fakultas Ekonomi",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SNMPTN",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "9",
    "kodeVA": "231105071208",
    "nim": "231105071208",
    "nama": "AFIQ ABDURRAHMAN",
    "channel": "Shopee",
    "tglJatuhTempo": "21 Okt 2026, 23:59:59",
    "nominal": 300000,
    "bayar": 300000,
    "tglBayar": "17 Okt 2026, 14:40:53",
    "status": "LUNAS",
    "penerimaTagihan": "Mahasiswa",
    "kelompokTagihan": "Denda",
    "metodePembayaran": "Transfer",
    "angkatan": "2023",
    "unitKerja": "Fakultas Teknik",
    "gelombang": "Gelombang 3",
    "jalurPendaftaran": "Mandiri",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "10",
    "kodeVA": "7099060000041505",
    "nim": "261107020016",
    "nama": "ANNISA LANGIT RAMADHANI",
    "channel": "Bank Muamalat",
    "tglJatuhTempo": "21 Okt 2026, 23:59:59",
    "nominal": 2000000,
    "bayar": 2000000,
    "tglBayar": "17 Okt 2026, 14:11:08",
    "status": "LUNAS",
    "penerimaTagihan": "Mahasiswa",
    "kelompokTagihan": "UKT",
    "metodePembayaran": "VA",
    "angkatan": "2026",
    "unitKerja": "Fakultas Teknik",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "SNMPTN",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "11",
    "kodeVA": "231107010728",
    "nim": "231107010728",
    "nama": "MUTIARA MAULANI",
    "channel": "Shopee",
    "tglJatuhTempo": "22 Oktober 2026, 23:59:59",
    "nominal": 1975000,
    "bayar": 1975000,
    "tglBayar": "18 Oktober 2026, 10:39:31",
    "status": "LUNAS",
    "penerimaTagihan": "Mahasiswa",
    "kelompokTagihan": "",
    "metodePembayaran": "Shopee",
    "angkatan": "2023",
    "unitKerja": "Fakultas Ilmu Kesehatan",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "prodi": "Kesehatan Masyarakat",
    "tglVA": "18 Oktober 2026, 10:35:55",
    "paymentUrl": "",
    "tagihanList": [
      {
        "kodeTagihan": "INV/20261/0029955",
        "jenisTagihan": "7126 - PBL dan LKP",
        "periode": "20261",
        "bulan": "",
        "angsuran": 2,
        "nominal": 1000000,
        "denda": 0,
        "potongan": 0,
        "jumlahBayar": 1000000
      },
      {
        "kodeTagihan": "INV/20261/0032516",
        "jenisTagihan": "7126 - PBL dan LKP",
        "periode": "20261",
        "bulan": "",
        "angsuran": 3,
        "nominal": 975000,
        "denda": 0,
        "potongan": 0,
        "jumlahBayar": 975000
      }
    ],
    "riwayatPembayaran": [
      {
        "no": 1,
        "kodePembayaran": "PAY/20261/0007885",
        "tanggal": "18 Oktober 2026, 10:39:31",
        "nominal": 1975000,
        "status": "Terbayar"
      }
    ]
  },
  {
    "id": "12",
    "kodeVA": "7099060000049012",
    "nim": "4102541234",
    "nama": "DEDE FEBRIANDI",
    "channel": "Bank Muamalat",
    "tglJatuhTempo": "25 Okt 2026, 23:59:59",
    "nominal": 300000,
    "bayar": 300000,
    "tglBayar": "20 Okt 2026, 11:05:10",
    "status": "LUNAS",
    "penerimaTagihan": "Pendaftar",
    "kelompokTagihan": "Formulir",
    "metodePembayaran": "EduFin",
    "angkatan": "2026",
    "unitKerja": "Fakultas Teknik dan Sains",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "13",
    "kodeVA": "8801041025412350",
    "nim": "4102541235",
    "nama": "SITI AMINAH",
    "channel": "Shopee",
    "tglJatuhTempo": "26 Okt 2026, 23:59:59",
    "nominal": 1500000,
    "bayar": null,
    "tglBayar": null,
    "status": "AKTIF",
    "penerimaTagihan": "Pendaftar",
    "kelompokTagihan": "Uang Gedung",
    "metodePembayaran": "EduFin",
    "angkatan": "2026",
    "unitKerja": "Fakultas Ekonomi dan Bisnis",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "14",
    "kodeVA": "8802041025412360",
    "nim": "4102541236",
    "nama": "RAHMAT HIDAYAT",
    "channel": "Tokopedia",
    "tglJatuhTempo": "27 Okt 2026, 23:59:59",
    "nominal": 750000,
    "bayar": null,
    "tglBayar": null,
    "status": "AKTIF",
    "penerimaTagihan": "Pendaftar",
    "kelompokTagihan": "Registrasi",
    "metodePembayaran": "EduFin",
    "angkatan": "2026",
    "unitKerja": "Fakultas Hukum",
    "gelombang": "Gelombang 2",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  },
  {
    "id": "15",
    "kodeVA": "7099060000051109",
    "nim": "251106050012",
    "nama": "BIMA MAHARDIKA",
    "channel": "Bank Muamalat",
    "tglJatuhTempo": "28 Okt 2026, 23:59:59",
    "nominal": 1250000,
    "bayar": 1250000,
    "tglBayar": "24 Okt 2026, 09:42:18",
    "status": "LUNAS",
    "penerimaTagihan": "Mahasiswa",
    "kelompokTagihan": "UKT",
    "metodePembayaran": "EduFin",
    "angkatan": "2025",
    "unitKerja": "Fakultas Teknik dan Sains",
    "gelombang": "Gelombang 1",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler"
  }
];

export const MOCK_POTONGAN_BEASISWA: PotonganDanBeasiswaData[] = [
  {
    "id": "1",
    "no": 1,
    "nim": "221105062581",
    "nama": "SITI SALMA NURHOLIS",
    "angkatan": "20221",
    "periodeMasuk": "20221",
    "programStudi": "S1 - Bimbingan dan Konseling Pendidikan Islam",
    "jalurPendaftaran": "SELEKSI MANDIRI",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Baznas Jawa Barat",
    "beasiswa": "Baznas Jawa Barat",
    "periode": "2024 Genap",
    "nominal": 1000000,
    "digunakan": 1000000,
    "jenisPotongan": "Beasiswa",
    "penerima": "Mahasiswa",
    "tipeBeasiswa": "Potongan Rata",
    "aturanPotonganList": [
      { "jenisAkun": "SKS", "aturanPotonganPerAkun": 500000, "nominalDigunakan": 500000 },
      { "jenisAkun": "SPP", "aturanPotonganPerAkun": 500000, "nominalDigunakan": 500000 }
    ],
    "monitoringBeasiswaList": [
      {
        "kodeTagihan": "INV/20242/0011001",
        "tagihanId": "1",
        "jenisAkun": "SKS",
        "cicilan": 1,
        "nominalTagihan": 500000,
        "denda": 0,
        "nominalPotonganDigunakan": 500000,
        "totalPotongan": 500000,
        "bayar": 0,
        "sisaTagihan": 0,
        "lunas": true
      },
      {
        "kodeTagihan": "INV/20242/0011002",
        "tagihanId": "2",
        "jenisAkun": "SPP",
        "cicilan": 1,
        "nominalTagihan": 500000,
        "denda": 0,
        "nominalPotonganDigunakan": 500000,
        "totalPotongan": 500000,
        "bayar": 0,
        "sisaTagihan": 0,
        "lunas": true
      }
    ]
  },
  {
    "id": "2",
    "no": 2,
    "nim": "21105030210",
    "nama": "MUHAMMAD FAKHRI IMRON",
    "angkatan": "20211",
    "periodeMasuk": "2021 Ganjil",
    "programStudi": "S1 - Komunikasi dan Penyiaran Islam",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Baznas Pusat",
    "beasiswa": "BCB (Beasiswa Cendikia Baznas) 2023",
    "periode": "2024 Genap",
    "nominal": 3000000,
    "digunakan": 0,
    "jenisPotongan": "Beasiswa",
    "penerima": "Mahasiswa",
    "tipeBeasiswa": "Beasiswa",
    "aturanPotonganList": [
      { "jenisAkun": "SPP", "aturanPotonganPerAkun": 3000000, "nominalDigunakan": 0 }
    ],
    "monitoringBeasiswaList": []
  },
  {
    "id": "3",
    "no": 3,
    "nim": "241102010512",
    "nama": "NAURAH AZIZAH KAMILAH",
    "angkatan": "20241",
    "periodeMasuk": "2024 Ganjil",
    "programStudi": "S1 - Pendidikan Bahasa Inggris",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Yayasan UIKA",
    "beasiswa": "Beasiswa Hafidz Qur'an 2025",
    "periode": "2025 Ganjil",
    "nominal": 2000000,
    "digunakan": 1500000,
    "jenisPotongan": "Beasiswa",
    "penerima": "Mahasiswa",
    "tipeBeasiswa": "Beasiswa",
    "aturanPotonganList": [
      { "jenisAkun": "SKS", "aturanPotonganPerAkun": 1000000, "nominalDigunakan": 750000 },
      { "jenisAkun": "SPP", "aturanPotonganPerAkun": 1000000, "nominalDigunakan": 750000 }
    ],
    "monitoringBeasiswaList": [
      {
        "kodeTagihan": "INV/20251/0028401",
        "tagihanId": "2",
        "jenisAkun": "SKS",
        "cicilan": 1,
        "nominalTagihan": 750000,
        "denda": 0,
        "nominalPotonganDigunakan": 750000,
        "totalPotongan": 750000,
        "bayar": 0,
        "sisaTagihan": 0,
        "lunas": true
      },
      {
        "kodeTagihan": "INV/20251/0028402",
        "tagihanId": "3",
        "jenisAkun": "SPP",
        "cicilan": 1,
        "nominalTagihan": 1200000,
        "denda": 0,
        "nominalPotonganDigunakan": 750000,
        "totalPotongan": 750000,
        "bayar": 450000,
        "sisaTagihan": 0,
        "lunas": true
      }
    ]
  },
  {
    "id": "4",
    "no": 4,
    "nim": "251106050012",
    "nama": "BIMA MAHARDIKA",
    "angkatan": "20251",
    "periodeMasuk": "2025 Ganjil",
    "programStudi": "S1 - Sistem Informasi",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Kemendikbud",
    "beasiswa": "KIP Kuliah 2025",
    "periode": "2025 Ganjil",
    "nominal": 4000000,
    "digunakan": 4000000,
    "jenisPotongan": "Beasiswa",
    "penerima": "Mahasiswa",
    "tipeBeasiswa": "Beasiswa",
    "aturanPotonganList": [
      { "jenisAkun": "SPP", "aturanPotonganPerAkun": 4000000, "nominalDigunakan": 4000000 }
    ],
    "monitoringBeasiswaList": [
      {
        "kodeTagihan": "INV/20251/0028409",
        "tagihanId": "4",
        "jenisAkun": "SPP",
        "cicilan": 1,
        "nominalTagihan": 4000000,
        "denda": 0,
        "nominalPotonganDigunakan": 4000000,
        "totalPotongan": 4000000,
        "bayar": 0,
        "sisaTagihan": 0,
        "lunas": true
      }
    ]
  },
  {
    "id": "5",
    "no": 5,
    "nim": "231106040942",
    "nama": "YOGA PUTRA PRATAMA",
    "angkatan": "20231",
    "periodeMasuk": "2023 Ganjil",
    "programStudi": "S1 - Teknik Informatika",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Universitas UIKA",
    "beasiswa": "Potongan Anak Pegawai",
    "periode": "2025 Ganjil",
    "nominal": 1500000,
    "digunakan": 1500000,
    "jenisPotongan": "Potongan",
    "penerima": "Mahasiswa",
    "tipeBeasiswa": "Potongan"
  },
  {
    "id": "6",
    "no": 6,
    "nim": "231107010728",
    "nama": "MUTIARA MAULANI",
    "angkatan": "20231",
    "periodeMasuk": "2023 Ganjil",
    "programStudi": "S1 - Kesehatan Masyarakat",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Baznas Kota Bogor",
    "beasiswa": "Beasiswa Prestasi Akademik",
    "periode": "2025 Ganjil",
    "nominal": 2500000,
    "digunakan": 2000000,
    "jenisPotongan": "Beasiswa",
    "penerima": "Mahasiswa",
    "tipeBeasiswa": "Beasiswa"
  },
  {
    "id": "7",
    "no": 7,
    "nim": "251106040016",
    "nama": "DEFFA SAPTA NUGRAHA",
    "angkatan": "20251",
    "periodeMasuk": "2025 Ganjil",
    "programStudi": "S1 - Teknik Informatika",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Universitas UIKA",
    "beasiswa": "Potongan Pendaftar Gelombang 1",
    "periode": "2025 Ganjil",
    "nominal": 1000000,
    "digunakan": 1000000,
    "jenisPotongan": "Potongan",
    "penerima": "Mahasiswa",
    "tipeBeasiswa": "Potongan"
  },
  {
    "id": "8",
    "no": 8,
    "nim": "261107020016",
    "nama": "ANNISA LANGIT RAMADHANI",
    "angkatan": "20261",
    "periodeMasuk": "2026 Ganjil",
    "programStudi": "S1 - Teknik Informatika",
    "jalurPendaftaran": "SNMPTN",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Bank Muamalat",
    "beasiswa": "Beasiswa Unggulan Muamalat",
    "periode": "2026 Ganjil",
    "nominal": 3500000,
    "digunakan": 2500000,
    "jenisPotongan": "Beasiswa",
    "penerima": "Mahasiswa",
    "tipeBeasiswa": "Beasiswa"
  },
  {
    "id": "9",
    "no": 9,
    "nim": "242103022158",
    "nama": "SYARIFUDDIN",
    "angkatan": "20241",
    "periodeMasuk": "2024 Ganjil",
    "programStudi": "S2 - Hukum Bisnis (S2)",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Yayasan UIKA",
    "beasiswa": "Potongan Alumni S2",
    "periode": "2025 Genap",
    "nominal": 1500000,
    "digunakan": 1500000,
    "jenisPotongan": "Potongan",
    "penerima": "Mahasiswa",
    "tipeBeasiswa": "Potongan"
  },
  {
    "id": "10",
    "no": 10,
    "nim": "211102010735",
    "nama": "RADEN RENA AMELIA",
    "angkatan": "20211",
    "periodeMasuk": "2021 Ganjil",
    "programStudi": "S1 - Pendidikan Bahasa Inggris",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Kemendikbud",
    "beasiswa": "KIP Kuliah 2021",
    "periode": "2025 Genap",
    "nominal": 4000000,
    "digunakan": 3800000,
    "jenisPotongan": "Beasiswa",
    "penerima": "Mahasiswa",
    "tipeBeasiswa": "Beasiswa"
  },
  {
    "id": "11",
    "no": 11,
    "nim": "4102541234",
    "nama": "DEDE FEBRIANDI",
    "angkatan": "20261",
    "periodeMasuk": "2026 Ganjil",
    "programStudi": "S1 - Teknik Informatika",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Universitas UIKA",
    "beasiswa": "Potongan Gelombang 1 PMB",
    "periode": "2026 Ganjil",
    "nominal": 500000,
    "digunakan": 500000,
    "jenisPotongan": "Potongan",
    "penerima": "Pendaftar",
    "tipeBeasiswa": "Potongan"
  },
  {
    "id": "12",
    "no": 12,
    "nim": "4102541235",
    "nama": "SITI AMINAH",
    "angkatan": "20261",
    "periodeMasuk": "2026 Ganjil",
    "programStudi": "S1 - Akuntansi",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Yayasan UIKA",
    "beasiswa": "Beasiswa Hafidz Pendaftar",
    "periode": "2026 Ganjil",
    "nominal": 1000000,
    "digunakan": 750000,
    "jenisPotongan": "Beasiswa",
    "penerima": "Pendaftar",
    "tipeBeasiswa": "Beasiswa"
  },
  {
    "id": "13",
    "no": 13,
    "nim": "4102541236",
    "nama": "RAHMAT HIDAYAT",
    "angkatan": "20261",
    "periodeMasuk": "2026 Ganjil",
    "programStudi": "S1 - Hukum",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 2",
    "sumber": "Universitas UIKA",
    "beasiswa": "Potongan Alumni UIKA",
    "periode": "2026 Ganjil",
    "nominal": 750000,
    "digunakan": 750000,
    "jenisPotongan": "Potongan",
    "penerima": "Pendaftar",
    "tipeBeasiswa": "Potongan"
  },
  {
    "id": "14",
    "no": 14,
    "nim": "4102541237",
    "nama": "NURUL HIDAYAH",
    "angkatan": "20251",
    "periodeMasuk": "2025 Ganjil",
    "programStudi": "S1 - Manajemen",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Baznas Pusat",
    "beasiswa": "Beasiswa BCB Pendaftar",
    "periode": "2025 Ganjil",
    "nominal": 2000000,
    "digunakan": 1500000,
    "jenisPotongan": "Beasiswa",
    "penerima": "Pendaftar",
    "tipeBeasiswa": "Beasiswa"
  },
  {
    "id": "15",
    "no": 15,
    "nim": "4102541238",
    "nama": "FAJAR SIDDIK",
    "angkatan": "20251",
    "periodeMasuk": "2025 Ganjil",
    "programStudi": "S1 - Komunikasi dan Penyiaran Islam",
    "jalurPendaftaran": "Reguler",
    "sistemKuliah": "Reguler",
    "gelombang": "Gelombang 1",
    "sumber": "Universitas UIKA",
    "beasiswa": "Potongan Prestasi Olahraga",
    "periode": "2025 Ganjil",
    "nominal": 1000000,
    "digunakan": 500000,
    "jenisPotongan": "Potongan",
    "penerima": "Pendaftar",
    "tipeBeasiswa": "Potongan"
  }
];

export const MOCK_PENERIMA_VOUCHER: VoucherData[] = [
  {
    "id": "1",
    "no": 1,
    "idPendaftar": "4102540600",
    "nama": "ALEA MUTIARA MEIDITA",
    "voucher": "KIP Sekolah Undangan",
    "periode": "2025 Ganjil",
    "nominal": 300000,
    "digunakan": 300000,
    "penerima": "Pendaftar"
  },
  {
    "id": "2",
    "no": 2,
    "idPendaftar": "4102540601",
    "nama": "RIZAL AZIZ AL HAKIM",
    "voucher": "KIP Sekolah Undangan",
    "periode": "2025 Ganjil",
    "nominal": 300000,
    "digunakan": 300000,
    "penerima": "Pendaftar"
  },
  {
    "id": "3",
    "no": 3,
    "idPendaftar": "4102541234",
    "nama": "DEDE FEBRIANDI",
    "voucher": "Voucher Early Bird Gelombang 1",
    "periode": "2026 Ganjil",
    "nominal": 500000,
    "digunakan": 500000,
    "penerima": "Pendaftar"
  },
  {
    "id": "4",
    "no": 4,
    "idPendaftar": "4102541235",
    "nama": "SITI AMINAH",
    "voucher": "Voucher Early Bird Gelombang 1",
    "periode": "2026 Ganjil",
    "nominal": 500000,
    "digunakan": 250000,
    "penerima": "Pendaftar"
  },
  {
    "id": "5",
    "no": 5,
    "idPendaftar": "4102541236",
    "nama": "RAHMAT HIDAYAT",
    "voucher": "Voucher Rekomendasi Alumni",
    "periode": "2026 Ganjil",
    "nominal": 300000,
    "digunakan": 300000,
    "penerima": "Pendaftar"
  },
  {
    "id": "6",
    "no": 6,
    "idPendaftar": "4102541237",
    "nama": "NURUL HIDAYAH",
    "voucher": "KIP Sekolah Undangan",
    "periode": "2025 Ganjil",
    "nominal": 300000,
    "digunakan": 0,
    "penerima": "Pendaftar"
  },
  {
    "id": "7",
    "no": 7,
    "idPendaftar": "4102541238",
    "nama": "FAJAR SIDDIK",
    "voucher": "Voucher Prestasi Sekolah",
    "periode": "2025 Ganjil",
    "nominal": 450000,
    "digunakan": 450000,
    "penerima": "Pendaftar"
  },
  {
    "id": "8",
    "no": 8,
    "idPendaftar": "4102541239",
    "nama": "NADA PUTRI",
    "voucher": "Voucher Early Bird Gelombang 1",
    "periode": "2026 Ganjil",
    "nominal": 500000,
    "digunakan": 500000,
    "penerima": "Pendaftar"
  },
  {
    "id": "9",
    "no": 9,
    "idPendaftar": "231106040942",
    "nama": "YOGA PUTRA PRATAMA",
    "voucher": "Voucher Potongan Daftar Ulang",
    "periode": "2026 Ganjil",
    "nominal": 500000,
    "digunakan": 500000,
    "penerima": "Mahasiswa"
  },
  {
    "id": "10",
    "no": 10,
    "idPendaftar": "241102010512",
    "nama": "NAURAH AZIZAH KAMILAH",
    "voucher": "Voucher Mahasiswa Berprestasi",
    "periode": "2025 Ganjil",
    "nominal": 750000,
    "digunakan": 750000,
    "penerima": "Mahasiswa"
  },
  {
    "id": "11",
    "no": 11,
    "idPendaftar": "251106050012",
    "nama": "BIMA MAHARDIKA",
    "voucher": "Voucher Potongan Praktikum",
    "periode": "2026 Ganjil",
    "nominal": 350000,
    "digunakan": 350000,
    "penerima": "Mahasiswa"
  },
  {
    "id": "12",
    "no": 12,
    "idPendaftar": "251106040016",
    "nama": "DEFFA SAPTA NUGRAHA",
    "voucher": "Voucher Mahasiswa Aktif",
    "periode": "2026 Ganjil",
    "nominal": 400000,
    "digunakan": 0,
    "penerima": "Mahasiswa"
  },
  {
    "id": "13",
    "no": 13,
    "idPendaftar": "231107010728",
    "nama": "MUTIARA MAULANI",
    "voucher": "Voucher Potongan LKP",
    "periode": "2026 Ganjil",
    "nominal": 250000,
    "digunakan": 250000,
    "penerima": "Mahasiswa"
  },
  {
    "id": "14",
    "no": 14,
    "idPendaftar": "242103022158",
    "nama": "SYARIFUDDIN",
    "voucher": "Voucher Alumni Pascasarjana",
    "periode": "2025 Genap",
    "nominal": 1000000,
    "digunakan": 1000000,
    "penerima": "Mahasiswa"
  },
  {
    "id": "15",
    "no": 15,
    "idPendaftar": "261107020016",
    "nama": "ANNISA LANGIT RAMADHANI",
    "voucher": "Voucher Potongan UKT",
    "periode": "2026 Ganjil",
    "nominal": 500000,
    "digunakan": 500000,
    "penerima": "Mahasiswa"
  }
];

let tagihanState: TagihanItemData[] = MOCK_TAGIHAN.map((item) => ({ ...item }));
let pembayaranState: PembayaranDetailData[] = MOCK_PEMBAYARAN.map((item) => ({ ...item }));
let transaksiKeuanganState: TransaksiKeuanganData[] = MOCK_TRANSAKSI_KEUANGAN.map((item) => ({ ...item }));
let depositState: DepositData[] = MOCK_DEPOSIT.map((item) => ({ ...item }));
let saldoDepositState: SaldoDepositMahasiswaItem[] = MOCK_SALDO_DEPOSIT_MAHASISWA.map((item) => ({ ...item }));
let virtualAccountState: VirtualAccountData[] = MOCK_VIRTUAL_ACCOUNT.map((item) => ({ ...item }));
let potonganBeasiswaState: PotonganDanBeasiswaData[] = MOCK_POTONGAN_BEASISWA.map((item) => ({ ...item }));
let penerimaVoucherState: VoucherData[] = MOCK_PENERIMA_VOUCHER.map((item) => ({ ...item }));

export function getMockTransaksiKeuangan(params?: Record<string, any>): TransaksiKeuanganData[] {
  const q = String(params?.q || params?.search || "").toLowerCase().trim();
  if (!q) return [...transaksiKeuanganState];
  return transaksiKeuanganState.filter(
    (item) =>
      item.kodeTransaksi.toLowerCase().includes(q) ||
      item.nama.toLowerCase().includes(q) ||
      item.idPengguna.toLowerCase().includes(q) ||
      item.uraian.toLowerCase().includes(q),
  );
}

export function getMockTagihan(_params?: Record<string, any>): TagihanItemData[] {
  return [...tagihanState];
}

export function getMockTagihanById(id: string): TagihanItemData | undefined {
  return (
    tagihanState.find(
      (item) => String(item.id) === String(id) || item.kodeTagihan === id || item.nim === id,
    ) || tagihanState[0]
  );
}

export function createMockTagihan(body: Partial<TagihanItemData> & Record<string, any>): TagihanItemData {
  const randomNum = Math.floor(1000000 + Math.random() * 9000000);
  const newKode =
    body.kodeTagihan && body.kodeTagihan !== "Generate Otomatis"
      ? body.kodeTagihan
      : `INV/20261/${randomNum}`;
  const mahasiswaParts =
    typeof body.mahasiswa === "string" && body.mahasiswa.includes(" - ")
      ? body.mahasiswa.split(" - ")
      : [];
  const nimVal = body.nim || mahasiswaParts[0] || body.mahasiswa || "261107010099";
  const namaVal = body.nama || body.namaMahasiswa || mahasiswaParts[1] || body.mahasiswa || "MAHASISWA BARU";

  const newTagihan: TagihanItemData = {
    id: String(Date.now()),
    kodeTagihan: newKode,
    nim: nimVal,
    nama: namaVal,
    prodi: body.prodi || "S1 - Teknik Informatika",
    sistemKuliah: body.sistemKuliah || "Reguler",
    jalurPendaftaran: body.jalurPendaftaran || "SELEKSI MANDIRI",
    periodeMasuk: body.periodeMasuk || "20261",
    gelombang: body.gelombang || "Gelombang 1",
    penerima: body.penerima || "Mahasiswa",
    kelompok: body.kelompok || "Kelompok 1",
    jenis: body.jenis || (typeof body.jenisTagihan === "string" ? body.jenisTagihan.split(" - ")[0] : "1011"),
    jenisTagihan: body.jenisTagihan || "1011 - Uang Gedung Tahap 1",
    cicilan: Number(body.cicilan) || 1,
    bulan: body.bulan || "-",
    tahun: body.tahun || "-",
    nominal: Number(body.nominal) || 0,
    denda: Number(body.denda) || 0,
    potongan: Number(body.potonganLangsung || body.potongan || 0),
    potonganLangsung: Number(body.potonganLangsung || 0),
    potonganBeasiswa: Number(body.potonganBeasiswa || 0),
    bayar: 0,
    lunas: false,
    statusPembayaran: "belum_lunas",
    tglTagihan: body.tglTagihan || new Date().toLocaleString("id-ID"),
    tglTerbit: body.tglTerbit || body.tglTerbitTagihan || "-",
    tglJatuhTempo: body.tglJatuhTempo || "-",
    tglAkhirDispensasi: body.tglAkhirDispensasi || "-",
    keterangan: body.keterangan || "-",
    periodeTagihan: body.periode || body.periodeTagihan || "2026 Ganjil",
    angkatan: body.angkatan || "2026",
    riwayatPembayaran: [],
    riwayatPotongan: [],
  };

  tagihanState = [newTagihan, ...tagihanState];
  return newTagihan;
}

export function deleteMockTagihan(id: string): { deleted: boolean } {
  tagihanState = tagihanState.filter((item) => String(item.id) !== String(id));
  return { deleted: true };
}

export function getMockPembayaran(params?: Record<string, any>): PembayaranDetailData[] {
  const q = String(params?.q || params?.search || "").toLowerCase().trim();
  const nim = params?.nim ? String(params.nim) : "";
  let list = [...pembayaranState];
  if (nim) list = list.filter((item) => item.nim === nim);
  if (q) {
    list = list.filter(
      (item) =>
        (item.kodePembayaran || "").toLowerCase().includes(q) ||
        (item.nim || "").toLowerCase().includes(q) ||
        (item.nama || "").toLowerCase().includes(q) ||
        (item.channel || "").toLowerCase().includes(q) ||
        (item.metodePembayaran || "").toLowerCase().includes(q),
    );
  }
  return list;
}

export function getMockPembayaranById(id: string): PembayaranDetailData | undefined {
  return (
    pembayaranState.find(
      (item) => String(item.id) === String(id) || item.kodePembayaran === id || item.nim === id,
    ) || pembayaranState[0]
  );
}

export function cancelMockPembayaran(id: string): PembayaranDetailData | undefined {
  const index = pembayaranState.findIndex(
    (item) => String(item.id) === String(id) || item.kodePembayaran === id,
  );
  if (index === -1) return undefined;
  pembayaranState[index] = { ...pembayaranState[index], batal: true };
  return pembayaranState[index];
}

export function getMockDeposit(_params?: Record<string, any>): DepositData[] {
  return [...depositState];
}

export function getMockDepositById(id: string): DepositData | undefined {
  return (
    depositState.find((item) => String(item.id) === String(id) || item.kodeDeposit === id) ||
    depositState[0]
  );
}

export function createMockDeposit(body: Partial<DepositData>): DepositData {
  const newItem: DepositData = {
    id: String(Date.now()),
    kodeDeposit: body.kodeDeposit || `DEP/20261/${Math.floor(10000 + Math.random() * 90000)}`,
    nim: body.nim || "",
    nama: body.nama || "Mahasiswa",
    periode: body.periode || "2026 Ganjil",
    tanggal: body.tanggal || new Date().toLocaleDateString("id-ID"),
    metodePembayaran: body.metodePembayaran || "Deposit",
    channel: body.channel || "Bank Syariah Indonesia",
    masuk: body.masuk ?? null,
    keluar: body.keluar ?? null,
    ...body,
  };
  depositState = [newItem, ...depositState];
  return newItem;
}

export function updateMockDeposit(
  id: string,
  dataPatch: Partial<DepositData>,
): DepositData | undefined {
  const index = depositState.findIndex((item) => String(item.id) === String(id));
  if (index === -1) return undefined;
  depositState[index] = { ...depositState[index], ...dataPatch };
  return depositState[index];
}

export function deleteMockDeposit(id: string): { deleted: boolean } {
  depositState = depositState.filter((item) => String(item.id) !== String(id));
  return { deleted: true };
}

export function getMockSaldoDepositMahasiswa(_params?: Record<string, any>): SaldoDepositMahasiswaItem[] {
  return [...saldoDepositState];
}

export function getMockVirtualAccount(_params?: Record<string, any>): VirtualAccountData[] {
  return [...virtualAccountState];
}

export function getMockVirtualAccountById(id: string): VirtualAccountData | undefined {
  return (
    virtualAccountState.find((item) => String(item.id) === String(id) || item.kodeVA === id) ||
    virtualAccountState[0]
  );
}

export function createMockVirtualAccount(body: Partial<VirtualAccountData>): VirtualAccountData {
  const newItem: VirtualAccountData = {
    id: String(Date.now()),
    kodeVA: body.kodeVA || `8880${Math.floor(10000000 + Math.random() * 90000000)}`,
    nim: body.nim || "",
    nama: body.nama || "Mahasiswa",
    channel: body.channel || "Bank Syariah Indonesia",
    tglJatuhTempo: body.tglJatuhTempo || "-",
    nominal: Number(body.nominal) || 0,
    bayar: body.bayar ?? null,
    tglBayar: body.tglBayar ?? null,
    status: body.status || "AKTIF",
    ...body,
  };
  virtualAccountState = [newItem, ...virtualAccountState];
  return newItem;
}

export function updateMockVirtualAccount(
  id: string,
  dataPatch: Partial<VirtualAccountData>,
): VirtualAccountData | undefined {
  const index = virtualAccountState.findIndex((item) => String(item.id) === String(id));
  if (index === -1) return undefined;
  virtualAccountState[index] = { ...virtualAccountState[index], ...dataPatch };
  return virtualAccountState[index];
}

export function cancelMockVirtualAccount(id: string): VirtualAccountData | undefined {
  return updateMockVirtualAccount(id, { status: "BATAL" });
}

export function deleteMockVirtualAccount(id: string): { deleted: boolean } {
  virtualAccountState = virtualAccountState.filter((item) => String(item.id) !== String(id));
  return { deleted: true };
}

export function getMockPotonganDanBeasiswa(_params?: Record<string, any>): PotonganDanBeasiswaData[] {
  return [...potonganBeasiswaState];
}

export function getMockPotonganDanBeasiswaById(id: string): PotonganDanBeasiswaData | undefined {
  return (
    potonganBeasiswaState.find(
      (item) => String(item.id) === String(id) || item.nim === id,
    ) || potonganBeasiswaState[0]
  );
}

export function generateMockPotonganDanBeasiswa(
  periode: string,
  jenisPotongan?: string,
  penerima?: string,
): PotonganDanBeasiswaData[] {
  const targetPeriode = periode || "2025 Ganjil";
  const targetJenis = jenisPotongan && !jenisPotongan.includes("Semua") ? jenisPotongan : "Beasiswa";
  const targetPenerima = penerima || "Mahasiswa";
  const exists = potonganBeasiswaState.some(
    (item) =>
      item.periode === targetPeriode &&
      item.jenisPotongan === targetJenis &&
      (item.penerima || "Mahasiswa") === targetPenerima,
  );
  if (!exists) {
    const nextNo = potonganBeasiswaState.length + 1;
    potonganBeasiswaState = [
      {
        id: String(Date.now()),
        no: nextNo,
        nim: targetPenerima === "Pendaftar" ? "4102541299" : "251106050099",
        nama: "PENERIMA HASIL GENERATE",
        angkatan: "20251",
        periodeMasuk: targetPeriode,
        programStudi: "S1 - Teknik Informatika",
        jalurPendaftaran: "Reguler",
        sistemKuliah: "Reguler",
        gelombang: "Gelombang 1",
        sumber: "Yayasan UIKA",
        beasiswa: `${targetJenis} ${targetPeriode}`,
        periode: targetPeriode,
        nominal: 1500000,
        digunakan: 0,
        jenisPotongan: targetJenis,
        penerima: targetPenerima,
        tipeBeasiswa: targetJenis,
      },
      ...potonganBeasiswaState,
    ];
  }
  return [...potonganBeasiswaState];
}

export function hapusGenerateMockPotonganDanBeasiswa(
  periode: string,
  jenisPotongan?: string,
  penerima?: string,
): PotonganDanBeasiswaData[] {
  const hasJenisFilter = jenisPotongan && !jenisPotongan.includes("Semua");
  potonganBeasiswaState = potonganBeasiswaState.filter((item) => {
    const matchPeriode = item.periode === periode;
    const matchJenis = hasJenisFilter ? item.jenisPotongan === jenisPotongan : true;
    const matchPenerima = penerima ? (item.penerima || "Mahasiswa") === penerima : true;
    return !(matchPeriode && matchJenis && matchPenerima);
  });
  return [...potonganBeasiswaState];
}

export function updateMockPotonganDanBeasiswa(
  id: string,
  dataPatch: Partial<PotonganDanBeasiswaData>,
): PotonganDanBeasiswaData | undefined {
  const index = potonganBeasiswaState.findIndex((item) => String(item.id) === String(id));
  if (index === -1) return undefined;
  potonganBeasiswaState[index] = { ...potonganBeasiswaState[index], ...dataPatch };
  return potonganBeasiswaState[index];
}

export function deleteMockPotonganDanBeasiswa(id: string): { deleted: boolean } {
  potonganBeasiswaState = potonganBeasiswaState.filter((item) => String(item.id) !== String(id));
  return { deleted: true };
}

export function getMockPenerimaVoucher(_params?: Record<string, any>): VoucherData[] {
  return [...penerimaVoucherState];
}

export function updateMockPenerimaVoucher(
  id: string,
  dataPatch: Partial<VoucherData>,
): VoucherData | undefined {
  const index = penerimaVoucherState.findIndex((item) => String(item.id) === String(id));
  if (index === -1) return undefined;
  penerimaVoucherState[index] = { ...penerimaVoucherState[index], ...dataPatch };
  return penerimaVoucherState[index];
}

export function deleteMockPenerimaVoucher(id: string): { deleted: boolean } {
  penerimaVoucherState = penerimaVoucherState.filter((item) => String(item.id) !== String(id));
  return { deleted: true };
}
