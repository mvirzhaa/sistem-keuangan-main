import React, { useState } from "react";
import { IoPencil, IoTrash } from "react-icons/io5";
import { IoMdSave, IoMdRefresh } from "react-icons/io";
import ListTable, {
  type Column,
} from "../../../../components/tables/ListTable";
import TextField from "../../../../components/inputs/TextField";
import KonfirmasiModal from "../../../../components/modal/KonfirmasiModal";
import InformasiModal from "../../../../components/modal/InformasiModal";
import { notifySuccess } from "../../../../common/helpers/toast";

interface KelompokUkt {
  id: string;
  kode: string;
  nama: string;
  kipKuliah: boolean;
  isAddForm?: boolean;
  isEditing?: boolean;
}

interface KelompokUktTableProps {
  showAddForm?: boolean;
  onAddClose?: () => void;
}

const KelompokUktTable: React.FC<KelompokUktTableProps> = ({
  showAddForm = false,
  onAddClose,
}) => {
  // Sample data
  const [kelompokUktData, setKelompokUktData] = useState<KelompokUkt[]>([
    { id: "1", kode: "01", nama: "KIP Kuliah", kipKuliah: true },
    { id: "2", kode: "02", nama: "Kelompok 2", kipKuliah: false },
    { id: "3", kode: "03", nama: "Kelompok 3", kipKuliah: false },
    { id: "4", kode: "04", nama: "Kelompok 4", kipKuliah: false },
    { id: "5", kode: "05", nama: "Kelompok 5", kipKuliah: true },
    { id: "6", kode: "AFUIK", nama: "Afirmasi UIKA Bogor", kipKuliah: false },
    {
      id: "7",
      kode: "AFUK2",
      nama: "Afirmasi UIKA Bogor Skema 2",
      kipKuliah: false,
    },
    { id: "8", kode: "Alumn", nama: "Alumni", kipKuliah: false },
    { id: "9", kode: "KIP", nama: "KIP Kuliah 2024", kipKuliah: true },
    { id: "10", kode: "KRJ", nama: "Kerja Sama", kipKuliah: false },
    { id: "11", kode: "Reg", nama: "Reguler", kipKuliah: false },
  ]);

  // Form data for adding new kelompok UKT
  const [newKelompokUkt, setNewKelompokUkt] = useState<Partial<KelompokUkt>>({
    kode: "",
    nama: "",
    kipKuliah: false,
  });
  const [addError, setAddError] = useState(false);

  // For editing existing rows
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<Partial<KelompokUkt>>({});
  const [editError, setEditError] = useState(false);

  // Info & confirmation modal states
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<
    "add" | "edit" | "delete" | null
  >(null);
  const [itemToDelete, setItemToDelete] = useState<KelompokUkt | null>(null);

  // Handle input changes for new kelompok UKT
  const handleNewInputChange = (field: keyof KelompokUkt, value: any) => {
    setNewKelompokUkt((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (addError) setAddError(false);
  };

  // Handle input changes for editing kelompok UKT
  const handleEditInputChange = (field: keyof KelompokUkt, value: any) => {
    setEditFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (editError) setEditError(false);
  };

  // Handle save for new kelompok UKT
  const handleSaveNew = () => {
    if (!newKelompokUkt.kode?.trim() || !newKelompokUkt.nama?.trim()) {
      setAddError(true);
      setIsInfoModalOpen(true);
      return;
    }

    setAddError(false);
    setConfirmAction("add");
  };

  // Handle cancel for new kelompok UKT
  const handleCancelNew = () => {
    setNewKelompokUkt({
      kode: "",
      nama: "",
      kipKuliah: false,
    });
    setAddError(false);

    if (onAddClose) onAddClose();
  };

  // Start editing a row
  const handleStartEdit = (item: KelompokUkt) => {
    setEditingRowId(item.id);
    setEditError(false);
    setEditFormData({
      kode: item.kode,
      nama: item.nama,
      kipKuliah: item.kipKuliah,
    });
  };

  // Save edited data
  const handleSaveEdit = () => {
    if (!editingRowId) return;
    if (!editFormData.kode?.trim() || !editFormData.nama?.trim()) {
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

  // Handle confirmation modal
  const handleConfirmModal = () => {
    if (confirmAction === "add") {
      setKelompokUktData((prev) => [
        {
          id: `${Date.now()}`,
          kode: newKelompokUkt.kode?.trim() || "",
          nama: newKelompokUkt.nama?.trim() || "",
          kipKuliah: newKelompokUkt.kipKuliah || false,
        },
        ...prev,
      ]);
      setNewKelompokUkt({
        kode: "",
        nama: "",
        kipKuliah: false,
      });
      setAddError(false);
      if (onAddClose) onAddClose();
      notifySuccess("Kelompok UKT berhasil ditambahkan");
    } else if (confirmAction === "edit" && editingRowId) {
      setKelompokUktData((prev) =>
        prev.map((item) =>
          item.id === editingRowId
            ? {
                ...item,
                kode: editFormData.kode?.trim() || item.kode,
                nama: editFormData.nama?.trim() || item.nama,
                kipKuliah:
                  editFormData.kipKuliah !== undefined
                    ? editFormData.kipKuliah
                    : item.kipKuliah,
              }
            : item,
        ),
      );
      setEditingRowId(null);
      setEditFormData({});
      setEditError(false);
      notifySuccess("Kelompok UKT berhasil diperbarui");
    } else if (confirmAction === "delete" && itemToDelete) {
      setKelompokUktData((prev) =>
        prev.filter((item) => item.id !== itemToDelete.id),
      );
      setItemToDelete(null);
      notifySuccess("Kelompok UKT berhasil dihapus");
    }
    setConfirmAction(null);
  };

  // Prepare data for ListTable
  const tableData = React.useMemo(() => {
    if (!showAddForm) return kelompokUktData;

    // Add a virtual "form" row at the top
    return [
      {
        id: "add-form",
        kode: "",
        nama: "",
        kipKuliah: false,
        isAddForm: true,
      } as KelompokUkt,
      ...kelompokUktData,
    ];
  }, [kelompokUktData, showAddForm]);

  // Define columns for ListTable
  const columns: Column<KelompokUkt>[] = [
    {
      key: "kode",
      header: "Kode",
      width: "25%",
      render: (item) => {
        if (item.isAddForm) {
          return (
            <TextField
              value={newKelompokUkt.kode || ""}
              onChange={(e) => handleNewInputChange("kode", e)}
              placeholder="Kode"
              className="w-full text-xs"
              inputClassName={
                addError && !newKelompokUkt.kode?.trim()
                  ? "!border-red-500 ring-1 ring-red-500"
                  : ""
              }
            />
          );
        }

        if (item.id === editingRowId) {
          return (
            <TextField
              value={editFormData.kode || ""}
              onChange={(e) => handleEditInputChange("kode", e)}
              className="w-full text-xs"
              inputClassName={
                editError && !editFormData.kode?.trim()
                  ? "!border-red-500 ring-1 ring-red-500"
                  : ""
              }
            />
          );
        }

        return item.kode;
      },
    },
    {
      key: "nama",
      header: "Nama",
      width: "40%",
      render: (item) => {
        if (item.isAddForm) {
          return (
            <TextField
              value={newKelompokUkt.nama || ""}
              onChange={(e) => handleNewInputChange("nama", e)}
              placeholder="Nama"
              className="w-full text-xs"
              inputClassName={
                addError && !newKelompokUkt.nama?.trim()
                  ? "!border-red-500 ring-1 ring-red-500"
                  : ""
              }
            />
          );
        }

        if (item.id === editingRowId) {
          return (
            <TextField
              value={editFormData.nama || ""}
              onChange={(e) => handleEditInputChange("nama", e)}
              className="w-full text-xs"
              inputClassName={
                editError && !editFormData.nama?.trim()
                  ? "!border-red-500 ring-1 ring-red-500"
                  : ""
              }
            />
          );
        }

        return item.nama;
      },
    },
    {
      key: "kipKuliah",
      header: "KIP Kuliah?",
      width: "15%",
      className: "text-center",
      render: (item) => {
        if (item.isAddForm) {
          return (
            <div className="flex justify-center">
              <input
                type="checkbox"
                checked={newKelompokUkt.kipKuliah || false}
                onChange={(e) =>
                  handleNewInputChange("kipKuliah", e.target.checked)
                }
                className="h-5 w-5 text-green-600 border-gray-300 rounded"
              />
            </div>
          );
        }

        if (item.id === editingRowId) {
          return (
            <div className="flex justify-center">
              <input
                type="checkbox"
                checked={editFormData.kipKuliah || false}
                onChange={(e) =>
                  handleEditInputChange("kipKuliah", e.target.checked)
                }
                className="h-5 w-5 text-green-600 border-gray-300 rounded"
              />
            </div>
          );
        }

        return item.kipKuliah ? (
          <span className="text-green-600 text-xl">✓</span>
        ) : (
          <span className="text-red-600 text-xl">✕</span>
        );
      },
    },
    {
      key: "aksi",
      header: "Aksi",
      width: "20%",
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
          <div className="flex justify-center space-x-1 ">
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
              onClick={() => {
                setItemToDelete(item);
                setConfirmAction("delete");
              }}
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
          showFooter={true}
          emptyMessage="Tidak ada data kelompok UKT"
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
          setItemToDelete(null);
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

export default KelompokUktTable;
