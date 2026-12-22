import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { IoMdArrowBack, IoMdPrint } from "react-icons/io";
import IconButton from "../../../components/button/IconButton";
import InformationCard, { type FieldItem } from "../../../components/card/InformationCard";
import ListTable, { type Column } from "../../../components/tables/ListTable";
import { ROUTES } from "../../../common/routes/routes";
import operasionalApi from "../services/operasional.api";
import { getStatusKuliahBadgeClass } from "../utils/statusBadgeColor";

export interface MahasiswaUktItem {
  id: string;
  nim: string;
  nama: string;
  kelompokUkt: string;
  nominalUkt: string;
  status: string;
}

export default function DetailMonitoringUktPage() {
  document.title = "Detail Monitoring UKT";
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Ambil state navigasi atau query param
  const stateItem = location.state?.item;
  const stateFilters = location.state?.filters;
  const paramId = searchParams.get("id");

  // Metadata detail
  const detail = useMemo(() => {
    if (stateItem) {
      return {
        id: stateItem.id || "1",
        programStudi: stateItem.programStudi || "S1 - Teknik Informatika",
        kelompokUkt: stateItem.kelompokUkt || "Kelompok UKT 1",
        kuota: stateItem.kuota ?? 50,
        penerima: stateItem.penerima ?? 45,
        periodeMasuk: stateFilters?.periodeMasuk || "2025 Genap",
        gelombang: stateFilters?.gelombang || "Gelombang 1",
        sistemKuliah: stateFilters?.sistemKuliah || "Reguler Sore",
        jalurPendaftaran:
          stateFilters?.jalurPendaftaran || "-- Semua Jalur Pendaftaran --",
      };
    }

    if (paramId === "2") {
      return {
        id: "2",
        programStudi: "S1 - Teknik Informatika",
        kelompokUkt: "Kelompok UKT 2",
        kuota: 40,
        penerima: 35,
        periodeMasuk: "2025 Genap",
        gelombang: "Gelombang 1",
        sistemKuliah: "Reguler Sore",
        jalurPendaftaran: "-- Semua Jalur Pendaftaran --",
      };
    }

    // Default data sesuai gambar referensi
    return {
      id: "1",
      programStudi: "S1 - Teknik Informatika",
      kelompokUkt: "Kelompok UKT 1",
      kuota: 50,
      penerima: 45,
      periodeMasuk: "2025 Genap",
      gelombang: "Gelombang 1",
      sistemKuliah: "Reguler Sore",
      jalurPendaftaran: "-- Semua Jalur Pendaftaran --",
    };
  }, [stateItem, stateFilters, paramId]);

  // State data mahasiswa penerima UKT
  const [studentList, setStudentList] = useState<MahasiswaUktItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchStudentList = useCallback(async (retryCount = 0) => {
    setLoading(true);
    try {
      const response = await operasionalApi.getDetailMonitoringUkt({
        kelompokUkt: detail.kelompokUkt,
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
      console.error("Gagal memuat detail monitoring UKT:", err);
      if (retryCount < 2) {
        setTimeout(() => fetchStudentList(retryCount + 1), 800);
      }
    } finally {
      setLoading(false);
    }
  }, [detail.kelompokUkt]);

  useEffect(() => {
    fetchStudentList();
  }, [fetchStudentList]);

  // Field InformationCard
  const infoFields: FieldItem[] = [
    {
      label: "Program Studi",
      value: detail.programStudi,
      position: "left",
    },
    {
      label: "Periode Masuk",
      value: detail.periodeMasuk,
      position: "left",
    },
    {
      label: "Sistem Kuliah",
      value: detail.sistemKuliah,
      position: "left",
    },
    {
      label: "Gelombang",
      value: detail.gelombang,
      position: "left",
    },
    {
      label: "Kelompok UKT",
      value: detail.kelompokUkt,
      position: "right",
    },
    {
      label: "Jalur Pendaftaran",
      value: detail.jalurPendaftaran,
      position: "right",
    },
    {
      label: "Kuota",
      value: `${detail.kuota} Mahasiswa`,
      position: "right",
    },
    {
      label: "Penerima",
      value: `${detail.penerima} Mahasiswa`,
      position: "right",
    },
  ];

  const handlePrint = () => {
    navigate(ROUTES.LAPORAN.UKT_MAHASISWA.LAPORAN_PENERIMA_UKT);
  };

  const columns: Column<MahasiswaUktItem>[] = [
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
      key: "kelompokUkt",
      header: "Kelompok UKT",
      sortable: true,
      className: "text-center font-medium text-gray-700",
      width: "144px",
    },
    {
      key: "nominalUkt",
      header: "Nominal UKT",
      sortable: true,
      className: "text-right font-medium text-gray-800",
      width: "144px",
    },
    {
      key: "status",
      header: "Status Mahasiswa",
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
  ];

  return (
    <div className="w-full">
      {/* Judul Halaman */}
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-xl sm:text-2xl font-medium text-gray-800">
          Detail Monitoring UKT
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

        {/* Informasi Monitoring UKT */}
        <div className="mb-5">
          <InformationCard
            fields={infoFields}
            bgColorClass="bg-blue-50"
            borderColorClass="border-blue-300"
            labelColorClass="text-blue-700"
            className="rounded-sm text-[13px]"
          />
        </div>

        {/* Tabel Penerima UKT */}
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
          emptyMessage="Tidak ada data mahasiswa penerima UKT"
        />
      </div>
    </div>
  );
}
