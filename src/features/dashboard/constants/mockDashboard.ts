import type { DashboardData, PeriodeItem } from "../stores/dashboardStore";

export const MOCK_PERIODE: PeriodeItem[] = [
  {
    id: "20262",
    nama: "2026 Genap",
    tahun: 2026,
    semester: "Genap",
    isActive: true,
  },
  {
    id: "20261",
    nama: "2026 Ganjil",
    tahun: 2026,
    semester: "Ganjil",
    isActive: false,
  },
  {
    id: "20252",
    nama: "2025 Genap",
    tahun: 2025,
    semester: "Genap",
    isActive: false,
  },
  {
    id: "20251",
    nama: "2025 Ganjil",
    tahun: 2025,
    semester: "Ganjil",
    isActive: false,
  },
  {
    id: "20242",
    nama: "2024 Genap",
    tahun: 2024,
    semester: "Genap",
    isActive: false,
  },
  {
    id: "20241",
    nama: "2024 Ganjil",
    tahun: 2024,
    semester: "Ganjil",
    isActive: false,
  },
];

export const MOCK_DASHBOARD_DEFAULT: DashboardData = {
  stats: {
    totalTagihan: 54350000000,
    totalTagihanLunas: 31050000000,
    totalSisaTagihan: 23300000000,
  },
  periode: "2026 Genap",
  lastUpdated: "2026-10-13T06:00:00Z",
};

export const MOCK_DASHBOARD_ALL_PERIODE: DashboardData = {
  stats: {
    totalTagihan: 201650000000,
    totalTagihanLunas: 115200000000,
    totalSisaTagihan: 86450000000,
  },
  periode: "-- Semua Periode --",
  lastUpdated: "2026-10-13T06:00:00Z",
};

export function resolveMockDashboardData(periode?: string): DashboardData {
  if (
    periode === "-- Semua Periode --" ||
    periode === "ALL" ||
    periode === "Semua"
  ) {
    return {
      ...MOCK_DASHBOARD_ALL_PERIODE,
      lastUpdated: new Date().toISOString(),
    };
  }

  return {
    ...MOCK_DASHBOARD_DEFAULT,
    periode: periode || MOCK_DASHBOARD_DEFAULT.periode,
    lastUpdated: new Date().toISOString(),
  };
}

