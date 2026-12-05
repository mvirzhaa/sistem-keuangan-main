import { useState, useMemo, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { IoMdRefresh, IoMdSearch } from "react-icons/io";
import IconButton from "../../../components/button/IconButton";
import Dropdown from "../../../components/inputs/Dropdown";
import TextField from "../../../components/inputs/TextField";
import { ROUTES } from "../../../common/routes/routes";
import FilterDataMonitoringTarifCard, {
  type FilterValues,
} from "../components/FilterDataMonitoringTarifCard";
import MonitoringTarifTable, {
  type MonitoringTarifData,
} from "../components/MonitoringTarifTable";
import operasionalApi from "../services/operasional.api";

export default function MonitoringTarifPage() {
  document.title = "Monitoring Tarif";
  const navigate = useNavigate();

  // State data monitoring tarif dari Mock API
  const [monitoringData, setMonitoringData] = useState<MonitoringTarifData[]>([]);
  const [loading, setLoading] = useState(false);

  // Ambil data monitoring tarif dari backend / mock json dengan auto-retry
  const fetchMonitoringTarif = useCallback(async (retryCount = 0) => {
    setLoading(true);
    try {
      const response = await operasionalApi.getMonitoringTarif();
      const list = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
        ? response.data
        : Array.isArray((response as any)?.data?.data)
        ? (response as any).data.data
        : [];

      if (list.length > 0) {
        setMonitoringData(list);
      } else if (retryCount < 2) {
        // Jika data masih kosong karena server baru restart, auto-retry
        setTimeout(() => fetchMonitoringTarif(retryCount + 1), 600);
      }
    } catch (error) {
      console.error("Gagal memuat data monitoring tarif:", error);
      if (retryCount < 2) {
        // Auto-retry jika terjadi transient error
        setTimeout(() => fetchMonitoringTarif(retryCount + 1), 800);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Langsung hit by default saat halaman dimuat
  useEffect(() => {
    fetchMonitoringTarif();
  }, [fetchMonitoringTarif]);

  // State untuk Filter Atas (Card Filter)
  const [activeFilters, setActiveFilters] = useState<FilterValues | null>(null);
  const [filterCardKey, setFilterCardKey] = useState(0);

  const currentPenerima = activeFilters?.penerima || "Mahasiswa";
  const isPendaftar = currentPenerima.toLowerCase() === "pendaftar";

  // State untuk Input Pencarian dan Kategori Pencarian
  const searchCategoryOptions = useMemo(
    () => [
      "-- Semua --",
      "Unit",
      "Periode",
      "Jalur Pendaftaran",
      "Sistem Kuliah",
      "Gelombang",
      ...(isPendaftar ? ["Jenis Pilihan"] : []),
      "Total Akun",
      "Sudah Diatur",
      "Belum Diatur",
    ],
    [isPendaftar],
  );
  const [searchCategory, setSearchCategory] = useState("-- Semua --");
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    if (!isPendaftar && searchCategory === "Jenis Pilihan") {
      setSearchCategory("-- Semua --");
    }
  }, [isPendaftar, searchCategory]);

  // Search yang aktif hanya berubah ketika tombol search diklik atau ditekan Enter
  const [activeSearch, setActiveSearch] = useState<{
    category: string;
    term: string;
  }>({
    category: "-- Semua --",
    term: "",
  });

  // Handle Simpan Filter dari Card Atas
  const handleFilterSubmit = (filters: FilterValues) => {
    setActiveFilters(filters);
  };

  // Handle Tombol Cari (Search)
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
    setFilterCardKey((prev) => prev + 1);
    fetchMonitoringTarif();
  };

  // Filter Data berdasarkan activeFilters dan activeSearch
  const filteredData = useMemo(() => {
    const isAllOption = (val?: string) => !val || val.startsWith("-- Semua");
    return monitoringData.filter((item) => {
      // Filter berdasarkan penerima aktif (default: Mahasiswa)
      if (
        !isAllOption(currentPenerima) &&
        item.penerima &&
        item.penerima.toLowerCase() !== currentPenerima.toLowerCase()
      ) {
        return false;
      }

      // 1. Filter dari Card Atas jika sudah ada yang disimpan
      if (activeFilters) {
        if (
          !isAllOption(activeFilters.periodeMasuk) &&
          !item.periode
            .toLowerCase()
            .includes(activeFilters.periodeMasuk.toLowerCase())
        ) {
          return false;
        }

        if (
          !isAllOption(activeFilters.unit) &&
          activeFilters.unit !== "Universitas Ibn Khaldun" &&
          !item.unit.toLowerCase().includes(activeFilters.unit.toLowerCase())
        ) {
          return false;
        }

        if (
          !isAllOption(activeFilters.status) &&
          item.status &&
          item.status.toLowerCase() !== activeFilters.status.toLowerCase()
        ) {
          return false;
        }

        if (
          !isAllOption(activeFilters.jenisAkun) &&
          item.jenisAkun &&
          item.jenisAkun.toLowerCase() !== activeFilters.jenisAkun.toLowerCase()
        ) {
          return false;
        }

        if (
          !isAllOption(activeFilters.frekuensi) &&
          item.frekuensi &&
          item.frekuensi.toLowerCase() !== activeFilters.frekuensi.toLowerCase()
        ) {
          return false;
        }

        if (
          !isAllOption(activeFilters.kelompok) &&
          item.kelompok &&
          item.kelompok.toLowerCase() !== activeFilters.kelompok.toLowerCase()
        ) {
          return false;
        }
      }

      // 2. Filter dari Pencarian Tabel (hanya aktif ketika tombol cari diklik)
      if (activeSearch.term) {
        const term = activeSearch.term.toLowerCase();
        const cat = activeSearch.category;

        if (cat === "Unit") {
          return item.unit.toLowerCase().includes(term);
        } else if (cat === "Periode") {
          return item.periode.toLowerCase().includes(term);
        } else if (cat === "Jalur Pendaftaran") {
          return item.jalurPendaftaran.toLowerCase().includes(term);
        } else if (cat === "Sistem Kuliah") {
          return item.sistemKuliah.toLowerCase().includes(term);
        } else if (cat === "Gelombang") {
          return item.gelombang.toLowerCase().includes(term);
        } else if (cat === "Jenis Pilihan") {
          return (item.jenisPilihan || "").toLowerCase().includes(term);
        } else if (cat === "Total Akun") {
          return String(item.totalAkun).includes(term);
        } else if (cat === "Sudah Diatur") {
          return String(item.sudahDiatur).includes(term);
        } else if (cat === "Belum Diatur") {
          return String(item.belumDiatur).includes(term);
        } else {
          // "-- Semua --": cocokkan di semua kolom tabel
          return (
            item.unit.toLowerCase().includes(term) ||
            item.periode.toLowerCase().includes(term) ||
            item.jalurPendaftaran.toLowerCase().includes(term) ||
            item.sistemKuliah.toLowerCase().includes(term) ||
            item.gelombang.toLowerCase().includes(term) ||
            (item.jenisPilihan || "").toLowerCase().includes(term) ||
            String(item.totalAkun).includes(term) ||
            String(item.sudahDiatur).includes(term) ||
            String(item.belumDiatur).includes(term)
          );
        }
      }

      return true;
    });
  }, [monitoringData, activeFilters, activeSearch, currentPenerima]);

  return (
    <>
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium">Monitoring Tarif</h1>
      </div>

      {/* Card Filter Atas */}
      <div className="mb-4">
        <FilterDataMonitoringTarifCard
          key={filterCardKey}
          onFilter={handleFilterSubmit}
        />
      </div>

      {/* Container Tabel dengan border hijau atas */}
      <div className="container shadow-lg rounded border-t-2 border-t-green-800 p-4 bg-white">
        {/* Kontrol Pencarian dan Refresh */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mb-4">
          <Dropdown
            options={searchCategoryOptions}
            value={searchCategory}
            onChange={(val) => setSearchCategory(val)}
            className="w-full sm:w-40 text-xs"
          />
          <div className="flex items-center flex-1 max-w-md">
            <TextField
              value={searchInput}
              onChange={(val) => setSearchInput(val)}
              onEnter={handleSearch}
              placeholder="Cari Monitoring Tarif"
              fullWidth
              className="w-full"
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
              title="Refresh / Reset"
            />
          </div>
        </div>

        {/* Tabel Data Monitoring Tarif */}
        <div className="mb-4">
          <MonitoringTarifTable
            data={filteredData}
            loading={loading}
            penerima={currentPenerima}
            onView={(item) => {
              navigate(ROUTES.OPERASIONAL.DETAIL_MONITORING_TARIF, {
                state: {
                  item: {
                    ...item,
                    penerima: item.penerima || currentPenerima,
                  },
                },
              });
            }}
          />
        </div>
      </div>
    </>
  );
}
