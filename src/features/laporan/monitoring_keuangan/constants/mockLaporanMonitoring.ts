import type { LaporanMahasiswaTercekalRowData } from "../utils/generateLaporanMahasiswaTercekalHtml";
import { programStudiGroups } from "./laporanMahasiswaTercekalData";
import {
  isPlaceholderValue,
  matchesProdiOrFakultas,
  renumberRows,
} from "../../utils/laporanFilterUtils";

export interface LaporanMahasiswaTercekalFilterParams {
  unitKerja?: string;
  periodeAkademik?: string;
  aturanAkademik?: string;
  periodeMasuk?: string;
  statusSemester?: string;
}

interface MockMahasiswaTercekalSeed extends LaporanMahasiswaTercekalRowData {
  periodeMasuk: string;
  statusSemester: string;
}

export const MOCK_LAPORAN_MAHASISWA_TERCEKAL: MockMahasiswaTercekalSeed[] = [
  {
    no: 1,
    nim: "2211010045",
    nama: "Budi Santoso",
    prodi: "S1 - Teknik Informatika",
    aturanAkademik: "KHS - Melihat KHS",
    alasanTercekal: "Belum lunas tagihan BPP Semester Ganjil",
    tunggakan: 3200000,
    status: "Tercekal",
    periodeMasuk: "2022 Ganjil",
    statusSemester: "Aktif",
  },
  {
    no: 2,
    nim: "2211010088",
    nama: "Dian Wahyuni",
    prodi: "S1 - Teknik Informatika",
    aturanAkademik: "KHS - Melihat KHS",
    alasanTercekal: "Tunggakan biaya praktikum laboratorium",
    tunggakan: 750000,
    status: "Tercekal",
    periodeMasuk: "2022 Ganjil",
    statusSemester: "Aktif",
  },
  {
    no: 3,
    nim: "2112020019",
    nama: "Rizki Maulana",
    prodi: "S1 - Manajemen",
    aturanAkademik: "KRS - Pengisian KRS",
    alasanTercekal: "Tunggakan cicilan DPP / Uang Gedung tahap 2",
    tunggakan: 2500000,
    status: "Tercekal",
    periodeMasuk: "2021 Ganjil",
    statusSemester: "Aktif",
  },
  {
    no: 4,
    nim: "2112020054",
    nama: "Fitri Handayani",
    prodi: "S1 - Manajemen",
    aturanAkademik: "KHS - Melihat KHS",
    alasanTercekal: "Belum lunas SPP Semester Ganjil",
    tunggakan: 2800000,
    status: "Tercekal",
    periodeMasuk: "2021 Ganjil",
    statusSemester: "Non-Aktif",
  },
  {
    no: 5,
    nim: "2013030021",
    nama: "Bayu Segara",
    prodi: "S1 - Ilmu Hukum",
    aturanAkademik: "UAS - Mengikuti Ujian Akhir Semester",
    alasanTercekal: "Belum menyelesaikan tagihan SKS berjalan",
    tunggakan: 1500000,
    status: "Tercekal",
    periodeMasuk: "2020 Ganjil",
    statusSemester: "Aktif",
  },
  {
    no: 6,
    nim: "2014040032",
    nama: "Hasan Basri",
    prodi: "S1 - Pendidikan Agama Islam",
    aturanAkademik: "KHS - Melihat KHS",
    alasanTercekal: "Belum lunas BPP Pokok",
    tunggakan: 2100000,
    status: "Tercekal",
    periodeMasuk: "2020 Ganjil",
    statusSemester: "Cuti",
  },
  {
    no: 7,
    nim: "1911050014",
    nama: "Rio Saputra",
    prodi: "S1 - Sistem Informasi",
    aturanAkademik: "Wisuda - Pendaftaran Wisuda",
    alasanTercekal: "Tunggakan administrasi dan biaya ujian skripsi",
    tunggakan: 1850000,
    status: "Tercekal",
    periodeMasuk: "2020 Ganjil",
    statusSemester: "Aktif",
  },
];

export function filterMockLaporanMahasiswaTercekal(
  params: LaporanMahasiswaTercekalFilterParams = {},
): LaporanMahasiswaTercekalRowData[] {
  const { unitKerja, aturanAkademik, periodeMasuk, statusSemester } = params;

  const filtered = MOCK_LAPORAN_MAHASISWA_TERCEKAL.filter((item) => {
    if (
      !matchesProdiOrFakultas(
        item.prodi,
        undefined,
        unitKerja,
        programStudiGroups,
      )
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(aturanAkademik) &&
      item.aturanAkademik !== aturanAkademik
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
      !isPlaceholderValue(statusSemester) &&
      item.statusSemester !== statusSemester
    ) {
      return false;
    }
    return true;
  });

  return renumberRows(
    filtered.map((item) => ({
      no: item.no,
      nim: item.nim,
      nama: item.nama,
      prodi: item.prodi,
      aturanAkademik: item.aturanAkademik,
      alasanTercekal: item.alasanTercekal,
      tunggakan: item.tunggakan,
      status: item.status,
    })),
  );
}

