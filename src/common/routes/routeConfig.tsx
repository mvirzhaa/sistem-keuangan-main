import { lazy } from "react";
import { Navigate, type RouteObject } from "react-router-dom";
import NotFoundPage from "../pages/NotFoundPage";

import { ROUTES } from "./routes";
import { withSuspense } from "../pages/LazyWrapper";
import LoginPage from "../../features/auth/pages/LoginPage";
import ProtectedRoute from "../components/ProtectedRoute";
import UnauthorizedPage from "../pages/UnauthorizedPage";
import { Roles } from "../enums/enums";

const ALL_ROLES = Object.values(Roles);
const PUBLIC_PATHS = new Set<string>(["/", "*", "/unauthorized", ROUTES.LOGIN]);

// Raw route definitions
const rawRouteConfig: RouteObject[] = [
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
  {
    path: "/unauthorized",
    element: <UnauthorizedPage />,
  },
  {
    path: ROUTES.LOGIN,
    element: <LoginPage />,
  },
  {
    path: ROUTES.DASHBOARD,
    element: withSuspense(
      lazy(() => import("../../features/dashboard/pages/DashboardPage")),
    ),
  },
  {
    path: ROUTES.PROFILE,
    element: withSuspense(
      lazy(() => import("../../features/auth/pages/ProfilePage")),
    ),
  },
  // Operasional Routes
  {
    path: ROUTES.OPERASIONAL.PEMBAYARAN,
    element: withSuspense(
      lazy(() => import("../../features/operasional/pages/PembayaranPage")),
    ),
  },
  {
    path: ROUTES.OPERASIONAL.PEMBAYARAN_FORMULIR,
    element: withSuspense(
      lazy(
        () => import("../../features/operasional/pages/PembayaranFormulirPage"),
      ),
    ),
  },
  {
    path: ROUTES.OPERASIONAL.UKT_MAHASISWA,
    element: withSuspense(
      lazy(() => import("../../features/operasional/pages/UktMahasiswaPage")),
    ),
  },
  {
    path: ROUTES.OPERASIONAL.MONITORING_TARIF,
    element: withSuspense(
      lazy(
        () => import("../../features/operasional/pages/MonitoringTarifPage"),
      ),
    ),
  },
  {
    path: ROUTES.OPERASIONAL.DETAIL_MONITORING_TARIF,
    element: withSuspense(
      lazy(
        () =>
          import("../../features/operasional/pages/DetailMonitoringTarifPage"),
      ),
    ),
  },
  {
    path: ROUTES.OPERASIONAL.MONITORING_TAGIHAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/operasional/pages/MonitoringTagihanMahasiswaPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.OPERASIONAL.DETAIL_MONITORING_TAGIHAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/operasional/pages/DetailMonitoringTagihanMahasiswaPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.OPERASIONAL.MONITORING_ATURAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/operasional/pages/MonitoringAturanAkademikPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.OPERASIONAL.DETAIL_MONITORING_ATURAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/operasional/pages/DetailMonitoringMahasiswaTercekalAturanAkademikPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.OPERASIONAL.MONITORING_UKT,
    element: withSuspense(
      lazy(() => import("../../features/operasional/pages/MonitoringUktPage")),
    ),
  },
  {
    path: ROUTES.OPERASIONAL.DETAIL_MONITORING_UKT,
    element: withSuspense(
      lazy(
        () => import("../../features/operasional/pages/DetailMonitoringUktPage"),
      ),
    ),
  },
  {
    path: ROUTES.OPERASIONAL.MONITORING_TAGIHAN_SEMESTER,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/operasional/pages/MonitoringTagihanSemesterPage"
          ),
      ),
    ),
  },
  // Transaksi Routes
  {
    path: ROUTES.TRANSAKSI.KEUANGAN,
    element: withSuspense(
      lazy(() => import("../../features/transaksi/pages/KeuanganPage")),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.TAGIHAN,
    element: withSuspense(
      lazy(() => import("../../features/transaksi/pages/TagihanPage")),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.DETAIL_TAGIHAN,
    element: withSuspense(
      lazy(() => import("../../features/transaksi/pages/DetailTagihanPage")),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.DATA_TAGIHAN,
    element: withSuspense(
      lazy(() => import("../../features/transaksi/pages/DataTagihanPage")),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.PEMBAYARAN,
    element: withSuspense(
      lazy(() => import("../../features/transaksi/pages/PembayaranPage")),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.DETAIL_PEMBAYARAN,
    element: withSuspense(
      lazy(() => import("../../features/transaksi/pages/DetailPembayaranPage")),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.KWITANSI_PEMBAYARAN,
    element: withSuspense(
      lazy(() => import("../../features/transaksi/pages/KwitansiPembayaranPage")),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.DEPOSIT,
    element: withSuspense(
      lazy(() => import("../../features/transaksi/pages/DepositPage")),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.DETAIL_DEPOSIT,
    element: withSuspense(
      lazy(() => import("../../features/transaksi/pages/DetailDepositPage")),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.VIRTUAL_ACCOUNT,
    element: withSuspense(
      lazy(() => import("../../features/transaksi/pages/VirtualAccountPage")),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.DATA_TRANSAKSI_VA,
    element: withSuspense(
      lazy(() => import("../../features/transaksi/pages/DataTransaksiVAPage")),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.DETAIL_DATA_TRANSAKSI_VA,
    element: withSuspense(
      lazy(
        () => import("../../features/transaksi/pages/DetailDataTransaksiVAPage"),
      ),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.POTONGAN_BEASISWA,
    element: withSuspense(
      lazy(
        () => import("../../features/transaksi/pages/PotonganDanBeasiswaPage"),
      ),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.DETAIL_POTONGAN_BEASISWA,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/transaksi/pages/DetailPotonganDanBeasiswaPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.TRANSAKSI.VOUCHER,
    element: withSuspense(
      lazy(() => import("../../features/transaksi/pages/VoucherPage")),
    ),
  },
  // Generate Routes
  {
    path: ROUTES.GENERATE.TAGIHAN_MAHASISWA,
    element: withSuspense(
      lazy(() => import("../../features/generate/pages/TagihanMahasiswaPage")),
    ),
  },
  {
    path: ROUTES.GENERATE.DETAIL_MONITORING_TAGIHAN_MAHASISWA,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/generate/pages/DetailMonitoringGenerateTagihanMahasiswaPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.GENERATE.TAGIHAN_PENDAFTAR,
    element: withSuspense(
      lazy(() => import("../../features/generate/pages/TagihanPendaftarPage")),
    ),
  },
  {
    path: ROUTES.GENERATE.DETAIL_MONITORING_TAGIHAN_PENDAFTAR,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/generate/pages/DetailMonitoringGenerateTagihanPendaftarPage"
          ),
      ),
    ),
  },
  //Tarif Routes
  {
    path: ROUTES.TARIF.TAGIHAN,
    element: withSuspense(
      lazy(() => import("../../features/tarif/pages/TarifTagihanPage")),
    ),
  },
  {
    path: ROUTES.TARIF.DETAIL_TARIF_TAGIHAN,
    element: withSuspense(
      lazy(() => import("../../features/tarif/pages/DetailTarifTagihanPage")),
    ),
  },
  {
    path: ROUTES.TARIF.MATA_KULIAH,
    element: withSuspense(
      lazy(() => import("../../features/tarif/pages/TarifMataKuliahPage")),
    ),
  },
  {
    path: ROUTES.TARIF.FORMULIR,
    element: withSuspense(
      lazy(() => import("../../features/tarif/pages/TarifFormulirPage")),
    ),
  },
  {
    path: ROUTES.TARIF.UKT,
    element: withSuspense(
      lazy(() => import("../../features/tarif/pages/TarifUktPage")),
    ),
  },
  {
    path: ROUTES.TARIF.DETAIL_TARIF_UKT,
    element: withSuspense(
      lazy(() => import("../../features/tarif/pages/DetailTarifUktPage")),
    ),
  },
  {
    path: ROUTES.TARIF.POTONGAN,
    element: withSuspense(
      lazy(() => import("../../features/tarif/pages/TarifPotonganPage")),
    ),
  },
  {
    path: ROUTES.TARIF.DETAIL_PENERIMA_POTONGAN,
    element: withSuspense(
      lazy(
        () => import("../../features/tarif/pages/DetailPenerimaPotonganPage"),
      ),
    ),
  },

  //Referensi routes
  {
    path: ROUTES.REFERENSI.TRANSAKSI.JENIS_TRANSAKSI,
    element: withSuspense(
      lazy(
        () =>
          import("../../features/referensi/transaksi/pages/JenisTransaksiPage"),
      ),
    ),
  },

  {
    path: ROUTES.REFERENSI.TRANSAKSI.KELOMPOK,
    element: withSuspense(
      lazy(
        () => import("../../features/referensi/transaksi/pages/KelompokPage"),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.TRANSAKSI.FREKUENSI,
    element: withSuspense(
      lazy(
        () => import("../../features/referensi/transaksi/pages/FrekuensiPage"),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.TRANSAKSI.AKUN_TRANSAKSI,
    element: withSuspense(
      lazy(
        () =>
          import("../../features/referensi/transaksi/pages/AkunTransaksiPage"),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.PEMBAYARAN.CHANNEL_PEMBAYARAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/referensi/pembayaran/pages/ChannelPembayaranPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.PEMBAYARAN.PENGATURAN_METODE_PEMBAYARAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/referensi/pembayaran/pages/PengaturanMetodePembayaranPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.PEMBAYARAN.DETAIL_PENGATURAN_METODE_PEMBAYARAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/referensi/pembayaran/pages/DetailPengaturanMetodePembayaranPage"
          ),
      ),
    ),
  },
  {
    path: "/referensi/pembayaran/pengaturan_metode_pembayaran/detail",
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/referensi/pembayaran/pages/DetailPengaturanMetodePembayaranPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.PEMBAYARAN.PROMO_EDUFIN,
    element: withSuspense(
      lazy(
        () =>
          import("../../features/referensi/pembayaran/pages/PromoEdufinPage"),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.TARIF.KELOMPOK_UKT,
    element: withSuspense(
      lazy(
        () => import("../../features/referensi/tarif/pages/KelompokUktPage"),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.POTONGAN.POTONGAN,
    element: withSuspense(
      lazy(
        () => import("../../features/referensi/potongan/pages/PotonganPage"),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.POTONGAN.DETAIL_POTONGAN,
    element: withSuspense(
      lazy(
        () =>
          import("../../features/referensi/potongan/pages/DetailPotonganPage"),
      ),
    ),
  },
  {
    path: "/referensi/potongan/potongan/detail",
    element: withSuspense(
      lazy(
        () =>
          import("../../features/referensi/potongan/pages/DetailPotonganPage"),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.PELENGKAP.ATURAN_AKADEMIK,
    element: withSuspense(
      lazy(
        () =>
          import("../../features/referensi/pelengkap/pages/AturanAkademikPage"),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.PELENGKAP.REKANAN,
    element: withSuspense(
      lazy(
        () => import("../../features/referensi/pelengkap/pages/RekananPage"),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.VOUCHER.VOUCHER,
    element: withSuspense(
      lazy(() => import("../../features/referensi/voucher/pages/VoucherPage")),
    ),
  },
  {
    path: ROUTES.REFERENSI.VOUCHER.DETAIL_VOUCHER,
    element: withSuspense(
      lazy(
        () =>
          import("../../features/referensi/voucher/pages/DetailVoucherPage"),
      ),
    ),
  },
  {
    path: ROUTES.REFERENSI.VOUCHER.ATURAN_VOUCHER,
    element: withSuspense(
      lazy(
        () =>
          import("../../features/referensi/voucher/pages/AturanVoucherPage"),
      ),
    ),
  },

  // Pengaturan routes
  {
    path: ROUTES.PENGATURAN.TAGIHAN,
    element: withSuspense(
      lazy(
        () => import("../../features/pengaturan/pages/PengaturanTagihanPage"),
      ),
    ),
  },
  {
    path: ROUTES.PENGATURAN.ATURAN_AKADEMIK,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/pengaturan/pages/PengaturanAturanAkademikPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.PENGATURAN.DETAIL_ATURAN_AKADEMIK,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/pengaturan/pages/DetailPengaturanAturanAkademikPage"
          ),
      ),
    ),
  },
  {
    path: `${ROUTES.PENGATURAN.DETAIL_ATURAN_AKADEMIK}/:id`,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/pengaturan/pages/DetailPengaturanAturanAkademikPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.PENGATURAN.JENIS_TAGIHAN,
    element: withSuspense(
      lazy(
        () =>
          import("../../features/pengaturan/pages/PengaturanJenisTagihanPage"),
      ),
    ),
  },
  {
    path: ROUTES.PENGATURAN.PERIODE_PEMBAYARAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/pengaturan/pages/PengaturanPeriodePembayaranPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.PENGATURAN.SETTING_APLIKASI,
    element: withSuspense(
      lazy(
        () => import("../../features/pengaturan/pages/PengaturanAplikasiPage"),
      ),
    ),
  },
  // Laporan Routes
  {
    path: ROUTES.LAPORAN.TAGIHAN.LAPORAN_TAGIHAN,
    element: withSuspense(
      lazy(
        () => import("../../features/laporan/tagihan/pages/LaporanTagihanPage"),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.TAGIHAN.LAPORAN_REKAP_TAGIHAN,
    element: withSuspense(
      lazy(
        () =>
          import("../../features/laporan/tagihan/pages/LaporanRekapTagihanPage"),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.TAGIHAN.TAGIHAN_PERWALIAN,
    element: withSuspense(
      lazy(
        () =>
          import("../../features/laporan/tagihan/pages/TagihanPerwalianPage"),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.TAGIHAN.PIVOT_TAGIHAN,
    element: withSuspense(
      lazy(
        () =>
          import("../../features/laporan/tagihan/pages/LaporanPivotTagihanPage"),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.PEMBAYARAN.LAPORAN_PEMBAYARAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/pembayaran/pages/LaporanPembayaranPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.PEMBAYARAN.LAPORAN_REKAP_PEMBAYARAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/pembayaran/pages/LaporanRekapPembayaranPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.PEMBAYARAN.PEMBAYARAN_PER_MAHASISWA,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/pembayaran/pages/PembayaranPerMahasiswaPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.PEMBAYARAN.DISTRIBUSI_PEMBAYARAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/pembayaran/pages/DistribusiPembayaranPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.PEMBAYARAN.DISTRIBUSI_JENIS_TAGIHAN_PER_TANGGAL,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/pembayaran/pages/DistribusiJenisTagihanPerTanggalPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.PEMBAYARAN.DISTRIBUSI_PEMBAYARAN_PER_TANGGAL,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/pembayaran/pages/DistribusiPembayaranPerTanggalPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.PEMBAYARAN.PIVOT_PEMBAYARAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/pembayaran/pages/PivotPembayaranPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.UKT_MAHASISWA.LAPORAN_PENERIMA_UKT,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/ukt_mahasiswa/pages/LaporanPenerimaUktPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.UKT_MAHASISWA.LAPORAN_TARIF_UKT,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/ukt_mahasiswa/pages/LaporanTarifUktPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.UKT_MAHASISWA.LAPORAN_TARIF,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/ukt_mahasiswa/pages/LaporanTarifTagihanPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.DEPOSIT.LAPORAN_DEPOSIT,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/deposit/pages/LaporanDepositPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.DEPOSIT.LAPORAN_REKAP_DEPOSIT,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/deposit/pages/LaporanRekapDepositPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.POTONGAN.LAPORAN_PENERIMA_POTONGAN,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/potongan/pages/LaporanPenerimaPotonganPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.POTONGAN.REKAP_POTONGAN_BEASISWA,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/potongan/pages/RekapPotonganBeasiswaPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.MANUAL.CETAK_LAPORAN_MANUAL,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/manual/pages/CetakLaporanManualPage"
          ),
      ),
    ),
  },
  {
    path: ROUTES.LAPORAN.MONITORING_KEUANGAN.LAPORAN_MAHASISWA_TERCEKAL,
    element: withSuspense(
      lazy(
        () =>
          import(
            "../../features/laporan/monitoring_keuangan/pages/LaporanMahasiswaTercekalPage"
          ),
      ),
    ),
  },
];

// Wrap semua route terproteksi dengan ProtectedRoute & role sesuai MenuData.ts
export const routeConfig: RouteObject[] = rawRouteConfig.map((route) => {
  if (!route.path || PUBLIC_PATHS.has(route.path) || !route.element) {
    return route;
  }

  const isAllRolesRoute =
    route.path === ROUTES.DASHBOARD ||
    route.path === ROUTES.PROFILE ||
    route.path.startsWith("/laporan");

  return {
    ...route,
    element: (
      <ProtectedRoute
        requiredRole={isAllRolesRoute ? ALL_ROLES : [Roles.SUPER_ADMIN]}
      >
        {route.element}
      </ProtectedRoute>
    ),
  };
});


