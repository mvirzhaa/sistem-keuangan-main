import { useState, useMemo, useEffect } from "react";
import FilterDataTarifPotonganCard, {
  type FilterValues,
} from "../components/FilterDataTarifPotonganCard";
import TarifPotonganTable, {
  type InlinePotonganPayload,
} from "../components/TarifPotonganTable";
import UploadExcelPotonganModal from "../components/UploadExcelPotonganModal";
import SearchableDropdown from "../../../components/inputs/SearchableDropdown";
import TextField from "../../../components/inputs/TextField";
import IconButton from "../../../components/button/IconButton";
import InformasiModal from "../../../components/modal/InformasiModal";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";
import { notifySuccess } from "../../../common/helpers/toast";
import {
  IoAdd,
  IoCloudUpload,
  IoSettingsSharp,
  IoChevronDown,
  IoTrash,
  IoCloseCircle,
  IoCheckmarkCircle,
} from "react-icons/io5";
import { IoMdSearch, IoMdRefresh } from "react-icons/io";
import {
  MOCK_TARIF_POTONGAN,
  type TarifPotonganItem,
} from "../constants/mockTarif";

const defaultFilters: FilterValues = {
  jenisPotongan: "-- Semua Jenis --",
  potongan: "-- Semua Potongan --",
  penerima: "Mahasiswa",
  periodeMulai: "-- Semua Periode --",
};

type BulkActionType = "delete" | "deactivate" | "activate" | null;

export default function TarifPotonganPage() {
  useEffect(() => {
    document.title = "Tarif Potongan - Daftar Penerima Potongan Mahasiswa";
  }, []);
  const [dataList, setDataList] = useState<TarifPotonganItem[]>(() =>
    MOCK_TARIF_POTONGAN.map((item) => ({
      ...item,
      jenisPotongan: item.potongan.toLowerCase().includes("beasiswa")
        ? "Beasiswa"
        : "Potongan",
      penerima: "Mahasiswa",
    }))
  );

  const [selectedItems, setSelectedItems] = useState<TarifPotonganItem[]>([]);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isAksiDropdownOpen, setIsAksiDropdownOpen] = useState(false);

  // Inline Add / Edit state
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Modal state
  const [infoMessage, setInfoMessage] = useState<string>("");
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  const [itemToDelete, setItemToDelete] = useState<TarifPotonganItem | null>(
    null
  );
  const [pendingAdd, setPendingAdd] = useState<InlinePotonganPayload | null>(
    null
  );
  const [pendingEdit, setPendingEdit] = useState<{
    id: string;
    payload: Omit<InlinePotonganPayload, "nim" | "nama">;
  } | null>(null);
  const [bulkAction, setBulkAction] = useState<BulkActionType>(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  // Filter state
  const [filterForm, setFilterForm] = useState<FilterValues>(defaultFilters);
  const [appliedFilters, setAppliedFilters] =
    useState<FilterValues>(defaultFilters);

  // Search state
  const [searchCategory, setSearchCategory] = useState("-- Semua --");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [appliedKeyword, setAppliedKeyword] = useState("");

  const searchCategoryOptions = [
    "-- Semua --",
    "Mahasiswa",
    "Potongan",
    "Periode Mulai",
  ];

  const handleFilterChange = (key: keyof FilterValues, value: string) => {
    setFilterForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleApplyFilter = (filters: FilterValues) => {
    setAppliedFilters(filters);
  };

  const handleReset = () => {
    setSearchCategory("-- Semua --");
    setSearchKeyword("");
    setAppliedKeyword("");
    setFilterForm(defaultFilters);
    setAppliedFilters(defaultFilters);
  };

  const filteredData = useMemo(() => {
    return dataList
      .filter((item) => {
        if (
          appliedFilters.jenisPotongan &&
          !appliedFilters.jenisPotongan.includes("Semua") &&
          item.jenisPotongan !== appliedFilters.jenisPotongan
        ) {
          return false;
        }
        if (
          appliedFilters.potongan &&
          !appliedFilters.potongan.includes("Semua") &&
          item.potongan !== appliedFilters.potongan
        ) {
          return false;
        }
        if (
          appliedFilters.penerima &&
          !appliedFilters.penerima.includes("Semua") &&
          item.penerima !== appliedFilters.penerima
        ) {
          return false;
        }
        if (
          appliedFilters.periodeMulai &&
          !appliedFilters.periodeMulai.includes("Semua") &&
          item.periodeMulai !== appliedFilters.periodeMulai
        ) {
          return false;
        }

        if (appliedKeyword.trim()) {
          const kw = appliedKeyword.toLowerCase();
          if (searchCategory === "Mahasiswa") {
            return (
              item.nim.toLowerCase().includes(kw) ||
              item.nama.toLowerCase().includes(kw)
            );
          }
          if (searchCategory === "Potongan") {
            return item.potongan.toLowerCase().includes(kw);
          }
          if (searchCategory === "Periode Mulai") {
            return item.periodeMulai.toLowerCase().includes(kw);
          }
          return (
            item.nim.toLowerCase().includes(kw) ||
            item.nama.toLowerCase().includes(kw) ||
            item.potongan.toLowerCase().includes(kw) ||
            item.periodeMulai.toLowerCase().includes(kw)
          );
        }

        return true;
      })
      .map((item, idx) => ({ ...item, no: idx + 1 }));
  }, [dataList, appliedFilters, appliedKeyword, searchCategory]);

  const handleSearch = () => {
    setAppliedKeyword(searchKeyword);
  };

  // Inline Add Handlers
  const handleStartAdd = () => {
    setEditingId(null);
    setIsAdding(true);
    setIsAksiDropdownOpen(false);
  };

  const handleSaveAdd = (payload: InlinePotonganPayload) => {
    setItemToDelete(null);
    setBulkAction(null);
    setPendingEdit(null);
    setPendingAdd(payload);
    setIsConfirmModalOpen(true);
  };

  // Inline Edit Handlers
  const handleStartEdit = (item: TarifPotonganItem) => {
    setIsAdding(false);
    setEditingId(item.id);
  };

  const handleSaveEdit = (
    id: string,
    payload: Omit<InlinePotonganPayload, "nim" | "nama">
  ) => {
    setItemToDelete(null);
    setBulkAction(null);
    setPendingAdd(null);
    setPendingEdit({ id, payload });
    setIsConfirmModalOpen(true);
  };

  // Single Delete Handler
  const handleDeleteRow = (item: TarifPotonganItem) => {
    setBulkAction(null);
    setPendingAdd(null);
    setPendingEdit(null);
    setItemToDelete(item);
    setIsConfirmModalOpen(true);
  };

  // Aksi Bulk Dropdown Handler
  const handleTriggerBulkAction = (action: Exclude<BulkActionType, null>) => {
    setIsAksiDropdownOpen(false);

    if (selectedItems.length === 0) {
      if (action === "delete") {
        setInfoMessage("Silakan centang data yang ingin dihapus terlebih dahulu");
      } else if (action === "deactivate") {
        setInfoMessage(
          "Silakan centang data yang ingin dinonaktifkan terlebih dahulu"
        );
      } else {
        setInfoMessage(
          "Silakan centang data yang ingin diaktifkan terlebih dahulu"
        );
      }
      setIsInfoModalOpen(true);
      return;
    }

    setItemToDelete(null);
    setPendingAdd(null);
    setPendingEdit(null);
    setBulkAction(action);
    setIsConfirmModalOpen(true);
  };

  const handleConfirmModal = () => {
    if (pendingAdd) {
      const newItem: TarifPotonganItem = {
        id: `pot-${Date.now()}`,
        no: 1,
        nim: pendingAdd.nim,
        nama: pendingAdd.nama,
        potongan: pendingAdd.potongan,
        jenisPotongan: pendingAdd.potongan.toLowerCase().includes("beasiswa")
          ? "Beasiswa"
          : "Potongan",
        penerima: "Mahasiswa",
        periodeMulai: pendingAdd.periodeMulai,
        nominal: pendingAdd.nominal,
        persentase: null,
        aktif: pendingAdd.aktif,
        angkatan: pendingAdd.angkatan,
        programStudi: pendingAdd.programStudi,
      };
      setDataList((prev) =>
        [newItem, ...prev].map((item, idx) => ({ ...item, no: idx + 1 }))
      );
      setIsAdding(false);
      setPendingAdd(null);
      setIsConfirmModalOpen(false);
      notifySuccess("Penerima potongan berhasil ditambahkan");
      return;
    }

    if (pendingEdit) {
      setDataList((prev) =>
        prev.map((item) =>
          item.id === pendingEdit.id
            ? {
                ...item,
                potongan: pendingEdit.payload.potongan,
                jenisPotongan: pendingEdit.payload.potongan
                  .toLowerCase()
                  .includes("beasiswa")
                  ? "Beasiswa"
                  : "Potongan",
                periodeMulai: pendingEdit.payload.periodeMulai,
                nominal: pendingEdit.payload.nominal,
                aktif: pendingEdit.payload.aktif,
              }
            : item
        )
      );
      setEditingId(null);
      setPendingEdit(null);
      setIsConfirmModalOpen(false);
      notifySuccess("Data penerima potongan berhasil diperbarui");
      return;
    }

    if (itemToDelete) {
      setDataList((prev) =>
        prev
          .filter((item) => item.id !== itemToDelete.id)
          .map((item, idx) => ({ ...item, no: idx + 1 }))
      );
      setSelectedItems((prev) =>
        prev.filter((item) => item.id !== itemToDelete.id)
      );
      setItemToDelete(null);
      setIsConfirmModalOpen(false);
      notifySuccess("Data penerima potongan berhasil dihapus");
      return;
    }

    const selectedIds = new Set(selectedItems.map((item) => item.id));
    const count = selectedItems.length;
    if (bulkAction === "delete") {
      setDataList((prev) =>
        prev
          .filter((item) => !selectedIds.has(item.id))
          .map((item, idx) => ({ ...item, no: idx + 1 }))
      );
      setSelectedItems([]);
      notifySuccess(`${count} data penerima potongan berhasil dihapus`);
    } else if (bulkAction === "deactivate") {
      setDataList((prev) =>
        prev.map((item) =>
          selectedIds.has(item.id) ? { ...item, aktif: false } : item
        )
      );
      notifySuccess(`${count} penerima potongan berhasil dinonaktifkan`);
    } else if (bulkAction === "activate") {
      setDataList((prev) =>
        prev.map((item) =>
          selectedIds.has(item.id) ? { ...item, aktif: true } : item
        )
      );
      notifySuccess(`${count} penerima potongan berhasil diaktifkan`);
    }

    setBulkAction(null);
    setIsConfirmModalOpen(false);
  };

  const confirmModalMessage =
    pendingAdd || pendingEdit
      ? "Apakah anda yakin akan menyimpan data ini?"
      : itemToDelete
        ? "Apakah anda yakin akan menghapus data ini?"
        : bulkAction === "delete"
          ? "Apakah anda yakin akan menghapus data ini?"
          : bulkAction === "deactivate"
            ? "Apakah anda yakin untuk menonaktifkan tarif potongan?"
            : "Apakah anda yakin untuk mengaktifkan tarif potongan?";

  return (
    <div className="space-y-6">
      <div className="flex items-baseline gap-2">
        <h1 className="text-2xl font-medium text-gray-900">Tarif Potongan</h1>
        <span className="text-sm text-gray-500">
          Daftar Penerima Potongan Mahasiswa
        </span>
      </div>
      <div className="space-y-6">
        {/* Filter Card */}
        <FilterDataTarifPotonganCard
          value={filterForm}
          onChange={handleFilterChange}
          onFilter={handleApplyFilter}
        />

        {/* Table Section Card */}
        <div className="bg-white rounded-md shadow-md p-6 border-t-2 border-t-green-800">
          {/* Toolbar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            {/* Search Box & Buttons (Kiri) */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <div className="w-40">
                <SearchableDropdown
                  options={searchCategoryOptions}
                  value={searchCategory}
                  onChange={setSearchCategory}
                  placeholder="-- Semua --"
                />
              </div>

              <div className="flex items-center">
                <div className="w-56">
                  <TextField
                    placeholder="Cari Data Tarif Potongan"
                    value={searchKeyword}
                    onChange={(val) => setSearchKeyword(val)}
                    onEnter={handleSearch}
                    fullWidth
                    inputClassName="h-[34px] rounded-l rounded-r-none border-r-0"
                  />
                </div>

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
                  title="Reset & Refresh Data"
                />
              </div>
            </div>

            {/* Action Buttons (Kanan) */}
            <div className="flex flex-wrap items-center gap-2">
              <IconButton
                icon={<IoCloudUpload className="text-base" />}
                text="Upload Excel"
                variant="info"
                className="text-sm cursor-pointer shadow-sm"
                onClick={() => setIsUploadModalOpen(true)}
              />

              <IconButton
                icon={<IoAdd className="text-base" />}
                text="Tambah"
                variant="success"
                className="text-sm cursor-pointer shadow-sm"
                onClick={handleStartAdd}
              />

              {/* Aksi Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsAksiDropdownOpen((prev) => !prev)}
                  className="h-[34px] inline-flex items-center gap-1.5 px-3 text-sm font-medium rounded bg-amber-500 hover:bg-amber-500 text-white shadow-sm transition-colors cursor-pointer"
                >
                  <IoSettingsSharp className="text-base" />
                  <span>Aksi</span>
                  <IoChevronDown className="text-xs ml-0.5" />
                </button>

                {isAksiDropdownOpen && (
                  <div className="absolute right-0 mt-1 w-44 bg-white border border-gray-200 rounded-md shadow-lg z-30 py-1">
                    <button
                      type="button"
                      onClick={() => handleTriggerBulkAction("delete")}
                      className="w-full px-3.5 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                    >
                      <IoTrash className="text-red-500" />
                      <span>Hapus</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTriggerBulkAction("deactivate")}
                      className="w-full px-3.5 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                    >
                      <IoCloseCircle className="text-amber-500" />
                      <span>Set Nonaktif</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTriggerBulkAction("activate")}
                      className="w-full px-3.5 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                    >
                      <IoCheckmarkCircle className="text-green-600" />
                      <span>Set Aktif</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Data Table */}
          <TarifPotonganTable
            data={filteredData}
            isAdding={isAdding}
            editingId={editingId}
            onSaveAdd={handleSaveAdd}
            onCancelAdd={() => setIsAdding(false)}
            onStartEdit={handleStartEdit}
            onSaveEdit={handleSaveEdit}
            onCancelEdit={() => setEditingId(null)}
            onDelete={handleDeleteRow}
            onSelectionChange={setSelectedItems}
          />
        </div>
      </div>

      {/* Upload Excel Modal */}
      <UploadExcelPotonganModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />

      {/* Info Modal */}
      <InformasiModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        title="Informasi"
        message={infoMessage}
        buttonText="Oke"
      />

      {/* Konfirmasi Modal */}
      <KonfirmasiModal
        isOpen={isConfirmModalOpen}
        onClose={() => {
          setIsConfirmModalOpen(false);
          setItemToDelete(null);
          setPendingAdd(null);
          setPendingEdit(null);
          setBulkAction(null);
        }}
        onConfirm={handleConfirmModal}
        title="Konfirmasi"
        message={confirmModalMessage}
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
        confirmVariant="primary"
      />
    </div>
  );
}
