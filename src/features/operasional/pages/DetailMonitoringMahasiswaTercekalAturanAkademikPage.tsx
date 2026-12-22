import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { IoMdArrowBack, IoMdPrint } from "react-icons/io";
import IconButton from "../../../components/button/IconButton";
import InformationCard, { type FieldItem } from "../../../components/card/InformationCard";
import ListTable, { type Column } from "../../../components/tables/ListTable";
import { ROUTES } from "../../../common/routes/routes";
import operasionalApi from "../services/operasional.api";
import { getStatusKuliahBadgeClass } from "../utils/statusBadgeColor";

export interface MahasiswaTercekalItem {
  id: string;
  kodeProdi?: string;
  nim: string;
  nama: string;
  status: string;
  sks: number;
  jenisTagihan: string;
}

export default function DetailMonitoringMahasiswaTercekalAturanAkademikPage() {
  document.title = "Detail Monitoring Mahasiswa Tercekal Aturan Akademik";
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Ambil data item prodi & filters dari state navigasi atau query param
  const stateItem = location.state?.item;
  const stateFilters = location.state?.filters;
  const paramId = searchParams.get("id");

  // Metadata detail prodi & filter
  const detail = useMemo(() => {
    if (stateItem) {
      return {
        id: stateItem.id || "1",
        kodeProdi: stateItem.kodeProdi || "86131",
        namaProgram: stateItem.namaProgram || "S2 - Pendidikan Agama Islam (S2)",
        angkatan: stateItem.angkatan || "2026 Ganjil",
        periodeAkademik:
          stateFilters?.periodeAkademik && stateFilters.periodeAkademik !== "-- Semua --"
            ? stateFilters.periodeAkademik
            : stateItem.periodeAkademik || stateFilters?.periodeAkademik || "-- Semua --",
        aturanAkademik: stateFilters?.aturanAkademik || stateItem.aturanAkademik || "KHS - Melihat KHS",
        jumlahTercekal: stateItem.jumlahMahasiswaTercekal ?? 0,
      };
    }

    if (paramId === "2") {
      return {
        id: "2",
        kodeProdi: "55201",
        namaProgram: "S1 - Teknik Informatika",
        angkatan: "2026 Ganjil",
        periodeAkademik: "-- Semua --",
        aturanAkademik: "KHS - Melihat KHS",
        jumlahTercekal: 3,
      };
    }

    // Default data sesuai contoh referensi (S2 - Pendidikan Agama Islam)
    return {
      id: "1",
      kodeProdi: "86131",
      namaProgram: "S2 - Pendidikan Agama Islam (S2)",
      angkatan: "2026 Ganjil",
      periodeAkademik: "-- Semua --",
      aturanAkademik: "KHS - Melihat KHS",
      jumlahTercekal: 0,
    };
  }, [stateItem, stateFilters, paramId]);

  // State data mahasiswa tercekal
  const [studentList, setStudentList] = useState<MahasiswaTercekalItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchStudentList = useCallback(async (retryCount = 0) => {
    setLoading(true);
    try {
      const response = await operasionalApi.getDetailMonitoringMahasiswaTercekal({
        kodeProdi: detail.kodeProdi,
      });
      const list = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
        ? response.data
        : Array.isArray((response as any)?.data?.data)
        ? (response as any).data.data
        : [];

      setStudentList(list);
    } catch (err) {
      console.error("Gagal memuat mahasiswa tercekal:", err);
      if (retryCount < 2) {
        setTimeout(() => fetchStudentList(retryCount + 1), 800);
      }
    } finally {
      setLoading(false);
    }
  }, [detail.kodeProdi]);

  useEffect(() => {
    fetchStudentList();
  }, [fetchStudentList]);

  // Field untuk InformationCard
  const infoFields: FieldItem[] = [
    {
      label: "Program Studi",
      value: detail.namaProgram,
      position: "left",
    },
    {
      label: "Periode Akademik",
      value: detail.periodeAkademik,
      position: "left",
    },
    {
      label: "Aturan Akademik",
      value: detail.aturanAkademik,
      position: "right",
    },
    {
      label: "Angkatan",
      value: detail.angkatan,
      position: "right",
    },
  ];

  const handlePrint = () => {
    navigate(ROUTES.LAPORAN.MONITORING_KEUANGAN.LAPORAN_MAHASISWA_TERCEKAL);
  };

  const columns: Column<MahasiswaTercekalItem>[] = [
    {
      key: "no",
      header: "No",
      className: "text-center text-gray-700",
      width: "48px",
      render: (_item, index) => index + 1,
    },
    {
      key: "nim",
      header: "NIM",
      sortable: true,
      className: "text-center font-medium text-gray-800",
      width: "160px",
    },
    {
      key: "nama",
      header: "Nama Mahasiswa",
      sortable: true,
      className: "text-left text-gray-800",
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      className: "text-center",
      width: "128px",
      render: (item) => (
        <span
          className={`px-2.5 py-0.5 rounded text-xs font-medium ${getStatusKuliahBadgeClass(item.status)}`}
        >
          {item.status}
        </span>
      ),
    },
    {
      key: "sks",
      header: "SKS",
      sortable: true,
      className: "text-center text-gray-700",
      width: "96px",
    },
    {
      key: "jenisTagihan",
      header: "Jenis Tagihan",
      sortable: true,
      className: "text-left text-gray-800",
    },
  ];

  return (
    <div className="w-full">
      {/* Judul Halaman */}
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-xl sm:text-2xl font-medium text-gray-800">
          Detail Monitoring Mahasiswa Tercekal Aturan Akademik
        </h1>
      </div>

      {/* Card Utama */}
      <div className="bg-white rounded-md shadow-md border-t-2 border-t-green-800 p-4 sm:p-5 mb-8">
        {/* Header Action Buttons (Kembali ke Daftar & Cetak) */}
        <div className="flex justify-end items-center gap-2 mb-4">
          <IconButton
            icon={<IoMdArrowBack size={16} />}
            text="Kembali ke Daftar"
            variant="info"
            responsive={false}
            onClick={() => navigate(-1)}
          />
          <IconButton
            icon={<IoMdPrint size={16} />}
            text="Cetak"
            variant="info"
            responsive={false}
            onClick={handlePrint}
          />
        </div>

        {/* Informasi Aturan & Program Studi */}
        <div className="mb-5">
          <InformationCard
            fields={infoFields}
            bgColorClass="bg-blue-50"
            borderColorClass="border-blue-300"
            labelColorClass="text-blue-700"
            className="rounded-sm text-[13px]"
          />
        </div>

        {/* Tabel Mahasiswa Tercekal */}
        <ListTable
          data={studentList}
          columns={columns}
          rowKey={(item) => item.id}
          initialSortColumn="nim"
          pageSize={10}
          pageSizeOptions={[10, 25, 50, 100]}
          selectable={false}
          className="w-full text-xs"
          headerClassName="text-xs"
          loading={loading}
          emptyMessage="Tidak ada data mahasiswa tercekal"
        />
      </div>
    </div>
  );
}
