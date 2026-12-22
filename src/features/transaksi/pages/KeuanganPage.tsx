import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { IoMdRefresh, IoMdSearch } from "react-icons/io";
import IconButton from "../../../components/button/IconButton";
import Dropdown from "../../../components/inputs/Dropdown";
import TextField from "../../../components/inputs/TextField";
import KeuanganTable from "../components/KeuanganTable";
import transaksiApi, {
  type TransaksiKeuanganData,
} from "../services/transaksi.api";
import { TRANSAKSI_REFERENSI as referensi } from "../constants/transaksiReferensi";

const searchCategories = [
  "-- Semua --",
  "Kode Transaksi",
  "Jenis Transaksi",
  "Periode",
  "Tanggal",
  "ID",
  "Nama",
  "Uraian",
];

const jenisTransaksiOptions = [
  "-- Semua Jenis Transaksi --",
  "DEP - Deposit",
  "PAY - Pembayaran",
  "INV - Tagihan",
];

export default function KeuanganPage() {
  document.title = "Transaksi - Keuangan";

  // Options Periode dengan default "-- Semua Periode --"
  const periodeOptions = useMemo(() => {
    const list = referensi.periode.filter(
      (p) => p !== "-- Semua --" && p !== "-- Semua Periode --",
    );
    return ["-- Semua Periode --", ...list];
  }, []);

  // State Filter Card Atas (Input vs Applied saat klik "Simpan Filter")
  const [selectedPeriode, setSelectedPeriode] =
    useState<string>("-- Semua Periode --");
  const [appliedPeriode, setAppliedPeriode] =
    useState<string>("-- Semua Periode --");

  const [selectedJenisTransaksi, setSelectedJenisTransaksi] =
    useState<string>("-- Semua Jenis Transaksi --");
  const [appliedJenisTransaksi, setAppliedJenisTransaksi] =
    useState<string>("-- Semua Jenis Transaksi --");

  // State Search Bar
  const [searchCategory, setSearchCategory] = useState<string>("-- Semua --");
  const [searchInput, setSearchInput] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Data state dari Mock API
  const [dataList, setDataList] = useState<TransaksiKeuanganData[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch data dari mock API
  const fetchTransaksi = useCallback(async (retryCount = 0) => {
    setLoading(true);
    try {
      const res = await transaksiApi.getTransaksiKeuangan();
      const list = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
        ? res.data
        : Array.isArray((res as any)?.data?.data)
        ? (res as any).data.data
        : [];

      if (list.length > 0) {
        setDataList(list);
      } else if (retryCount < 2) {
        setTimeout(() => fetchTransaksi(retryCount + 1), 600);
      }
    } catch (err) {
      console.error("Gagal memuat transaksi keuangan:", err);
      if (retryCount < 2) {
        setTimeout(() => fetchTransaksi(retryCount + 1), 800);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransaksi();
  }, [fetchTransaksi]);

  // Aksi tombol "Simpan Filter": Terapkan filter yang dipilih
  const handleApplyFilter = () => {
    setAppliedPeriode(selectedPeriode);
    setAppliedJenisTransaksi(selectedJenisTransaksi);
  };

  // Aksi tombol "Refresh": Reset semua filter dan pencarian ke default, lalu muat ulang data
  const handleRefresh = async () => {
    // 1. Reset filter card atas
    setSelectedPeriode("-- Semua Periode --");
    setAppliedPeriode("-- Semua Periode --");
    setSelectedJenisTransaksi("-- Semua Jenis Transaksi --");
    setAppliedJenisTransaksi("-- Semua Jenis Transaksi --");

    // 2. Reset pencarian
    setSearchCategory("-- Semua --");
    setSearchInput("");
    setSearchQuery("");

    // 3. Fetch data baru
    await fetchTransaksi(0);
  };

  // Filter Data gabungan (Applied Periode + Applied Jenis Transaksi + Search)
  const filteredData = useMemo(() => {
    return dataList.filter((item) => {
      // 1. Filter Periode (hanya aktif setelah klik "Simpan Filter")
      if (
        appliedPeriode &&
        appliedPeriode !== "-- Semua Periode --" &&
        appliedPeriode !== "-- Semua --"
      ) {
        const matchesPeriodeNama =
          item.periodeNama?.toLowerCase() === appliedPeriode.toLowerCase();
        const matchesPeriodeCode =
          item.periode?.toLowerCase() === appliedPeriode.toLowerCase();

        // Pemeriksaan padanan kode periode (contoh: "2024 Genap" <-> "20242")
        const isEquivalent =
          (appliedPeriode.includes("2024") &&
            appliedPeriode.includes("Genap") &&
            item.periode === "20242") ||
          (appliedPeriode.includes("2024") &&
            appliedPeriode.includes("Ganjil") &&
            item.periode === "20241") ||
          (appliedPeriode.includes("2025") &&
            appliedPeriode.includes("Genap") &&
            item.periode === "20252") ||
          (appliedPeriode.includes("2025") &&
            appliedPeriode.includes("Ganjil") &&
            item.periode === "20251") ||
          (appliedPeriode.includes("2026") &&
            appliedPeriode.includes("Genap") &&
            item.periode === "20262") ||
          (appliedPeriode.includes("2026") &&
            appliedPeriode.includes("Ganjil") &&
            item.periode === "20261");

        if (!matchesPeriodeNama && !matchesPeriodeCode && !isEquivalent) {
          return false;
        }
      }

      // 2. Filter Jenis Transaksi (hanya aktif setelah klik "Simpan Filter")
      if (
        appliedJenisTransaksi &&
        appliedJenisTransaksi !== "-- Semua Jenis Transaksi --" &&
        appliedJenisTransaksi !== "-- Semua --"
      ) {
        const prefix = appliedJenisTransaksi.split(" ")[0].toUpperCase();
        if (item.jenisTransaksi?.toUpperCase() !== prefix) {
          return false;
        }
      }

      // 3. Filter Search
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        if (searchCategory === "Kode Transaksi") {
          return item.kodeTransaksi?.toLowerCase().includes(q);
        } else if (searchCategory === "Jenis Transaksi") {
          return item.jenisTransaksi?.toLowerCase().includes(q);
        } else if (searchCategory === "Periode") {
          return (
            item.periode?.toLowerCase().includes(q) ||
            item.periodeNama?.toLowerCase().includes(q)
          );
        } else if (searchCategory === "Tanggal") {
          return item.tanggal?.toLowerCase().includes(q);
        } else if (
          searchCategory === "ID / NIM" ||
          searchCategory === "NIM" ||
          searchCategory === "ID"
        ) {
          return item.idPengguna?.toLowerCase().includes(q);
        } else if (searchCategory === "Nama") {
          return item.nama?.toLowerCase().includes(q);
        } else if (searchCategory === "Uraian") {
          return item.uraian?.toLowerCase().includes(q);
        } else {
          return (
            item.kodeTransaksi?.toLowerCase().includes(q) ||
            item.idPengguna?.toLowerCase().includes(q) ||
            item.nama?.toLowerCase().includes(q) ||
            item.uraian?.toLowerCase().includes(q) ||
            item.jenisTransaksi?.toLowerCase().includes(q) ||
            item.periode?.toLowerCase().includes(q) ||
            item.tanggal?.toLowerCase().includes(q)
          );
        }
      }

      return true;
    });
  }, [
    dataList,
    appliedPeriode,
    appliedJenisTransaksi,
    searchQuery,
    searchCategory,
  ]);

  const handleSearch = () => {
    setSearchQuery(searchInput);
  };

  // Filter langsung diterapkan saat nilai berubah (tanpa tombol "Simpan Filter")
  const lastApplied_handleApplyFilter = useRef(
    JSON.stringify([selectedPeriode, selectedJenisTransaksi]),
  );
  useEffect(() => {
    const next = JSON.stringify([selectedPeriode, selectedJenisTransaksi]);
    if (next === lastApplied_handleApplyFilter.current) return;
    lastApplied_handleApplyFilter.current = next;
    handleApplyFilter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPeriode, selectedJenisTransaksi]);

  return (
    <>
      {/* Title */}
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-800">Transaksi</h1>
        <p className="text-sm text-gray-500 mb-1">Keuangan</p>
      </div>
      <div className="w-full bg-white shadow-md rounded-md border-t-2 border-t-green-800 p-4 mb-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex-1 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <label className="text-xs font-semibold text-blue-700 whitespace-nowrap sm:w-28">
              Periode
            </label>
            <Dropdown
              options={periodeOptions}
              value={selectedPeriode}
              defaultValue={selectedPeriode}
              onChange={(val) => setSelectedPeriode(val)}
              className="w-full sm:flex-1 text-xs sm:text-sm"
            />
          </div>

          <div className="flex-1 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <label className="text-xs font-semibold text-blue-700 whitespace-nowrap sm:w-36">
              Jenis Transaksi
            </label>
            <Dropdown
              options={jenisTransaksiOptions}
              value={selectedJenisTransaksi}
              defaultValue={selectedJenisTransaksi}
              onChange={(val) => setSelectedJenisTransaksi(val)}
              className="w-full sm:flex-1 text-xs sm:text-sm"
            />
          </div>
        </div>
      </div>

      {/* Table Card (bg-white, green border, search bar & refresh) */}
      <div className="w-full bg-white shadow-md rounded-md border-t-2 border-t-green-800 p-4 mt-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
            <Dropdown
              options={searchCategories}
              value={searchCategory}
              defaultValue={searchCategory}
              onChange={(val) => setSearchCategory(val)}
              className="text-xs sm:text-sm w-full sm:w-44"
            />
            <div className="flex items-center">
              <TextField
                placeholder="Cari Transaksi"
                value={searchInput}
                onChange={(val) => {
                  setSearchInput(val);
                  if (!val) setSearchQuery("");
                }}
                onEnter={handleSearch}
                className="w-full sm:w-72 text-xs"
                inputClassName="h-[34px] rounded-l rounded-r-none border-r-0"
              />
              <IconButton
                icon={<IoMdSearch size={18} />}
                variant="success"
                className="rounded-none"
                onClick={handleSearch}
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
                onClick={handleRefresh}
                title="Reset & Refresh Data"
              />
            </div>
          </div>
        </div>

        <div className="mb-4">
          <KeuanganTable data={filteredData} loading={loading} />
        </div>
      </div>
    </>
  );
}
