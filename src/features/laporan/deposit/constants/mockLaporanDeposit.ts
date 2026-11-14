import type {
  LaporanDepositRowData,
  LaporanRekapDepositRowData,
} from "../utils/generateLaporanDepositHtml";
import { programStudiGroups } from "./laporanDepositData";
import {
  isDateInRange,
  isPlaceholderValue,
  matchesProdiOrFakultas,
  matchesSearchQuery,
  renumberRows,
} from "../../utils/laporanFilterUtils";

export interface LaporanDepositFilterParams {
  tahunAkademik?: string;
  programStudi?: string;
  metodePembayaran?: string;
  channel?: string;
  tglAwal?: string;
  tglAkhir?: string;
  mahasiswaQuery?: string;
}

export const MOCK_LAPORAN_DEPOSIT: LaporanDepositRowData[] = [
  {
    no: 1,
    kodeDeposit: "DEP-2026-001",
    nim: "2311010001",
    nama: "Ahmad Fauzi",
    prodi: "S1 - Teknik Informatika",
    periode: "2026 Ganjil",
    metodePembayaran: "Virtual Account",
    channel: "Bank BSI",
    keterangan: "Deposit Awal Mahasiswa Baru",
    tanggal: "14-10-2026",
    tanggalDeposit: "14-10-2026",
    masuk: 1500000,
    keluar: 0,
    nominalDeposit: 1500000,
    status: "Tersedia",
  },
  {
    no: 2,
    kodeDeposit: "DEP-2026-002",
    nim: "2311010014",
    nama: "Siti Rahmawati",
    prodi: "S1 - Teknik Informatika",
    periode: "2026 Ganjil",
    metodePembayaran: "Transfer Bank",
    channel: "Bank BNI",
    keterangan: "Kelebihan Pembayaran SPP",
    tanggal: "12-10-2026",
    tanggalDeposit: "12-10-2026",
    masuk: 750000,
    keluar: 250000,
    nominalDeposit: 750000,
    status: "Terpakai Sebagian",
  },
  {
    no: 3,
    kodeDeposit: "DEP-2026-003",
    nim: "2312020023",
    nama: "Muhammad Rizky",
    prodi: "S1 - Manajemen",
    periode: "2026 Ganjil",
    metodePembayaran: "SevimaPay",
    channel: "Bank Mandiri",
    keterangan: "Deposit Biaya Praktikum",
    tanggal: "10-10-2026",
    tanggalDeposit: "10-10-2026",
    masuk: 2000000,
    keluar: 0,
    nominalDeposit: 2000000,
    status: "Tersedia",
  },
  {
    no: 4,
    kodeDeposit: "DEP-2026-004",
    nim: "2312020045",
    nama: "Nurul Hidayah",
    prodi: "S1 - Manajemen",
    periode: "2026 Ganjil",
    metodePembayaran: "Cash / Teller",
    channel: "Teller Kampus",
    keterangan: "Deposit Pembayaran Tagihan",
    tanggal: "08-10-2026",
    tanggalDeposit: "08-10-2026",
    masuk: 500000,
    keluar: 500000,
    nominalDeposit: 500000,
    status: "Habis",
  },
  {
    no: 5,
    kodeDeposit: "DEP-2026-005",
    nim: "2313030012",
    nama: "Dimas Pratama",
    prodi: "S1 - Ilmu Hukum",
    periode: "2026 Genap",
    metodePembayaran: "Virtual Account",
    channel: "Bank Muamalat",
    keterangan: "Topup Saldo Deposit",
    tanggal: "05-10-2026",
    tanggalDeposit: "05-10-2026",
    masuk: 3000000,
    keluar: 0,
    nominalDeposit: 3000000,
    status: "Tersedia",
  },
  {
    no: 6,
    kodeDeposit: "DEP-2026-006",
    nim: "2314040008",
    nama: "Fathimah Azzahra",
    prodi: "S1 - Pendidikan Agama Islam",
    periode: "2026 Genap",
    metodePembayaran: "QRIS",
    channel: "Bank BSI",
    keterangan: "Deposit Dana Kegiatan",
    tanggal: "04-10-2026",
    tanggalDeposit: "04-10-2026",
    masuk: 1200000,
    keluar: 400000,
    nominalDeposit: 1200000,
    status: "Terpakai Sebagian",
  },
  {
    no: 7,
    kodeDeposit: "DEP-2026-007",
    nim: "2311050019",
    nama: "Bagas Setiawan",
    prodi: "S1 - Sistem Informasi",
    periode: "2026 Ganjil",
    metodePembayaran: "Virtual Account",
    channel: "Bank Mandiri",
    keterangan: "Deposit Awal Mahasiswa Baru",
    tanggal: "03-10-2026",
    tanggalDeposit: "03-10-2026",
    masuk: 2500000,
    keluar: 0,
    nominalDeposit: 2500000,
    status: "Tersedia",
  },
  {
    no: 8,
    kodeDeposit: "DEP-2026-008",
    nim: "2312060031",
    nama: "Anisa Putri",
    prodi: "S1 - Akuntansi",
    periode: "2026 Ganjil",
    metodePembayaran: "SevimaPay",
    channel: "Bank BNI",
    keterangan: "Kelebihan Uang Kuliah",
    tanggal: "02-10-2026",
    tanggalDeposit: "02-10-2026",
    masuk: 1800000,
    keluar: 0,
    nominalDeposit: 1800000,
    status: "Tersedia",
  },
  {
    no: 9,
    kodeDeposit: "DEP-2026-009",
    nim: "2315070005",
    nama: "Reza Firmansyah",
    prodi: "S1 - Kesehatan Masyarakat",
    periode: "2026 Ganjil",
    metodePembayaran: "Transfer Bank",
    channel: "Bank Muamalat",
    keterangan: "Deposit Pembayaran Tagihan",
    tanggal: "01-10-2026",
    tanggalDeposit: "01-10-2026",
    masuk: 900000,
    keluar: 300000,
    nominalDeposit: 900000,
    status: "Terpakai Sebagian",
  },
];

export function filterMockLaporanDeposit(
  params: LaporanDepositFilterParams = {},
): LaporanDepositRowData[] {
  const {
    tahunAkademik,
    programStudi,
    metodePembayaran,
    channel,
    tglAwal,
    tglAkhir,
    mahasiswaQuery,
  } = params;

  const filtered = MOCK_LAPORAN_DEPOSIT.filter((item) => {
    if (!isPlaceholderValue(tahunAkademik) && item.periode !== tahunAkademik) {
      return false;
    }
    if (
      !matchesProdiOrFakultas(
        item.prodi,
        undefined,
        programStudi,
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
    if (!isPlaceholderValue(channel) && item.channel !== channel) {
      return false;
    }
    if (
      !isDateInRange(
        item.tanggalDeposit || item.tanggal,
        tglAwal,
        tglAkhir,
      )
    ) {
      return false;
    }
    if (!matchesSearchQuery(mahasiswaQuery, [item.nama, item.nim, item.kodeDeposit])) {
      return false;
    }
    return true;
  });

  return renumberRows(filtered);
}

export interface LaporanRekapDepositFilterParams {
  tahunAkademik?: string;
  programStudi?: string;
  metodePembayaran?: string;
  channel?: string;
  tglAwal?: string;
  tglAkhir?: string;
}

interface MockRekapDepositSeed extends LaporanRekapDepositRowData {
  periode: string;
  tanggal: string;
}

export const MOCK_LAPORAN_REKAP_DEPOSIT: MockRekapDepositSeed[] = [
  {
    no: 1,
    prodi: "S1 - Teknik Informatika",
    metodePembayaran: "Virtual Account",
    channel: "Bank BSI",
    jumlahTransaksi: 45,
    masuk: 95000000,
    keluar: 72000000,
    totalDepositMasuk: 95000000,
    totalTerpakai: 72000000,
    sisaSaldo: 23000000,
    periode: "2026 Ganjil",
    tanggal: "14-10-2026",
  },
  {
    no: 2,
    prodi: "S1 - Manajemen",
    metodePembayaran: "SevimaPay",
    channel: "Bank Mandiri",
    jumlahTransaksi: 62,
    masuk: 124000000,
    keluar: 88500000,
    totalDepositMasuk: 124000000,
    totalTerpakai: 88500000,
    sisaSaldo: 35500000,
    periode: "2026 Ganjil",
    tanggal: "10-10-2026",
  },
  {
    no: 3,
    prodi: "S1 - Ilmu Hukum",
    metodePembayaran: "Virtual Account",
    channel: "Bank Muamalat",
    jumlahTransaksi: 38,
    masuk: 82500000,
    keluar: 61000000,
    totalDepositMasuk: 82500000,
    totalTerpakai: 61000000,
    sisaSaldo: 21500000,
    periode: "2026 Genap",
    tanggal: "05-10-2026",
  },
  {
    no: 4,
    prodi: "S1 - Pendidikan Agama Islam",
    metodePembayaran: "Transfer Bank",
    channel: "Bank BNI",
    jumlahTransaksi: 50,
    masuk: 75000000,
    keluar: 56000000,
    totalDepositMasuk: 75000000,
    totalTerpakai: 56000000,
    sisaSaldo: 19000000,
    periode: "2026 Genap",
    tanggal: "04-10-2026",
  },
  {
    no: 5,
    prodi: "S1 - Sistem Informasi",
    metodePembayaran: "Virtual Account",
    channel: "Bank Mandiri",
    jumlahTransaksi: 28,
    masuk: 62000000,
    keluar: 44500000,
    totalDepositMasuk: 62000000,
    totalTerpakai: 44500000,
    sisaSaldo: 17500000,
    periode: "2026 Ganjil",
    tanggal: "03-10-2026",
  },
  {
    no: 6,
    prodi: "S1 - Akuntansi",
    metodePembayaran: "Cash / Teller",
    channel: "Teller Kampus",
    jumlahTransaksi: 22,
    masuk: 48000000,
    keluar: 39000000,
    totalDepositMasuk: 48000000,
    totalTerpakai: 39000000,
    sisaSaldo: 9000000,
    periode: "2026 Ganjil",
    tanggal: "02-10-2026",
  },
  {
    no: 7,
    prodi: "S1 - Kesehatan Masyarakat",
    metodePembayaran: "QRIS",
    channel: "Bank BSI",
    jumlahTransaksi: 19,
    masuk: 41500000,
    keluar: 29500000,
    totalDepositMasuk: 41500000,
    totalTerpakai: 29500000,
    sisaSaldo: 12000000,
    periode: "2026 Ganjil",
    tanggal: "01-10-2026",
  },
  {
    no: 8,
    prodi: "S1 - Bisnis Digital",
    metodePembayaran: "SevimaPay",
    channel: "Bank BNI",
    jumlahTransaksi: 26,
    masuk: 57000000,
    keluar: 42000000,
    totalDepositMasuk: 57000000,
    totalTerpakai: 42000000,
    sisaSaldo: 15000000,
    periode: "2026 Ganjil",
    tanggal: "15-10-2026",
  },
];

export function filterMockLaporanRekapDeposit(
  params: LaporanRekapDepositFilterParams = {},
): LaporanRekapDepositRowData[] {
  const {
    tahunAkademik,
    programStudi,
    metodePembayaran,
    channel,
    tglAwal,
    tglAkhir,
  } = params;

  const filtered = MOCK_LAPORAN_REKAP_DEPOSIT.filter((item) => {
    if (!isPlaceholderValue(tahunAkademik) && item.periode !== tahunAkademik) {
      return false;
    }
    if (
      !matchesProdiOrFakultas(
        item.prodi,
        undefined,
        programStudi,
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
    if (!isPlaceholderValue(channel) && item.channel !== channel) {
      return false;
    }
    if (!isDateInRange(item.tanggal, tglAwal, tglAkhir)) return false;
    return true;
  });

  return renumberRows(
    filtered.map((item) => ({
      no: item.no,
      prodi: item.prodi,
      metodePembayaran: item.metodePembayaran,
      channel: item.channel,
      jumlahTransaksi: item.jumlahTransaksi,
      masuk: item.masuk,
      keluar: item.keluar,
      totalDepositMasuk: item.totalDepositMasuk,
      totalTerpakai: item.totalTerpakai,
      sisaSaldo: item.sisaSaldo,
    })),
  );
}

