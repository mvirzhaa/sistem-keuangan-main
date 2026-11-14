import {
  apiService,
  mockResponse,
  USE_MOCK_DATA,
} from "../../../common/services/apiService";
import type { ApiResponse } from "../../../common/types/apiTypes";
import {
  batchUpdateMockUktMahasiswa,
  bayarMockTagihanFormulir,
  bayarMockTagihanPembayaran,
  filterMockDetailMahasiswaTercekal,
  filterMockDetailMonitoringTagihanMahasiswa,
  filterMockDetailMonitoringTarif,
  filterMockDetailMonitoringUkt,
  filterMockMonitoringAturanAkademik,
  filterMockPendaftar,
  filterMockStudents,
  filterMockTagihanFormulir,
  filterMockTagihanPembayaran,
  getMockUktMahasiswa,
  MOCK_MONITORING_TAGIHAN_MAHASISWA,
  MOCK_MONITORING_TAGIHAN_SEMESTER,
  MOCK_MONITORING_TARIF,
  MOCK_MONITORING_UKT,
  updateMockUktMahasiswa,
  type BayarTagihanItemPayload,
} from "../constants/mockOperasional";
import type { UktMahasiswaData } from "../components/UktMahasiswaTable";
import type { Student } from "../pages/PembayaranPage";
import type { Pendaftar } from "../pages/PembayaranFormulirPage";

export const operasionalApi = {
  /**
   * Mengambil list data mahasiswa UKT
   */
  getUktMahasiswa: (): Promise<ApiResponse<UktMahasiswaData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse([...getMockUktMahasiswa()]);
    }
    return apiService.get<UktMahasiswaData[]>("/ukt-mahasiswa");
  },

  /**
   * Memperbarui data UKT seorang mahasiswa berdasarkan ID
   */
  updateUktMahasiswa: (
    id: string,
    data: Partial<UktMahasiswaData>,
  ): Promise<ApiResponse<UktMahasiswaData>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(
        updateMockUktMahasiswa(id, data),
        "Data UKT mahasiswa berhasil diperbarui",
      );
    }
    return apiService.put<UktMahasiswaData>(`/ukt-mahasiswa/${id}`, data);
  },

  /**
   * Memperbarui data UKT beberapa mahasiswa sekaligus (batch)
   */
  batchUpdateUktMahasiswa: (
    ids: string[],
    updates: Partial<UktMahasiswaData>,
  ): Promise<ApiResponse<UktMahasiswaData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(
        [...batchUpdateMockUktMahasiswa(ids, updates)],
        "Data UKT mahasiswa berhasil diperbarui secara batch",
      );
    }
    return apiService.patch<UktMahasiswaData[]>("/ukt-mahasiswa/batch", {
      ids,
      updates,
    });
  },

  /**
   * Mencari data mahasiswa berdasarkan keyword NIM / Nama
   */
  getStudents: (query?: string): Promise<ApiResponse<Student[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockStudents(query));
    }
    const params = query ? { q: query } : undefined;
    return apiService.get<Student[]>("/students", params);
  },

  /**
   * Mencari data pendaftar berdasarkan keyword ID / Nama
   */
  getPendaftar: (query?: string): Promise<ApiResponse<Pendaftar[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockPendaftar(query));
    }
    const params = query ? { q: query } : undefined;
    return apiService.get<Pendaftar[]>("/pendaftar", params);
  },

  /**
   * Mengambil tagihan pembayaran mahasiswa / pendaftar berdasarkan NIM atau ID Pendaftar
   */
  getTagihanPembayaran: (identifier: string): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockTagihanPembayaran(identifier));
    }
    return apiService.get<any[]>("/tagihan-pembayaran", { identifier });
  },

  /**
   * Memproses pembayaran tagihan terpilih untuk mahasiswa / pendaftar
   */
  bayarTagihanPembayaran: (
    identifier: string,
    items: BayarTagihanItemPayload[],
    paymentMeta?: Record<string, any>,
  ): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(
        bayarMockTagihanPembayaran(identifier, items),
        "Pembayaran tagihan berhasil diproses",
      );
    }
    return apiService.post<any[]>("/tagihan-pembayaran/bayar", {
      identifier,
      items,
      ...paymentMeta,
    });
  },

  /**
   * Mengambil tagihan formulir pendaftar berdasarkan ID Pendaftar
   */
  getTagihanFormulir: (idPendaftar: string): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockTagihanFormulir(idPendaftar));
    }
    return apiService.get<any[]>("/tagihan-formulir", { idPendaftar });
  },

  /**
   * Memproses pembayaran tagihan formulir pendaftar
   */
  bayarTagihanFormulir: (
    idPendaftar: string,
    itemIds: string[],
    paymentMeta?: Record<string, any>,
  ): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(
        bayarMockTagihanFormulir(idPendaftar, itemIds),
        "Pembayaran tagihan formulir berhasil diproses",
      );
    }
    return apiService.post<any[]>("/tagihan-formulir/bayar", {
      idPendaftar,
      itemIds,
      ...paymentMeta,
    });
  },

  /**
   * Mengambil list monitoring tarif
   */
  getMonitoringTarif: (): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse([...MOCK_MONITORING_TARIF]);
    }
    return apiService.get<any[]>("/monitoring-tarif");
  },

  /**
   * Mengambil detail tarif jenis akun
   */
  getDetailMonitoringTarif: (
    monitoringTarifId?: string,
  ): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockDetailMonitoringTarif(monitoringTarifId));
    }
    const params = monitoringTarifId ? { monitoringTarifId } : undefined;
    return apiService.get<any[]>("/detail-monitoring-tarif", params);
  },

  /**
   * Mengambil list monitoring tagihan mahasiswa
   */
  getMonitoringTagihanMahasiswa: (): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse([...MOCK_MONITORING_TAGIHAN_MAHASISWA]);
    }
    return apiService.get<any[]>("/monitoring-tagihan-mahasiswa");
  },

  /**
   * Mengambil detail tagihan mahasiswa per program studi
   */
  getDetailMonitoringTagihanMahasiswa: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockDetailMonitoringTagihanMahasiswa(params));
    }
    return apiService.get<any[]>("/detail-monitoring-tagihan-mahasiswa", params);
  },

  /**
   * Mengambil list monitoring mahasiswa tercekal aturan akademik
   */
  getMonitoringAturanAkademik: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockMonitoringAturanAkademik(params));
    }
    return apiService.get<any[]>("/monitoring-aturan-akademik", params);
  },

  /**
   * Mengambil detail mahasiswa tercekal aturan akademik per prodi
   */
  getDetailMonitoringMahasiswaTercekal: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockDetailMahasiswaTercekal(params));
    }
    return apiService.get<any[]>("/detail-monitoring-mahasiswa-tercekal", params);
  },

  /**
   * Mengambil list monitoring UKT
   */
  getMonitoringUkt: (): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse([...MOCK_MONITORING_UKT]);
    }
    return apiService.get<any[]>("/monitoring-ukt");
  },

  /**
   * Mengambil detail monitoring mahasiswa penerima UKT
   */
  getDetailMonitoringUkt: (
    params?: Record<string, any>,
  ): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockDetailMonitoringUkt(params));
    }
    return apiService.get<any[]>("/detail-monitoring-ukt", params);
  },

  /**
   * Mengambil list monitoring tagihan semester
   */
  getMonitoringTagihanSemester: (): Promise<ApiResponse<any[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse([...MOCK_MONITORING_TAGIHAN_SEMESTER]);
    }
    return apiService.get<any[]>("/monitoring-tagihan-semester");
  },
};

export default operasionalApi;
