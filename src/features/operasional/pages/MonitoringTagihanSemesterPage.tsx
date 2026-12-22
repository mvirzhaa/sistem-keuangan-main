import { useState, useMemo, useEffect, useCallback } from "react";
import operasionalApi from "../services/operasional.api";
import { notifySuccess } from "../../../common/helpers/toast";
import { IoMdRefresh, IoMdSearch } from "react-icons/io";
import { FaBan, FaUndo } from "react-icons/fa";
import IconButton from "../../../components/button/IconButton";
import Dropdown from "../../../components/inputs/Dropdown";
import TextField from "../../../components/inputs/TextField";
import FilterDataMonitoringTagihanSemesterCard, {
  type FilterTagihanSemesterValues,
} from "../components/FilterDataMonitoringTagihanSemesterCard";
import MonitoringTagihanSemesterTable, {
  type MahasiswaSemesterItem,
} from "../components/MonitoringTagihanSemesterTable";
import KonfirmasiCekalModal, {
  type CekalType,
} from "../components/KonfirmasiCekalModal";
import DetailTagihanSemesterModal from "../components/DetailTagihanSemesterModal";
import InformasiFilterModal from "../components/InformasiFilterModal";

export default function MonitoringTagihanSemesterPage() {
  document.title = "Tagihan Semester - Monitoring Tagihan Semester";

  // Data state dari Mock API
  const [dataList, setDataList] = useState<MahasiswaSemesterItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Fetch data dari mock backend JSON
  const fetchTagihanSemester = useCallback(async (retryCount = 0) => {
    setIsLoading(true);
    try {
      const response = await operasionalApi.getMonitoringTagihanSemester();
      const list = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
          ? response.data
          : Array.isArray((response as any)?.data?.data)
            ? (response as any).data.data
            : [];

      if (list.length > 0) {
        setDataList(list);
      } else if (retryCount < 2) {
        setTimeout(() => fetchTagihanSemester(retryCount + 1), 600);
      }
    } catch (err) {
      console.error("Gagal memuat monitoring tagihan semester:", err);
      if (retryCount < 2) {
        setTimeout(() => fetchTagihanSemester(retryCount + 1), 800);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTagihanSemester();
  }, [fetchTagihanSemester]);

  // Filter State
  const [activeFilters, setActiveFilters] =
    useState<FilterTagihanSemesterValues | null>(null);
  const [filterCardKey, setFilterCardKey] = useState(0);

  // Search State
  const searchCategoryOptions = [
    "-- Semua --",
    "Mahasiswa",
    "Program Studi",
    "Status Kuliah",
    "Jenis Tagihan",
    "Status Keuangan",
    "NIM",
    "Angkatan",
  ];

  const [searchCategory, setSearchCategory] = useState("-- Semua --");
  const [searchInput, setSearchInput] = useState("");
  const [activeSearch, setActiveSearch] = useState<{
    category: string;
    term: string;
  }>({
    category: "-- Semua --",
    term: "",
  });

  // Modal States
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [confirmModalType, setConfirmModalType] = useState<CekalType>("cekal");
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedMahasiswaDetail, setSelectedMahasiswaDetail] =
    useState<MahasiswaSemesterItem | null>(null);
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  // Handle Simpan Filter dari Card Atas
  const handleFilterSubmit = (filters: FilterTagihanSemesterValues) => {
    setActiveFilters(filters);
  };

  // Handle Tombol Cari
  const handleSearch = () => {
    setActiveSearch({
      category: searchCategory,
      term: searchInput.trim(),
    });
  };

  // Handle Tombol Refresh
  const handleRefresh = () => {
    setSearchInput("");
    setSearchCategory("-- Semua --");
    setActiveSearch({
      category: "-- Semua --",
      term: "",
    });
    setActiveFilters(null);
    setSelectedIds([]);
    setFilterCardKey((prev) => prev + 1);
    fetchTagihanSemester();
  };

  // Filter Data berdasarkan activeFilters dan activeSearch
  const filteredData = useMemo(() => {
    return dataList.filter((item) => {
      // 1. Cek activeFilters
      if (activeFilters) {
        if (
          activeFilters.periodeAkademik &&
          activeFilters.periodeAkademik !== "-- Semua --" &&
          activeFilters.periodeAkademik !== "Semua" &&
          item.periode &&
          !item.periode
            .toLowerCase()
            .includes(activeFilters.periodeAkademik.toLowerCase())
        ) {
          return false;
        }

        if (
          activeFilters.tidakLolosAturan &&
          activeFilters.tidakLolosAturan !== "-" &&
          activeFilters.tidakLolosAturan !== "-- Semua --"
        ) {
          const ruleFilter = activeFilters.tidakLolosAturan.toLowerCase();
          const itemRule = (item.tidakLolosAturan || "").toLowerCase();
          if (!itemRule.includes(ruleFilter)) {
            return false;
          }
        }

        if (
          activeFilters.unitKerja &&
          activeFilters.unitKerja !== "Universitas Ibn Khaldun" &&
          activeFilters.unitKerja !== "-- Semua --" &&
          !item.programStudi
            .toLowerCase()
            .includes(activeFilters.unitKerja.toLowerCase())
        ) {
          return false;
        }

        if (
          activeFilters.angkatan &&
          !activeFilters.angkatan.startsWith("-- Semua")
        ) {
          const yearToken = activeFilters.angkatan.split(" ")[0].toLowerCase();
          if (!item.angkatan.toLowerCase().startsWith(yearToken)) {
            return false;
          }
        }

        if (
          activeFilters.statusKuliah &&
          !activeFilters.statusKuliah.startsWith("-- Semua")
        ) {
          const filterStatus = activeFilters.statusKuliah.trim().toLowerCase();
          const itemStatus = (item.statusKuliah || "Tidak Memiliki AKM")
            .trim()
            .toLowerCase();
          if (filterStatus === "cuti") {
            if (!itemStatus.includes("cuti")) return false;
          } else if (itemStatus !== filterStatus) {
            return false;
          }
        }

        if (
          activeFilters.statusTagihan &&
          !activeFilters.statusTagihan.startsWith("-- Semua")
        ) {
          const filterTagihan = activeFilters.statusTagihan.toLowerCase();
          const matchTagihan = item.statusTagihan.toLowerCase() === filterTagihan;
          const matchKeuangan =
            (item.statusKeuangan || "").toLowerCase() === filterTagihan;
          if (!matchTagihan && !matchKeuangan) {
            return false;
          }
        }

        if (
          activeFilters.jenisTagihan &&
          !activeFilters.jenisTagihan.startsWith("-- Semua") &&
          item.jenisTagihan &&
          item.jenisTagihan.toLowerCase() !==
            activeFilters.jenisTagihan.toLowerCase()
        ) {
          return false;
        }
      }

      // 2. Cek activeSearch
      if (activeSearch.term) {
        const query = activeSearch.term.toLowerCase();
        if (activeSearch.category === "-- Semua --") {
          const matchName = item.nama.toLowerCase().includes(query);
          const matchNim = item.nim.toLowerCase().includes(query);
          const matchProdi = item.programStudi.toLowerCase().includes(query);
          const matchStatusKuliah = item.statusKuliah
            .toLowerCase()
            .includes(query);
          const matchStatusKeuangan = (item.statusKeuangan || "")
            .toLowerCase()
            .includes(query);
          if (
            !matchName &&
            !matchNim &&
            !matchProdi &&
            !matchStatusKuliah &&
            !matchStatusKeuangan
          ) {
            return false;
          }
        } else if (activeSearch.category === "Mahasiswa") {
          if (!item.nama.toLowerCase().includes(query)) return false;
        } else if (activeSearch.category === "NIM") {
          if (!item.nim.toLowerCase().includes(query)) return false;
        } else if (activeSearch.category === "Program Studi") {
          if (!item.programStudi.toLowerCase().includes(query)) return false;
        } else if (activeSearch.category === "Status Kuliah") {
          if (!item.statusKuliah.toLowerCase().includes(query)) return false;
        } else if (activeSearch.category === "Status Keuangan") {
          if (!(item.statusKeuangan || "").toLowerCase().includes(query))
            return false;
        }
      }

      return true;
    });
  }, [dataList, activeFilters, activeSearch]);

  // Handle Klik Cekal Keuangan
  const handleOpenCekal = () => {
    if (selectedIds.length === 0) {
      setAlertMessage(
        "Silakan pilih setidaknya satu mahasiswa yang akan dicekal keuangannya terlebih dahulu.",
      );
      setIsAlertModalOpen(true);
      return;
    }
    setConfirmModalType("cekal");
    setIsConfirmModalOpen(true);
  };

  // Handle Klik Batal Cekal Keuangan
  const handleOpenBatalCekal = () => {
    if (selectedIds.length === 0) {
      setAlertMessage(
        "Silakan pilih setidaknya satu mahasiswa yang akan dibatalkan cekal keuangannya terlebih dahulu.",
      );
      setIsAlertModalOpen(true);
      return;
    }
    setConfirmModalType("batal_cekal");
    setIsConfirmModalOpen(true);
  };

  // Eksekusi Konfirmasi Cekal / Batal Cekal
  const handleConfirmAction = () => {
    const count = selectedIds.length;
    if (confirmModalType === "cekal") {
      setDataList((prev) =>
        prev.map((item) =>
          selectedIds.includes(item.id)
            ? {
                ...item,
                isTercekal: true,
                statusKeuangan: "Tercekal Keuangan",
              }
            : item,
        ),
      );
      notifySuccess(`Cekal keuangan berhasil diterapkan ke ${count} mahasiswa`);
    } else {
      setDataList((prev) =>
        prev.map((item) =>
          selectedIds.includes(item.id)
            ? {
                ...item,
                isTercekal: false,
                statusKeuangan:
                  item.statusTagihan === "Tidak Ada Tagihan"
                    ? "Tidak Ada Tagihan"
                    : item.tagihanHarusDibayar === "0,00" ||
                        item.statusTagihan === "Lunas"
                      ? "Lunas"
                      : "Belum Lunas",
              }
            : item,
        ),
      );
      notifySuccess(`Cekal keuangan berhasil dibatalkan untuk ${count} mahasiswa`);
    }

    setIsConfirmModalOpen(false);
    setSelectedIds([]);
  };

  // Handle Lihat Detail (Modal Aksi)
  const handleViewDetail = (item: MahasiswaSemesterItem) => {
    setSelectedMahasiswaDetail(item);
    setIsDetailModalOpen(true);
  };

  return (
    <>
      <div className="w-full">
        {/* Header Judul Halaman */}
        <div className="flex items-baseline space-x-2 mb-4">
          <h1 className="text-2xl font-medium text-gray-800">
            Tagihan Semester
          </h1>
          <span className="text-sm text-gray-500">
            Daftar Tagihan Semester Mahasiswa
          </span>
        </div>

        {/* Card Filter Data */}
        <div className="mb-4">
          <FilterDataMonitoringTagihanSemesterCard
            key={filterCardKey}
            onFilter={handleFilterSubmit}
          />
        </div>

        {/* Card Tabel & Controls dengan Border Top Hijau */}
        <div className="bg-white rounded-md shadow-md border-t-2 border-t-green-800 p-4 mb-6">
          {/* Action & Search Bar */}
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3 mb-4">
            {/* Sisi Kiri: Search Dropdown, Input, Tombol Cari & Refresh (disamakan dengan Monitoring UKT) */}
            <div className="flex flex-col sm:flex-row space-x-0 sm:space-x-4 w-full lg:w-auto">
              <Dropdown
                options={searchCategoryOptions}
                value={searchCategory}
                onChange={(val) => setSearchCategory(val)}
                className="w-full sm:w-44 mb-2 sm:mb-0 text-xs"
              />

              <div className="flex items-center w-full sm:w-auto">
                <TextField
                  placeholder="Cari Mahasiswa"
                  value={searchInput}
                  onChange={(val) => setSearchInput(val)}
                  onEnter={handleSearch}
                  className="w-full sm:w-80"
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
                  icon={<IoMdRefresh size={18} />}
                  variant="primary"
                  className="rounded-l-none rounded-r"
                  onClick={handleRefresh}
                  title="Reset"
                />
              </div>
            </div>

            {/* Sisi Kanan: Tombol Cekal Keuangan & Batal Cekal Keuangan */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleOpenCekal}
                className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white px-3.5 py-2 rounded font-medium text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <FaBan size={12} />
                <span>Cekal Keuangan</span>
              </button>

              <button
                type="button"
                onClick={handleOpenBatalCekal}
                className="bg-green-600 hover:bg-green-700 active:bg-green-800 text-white px-3.5 py-2 rounded font-medium text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <FaUndo size={12} />
                <span>Batal Cekal Keuangan</span>
              </button>
            </div>
          </div>

          {/* Tabel Data Tagihan Semester */}
          <MonitoringTagihanSemesterTable
            data={filteredData}
            loading={isLoading}
            selectedIds={selectedIds}
            onSelectionChange={setSelectedIds}
            onViewDetail={handleViewDetail}
          />
        </div>
      </div>

      {/* Modal 1: Konfirmasi Cekal / Batal Cekal Keuangan */}
      <KonfirmasiCekalModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleConfirmAction}
        type={confirmModalType}
        selectedCount={selectedIds.length}
      />

      {/* Modal 2: Detail Tagihan Semester Mahasiswa (Aksi Mata) */}
      <DetailTagihanSemesterModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        mahasiswa={selectedMahasiswaDetail}
        periode={activeFilters?.periodeAkademik || "2026 Ganjil"}
      />

      {/* Modal 3: Alert Peringatan Jika Belum Memilih Baris */}
      <InformasiFilterModal
        isOpen={isAlertModalOpen}
        onClose={() => setIsAlertModalOpen(false)}
        title="Informasi"
        message={alertMessage}
        buttonText="Oke"
      />
    </>
  );
}
