import { useState, useMemo, useEffect, useCallback } from "react";
import CariDataMahasiswaCard, {
  type FilterData,
} from "../components/CariDataMahasiswaCard";
import UktMahasiswaTable, {
  type UktMahasiswaData,
} from "../components/UktMahasiswaTable";
import UnggahExcelUktModal from "../components/UnggahExcelUktModal";
import InformasiFilterModal from "../components/InformasiFilterModal";
import EditKelompokUktModal from "../components/EditKelompokUktModal";
import Dropdown from "../../../components/inputs/Dropdown";
import TextField from "../../../components/inputs/TextField";
import IconButton from "../../../components/button/IconButton";
import { IoMdCloudUpload, IoMdRefresh, IoMdSearch } from "react-icons/io";
import { MdEdit } from "react-icons/md";
import { operasionalApi } from "../services/operasional.api";
import { notifyError, notifySuccess } from "../../../common/helpers/toast";

const defaultFilters: FilterData = {
  penerima: "Mahasiswa",
  periodeMasuk: "-- Semua --",
  gelombang: "-- Semua --",
  jalurPendaftaran: "-- Semua --",
  sistemKuliah: "-- Semua --",
  programStudi: "-- Semua --",
};

export default function UktMahasiswaPage() {
  document.title = "UKT Mahasiswa / Pendaftar";

  // Data state
  const [mahasiswaList, setMahasiswaList] = useState<UktMahasiswaData[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedItems, setSelectedItems] = useState<UktMahasiswaData[]>([]);

  // Filter state dari card atas (hanya berubah saat tombol Simpan Filter diklik)
  const [filters, setFilters] = useState<FilterData>(defaultFilters);

  // Ambil data UKT Mahasiswa / Pendaftar dari server / database json
  const fetchUktMahasiswa = useCallback(async () => {
    setLoading(true);
    try {
      const res = await operasionalApi.getUktMahasiswa();
      if (res && res.data && Array.isArray(res.data)) {
        setMahasiswaList(res.data);
      }
    } catch (err) {
      console.error("Gagal memuat data UKT Mahasiswa:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUktMahasiswa();
  }, [fetchUktMahasiswa]);

  // Search state dari bar tengah
  const [searchField, setSearchField] = useState<string>("-- Semua --");
  const [searchInput, setSearchInput] = useState<string>("");
  const [appliedSearchQuery, setAppliedSearchQuery] = useState<string>("");
  const [appliedSearchField, setAppliedSearchField] = useState<string>("-- Semua --");

  // Modal visibility states
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [infoModalMessage, setInfoModalMessage] = useState(
    "Pilih Periode, Jalur Pendaftaran, Gelombang, Sistem Kuliah, dan Program Studi terlebih dahulu",
  );
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<UktMahasiswaData | null>(
    null,
  );


  // Filter data berdasarkan filters atas dan pencarian
  const filteredData = useMemo(() => {
    const isAllOption = (val?: string) => !val || val.startsWith("-- Semua");
    return mahasiswaList.filter((item) => {
      // Filter Penerima (Mahasiswa / Pendaftar)
      if (!isAllOption(filters.penerima) && item.penerima !== filters.penerima) {
        return false;
      }

      // Filter Periode Masuk
      if (
        !isAllOption(filters.periodeMasuk) &&
        item.periode !== filters.periodeMasuk
      ) {
        return false;
      }

      // Filter Gelombang
      if (
        !isAllOption(filters.gelombang) &&
        item.gelombang !== filters.gelombang
      ) {
        return false;
      }

      // Filter Jalur Pendaftaran
      if (
        !isAllOption(filters.jalurPendaftaran) &&
        item.jalurPendaftaran !== filters.jalurPendaftaran
      ) {
        return false;
      }

      // Filter Sistem Kuliah
      if (
        !isAllOption(filters.sistemKuliah) &&
        item.sistemKuliah !== filters.sistemKuliah
      ) {
        return false;
      }

      // Filter Program Studi
      if (
        !isAllOption(filters.programStudi) &&
        filters.programStudi !== "Universitas Ibn Khaldun" &&
        item.programStudi !== filters.programStudi
      ) {
        return false;
      }

      // Filter Pencarian Tabel
      if (appliedSearchQuery.trim()) {
        const query = appliedSearchQuery.toLowerCase().trim();
        const numericQuery = query.replace(/\D/g, "");
        const formattedNominal = item.nominalUkt.toLocaleString("id-ID").toLowerCase();
        const validLabel = item.valid ? "ya valid true" : "tidak belum invalid false";

        if (appliedSearchField === "NIM" || appliedSearchField === "Kode Pendaftar") {
          return item.nim.toLowerCase().includes(query);
        }
        if (
          appliedSearchField === "Nama Mahasiswa" ||
          appliedSearchField === "Nama Pendaftar" ||
          appliedSearchField === "Nama"
        ) {
          return item.nama.toLowerCase().includes(query);
        }
        if (
          appliedSearchField === "Program Studi" ||
          appliedSearchField === "Program Studi Diterima"
        ) {
          return item.programStudi.toLowerCase().includes(query);
        }
        if (appliedSearchField === "Kelompok UKT") {
          return item.kelompokUkt.toLowerCase().includes(query);
        }
        if (appliedSearchField === "Nominal UKT") {
          return (
            (numericQuery !== "" && String(item.nominalUkt).includes(numericQuery)) ||
            formattedNominal.includes(query)
          );
        }
        if (appliedSearchField === "Valid?") {
          return validLabel.includes(query);
        }
        // -- Semua --
        return (
          item.nim.toLowerCase().includes(query) ||
          item.nama.toLowerCase().includes(query) ||
          item.programStudi.toLowerCase().includes(query) ||
          item.kelompokUkt.toLowerCase().includes(query) ||
          formattedNominal.includes(query) ||
          (numericQuery !== "" && String(item.nominalUkt).includes(numericQuery)) ||
          validLabel.includes(query)
        );
      }

      return true;
    });
  }, [mahasiswaList, filters, appliedSearchQuery, appliedSearchField]);

  // Handle Search click / Enter
  const handleSearch = () => {
    setLoading(true);
    setAppliedSearchQuery(searchInput);
    setAppliedSearchField(searchField);
    setTimeout(() => {
      setLoading(false);
    }, 150);
  };

  // Handle Refresh click
  const handleRefresh = () => {
    setSearchInput("");
    setSearchField("-- Semua --");
    setAppliedSearchQuery("");
    setAppliedSearchField("-- Semua --");
    setFilters(defaultFilters);
    fetchUktMahasiswa();
  };

  const isAllFilterOption = (val?: string) => !val || val.startsWith("-- Semua");

  // Handle Tombol "Upload Excel": hanya bisa jika Periode Masuk dipilih
  const handleUploadExcelClick = () => {
    if (isAllFilterOption(filters.periodeMasuk)) {
      setInfoModalMessage(
        "Silakan pilih Periode Masuk terlebih dahulu sebelum upload data UKT.",
      );
      setIsInfoModalOpen(true);
      return;
    }
    setIsUploadModalOpen(true);
  };

  // Handle Tombol "Edit Kelompok" di atas tabel
  const handleEditKelompokClick = () => {
    const isPeriodeSelected = !isAllFilterOption(filters.periodeMasuk);
    const isJalurSelected = !isAllFilterOption(filters.jalurPendaftaran);
    const isGelombangSelected = !isAllFilterOption(filters.gelombang);
    const isSistemSelected = !isAllFilterOption(filters.sistemKuliah);
    const isProdiSelected =
      !isAllFilterOption(filters.programStudi) &&
      filters.programStudi !== "Universitas Ibn Khaldun";

    if (
      !isPeriodeSelected ||
      !isJalurSelected ||
      !isGelombangSelected ||
      !isSistemSelected ||
      !isProdiSelected
    ) {
      setInfoModalMessage(
        "Pilih Periode, Jalur Pendaftaran, Gelombang, Sistem Kuliah, dan Program Studi terlebih dahulu",
      );
      setIsInfoModalOpen(true);
      return;
    }

    if (selectedItems.length === 0) {
      setInfoModalMessage("Silakan centang data yang ingin diedit terlebih dahulu");
      setIsInfoModalOpen(true);
      return;
    }

    setEditingStudent(null);
    setIsEditModalOpen(true);
  };

  // Handle simpan perubahan dari inline edit langsung di tabel
  const handleSaveRow = async (updatedStudent: UktMahasiswaData) => {
    // Optimistic UI update
    setMahasiswaList((prev) =>
      prev.map((item) => (item.id === updatedStudent.id ? updatedStudent : item)),
    );

    try {
      await operasionalApi.updateUktMahasiswa(updatedStudent.id, updatedStudent);
      notifySuccess("Data UKT mahasiswa berhasil diperbarui");
    } catch (err) {
      console.error("Gagal menyimpan perubahan ke database:", err);
      notifyError("Gagal menyimpan perubahan data UKT");
      fetchUktMahasiswa();
    }
  };

  // Handle Simpan perubahan kelompok UKT dari modal
  const handleSaveKelompok = async (data: {
    kelompokUkt: string;
    nominalUkt: number;
    valid: boolean;
  }) => {
    setIsEditModalOpen(false);
    setLoading(true);

    try {
      if (editingStudent) {
        // Edit baris tunggal
        await operasionalApi.updateUktMahasiswa(editingStudent.id, {
          kelompokUkt: data.kelompokUkt,
          nominalUkt: data.nominalUkt,
          valid: data.valid,
        });
      } else {
        // Edit kelompok batch untuk data yang terfilter / terpilih
        const targetIds =
          selectedItems.length > 0
            ? selectedItems.map((s) => s.id)
            : filteredData.map((s) => s.id);

        await operasionalApi.batchUpdateUktMahasiswa(targetIds, {
          kelompokUkt: data.kelompokUkt,
          nominalUkt: data.nominalUkt,
          valid: data.valid,
        });
      }

      // Re-fetch data terbaru dari database json
      await fetchUktMahasiswa();
      notifySuccess("Kelompok UKT berhasil diperbarui");
    } catch (err) {
      console.error("Gagal menyimpan data kelompok UKT:", err);
      notifyError("Gagal menyimpan data kelompok UKT");
      fetchUktMahasiswa();
    } finally {
      setLoading(false);
    }
  };

  // Handle proses Unggah Excel
  const handleUploadExcel = (fileName: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsUploadModalOpen(false);
      notifySuccess(`File "${fileName}" berhasil diunggah`);
    }, 500);
  };

  return (
    <>
      {/* Page Title */}
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-800">
          UKT Mahasiswa / Pendaftar
        </h1>
      </div>

      {/* Card Filter Atas */}
      <div className="mb-4">
        <CariDataMahasiswaCard
          filters={filters}
          onFilterChange={(newFilters) => {
            if (newFilters.penerima !== filters.penerima) {
              setSearchField("-- Semua --");
              setAppliedSearchField("-- Semua --");
            }
            setFilters(newFilters);
          }}
        />
      </div>

      {/* Card Tabel UKT Mahasiswa */}
      <div className="container shadow-lg rounded border-t-2 border-t-green-800 p-4 bg-white">
        {/* Bar Filter Pencarian & Tombol Aksi */}
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 justify-between items-stretch sm:items-center mb-4">
          {/* Sisi Kiri: Filter Dropdown + Input Search + Tombol Cari & Refresh */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
            <Dropdown
              options={
                filters.penerima === "Pendaftar"
                  ? [
                      "-- Semua --",
                      "Kode Pendaftar",
                      "Nama Pendaftar",
                      "Program Studi Diterima",
                      "Kelompok UKT",
                      "Nominal UKT",
                      "Valid?",
                    ]
                  : [
                      "-- Semua --",
                      "NIM",
                      "Nama Mahasiswa",
                      "Program Studi",
                      "Kelompok UKT",
                      "Nominal UKT",
                      "Valid?",
                    ]
              }
              value={searchField}
              onChange={setSearchField}
              className="w-full sm:w-44 text-xs shrink-0"
            />
            <div className="flex items-center">
              <TextField
                placeholder="Cari UKT Mahasiswa / Pendaftar"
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
                title="Cari Data"
              />
              <IconButton
                icon={<IoMdRefresh size={18} />}
                variant="primary"
                className="rounded-l-none rounded-r"
                onClick={handleRefresh}
                title="Refresh Data & Filter"
              />
            </div>
          </div>

          {/* Sisi Kanan: Upload Excel & Edit Kelompok */}
          <div className="flex space-x-2 items-center">
            <IconButton
              icon={<IoMdCloudUpload size={18} />}
              responsive={false}
              text="Upload Excel"
              variant="success"
              className="text-sm font-medium"
              onClick={handleUploadExcelClick}
            />
            <IconButton
              icon={<MdEdit size={16} />}
              text="Edit Kelompok"
              responsive={false}
              variant="warning"
              className="text-sm font-medium"
              onClick={handleEditKelompokClick}
            />
          </div>
        </div>

        {/* Tabel Data Mahasiswa */}
        <UktMahasiswaTable
          data={filteredData}
          penerima={filters.penerima}
          loading={loading}
          onSaveRow={handleSaveRow}
          onSelectionChange={setSelectedItems}
        />
      </div>

      {/* Reusable Modal 1: Unggah Excel UKT */}
      <UnggahExcelUktModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleUploadExcel}
      />

      {/* Reusable Modal 2: Informasi Peringatan Edit Kelompok */}
      <InformasiFilterModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        message={infoModalMessage}
      />

      {/* Reusable Modal 3: Edit Kelompok UKT Form */}
      <EditKelompokUktModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveKelompok}
        student={editingStudent}
        targetCount={selectedItems.length || filteredData.length}
      />
    </>
  );
}
