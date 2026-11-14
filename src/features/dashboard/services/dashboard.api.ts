import {
  apiService,
  mockResponse,
  USE_MOCK_DATA,
} from "../../../common/services/apiService";
import type { ApiResponse } from "../../../common/types/apiTypes";
import {
  MOCK_PERIODE,
  resolveMockDashboardData,
} from "../constants/mockDashboard";
import type { DashboardData, PeriodeItem } from "../stores/dashboardStore";

export const dashboardApi = {
  /**
   * Mengambil data statistik dashboard berdasarkan periode tertentu
   * @param periode Nama periode (opsional, contoh: "2026 Genap" atau "-- Semua Periode --")
   */
  getDashboardData: (periode?: string): Promise<ApiResponse<DashboardData>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(resolveMockDashboardData(periode));
    }
    const params = periode ? { periode } : undefined;
    return apiService.get<DashboardData>("/dashboard", params);
  },

  /**
   * Mengambil daftar master periode
   */
  getPeriodeList: (): Promise<ApiResponse<PeriodeItem[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse([...MOCK_PERIODE]);
    }
    return apiService.get<PeriodeItem[]>("/periode");
  },
};

export default dashboardApi;
