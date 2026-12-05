import { apiService, mockResponse, USE_MOCK_DATA } from "../../../common/services/apiService";
import type { ApiResponse } from "../../../common/types/apiTypes";
import {
  cancelMockPembayaran,
  cancelMockVirtualAccount,
  createMockDeposit,
  createMockTagihan,
  createMockVirtualAccount,
  deleteMockDeposit,
  deleteMockPenerimaVoucher,
  deleteMockPotonganDanBeasiswa,
  deleteMockTagihan,
  deleteMockVirtualAccount,
  generateMockPotonganDanBeasiswa,
  getMockDeposit,
  getMockDepositById,
  getMockPembayaran,
  getMockPembayaranById,
  getMockPenerimaVoucher,
  getMockPotonganDanBeasiswa,
  getMockPotonganDanBeasiswaById,
  getMockSaldoDepositMahasiswa,
  getMockTagihan,
  getMockTagihanById,
  getMockTransaksiKeuangan,
  getMockVirtualAccount,
  getMockVirtualAccountById,
  hapusGenerateMockPotonganDanBeasiswa,
  updateMockDeposit,
  updateMockPenerimaVoucher,
  updateMockPotonganDanBeasiswa,
  updateMockVirtualAccount,
} from "../constants/mockTransaksi";

export interface TransaksiKeuanganData {
  id: string;
  no: number;
  kodeTransaksi: string;
  jenisTransaksi: string; // "INV" | "DEP" | "PAY"
  periode: string;
  periodeNama?: string;
  tanggal: string;
  idPengguna: string;
  nama: string;
  uraian: string;
  debet: number | null;
  kredit: number | null;
}

export interface RiwayatPembayaranData {
  no?: number;
  kodePembayaran: string;
  periode: string;
  metodePembayaran: string;
  channel: string;
  isOnline: boolean;
  tanggal: string;
  nominal: number;
  isBatal: boolean;
}

export interface RiwayatPotonganData {
  no?: number;
  jenisPotongan: string;
  nominal: number;
  aksi?: string;
}

export interface TagihanItemData {
  id: string;
  kodeTagihan: string;
  nim: string;
  nama: string;
  prodi?: string;
  sistemKuliah?: string;
  jalurPendaftaran?: string;
  periodeMasuk?: string;
  gelombang?: string;
  penerima?: string;
  kelompok?: string;
  jenis: string;
  jenisTagihan?: string;
  cicilan: number;
  bulan: string;
  tahun?: string;
  nominal: number;
  denda: number;
  potongan: number;
  potonganLangsung?: number;
  potonganBeasiswa?: number;
  bayar: number;
  sisaTagihan?: number;
  lunas: boolean;
  statusPembayaran: "lunas" | "belum_lunas" | "potongan_penuh";
  tglTagihan?: string;
  tglTerbit?: string;
  tglJatuhTempo?: string;
  tglAkhirDispensasi?: string;
  keterangan?: string;
  periodeTagihan?: string;
  angkatan?: string;
  riwayatPembayaran?: RiwayatPembayaranData[];
  riwayatPotongan?: RiwayatPotonganData[];
}

export interface VirtualAccountItem {
  no?: number;
  kodeVirtualAccount: string;
  metodePembayaran: string;
  tanggalVA: string;
  tanggalJatuhTempo: string;
  tanggalBayar: string;
  status: string;
  nominal: number;
  nominalBayar: number;
}

export interface TagihanDibayarItem {
  no?: number;
  kodeTagihan: string;
  jenisTagihan: string;
  cicilan: number;
  bulan: string;
  nominal: number;
  denda: number;
  potongan: number;
  bayar: number;
}

export interface DepositItem {
  no?: number;
  kodeDeposit: string;
  posisiDeposit: string;
  nominal: number;
}

export interface PembayaranDetailData {
  id: string;
  kodePembayaran: string;
  nim: string;
  nama: string;
  periode: string;
  periodePembayaran?: string;
  metodePembayaran: string;
  channel: string;
  online: boolean;
  tanggal: string;
  nominal: number;
  biayaAdmin?: number;
  batal: boolean;
  eksekutor?: string;
  dokumenPendukung?: string;
  keterangan?: string;
  penerima?: string;
  angkatan?: string;
  programStudi?: string;
  gelombang?: string;
  jalurPendaftaran?: string;
  sistemKuliah?: string;
  virtualAccountList?: VirtualAccountItem[];
  tagihanList?: TagihanDibayarItem[];
  depositList?: DepositItem[];
}

export const transaksiApi = {
  /**
   * Mengambil list data transaksi keuangan dari server / database json
   */
  getTransaksiKeuangan: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<TransaksiKeuanganData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(getMockTransaksiKeuangan(params));
    }
    return apiService.get<TransaksiKeuanganData[]>("/transaksi-keuangan", params);
  },

  /**
   * Mengambil list data tagihan dari server / database json
   */
  getTagihan: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<TagihanItemData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(getMockTagihan(params));
    }
    return apiService.get<TagihanItemData[]>("/tagihan", params);
  },

  /**
   * Mengambil satu data detail tagihan berdasarkan ID
   */
  getTagihanById: (
    id: string,
  ): Promise<ApiResponse<TagihanItemData>> => {
    if (USE_MOCK_DATA) {
      const found = getMockTagihanById(id);
      return mockResponse(found as TagihanItemData);
    }
    return apiService.get<TagihanItemData>(`/tagihan/${id}`);
  },

  /**
   * Menyimpan data tagihan baru ke server / database json
   */
  createTagihan: (
    data: Partial<TagihanItemData> & Record<string, any>,
  ): Promise<ApiResponse<TagihanItemData>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(createMockTagihan(data), "Tagihan berhasil dibuat");
    }
    return apiService.post<TagihanItemData>("/tagihan", data);
  },

  /**
   * Menghapus data tagihan berdasarkan ID
   */
  deleteTagihan: (id: string): Promise<ApiResponse<any>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(deleteMockTagihan(id), "Tagihan berhasil dihapus");
    }
    return apiService.delete<any>(`/tagihan/${id}`);
  },

  /**
   * Mengambil list data pembayaran dari server / database json
   */
  getPembayaran: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<PembayaranDetailData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(getMockPembayaran(params));
    }
    return apiService.get<PembayaranDetailData[]>("/pembayaran", params);
  },

  /**
   * Mengambil satu data detail pembayaran berdasarkan ID
   */
  getPembayaranById: (
    id: string,
  ): Promise<ApiResponse<PembayaranDetailData>> => {
    if (USE_MOCK_DATA) {
      const found = getMockPembayaranById(id);
      return mockResponse(found as PembayaranDetailData);
    }
    return apiService.get<PembayaranDetailData>(`/pembayaran/${id}`);
  },

  /**
   * Membatalkan transaksi pembayaran (batal -> true)
   */
  cancelPembayaran: (
    id: string,
  ): Promise<ApiResponse<PembayaranDetailData>> => {
    if (USE_MOCK_DATA) {
      const updated = cancelMockPembayaran(id);
      return mockResponse(
        (updated ?? {}) as PembayaranDetailData,
        "Pembayaran berhasil dibatalkan",
      );
    }
    return apiService.patch<PembayaranDetailData>(`/pembayaran/${id}`, {
      batal: true,
    });
  },

  /**
   * Mengambil list data deposit dari server / database json
   */
  getDeposit: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<DepositData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(getMockDeposit(params));
    }
    return apiService.get<DepositData[]>("/deposit", params);
  },

  /**
   * Mengambil satu data detail deposit berdasarkan ID
   */
  getDepositById: (
    id: string,
  ): Promise<ApiResponse<DepositData>> => {
    if (USE_MOCK_DATA) {
      const found = getMockDepositById(id);
      return mockResponse(found as DepositData);
    }
    return apiService.get<DepositData>(`/deposit/${id}`);
  },

  /**
   * Menambahkan data deposit baru ke server / database json
   */
  createDeposit: (
    data: Partial<DepositData>,
  ): Promise<ApiResponse<DepositData>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(createMockDeposit(data), "Deposit berhasil dibuat");
    }
    return apiService.post<DepositData>("/deposit", data);
  },

  /**
   * Mengupdate data deposit berdasarkan ID
   */
  updateDeposit: (
    id: string,
    data: Partial<DepositData>,
  ): Promise<ApiResponse<DepositData>> => {
    if (USE_MOCK_DATA) {
      const updated = updateMockDeposit(id, data);
      return mockResponse((updated ?? {}) as DepositData, "Deposit berhasil diperbarui");
    }
    return apiService.patch<DepositData>(`/deposit/${id}`, data);
  },

  /**
   * Menghapus data deposit berdasarkan ID
   */
  deleteDeposit: (id: string): Promise<ApiResponse<any>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(deleteMockDeposit(id), "Deposit berhasil dihapus");
    }
    return apiService.delete<any>(`/deposit/${id}`);
  },

  /**
   * Mengambil data saldo deposit mahasiswa dari server / database json
   */
  getSaldoDepositMahasiswa: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<SaldoDepositMahasiswaItem[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(getMockSaldoDepositMahasiswa(params));
    }
    return apiService.get<SaldoDepositMahasiswaItem[]>(
      "/saldoDepositMahasiswa",
      params
    );
  },

  /**
   * Mengambil data virtual account dari server / database json
   */
  getVirtualAccount: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<VirtualAccountData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(getMockVirtualAccount(params));
    }
    return apiService.get<VirtualAccountData[]>("/virtualAccount", params);
  },

  /**
   * Mengambil satu data virtual account berdasarkan ID
   */
  getVirtualAccountById: (
    id: string,
  ): Promise<ApiResponse<VirtualAccountData>> => {
    if (USE_MOCK_DATA) {
      const found = getMockVirtualAccountById(id);
      return mockResponse(found as VirtualAccountData);
    }
    return apiService.get<VirtualAccountData>(`/virtualAccount/${id}`);
  },

  /**
   * Membuat data virtual account baru ke server / database json
   */
  createVirtualAccount: (
    data: Partial<VirtualAccountData>,
  ): Promise<ApiResponse<VirtualAccountData>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(createMockVirtualAccount(data), "Virtual Account berhasil dibuat");
    }
    return apiService.post<VirtualAccountData>("/virtualAccount", data);
  },

  /**
   * Mengupdate data virtual account berdasarkan ID
   */
  updateVirtualAccount: (
    id: string,
    data: Partial<VirtualAccountData>,
  ): Promise<ApiResponse<VirtualAccountData>> => {
    if (USE_MOCK_DATA) {
      const updated = updateMockVirtualAccount(id, data);
      return mockResponse((updated ?? {}) as VirtualAccountData);
    }
    return apiService.patch<VirtualAccountData>(`/virtualAccount/${id}`, data);
  },

  /**
   * Membatalkan virtual account (status -> BATAL)
   */
  cancelVirtualAccount: (
    id: string,
  ): Promise<ApiResponse<VirtualAccountData>> => {
    if (USE_MOCK_DATA) {
      const updated = cancelMockVirtualAccount(id);
      return mockResponse((updated ?? {}) as VirtualAccountData);
    }
    return apiService.patch<VirtualAccountData>(`/virtualAccount/${id}`, {
      status: "BATAL",
    });
  },

  /**
   * Menghapus virtual account berdasarkan ID
   */
  deleteVirtualAccount: (id: string): Promise<ApiResponse<any>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(deleteMockVirtualAccount(id), "Virtual Account berhasil dihapus");
    }
    return apiService.delete<any>(`/virtualAccount/${id}`);
  },

  /**
   * Mengambil data potongan dan beasiswa dari server / database json
   */
  getPotonganDanBeasiswa: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<PotonganDanBeasiswaData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(getMockPotonganDanBeasiswa(params));
    }
    return apiService.get<PotonganDanBeasiswaData[]>(
      "/potonganDanBeasiswa",
      params,
    );
  },

  /**
   * Mengambil satu data detail potongan & beasiswa berdasarkan ID
   */
  getPotonganDanBeasiswaById: (
    id: string,
  ): Promise<ApiResponse<PotonganDanBeasiswaData>> => {
    if (USE_MOCK_DATA) {
      const found = getMockPotonganDanBeasiswaById(id);
      return mockResponse(found as PotonganDanBeasiswaData);
    }
    return apiService.get<PotonganDanBeasiswaData>(`/potonganDanBeasiswa/${id}`);
  },

  /**
   * Generate penerima potongan pada periode tertentu
   */
  generatePotonganDanBeasiswa: (
    periode: string,
    jenisPotongan?: string,
    penerima?: string,
  ): Promise<ApiResponse<PotonganDanBeasiswaData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(
        generateMockPotonganDanBeasiswa(periode, jenisPotongan, penerima),
        `Generate penerima potongan pada periode ${periode} berhasil`,
      );
    }
    return apiService.post<PotonganDanBeasiswaData[]>(
      "/potonganDanBeasiswa/generate",
      { periode, jenisPotongan, penerima },
    );
  },

  /**
   * Hapus generate penerima potongan pada periode tertentu
   */
  hapusGeneratePotonganDanBeasiswa: (
    periode: string,
    jenisPotongan?: string,
    penerima?: string,
  ): Promise<ApiResponse<PotonganDanBeasiswaData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(
        hapusGenerateMockPotonganDanBeasiswa(periode, jenisPotongan, penerima),
        `Penghapusan penerima potongan pada periode ${periode} berhasil`,
      );
    }
    return apiService.post<PotonganDanBeasiswaData[]>(
      "/potonganDanBeasiswa/hapus-generate",
      { periode, jenisPotongan, penerima },
    );
  },

  /**
   * Mengupdate data potongan dan beasiswa berdasarkan ID
   */
  updatePotonganDanBeasiswa: (
    id: string,
    data: Partial<PotonganDanBeasiswaData>,
  ): Promise<ApiResponse<PotonganDanBeasiswaData>> => {
    if (USE_MOCK_DATA) {
      const updated = updateMockPotonganDanBeasiswa(id, data);
      return mockResponse((updated ?? {}) as PotonganDanBeasiswaData);
    }
    return apiService.patch<PotonganDanBeasiswaData>(
      `/potonganDanBeasiswa/${id}`,
      data,
    );
  },

  /**
   * Menghapus data potongan dan beasiswa berdasarkan ID
   */
  deletePotonganDanBeasiswa: (id: string): Promise<ApiResponse<any>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(deleteMockPotonganDanBeasiswa(id), "Data berhasil dihapus");
    }
    return apiService.delete<any>(`/potonganDanBeasiswa/${id}`);
  },

  /**
   * Mengambil data penerima voucher dari server / database json
   */
  getPenerimaVoucher: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<VoucherData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(getMockPenerimaVoucher(params));
    }
    return apiService.get<VoucherData[]>("/penerimaVoucher", params);
  },

  /**
   * Mengupdate data penerima voucher (misal: ubah nominal) berdasarkan ID
   */
  updatePenerimaVoucher: (
    id: string,
    data: Partial<VoucherData>,
  ): Promise<ApiResponse<VoucherData>> => {
    if (USE_MOCK_DATA) {
      const updated = updateMockPenerimaVoucher(id, data);
      return mockResponse((updated ?? {}) as VoucherData);
    }
    return apiService.patch<VoucherData>(`/penerimaVoucher/${id}`, data);
  },

  /**
   * Menghapus data penerima voucher berdasarkan ID
   */
  deletePenerimaVoucher: (id: string): Promise<ApiResponse<any>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(deleteMockPenerimaVoucher(id), "Data berhasil dihapus");
    }
    return apiService.delete<any>(`/penerimaVoucher/${id}`);
  },
};

export interface VoucherData {
  id: string;
  no?: number;
  idPendaftar: string;
  nama: string;
  voucher: string;
  periode: string;
  nominal: number;
  digunakan: number;
  penerima?: string;
}

export interface AturanPotonganAkunItem {
  jenisAkun: string;
  aturanPotonganPerAkun: number;
  nominalDigunakan: number;
}

export interface MonitoringBeasiswaTagihanItem {
  kodeTagihan: string;
  tagihanId?: string;
  jenisAkun: string;
  cicilan: number;
  nominalTagihan: number;
  denda: number;
  nominalPotonganDigunakan: number;
  totalPotongan: number;
  bayar: number;
  sisaTagihan: number;
  lunas: boolean;
}

export interface PotonganDanBeasiswaData {
  id: string;
  no?: number;
  nim: string;
  nama: string;
  angkatan: string;
  programStudi: string;
  sumber: string;
  beasiswa: string;
  periode: string;
  nominal: number;
  persentase?: number | null;
  digunakan: number;
  jenisPotongan?: string;
  penerima?: string;
  periodeMasuk?: string;
  jalurPendaftaran?: string;
  sistemKuliah?: string;
  gelombang?: string;
  tipeBeasiswa?: string;
  aturanPotonganList?: AturanPotonganAkunItem[];
  monitoringBeasiswaList?: MonitoringBeasiswaTagihanItem[];
}

export interface VATagihanItem {
  kodeTagihan: string;
  jenisTagihan: string;
  periode: string;
  bulan?: string;
  angsuran?: number;
  nominal: number;
  denda?: number;
  potongan?: number;
  sisaTagihan?: number;
  jumlahBayar?: number;
}

export interface DepositData {
  id: string;
  kodeDeposit: string;
  nim: string;
  nama: string;
  periode: string;
  periodeDeposit?: string;
  tanggal: string;
  metodePembayaran: string;
  channel: string;
  masuk: number | null;
  keluar: number | null;
  posisiTransaksi?: string;
  eksekutor?: string;
  uraian?: string;
  dokumenPendukung?: string;
  penerima?: string;
  angkatan?: string;
  programStudi?: string;
  gelombang?: string;
  jalurPendaftaran?: string;
  sistemKuliah?: string;
}

export interface SaldoDepositMahasiswaItem {
  id: string;
  no?: number;
  nim: string;
  nama: string;
  prodi: string;
  saldo: number;
}

export interface RiwayatPembayaranVAItem {
  no?: number;
  kodePembayaran: string;
  tanggal: string;
  nominal: number;
  status: string;
}

export interface VirtualAccountData {
  id: string;
  kodeVA: string;
  nim: string;
  nama: string;
  channel: string;
  tglJatuhTempo: string;
  nominal: number;
  bayar: number | null;
  tglBayar: string | null;
  status: "LUNAS" | "AKTIF" | "BATAL";
  penerimaTagihan?: string;
  kelompokTagihan?: string;
  metodePembayaran?: string;
  angkatan?: string;
  unitKerja?: string;
  gelombang?: string;
  jalurPendaftaran?: string;
  sistemKuliah?: string;
  prodi?: string;
  tglVA?: string;
  paymentUrl?: string;
  tagihanList?: VATagihanItem[];
  riwayatPembayaran?: RiwayatPembayaranVAItem[];
}

export default transaksiApi;


