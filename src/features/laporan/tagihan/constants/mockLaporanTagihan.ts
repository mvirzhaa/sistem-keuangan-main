import type { ReportRowData } from "../utils/generateLaporanHtml";
import type { RekapRowData } from "../utils/generateLaporanRekapHtml";
import type { PivotRowData } from "../utils/generateLaporanPivotHtml";
import type { PerwalianRowData } from "../utils/generateTagihanPerwalianHtml";
import { programStudiGroups } from "./laporanTagihanData";
import {
  isDateInRange,
  isOnOrBeforeDate,
  isPlaceholderValue,
  matchesProdiOrFakultas,
  matchesSearchQuery,
  renumberRows,
} from "../../utils/laporanFilterUtils";

const MONTH_INDEX: Record<string, number> = {
  Januari: 1,
  Februari: 2,
  Maret: 3,
  April: 4,
  Mei: 5,
  Juni: 6,
  Juli: 7,
  Agustus: 8,
  September: 9,
  Oktober: 10,
  November: 11,
  Desember: 12,
};

export interface LaporanTagihanFilterParams {
  selectedPeriods?: string[];
  selectedProdi?: string;
  selectedJenisTagihan?: string;
  selectedStatus?: string;
  tglCutOff?: string;
  tglTagihanAwal?: string;
  tglTagihanAkhir?: string;
  selectedPenerima?: string;
  selectedBulanAwal?: string;
  selectedBulanAkhir?: string;
  selectedTahunAwal?: string;
  selectedTahunAkhir?: string;
  selectedCicilan?: string;
  searchMahasiswa?: string;
  selectedKelasKuliah?: string;
  selectedPeriodeMasuk?: string;
  selectedJalurPendaftaran?: string;
  selectedGelombang?: string;
  selectedSistemKuliah?: string;
}

interface MockTagihanSeed extends ReportRowData {
  tglTagihan: string;
  penerima: "Mahasiswa" | "Pendaftar";
  statusDetail: string;
  tahun: string;
  kelasKuliah: string;
  periodeMasuk: string;
  jalurPendaftaran: string;
  gelombang: string;
  sistemKuliah: string;
}

export const MOCK_LAPORAN_TAGIHAN: MockTagihanSeed[] = [
  {
    no: 1,
    kodeTagihan: "INV/20262/0000001",
    nim: "231106051399",
    nama: "ZIYAD RAIS",
    prodi: "S1 - Teknik Informatika",
    periode: "2026 Genap",
    jenisTagihan: "UKT",
    cicilan: "-",
    bulan: "Oktober",
    nominal: 4500000,
    denda: 0,
    potongan: 0,
    bayar: 4500000,
    status: "Lunas",
    sisa: 0,
    suspend: "Tidak",
    tglTagihan: "2026-10-05",
    penerima: "Mahasiswa",
    statusDetail: "Lunas",
    tahun: "2026",
    kelasKuliah: "Reguler Pagi",
    periodeMasuk: "2023 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
  },
  {
    no: 2,
    kodeTagihan: "INV/20262/0000002",
    nim: "231105060041",
    nama: "ANNISA AGUSTIN",
    prodi: "S1 - Sistem Informasi",
    periode: "2026 Genap",
    jenisTagihan: "SKS",
    cicilan: "-",
    bulan: "Oktober",
    nominal: 3200000,
    denda: 0,
    potongan: 500000,
    bayar: 2700000,
    status: "Lunas",
    sisa: 0,
    suspend: "Tidak",
    tglTagihan: "2026-10-08",
    penerima: "Mahasiswa",
    statusDetail: "Lunas",
    tahun: "2026",
    kelasKuliah: "Reguler Pagi",
    periodeMasuk: "2023 Ganjil",
    jalurPendaftaran: "Prestasi Akademik",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
  },
  {
    no: 3,
    kodeTagihan: "INV/20262/0000003",
    nim: "221105031312",
    nama: "MUHAMMAD JABAR",
    prodi: "S1 - Manajemen",
    periode: "2026 Genap",
    jenisTagihan: "SPP",
    cicilan: "1",
    bulan: "November",
    nominal: 2500000,
    denda: 0,
    potongan: 0,
    bayar: 1000000,
    status: "Belum",
    sisa: 1500000,
    suspend: "Tidak",
    tglTagihan: "2026-10-12",
    penerima: "Mahasiswa",
    statusDetail: "Bayar & Belum Lunas",
    tahun: "2026",
    kelasKuliah: "Reguler Malam",
    periodeMasuk: "2022 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 2",
    sistemKuliah: "Blended Learning",
  },
  {
    no: 4,
    kodeTagihan: "INV/20262/0000004",
    nim: "241020510521",
    nama: "AHID MUHAMMAD RIDWAN",
    prodi: "S1 - Ilmu Hukum",
    periode: "2026 Genap",
    jenisTagihan: "Uang Gedung Tahap 1",
    cicilan: "2",
    bulan: "November",
    nominal: 5000000,
    denda: 100000,
    potongan: 0,
    bayar: 0,
    status: "Belum",
    sisa: 5100000,
    suspend: "Ya",
    tglTagihan: "2026-10-15",
    penerima: "Mahasiswa",
    statusDetail: "Jatuh tempo",
    tahun: "2026",
    kelasKuliah: "Karyawan",
    periodeMasuk: "2024 Ganjil",
    jalurPendaftaran: "Reguler",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler Tatap Muka",
  },
  {
    no: 5,
    kodeTagihan: "INV/20261/0000005",
    nim: "251106010018",
    nama: "NADIA PUTRI MAHARANI",
    prodi: "S1 - Akuntansi",
    periode: "2026 Ganjil",
    jenisTagihan: "UKT",
    cicilan: "-",
    bulan: "September",
    nominal: 3800000,
    denda: 0,
    potongan: 0,
    bayar: 0,
    status: "Belum",
    sisa: 3800000,
    suspend: "Tidak",
    tglTagihan: "2026-09-20",
    penerima: "Mahasiswa",
    statusDetail: "Dispensasi",
    tahun: "2026",
    kelasKuliah: "Reguler Pagi",
    periodeMasuk: "2025 Ganjil",
    jalurPendaftaran: "Beasiswa KIP Kuliah",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler Tatap Muka",
  },
  {
    no: 6,
    kodeTagihan: "INV/20262/0000006",
    nim: "REG-2026-0112",
    nama: "RAFLY PRATAMA",
    prodi: "S1 - Pendidikan Agama Islam",
    periode: "2026 Genap",
    jenisTagihan: "Formulir",
    cicilan: "-",
    bulan: "Oktober",
    nominal: 350000,
    denda: 0,
    potongan: 0,
    bayar: 350000,
    status: "Lunas",
    sisa: 0,
    suspend: "Tidak",
    tglTagihan: "2026-10-18",
    penerima: "Pendaftar",
    statusDetail: "Lunas",
    tahun: "2026",
    kelasKuliah: "Reguler Pagi",
    periodeMasuk: "2026 Genap",
    jalurPendaftaran: "Prestasi Non-Akademik",
    gelombang: "Gelombang 3",
    sistemKuliah: "Reguler Tatap Muka",
  },
  {
    no: 7,
    kodeTagihan: "INV/20252/0000007",
    nim: "2315070005",
    nama: "REZA FIRMANSYAH",
    prodi: "S1 - Kesehatan Masyarakat",
    periode: "2025 Genap",
    jenisTagihan: "Praktikum Gizi",
    cicilan: "-",
    bulan: "Desember",
    nominal: 1500000,
    denda: 0,
    potongan: 250000,
    bayar: 1250000,
    status: "Lunas",
    sisa: 0,
    suspend: "Tidak",
    tglTagihan: "2025-12-10",
    penerima: "Mahasiswa",
    statusDetail: "Lunas",
    tahun: "2025",
    kelasKuliah: "Eksekutif",
    periodeMasuk: "2023 Ganjil",
    jalurPendaftaran: "Mitra Kerjasama",
    gelombang: "Gelombang 1",
    sistemKuliah: "Pembelajaran Jarak Jauh (PJJ)",
  },
];

function toReportRowData(seed: MockTagihanSeed, index: number): ReportRowData {
  return {
    no: index + 1,
    kodeTagihan: seed.kodeTagihan,
    nim: seed.nim,
    nama: seed.nama,
    prodi: seed.prodi,
    periode: seed.periode,
    jenisTagihan: seed.jenisTagihan,
    cicilan: seed.cicilan,
    bulan: seed.bulan,
    nominal: seed.nominal,
    denda: seed.denda,
    potongan: seed.potongan,
    bayar: seed.bayar,
    status: seed.status,
    sisa: seed.sisa,
    suspend: seed.suspend,
  };
}

export function filterMockLaporanTagihan(
  params: LaporanTagihanFilterParams = {},
): ReportRowData[] {
  const {
    selectedPeriods = [],
    selectedProdi,
    selectedJenisTagihan,
    selectedStatus,
    tglCutOff,
    tglTagihanAwal,
    tglTagihanAkhir,
    selectedPenerima,
    selectedBulanAwal,
    selectedBulanAkhir,
    selectedTahunAwal,
    selectedTahunAkhir,
    selectedCicilan,
    searchMahasiswa,
    selectedKelasKuliah,
    selectedPeriodeMasuk,
    selectedJalurPendaftaran,
    selectedGelombang,
    selectedSistemKuliah,
  } = params;

  const filtered = MOCK_LAPORAN_TAGIHAN.filter((item) => {
    if (selectedPeriods.length > 0 && !selectedPeriods.includes(item.periode)) {
      return false;
    }
    if (
      !matchesProdiOrFakultas(
        item.prodi,
        undefined,
        selectedProdi,
        programStudiGroups,
      )
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(selectedJenisTagihan) &&
      item.jenisTagihan !== selectedJenisTagihan
    ) {
      return false;
    }
    if (!isPlaceholderValue(selectedStatus)) {
      if (selectedStatus === "Lunas" && item.status !== "Lunas") return false;
      if (selectedStatus === "Belum Bayar" && item.bayar !== 0) return false;
      if (selectedStatus === "Belum Lunas" && item.sisa <= 0) return false;
      if (
        selectedStatus === "Bayar & Belum Lunas" &&
        !(item.bayar > 0 && item.sisa > 0)
      ) {
        return false;
      }
      if (
        (selectedStatus === "Jatuh tempo" || selectedStatus === "Dispensasi") &&
        item.statusDetail.toLowerCase() !== selectedStatus.toLowerCase()
      ) {
        return false;
      }
    }
    if (!isOnOrBeforeDate(item.tglTagihan, tglCutOff)) return false;
    if (!isDateInRange(item.tglTagihan, tglTagihanAwal, tglTagihanAkhir)) {
      return false;
    }
    if (
      !isPlaceholderValue(selectedPenerima) &&
      item.penerima !== selectedPenerima
    ) {
      return false;
    }
    if (!isPlaceholderValue(selectedCicilan) && item.cicilan !== selectedCicilan) {
      return false;
    }
    if (
      !matchesSearchQuery(searchMahasiswa, [item.nim, item.nama, item.kodeTagihan])
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(selectedKelasKuliah) &&
      item.kelasKuliah !== selectedKelasKuliah
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(selectedPeriodeMasuk) &&
      item.periodeMasuk !== selectedPeriodeMasuk
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(selectedJalurPendaftaran) &&
      item.jalurPendaftaran !== selectedJalurPendaftaran
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(selectedGelombang) &&
      item.gelombang !== selectedGelombang
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(selectedSistemKuliah) &&
      item.sistemKuliah !== selectedSistemKuliah
    ) {
      return false;
    }
    if (!isPlaceholderValue(selectedTahunAwal) && item.tahun < selectedTahunAwal!) {
      return false;
    }
    if (!isPlaceholderValue(selectedTahunAkhir) && item.tahun > selectedTahunAkhir!) {
      return false;
    }

    const rowMonthIdx = MONTH_INDEX[item.bulan];
    const startMonthIdx = !isPlaceholderValue(selectedBulanAwal)
      ? MONTH_INDEX[selectedBulanAwal!]
      : undefined;
    const endMonthIdx = !isPlaceholderValue(selectedBulanAkhir)
      ? MONTH_INDEX[selectedBulanAkhir!]
      : undefined;

    if (rowMonthIdx && startMonthIdx && rowMonthIdx < startMonthIdx) {
      return false;
    }
    if (rowMonthIdx && endMonthIdx && rowMonthIdx > endMonthIdx) {
      return false;
    }

    return true;
  });

  return filtered.map(toReportRowData);
}

// =========================================================================
// 2. LAPORAN REKAP TAGIHAN
// =========================================================================

export interface LaporanRekapTagihanFilterParams {
  tahunAkademik?: string;
  selectedProdi?: string;
  selectedJenisTagihan?: string;
  tglCutOff?: string;
  periodeMasuk?: string;
  jalurPendaftaran?: string;
  gelombang?: string;
  sistemKuliah?: string;
  selectedPenerima?: string;
}

interface MockRekapTagihanSeed extends RekapRowData {
  fakultas: string;
  tahunAkademik: string;
  tglTagihan: string;
  periodeMasuk: string;
  jalurPendaftaran: string;
  gelombang: string;
  sistemKuliah: string;
  penerima: "Mahasiswa" | "Pendaftar";
}

export const MOCK_LAPORAN_REKAP_TAGIHAN: MockRekapTagihanSeed[] = [
  {
    no: 1,
    kodeProdi: "55201",
    prodi: "S1 - Teknik Informatika",
    fakultas: "Fakultas Teknik dan Sains",
    jenisTagihan: "UKT",
    nominal: 2025000000,
    potongan: 125000000,
    denda: 0,
    totalTagihan: 1900000000,
    bayar: 1650000000,
    sisa: 250000000,
    jumlahTagihan: 450,
    jumlahLunas: 380,
    tahunAkademik: "2026 Genap",
    tglTagihan: "2026-10-10",
    periodeMasuk: "2023 Ganjil",
    jalurPendaftaran: "SELEKSI MANDIRI",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler",
    penerima: "Mahasiswa",
  },
  {
    no: 2,
    kodeProdi: "57201",
    prodi: "S1 - Sistem Informasi",
    fakultas: "Fakultas Teknik dan Sains",
    jenisTagihan: "UKT",
    nominal: 1440000000,
    potongan: 90000000,
    denda: 0,
    totalTagihan: 1350000000,
    bayar: 1150000000,
    sisa: 200000000,
    jumlahTagihan: 320,
    jumlahLunas: 260,
    tahunAkademik: "2026 Genap",
    tglTagihan: "2026-10-11",
    periodeMasuk: "2024 Ganjil",
    jalurPendaftaran: "Seleksi Nasional Berdasarkan Tes (SNBT)",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler",
    penerima: "Mahasiswa",
  },
  {
    no: 3,
    kodeProdi: "61201",
    prodi: "S1 - Manajemen",
    fakultas: "Fakultas Ekonomi dan Bisnis",
    jenisTagihan: "SPP",
    nominal: 2700000000,
    potongan: 180000000,
    denda: 0,
    totalTagihan: 2520000000,
    bayar: 2200000000,
    sisa: 320000000,
    jumlahTagihan: 600,
    jumlahLunas: 510,
    tahunAkademik: "2026 Genap",
    tglTagihan: "2026-10-12",
    periodeMasuk: "2023 Ganjil",
    jalurPendaftaran: "SELEKSI MANDIRI",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler Sore",
    penerima: "Mahasiswa",
  },
  {
    no: 4,
    kodeProdi: "62201",
    prodi: "S1 - Akuntansi",
    fakultas: "Fakultas Ekonomi dan Bisnis",
    jenisTagihan: "SKS",
    nominal: 1260000000,
    potongan: 60000000,
    denda: 0,
    totalTagihan: 1200000000,
    bayar: 980000000,
    sisa: 220000000,
    jumlahTagihan: 280,
    jumlahLunas: 220,
    tahunAkademik: "2026 Ganjil",
    tglTagihan: "2026-09-15",
    periodeMasuk: "2022 Ganjil",
    jalurPendaftaran: "BEASISWA KIP",
    gelombang: "KIP A",
    sistemKuliah: "Reguler",
    penerima: "Mahasiswa",
  },
  {
    no: 5,
    kodeProdi: "74201",
    prodi: "S1 - Ilmu Hukum",
    fakultas: "Fakultas Hukum",
    jenisTagihan: "UKT",
    nominal: 1575000000,
    potongan: 75000000,
    denda: 0,
    totalTagihan: 1500000000,
    bayar: 1200000000,
    sisa: 300000000,
    jumlahTagihan: 350,
    jumlahLunas: 280,
    tahunAkademik: "2026 Genap",
    tglTagihan: "2026-10-14",
    periodeMasuk: "2024 Ganjil",
    jalurPendaftaran: "SELEKSI MANDIRI",
    gelombang: "Gelombang 2",
    sistemKuliah: "Karyawan",
    penerima: "Mahasiswa",
  },
  {
    no: 6,
    kodeProdi: "86201",
    prodi: "S1 - Pendidikan Agama Islam",
    fakultas: "Fakultas Agama Islam",
    jenisTagihan: "Formulir",
    nominal: 1680000000,
    potongan: 140000000,
    denda: 0,
    totalTagihan: 1540000000,
    bayar: 1350000000,
    sisa: 190000000,
    jumlahTagihan: 420,
    jumlahLunas: 350,
    tahunAkademik: "2026 Genap",
    tglTagihan: "2026-10-16",
    periodeMasuk: "2026 Genap",
    jalurPendaftaran: "BEASISWA HAFIDZ",
    gelombang: "Gelombang 3",
    sistemKuliah: "Reguler",
    penerima: "Pendaftar",
  },
];

export function filterMockLaporanRekapTagihan(
  params: LaporanRekapTagihanFilterParams = {},
): RekapRowData[] {
  const {
    tahunAkademik,
    selectedProdi,
    selectedJenisTagihan,
    tglCutOff,
    periodeMasuk,
    jalurPendaftaran,
    gelombang,
    sistemKuliah,
    selectedPenerima,
  } = params;

  const filtered = MOCK_LAPORAN_REKAP_TAGIHAN.filter((item) => {
    if (
      !isPlaceholderValue(tahunAkademik) &&
      item.tahunAkademik !== tahunAkademik
    ) {
      return false;
    }
    if (
      !matchesProdiOrFakultas(
        item.prodi,
        item.fakultas,
        selectedProdi,
        programStudiGroups,
      )
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(selectedJenisTagihan) &&
      item.jenisTagihan !== selectedJenisTagihan
    ) {
      return false;
    }
    if (!isOnOrBeforeDate(item.tglTagihan, tglCutOff)) return false;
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
    if (
      !isPlaceholderValue(selectedPenerima) &&
      item.penerima !== selectedPenerima
    ) {
      return false;
    }
    return true;
  });

  return renumberRows(
    filtered.map((item) => ({
      no: item.no,
      kodeProdi: item.kodeProdi,
      prodi: item.prodi,
      jenisTagihan: item.jenisTagihan,
      nominal: item.nominal,
      potongan: item.potongan,
      denda: item.denda,
      totalTagihan: item.totalTagihan,
      bayar: item.bayar,
      sisa: item.sisa,
      jumlahTagihan: item.jumlahTagihan,
      jumlahLunas: item.jumlahLunas,
    })),
  );
}

// =========================================================================
// 3. LAPORAN PIVOT TAGIHAN
// =========================================================================

export interface LaporanPivotTagihanFilterParams {
  selectedPeriods?: string[];
  unitKerja?: string;
  selectedJenisTagihan?: string;
  tglCutOff?: string;
  selectedPenerima?: string;
  kolomPivot?: string;
}

interface MockPivotTagihanSeed extends PivotRowData {
  periode: string;
  prodi: string;
  fakultas: string;
  jenisTagihan: string;
  tglTagihan: string;
  penerima: "Mahasiswa" | "Pendaftar";
}

export const MOCK_LAPORAN_PIVOT_TAGIHAN: MockPivotTagihanSeed[] = [
  {
    no: 1,
    namaMahasiswa: "ZIYAD RAIS",
    jumlahTagihan: 2,
    nominalTagihan: 4500000,
    denda: 0,
    potongan: 0,
    totalTagihan: 4500000,
    nominalBayar: 4500000,
    sisaTagihan: 0,
    periode: "2026 Genap",
    prodi: "S1 - Teknik Informatika",
    fakultas: "Fakultas Teknik dan Sains",
    jenisTagihan: "UKT",
    tglTagihan: "2026-10-05",
    penerima: "Mahasiswa",
  },
  {
    no: 2,
    namaMahasiswa: "ANNISA AGUSTIN",
    jumlahTagihan: 1,
    nominalTagihan: 3200000,
    denda: 25000,
    potongan: 500000,
    totalTagihan: 2725000,
    nominalBayar: 2225000,
    sisaTagihan: 500000,
    periode: "2026 Genap",
    prodi: "S1 - Sistem Informasi",
    fakultas: "Fakultas Teknik dan Sains",
    jenisTagihan: "SKS",
    tglTagihan: "2026-10-08",
    penerima: "Mahasiswa",
  },
  {
    no: 3,
    namaMahasiswa: "MUHAMMAD JABAR",
    jumlahTagihan: 3,
    nominalTagihan: 2500000,
    denda: 50000,
    potongan: 0,
    totalTagihan: 2550000,
    nominalBayar: 1050000,
    sisaTagihan: 1500000,
    periode: "2026 Ganjil",
    prodi: "S1 - Manajemen",
    fakultas: "Fakultas Ekonomi dan Bisnis",
    jenisTagihan: "SPP",
    tglTagihan: "2026-09-22",
    penerima: "Mahasiswa",
  },
  {
    no: 4,
    namaMahasiswa: "AHID MUHAMMAD RIDWAN",
    jumlahTagihan: 1,
    nominalTagihan: 5000000,
    denda: 100000,
    potongan: 0,
    totalTagihan: 5100000,
    nominalBayar: 100000,
    sisaTagihan: 5000000,
    periode: "2026 Genap",
    prodi: "S1 - Ilmu Hukum",
    fakultas: "Fakultas Hukum",
    jenisTagihan: "Uang Gedung Tahap 1",
    tglTagihan: "2026-10-14",
    penerima: "Pendaftar",
  },
  {
    no: 5,
    namaMahasiswa: "FATHUR RAHMAN",
    jumlahTagihan: 1,
    nominalTagihan: 750000,
    denda: 0,
    potongan: 0,
    totalTagihan: 750000,
    nominalBayar: 0,
    sisaTagihan: 750000,
    periode: "2025 Genap",
    prodi: "S1 - Akuntansi",
    fakultas: "Fakultas Ekonomi dan Bisnis",
    jenisTagihan: "SPP Cuti Akademik",
    tglTagihan: "2025-11-20",
    penerima: "Mahasiswa",
  },
];

export function filterMockLaporanPivotTagihan(
  params: LaporanPivotTagihanFilterParams = {},
): PivotRowData[] {
  const {
    selectedPeriods = [],
    unitKerja,
    selectedJenisTagihan,
    tglCutOff,
    selectedPenerima,
  } = params;

  const filtered = MOCK_LAPORAN_PIVOT_TAGIHAN.filter((item) => {
    if (selectedPeriods.length > 0 && !selectedPeriods.includes(item.periode)) {
      return false;
    }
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
      !isPlaceholderValue(selectedJenisTagihan) &&
      item.jenisTagihan !== selectedJenisTagihan
    ) {
      return false;
    }
    if (!isOnOrBeforeDate(item.tglTagihan, tglCutOff)) return false;
    if (
      !isPlaceholderValue(selectedPenerima) &&
      item.penerima !== selectedPenerima
    ) {
      return false;
    }
    return true;
  });

  return renumberRows(
    filtered.map((item) => ({
      no: item.no,
      namaMahasiswa: item.namaMahasiswa,
      jumlahTagihan: item.jumlahTagihan,
      nominalTagihan: item.nominalTagihan,
      denda: item.denda,
      potongan: item.potongan,
      totalTagihan: item.totalTagihan,
      nominalBayar: item.nominalBayar,
      sisaTagihan: item.sisaTagihan,
    })),
  );
}

// =========================================================================
// 4. TAGIHAN PERWALIAN
// =========================================================================

export interface TagihanPerwalianFilterParams {
  mahasiswaSearch?: string;
  periodePerwalian?: string;
  selectedProdi?: string;
  angkatan?: string;
  statusSemester?: string;
  statusTagihan?: string;
  selectedJenisTagihan?: string;
  tahunAwalTagihan?: string;
  bulanAwalTagihan?: string;
  tahunAkhirTagihan?: string;
  bulanAkhirTagihan?: string;
  jumlahTagihanJatuhTempo?: string;
  tampilkanDenda?: string;
}

interface MockPerwalianSeed extends PerwalianRowData {
  periodeAkademik: string;
  angkatan: string;
  tahunTagihan: string;
  bulanTagihanNama: string;
  jumlahJatuhTempo: number;
}

export const MOCK_TAGIHAN_PERWALIAN: MockPerwalianSeed[] = [
  {
    no: 1,
    nim: "231106051399",
    nama: "ZIYAD RAIS",
    prodi: "S1 - Teknik Informatika",
    periodeSemester: "2026/2",
    statusSemester: "Aktif",
    sks: 20,
    jenisTagihan: "UKT",
    idTagihan: "INV-2026-001",
    bulanTagihan: "Oktober",
    nominalTagihan: 4500000,
    denda: 0,
    potongan: 0,
    totalTagihan: 4500000,
    totalBayar: 4500000,
    sisaTagihan: 0,
    status: "Lunas",
    periodeAkademik: "2026 Genap",
    angkatan: "2023",
    tahunTagihan: "2026",
    bulanTagihanNama: "Oktober",
    jumlahJatuhTempo: 0,
  },
  {
    no: 2,
    nim: "231105060041",
    nama: "ANNISA AGUSTIN",
    prodi: "S1 - Sistem Informasi",
    periodeSemester: "2026/2",
    statusSemester: "Aktif",
    sks: 18,
    jenisTagihan: "SKS",
    idTagihan: "INV-2026-002",
    bulanTagihan: "Oktober",
    nominalTagihan: 3200000,
    denda: 25000,
    potongan: 500000,
    totalTagihan: 2725000,
    totalBayar: 2225000,
    sisaTagihan: 500000,
    status: "Belum Lunas",
    periodeAkademik: "2026 Genap",
    angkatan: "2023",
    tahunTagihan: "2026",
    bulanTagihanNama: "Oktober",
    jumlahJatuhTempo: 1,
  },
  {
    no: 3,
    nim: "221105031312",
    nama: "MUHAMMAD JABAR",
    prodi: "S1 - Manajemen",
    periodeSemester: "2026/2",
    statusSemester: "Aktif",
    sks: 22,
    jenisTagihan: "SPP",
    idTagihan: "INV-2026-003",
    bulanTagihan: "November",
    nominalTagihan: 2500000,
    denda: 50000,
    potongan: 0,
    totalTagihan: 2550000,
    totalBayar: 1050000,
    sisaTagihan: 1500000,
    status: "Belum Lunas",
    periodeAkademik: "2026 Genap",
    angkatan: "2022",
    tahunTagihan: "2026",
    bulanTagihanNama: "November",
    jumlahJatuhTempo: 2,
  },
  {
    no: 4,
    nim: "241020510521",
    nama: "AHID MUHAMMAD RIDWAN",
    prodi: "S1 - Ilmu Hukum",
    periodeSemester: "2026/2",
    statusSemester: "Aktif",
    sks: 20,
    jenisTagihan: "Uang Gedung Tahap 1",
    idTagihan: "INV-2026-004",
    bulanTagihan: "Oktober",
    nominalTagihan: 5000000,
    denda: 100000,
    potongan: 0,
    totalTagihan: 5100000,
    totalBayar: 100000,
    sisaTagihan: 5000000,
    status: "Belum Bayar",
    periodeAkademik: "2026 Genap",
    angkatan: "2024",
    tahunTagihan: "2026",
    bulanTagihanNama: "Oktober",
    jumlahJatuhTempo: 3,
  },
  {
    no: 5,
    nim: "211010310214",
    nama: "FATHUR RAHMAN",
    prodi: "S1 - Akuntansi",
    periodeSemester: "2026/2",
    statusSemester: "Cuti",
    sks: 0,
    jenisTagihan: "SPP Cuti Akademik",
    idTagihan: "INV-2026-005",
    bulanTagihan: "Desember",
    nominalTagihan: 750000,
    denda: 0,
    potongan: 0,
    totalTagihan: 750000,
    totalBayar: 0,
    sisaTagihan: 750000,
    status: "Belum Bayar",
    periodeAkademik: "2026 Ganjil",
    angkatan: "2021",
    tahunTagihan: "2026",
    bulanTagihanNama: "Desember",
    jumlahJatuhTempo: 1,
  },
];

export function filterMockTagihanPerwalian(
  params: TagihanPerwalianFilterParams = {},
): PerwalianRowData[] {
  const {
    mahasiswaSearch,
    periodePerwalian,
    selectedProdi,
    angkatan,
    statusSemester,
    statusTagihan,
    selectedJenisTagihan,
    tahunAwalTagihan,
    bulanAwalTagihan,
    tahunAkhirTagihan,
    bulanAkhirTagihan,
    jumlahTagihanJatuhTempo,
    tampilkanDenda,
  } = params;

  const filtered = MOCK_TAGIHAN_PERWALIAN.filter((item) => {
    if (!matchesSearchQuery(mahasiswaSearch, [item.nim, item.nama])) {
      return false;
    }
    if (
      !isPlaceholderValue(periodePerwalian) &&
      item.periodeAkademik !== periodePerwalian
    ) {
      return false;
    }
    if (
      !matchesProdiOrFakultas(
        item.prodi,
        undefined,
        selectedProdi,
        programStudiGroups,
      )
    ) {
      return false;
    }
    if (!isPlaceholderValue(angkatan) && item.angkatan !== angkatan) {
      return false;
    }
    if (
      !isPlaceholderValue(statusSemester) &&
      item.statusSemester !== statusSemester
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(statusTagihan) &&
      item.status.toLowerCase() !== statusTagihan!.toLowerCase()
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(selectedJenisTagihan) &&
      item.jenisTagihan !== selectedJenisTagihan
    ) {
      return false;
    }
    if (!isPlaceholderValue(tampilkanDenda)) {
      if (tampilkanDenda === "Ya" && item.denda <= 0) return false;
      if (tampilkanDenda === "Tidak" && item.denda > 0) return false;
    }
    if (!isPlaceholderValue(jumlahTagihanJatuhTempo)) {
      if (jumlahTagihanJatuhTempo === "> 5") {
        if (item.jumlahJatuhTempo <= 5) return false;
      } else if (item.jumlahJatuhTempo !== Number(jumlahTagihanJatuhTempo)) {
        return false;
      }
    }

    const rowMonthIdx = MONTH_INDEX[item.bulanTagihanNama] ?? 1;
    const rowYm = Number(item.tahunTagihan) * 100 + rowMonthIdx;

    if (!isPlaceholderValue(tahunAwalTagihan)) {
      const startMonth = !isPlaceholderValue(bulanAwalTagihan)
        ? (MONTH_INDEX[bulanAwalTagihan!] ?? 1)
        : 1;
      const startYm = Number(tahunAwalTagihan) * 100 + startMonth;
      if (rowYm < startYm) return false;
    }
    if (!isPlaceholderValue(tahunAkhirTagihan)) {
      const endMonth = !isPlaceholderValue(bulanAkhirTagihan)
        ? (MONTH_INDEX[bulanAkhirTagihan!] ?? 12)
        : 12;
      const endYm = Number(tahunAkhirTagihan) * 100 + endMonth;
      if (rowYm > endYm) return false;
    }

    return true;
  });

  return renumberRows(
    filtered.map((item) => ({
      no: item.no,
      nim: item.nim,
      nama: item.nama,
      prodi: item.prodi,
      periodeSemester: item.periodeSemester,
      statusSemester: item.statusSemester,
      sks: item.sks,
      jenisTagihan: item.jenisTagihan,
      idTagihan: item.idTagihan,
      bulanTagihan: item.bulanTagihan,
      nominalTagihan: item.nominalTagihan,
      denda: item.denda,
      potongan: item.potongan,
      totalTagihan: item.totalTagihan,
      totalBayar: item.totalBayar,
      sisaTagihan: item.sisaTagihan,
      status: item.status,
    })),
  );
}

