import type { PembayaranRowData } from "../utils/generateLaporanPembayaranHtml";
import type { RekapPembayaranRowData } from "../utils/generateLaporanRekapPembayaranHtml";
import type {
  PembayaranPerMahasiswaRowData,
  DistribusiPembayaranRowData,
  DistribusiJenisTagihanRowData,
} from "../utils/generatePembayaranLanjutanHtml";
import type {
  PivotPembayaranRowData,
  DistribusiPembayaranPerTanggalRowData,
} from "../utils/generatePembayaranAkhirHtml";
import { programStudiGroups } from "./laporanPembayaranData";
import {
  isDateInRange,
  isPlaceholderValue,
  matchesProdiOrFakultas,
  matchesSearchQuery,
  renumberRows,
} from "../../utils/laporanFilterUtils";

// =========================================================================
// 1. LAPORAN PEMBAYARAN
// =========================================================================

export interface LaporanPembayaranFilterParams {
  selectedPeriods?: string[];
  metodePembayaran?: string;
  channel?: string;
  tglAwal?: string;
  tglAkhir?: string;
  penerima?: string;
  statusPembatalan?: string;
  periodeMasuk?: string;
  jalurPendaftaran?: string;
  gelombang?: string;
  sistemKuliah?: string;
  kelasKuliah?: string;
  searchPegawai?: string;
}

interface MockPembayaranSeed extends PembayaranRowData {
  penerima: string;
  periodeMasuk: string;
  jalurPendaftaran: string;
  gelombang: string;
  sistemKuliah: string;
  kelasKuliah: string;
  petugas: string;
}

export const MOCK_LAPORAN_PEMBAYARAN: MockPembayaranSeed[] = [
  {
    no: 1,
    kodePembayaran: "PAY-20261-00821",
    tanggalBayar: "12-10-2026",
    nim: "231106040901",
    nama: "Ahmad Fauzi",
    prodi: "S1 - Teknik Informatika",
    periode: "2026 Ganjil",
    metodePembayaran: "Virtual Account",
    channel: "Bank BSI",
    nominal: 4750000,
    status: "Sukses",
    penerima: "Mahasiswa",
    periodeMasuk: "2023 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
    kelasKuliah: "Reguler Pagi A",
    petugas: "Sistem Otomatis",
  },
  {
    no: 2,
    kodePembayaran: "PAY-20261-00822",
    tanggalBayar: "12-10-2026",
    nim: "231106040902",
    nama: "Siti Rahmawati",
    prodi: "S1 - Manajemen",
    periode: "2026 Ganjil",
    metodePembayaran: "SevimaPay",
    channel: "Bank BNI",
    nominal: 3500000,
    status: "Sukses",
    penerima: "Mahasiswa",
    periodeMasuk: "2023 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
    kelasKuliah: "Reguler Pagi B",
    petugas: "Sistem Otomatis",
  },
  {
    no: 3,
    kodePembayaran: "PAY-20261-00823",
    tanggalBayar: "13-10-2026",
    nim: "231106040903",
    nama: "Budi Santoso",
    prodi: "S1 - Ilmu Hukum",
    periode: "2026 Genap",
    metodePembayaran: "Virtual Account",
    channel: "Bank Mandiri",
    nominal: 5200000,
    status: "Sukses",
    penerima: "Mahasiswa",
    periodeMasuk: "2022 Ganjil",
    jalurPendaftaran: "Prestasi Akademik",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler Tatap Muka",
    kelasKuliah: "Reguler Sore / Karyawan",
    petugas: "Sistem Otomatis",
  },
  {
    no: 4,
    kodePembayaran: "PAY-20261-00824",
    tanggalBayar: "13-10-2026",
    nim: "231106040904",
    nama: "Dewi Lestari",
    prodi: "S1 - Akuntansi",
    periode: "2026 Genap",
    metodePembayaran: "Transfer Bank",
    channel: "Bank Muamalat",
    nominal: 3500000,
    status: "Sukses",
    penerima: "Mahasiswa",
    periodeMasuk: "2024 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 1",
    sistemKuliah: "Blended Learning",
    kelasKuliah: "Reguler Pagi A",
    petugas: "Admin Keuangan",
  },
  {
    no: 5,
    kodePembayaran: "PAY-20261-00825",
    tanggalBayar: "14-10-2026",
    nim: "231106040905",
    nama: "Eko Prasetyo",
    prodi: "S1 - Teknik Elektro",
    periode: "2026 Ganjil",
    metodePembayaran: "QRIS",
    channel: "Shopee",
    nominal: 1250000,
    status: "Sukses",
    penerima: "Calon Mahasiswa",
    periodeMasuk: "2026 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler Tatap Muka",
    kelasKuliah: "Reguler Pagi A",
    petugas: "Sistem Otomatis",
  },
  {
    no: 6,
    kodePembayaran: "PAY-20261-00826",
    tanggalBayar: "14-10-2026",
    nim: "231106040906",
    nama: "Fitri Handayani",
    prodi: "S1 - Pendidikan Agama Islam",
    periode: "2026 Ganjil",
    metodePembayaran: "Cash / Teller",
    channel: "Teller Kampus",
    nominal: 2800000,
    status: "Batal",
    penerima: "Mahasiswa",
    periodeMasuk: "2022 Ganjil",
    jalurPendaftaran: "Beasiswa KIP Kuliah",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
    kelasKuliah: "Reguler Pagi B",
    petugas: "Rina Kasir",
  },
  {
    no: 7,
    kodePembayaran: "PAY-20261-00827",
    tanggalBayar: "15-10-2026",
    nim: "231106040907",
    nama: "Gilang Ramadhan",
    prodi: "S1 - Sistem Informasi",
    periode: "2026 Genap",
    metodePembayaran: "Virtual Account",
    channel: "Bank BRI",
    nominal: 4750000,
    status: "Sukses",
    penerima: "Mahasiswa",
    periodeMasuk: "2023 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
    kelasKuliah: "Kelas Eksekutif",
    petugas: "Sistem Otomatis",
  },
  {
    no: 8,
    kodePembayaran: "PAY-20261-00828",
    tanggalBayar: "15-10-2026",
    nim: "231106040908",
    nama: "Haniifah Nurul",
    prodi: "S1 - Pendidikan Bahasa Inggris",
    periode: "2026 Ganjil",
    metodePembayaran: "SevimaPay",
    channel: "Tokopedia",
    nominal: 3100000,
    status: "Sukses",
    penerima: "Mahasiswa",
    periodeMasuk: "2024 Ganjil",
    jalurPendaftaran: "Prestasi Non-Akademik",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler Tatap Muka",
    kelasKuliah: "Reguler Pagi A",
    petugas: "Sistem Otomatis",
  },
  {
    no: 9,
    kodePembayaran: "PAY-20261-00829",
    tanggalBayar: "16-10-2026",
    nim: "231106040909",
    nama: "Ilham Syahputra",
    prodi: "S1 - Teknik Mesin",
    periode: "2026 Ganjil",
    metodePembayaran: "Virtual Account",
    channel: "Bank BSI",
    nominal: 4500000,
    status: "Sukses",
    penerima: "Mahasiswa",
    periodeMasuk: "2023 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
    kelasKuliah: "Reguler Pagi B",
    petugas: "Sistem Otomatis",
  },
  {
    no: 10,
    kodePembayaran: "PAY-20261-00830",
    tanggalBayar: "16-10-2026",
    nim: "231106040910",
    nama: "Jasmine Khairunnisa",
    prodi: "S1 - Kesehatan Masyarakat",
    periode: "2026 Genap",
    metodePembayaran: "Transfer Bank",
    channel: "Bank BNI",
    nominal: 4200000,
    status: "Sukses",
    penerima: "Mahasiswa",
    periodeMasuk: "2024 Ganjil",
    jalurPendaftaran: "Mitra Kerjasama",
    gelombang: "Gelombang 3",
    sistemKuliah: "Pembelajaran Jarak Jauh (PJJ)",
    kelasKuliah: "Kelas Internasional",
    petugas: "Admin Keuangan",
  },
];

export function filterMockLaporanPembayaran(
  params: LaporanPembayaranFilterParams = {},
): PembayaranRowData[] {
  const {
    selectedPeriods = [],
    metodePembayaran,
    channel,
    tglAwal,
    tglAkhir,
    penerima,
    statusPembatalan,
    periodeMasuk,
    jalurPendaftaran,
    gelombang,
    sistemKuliah,
    kelasKuliah,
    searchPegawai,
  } = params;

  const filtered = MOCK_LAPORAN_PEMBAYARAN.filter((item) => {
    if (selectedPeriods.length > 0 && !selectedPeriods.includes(item.periode)) {
      return false;
    }
    if (
      !isPlaceholderValue(metodePembayaran) &&
      item.metodePembayaran !== metodePembayaran
    ) {
      return false;
    }
    if (!isPlaceholderValue(channel) && item.channel !== channel) {
      return false;
    }
    if (!isDateInRange(item.tanggalBayar, tglAwal, tglAkhir)) return false;
    if (!isPlaceholderValue(penerima) && item.penerima !== penerima) {
      return false;
    }
    if (statusPembatalan === "Batal" && item.status !== "Batal") return false;
    if (
      statusPembatalan === "Tidak Batal (Aktif)" &&
      item.status === "Batal"
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(periodeMasuk) &&
      item.periodeMasuk !== periodeMasuk
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(jalurPendaftaran) &&
      item.jalurPendaftaran !== jalurPendaftaran
    ) {
      return false;
    }
    if (!isPlaceholderValue(gelombang) && item.gelombang !== gelombang) {
      return false;
    }
    if (
      !isPlaceholderValue(sistemKuliah) &&
      item.sistemKuliah !== sistemKuliah
    ) {
      return false;
    }
    if (!isPlaceholderValue(kelasKuliah) && item.kelasKuliah !== kelasKuliah) {
      return false;
    }
    if (!matchesSearchQuery(searchPegawai, [item.petugas])) return false;

    return true;
  });

  return renumberRows(
    filtered.map((item) => ({
      no: item.no,
      kodePembayaran: item.kodePembayaran,
      tanggalBayar: item.tanggalBayar,
      nim: item.nim,
      nama: item.nama,
      prodi: item.prodi,
      periode: item.periode,
      metodePembayaran: item.metodePembayaran,
      channel: item.channel,
      nominal: item.nominal,
      status: item.status,
    })),
  );
}

// =========================================================================
// 2. LAPORAN REKAP PEMBAYARAN
// =========================================================================

export interface LaporanRekapPembayaranFilterParams {
  periodePembayaran?: string;
  prodi?: string;
  metodePembayaran?: string;
  channel?: string;
  tglAwal?: string;
  tglAkhir?: string;
  periodeMasuk?: string;
  jalurPendaftaran?: string;
  gelombang?: string;
  sistemKuliah?: string;
  penerima?: string;
}

interface MockRekapPembayaranSeed extends RekapPembayaranRowData {
  periodePembayaran: string;
  tanggalBayar: string;
  metodeList: string[];
  channelList: string[];
  periodeMasuk: string;
  jalurPendaftaran: string;
  gelombang: string;
  sistemKuliah: string;
  penerima: string;
}

export const MOCK_LAPORAN_REKAP_PEMBAYARAN: MockRekapPembayaranSeed[] = [
  {
    no: 1,
    kodeProdi: "55201",
    prodi: "S1 - Teknik Informatika",
    fakultas: "Fakultas Teknik dan Sains",
    bankSyariahIndonesia: 450000000,
    kasirBaskUika: 120000000,
    bankAmanahUmmah: 85000000,
    hostToHost: 310000000,
    eduFin: 180000000,
    deposit: 25000000,
    simponi: 140000000,
    total: 1310000000,
    jumlahPembayaran: 320,
    periodePembayaran: "2026 Ganjil",
    tanggalBayar: "14-10-2026",
    metodeList: ["Virtual Account", "SevimaPay", "Cash / Teller"],
    channelList: ["Bank BSI", "Bank BNI", "Teller Kampus"],
    periodeMasuk: "2023 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
    penerima: "Mahasiswa",
  },
  {
    no: 2,
    kodeProdi: "57201",
    prodi: "S1 - Sistem Informasi",
    fakultas: "Fakultas Teknik dan Sains",
    bankSyariahIndonesia: 320000000,
    kasirBaskUika: 85000000,
    bankAmanahUmmah: 60000000,
    hostToHost: 210000000,
    eduFin: 120000000,
    deposit: 15000000,
    simponi: 95000000,
    total: 905000000,
    jumlahPembayaran: 215,
    periodePembayaran: "2026 Ganjil",
    tanggalBayar: "15-10-2026",
    metodeList: ["Virtual Account", "SevimaPay", "Transfer Bank"],
    channelList: ["Bank BSI", "Bank Mandiri", "Bank BRI"],
    periodeMasuk: "2024 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
    penerima: "Mahasiswa",
  },
  {
    no: 3,
    kodeProdi: "61201",
    prodi: "S1 - Manajemen",
    fakultas: "Fakultas Ekonomi dan Bisnis",
    bankSyariahIndonesia: 480000000,
    kasirBaskUika: 150000000,
    bankAmanahUmmah: 95000000,
    hostToHost: 340000000,
    eduFin: 160000000,
    deposit: 30000000,
    simponi: 125000000,
    total: 1380000000,
    jumlahPembayaran: 410,
    periodePembayaran: "2026 Genap",
    tanggalBayar: "15-10-2026",
    metodeList: ["Virtual Account", "Cash / Teller", "QRIS"],
    channelList: ["Bank BSI", "Bank BNI", "Teller Kampus", "Shopee"],
    periodeMasuk: "2023 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler Tatap Muka",
    penerima: "Mahasiswa",
  },
  {
    no: 4,
    kodeProdi: "62201",
    prodi: "S1 - Akuntansi",
    fakultas: "Fakultas Ekonomi dan Bisnis",
    bankSyariahIndonesia: 310000000,
    kasirBaskUika: 75000000,
    bankAmanahUmmah: 45000000,
    hostToHost: 190000000,
    eduFin: 110000000,
    deposit: 18000000,
    simponi: 80000000,
    total: 828000000,
    jumlahPembayaran: 260,
    periodePembayaran: "2026 Ganjil",
    tanggalBayar: "13-10-2026",
    metodeList: ["Transfer Bank", "SevimaPay"],
    channelList: ["Bank Muamalat", "Bank BSI"],
    periodeMasuk: "2024 Ganjil",
    jalurPendaftaran: "Prestasi Akademik",
    gelombang: "Gelombang 1",
    sistemKuliah: "Blended Learning",
    penerima: "Mahasiswa",
  },
  {
    no: 5,
    kodeProdi: "74201",
    prodi: "S1 - Ilmu Hukum",
    fakultas: "Fakultas Hukum",
    bankSyariahIndonesia: 520000000,
    kasirBaskUika: 160000000,
    bankAmanahUmmah: 110000000,
    hostToHost: 390000000,
    eduFin: 210000000,
    deposit: 35000000,
    simponi: 165000000,
    total: 1590000000,
    jumlahPembayaran: 345,
    periodePembayaran: "2026 Genap",
    tanggalBayar: "14-10-2026",
    metodeList: ["Virtual Account", "Transfer Bank"],
    channelList: ["Bank Mandiri", "Bank BSI"],
    periodeMasuk: "2022 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler Tatap Muka",
    penerima: "Mahasiswa",
  },
  {
    no: 6,
    kodeProdi: "86208",
    prodi: "S1 - Pendidikan Agama Islam",
    fakultas: "Fakultas Agama Islam",
    bankSyariahIndonesia: 350000000,
    kasirBaskUika: 90000000,
    bankAmanahUmmah: 65000000,
    hostToHost: 230000000,
    eduFin: 130000000,
    deposit: 20000000,
    simponi: 105000000,
    total: 990000000,
    jumlahPembayaran: 380,
    periodePembayaran: "2026 Ganjil",
    tanggalBayar: "16-10-2026",
    metodeList: ["Cash / Teller", "QRIS", "SevimaPay"],
    channelList: ["Teller Kampus", "Tokopedia", "Bank BSI"],
    periodeMasuk: "2025 Ganjil",
    jalurPendaftaran: "Beasiswa KIP Kuliah",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
    penerima: "Calon Mahasiswa",
  },
  {
    no: 7,
    kodeProdi: "60202",
    prodi: "S1 - Ekonomi Syariah",
    fakultas: "Fakultas Agama Islam",
    bankSyariahIndonesia: 220000000,
    kasirBaskUika: 55000000,
    bankAmanahUmmah: 40000000,
    hostToHost: 150000000,
    eduFin: 85000000,
    deposit: 12000000,
    simponi: 68000000,
    total: 630000000,
    jumlahPembayaran: 190,
    periodePembayaran: "2026 Ganjil",
    tanggalBayar: "12-10-2026",
    metodeList: ["Virtual Account", "SevimaPay"],
    channelList: ["Bank BSI", "Bank Muamalat"],
    periodeMasuk: "2024 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
    penerima: "Mahasiswa",
  },
  {
    no: 8,
    kodeProdi: "13201",
    prodi: "S1 - Kesehatan Masyarakat",
    fakultas: "Fakultas Ilmu Kesehatan",
    bankSyariahIndonesia: 240000000,
    kasirBaskUika: 60000000,
    bankAmanahUmmah: 45000000,
    hostToHost: 165000000,
    eduFin: 90000000,
    deposit: 14000000,
    simponi: 72000000,
    total: 686000000,
    jumlahPembayaran: 175,
    periodePembayaran: "2026 Genap",
    tanggalBayar: "16-10-2026",
    metodeList: ["Transfer Bank", "Virtual Account"],
    channelList: ["Bank BNI", "Bank BSI"],
    periodeMasuk: "2024 Ganjil",
    jalurPendaftaran: "Mitra Kerjasama",
    gelombang: "Gelombang 3",
    sistemKuliah: "Pembelajaran Jarak Jauh (PJJ)",
    penerima: "Mahasiswa",
  },
  {
    no: 9,
    kodeProdi: "22201",
    prodi: "S1 - Teknik Sipil",
    fakultas: "Fakultas Teknik dan Sains",
    bankSyariahIndonesia: 215000000,
    kasirBaskUika: 55000000,
    bankAmanahUmmah: 40000000,
    hostToHost: 145000000,
    eduFin: 80000000,
    deposit: 12000000,
    simponi: 65000000,
    total: 612000000,
    jumlahPembayaran: 140,
    periodePembayaran: "2026 Ganjil",
    tanggalBayar: "13-10-2026",
    metodeList: ["Virtual Account", "Cash / Teller"],
    channelList: ["Bank BSI", "Teller Kampus"],
    periodeMasuk: "2023 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler Tatap Muka",
    penerima: "Mahasiswa",
  },
  {
    no: 10,
    kodeProdi: "88203",
    prodi: "S1 - Pendidikan Bahasa Inggris",
    fakultas: "Fakultas Keguruan dan Ilmu Pendidikan",
    bankSyariahIndonesia: 180000000,
    kasirBaskUika: 40000000,
    bankAmanahUmmah: 30000000,
    hostToHost: 110000000,
    eduFin: 65000000,
    deposit: 8000000,
    simponi: 50000000,
    total: 483000000,
    jumlahPembayaran: 130,
    periodePembayaran: "2026 Ganjil",
    tanggalBayar: "15-10-2026",
    metodeList: ["SevimaPay", "QRIS"],
    channelList: ["Tokopedia", "Bank BSI"],
    periodeMasuk: "2024 Ganjil",
    jalurPendaftaran: "Prestasi Non-Akademik",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler Tatap Muka",
    penerima: "Mahasiswa",
  },
];

export function filterMockLaporanRekapPembayaran(
  params: LaporanRekapPembayaranFilterParams = {},
): RekapPembayaranRowData[] {
  const {
    periodePembayaran,
    prodi,
    metodePembayaran,
    channel,
    tglAwal,
    tglAkhir,
    periodeMasuk,
    jalurPendaftaran,
    gelombang,
    sistemKuliah,
    penerima,
  } = params;

  const filtered = MOCK_LAPORAN_REKAP_PEMBAYARAN.filter((item) => {
    if (
      !isPlaceholderValue(periodePembayaran) &&
      item.periodePembayaran !== periodePembayaran
    ) {
      return false;
    }
    if (
      !matchesProdiOrFakultas(
        item.prodi,
        item.fakultas,
        prodi,
        programStudiGroups,
      )
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(metodePembayaran) &&
      !item.metodeList.includes(metodePembayaran!)
    ) {
      return false;
    }
    if (!isPlaceholderValue(channel) && !item.channelList.includes(channel!)) {
      return false;
    }
    if (!isDateInRange(item.tanggalBayar, tglAwal, tglAkhir)) return false;
    if (
      !isPlaceholderValue(periodeMasuk) &&
      item.periodeMasuk !== periodeMasuk
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(jalurPendaftaran) &&
      item.jalurPendaftaran !== jalurPendaftaran
    ) {
      return false;
    }
    if (!isPlaceholderValue(gelombang) && item.gelombang !== gelombang) {
      return false;
    }
    if (
      !isPlaceholderValue(sistemKuliah) &&
      item.sistemKuliah !== sistemKuliah
    ) {
      return false;
    }
    if (!isPlaceholderValue(penerima) && item.penerima !== penerima) {
      return false;
    }
    return true;
  });

  return renumberRows(
    filtered.map((item) => ({
      no: item.no,
      kodeProdi: item.kodeProdi,
      prodi: item.prodi,
      fakultas: item.fakultas,
      bankSyariahIndonesia: item.bankSyariahIndonesia,
      kasirBaskUika: item.kasirBaskUika,
      bankAmanahUmmah: item.bankAmanahUmmah,
      hostToHost: item.hostToHost,
      eduFin: item.eduFin,
      deposit: item.deposit,
      simponi: item.simponi,
      total: item.total,
      jumlahPembayaran: item.jumlahPembayaran,
    })),
  );
}

// =========================================================================
// 3. PEMBAYARAN PER MAHASISWA
// =========================================================================

export interface PembayaranPerMahasiswaFilterParams {
  periodePembayaran?: string;
  metodePembayaran?: string;
  channel?: string;
  tglAwal?: string;
  tglAkhir?: string;
  jenisTagihan?: string;
  penerima?: string;
  searchPegawai?: string;
  statusPembatalan?: string;
}

interface MockPembayaranPerMhsSeed extends PembayaranPerMahasiswaRowData {
  penerima: string;
  pegawai: string;
}

export const MOCK_PEMBAYARAN_PER_MAHASISWA: MockPembayaranPerMhsSeed[] = [
  {
    no: 1,
    nim: "231106040901",
    idPendaftar: "REG-2023-0192",
    nama: "Ahmad Fauzi",
    semesterAktif: "Semester 5",
    prodi: "S1 - Teknik Informatika",
    pembayaran: "Bank Syariah Indonesia",
    tanggal: "12-10-2026",
    nominalTransaksi: 4750000,
    kodeTagihan: "TAG-2026-001",
    jenisTagihan: "SPP",
    cicilanKe: "1",
    bulan: "Oktober",
    nominalDetail: 4750000,
    batal: "Tidak",
    semesterTa: "2026/2027 Ganjil",
    totalTagihan: 4750000,
    totalPembayaran: 4750000,
    periode: "2026 Ganjil",
    kodePembayaran: "PAY-20261-00821",
    tanggalBayar: "12-10-2026",
    kelompokUkt: "Kelompok 4",
    metodePembayaran: "Virtual Account",
    channel: "Bank BSI",
    nominal: 4750000,
    status: "Sukses",
    penerima: "Mahasiswa",
    pegawai: "Sistem Otomatis",
  },
  {
    no: 2,
    nim: "231106040902",
    idPendaftar: "REG-2023-0245",
    nama: "Siti Rahmawati",
    semesterAktif: "Semester 3",
    prodi: "S1 - Manajemen",
    pembayaran: "Kasir BASK UIKA",
    tanggal: "12-10-2026",
    nominalTransaksi: 3500000,
    kodeTagihan: "TAG-2026-002",
    jenisTagihan: "UKT",
    cicilanKe: "1",
    bulan: "Oktober",
    nominalDetail: 3500000,
    batal: "Tidak",
    semesterTa: "2026/2027 Ganjil",
    totalTagihan: 3500000,
    totalPembayaran: 3500000,
    periode: "2026 Ganjil",
    kodePembayaran: "PAY-20261-00822",
    tanggalBayar: "12-10-2026",
    kelompokUkt: "Kelompok 3",
    metodePembayaran: "SevimaPay",
    channel: "Bank BNI",
    nominal: 3500000,
    status: "Sukses",
    penerima: "Mahasiswa",
    pegawai: "Sistem Otomatis",
  },
  {
    no: 3,
    nim: "231106040903",
    idPendaftar: "REG-2023-0312",
    nama: "Budi Santoso",
    semesterAktif: "Semester 7",
    prodi: "S1 - Ilmu Hukum",
    pembayaran: "Bank Amanah Ummah",
    tanggal: "13-10-2026",
    nominalTransaksi: 5200000,
    kodeTagihan: "TAG-2026-003",
    jenisTagihan: "Biaya Kuliah Mandiri",
    cicilanKe: "2",
    bulan: "November",
    nominalDetail: 5200000,
    batal: "Tidak",
    semesterTa: "2026/2027 Ganjil",
    totalTagihan: 5200000,
    totalPembayaran: 5200000,
    periode: "2026 Genap",
    kodePembayaran: "PAY-20261-00823",
    tanggalBayar: "13-10-2026",
    kelompokUkt: "Kelompok 5",
    metodePembayaran: "Virtual Account",
    channel: "Bank Mandiri",
    nominal: 5200000,
    status: "Sukses",
    penerima: "Mahasiswa",
    pegawai: "Sistem Otomatis",
  },
  {
    no: 4,
    nim: "231106040904",
    idPendaftar: "-",
    nama: "Dewi Lestari",
    semesterAktif: "Semester 1",
    prodi: "S1 - Akuntansi",
    pembayaran: "Host to Host",
    tanggal: "13-10-2026",
    nominalTransaksi: 3500000,
    kodeTagihan: "TAG-2026-004",
    jenisTagihan: "Uang Gedung Tahap 1",
    cicilanKe: "1",
    bulan: "September",
    nominalDetail: 3500000,
    batal: "Tidak",
    semesterTa: "2026/2027 Ganjil",
    totalTagihan: 7000000,
    totalPembayaran: 3500000,
    periode: "2026 Ganjil",
    kodePembayaran: "PAY-20261-00824",
    tanggalBayar: "13-10-2026",
    kelompokUkt: "Kelompok 4",
    metodePembayaran: "Transfer Bank",
    channel: "Bank Muamalat",
    nominal: 3500000,
    status: "Sukses",
    penerima: "Mahasiswa",
    pegawai: "Admin Keuangan",
  },
  {
    no: 5,
    nim: "231106040905",
    idPendaftar: "REG-2023-0582",
    nama: "Eko Prasetyo",
    semesterAktif: "Semester 5",
    prodi: "S1 - Teknik Elektro",
    pembayaran: "EduFin",
    tanggal: "14-10-2026",
    nominalTransaksi: 1250000,
    kodeTagihan: "TAG-2026-005",
    jenisTagihan: "Praktikum Rekayasa Perangkat Lunak",
    cicilanKe: "1",
    bulan: "Oktober",
    nominalDetail: 1250000,
    batal: "Tidak",
    semesterTa: "2026/2027 Ganjil",
    totalTagihan: 1250000,
    totalPembayaran: 1250000,
    periode: "2026 Ganjil",
    kodePembayaran: "PAY-20261-00825",
    tanggalBayar: "14-10-2026",
    kelompokUkt: "Kelompok 2",
    metodePembayaran: "QRIS",
    channel: "Shopee",
    nominal: 1250000,
    status: "Sukses",
    penerima: "Calon Mahasiswa",
    pegawai: "Sistem Otomatis",
  },
  {
    no: 6,
    nim: "231106040906",
    idPendaftar: "-",
    nama: "Fitri Handayani",
    semesterAktif: "Semester 8",
    prodi: "S1 - Pendidikan Agama Islam",
    pembayaran: "Kasir BASK UIKA",
    tanggal: "14-10-2026",
    nominalTransaksi: 2800000,
    kodeTagihan: "TAG-2026-006",
    jenisTagihan: "Ujian Akhir Semester",
    cicilanKe: "1",
    bulan: "Januari",
    nominalDetail: 2800000,
    batal: "Ya",
    semesterTa: "2026/2027 Ganjil",
    totalTagihan: 2800000,
    totalPembayaran: 0,
    periode: "2026 Ganjil",
    kodePembayaran: "PAY-20261-00826",
    tanggalBayar: "14-10-2026",
    kelompokUkt: "Kelompok 3",
    metodePembayaran: "Cash / Teller",
    channel: "Teller Kampus",
    nominal: 2800000,
    status: "Batal",
    penerima: "Mahasiswa",
    pegawai: "Rina Kasir",
  },
  {
    no: 7,
    nim: "231106040907",
    idPendaftar: "REG-2023-0789",
    nama: "Gilang Ramadhan",
    semesterAktif: "Semester 3",
    prodi: "S1 - Sistem Informasi",
    pembayaran: "SIMPONI",
    tanggal: "15-10-2026",
    nominalTransaksi: 4750000,
    kodeTagihan: "TAG-2026-007",
    jenisTagihan: "Registrasi",
    cicilanKe: "1",
    bulan: "September",
    nominalDetail: 4750000,
    batal: "Tidak",
    semesterTa: "2026/2027 Ganjil",
    totalTagihan: 4750000,
    totalPembayaran: 4750000,
    periode: "2026 Genap",
    kodePembayaran: "PAY-20261-00827",
    tanggalBayar: "15-10-2026",
    kelompokUkt: "Kelompok 4",
    metodePembayaran: "Virtual Account",
    channel: "Bank BRI",
    nominal: 4750000,
    status: "Sukses",
    penerima: "Mahasiswa",
    pegawai: "Sistem Otomatis",
  },
  {
    no: 8,
    nim: "231106040908",
    idPendaftar: "REG-2023-0891",
    nama: "Haniifah Nurul",
    semesterAktif: "Semester 1",
    prodi: "S1 - Pendidikan Bahasa Inggris",
    pembayaran: "Deposit",
    tanggal: "15-10-2026",
    nominalTransaksi: 3100000,
    kodeTagihan: "TAG-2026-008",
    jenisTagihan: "SPP",
    cicilanKe: "1",
    bulan: "Oktober",
    nominalDetail: 3100000,
    batal: "Tidak",
    semesterTa: "2026/2027 Ganjil",
    totalTagihan: 3100000,
    totalPembayaran: 3100000,
    periode: "2026 Ganjil",
    kodePembayaran: "PAY-20261-00828",
    tanggalBayar: "15-10-2026",
    kelompokUkt: "Kelompok 2",
    metodePembayaran: "SevimaPay",
    channel: "Tokopedia",
    nominal: 3100000,
    status: "Sukses",
    penerima: "Mahasiswa",
    pegawai: "Sistem Otomatis",
  },
];

export function filterMockPembayaranPerMahasiswa(
  params: PembayaranPerMahasiswaFilterParams = {},
): PembayaranPerMahasiswaRowData[] {
  const {
    periodePembayaran,
    metodePembayaran,
    channel,
    tglAwal,
    tglAkhir,
    jenisTagihan,
    penerima,
    searchPegawai,
    statusPembatalan,
  } = params;

  const filtered = MOCK_PEMBAYARAN_PER_MAHASISWA.filter((item) => {
    if (
      !isPlaceholderValue(periodePembayaran) &&
      item.periode !== periodePembayaran
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(metodePembayaran) &&
      item.metodePembayaran !== metodePembayaran
    ) {
      return false;
    }
    if (!isPlaceholderValue(channel) && item.channel !== channel) {
      return false;
    }
    if (!isDateInRange(item.tanggalBayar || item.tanggal, tglAwal, tglAkhir)) {
      return false;
    }
    if (
      !isPlaceholderValue(jenisTagihan) &&
      item.jenisTagihan !== jenisTagihan
    ) {
      return false;
    }
    if (!isPlaceholderValue(penerima) && item.penerima !== penerima) {
      return false;
    }
    if (!matchesSearchQuery(searchPegawai, [item.pegawai, item.nama, item.nim])) {
      return false;
    }
    if (statusPembatalan === "YA" && item.status !== "Batal") return false;
    if (statusPembatalan === "TIDAK" && item.status === "Batal") return false;

    return true;
  });

  return renumberRows(
    filtered.map((item) => ({
      no: item.no,
      nim: item.nim,
      idPendaftar: item.idPendaftar,
      nama: item.nama,
      semesterAktif: item.semesterAktif,
      prodi: item.prodi,
      pembayaran: item.pembayaran,
      tanggal: item.tanggal,
      nominalTransaksi: item.nominalTransaksi,
      kodeTagihan: item.kodeTagihan,
      jenisTagihan: item.jenisTagihan,
      cicilanKe: item.cicilanKe,
      bulan: item.bulan,
      nominalDetail: item.nominalDetail,
      batal: item.batal,
      semesterTa: item.semesterTa,
      totalTagihan: item.totalTagihan,
      totalPembayaran: item.totalPembayaran,
      periode: item.periode,
      kodePembayaran: item.kodePembayaran,
      tanggalBayar: item.tanggalBayar,
      kelompokUkt: item.kelompokUkt,
      metodePembayaran: item.metodePembayaran,
      channel: item.channel,
      nominal: item.nominal,
      status: item.status,
    })),
  );
}

// =========================================================================
// 4. PIVOT PEMBAYARAN
// =========================================================================

export interface PivotPembayaranFilterParams {
  unitKerja?: string;
  metodePembayaran?: string;
  tglAwal?: string;
  tglAkhir?: string;
  kolomPivot?: string;
  angkatan?: string;
  jalurPendaftaran?: string;
  gelombang?: string;
  sistemKuliah?: string;
}

interface MockPivotPembayaranSeed extends PivotPembayaranRowData {
  prodi: string;
  fakultas: string;
  metodePembayaran: string;
  tanggalBayar: string;
  angkatan: string;
  jalurPendaftaran: string;
  gelombang: string;
  sistemKuliah: string;
}

export const MOCK_PIVOT_PEMBAYARAN: MockPivotPembayaranSeed[] = [
  {
    no: 1,
    namaMahasiswa: "Ahmad Dahlan",
    totalNominal: 8500000,
    prodi: "S1 - Teknik Informatika",
    fakultas: "Fakultas Teknik dan Sains",
    metodePembayaran: "Virtual Account",
    tanggalBayar: "12-10-2026",
    angkatan: "2023",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
  },
  {
    no: 2,
    namaMahasiswa: "Siti Nurhaliza",
    totalNominal: 6250000,
    prodi: "S1 - Manajemen",
    fakultas: "Fakultas Ekonomi dan Bisnis",
    metodePembayaran: "SevimaPay",
    tanggalBayar: "13-10-2026",
    angkatan: "2024",
    jalurPendaftaran: "Prestasi Akademik",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
  },
  {
    no: 3,
    namaMahasiswa: "Muhammad Rizky Pratama",
    totalNominal: 7800000,
    prodi: "S1 - Ilmu Hukum",
    fakultas: "Fakultas Hukum",
    metodePembayaran: "Virtual Account",
    tanggalBayar: "14-10-2026",
    angkatan: "2023",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler Tatap Muka",
  },
  {
    no: 4,
    namaMahasiswa: "Dewi Lestari",
    totalNominal: 5400000,
    prodi: "S1 - Akuntansi",
    fakultas: "Fakultas Ekonomi dan Bisnis",
    metodePembayaran: "Transfer Bank",
    tanggalBayar: "15-10-2026",
    angkatan: "2024",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 1",
    sistemKuliah: "Blended Learning",
  },
  {
    no: 5,
    namaMahasiswa: "Budi Santoso",
    totalNominal: 9100000,
    prodi: "S1 - Sistem Informasi",
    fakultas: "Fakultas Teknik dan Sains",
    metodePembayaran: "Virtual Account",
    tanggalBayar: "15-10-2026",
    angkatan: "2022",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler Tatap Muka",
  },
  {
    no: 6,
    namaMahasiswa: "Nurul Hidayah",
    totalNominal: 6750000,
    prodi: "S1 - Pendidikan Agama Islam",
    fakultas: "Fakultas Agama Islam",
    metodePembayaran: "Cash / Teller",
    tanggalBayar: "16-10-2026",
    angkatan: "2025",
    jalurPendaftaran: "Beasiswa KIP Kuliah",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
  },
  {
    no: 7,
    namaMahasiswa: "Fajar Maulana",
    totalNominal: 8200000,
    prodi: "S1 - Kesehatan Masyarakat",
    fakultas: "Fakultas Ilmu Kesehatan",
    metodePembayaran: "QRIS",
    tanggalBayar: "17-10-2026",
    angkatan: "2024",
    jalurPendaftaran: "Mitra Kerjasama",
    gelombang: "Gelombang 3",
    sistemKuliah: "Pembelajaran Jarak Jauh (PJJ)",
  },
  {
    no: 8,
    namaMahasiswa: "Anisa Rahmawati",
    totalNominal: 5900000,
    prodi: "S1 - Pendidikan Bahasa Inggris",
    fakultas: "Fakultas Keguruan dan Ilmu Pendidikan",
    metodePembayaran: "SevimaPay",
    tanggalBayar: "18-10-2026",
    angkatan: "2023",
    jalurPendaftaran: "Prestasi Non-Akademik",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler Tatap Muka",
  },
];

export function filterMockPivotPembayaran(
  params: PivotPembayaranFilterParams = {},
): PivotPembayaranRowData[] {
  const {
    unitKerja,
    metodePembayaran,
    tglAwal,
    tglAkhir,
    angkatan,
    jalurPendaftaran,
    gelombang,
    sistemKuliah,
  } = params;

  const filtered = MOCK_PIVOT_PEMBAYARAN.filter((item) => {
    if (
      !matchesProdiOrFakultas(
        item.prodi,
        item.fakultas,
        unitKerja,
        programStudiGroups,
      )
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(metodePembayaran) &&
      item.metodePembayaran !== metodePembayaran
    ) {
      return false;
    }
    if (!isDateInRange(item.tanggalBayar, tglAwal, tglAkhir)) return false;
    if (!isPlaceholderValue(angkatan) && item.angkatan !== angkatan) {
      return false;
    }
    if (
      !isPlaceholderValue(jalurPendaftaran) &&
      item.jalurPendaftaran !== jalurPendaftaran
    ) {
      return false;
    }
    if (!isPlaceholderValue(gelombang) && item.gelombang !== gelombang) {
      return false;
    }
    if (
      !isPlaceholderValue(sistemKuliah) &&
      item.sistemKuliah !== sistemKuliah
    ) {
      return false;
    }
    return true;
  });

  return renumberRows(
    filtered.map((item) => ({
      no: item.no,
      namaMahasiswa: item.namaMahasiswa,
      totalNominal: item.totalNominal,
    })),
  );
}

// =========================================================================
// 5. DISTRIBUSI PEMBAYARAN
// =========================================================================

export interface DistribusiPembayaranFilterParams {
  unitKerja?: string;
  metodePembayaran?: string;
  tglAwal?: string;
  tglAkhir?: string;
  angkatan?: string;
  jalurPendaftaran?: string;
  gelombang?: string;
  sistemKuliah?: string;
  tingkatDistribusi?: string;
}

interface MockDistribusiPembayaranSeed extends DistribusiPembayaranRowData {
  tanggalBayar: string;
  metodeList: string[];
  angkatanList: string[];
  jalurList: string[];
  gelombangList: string[];
  sistemList: string[];
}

export const MOCK_DISTRIBUSI_PEMBAYARAN: MockDistribusiPembayaranSeed[] = [
  {
    no: 1,
    kodeFakultas: "FTS",
    namaFakultas: "Fakultas Teknik dan Sains",
    sumberData: "SIMKEU",
    uangGedungTahap1: 450000000,
    spp: 850000000,
    heregistrasi: 120000000,
    upm: 95000000,
    ujianAkhirSemester: 85000000,
    uktAfirmasiUika: 110000000,
    praktikumRpl: 45000000,
    praktikumJarkom: 42000000,
    praktikumEmbedded: 38000000,
    praktikumMetodeNumerik: 35000000,
    praktikumAr: 40000000,
    praktikumKnowledgeGraph: 36000000,
    praktikumPengenalanPola: 34000000,
    praktikumStrukturData: 48000000,
    sks: 220000000,
    tanggalBayar: "12-10-2026",
    metodeList: ["Virtual Account", "SevimaPay", "Transfer Bank"],
    angkatanList: ["2022", "2023", "2024", "2025", "2026"],
    jalurList: ["Reguler", "Prestasi Akademik", "Beasiswa KIP Kuliah"],
    gelombangList: ["Gelombang 1", "Gelombang 2"],
    sistemList: ["Reguler Tatap Muka", "Blended Learning"],
  },
  {
    no: 2,
    kodeFakultas: "FEB",
    namaFakultas: "Fakultas Ekonomi dan Bisnis",
    sumberData: "SIMKEU",
    uangGedungTahap1: 520000000,
    spp: 980000000,
    heregistrasi: 140000000,
    upm: 110000000,
    ujianAkhirSemester: 95000000,
    uktAfirmasiUika: 85000000,
    praktikumRpl: 0,
    praktikumJarkom: 0,
    praktikumEmbedded: 0,
    praktikumMetodeNumerik: 25000000,
    praktikumAr: 0,
    praktikumKnowledgeGraph: 0,
    praktikumPengenalanPola: 0,
    praktikumStrukturData: 0,
    sks: 280000000,
    tanggalBayar: "13-10-2026",
    metodeList: ["Virtual Account", "Transfer Bank", "Cash / Teller"],
    angkatanList: ["2022", "2023", "2024", "2025"],
    jalurList: ["Reguler", "Prestasi Akademik", "Mitra Kerjasama"],
    gelombangList: ["Gelombang 1", "Gelombang 2", "Gelombang 3"],
    sistemList: ["Reguler Tatap Muka", "Blended Learning"],
  },
  {
    no: 3,
    kodeFakultas: "FAI",
    namaFakultas: "Fakultas Agama Islam",
    sumberData: "SIMKEU",
    uangGedungTahap1: 380000000,
    spp: 720000000,
    heregistrasi: 95000000,
    upm: 80000000,
    ujianAkhirSemester: 70000000,
    uktAfirmasiUika: 90000000,
    praktikumRpl: 0,
    praktikumJarkom: 0,
    praktikumEmbedded: 0,
    praktikumMetodeNumerik: 0,
    praktikumAr: 0,
    praktikumKnowledgeGraph: 0,
    praktikumPengenalanPola: 0,
    praktikumStrukturData: 0,
    sks: 190000000,
    tanggalBayar: "14-10-2026",
    metodeList: ["Virtual Account", "Cash / Teller", "QRIS"],
    angkatanList: ["2023", "2024", "2025", "2026"],
    jalurList: ["Reguler", "Beasiswa KIP Kuliah", "Prestasi Non-Akademik"],
    gelombangList: ["Gelombang 1", "Gelombang 2"],
    sistemList: ["Reguler Tatap Muka"],
  },
  {
    no: 4,
    kodeFakultas: "FH",
    namaFakultas: "Fakultas Hukum",
    sumberData: "Host to Host",
    uangGedungTahap1: 410000000,
    spp: 760000000,
    heregistrasi: 105000000,
    upm: 85000000,
    ujianAkhirSemester: 75000000,
    uktAfirmasiUika: 60000000,
    praktikumRpl: 0,
    praktikumJarkom: 0,
    praktikumEmbedded: 0,
    praktikumMetodeNumerik: 0,
    praktikumAr: 0,
    praktikumKnowledgeGraph: 0,
    praktikumPengenalanPola: 0,
    praktikumStrukturData: 0,
    sks: 210000000,
    tanggalBayar: "15-10-2026",
    metodeList: ["Virtual Account", "SevimaPay"],
    angkatanList: ["2022", "2023", "2024"],
    jalurList: ["Reguler", "Pindahan / Transfer"],
    gelombangList: ["Gelombang 1", "Gelombang 3"],
    sistemList: ["Reguler Tatap Muka", "Pembelajaran Jarak Jauh (PJJ)"],
  },
  {
    no: 5,
    kodeFakultas: "FIKES",
    namaFakultas: "Fakultas Ilmu Kesehatan",
    sumberData: "SIMKEU",
    uangGedungTahap1: 290000000,
    spp: 540000000,
    heregistrasi: 75000000,
    upm: 65000000,
    ujianAkhirSemester: 55000000,
    uktAfirmasiUika: 45000000,
    praktikumRpl: 0,
    praktikumJarkom: 0,
    praktikumEmbedded: 0,
    praktikumMetodeNumerik: 15000000,
    praktikumAr: 0,
    praktikumKnowledgeGraph: 0,
    praktikumPengenalanPola: 0,
    praktikumStrukturData: 0,
    sks: 140000000,
    tanggalBayar: "16-10-2026",
    metodeList: ["Transfer Bank", "QRIS", "SevimaPay"],
    angkatanList: ["2023", "2024", "2025", "2026"],
    jalurList: ["Reguler", "Mitra Kerjasama"],
    gelombangList: ["Gelombang 2", "Gelombang 3"],
    sistemList: ["Reguler Tatap Muka"],
  },
];

export function filterMockDistribusiPembayaran(
  params: DistribusiPembayaranFilterParams = {},
): DistribusiPembayaranRowData[] {
  const {
    unitKerja,
    metodePembayaran,
    tglAwal,
    tglAkhir,
    angkatan,
    jalurPendaftaran,
    gelombang,
    sistemKuliah,
  } = params;

  const filtered = MOCK_DISTRIBUSI_PEMBAYARAN.filter((item) => {
    if (!isPlaceholderValue(unitKerja)) {
      const targetGroup = programStudiGroups.find(
        (g) => g.fakultas === item.namaFakultas,
      );
      const matchesProdiInFaculty =
        targetGroup?.prodiList.some((p) => p === unitKerja) ?? false;
      if (item.namaFakultas !== unitKerja && !matchesProdiInFaculty) {
        return false;
      }
    }
    if (
      !isPlaceholderValue(metodePembayaran) &&
      !item.metodeList.includes(metodePembayaran!)
    ) {
      return false;
    }
    if (!isDateInRange(item.tanggalBayar, tglAwal, tglAkhir)) return false;
    if (!isPlaceholderValue(angkatan) && !item.angkatanList.includes(angkatan!)) {
      return false;
    }
    if (
      !isPlaceholderValue(jalurPendaftaran) &&
      !item.jalurList.includes(jalurPendaftaran!)
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(gelombang) &&
      !item.gelombangList.includes(gelombang!)
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(sistemKuliah) &&
      !item.sistemList.includes(sistemKuliah!)
    ) {
      return false;
    }
    return true;
  });

  return filtered.map((item, idx) => ({
    no: idx + 1,
    kodeFakultas: item.kodeFakultas,
    namaFakultas: item.namaFakultas,
    sumberData: item.sumberData,
    uangGedungTahap1: item.uangGedungTahap1,
    spp: item.spp,
    heregistrasi: item.heregistrasi,
    upm: item.upm,
    ujianAkhirSemester: item.ujianAkhirSemester,
    uktAfirmasiUika: item.uktAfirmasiUika,
    praktikumRpl: item.praktikumRpl,
    praktikumJarkom: item.praktikumJarkom,
    praktikumEmbedded: item.praktikumEmbedded,
    praktikumMetodeNumerik: item.praktikumMetodeNumerik,
    praktikumAr: item.praktikumAr,
    praktikumKnowledgeGraph: item.praktikumKnowledgeGraph,
    praktikumPengenalanPola: item.praktikumPengenalanPola,
    praktikumStrukturData: item.praktikumStrukturData,
    sks: item.sks,
  }));
}

// =========================================================================
// 6 & 7. DISTRIBUSI PEMBAYARAN PER TANGGAL & JENIS TAGIHAN PER TANGGAL
// =========================================================================

export interface DistribusiTanggalFilterParams {
  unitKerja?: string;
  metodePembayaran?: string;
  tglAwal?: string;
  tglAkhir?: string;
  angkatan?: string;
  jalurPendaftaran?: string;
  gelombang?: string;
  sistemKuliah?: string;
}

interface TanggalMetaTags {
  fakultasList: string[];
  metodeList: string[];
  angkatanList: string[];
  jalurList: string[];
  gelombangList: string[];
  sistemList: string[];
}

type MockDistribusiPerTanggalSeed = DistribusiPembayaranPerTanggalRowData &
  TanggalMetaTags;

const ALL_FAKULTAS = programStudiGroups.map((g) => g.fakultas);

export const MOCK_DISTRIBUSI_PEMBAYARAN_PER_TANGGAL: MockDistribusiPerTanggalSeed[] =
  [
    {
      tanggal: "12-10-2026",
      bankSyariahIndonesia: 325000000,
      bprsAmanahUmmah: 145000000,
      tokopedia: 98000000,
      bankAmanahUmmahFormulir: 45000000,
      bankAceh: 22000000,
      bankCentralAsia: 85000000,
      btnSyariah: 65000000,
      kasirBaskUika: 125000000,
      bankMuamalat: 48000000,
      bankNagari: 18000000,
      ovo: 32000000,
      shopee: 56000000,
      mpnG3: 15000000,
      total: 1079000000,
      fakultasList: ALL_FAKULTAS,
      metodeList: ["Virtual Account", "SevimaPay", "Cash / Teller", "QRIS"],
      angkatanList: ["2022", "2023", "2024", "2025", "2026"],
      jalurList: ["Reguler", "Prestasi Akademik", "Beasiswa KIP Kuliah"],
      gelombangList: ["Gelombang 1", "Gelombang 2"],
      sistemList: ["Reguler Tatap Muka", "Blended Learning"],
    },
    {
      tanggal: "13-10-2026",
      bankSyariahIndonesia: 410000000,
      bprsAmanahUmmah: 180000000,
      tokopedia: 115000000,
      bankAmanahUmmahFormulir: 55000000,
      bankAceh: 28000000,
      bankCentralAsia: 105000000,
      btnSyariah: 78000000,
      kasirBaskUika: 150000000,
      bankMuamalat: 62000000,
      bankNagari: 24000000,
      ovo: 41000000,
      shopee: 72000000,
      mpnG3: 19000000,
      total: 1339000000,
      fakultasList: ALL_FAKULTAS,
      metodeList: ["Virtual Account", "SevimaPay", "Transfer Bank"],
      angkatanList: ["2022", "2023", "2024", "2025"],
      jalurList: ["Reguler", "Prestasi Akademik", "Mitra Kerjasama"],
      gelombangList: ["Gelombang 1", "Gelombang 2", "Gelombang 3"],
      sistemList: ["Reguler Tatap Muka"],
    },
    {
      tanggal: "14-10-2026",
      bankSyariahIndonesia: 280000000,
      bprsAmanahUmmah: 120000000,
      tokopedia: 82000000,
      bankAmanahUmmahFormulir: 35000000,
      bankAceh: 17000000,
      bankCentralAsia: 72000000,
      btnSyariah: 52000000,
      kasirBaskUika: 95000000,
      bankMuamalat: 39000000,
      bankNagari: 14000000,
      ovo: 26000000,
      shopee: 45000000,
      mpnG3: 12000000,
      total: 889000000,
      fakultasList: [
        "Fakultas Teknik dan Sains",
        "Fakultas Ekonomi dan Bisnis",
        "Fakultas Agama Islam",
      ],
      metodeList: ["Virtual Account", "Cash / Teller", "QRIS"],
      angkatanList: ["2023", "2024", "2025", "2026"],
      jalurList: ["Reguler", "Beasiswa KIP Kuliah"],
      gelombangList: ["Gelombang 1", "Gelombang 2"],
      sistemList: ["Reguler Tatap Muka", "Blended Learning"],
    },
    {
      tanggal: "15-10-2026",
      bankSyariahIndonesia: 360000000,
      bprsAmanahUmmah: 165000000,
      tokopedia: 105000000,
      bankAmanahUmmahFormulir: 50000000,
      bankAceh: 25000000,
      bankCentralAsia: 95000000,
      btnSyariah: 70000000,
      kasirBaskUika: 135000000,
      bankMuamalat: 55000000,
      bankNagari: 21000000,
      ovo: 36000000,
      shopee: 64000000,
      mpnG3: 17000000,
      total: 1198000000,
      fakultasList: [
        "Fakultas Teknik dan Sains",
        "Fakultas Hukum",
        "Fakultas Ilmu Kesehatan",
      ],
      metodeList: ["Virtual Account", "SevimaPay", "Transfer Bank"],
      angkatanList: ["2022", "2023", "2024"],
      jalurList: ["Reguler", "Pindahan / Transfer"],
      gelombangList: ["Gelombang 1", "Gelombang 3"],
      sistemList: ["Reguler Tatap Muka", "Pembelajaran Jarak Jauh (PJJ)"],
    },
    {
      tanggal: "16-10-2026",
      bankSyariahIndonesia: 240000000,
      bprsAmanahUmmah: 95000000,
      tokopedia: 68000000,
      bankAmanahUmmahFormulir: 30000000,
      bankAceh: 14000000,
      bankCentralAsia: 60000000,
      btnSyariah: 45000000,
      kasirBaskUika: 85000000,
      bankMuamalat: 32000000,
      bankNagari: 11000000,
      ovo: 21000000,
      shopee: 38000000,
      mpnG3: 9000000,
      total: 748000000,
      fakultasList: [
        "Fakultas Keguruan dan Ilmu Pendidikan",
        "Fakultas Ilmu Kesehatan",
        "Fakultas Ekonomi dan Bisnis",
      ],
      metodeList: ["Transfer Bank", "QRIS"],
      angkatanList: ["2024", "2025", "2026"],
      jalurList: ["Reguler", "Mitra Kerjasama"],
      gelombangList: ["Gelombang 2", "Gelombang 3"],
      sistemList: ["Reguler Tatap Muka"],
    },
  ];

type MockDistribusiJenisTagihanSeed = DistribusiJenisTagihanRowData &
  TanggalMetaTags;

export const MOCK_DISTRIBUSI_JENIS_TAGIHAN_PER_TANGGAL: MockDistribusiJenisTagihanSeed[] =
  [
    {
      tanggal: "12-10-2026",
      spp: 185000000,
      heregistrasi: 35000000,
      upm: 12000000,
      uktAfirmasiUika: 45000000,
      ujianAkhirSemester: 28000000,
      praktikumRpl: 15000000,
      praktikumJarkom: 14000000,
      praktikumMetodeNumerik: 8500000,
      praktikumStrukturData: 16500000,
      sks: 65000000,
      wakafMasjid: 5500000,
      taaruf: 7500000,
      sksSemester1: 42000000,
      kolokium: 9000000,
      uangGedungTahap1: 125000000,
      praktikumKnowledgeGraph: 11000000,
      praktikumPengenalanPola: 9500000,
      praktikumAlgoritma: 17500000,
      kerjaPraktik: 18000000,
      praktikumEmbedded: 12000000,
      praktikumAr: 10500000,
      sumbanganFasilitas: 25000000,
      biayaPendaftaranRusunawa: 4500000,
      rusunawa: 18500000,
      praktikumPenginderaanJauh: 8000000,
      praktikumPerangkatBergerak: 14000000,
      praktikumBahasaInggris: 12500000,
      praktikumKeamananInformasi: 11500000,
      praktikumPermodelanSpasial: 9000000,
      praktikumPemrogramanWeb: 16000000,
      praktikumSig: 13000000,
      praktikumPermodelanSimulasi: 10500000,
      total: 789500000,
      fakultasList: ALL_FAKULTAS,
      metodeList: ["Virtual Account", "SevimaPay", "Cash / Teller", "QRIS"],
      angkatanList: ["2022", "2023", "2024", "2025", "2026"],
      jalurList: ["Reguler", "Prestasi Akademik", "Beasiswa KIP Kuliah"],
      gelombangList: ["Gelombang 1", "Gelombang 2"],
      sistemList: ["Reguler Tatap Muka", "Blended Learning"],
    },
    {
      tanggal: "13-10-2026",
      spp: 210000000,
      heregistrasi: 42000000,
      upm: 15000000,
      uktAfirmasiUika: 52000000,
      ujianAkhirSemester: 34000000,
      praktikumRpl: 18000000,
      praktikumJarkom: 16500000,
      praktikumMetodeNumerik: 11000000,
      praktikumStrukturData: 19000000,
      sks: 78000000,
      wakafMasjid: 6500000,
      taaruf: 8500000,
      sksSemester1: 49000000,
      kolokium: 12000000,
      uangGedungTahap1: 145000000,
      praktikumKnowledgeGraph: 13500000,
      praktikumPengenalanPola: 11500000,
      praktikumAlgoritma: 21000000,
      kerjaPraktik: 22000000,
      praktikumEmbedded: 14500000,
      praktikumAr: 13000000,
      sumbanganFasilitas: 30000000,
      biayaPendaftaranRusunawa: 5500000,
      rusunawa: 22000000,
      praktikumPenginderaanJauh: 10000000,
      praktikumPerangkatBergerak: 17000000,
      praktikumBahasaInggris: 15000000,
      praktikumKeamananInformasi: 13500000,
      praktikumPermodelanSpasial: 11000000,
      praktikumPemrogramanWeb: 19500000,
      praktikumSig: 15500000,
      praktikumPermodelanSimulasi: 12500000,
      total: 942500000,
      fakultasList: ALL_FAKULTAS,
      metodeList: ["Virtual Account", "SevimaPay", "Transfer Bank"],
      angkatanList: ["2022", "2023", "2024", "2025"],
      jalurList: ["Reguler", "Prestasi Akademik", "Mitra Kerjasama"],
      gelombangList: ["Gelombang 1", "Gelombang 2", "Gelombang 3"],
      sistemList: ["Reguler Tatap Muka"],
    },
    {
      tanggal: "14-10-2026",
      spp: 160000000,
      heregistrasi: 28000000,
      upm: 9500000,
      uktAfirmasiUika: 38000000,
      ujianAkhirSemester: 22000000,
      praktikumRpl: 12000000,
      praktikumJarkom: 11000000,
      praktikumMetodeNumerik: 7000000,
      praktikumStrukturData: 13000000,
      sks: 54000000,
      wakafMasjid: 4000000,
      taaruf: 6000000,
      sksSemester1: 35000000,
      kolokium: 7500000,
      uangGedungTahap1: 95000000,
      praktikumKnowledgeGraph: 8500000,
      praktikumPengenalanPola: 7500000,
      praktikumAlgoritma: 14000000,
      kerjaPraktik: 15000000,
      praktikumEmbedded: 9500000,
      praktikumAr: 8000000,
      sumbanganFasilitas: 18000000,
      biayaPendaftaranRusunawa: 3500000,
      rusunawa: 14000000,
      praktikumPenginderaanJauh: 6500000,
      praktikumPerangkatBergerak: 11000000,
      praktikumBahasaInggris: 10000000,
      praktikumKeamananInformasi: 9000000,
      praktikumPermodelanSpasial: 7500000,
      praktikumPemrogramanWeb: 13000000,
      praktikumSig: 10500000,
      praktikumPermodelanSimulasi: 8000000,
      total: 624500000,
      fakultasList: [
        "Fakultas Teknik dan Sains",
        "Fakultas Ekonomi dan Bisnis",
        "Fakultas Agama Islam",
      ],
      metodeList: ["Virtual Account", "Cash / Teller", "QRIS"],
      angkatanList: ["2023", "2024", "2025", "2026"],
      jalurList: ["Reguler", "Beasiswa KIP Kuliah"],
      gelombangList: ["Gelombang 1", "Gelombang 2"],
      sistemList: ["Reguler Tatap Muka", "Blended Learning"],
    },
    {
      tanggal: "15-10-2026",
      spp: 195000000,
      heregistrasi: 38000000,
      upm: 13500000,
      uktAfirmasiUika: 48000000,
      ujianAkhirSemester: 30000000,
      praktikumRpl: 16500000,
      praktikumJarkom: 15000000,
      praktikumMetodeNumerik: 9500000,
      praktikumStrukturData: 17500000,
      sks: 70000000,
      wakafMasjid: 6000000,
      taaruf: 8000000,
      sksSemester1: 45000000,
      kolokium: 10500000,
      uangGedungTahap1: 135000000,
      praktikumKnowledgeGraph: 12000000,
      praktikumPengenalanPola: 10500000,
      praktikumAlgoritma: 19000000,
      kerjaPraktik: 20000000,
      praktikumEmbedded: 13000000,
      praktikumAr: 11500000,
      sumbanganFasilitas: 27000000,
      biayaPendaftaranRusunawa: 5000000,
      rusunawa: 20000000,
      praktikumPenginderaanJauh: 9000000,
      praktikumPerangkatBergerak: 15500000,
      praktikumBahasaInggris: 13500000,
      praktikumKeamananInformasi: 12500000,
      praktikumPermodelanSpasial: 10000000,
      praktikumPemrogramanWeb: 17500000,
      praktikumSig: 14000000,
      praktikumPermodelanSimulasi: 11500000,
      total: 847000000,
      fakultasList: [
        "Fakultas Teknik dan Sains",
        "Fakultas Hukum",
        "Fakultas Ilmu Kesehatan",
      ],
      metodeList: ["Virtual Account", "SevimaPay", "Transfer Bank"],
      angkatanList: ["2022", "2023", "2024"],
      jalurList: ["Reguler", "Pindahan / Transfer"],
      gelombangList: ["Gelombang 1", "Gelombang 3"],
      sistemList: ["Reguler Tatap Muka", "Pembelajaran Jarak Jauh (PJJ)"],
    },
    {
      tanggal: "16-10-2026",
      spp: 140000000,
      heregistrasi: 25000000,
      upm: 8000000,
      uktAfirmasiUika: 32000000,
      ujianAkhirSemester: 19000000,
      praktikumRpl: 10500000,
      praktikumJarkom: 9500000,
      praktikumMetodeNumerik: 6000000,
      praktikumStrukturData: 11500000,
      sks: 48000000,
      wakafMasjid: 3500000,
      taaruf: 5000000,
      sksSemester1: 30000000,
      kolokium: 6500000,
      uangGedungTahap1: 85000000,
      praktikumKnowledgeGraph: 7500000,
      praktikumPengenalanPola: 6500000,
      praktikumAlgoritma: 12000000,
      kerjaPraktik: 13000000,
      praktikumEmbedded: 8000000,
      praktikumAr: 7000000,
      sumbanganFasilitas: 15000000,
      biayaPendaftaranRusunawa: 3000000,
      rusunawa: 12000000,
      praktikumPenginderaanJauh: 5500000,
      praktikumPerangkatBergerak: 9500000,
      praktikumBahasaInggris: 8500000,
      praktikumKeamananInformasi: 7500000,
      praktikumPermodelanSpasial: 6000000,
      praktikumPemrogramanWeb: 11000000,
      praktikumSig: 9000000,
      praktikumPermodelanSimulasi: 7000000,
      total: 538000000,
      fakultasList: [
        "Fakultas Keguruan dan Ilmu Pendidikan",
        "Fakultas Ilmu Kesehatan",
        "Fakultas Ekonomi dan Bisnis",
      ],
      metodeList: ["Transfer Bank", "QRIS"],
      angkatanList: ["2024", "2025", "2026"],
      jalurList: ["Reguler", "Mitra Kerjasama"],
      gelombangList: ["Gelombang 2", "Gelombang 3"],
      sistemList: ["Reguler Tatap Muka"],
    },
  ];

function matchesTanggalMeta<T extends { tanggal: string } & TanggalMetaTags>(
  item: T,
  params: DistribusiTanggalFilterParams,
): boolean {
  const {
    unitKerja,
    metodePembayaran,
    tglAwal,
    tglAkhir,
    angkatan,
    jalurPendaftaran,
    gelombang,
    sistemKuliah,
  } = params;

  if (!isPlaceholderValue(unitKerja)) {
    const targetGroup = programStudiGroups.find((g) =>
      g.prodiList.some((p) => p === unitKerja),
    );
    const targetFakultas = targetGroup?.fakultas ?? unitKerja!;
    if (!item.fakultasList.includes(targetFakultas)) return false;
  }
  if (
    !isPlaceholderValue(metodePembayaran) &&
    !item.metodeList.includes(metodePembayaran!)
  ) {
    return false;
  }
  if (!isDateInRange(item.tanggal, tglAwal, tglAkhir)) return false;
  if (!isPlaceholderValue(angkatan) && !item.angkatanList.includes(angkatan!)) {
    return false;
  }
  if (
    !isPlaceholderValue(jalurPendaftaran) &&
    !item.jalurList.includes(jalurPendaftaran!)
  ) {
    return false;
  }
  if (!isPlaceholderValue(gelombang) && !item.gelombangList.includes(gelombang!)) {
    return false;
  }
  if (
    !isPlaceholderValue(sistemKuliah) &&
    !item.sistemList.includes(sistemKuliah!)
  ) {
    return false;
  }
  return true;
}

export function filterMockDistribusiPembayaranPerTanggal(
  params: DistribusiTanggalFilterParams = {},
): DistribusiPembayaranPerTanggalRowData[] {
  return MOCK_DISTRIBUSI_PEMBAYARAN_PER_TANGGAL.filter((item) =>
    matchesTanggalMeta(item, params),
  ).map((item, idx) => ({
    no: idx + 1,
    tanggal: item.tanggal,
    bankSyariahIndonesia: item.bankSyariahIndonesia,
    bprsAmanahUmmah: item.bprsAmanahUmmah,
    tokopedia: item.tokopedia,
    bankAmanahUmmahFormulir: item.bankAmanahUmmahFormulir,
    bankAceh: item.bankAceh,
    bankCentralAsia: item.bankCentralAsia,
    btnSyariah: item.btnSyariah,
    kasirBaskUika: item.kasirBaskUika,
    bankMuamalat: item.bankMuamalat,
    bankNagari: item.bankNagari,
    ovo: item.ovo,
    shopee: item.shopee,
    mpnG3: item.mpnG3,
    total: item.total,
  }));
}

export function filterMockDistribusiJenisTagihanPerTanggal(
  params: DistribusiTanggalFilterParams = {},
): DistribusiJenisTagihanRowData[] {
  return MOCK_DISTRIBUSI_JENIS_TAGIHAN_PER_TANGGAL.filter((item) =>
    matchesTanggalMeta(item, params),
  ).map((item, idx) => {
    const {
      fakultasList: _f,
      metodeList: _m,
      angkatanList: _a,
      jalurList: _j,
      gelombangList: _g,
      sistemList: _s,
      ...row
    } = item;
    return { no: idx + 1, ...row };
  });
}

