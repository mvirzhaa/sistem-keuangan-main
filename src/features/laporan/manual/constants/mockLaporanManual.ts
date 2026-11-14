import type { LaporanManualRowData } from "../utils/generateLaporanManualHtml";
import { programStudiGroups } from "./laporanManualData";
import {
  isPlaceholderValue,
  matchesProdiOrFakultas,
  renumberRows,
} from "../../utils/laporanFilterUtils";

export interface CetakLaporanManualFilterParams {
  namaLaporan?: string;
  periodeMasuk?: string;
  programStudi?: string;
  gelombang?: string;
  jalur?: string;
  sistemKuliah?: string;
}

export const MOCK_LAPORAN_MANUAL: LaporanManualRowData[] = [
  {
    no: 1,
    nim: "2311010001",
    nama: "Ahmad Fauzi",
    prodi: "S1 - Teknik Informatika",
    periodeMasuk: "2023 Ganjil",
    jalur: "SNMPTN / SNBP",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler",
    status: "Aktif",
  },
  {
    no: 2,
    nim: "2311010014",
    nama: "Siti Rahmawati",
    prodi: "S1 - Teknik Informatika",
    periodeMasuk: "2023 Ganjil",
    jalur: "SBMPTN / SNBT",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler",
    status: "Aktif",
  },
  {
    no: 3,
    nim: "2312020023",
    nama: "Muhammad Rizky",
    prodi: "S1 - Manajemen",
    periodeMasuk: "2023 Ganjil",
    jalur: "Mandiri Reguler",
    gelombang: "Gelombang 2",
    sistemKuliah: "Reguler",
    status: "Aktif",
  },
  {
    no: 4,
    nim: "2312020045",
    nama: "Nurul Hidayah",
    prodi: "S1 - Manajemen",
    periodeMasuk: "2023 Ganjil",
    jalur: "Prestasi Tahfidz & Keagamaan",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler",
    status: "Aktif",
  },
  {
    no: 5,
    nim: "2313030012",
    nama: "Dimas Pratama",
    prodi: "S1 - Ilmu Hukum",
    periodeMasuk: "2023 Ganjil",
    jalur: "SNMPTN / SNBP",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler",
    status: "Aktif",
  },
  {
    no: 6,
    nim: "2314040008",
    nama: "Fathimah Azzahra",
    prodi: "S1 - Pendidikan Agama Islam",
    periodeMasuk: "2023 Ganjil",
    jalur: "SBMPTN / SNBT",
    gelombang: "Gelombang 1",
    sistemKuliah: "Reguler",
    status: "Aktif",
  },
  {
    no: 7,
    nim: "2311050019",
    nama: "Bagas Setiawan",
    prodi: "S1 - Sistem Informasi",
    periodeMasuk: "2023 Ganjil",
    jalur: "Mandiri Reguler",
    gelombang: "Gelombang 2",
    sistemKuliah: "Kelas Karyawan",
    status: "Aktif",
  },
];

export function filterMockLaporanManual(
  params: CetakLaporanManualFilterParams = {},
): LaporanManualRowData[] {
  const { periodeMasuk, programStudi, gelombang, jalur, sistemKuliah } = params;

  const filtered = MOCK_LAPORAN_MANUAL.filter((item) => {
    if (
      !isPlaceholderValue(periodeMasuk, ["-- Semua Pilihan --"]) &&
      item.periodeMasuk !== periodeMasuk
    ) {
      return false;
    }
    if (
      !matchesProdiOrFakultas(
        item.prodi,
        undefined,
        isPlaceholderValue(programStudi, ["-- Semua Pilihan --"])
          ? undefined
          : programStudi,
        programStudiGroups,
      )
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(gelombang, ["-- Semua Pilihan --"]) &&
      item.gelombang !== gelombang
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(jalur, ["-- Semua Pilihan --"]) &&
      item.jalur !== jalur
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(sistemKuliah, ["-- Semua Pilihan --"]) &&
      item.sistemKuliah !== sistemKuliah
    ) {
      return false;
    }
    return true;
  });

  return renumberRows(filtered);
}

