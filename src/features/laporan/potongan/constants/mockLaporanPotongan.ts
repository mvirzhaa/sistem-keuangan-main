import type {
  LaporanPenerimaPotonganRowData,
  RekapPotonganBeasiswaRowData,
} from "../utils/generateLaporanPotonganHtml";
import { programStudiGroups } from "./laporanPotonganData";
import {
  isPlaceholderValue,
  matchesProdiOrFakultas,
  matchesSearchQuery,
  renumberRows,
} from "../../utils/laporanFilterUtils";

export interface LaporanPenerimaPotonganFilterParams {
  periodeAkademik?: string;
  programStudi?: string;
  jenisPotongan?: string;
  namaPotongan?: string;
  penerima?: string;
  mahasiswaQuery?: string;
}

interface MockPenerimaPotonganSeed extends LaporanPenerimaPotonganRowData {
  periode: string;
  penerima: string;
}

export const MOCK_LAPORAN_PENERIMA_POTONGAN: MockPenerimaPotonganSeed[] = [
  {
    no: 1,
    nim: "2311010005",
    nama: "Muhammad Ilham",
    prodi: "S1 - Teknik Informatika",
    sumber: "Internal UIKA",
    potongan: "Potongan Hafidz Al-Qur'an",
    nominal: 2500000,
    persentase: 50,
    digunakan: "Ya",
    jenisPotongan: "Potongan",
    namaPotongan: "Potongan Hafidz Al-Qur'an",
    nominalPotongan: 2500000,
    status: "Aktif",
    periode: "2024 Genap",
    penerima: "Mahasiswa",
  },
  {
    no: 2,
    nim: "2311010022",
    nama: "Dewi Lestari",
    prodi: "S1 - Teknik Informatika",
    sumber: "Internal UIKA",
    potongan: "Potongan Alumni UIKA",
    nominal: 1000000,
    persentase: 20,
    digunakan: "Ya",
    jenisPotongan: "Potongan",
    namaPotongan: "Potongan Alumni UIKA",
    nominalPotongan: 1000000,
    status: "Aktif",
    periode: "2024 Genap",
    penerima: "Mahasiswa",
  },
  {
    no: 3,
    nim: "2312020015",
    nama: "Fajar Nugraha",
    prodi: "S1 - Manajemen",
    sumber: "Pemerintah (Kemenag/Kemdikbud)",
    potongan: "Beasiswa KIP Kuliah",
    nominal: 4500000,
    persentase: 100,
    digunakan: "Ya",
    jenisPotongan: "Beasiswa",
    namaPotongan: "Beasiswa KIP Kuliah",
    nominalPotongan: 4500000,
    status: "Aktif",
    periode: "2024 Genap",
    penerima: "Mahasiswa",
  },
  {
    no: 4,
    nim: "2312020038",
    nama: "Rina Salsabila",
    prodi: "S1 - Manajemen",
    sumber: "Internal UIKA",
    potongan: "Potongan Prestasi Akademik",
    nominal: 1500000,
    persentase: 30,
    digunakan: "Ya",
    jenisPotongan: "Potongan",
    namaPotongan: "Potongan Prestasi Akademik",
    nominalPotongan: 1500000,
    status: "Aktif",
    periode: "2024 Genap",
    penerima: "Mahasiswa",
  },
  {
    no: 5,
    nim: "2313030009",
    nama: "Hendra Wijaya",
    prodi: "S1 - Ilmu Hukum",
    sumber: "Internal UIKA",
    potongan: "Potongan Saudara Kandung",
    nominal: 750000,
    persentase: 15,
    digunakan: "Ya",
    jenisPotongan: "Potongan",
    namaPotongan: "Potongan Saudara Kandung",
    nominalPotongan: 750000,
    status: "Aktif",
    periode: "2024 Ganjil",
    penerima: "Mahasiswa",
  },
  {
    no: 6,
    nim: "2314040017",
    nama: "Khadijah Al-Kubro",
    prodi: "S1 - Pendidikan Agama Islam",
    sumber: "Yayasan Pendidikan Islam UIKA",
    potongan: "Beasiswa Yayasan UIKA",
    nominal: 3000000,
    persentase: 60,
    digunakan: "Ya",
    jenisPotongan: "Beasiswa",
    namaPotongan: "Beasiswa Yayasan UIKA",
    nominalPotongan: 3000000,
    status: "Aktif",
    periode: "2024 Genap",
    penerima: "Mahasiswa",
  },
  {
    no: 7,
    nim: "2311050012",
    nama: "Aditya Pratama",
    prodi: "S1 - Sistem Informasi",
    sumber: "Mitra Perbankan (Bank BSI)",
    potongan: "Beasiswa Bank Syariah Indonesia",
    nominal: 3500000,
    persentase: 70,
    digunakan: "Ya",
    jenisPotongan: "Beasiswa",
    namaPotongan: "Beasiswa Bank Syariah Indonesia",
    nominalPotongan: 3500000,
    status: "Aktif",
    periode: "2024 Genap",
    penerima: "Mahasiswa",
  },
  {
    no: 8,
    nim: "2315070014",
    nama: "Zaskia Nurhaliza",
    prodi: "S1 - Kesehatan Masyarakat",
    sumber: "Mitra Kerjasama Pemda",
    potongan: "Potongan Kerjasama / Kemitraan",
    nominal: 1250000,
    persentase: 25,
    digunakan: "Ya",
    jenisPotongan: "Potongan",
    namaPotongan: "Potongan Kerjasama / Kemitraan",
    nominalPotongan: 1250000,
    status: "Aktif",
    periode: "2025 Ganjil",
    penerima: "Calon Mahasiswa",
  },
];

export function filterMockLaporanPenerimaPotongan(
  params: LaporanPenerimaPotonganFilterParams = {},
): LaporanPenerimaPotonganRowData[] {
  const { programStudi, jenisPotongan, namaPotongan, penerima, mahasiswaQuery } =
    params;

  const filtered = MOCK_LAPORAN_PENERIMA_POTONGAN.filter((item) => {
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
      !isPlaceholderValue(jenisPotongan) &&
      item.jenisPotongan !== jenisPotongan
    ) {
      return false;
    }
    if (
      !isPlaceholderValue(namaPotongan) &&
      item.namaPotongan !== namaPotongan
    ) {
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
      sumber: item.sumber,
      potongan: item.potongan,
      nominal: item.nominal,
      persentase: item.persentase,
      digunakan: item.digunakan,
      jenisPotongan: item.jenisPotongan,
      namaPotongan: item.namaPotongan,
      nominalPotongan: item.nominalPotongan,
      status: item.status,
    })),
  );
}

export interface RekapPotonganBeasiswaFilterParams {
  jenisPotongan?: string;
  rekanan?: string;
  periodeAwal?: string;
  periodeAkhir?: string;
}

export const MOCK_REKAP_POTONGAN_BEASISWA: RekapPotonganBeasiswaRowData[] = [
  {
    no: 1,
    namaPotongan: "Potongan Hafidz Al-Qur'an 30 Juz",
    jenis: "Potongan",
    rekanan: "Internal UIKA Bogor",
    periodeAwal: "2024/2025 Ganjil",
    periodeAkhir: "2024/2025 Genap",
    nominal: 2500000,
    persentase: "50%",
    anggaran: 105000000,
    digunakan: 85000000,
    jumlahPenerima: 42,
    totalNominal: 105000000,
  },
  {
    no: 2,
    namaPotongan: "Potongan Alumni UIKA & Keluarga",
    jenis: "Potongan",
    rekanan: "Internal UIKA Bogor",
    periodeAwal: "2024/2025 Ganjil",
    periodeAkhir: "2024/2025 Genap",
    nominal: 1000000,
    persentase: "20%",
    anggaran: 85000000,
    digunakan: 70000000,
    jumlahPenerima: 85,
    totalNominal: 85000000,
  },
  {
    no: 3,
    namaPotongan: "Beasiswa KIP Kuliah Kemendikbud",
    jenis: "Beasiswa",
    rekanan: "Kemendikbudristek (KIP-K)",
    periodeAwal: "2023/2024 Ganjil",
    periodeAkhir: "2024/2025 Genap",
    nominal: 4500000,
    persentase: "100%",
    anggaran: 810000000,
    digunakan: 720000000,
    jumlahPenerima: 180,
    totalNominal: 810000000,
  },
  {
    no: 4,
    namaPotongan: "Beasiswa BAZNAS Cendekia",
    jenis: "Beasiswa",
    rekanan: "BAZNAS RI",
    periodeAwal: "2024/2025 Ganjil",
    periodeAkhir: "2024/2025 Genap",
    nominal: 4000000,
    persentase: "75%",
    anggaran: 140000000,
    digunakan: 120000000,
    jumlahPenerima: 35,
    totalNominal: 140000000,
  },
  {
    no: 5,
    namaPotongan: "Potongan Prestasi Akademik & Tahfidz",
    jenis: "Potongan",
    rekanan: "Internal UIKA Bogor",
    periodeAwal: "2024/2025 Ganjil",
    periodeAkhir: "2024/2025 Genap",
    nominal: 1500000,
    persentase: "30%",
    anggaran: 90000000,
    digunakan: 65000000,
    jumlahPenerima: 60,
    totalNominal: 90000000,
  },
  {
    no: 6,
    namaPotongan: "Beasiswa Bank Syariah Indonesia (BSI)",
    jenis: "Beasiswa",
    rekanan: "Bank Syariah Indonesia (BSI)",
    periodeAwal: "2024/2025 Ganjil",
    periodeAkhir: "2024/2025 Genap",
    nominal: 3500000,
    persentase: "60%",
    anggaran: 175000000,
    digunakan: 150000000,
    jumlahPenerima: 50,
    totalNominal: 175000000,
  },
  {
    no: 7,
    namaPotongan: "Beasiswa Pemda Jabar Juara",
    jenis: "Beasiswa",
    rekanan: "Pemerintah Provinsi Jawa Barat",
    periodeAwal: "2024/2025 Ganjil",
    periodeAkhir: "2024/2025 Genap",
    nominal: 5000000,
    persentase: "100%",
    anggaran: 200000000,
    digunakan: 180000000,
    jumlahPenerima: 40,
    totalNominal: 200000000,
  },
  {
    no: 8,
    namaPotongan: "Beasiswa Yayasan Pendidikan Islam Ibn Khaldun",
    jenis: "Beasiswa",
    rekanan: "Yayasan Pendidikan Islam Ibn Khaldun",
    periodeAwal: "2024/2025 Ganjil",
    periodeAkhir: "2024/2025 Genap",
    nominal: 3000000,
    persentase: "50%",
    anggaran: 195000000,
    digunakan: 160000000,
    jumlahPenerima: 65,
    totalNominal: 195000000,
  },
];

export function filterMockRekapPotonganBeasiswa(
  params: RekapPotonganBeasiswaFilterParams = {},
): RekapPotonganBeasiswaRowData[] {
  const { jenisPotongan, rekanan } = params;

  const filtered = MOCK_REKAP_POTONGAN_BEASISWA.filter((item) => {
    if (!isPlaceholderValue(jenisPotongan) && item.jenis !== jenisPotongan) {
      return false;
    }
    if (!isPlaceholderValue(rekanan) && item.rekanan !== rekanan) {
      return false;
    }
    return true;
  });

  return renumberRows(filtered);
}
