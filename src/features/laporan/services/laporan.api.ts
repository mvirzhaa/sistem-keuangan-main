import {
  apiService,
  mockResponse,
  USE_MOCK_DATA,
} from "../../../common/services/apiService";
import type { ApiResponse } from "../../../common/types/apiTypes";

import type { ReportRowData } from "../tagihan/utils/generateLaporanHtml";
import type { RekapRowData } from "../tagihan/utils/generateLaporanRekapHtml";
import type { PivotRowData } from "../tagihan/utils/generateLaporanPivotHtml";
import type { PerwalianRowData } from "../tagihan/utils/generateTagihanPerwalianHtml";
import {
  filterMockLaporanPivotTagihan,
  filterMockLaporanRekapTagihan,
  filterMockLaporanTagihan,
  filterMockTagihanPerwalian,
  type LaporanPivotTagihanFilterParams,
  type LaporanRekapTagihanFilterParams,
  type LaporanTagihanFilterParams,
  type TagihanPerwalianFilterParams,
} from "../tagihan/constants/mockLaporanTagihan";

import type { PembayaranRowData } from "../pembayaran/utils/generateLaporanPembayaranHtml";
import type { RekapPembayaranRowData } from "../pembayaran/utils/generateLaporanRekapPembayaranHtml";
import type {
  DistribusiJenisTagihanRowData,
  DistribusiPembayaranRowData,
  PembayaranPerMahasiswaRowData,
} from "../pembayaran/utils/generatePembayaranLanjutanHtml";
import type {
  DistribusiPembayaranPerTanggalRowData,
  PivotPembayaranRowData,
} from "../pembayaran/utils/generatePembayaranAkhirHtml";
import {
  filterMockDistribusiJenisTagihanPerTanggal,
  filterMockDistribusiPembayaran,
  filterMockDistribusiPembayaranPerTanggal,
  filterMockLaporanPembayaran,
  filterMockLaporanRekapPembayaran,
  filterMockPembayaranPerMahasiswa,
  filterMockPivotPembayaran,
  type DistribusiPembayaranFilterParams,
  type DistribusiTanggalFilterParams,
  type LaporanPembayaranFilterParams,
  type LaporanRekapPembayaranFilterParams,
  type PembayaranPerMahasiswaFilterParams,
  type PivotPembayaranFilterParams,
} from "../pembayaran/constants/mockLaporanPembayaran";

import type {
  LaporanDepositRowData,
  LaporanRekapDepositRowData,
} from "../deposit/utils/generateLaporanDepositHtml";
import {
  filterMockLaporanDeposit,
  filterMockLaporanRekapDeposit,
  type LaporanDepositFilterParams,
  type LaporanRekapDepositFilterParams,
} from "../deposit/constants/mockLaporanDeposit";

import type {
  LaporanPenerimaPotonganRowData,
  RekapPotonganBeasiswaRowData,
} from "../potongan/utils/generateLaporanPotonganHtml";
import {
  filterMockLaporanPenerimaPotongan,
  filterMockRekapPotonganBeasiswa,
  type LaporanPenerimaPotonganFilterParams,
  type RekapPotonganBeasiswaFilterParams,
} from "../potongan/constants/mockLaporanPotongan";

import type {
  LaporanPenerimaUktRowData,
  LaporanTarifTagihanRowData,
  LaporanTarifUktRowData,
} from "../ukt_mahasiswa/utils/generateLaporanUktHtml";
import {
  filterMockLaporanPenerimaUkt,
  filterMockLaporanTarifTagihan,
  filterMockLaporanTarifUkt,
  type LaporanPenerimaUktFilterParams,
  type LaporanTarifTagihanFilterParams,
  type LaporanTarifUktFilterParams,
} from "../ukt_mahasiswa/constants/mockLaporanUkt";

import type { LaporanMahasiswaTercekalRowData } from "../monitoring_keuangan/utils/generateLaporanMahasiswaTercekalHtml";
import {
  filterMockLaporanMahasiswaTercekal,
  type LaporanMahasiswaTercekalFilterParams,
} from "../monitoring_keuangan/constants/mockLaporanMonitoring";

import type { LaporanManualRowData } from "../manual/utils/generateLaporanManualHtml";
import {
  filterMockLaporanManual,
  type CetakLaporanManualFilterParams,
} from "../manual/constants/mockLaporanManual";

export type {
  LaporanTagihanFilterParams,
  LaporanRekapTagihanFilterParams,
  LaporanPivotTagihanFilterParams,
  TagihanPerwalianFilterParams,
  LaporanPembayaranFilterParams,
  LaporanRekapPembayaranFilterParams,
  PembayaranPerMahasiswaFilterParams,
  PivotPembayaranFilterParams,
  DistribusiPembayaranFilterParams,
  DistribusiTanggalFilterParams,
  LaporanDepositFilterParams,
  LaporanRekapDepositFilterParams,
  LaporanPenerimaPotonganFilterParams,
  RekapPotonganBeasiswaFilterParams,
  LaporanPenerimaUktFilterParams,
  LaporanTarifTagihanFilterParams,
  LaporanTarifUktFilterParams,
  LaporanMahasiswaTercekalFilterParams,
  CetakLaporanManualFilterParams,
};

export const laporanApi = {
  // Tagihan
  getLaporanTagihan: (
    params?: LaporanTagihanFilterParams,
  ): Promise<ApiResponse<ReportRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanTagihan(params));
    }
    return apiService.get<ReportRowData[]>("/laporan/tagihan", params);
  },

  getLaporanRekapTagihan: (
    params?: LaporanRekapTagihanFilterParams,
  ): Promise<ApiResponse<RekapRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanRekapTagihan(params));
    }
    return apiService.get<RekapRowData[]>("/laporan/rekap-tagihan", params);
  },

  getLaporanPivotTagihan: (
    params?: LaporanPivotTagihanFilterParams,
  ): Promise<ApiResponse<PivotRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanPivotTagihan(params));
    }
    return apiService.get<PivotRowData[]>("/laporan/pivot-tagihan", params);
  },

  getTagihanPerwalian: (
    params?: TagihanPerwalianFilterParams,
  ): Promise<ApiResponse<PerwalianRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockTagihanPerwalian(params));
    }
    return apiService.get<PerwalianRowData[]>(
      "/laporan/tagihan-perwalian",
      params,
    );
  },

  // Pembayaran
  getLaporanPembayaran: (
    params?: LaporanPembayaranFilterParams,
  ): Promise<ApiResponse<PembayaranRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanPembayaran(params));
    }
    return apiService.get<PembayaranRowData[]>("/laporan/pembayaran", params);
  },

  getLaporanRekapPembayaran: (
    params?: LaporanRekapPembayaranFilterParams,
  ): Promise<ApiResponse<RekapPembayaranRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanRekapPembayaran(params));
    }
    return apiService.get<RekapPembayaranRowData[]>(
      "/laporan/rekap-pembayaran",
      params,
    );
  },

  getPembayaranPerMahasiswa: (
    params?: PembayaranPerMahasiswaFilterParams,
  ): Promise<ApiResponse<PembayaranPerMahasiswaRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockPembayaranPerMahasiswa(params));
    }
    return apiService.get<PembayaranPerMahasiswaRowData[]>(
      "/laporan/pembayaran-per-mahasiswa",
      params,
    );
  },

  getPivotPembayaran: (
    params?: PivotPembayaranFilterParams,
  ): Promise<ApiResponse<PivotPembayaranRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockPivotPembayaran(params));
    }
    return apiService.get<PivotPembayaranRowData[]>(
      "/laporan/pivot-pembayaran",
      params,
    );
  },

  getDistribusiPembayaran: (
    params?: DistribusiPembayaranFilterParams,
  ): Promise<ApiResponse<DistribusiPembayaranRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockDistribusiPembayaran(params));
    }
    return apiService.get<DistribusiPembayaranRowData[]>(
      "/laporan/distribusi-pembayaran",
      params,
    );
  },

  getDistribusiPembayaranPerTanggal: (
    params?: DistribusiTanggalFilterParams,
  ): Promise<ApiResponse<DistribusiPembayaranPerTanggalRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockDistribusiPembayaranPerTanggal(params));
    }
    return apiService.get<DistribusiPembayaranPerTanggalRowData[]>(
      "/laporan/distribusi-pembayaran-per-tanggal",
      params,
    );
  },

  getDistribusiJenisTagihanPerTanggal: (
    params?: DistribusiTanggalFilterParams,
  ): Promise<ApiResponse<DistribusiJenisTagihanRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockDistribusiJenisTagihanPerTanggal(params));
    }
    return apiService.get<DistribusiJenisTagihanRowData[]>(
      "/laporan/distribusi-jenis-tagihan-per-tanggal",
      params,
    );
  },

  // Deposit
  getLaporanDeposit: (
    params?: LaporanDepositFilterParams,
  ): Promise<ApiResponse<LaporanDepositRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanDeposit(params));
    }
    return apiService.get<LaporanDepositRowData[]>("/laporan/deposit", params);
  },

  getLaporanRekapDeposit: (
    params?: LaporanRekapDepositFilterParams,
  ): Promise<ApiResponse<LaporanRekapDepositRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanRekapDeposit(params));
    }
    return apiService.get<LaporanRekapDepositRowData[]>(
      "/laporan/rekap-deposit",
      params,
    );
  },

  // Potongan
  getLaporanPenerimaPotongan: (
    params?: LaporanPenerimaPotonganFilterParams,
  ): Promise<ApiResponse<LaporanPenerimaPotonganRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanPenerimaPotongan(params));
    }
    return apiService.get<LaporanPenerimaPotonganRowData[]>(
      "/laporan/penerima-potongan",
      params,
    );
  },

  getRekapPotonganBeasiswa: (
    params?: RekapPotonganBeasiswaFilterParams,
  ): Promise<ApiResponse<RekapPotonganBeasiswaRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockRekapPotonganBeasiswa(params));
    }
    return apiService.get<RekapPotonganBeasiswaRowData[]>(
      "/laporan/rekap-potongan-beasiswa",
      params,
    );
  },

  // UKT Mahasiswa
  getLaporanPenerimaUkt: (
    params?: LaporanPenerimaUktFilterParams,
  ): Promise<ApiResponse<LaporanPenerimaUktRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanPenerimaUkt(params));
    }
    return apiService.get<LaporanPenerimaUktRowData[]>(
      "/laporan/penerima-ukt",
      params,
    );
  },

  getLaporanTarifTagihan: (
    params?: LaporanTarifTagihanFilterParams,
  ): Promise<ApiResponse<LaporanTarifTagihanRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanTarifTagihan(params));
    }
    return apiService.get<LaporanTarifTagihanRowData[]>(
      "/laporan/tarif-tagihan",
      params,
    );
  },

  getLaporanTarifUkt: (
    params?: LaporanTarifUktFilterParams,
  ): Promise<ApiResponse<LaporanTarifUktRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanTarifUkt(params));
    }
    return apiService.get<LaporanTarifUktRowData[]>(
      "/laporan/tarif-ukt",
      params,
    );
  },

  // Monitoring Keuangan
  getLaporanMahasiswaTercekal: (
    params?: LaporanMahasiswaTercekalFilterParams,
  ): Promise<ApiResponse<LaporanMahasiswaTercekalRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanMahasiswaTercekal(params));
    }
    return apiService.get<LaporanMahasiswaTercekalRowData[]>(
      "/laporan/mahasiswa-tercekal",
      params,
    );
  },

  // Manual
  getCetakLaporanManual: (
    params?: CetakLaporanManualFilterParams,
  ): Promise<ApiResponse<LaporanManualRowData[]>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(filterMockLaporanManual(params));
    }
    return apiService.get<LaporanManualRowData[]>("/laporan/manual", params);
  },
};

