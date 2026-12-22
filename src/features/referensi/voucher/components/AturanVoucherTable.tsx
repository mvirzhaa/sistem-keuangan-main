import React, { useState } from "react";
import { IoPencil, IoTrash } from "react-icons/io5";
import { IoMdSave, IoMdRefresh } from "react-icons/io";
import ListTable, {
  type Column,
} from "../../../../components/tables/ListTable";
import TextField from "../../../../components/inputs/TextField";
import Dropdown from "../../../../components/inputs/Dropdown";
import KonfirmasiModal from "../../../../components/modal/KonfirmasiModal";
import InformasiModal from "../../../../components/modal/InformasiModal";
import { notifySuccess } from "../../../../common/helpers/toast";
import {
  formatIntegerID,
  parseIntegerInput,
} from "../../../../common/helpers/currencyInput";

interface AturanVoucher {
  id: string;
  jenisAkun: string;
  maksimalNominal: number;
  isAddForm?: boolean;
  isEditing?: boolean;
}

interface AturanVoucherTableProps {
  showAddForm?: boolean;
  onAddClose?: () => void;
  selectedVoucher?: string;
}

const DEFAULT_ATURAN_BY_VOUCHER: Record<string, AturanVoucher[]> = {
  "KIP Aspirasi PKS 150 Kota Bogor - KIPASPUIKA25": [
    { id: "1", jenisAkun: "Formulir", maksimalNominal: 300000.0 },
  ],
};

const AturanVoucherTable: React.FC<AturanVoucherTableProps> = ({
  showAddForm = false,
  onAddClose,
  selectedVoucher = "KIP Aspirasi PKS 150 Kota Bogor - KIPASPUIKA25",
}) => {
  // Sample data per voucher
  const [aturanByVoucher, setAturanByVoucher] = useState<
    Record<string, AturanVoucher[]>
  >(DEFAULT_ATURAN_BY_VOUCHER);

  const aturanVoucherData = aturanByVoucher[selectedVoucher] || [];

  const setAturanVoucherData = (
    updater: (prev: AturanVoucher[]) => AturanVoucher[],
  ) => {
    setAturanByVoucher((prev) => ({
      ...prev,
      [selectedVoucher]: updater(prev[selectedVoucher] || []),
    }));
  };

  // Info & confirmation modal state
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<
    "add" | "edit" | "delete" | null
  >(null);
  const [itemToDeleteId, setItemToDeleteId] = useState<string | null>(null);

  // Form data for adding new aturan voucher
  const [newAturanVoucher, setNewAturanVoucher] = useState<
    Partial<AturanVoucher>
  >({
    jenisAkun: "",
    maksimalNominal: 0,
  });
  const [addError, setAddError] = useState(false);

  // For editing existing rows
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<Partial<AturanVoucher>>({});
  const [editError, setEditError] = useState(false);

  // Sample options for jenis akun dropdown
  const jenisAkunOptions = [
    "-- Pilih Jenis Akun --",
    "Formulir",
    "SPP",
    "SKS",
    "Ujian Akhir Semester",
    "Uang Gedung",
    "UKT",
    "Registrasi Ulang",
  ];

  // Handle input changes for new aturan voucher
  const handleNewInputChange = (field: keyof AturanVoucher, value: any) => {
    setNewAturanVoucher((prev) => ({
      ...prev,
      [field]:
        field === "maksimalNominal"
          ? parseIntegerInput(String(value))
          : value,
    }));
    if (addError) setAddError(false);
  };

  // Handle input changes for editing aturan voucher
  const handleEditInputChange = (field: keyof AturanVoucher, value: any) => {
    setEditFormData((prev) => ({
      ...prev,
      [field]:
        field === "maksimalNominal"
          ? parseIntegerInput(String(value))
          : value,
    }));
    if (editError) setEditError(false);
  };

  // Format currency
  const formatCurrency = (value: number): string => {
    return value.toLocaleString("id-ID", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // Handle save for new aturan voucher
  const handleSaveNew = () => {
    const jenisValid =
      Boolean(newAturanVoucher.jenisAkun?.trim()) &&
      !newAturanVoucher.jenisAkun?.startsWith("-- Pilih");
    const nominalValid = (newAturanVoucher.maksimalNominal ?? 0) > 0;

    if (!jenisValid || !nominalValid) {
      setAddError(true);
      setIsInfoModalOpen(true);
      return;
    }

    setAddError(false);
    setConfirmAction("add");
  };

  // Handle cancel for new aturan voucher
  const handleCancelNew = () => {
    setNewAturanVoucher({
      jenisAkun: "",
      maksimalNominal: 0,
    });
    setAddError(false);

    if (onAddClose) onAddClose();
  };

  // Start editing a row
  const handleStartEdit = (item: AturanVoucher) => {
    setEditingRowId(item.id);
    setEditError(false);
    setEditFormData({
      jenisAkun: item.jenisAkun,
      maksimalNominal: item.maksimalNominal,
    });
  };

  // Save edited data
  const handleSaveEdit = () => {
    if (!editingRowId) return;
    const jenisValid =
      Boolean(editFormData.jenisAkun?.trim()) &&
      !editFormData.jenisAkun?.startsWith("-- Pilih");
    const nominalValid = (editFormData.maksimalNominal ?? 0) > 0;

    if (!jenisValid || !nominalValid) {
      setEditError(true);
      setIsInfoModalOpen(true);
      return;
    }

    setEditError(false);
    setConfirmAction("edit");
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingRowId(null);
    setEditFormData({});
    setEditError(false);
  };

  // Handle delete trigger
  const handleDelete = (id: string) => {
    setItemToDeleteId(id);
    setConfirmAction("delete");
  };

  // Confirm add / edit / delete
  const handleConfirmModal = () => {
    if (confirmAction === "add") {
      setAturanVoucherData((prev) => [
        ...prev,
        {
          id: `${Date.now()}`,
          jenisAkun: newAturanVoucher.jenisAkun || "",
          maksimalNominal: newAturanVoucher.maksimalNominal || 0,
        },
      ]);
      setNewAturanVoucher({
        jenisAkun: "",
        maksimalNominal: 0,
      });
      setAddError(false);
      if (onAddClose) onAddClose();
      notifySuccess("Aturan voucher berhasil ditambahkan");
    } else if (confirmAction === "edit" && editingRowId) {
      setAturanVoucherData((prev) =>
        prev.map((item) =>
          item.id === editingRowId
            ? {
                ...item,
                jenisAkun: editFormData.jenisAkun || item.jenisAkun,
                maksimalNominal:
                  editFormData.maksimalNominal !== undefined
                    ? editFormData.maksimalNominal
                    : item.maksimalNominal,
              }
            : item,
        ),
      );
      setEditingRowId(null);
      setEditFormData({});
      setEditError(false);
      notifySuccess("Aturan voucher berhasil diperbarui");
    } else if (confirmAction === "delete" && itemToDeleteId) {
      setAturanVoucherData((prev) =>
        prev.filter((item) => item.id !== itemToDeleteId),
      );
      setItemToDeleteId(null);
      notifySuccess("Aturan voucher berhasil dihapus");
    }
    setConfirmAction(null);
  };

  // Prepare data for ListTable
  const tableData = React.useMemo(() => {
    if (!showAddForm) return aturanVoucherData;

    // Add a virtual "form" row at the top
    return [
      {
        id: "add-form",
        jenisAkun: "",
        maksimalNominal: 0,
        isAddForm: true,
      } as AturanVoucher,
      ...aturanVoucherData,
    ];
  }, [aturanVoucherData, showAddForm]);

  // Define columns for ListTable
  const columns: Column<AturanVoucher>[] = [
    {
      key: "jenisAkun",
      header: "Jenis Akun",
      width: "40%",
      render: (item) => {
        if (item.isAddForm) {
          const jenisInvalid =
            addError &&
            (!newAturanVoucher.jenisAkun?.trim() ||
              newAturanVoucher.jenisAkun.startsWith("-- Pilih"));
          return (
            <Dropdown
              options={jenisAkunOptions}
              value={newAturanVoucher.jenisAkun || "-- Pilih Jenis Akun --"}
              defaultValue={
                newAturanVoucher.jenisAkun || "-- Pilih Jenis Akun --"
              }
              onChange={(value) => handleNewInputChange("jenisAkun", value)}
              error={jenisInvalid}
              className="w-full text-xs"
            />
          );
        }

        if (item.id === editingRowId) {
          const jenisInvalid =
            editError &&
            (!editFormData.jenisAkun?.trim() ||
              editFormData.jenisAkun.startsWith("-- Pilih"));
          return (
            <Dropdown
              options={jenisAkunOptions}
              value={editFormData.jenisAkun || "-- Pilih Jenis Akun --"}
              defaultValue={editFormData.jenisAkun || "-- Pilih Jenis Akun --"}
              onChange={(value) => handleEditInputChange("jenisAkun", value)}
              error={jenisInvalid}
              className="w-full text-xs"
            />
          );
        }

        return item.jenisAkun;
      },
    },
    {
      key: "maksimalNominal",
      header: "Maksimal Nominal",
      width: "45%",
      className: "text-right",
      render: (item) => {
        if (item.isAddForm) {
          return (
            <TextField
              value={
                (newAturanVoucher.maksimalNominal ?? 0) > 0
                  ? formatIntegerID(newAturanVoucher.maksimalNominal ?? 0)
                  : ""
              }
              onChange={(e) => handleNewInputChange("maksimalNominal", e)}
              placeholder="0"
              className="w-full text-xs"
              inputClassName={`text-right ${
                addError && (newAturanVoucher.maksimalNominal ?? 0) <= 0
                  ? "!border-red-500 ring-1 ring-red-500"
                  : ""
              }`}
            />
          );
        }

        if (item.id === editingRowId) {
          return (
            <TextField
              value={
                (editFormData.maksimalNominal ?? 0) > 0
                  ? formatIntegerID(editFormData.maksimalNominal ?? 0)
                  : ""
              }
              onChange={(e) => handleEditInputChange("maksimalNominal", e)}
              placeholder="0"
              className="w-full text-xs"
              inputClassName={`text-right ${
                editError && (editFormData.maksimalNominal ?? 0) <= 0
                  ? "!border-red-500 ring-1 ring-red-500"
                  : ""
              }`}
            />
          );
        }

        return formatCurrency(item.maksimalNominal);
      },
    },
    {
      key: "aksi",
      header: "Aksi",
      width: "15%",
      className: "text-center",
      render: (item) => {
        if (item.isAddForm) {
          return (
            <div className="flex justify-center space-x-1">
              <button
                type="button"
                className="p-1.5 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer transition-colors"
                title="Simpan"
                onClick={handleSaveNew}
              >
                <IoMdSave size={16} />
              </button>
              <button
                type="button"
                className="p-1.5 bg-amber-500 text-white rounded hover:bg-amber-500 cursor-pointer transition-colors"
                title="Batal"
                onClick={handleCancelNew}
              >
                <IoMdRefresh size={16} />
              </button>
            </div>
          );
        }

        if (item.id === editingRowId) {
          return (
            <div className="flex justify-center space-x-1">
              <button
                type="button"
                className="p-1.5 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer transition-colors"
                title="Simpan"
                onClick={handleSaveEdit}
              >
                <IoMdSave size={16} />
              </button>
              <button
                type="button"
                className="p-1.5 bg-amber-500 text-white rounded hover:bg-amber-500 cursor-pointer transition-colors"
                title="Batal"
                onClick={handleCancelEdit}
              >
                <IoMdRefresh size={16} />
              </button>
            </div>
          );
        }

        return (
          <div className="flex justify-center space-x-1">
            <button
              type="button"
              className="p-1.5 bg-amber-500 text-white rounded hover:bg-amber-500 cursor-pointer"
              title="Edit"
              onClick={() => handleStartEdit(item)}
            >
              <IoPencil size={16} />
            </button>
            <button
              type="button"
              className="p-1.5 bg-red-600 text-white rounded hover:bg-red-700 cursor-pointer"
              title="Hapus"
              onClick={() => handleDelete(item.id)}
            >
              <IoTrash size={16} />
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <div className="overflow-x-auto text-xs">
        <ListTable
          data={tableData}
          columns={columns}
          rowKey={(item) => item.id}
          headerClassName="text-white"
          rowClassName={(item) => {
            if (item.isAddForm) return "bg-blue-50";
            if (item.id === editingRowId) return "bg-yellow-50";
            return "";
          }}
          showFooter={false}
          emptyMessage="Tidak ada data aturan voucher"
        />
      </div>

      <InformasiModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        title="Informasi"
        message="Mohon mengisi isian yang bergaris merah"
        buttonText="Oke"
      />

      <KonfirmasiModal
        isOpen={confirmAction !== null}
        onClose={() => {
          setConfirmAction(null);
          setItemToDeleteId(null);
        }}
        onConfirm={handleConfirmModal}
        title="Konfirmasi"
        message={
          confirmAction === "delete"
            ? "Apakah anda yakin akan menghapus data ini?"
            : "Apakah anda yakin akan menyimpan data ini?"
        }
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
      />
    </>
  );
};

export default AturanVoucherTable;
