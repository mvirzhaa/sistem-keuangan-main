import { apiService, mockResponse, USE_MOCK_DATA } from "../../../common/services/apiService";
import type { ApiResponse } from "../../../common/types/apiTypes";
import {
  batalkanMockTagihanMahasiswa,
  generateMockTagihanMahasiswa,
  getMockDetailMonitoringGenerateTagihanMahasiswa,
  getMockDetailMonitoringGenerateTagihanPendaftar,
} from "../constants/mockGenerate";

export interface DetailMonitoringGenerateTagihanItem {
  id: string;
  nim: string;
  nama: string;
  periodeMasuk: string;
  unit: string;
  fakultas?: string;
  status: "A" | string;
  sks: number;
  jenisAkun: string;
  nominalTarif: number;
  nominalPotongan: number;
  nominalSekarang: number;
  cicilanKe: number;
  periodeTagihan?: string;
  gelombang?: string;
  jalur?: string;
  sistemKuliah?: string;
  frekuensi?: string;
}

export interface DetailMonitoringGenerateTagihanPendaftarItem {
  id: string;
  kodePendaftar: string;
  nama: string;
  periode: string;
  gelombang: string;
  jalurPendaftaran: string;
  sistemKuliah: string;
  unitDiterima: string;
  unit?: string;
  jenisAkun: string;
  nominalTarif: number;
  nominalPotongan: number;
  nominalSekarang: number;
  cicilanKe: number;
  status?: string;
  periodeMasuk?: string;
  periodeTagihan?: string;
  frekuensi?: string;
}

export const generateApi = {
  /**
   * Mengambil list detail monitoring generate tagihan mahasiswa
   */
  getDetailMonitoringGenerateTagihanMahasiswa: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<DetailMonitoringGenerateTagihanItem[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(getMockDetailMonitoringGenerateTagihanMahasiswa(params));
    }
    return apiService.get<DetailMonitoringGenerateTagihanItem[]>(
      "/detail-monitoring-generate-tagihan-mahasiswa",
      params,
    );
  },

  /**
   * Mengambil list detail monitoring generate tagihan pendaftar
   */
  getDetailMonitoringGenerateTagihanPendaftar: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<DetailMonitoringGenerateTagihanPendaftarItem[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(getMockDetailMonitoringGenerateTagihanPendaftar(params));
    }
    return apiService.get<DetailMonitoringGenerateTagihanPendaftarItem[]>(
      "/detail-monitoring-generate-tagihan-pendaftar",
      params,
    );
  },

  /**
   * Batch generate tagihan mahasiswa berdasarkan pilihan item transaksi
   */
  generateTagihanMahasiswa: (payload: {
    unitId?: string;
    unitNama?: string;
    frekuensi?: string;
    periodeTagihan?: string;
    items: string[];
    [key: string]: any;
  }): Promise<ApiResponse<{ success: boolean; message: string }>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(generateMockTagihanMahasiswa(payload));
    }
    return apiService.post("/tagihan/generate", payload);
  },

  /**
   * Batch batalkan tagihan mahasiswa berdasarkan pilihan item transaksi
   */
  batalkanTagihanMahasiswa: (payload: {
    unitId?: string;
    unitNama?: string;
    frekuensi?: string;
    periodeTagihan?: string;
    items: string[];
    [key: string]: any;
  }): Promise<ApiResponse<{ success: boolean; message: string }>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(batalkanMockTagihanMahasiswa(payload));
    }
    return apiService.post("/tagihan/cancel", payload);
  },
};

export default generateApi;
