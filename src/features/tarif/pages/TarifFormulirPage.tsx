import { useState, useMemo } from "react";
import { IoMdAdd } from "react-icons/io";
import { IoCopy } from "react-icons/io5";
import IconButton from "../../../components/button/IconButton";
import FilterDataTarifFormulirCard, {
  type FilterValues,
} from "../components/FilterDataTarifFormulirCard";
import TarifFormulirTable, {
  type TarifFormulir,
} from "../components/TarifFormulirTable";
import SalinDataTarifFormulirModal, {
  type SalinDataTarifFormulirPayload,
} from "../components/SalinDataTarifFormulirModal";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";
import { notifySuccess } from "../../../common/helpers/toast";

const defaultFilters: FilterValues = {
  periode: "-- Semua Periode --",
  jalur: "-- Semua Jalur --",
  gelombang: "-- Semua Gelombang --",
  sistemKuliah: "-- Semua Sistem Kuliah --",
};

export default function TarifFormulirPage() {
  document.title = "Tarif - Formulir Pendaftaran";

  const [filterForm, setFilterForm] = useState<FilterValues>(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState<FilterValues>(defaultFilters);
  const [dataList, setDataList] = useState<TarifFormulir[]>([]);

  // Modal and inline state
  const [isSalinModalOpen, setIsSalinModalOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Confirmation modal state
  const [pendingAction, setPendingAction] = useState<
    | { type: "add"; item: TarifFormulir }
    | { type: "edit"; item: TarifFormulir }
    | { type: "delete"; item: TarifFormulir }
    | null
  >(null);

  const handleFilterChange = (key: keyof FilterValues, val: string) => {
    setFilterForm((prev) => ({
      ...prev,
      [key]: val,
    }));
  };

  const handleApplyFilter = (filters: FilterValues) => {
    setAppliedFilters(filters);
  };

  const handleRequestSaveNewRow = (newItem: TarifFormulir) => {
    setPendingAction({ type: "add", item: newItem });
  };

  const handleCancelNewRow = () => {
    setIsAdding(false);
  };

  const handleStartEdit = (item: TarifFormulir) => {
    setIsAdding(false);
    setEditingId(item.id);
  };

  const handleRequestSaveEdit = (updatedItem: TarifFormulir) => {
    setPendingAction({ type: "edit", item: updatedItem });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleRequestDelete = (item: TarifFormulir) => {
    setPendingAction({ type: "delete", item });
  };

  const handleConfirmAction = () => {
    if (!pendingAction) return;

    if (pendingAction.type === "add") {
      setDataList((prev) => [pendingAction.item, ...prev]);
      setIsAdding(false);
      notifySuccess("Tarif formulir berhasil ditambahkan");
    } else if (pendingAction.type === "edit") {
      setDataList((prev) =>
        prev.map((row) =>
          row.id === pendingAction.item.id ? pendingAction.item : row,
        ),
      );
      setEditingId(null);
      notifySuccess("Tarif formulir berhasil diperbarui");
    } else if (pendingAction.type === "delete") {
      setDataList((prev) =>
        prev.filter((row) => row.id !== pendingAction.item.id),
      );
      if (editingId === pendingAction.item.id) {
        setEditingId(null);
      }
      notifySuccess("Tarif formulir berhasil dihapus");
    }

    setPendingAction(null);
  };

  const handleSalinData = (payload: SalinDataTarifFormulirPayload) => {
    console.log("Salin data:", payload);
    setIsSalinModalOpen(false);
    notifySuccess("Data tarif formulir berhasil disalin");
  };

  const filteredData = useMemo(() => {
    return dataList.filter((item) => {
      // Filter dari Card
      if (
        appliedFilters.periode &&
        !appliedFilters.periode.includes("Semua") &&
        item.periode &&
        item.periode !== appliedFilters.periode
      ) {
        return false;
      }
      if (
        appliedFilters.jalur &&
        !appliedFilters.jalur.includes("Semua") &&
        item.jalur &&
        item.jalur !== appliedFilters.jalur
      ) {
        return false;
      }
      if (
        appliedFilters.gelombang &&
        !appliedFilters.gelombang.includes("Semua") &&
        item.gelombang &&
        item.gelombang !== appliedFilters.gelombang
      ) {
        return false;
      }
      if (
        appliedFilters.sistemKuliah &&
        !appliedFilters.sistemKuliah.includes("Semua") &&
        item.sistemKuliah &&
        item.sistemKuliah !== appliedFilters.sistemKuliah
      ) {
        return false;
      }

      return true;
    });
  }, [dataList, appliedFilters]);

  return (
    <>
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-900">Tarif</h1>
        <p className="text-sm text-gray-500 mb-1">Formulir Pendaftaran</p>
      </div>

      <div>
        <FilterDataTarifFormulirCard
          value={filterForm}
          onChange={handleFilterChange}
          onFilter={handleApplyFilter}
        />
      </div>

      <div className="container shadow-md rounded-md border-t-2 border-t-green-800 p-4 mt-4 bg-white">
        <div className="flex justify-end mb-4">
          <div className="flex space-x-2">
            <IconButton
              icon={<IoCopy />}
              variant="warning"
              text="Salin Data"
              className="text-sm cursor-pointer"
              onClick={() => setIsSalinModalOpen(true)}
            />
            <IconButton
              icon={<IoMdAdd />}
              variant="success"
              text="Tambah"
              className="text-sm cursor-pointer"
              onClick={() => {
                setEditingId(null);
                setIsAdding(true);
              }}
            />
          </div>
        </div>

        <div className="mt-4">
          <TarifFormulirTable
            data={filteredData}
            isAdding={isAdding}
            editingId={editingId}
            onSaveNewRow={handleRequestSaveNewRow}
            onCancelNewRow={handleCancelNewRow}
            onStartEdit={handleStartEdit}
            onSaveEdit={handleRequestSaveEdit}
            onCancelEdit={handleCancelEdit}
            onDelete={handleRequestDelete}
          />
        </div>
      </div>

      {/* Modal Salin Data Tarif Formulir */}
      <SalinDataTarifFormulirModal
        isOpen={isSalinModalOpen}
        onClose={() => setIsSalinModalOpen(false)}
        onSalin={handleSalinData}
      />

      {/* Modal Konfirmasi Simpan / Hapus */}
      <KonfirmasiModal
        isOpen={pendingAction !== null}
        onClose={() => setPendingAction(null)}
        onConfirm={handleConfirmAction}
        title="Konfirmasi"
        message={
          pendingAction?.type === "delete"
            ? "Apakah anda yakin akan menghapus data ini?"
            : "Apakah anda yakin akan menyimpan data ini?"
        }
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
      />
    </>
  );
}
