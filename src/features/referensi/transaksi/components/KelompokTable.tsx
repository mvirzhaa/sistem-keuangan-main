import React, { useState } from "react";
import { IoPencil, IoTrash } from "react-icons/io5";
import { IoMdSave, IoMdRefresh, IoMdAdd } from "react-icons/io";
import Dropdown from "../../../../components/inputs/Dropdown";
import ListTable, {
  type Column,
} from "../../../../components/tables/ListTable";
import TextField from "../../../../components/inputs/TextField";
import KonfirmasiModal from "../../../../components/modal/KonfirmasiModal";
import InformasiModal from "../../../../components/modal/InformasiModal";
import { notifySuccess } from "../../../../common/helpers/toast";

export interface KelompokItem {
  id: string;
  kode: string;
  nama: string;
  jenisUser: string;
  jenisTransaksi?: string;
}

interface KelompokTableProps {
  filterJenisTransaksi?: string;
}

const defaultKelompokItems: KelompokItem[] = [
  {
    id: "1",
    kode: "01",
    nama: "Kuliah",
    jenisUser: "Mahasiswa & Pendaftar",
    jenisTransaksi: "INV - Tagihan",
  },
  {
    id: "2",
    kode: "02",
    nama: "Wisuda",
    jenisUser: "Mahasiswa",
    jenisTransaksi: "INV - Tagihan",
  },
  {
    id: "3",
    kode: "03",
    nama: "Formulir",
    jenisUser: "Pendaftar",
    jenisTransaksi: "PAY - Pembayaran",
  },
  {
    id: "4",
    kode: "100",
    nama: "KIP Kuliah",
    jenisUser: "Mahasiswa",
    jenisTransaksi: "INV - Tagihan",
  },
  {
    id: "5",
    kode: "DP",
    nama: "Deposit Mahasiswa",
    jenisUser: "Mahasiswa",
    jenisTransaksi: "DEP - Deposit",
  },
  {
    id: "6",
    kode: "VA",
    nama: "Pembayaran Virtual Account",
    jenisUser: "Mahasiswa & Pendaftar",
    jenisTransaksi: "PAY - Pembayaran",
  },
];

const jenisUserOptions = [
  "Mahasiswa",
  "Pendaftar",
  "Mahasiswa & Pendaftar",
  "Dosen",
  "Karyawan",
  "Alumni",
];

const KelompokTable: React.FC<KelompokTableProps> = ({
  filterJenisTransaksi = "-- Semua Jenis Transaksi --",
}) => {
  const [items, setItems] = useState<KelompokItem[]>(defaultKelompokItems);

  // Add inline state
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState<{
    kode: string;
    nama: string;
    jenisUser: string;
  }>({
    kode: "",
    nama: "",
    jenisUser: "Mahasiswa",
  });
  const [addError, setAddError] = useState(false);

  // Edit inline state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editItem, setEditItem] = useState<{
    kode: string;
    nama: string;
    jenisUser: string;
  }>({
    kode: "",
    nama: "",
    jenisUser: "Mahasiswa",
  });
  const [editError, setEditError] = useState(false);

  // Confirmation & info modal states
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<
    "add" | "edit" | "delete" | null
  >(null);
  const [itemToDeleteId, setItemToDeleteId] = useState<string | null>(null);

  const handleAddClick = () => {
    setEditingId(null);
    setEditError(false);
    setAddError(false);
    setNewItem({
      kode: "",
      nama: "",
      jenisUser: "Mahasiswa",
    });
    setIsAdding(true);
  };

  const handleSaveNew = () => {
    if (!newItem.kode.trim() || !newItem.nama.trim()) {
      setAddError(true);
      setIsInfoModalOpen(true);
      return;
    }

    setAddError(false);
    setConfirmAction("add");
  };

  const handleCancelNew = () => {
    setIsAdding(false);
    setAddError(false);
  };

  const handleStartEdit = (item: KelompokItem) => {
    setIsAdding(false);
    setAddError(false);
    setEditError(false);
    setEditingId(item.id);
    setEditItem({
      kode: item.kode,
      nama: item.nama,
      jenisUser: item.jenisUser,
    });
  };

  const handleSaveEdit = () => {
    if (!editingId) return;
    if (!editItem.kode.trim() || !editItem.nama.trim()) {
      setEditError(true);
      setIsInfoModalOpen(true);
      return;
    }

    setEditError(false);
    setConfirmAction("edit");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditError(false);
  };

  const handleDeleteClick = (id: string) => {
    setItemToDeleteId(id);
    setConfirmAction("delete");
  };

  const handleConfirmModal = () => {
    if (confirmAction === "add") {
      const created: KelompokItem = {
        id: `item-${Date.now()}`,
        kode: newItem.kode.trim(),
        nama: newItem.nama.trim(),
        jenisUser: newItem.jenisUser,
        jenisTransaksi:
          filterJenisTransaksi &&
          filterJenisTransaksi !== "-- Semua Jenis Transaksi --"
            ? filterJenisTransaksi
            : "INV - Tagihan",
      };
      setItems((prev) => [created, ...prev]);
      setIsAdding(false);
      setAddError(false);
      notifySuccess("Data kelompok berhasil ditambahkan");
    } else if (confirmAction === "edit" && editingId) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                kode: editItem.kode.trim(),
                nama: editItem.nama.trim(),
                jenisUser: editItem.jenisUser,
              }
            : item,
        ),
      );
      setEditingId(null);
      setEditError(false);
      notifySuccess("Data kelompok berhasil diperbarui");
    } else if (confirmAction === "delete" && itemToDeleteId) {
      setItems((prev) => prev.filter((item) => item.id !== itemToDeleteId));
      if (editingId === itemToDeleteId) {
        setEditingId(null);
      }
      setItemToDeleteId(null);
      notifySuccess("Data kelompok berhasil dihapus");
    }
    setConfirmAction(null);
  };

  const filteredItems = React.useMemo(() => {
    if (
      !filterJenisTransaksi ||
      filterJenisTransaksi === "-- Semua Jenis Transaksi --" ||
      filterJenisTransaksi === "-- Semua --"
    ) {
      return items;
    }
    return items.filter(
      (item) => item.jenisTransaksi === filterJenisTransaksi,
    );
  }, [items, filterJenisTransaksi]);

  const columns: Column<KelompokItem>[] = [
    {
      key: "kode",
      header: "Kode",
      width: "18%",
      render: (item) => {
        if (editingId === item.id) {
          return (
            <TextField
              value={editItem.kode}
              onChange={(value) => {
                setEditItem((prev) => ({ ...prev, kode: value }));
                setEditError(false);
              }}
              placeholder="Kode"
              className="w-full"
              inputClassName={
                editError && !editItem.kode.trim()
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
      width: "37%",
      render: (item) => {
        if (editingId === item.id) {
          return (
            <TextField
              value={editItem.nama}
              onChange={(value) => {
                setEditItem((prev) => ({ ...prev, nama: value }));
                setEditError(false);
              }}
              placeholder="Nama"
              className="w-full"
              inputClassName={
                editError && !editItem.nama.trim()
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
      key: "jenisUser",
      header: "Jenis User",
      width: "30%",
      render: (item) => {
        if (editingId === item.id) {
          return (
            <Dropdown
              options={jenisUserOptions}
              value={editItem.jenisUser}
              onChange={(value) =>
                setEditItem((prev) => ({ ...prev, jenisUser: value }))
              }
              className="w-full"
            />
          );
        }
        return item.jenisUser;
      },
    },
    {
      key: "actions",
      header: "Aksi",
      width: "15%",
      className: "text-center",
      render: (item) => {
        if (editingId === item.id) {
          return (
            <div className="flex justify-center space-x-1">
              <button
                type="button"
                onClick={handleSaveEdit}
                className="p-1.5 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer transition-colors"
                title="Simpan"
              >
                <IoMdSave size={16} />
              </button>
              <button
                type="button"
                onClick={handleCancelEdit}
                className="p-1.5 bg-amber-500 text-white rounded hover:bg-amber-500 cursor-pointer transition-colors"
                title="Batal"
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
              onClick={() => handleStartEdit(item)}
              className="p-1.5 bg-amber-500 text-white rounded hover:bg-amber-500 cursor-pointer transition-colors"
              title="Edit"
            >
              <IoPencil size={15} />
            </button>
            <button
              type="button"
              onClick={() => handleDeleteClick(item.id)}
              className="p-1.5 bg-red-600 text-white rounded hover:bg-red-700 cursor-pointer transition-colors"
              title="Hapus"
            >
              <IoTrash size={15} />
            </button>
          </div>
        );
      },
    },
  ];

  const topRow = isAdding ? (
    <tr className="bg-blue-50/40 border-b border-gray-200">
      <td className="p-2.5">
        <TextField
          value={newItem.kode}
          onChange={(value) => {
            setNewItem((prev) => ({ ...prev, kode: value }));
            setAddError(false);
          }}
          placeholder="Kode"
          className="w-full"
          inputClassName={
            addError && !newItem.kode.trim()
              ? "!border-red-500 ring-1 ring-red-500"
              : ""
          }
        />
      </td>
      <td className="p-2.5">
        <TextField
          value={newItem.nama}
          onChange={(value) => {
            setNewItem((prev) => ({ ...prev, nama: value }));
            setAddError(false);
          }}
          placeholder="Nama"
          className="w-full"
          inputClassName={
            addError && !newItem.nama.trim()
              ? "!border-red-500 ring-1 ring-red-500"
              : ""
          }
        />
      </td>
      <td className="p-2.5">
        <Dropdown
          options={jenisUserOptions}
          value={newItem.jenisUser}
          onChange={(value) =>
            setNewItem((prev) => ({ ...prev, jenisUser: value }))
          }
          className="w-full"
        />
      </td>
      <td className="p-2.5 text-center">
        <div className="flex justify-center space-x-1">
          <button
            type="button"
            onClick={handleSaveNew}
            className="p-1.5 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer transition-colors"
            title="Simpan"
          >
            <IoMdSave size={16} />
          </button>
          <button
            type="button"
            onClick={handleCancelNew}
            className="p-1.5 bg-amber-500 text-white rounded hover:bg-amber-500 cursor-pointer transition-colors"
            title="Batal"
          >
            <IoMdRefresh size={16} />
          </button>
        </div>
      </td>
    </tr>
  ) : null;

  return (
    <div className="shadow-md bg-white rounded-md overflow-hidden border-t-2 border-t-green-800 p-5 text-xs">
      <div className="flex justify-end mb-4">
        <button
          type="button"
          onClick={handleAddClick}
          disabled={isAdding}
          className="bg-green-600 text-white px-4 py-2 rounded-md flex items-center gap-1 hover:bg-green-700 disabled:opacity-50 cursor-pointer text-xs font-medium"
        >
          <IoMdAdd size={16} />
          <span>Tambah</span>
        </button>
      </div>

      <ListTable
        data={filteredItems}
        columns={columns}
        rowKey={(item) => item.id}
        topRow={topRow}
        emptyMessage="Data kosong"
        className="w-full"
        headerClassName="text-xs text-white"
        rowClassName={(_item, index) =>
          index % 2 === 0 ? "bg-gray-50" : "bg-white"
        }
      />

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
    </div>
  );
};

export default KelompokTable;
