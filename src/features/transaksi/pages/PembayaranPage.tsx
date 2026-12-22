import { useState, useMemo, useEffect, useCallback } from "react";
import { IoMdAdd, IoMdRefresh, IoMdSearch } from "react-icons/io";
import IconButton from "../../../components/button/IconButton";
import FilterDataPembayaranCard, {
  type FilterPembayaranValues,
  defaultFilterPembayaranValues,
} from "../components/FilterDataPembayaranCard";
import { ROUTES } from "../../../common/routes/routes";
import TextField from "../../../components/inputs/TextField";
import Dropdown from "../../../components/inputs/Dropdown";
import PembayaranTable, { type PembayaranData } from "../components/PembayaranTable";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";
import { useNavigate } from "react-router-dom";
import transaksiApi from "../services/transaksi.api";
import { notifyError, notifySuccess } from "../../../common/helpers/toast";

export interface PembayaranItemData extends PembayaranData {
  penerima?: string;
  periodePembayaran?: string;
  angkatan?: string;
  programStudi?: string;
  gelombang?: string;
  jalurPendaftaran?: string;
  sistemKuliah?: string;
}

const buildSearchCategoryOptions = (penerima?: string) => [
  "-- Semua --",
  "Kode Pembayaran",
  penerima === "Pendaftar" ? "ID Pendaftar" : "NIM",
  "Nama",
];

const PERIODE_CODE_MAP: Record<string, string> = {
  "20261": "2026 ganjil",
  "20262": "2026 genap",
  "20251": "2025 ganjil",
  "20252": "2025 genap",
  "20241": "2024 ganjil",
  "20242": "2024 genap",
  "20231": "2023 ganjil",
  "20232": "2023 genap",
};

export default function PembayaranPage() {
  document.title = "Transaksi - Pembayaran";
  const navigate = useNavigate();

  // Filter Card State
  const [activeFilters, setActiveFilters] = useState<FilterPembayaranValues>(
    defaultFilterPembayaranValues
  );
  const [filterKey, setFilterKey] = useState<number>(0);

  // Search Bar State
  const [searchCategory, setSearchCategory] = useState<string>("-- Semua --");
  const [searchInput, setSearchInput] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Data List State dari API JSON
  const [pembayaranList, setPembayaranList] = useState<PembayaranItemData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [cancelTarget, setCancelTarget] = useState<PembayaranData | null>(null);
  const [cancelLoading, setCancelLoading] = useState<boolean>(false);

  // Fetch data dari mock API backend (JSON)
  const fetchPembayaran = useCallback(async () => {
    setLoading(true);
    try {
      const res = await transaksiApi.getPembayaran();
      if (res && res.data && res.data.length > 0) {
        setPembayaranList(res.data);
      } else {
        setPembayaranList([]);
      }
    } catch (err) {
      console.error("Gagal mengambil data pembayaran:", err);
      setPembayaranList([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPembayaran();
  }, [fetchPembayaran]);

  // Handle klik tombol Simpan Filter di Card Filter
  const handleFilterSubmit = (filters: FilterPembayaranValues) => {
    setActiveFilters(filters);
    if (filters.penerima === "Pendaftar" && searchCategory === "NIM") {
      setSearchCategory("ID Pendaftar");
    } else if (filters.penerima !== "Pendaftar" && searchCategory === "ID Pendaftar") {
      setSearchCategory("NIM");
    }
  };

  const searchCategoryOptions = useMemo(
    () => buildSearchCategoryOptions(activeFilters.penerima),
    [activeFilters.penerima]
  );

  const handleConfirmCancelPayment = async () => {
    if (!cancelTarget) return;
    setCancelLoading(true);
    try {
      await transaksiApi.cancelPembayaran(cancelTarget.id).catch(() => {});
      setPembayaranList((prev) =>
        prev.map((item) =>
          item.id === cancelTarget.id ? { ...item, batal: true } : item
        )
      );
      setCancelTarget(null);
      notifySuccess("Pembayaran berhasil dibatalkan");
    } catch {
      notifyError("Gagal membatalkan pembayaran");
    } finally {
      setCancelLoading(false);
    }
  };

  // Handle tombol Refresh / Reset
  const handleRefresh = () => {
    setActiveFilters(defaultFilterPembayaranValues);
    setFilterKey((prev) => prev + 1);
    setSearchCategory("-- Semua --");
    setSearchInput("");
    setSearchQuery("");
    fetchPembayaran();
  };

  const handleSearch = () => {
    setSearchQuery(searchInput);
  };

  // Filter Data (Filter Card + Search)
  const filteredData = useMemo(() => {
    return pembayaranList.filter((item) => {
      // 1. Filter dari Card Atas
      if (
        activeFilters.penerima &&
        activeFilters.penerima !== "-- Semua --" &&
        item.penerima &&
        item.penerima !== activeFilters.penerima
      ) {
        return false;
      }

      if (
        activeFilters.periodePembayaran &&
        activeFilters.periodePembayaran !== "-- Semua --" &&
        activeFilters.periodePembayaran !== "-- Semua Periode --"
      ) {
        const selectedPeriode = activeFilters.periodePembayaran.toLowerCase();
        const itemPeriodeLabel = (
          item.periodePembayaran ||
          PERIODE_CODE_MAP[item.periode] ||
          item.periode ||
          ""
        ).toLowerCase();
        const matchesPeriode =
          itemPeriodeLabel === selectedPeriode ||
          PERIODE_CODE_MAP[item.periode] === selectedPeriode;

        if (!matchesPeriode) {
          return false;
        }
      }

      if (
        activeFilters.metodePembayaran &&
        activeFilters.metodePembayaran !== "-- Semua --" &&
        activeFilters.metodePembayaran !== "-- Semua Metode Pembayaran --"
      ) {
        if (
          !item.metodePembayaran
            ?.toLowerCase()
            .includes(activeFilters.metodePembayaran.toLowerCase())
        ) {
          return false;
        }
      }

      if (
        activeFilters.channel &&
        activeFilters.channel !== "-- Semua --" &&
        activeFilters.channel !== "-- Semua Channel --"
      ) {
        if (
          !item.channel
            ?.toLowerCase()
            .includes(activeFilters.channel.toLowerCase())
        ) {
          return false;
        }
      }

      if (
        activeFilters.angkatan &&
        activeFilters.angkatan !== "-- Semua --" &&
        activeFilters.angkatan !== "-- Semua Angkatan --"
      ) {
        if (
          item.angkatan &&
          !item.angkatan.includes(activeFilters.angkatan.replace(/\D/g, ""))
        ) {
          return false;
        }
      }

      if (
        activeFilters.programStudi &&
        activeFilters.programStudi !== "-- Semua --" &&
        activeFilters.programStudi !== "-- Semua Program Studi --" &&
        activeFilters.programStudi !== "Universitas Ibn Khaldun"
      ) {
        if (
          item.programStudi &&
          !item.programStudi
            .toLowerCase()
            .includes(activeFilters.programStudi.toLowerCase())
        ) {
          return false;
        }
      }

      if (
        activeFilters.gelombang &&
        activeFilters.gelombang !== "-- Semua --" &&
        activeFilters.gelombang !== "-- Semua Gelombang --"
      ) {
        if (item.gelombang && item.gelombang !== activeFilters.gelombang) {
          return false;
        }
      }

      if (
        activeFilters.jalurPendaftaran &&
        activeFilters.jalurPendaftaran !== "-- Semua --" &&
        activeFilters.jalurPendaftaran !== "-- Semua Jalur Pendaftaran --"
      ) {
        if (
          item.jalurPendaftaran &&
          !item.jalurPendaftaran
            .toLowerCase()
            .includes(activeFilters.jalurPendaftaran.toLowerCase())
        ) {
          return false;
        }
      }

      if (
        activeFilters.sistemKuliah &&
        activeFilters.sistemKuliah !== "-- Semua --" &&
        activeFilters.sistemKuliah !== "-- Semua Sistem Kuliah --"
      ) {
        if (
          item.sistemKuliah &&
          !item.sistemKuliah
            .toLowerCase()
            .includes(activeFilters.sistemKuliah.toLowerCase())
        ) {
          return false;
        }
      }

      // 2. Filter dari Pencarian
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        if (searchCategory === "Kode Pembayaran") {
          return item.kodePembayaran?.toLowerCase().includes(q);
        } else if (searchCategory === "NIM" || searchCategory === "ID Pendaftar") {
          return item.nim?.toLowerCase().includes(q);
        } else if (searchCategory === "Nama") {
          return item.nama?.toLowerCase().includes(q);
        } else {
          return (
            item.kodePembayaran?.toLowerCase().includes(q) ||
            item.nim?.toLowerCase().includes(q) ||
            item.nama?.toLowerCase().includes(q) ||
            item.metodePembayaran?.toLowerCase().includes(q) ||
            item.channel?.toLowerCase().includes(q)
          );
        }
      }

      return true;
    });
  }, [pembayaranList, activeFilters, searchQuery, searchCategory]);

  return (
    <>
      {/* Title */}
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-800">Transaksi</h1>
        <p className="text-sm text-gray-500 mb-1">Pembayaran</p>
      </div>

      {/* Top Filter Card (bg-white, font text-sm, tombol Simpan Filter) */}
      <div className="mb-4">
        <FilterDataPembayaranCard
          key={filterKey}
          initialFilters={activeFilters}
          onFilter={handleFilterSubmit}
        />
      </div>

      {/* Table Card (bg-white, green border, search bar & action buttons) */}
      <div className="w-full bg-white shadow-md rounded-md border-t-2 border-t-green-800 p-4 mt-4">
        <div className="flex flex-col lg:flex-row space-y-3 lg:space-y-0 justify-between items-start lg:items-center mb-4">
          {/* Search Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
            <Dropdown
              options={searchCategoryOptions}
              value={searchCategory}
              defaultValue={searchCategory}
              onChange={(val) => setSearchCategory(val)}
              className="w-full sm:w-44 text-xs sm:text-sm"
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
                className="w-full sm:w-80 text-xs"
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

          {/* Action Buttons Right Side */}
          <div className="flex items-center space-x-2">
            <IconButton
              icon={<IoMdAdd className="text-base" />}
              responsive={false}
              text="Tambah"
              variant="success"
              className="text-xs font-medium cursor-pointer"
              onClick={() => {
                navigate(ROUTES.OPERASIONAL.PEMBAYARAN);
              }}
            />
          </div>
        </div>

        {/* Tabel Pembayaran */}
        <div className="mb-4">
          <PembayaranTable
            data={filteredData}
            loading={loading}
            penerima={activeFilters.penerima}
            onView={(item) => {
              navigate(`${ROUTES.TRANSAKSI.DETAIL_PEMBAYARAN}?id=${item.id}`);
            }}
            onCancelPayment={(item) => {
              setCancelTarget(item);
            }}
            onPrint={(item) => {
              window.open(
                `${ROUTES.TRANSAKSI.KWITANSI_PEMBAYARAN}?id=${item.id}`,
                "_blank",
                "noopener,noreferrer",
              );
            }}
          />
        </div>
      </div>

      {/* Modal Konfirmasi Pembatalan Pembayaran */}
      <KonfirmasiModal
        isOpen={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleConfirmCancelPayment}
        title="Konfirmasi"
        message="Apakah anda yakin akan membatalkan pembayaran ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
        loading={cancelLoading}
      />
    </>
  );
}
