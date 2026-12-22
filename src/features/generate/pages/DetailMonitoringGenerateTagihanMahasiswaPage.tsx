import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { IoMdSearch, IoMdRefresh } from "react-icons/io";
import Dropdown from "../../../components/inputs/Dropdown";
import TextField from "../../../components/inputs/TextField";
import IconButton from "../../../components/button/IconButton";
import ListTable, { type Column } from "../../../components/tables/ListTable";
import generateApi, {
  type DetailMonitoringGenerateTagihanItem,
} from "../services/generate.api";
import {
  GENERATE_REFERENSI,
  resolveGenerateUnitOption,
} from "../constants/generateReferensi";

export default function DetailMonitoringGenerateTagihanMahasiswaPage() {
  document.title = "Detail Monitoring Generate Tagihan Mahasiswa";
  const location = useLocation();

  // Ambil metadata dari state navigasi jika ada
  const stateItem = location.state?.item;
  const initialFrekuensi = location.state?.frekuensi || "Tiap Transaksi";
  const initialPeriodeTagihan =
    location.state?.periodeTagihan && location.state.periodeTagihan !== "2025 Genap"
      ? location.state.periodeTagihan
      : "-- Semua --";

  const defaultFilters = useMemo(
    () => ({
      periodeTagihan: initialPeriodeTagihan,
      periodeMasuk: "-- Semua Periode Masuk --",
      gelombang: "-- Semua Gelombang --",
      jalur: "-- Semua Jalur Pendaftaran --",
      sistemKuliah: "-- Semua Sistem Kuliah --",
      unit: resolveGenerateUnitOption(stateItem?.name),
      frekuensi: initialFrekuensi,
      status: "-- Semua --",
    }),
    [initialPeriodeTagihan, initialFrekuensi, stateItem?.name],
  );

  // Filter input form state (tidak langsung memicu fetch sebelum tombol Simpan Filter diklik)
  const [filterForm, setFilterForm] = useState(defaultFilters);

  // State filter yang aktif diterapkan untuk query/fetch data
  const [appliedFilters, setAppliedFilters] = useState(filterForm);

  // Search state
  const [searchCategory, setSearchCategory] = useState("-- Semua --");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [appliedKeyword, setAppliedKeyword] = useState("");

  // Data list & loading
  const [dataList, setDataList] = useState<DetailMonitoringGenerateTagihanItem[]>([]);
  const [loading, setLoading] = useState(false);

  // Options dropdown filter dari generateReferensi
  const periodeTagihanOptions = ["-- Semua --", ...GENERATE_REFERENSI.periodeTagihan];
  const periodeMasukOptions = GENERATE_REFERENSI.periodeMasukMahasiswa;
  const gelombangOptions = GENERATE_REFERENSI.gelombang;
  const jalurOptions = GENERATE_REFERENSI.jalurPendaftaran;
  const sistemKuliahOptions = GENERATE_REFERENSI.sistemKuliah;
  const unitOptions = GENERATE_REFERENSI.unitDetailOptions;
  const frekuensiOptions = GENERATE_REFERENSI.frekuensi;
  const statusOptions = GENERATE_REFERENSI.statusMahasiswa;
  const searchCategoryOptions = [
    "-- Semua --",
    "NIM",
    "Nama",
    "Unit",
    "Jenis Akun",
  ];

  const handleFilterChange = (key: string, value: string) => {
    setFilterForm((prev: any) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSaveFilter = () => {
    setAppliedFilters(filterForm);
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await generateApi.getDetailMonitoringGenerateTagihanMahasiswa({
        unit: appliedFilters.unit,
        status: appliedFilters.status,
        frekuensi: appliedFilters.frekuensi,
        periodeTagihan: appliedFilters.periodeTagihan,
        periodeMasuk: appliedFilters.periodeMasuk,
        gelombang: appliedFilters.gelombang,
        jalur: appliedFilters.jalur,
        sistemKuliah: appliedFilters.sistemKuliah,
        q: appliedKeyword,
      });

      const list = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
        ? response.data
        : Array.isArray((response as any)?.data?.data)
        ? (response as any).data.data
        : [];

      setDataList(list);
    } catch (err) {
      console.error("Gagal memuat detail monitoring generate tagihan:", err);
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, appliedKeyword]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSearchSubmit = () => {
    setAppliedKeyword(searchKeyword.trim());
  };

  const handleResetSearch = () => {
    setSearchKeyword("");
    setAppliedKeyword("");
    setSearchCategory("-- Semua --");
    setFilterForm(defaultFilters);
    setAppliedFilters(defaultFilters);
  };

  // Format currency IDR
  const formatRupiah = (val: number) => {
    if (!val || val === 0) return "0,00";
    return Number(val).toLocaleString("id-ID", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // Filter client-side berdasarkan kategori pencarian
  const filteredData = useMemo(() => {
    if (!appliedKeyword) return dataList;
    const kw = appliedKeyword.toLowerCase();
    return dataList.filter((item) => {
      if (searchCategory === "NIM") return item.nim.toLowerCase().includes(kw);
      if (searchCategory === "Nama") return item.nama.toLowerCase().includes(kw);
      if (searchCategory === "Unit") return item.unit.toLowerCase().includes(kw);
      if (searchCategory === "Jenis Akun")
        return item.jenisAkun.toLowerCase().includes(kw);
      return (
        item.nim.toLowerCase().includes(kw) ||
        item.nama.toLowerCase().includes(kw) ||
        item.unit.toLowerCase().includes(kw) ||
        item.jenisAkun.toLowerCase().includes(kw)
      );
    });
  }, [dataList, appliedKeyword, searchCategory]);

  // Definisi kolom ListTable sesuai standar UIKA & Gambar 4
  const columns: Column<DetailMonitoringGenerateTagihanItem>[] = useMemo(
    () => [
      {
        key: "nim",
        header: "NIM",
        sortable: true,
        className: "text-xs",
        headerClassName: "text-xs",
        render: (item) => <span className="text-xs text-gray-800">{item.nim}</span>,
      },
      {
        key: "nama",
        header: "Nama",
        sortable: true,
        className: "text-xs",
        headerClassName: "text-xs",
        render: (item) => <span className="text-xs text-gray-900">{item.nama}</span>,
      },
      {
        key: "periodeMasuk",
        header: "Periode Masuk",
        sortable: true,
        className: "text-xs",
        headerClassName: "text-xs",
        render: (item) => <span className="text-xs">{item.periodeMasuk}</span>,
      },
      {
        key: "unit",
        header: "Unit",
        sortable: true,
        className: "text-xs",
        headerClassName: "text-xs",
        render: (item) => <span className="text-xs">{item.unit}</span>,
      },
      {
        key: "status",
        header: "Status",
        sortable: true,
        className: "text-xs text-center",
        headerClassName: "text-xs text-center",
        render: (item) => (
          <span
            className={`inline-block px-2 py-0.5 rounded text-[10px] font-medium ${
              item.status === "A"
                ? "bg-emerald-100 text-emerald-800"
                : "bg-rose-100 text-rose-800"
            }`}
          >
            {item.status}
          </span>
        ),
      },
      {
        key: "sks",
        header: "SKS",
        sortable: true,
        className: "text-center text-xs",
        headerClassName: "text-center text-xs",
        render: (item) => <span className="text-xs">{item.sks}</span>,
      },
      {
        key: "jenisAkun",
        header: "Jenis Akun",
        sortable: true,
        className: "text-xs",
        headerClassName: "text-xs",
        render: (item) => <span className="text-xs">{item.jenisAkun}</span>,
      },
      {
        key: "nominalTarif",
        header: "Nominal Tarif",
        sortable: true,
        className: "text-right text-xs",
        headerClassName: "text-right text-xs",
        render: (item) => <span className="text-xs">{formatRupiah(item.nominalTarif)}</span>,
      },
      {
        key: "nominalPotongan",
        header: "Nominal Potongan",
        sortable: true,
        className: "text-right text-xs",
        headerClassName: "text-right text-xs",
        render: (item) => <span className="text-xs">{formatRupiah(item.nominalPotongan)}</span>,
      },
      {
        key: "nominalSekarang",
        header: "Nominal Sekarang",
        sortable: true,
        className: "text-right text-xs",
        headerClassName: "text-right text-xs",
        render: (item) => (
          <span className="text-xs font-medium text-gray-900">
            {formatRupiah(item.nominalSekarang)}
          </span>
        ),
      },
      {
        key: "cicilanKe",
        header: "Cicilan Ke",
        sortable: true,
        className: "text-center text-xs",
        headerClassName: "text-center text-xs",
        render: (item) => <span className="text-xs">{item.cicilanKe}</span>,
      },
    ],
    [],
  );

  // Filter langsung diterapkan saat nilai berubah (tanpa tombol "Simpan Filter")
  const lastApplied_handleSaveFilter = useRef(JSON.stringify(filterForm));
  useEffect(() => {
    const next = JSON.stringify(filterForm);
    if (next === lastApplied_handleSaveFilter.current) return;
    lastApplied_handleSaveFilter.current = next;
    handleSaveFilter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterForm]);

  return (
    <>
      {/* Header Halaman (tanpa tombol arrow sesuai permintaan) */}
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-900">
          Detail Monitoring Generate Tagihan Mahasiswa
        </h1>
      </div>

      {/* Filter Card Atas (gap-y standar dan rapat) */}
      <div className="border-t-2 border-t-green-800 bg-white rounded-md shadow-md p-5 text-xs">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
          {/* Kolom Kiri 1 */}
          <div className="flex items-center">
            <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
              Periode Tagihan
            </label>
            <Dropdown
              options={periodeTagihanOptions}
              value={filterForm.periodeTagihan}
              onChange={(value) => handleFilterChange("periodeTagihan", value)}
              className="w-full"
            />
          </div>

          {/* Kolom Kanan 1 */}
          <div className="flex items-center">
            <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
              Periode Masuk
            </label>
            <Dropdown
              options={periodeMasukOptions}
              value={filterForm.periodeMasuk}
              onChange={(value) => handleFilterChange("periodeMasuk", value)}
              className="w-full"
            />
          </div>

          {/* Kolom Kiri 2 */}
          <div className="flex items-center">
            <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
              Gelombang
            </label>
            <Dropdown
              options={gelombangOptions}
              value={filterForm.gelombang}
              onChange={(value) => handleFilterChange("gelombang", value)}
              className="w-full"
            />
          </div>

          {/* Kolom Kanan 2 */}
          <div className="flex items-center">
            <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
              Jalur
            </label>
            <Dropdown
              options={jalurOptions}
              value={filterForm.jalur}
              onChange={(value) => handleFilterChange("jalur", value)}
              className="w-full"
            />
          </div>

          {/* Kolom Kiri 3 */}
          <div className="flex items-center">
            <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
              Sistem Kuliah
            </label>
            <Dropdown
              options={sistemKuliahOptions}
              value={filterForm.sistemKuliah}
              onChange={(value) => handleFilterChange("sistemKuliah", value)}
              className="w-full"
            />
          </div>

          {/* Kolom Kanan 3 */}
          <div className="flex items-center">
            <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
              Unit
            </label>
            <Dropdown
              options={unitOptions}
              value={filterForm.unit}
              onChange={(value) => handleFilterChange("unit", value)}
              className="w-full"
            />
          </div>

          {/* Kolom Kiri 4 */}
          <div className="flex items-center">
            <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
              Frekuensi
            </label>
            <Dropdown
              options={frekuensiOptions}
              value={filterForm.frekuensi}
              onChange={(value) => handleFilterChange("frekuensi", value)}
              className="w-full"
            />
          </div>

          {/* Kolom Kanan 4 */}
          <div className="flex items-center">
            <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
              Status
            </label>
            <Dropdown
              options={statusOptions}
              value={filterForm.status}
              onChange={(value) => handleFilterChange("status", value)}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Wrapper Tabel Bawah */}
      <div className="border-t-2 border-t-green-800 bg-white rounded-md shadow-md p-4 mt-4">
        {/* Baris Pencarian & Filter Cepat persis sesuai Gambar 3 */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mb-4">
          <Dropdown
            options={searchCategoryOptions}
            defaultValue={searchCategory}
            value={searchCategory}
            onChange={(val) => setSearchCategory(val)}
            className="w-full sm:w-44 text-xs"
          />
          <div className="flex items-center">
            <TextField
              placeholder="Cari Transaksi"
              value={searchKeyword}
              onChange={(val) => {
                setSearchKeyword(val);
                if (!val) setAppliedKeyword("");
              }}
              onEnter={handleSearchSubmit}
              className="w-full sm:w-80 text-xs"
              inputClassName="h-[34px] rounded-l rounded-r-none border-r-0"
            />
            <IconButton
              icon={<IoMdSearch size={18} />}
              variant="success"
              className="rounded-none"
              onClick={handleSearchSubmit}
              title="Cari"
            />
            <IconButton
              icon={
                <IoMdRefresh
                  size={18}
                  className={loading ? "animate-spin" : ""}
                />
              }
              variant="primary"
              className="rounded-l-none rounded-r"
              onClick={handleResetSearch}
              title="Reset & Refresh Data"
            />
          </div>
        </div>

        {/* Tabel Data menggunakan ListTable dengan font-size standar text-xs */}
        <ListTable<DetailMonitoringGenerateTagihanItem>
          data={filteredData}
          columns={columns}
          rowKey={(item) => item.id}
          pageSize={10}
          pageSizeOptions={[10, 25, 50, 100]}
          className="w-full text-xs bg-white"
          headerClassName="bg-navy text-white text-xs font-semibold"
          emptyMessage="Data kosong"
          loading={loading}
        />
      </div>
    </>
  );
}
