import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  IoMdCheckmark,
  IoMdRefresh,
  IoMdSearch,
  IoMdTrash,
} from "react-icons/io";
import Dropdown from "../../../components/inputs/Dropdown";
import TextField from "../../../components/inputs/TextField";
import IconButton from "../../../components/button/IconButton";
import FilterDataPotonganDanBeasiswaCard, {
  type FilterPotonganDanBeasiswaValues,
  defaultFilterPotonganValues,
} from "../components/FilterDataPotonganDanBeasiswaCard";
import PotonganDanBeasiswaTable, {
  type PotonganDanBeasiswaData,
} from "../components/PotonganDanBeasiswaTable";
import transaksiApi from "../services/transaksi.api";
import { MOCK_POTONGAN_BEASISWA } from "../constants/mockTransaksi";
import InformasiModal from "../../../components/modal/InformasiModal";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";
import { ROUTES } from "../../../common/routes/routes";
import { notifyError, notifySuccess } from "../../../common/helpers/toast";

const fallbackData: PotonganDanBeasiswaData[] = MOCK_POTONGAN_BEASISWA;

export default function PotonganDanBeasiswaPage() {
  document.title = "Penerima Potongan dan Beasiswa";
  const navigate = useNavigate();

  // State data dari json
  const [dataList, setDataList] = useState<PotonganDanBeasiswaData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // State Search & Category
  const [searchCategory, setSearchCategory] = useState<string>("-- Semua --");
  const [searchInput, setSearchInput] = useState<string>("");
  const [activeSearch, setActiveSearch] = useState<string>("");

  // State Filter Card
  const [filters, setFilters] = useState<FilterPotonganDanBeasiswaValues>(
    defaultFilterPotonganValues
  );
  const [filterResetKey, setFilterResetKey] = useState<number>(0);

  // State Modals
  const [isInfoModalOpen, setIsInfoModalOpen] = useState<boolean>(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState<boolean>(false);
  const [modalLoading, setModalLoading] = useState<boolean>(false);
  const [modalActionType, setModalActionType] = useState<
    "generate" | "hapusGenerate" | "deleteRow"
  >("generate");
  const [rowToDelete, setRowToDelete] = useState<PotonganDanBeasiswaData | null>(null);

  // Fetch data dari mock JSON-server
  const fetchPotonganData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await transaksiApi.getPotonganDanBeasiswa();
      if (res && res.data && res.data.length > 0) {
        setDataList(res.data);
      } else {
        setDataList(fallbackData);
      }
    } catch (err) {
      console.warn("Gagal memuat potongan & beasiswa dari server:", err);
      setDataList(fallbackData);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPotonganData();
  }, [fetchPotonganData]);

  // Handle Search Trigger
  const handleSearch = () => {
    setActiveSearch(searchInput.trim());
  };

  // Handle Reset / Refresh
  const handleReset = () => {
    setSearchInput("");
    setActiveSearch("");
    setSearchCategory("-- Semua --");
    setFilters({ ...defaultFilterPotonganValues });
    setFilterResetKey((prev) => prev + 1);
    fetchPotonganData();
  };

  // Handle Filter Change
  const handleFilter = (newFilters: FilterPotonganDanBeasiswaValues) => {
    setFilters(newFilters);
    if (newFilters.penerima === "Pendaftar" && searchCategory === "NIM") {
      setSearchCategory("ID Pendaftar");
    } else if (newFilters.penerima !== "Pendaftar" && searchCategory === "ID Pendaftar") {
      setSearchCategory("NIM");
    }
  };

  const searchCategoryOptions = useMemo(
    () => [
      "-- Semua --",
      filters.penerima === "Pendaftar" ? "ID Pendaftar" : "NIM",
      "Nama",
      "Program Studi",
      "Beasiswa",
    ],
    [filters.penerima]
  );

  // Filter Data Client-Side
  const filteredData = useMemo(() => {
    return dataList.filter((item) => {
      // 1. Search Query & Category
      if (activeSearch) {
        const query = activeSearch.toLowerCase();
        if (searchCategory === "NIM" || searchCategory === "ID Pendaftar") {
          if (!item.nim?.toLowerCase().includes(query)) return false;
        } else if (searchCategory === "Nama") {
          if (!item.nama?.toLowerCase().includes(query)) return false;
        } else if (searchCategory === "Program Studi") {
          if (!item.programStudi?.toLowerCase().includes(query)) return false;
        } else if (searchCategory === "Beasiswa") {
          if (!item.beasiswa?.toLowerCase().includes(query)) return false;
        } else {
          // -- Semua --
          const matchNim = item.nim?.toLowerCase().includes(query);
          const matchNama = item.nama?.toLowerCase().includes(query);
          const matchProdi = item.programStudi?.toLowerCase().includes(query);
          const matchBeasiswa = item.beasiswa?.toLowerCase().includes(query);
          const matchSumber = item.sumber?.toLowerCase().includes(query);
          if (
            !matchNim &&
            !matchNama &&
            !matchProdi &&
            !matchBeasiswa &&
            !matchSumber
          )
            return false;
        }
      }

      // 2. Filter Jenis Potongan
      if (
        filters.jenisPotongan &&
        filters.jenisPotongan !== "-- Semua --" &&
        item.jenisPotongan
      ) {
        const normalizedFilter = filters.jenisPotongan.startsWith("Potongan")
          ? "Potongan"
          : filters.jenisPotongan;
        if (
          item.jenisPotongan !== filters.jenisPotongan &&
          item.jenisPotongan !== normalizedFilter
        ) {
          return false;
        }
      }

      // 3. Filter Penerima
      if (
        filters.penerima &&
        filters.penerima !== "-- Semua --" &&
        item.penerima &&
        item.penerima !== filters.penerima
      ) {
        return false;
      }

      // 4. Filter Beasiswa
      if (
        filters.beasiswa &&
        filters.beasiswa !== "-- Semua Beasiswa --" &&
        item.beasiswa &&
        !item.beasiswa.toLowerCase().includes(filters.beasiswa.toLowerCase())
      ) {
        return false;
      }

      // 5. Filter Periode Akademik
      if (
        filters.periodeAkademik &&
        filters.periodeAkademik !== "-- Semua Periode --" &&
        item.periode &&
        item.periode !== filters.periodeAkademik
      ) {
        return false;
      }

      return true;
    });
  }, [dataList, activeSearch, searchCategory, filters]);

  const isPeriodeSelected =
    Boolean(filters.periodeAkademik) &&
    filters.periodeAkademik !== "-- Semua Periode --" &&
    filters.periodeAkademik !== "-- Semua --";

  // Handle Generate click
  const handleGenerate = () => {
    if (!isPeriodeSelected) {
      setIsInfoModalOpen(true);
      return;
    }
    setRowToDelete(null);
    setModalActionType("generate");
    setIsConfirmModalOpen(true);
  };

  // Handle Hapus Generate click
  const handleHapusGenerate = () => {
    if (!isPeriodeSelected) {
      setIsInfoModalOpen(true);
      return;
    }
    setRowToDelete(null);
    setModalActionType("hapusGenerate");
    setIsConfirmModalOpen(true);
  };

  // Handle Delete Row click
  const handleDeleteRow = (item: PotonganDanBeasiswaData) => {
    setRowToDelete(item);
    setModalActionType("deleteRow");
    setIsConfirmModalOpen(true);
  };

  // Confirm action in modal
  const handleConfirmAction = async () => {
    setModalLoading(true);
    try {
      if (modalActionType === "generate") {
        const normalizedJenis = filters.jenisPotongan.startsWith("Potongan")
          ? "Potongan"
          : filters.jenisPotongan;
        await transaksiApi.generatePotonganDanBeasiswa(
          filters.periodeAkademik,
          normalizedJenis,
          filters.penerima
        );
        await fetchPotonganData();
        notifySuccess("Generate potongan & beasiswa berhasil diproses");
      } else if (modalActionType === "hapusGenerate") {
        const normalizedJenis = filters.jenisPotongan.startsWith("Potongan")
          ? "Potongan"
          : filters.jenisPotongan;
        await transaksiApi.hapusGeneratePotonganDanBeasiswa(
          filters.periodeAkademik,
          normalizedJenis,
          filters.penerima
        );
        await fetchPotonganData();
        notifySuccess("Hasil generate potongan & beasiswa berhasil dihapus");
      } else if (modalActionType === "deleteRow" && rowToDelete) {
        await transaksiApi.deletePotonganDanBeasiswa(rowToDelete.id);
        setDataList((prev) => prev.filter((item) => item.id !== rowToDelete.id));
        setRowToDelete(null);
        notifySuccess("Data penerima potongan & beasiswa berhasil dihapus");
      }
      setIsConfirmModalOpen(false);
    } catch (err) {
      console.error("Gagal melakukan aksi:", err);
      notifyError("Gagal memproses aksi potongan & beasiswa");
    } finally {
      setModalLoading(false);
    }
  };

  const confirmMessage =
    modalActionType === "generate"
      ? `Apakah anda yakin akan melakukan generate penerima potongan pada periode ${filters.periodeAkademik}?`
      : modalActionType === "hapusGenerate"
        ? `Apakah anda yakin akan melakukan penghapusan penerima potongan pada periode ${filters.periodeAkademik}?`
        : "Apakah anda yakin akan menghapus data ini?";

  return (
    <>
      {/* Title Header */}
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-800">
          Penerima Potongan & Beasiswa
        </h1>
      </div>

      {/* Filter Card (Top) */}
      <div>
        <FilterDataPotonganDanBeasiswaCard
          key={filterResetKey}
          onFilter={handleFilter}
          initialFilters={filters}
        />
      </div>

      {/* Main Container Card dengan background putih (Bottom) */}
      <div className="w-full bg-white shadow-lg rounded-md border-t-2 border-t-green-800 p-5 mt-4">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 justify-between items-stretch sm:items-center mb-4">
          {/* Sisi Kiri: Category Dropdown & Search Input & Search/Refresh Buttons */}
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 items-stretch sm:items-center">
            <Dropdown
              options={searchCategoryOptions}
              value={searchCategory}
              defaultValue="-- Semua --"
              onChange={(value) => setSearchCategory(value)}
              className="w-full sm:w-36 text-xs"
            />
            <div className="flex items-center">
              <TextField
                placeholder="Cari Penerima Potongan & Beasiswa"
                value={searchInput}
                onChange={(val) => setSearchInput(val)}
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
                icon={<IoMdRefresh size={18} />}
                variant="primary"
                className="rounded-l-none rounded-r"
                onClick={handleReset}
                title="Reset pencarian"
              />
            </div>
          </div>

          {/* Sisi Kanan: Action Buttons (Generate, Hapus Generate) */}
          <div className="flex space-x-2 items-center">
            <button
              type="button"
              onClick={handleGenerate}
              className="bg-amber-500 hover:bg-amber-500 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs sm:text-sm font-medium cursor-pointer shadow-xs transition-colors"
            >
              <IoMdCheckmark className="text-base" />
              <span>Generate</span>
            </button>
            <button
              type="button"
              onClick={handleHapusGenerate}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs sm:text-sm font-medium cursor-pointer shadow-xs transition-colors"
            >
              <IoMdTrash className="text-base" />
              <span>Hapus Generate</span>
            </button>
          </div>
        </div>

        {/* Tabel Potongan & Beasiswa */}
        <PotonganDanBeasiswaTable
          data={filteredData}
          loading={loading}
          penerima={filters.penerima}
          onView={(item) => {
            navigate(`${ROUTES.TRANSAKSI.DETAIL_POTONGAN_BEASISWA}?id=${item.id}`);
          }}
          onDelete={handleDeleteRow}
        />
      </div>

      {/* Modal Informasi: Pilih Periode Akademik terlebih dahulu */}
      <InformasiModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        title="Informasi"
        message="Pilih Periode Akademik terlebih dahulu"
        buttonText="Oke"
      />

      {/* Modal Konfirmasi */}
      <KonfirmasiModal
        isOpen={isConfirmModalOpen}
        onClose={() => {
          setIsConfirmModalOpen(false);
          setRowToDelete(null);
        }}
        onConfirm={handleConfirmAction}
        title="Konfirmasi"
        message={confirmMessage}
        confirmVariant={modalActionType === "generate" ? "primary" : "danger"}
        confirmText="Ya, Yakin"
        cancelText="Batalkan"
        loading={modalLoading}
      />
    </>
  );
}
