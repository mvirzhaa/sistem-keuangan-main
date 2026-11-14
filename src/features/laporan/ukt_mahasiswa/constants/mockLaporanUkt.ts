import type {
  LaporanPenerimaUktRowData,
  LaporanTarifUktRowData,
  LaporanTarifTagihanRowData,
} from "../utils/generateLaporanUktHtml";
import { programStudiGroups } from "./laporanUktData";
import {
  isPlaceholderValue,
  matchesProdiOrFakultas,
  matchesSearchQuery,
  renumberRows,
} from "../../utils/laporanFilterUtils";

export interface LaporanPenerimaUktFilterParams {
  tahunAkademik?: string;
  programStudi?: string;
  kelompokUkt?: string;
  sistemKuliah?: string;
  jalurPendaftaran?: string;
  gelombang?: string;
  penerima?: string;
  mahasiswaQuery?: string;
}

interface MockPenerimaUktSeed extends LaporanPenerimaUktRowData {
  periode: string;
  gelombang: string;
  penerima: string;
}

export const MOCK_LAPORAN_PENERIMA_UKT: MockPenerimaUktSeed[] = [
  {
    no: 1,
    nim: "2311010001",
    nama: "Ahmad Fauzi",
    prodi: "S1 - Teknik Informatika",
    jalurPendaftaran: "SNMPTN / SNBP",
    sistemKuliah: "Reguler",
    kelompokUkt: "Kelompok 1",
    nominalUkt: 500000,
    tarifNominal: 500000,
    valid: "Ya",
    status: "Lunas",
    periode: "2026 Ganjil",
    gelombang: "Gelombang 1",
    penerima: "Mahasiswa",
  },
  {
    no: 2,
    nim: "2311010014",
    nama: "Siti Rahmawati",
    prodi: "S1 - Teknik Informatika",
    jalurPendaftaran: "SBMPTN / SNBT",
    sistemKuliah: "Reguler",
    kelompokUkt: "Kelompok 2",
    nominalUkt: 1000000,
    tarifNominal: 1000000,
    valid: "Ya",
    status: "Lunas",
    periode: "2026 Ganjil",
    gelombang: "Gelombang 1",
    penerima: "Mahasiswa",
  },
  {
    no: 3,
    nim: "2312020023",
    nama: "Muhammad Rizky",
    prodi: "S1 - Manajemen",
    jalurPendaftaran: "Mandiri Reguler",
    sistemKuliah: "Reguler",
    kelompokUkt: "Kelompok 3",
    nominalUkt: 2500000,
    tarifNominal: 2500000,
    valid: "Ya",
    status: "Aktif",
    periode: "2026 Ganjil",
    gelombang: "Gelombang 2",
    penerima: "Mahasiswa",
  },
  {
    no: 4,
    nim: "2312020045",
    nama: "Nurul Hidayah",
    prodi: "S1 - Manajemen",
    jalurPendaftaran: "Prestasi Tahfidz & Keagamaan",
    sistemKuliah: "Reguler",
    kelompokUkt: "Kelompok 1",
    nominalUkt: 500000,
    tarifNominal: 500000,
    valid: "Ya",
    status: "Lunas",
    periode: "2026 Ganjil",
    gelombang: "Gelombang 1",
    penerima: "Mahasiswa",
  },
  {
    no: 5,
    nim: "2313030012",
    nama: "Dimas Pratama",
    prodi: "S1 - Ilmu Hukum",
    jalurPendaftaran: "SNMPTN / SNBP",
    sistemKuliah: "Reguler",
    kelompokUkt: "Kelompok 4",
    nominalUkt: 3500000,
    tarifNominal: 3500000,
    valid: "Ya",
    status: "Aktif",
    periode: "2026 Ganjil",
    gelombang: "Gelombang 1",
    penerima: "Mahasiswa",
  },
  {
    no: 6,
    nim: "2314040008",
    nama: "Fathimah Azzahra",
    prodi: "S1 - Pendidikan Agama Islam",
    jalurPendaftaran: "SBMPTN / SNBT",
    sistemKuliah: "Reguler",
    kelompokUkt: "KIP Kuliah",
    nominalUkt: 0,
    tarifNominal: 0,
    valid: "Ya",
    status: "Disetujui",
    periode: "2026 Ganjil",
    gelombang: "Gelombang 1",
    penerima: "Mahasiswa",
  },
  {
    no: 7,
    nim: "2311050019",
    nama: "Bagas Setiawan",
    prodi: "S1 - Sistem Informasi",
    jalurPendaftaran: "Mandiri Reguler",
    sistemKuliah: "Kelas Karyawan",
    kelompokUkt: "Kelompok 5",
    nominalUkt: 4500000,
    tarifNominal: 4500000,
    valid: "Ya",
    status: "Aktif",
    periode: "2026 Ganjil",
    gelombang: "Gelombang 2",
    penerima: "Mahasiswa",
  },
  {
    no: 8,
    nim: "2312060031",
    nama: "Anisa Putri",
    prodi: "S1 - Akuntansi",
    jalurPendaftaran: "Prestasi Akademik / Olahraga",
    sistemKuliah: "Reguler",
    kelompokUkt: "Kelompok 3",
    nominalUkt: 2500000,
    tarifNominal: 2500000,
    valid: "Ya",
    status: "Lunas",
    periode: "2026 Ganjil",
    gelombang: "Gelombang 1",
    penerima: "Mahasiswa",
  },
  {
    no: 9,
    nim: "2315070005",
    nama: "Reza Firmansyah",
    prodi: "S1 - Kesehatan Masyarakat",
    jalurPendaftaran: "Kerjasama / Kemitraan",
    sistemKuliah: "Reguler",
    kelompokUkt: "Kelompok 6",
    nominalUkt: 5500000,
    tarifNominal: 5500000,
    valid: "Ya",
    status: "Aktif",
    periode: "2026 Ganjil",
    gelombang: "Gelombang 3",
    penerima: "Mahasiswa",
  },
  {
    no: 10,
    nim: "2311080027",
    nama: "Zahra Amelia",
    prodi: "S1 - Teknologi Pendidikan",
    jalurPendaftaran: "SNMPTN / SNBP",
    sistemKuliah: "Reguler",
    kelompokUkt: "Kelompok 2",
    nominalUkt: 1000000,
    tarifNominal: 1000000,
    valid: "Ya",
    status: "Lunas",
    periode: "2026 Genap",
    gelombang: "Gelombang 1",
    penerima: "Calon Mahasiswa",
  },
  {
    no: 11,
    nim: "2312090011",
    nama: "Ilham Ramadhan",
    prodi: "S1 - Bisnis Digital",
    jalurPendaftaran: "Mandiri Reguler",
    sistemKuliah: "Reguler",
    kelompokUkt: "Kelompok 4",
    nominalUkt: 3500000,
    tarifNominal: 3500000,
    valid: "Ya",
    status: "Aktif",
    periode: "2026 Ganjil",
    gelombang: "Gelombang 2",
    penerima: "Mahasiswa",
  },
  {
    no: 12,
    nim: "2314100034",
    nama: "Aisyah Nuraini",
    prodi: "S1 - Ekonomi Syariah",
    jalurPendaftaran: "Prestasi Tahfidz & Keagamaan",
    sistemKuliah: "Reguler",
    kelompokUkt: "KIP Kuliah",
    nominalUkt: 0,
    tarifNominal: 0,
    valid: "Ya",
    status: "Disetujui",
    periode: "2026 Ganjil",
    gelombang: "Gelombang 1",
    penerima: "Mahasiswa",
  },
];

export function filterMockLaporanPenerimaUkt(
  params: LaporanPenerimaUktFilterParams = {},
): LaporanPenerimaUktRowData[] {
  const {
    tahunAkademik,
    programStudi,
    kelompokUkt,
    sistemKuliah,
    jalurPendaftaran,
    gelombang,
    penerima,
    mahasiswaQuery,
  } = params;

  const filtered = MOCK_LAPORAN_PENERIMA_UKT.filter((item) => {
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
    if (!isPlaceholderValue(kelompokUkt) && item.kelompokUkt !== kelompokUkt) {
      return false;
    }
    if (
      !isPlaceholderValue(sistemKuliah) &&
      item.sistemKuliah !== sistemKuliah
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
    if (!isPlaceholderValue(penerima) && item.penerima !== penerima) {
      return false;
    }
    if (!matchesSearchQuery(mahasiswaQuery, [item.nama, item.nim])) {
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
      jalurPendaftaran: item.jalurPendaftaran,
      sistemKuliah: item.sistemKuliah,
      kelompokUkt: item.kelompokUkt,
      nominalUkt: item.nominalUkt,
      tarifNominal: item.tarifNominal,
      valid: item.valid,
      status: item.status,
    })),
  );
}

export interface LaporanTarifTagihanFilterParams {
  tahunAkademik?: string;
  programStudi?: string;
  sistemKuliah?: string;
  jalurPendaftaran?: string;
  gelombang?: string;
  jenisTagihan?: string;
}

export const MOCK_LAPORAN_TARIF_TAGIHAN: LaporanTarifTagihanRowData[] = [
  {
    no: 1,
    prodi: "S1 - Teknik Informatika",
    jenisAkun: "BPP Pokok",
    jenisTagihan: "BPP Pokok",
    jalurPendaftaran: "SNMPTN / SNBP",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    frekuensi: "Per Semester",
    nominalTarif: 3200000,
    besaranTarif: 3200000,
    jmlCicilan: 1,
    semester: "1",
  },
  {
    no: 2,
    prodi: "S1 - Teknik Informatika",
    jenisAkun: "Biaya SKS",
    jenisTagihan: "Biaya SKS",
    jalurPendaftaran: "SNMPTN / SNBP",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    frekuensi: "Per SKS",
    nominalTarif: 125000,
    besaranTarif: 125000,
    jmlCicilan: 1,
    semester: "1",
  },
  {
    no: 3,
    prodi: "S1 - Teknik Informatika",
    jenisAkun: "DPP / Uang Gedung",
    jenisTagihan: "DPP / Uang Gedung",
    jalurPendaftaran: "Mandiri Reguler",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    frekuensi: "Satu Kali",
    nominalTarif: 6500000,
    besaranTarif: 6500000,
    jmlCicilan: 3,
    semester: "1",
  },
  {
    no: 4,
    prodi: "S1 - Teknik Informatika",
    jenisAkun: "Biaya Praktikum Laboratorium",
    jenisTagihan: "Biaya Praktikum Laboratorium",
    jalurPendaftaran: "Semua Jalur",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    frekuensi: "Per Semester",
    nominalTarif: 750000,
    besaranTarif: 750000,
    jmlCicilan: 1,
    semester: "1",
  },
  {
    no: 5,
    prodi: "S1 - Manajemen",
    jenisAkun: "BPP Pokok",
    jenisTagihan: "BPP Pokok",
    jalurPendaftaran: "SNMPTN / SNBP",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    frekuensi: "Per Semester",
    nominalTarif: 2800000,
    besaranTarif: 2800000,
    jmlCicilan: 1,
    semester: "1",
  },
  {
    no: 6,
    prodi: "S1 - Manajemen",
    jenisAkun: "Biaya SKS",
    jenisTagihan: "Biaya SKS",
    jalurPendaftaran: "SBMPTN / SNBT",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    frekuensi: "Per SKS",
    nominalTarif: 110000,
    besaranTarif: 110000,
    jmlCicilan: 1,
    semester: "1",
  },
  {
    no: 7,
    prodi: "S1 - Manajemen",
    jenisAkun: "DPP / Uang Gedung",
    jenisTagihan: "DPP / Uang Gedung",
    jalurPendaftaran: "Mandiri Reguler",
    sistemKuliah: "Kelas Karyawan",
    gelombang: "Gelombang 2",
    frekuensi: "Satu Kali",
    nominalTarif: 5500000,
    besaranTarif: 5500000,
    jmlCicilan: 3,
    semester: "1",
  },
  {
    no: 8,
    prodi: "S1 - Ilmu Hukum",
    jenisAkun: "BPP Pokok",
    jenisTagihan: "BPP Pokok",
    jalurPendaftaran: "SNMPTN / SNBP",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    frekuensi: "Per Semester",
    nominalTarif: 2900000,
    besaranTarif: 2900000,
    jmlCicilan: 1,
    semester: "1",
  },
  {
    no: 9,
    prodi: "S1 - Ilmu Hukum",
    jenisAkun: "Biaya Ujian Skripsi / Tesis",
    jenisTagihan: "Biaya Ujian Skripsi / Tesis",
    jalurPendaftaran: "Semua Jalur",
    sistemKuliah: "Reguler",
    gelombang: "Semua Gelombang",
    frekuensi: "Satu Kali",
    nominalTarif: 1500000,
    besaranTarif: 1500000,
    jmlCicilan: 1,
    semester: "7",
  },
  {
    no: 10,
    prodi: "S1 - Pendidikan Agama Islam",
    jenisAkun: "SPP / UKT",
    jenisTagihan: "SPP / UKT",
    jalurPendaftaran: "Prestasi Tahfidz & Keagamaan",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    frekuensi: "Per Semester",
    nominalTarif: 2100000,
    besaranTarif: 2100000,
    jmlCicilan: 1,
    semester: "1",
  },
  {
    no: 11,
    prodi: "S1 - Kesehatan Masyarakat",
    jenisAkun: "BPP Pokok",
    jenisTagihan: "BPP Pokok",
    jalurPendaftaran: "Mandiri Reguler",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 2",
    frekuensi: "Per Semester",
    nominalTarif: 3400000,
    besaranTarif: 3400000,
    jmlCicilan: 1,
    semester: "1",
  },
  {
    no: 12,
    prodi: "Universitas Ibn Khaldun",
    jenisAkun: "Biaya Wisuda",
    jenisTagihan: "Biaya Wisuda",
    jalurPendaftaran: "Semua Jalur",
    sistemKuliah: "Semua Sistem",
    gelombang: "Semua Gelombang",
    frekuensi: "Satu Kali",
    nominalTarif: 2250000,
    besaranTarif: 2250000,
    jmlCicilan: 1,
    semester: "8",
  },
  {
    no: 13,
    prodi: "Universitas Ibn Khaldun",
    jenisAkun: "Dana Kemahasiswaan & Jas Almamater",
    jenisTagihan: "Dana Kemahasiswaan & Jas Almamater",
    jalurPendaftaran: "Semua Jalur",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    frekuensi: "Satu Kali",
    nominalTarif: 850000,
    besaranTarif: 850000,
    jmlCicilan: 1,
    semester: "1",
  },
];

export function filterMockLaporanTarifTagihan(
  params: LaporanTarifTagihanFilterParams = {},
): LaporanTarifTagihanRowData[] {
  const {
    programStudi,
    sistemKuliah,
    jalurPendaftaran,
    gelombang,
    jenisTagihan,
  } = params;

  const filtered = MOCK_LAPORAN_TARIF_TAGIHAN.filter((item) => {
    if (
      !isPlaceholderValue(programStudi) &&
      item.prodi !== "Universitas Ibn Khaldun" &&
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
      !isPlaceholderValue(jenisTagihan) &&
      item.jenisTagihan !== jenisTagihan
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(sistemKuliah) &&
      item.sistemKuliah !== "Semua Sistem" &&
      item.sistemKuliah !== sistemKuliah
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(jalurPendaftaran) &&
      item.jalurPendaftaran !== "Semua Jalur" &&
      item.jalurPendaftaran !== jalurPendaftaran
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(gelombang) &&
      item.gelombang !== "Semua Gelombang" &&
      item.gelombang !== gelombang
    ) {
      return false;
    }
    return true;
  });

  return renumberRows(filtered);
}

export interface LaporanTarifUktFilterParams {
  tahunAkademik?: string;
  programStudi?: string;
  kelompokUkt?: string;
  sistemKuliah?: string;
  jalurPendaftaran?: string;
  gelombang?: string;
}

export const MOCK_LAPORAN_TARIF_UKT: LaporanTarifUktRowData[] = [
  {
    no: 1,
    prodi: "S1 - Teknik Informatika",
    jalurPendaftaran: "SNMPTN / SNBP",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    kelompokUkt: "Kelompok 1",
    nominalTarif: 500000,
    besaranTarif: 500000,
    kuota: 30,
  },
  {
    no: 2,
    prodi: "S1 - Teknik Informatika",
    jalurPendaftaran: "SNMPTN / SNBP",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    kelompokUkt: "Kelompok 2",
    nominalTarif: 1000000,
    besaranTarif: 1000000,
    kuota: 45,
  },
  {
    no: 3,
    prodi: "S1 - Teknik Informatika",
    jalurPendaftaran: "SBMPTN / SNBT",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    kelompokUkt: "Kelompok 3",
    nominalTarif: 2500000,
    besaranTarif: 2500000,
    kuota: 50,
  },
  {
    no: 4,
    prodi: "S1 - Teknik Informatika",
    jalurPendaftaran: "Mandiri Reguler",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 2",
    kelompokUkt: "Kelompok 4",
    nominalTarif: 3800000,
    besaranTarif: 3800000,
    kuota: 40,
  },
  {
    no: 5,
    prodi: "S1 - Teknik Informatika",
    jalurPendaftaran: "Mandiri Reguler",
    sistemKuliah: "Kelas Karyawan",
    gelombang: "Gelombang 2",
    kelompokUkt: "Kelompok 5",
    nominalTarif: 4500000,
    besaranTarif: 4500000,
    kuota: 25,
  },
  {
    no: 6,
    prodi: "S1 - Manajemen",
    jalurPendaftaran: "SNMPTN / SNBP",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    kelompokUkt: "Kelompok 1",
    nominalTarif: 500000,
    besaranTarif: 500000,
    kuota: 35,
  },
  {
    no: 7,
    prodi: "S1 - Manajemen",
    jalurPendaftaran: "SBMPTN / SNBT",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    kelompokUkt: "Kelompok 2",
    nominalTarif: 1000000,
    besaranTarif: 1000000,
    kuota: 40,
  },
  {
    no: 8,
    prodi: "S1 - Manajemen",
    jalurPendaftaran: "Mandiri Reguler",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 2",
    kelompokUkt: "Kelompok 3",
    nominalTarif: 2200000,
    besaranTarif: 2200000,
    kuota: 30,
  },
  {
    no: 9,
    prodi: "S1 - Ilmu Hukum",
    jalurPendaftaran: "SNMPTN / SNBP",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    kelompokUkt: "Kelompok 1",
    nominalTarif: 500000,
    besaranTarif: 500000,
    kuota: 20,
  },
  {
    no: 10,
    prodi: "S1 - Ilmu Hukum",
    jalurPendaftaran: "Mandiri Reguler",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 2",
    kelompokUkt: "Kelompok 4",
    nominalTarif: 3500000,
    besaranTarif: 3500000,
    kuota: 25,
  },
  {
    no: 11,
    prodi: "S1 - Pendidikan Agama Islam",
    jalurPendaftaran: "Prestasi Tahfidz & Keagamaan",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 1",
    kelompokUkt: "KIP Kuliah",
    nominalTarif: 0,
    besaranTarif: 0,
    kuota: 15,
  },
  {
    no: 12,
    prodi: "S1 - Kesehatan Masyarakat",
    jalurPendaftaran: "Mandiri Reguler",
    sistemKuliah: "Reguler",
    gelombang: "Gelombang 2",
    kelompokUkt: "Kelompok 6",
    nominalTarif: 5200000,
    besaranTarif: 5200000,
    kuota: 20,
  },
];

export function filterMockLaporanTarifUkt(
  params: LaporanTarifUktFilterParams = {},
): LaporanTarifUktRowData[] {
  const {
    programStudi,
    kelompokUkt,
    sistemKuliah,
    jalurPendaftaran,
    gelombang,
  } = params;

  const filtered = MOCK_LAPORAN_TARIF_UKT.filter((item) => {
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
    if (!isPlaceholderValue(kelompokUkt) && item.kelompokUkt !== kelompokUkt) {
      return false;
    }
    if (
      !isPlaceholderValue(sistemKuliah) &&
      item.sistemKuliah !== sistemKuliah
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
    return true;
  });

  return renumberRows(filtered);
}

