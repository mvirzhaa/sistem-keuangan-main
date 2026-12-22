import React, { useState, useMemo } from "react";
import Dropdown from "../../../../components/inputs/Dropdown";
import TextField from "../../../../components/inputs/TextField";
import IconButton from "../../../../components/button/IconButton";
import { IoMdAdd, IoMdRefresh, IoMdSearch } from "react-icons/io";
import ChannelPembayaranSiakadTable, {
  type ChannelPembayaranSiakad,
} from "./ChannelPembayaranSiakadTable";
import { notifySuccess } from "../../../../common/helpers/toast";
import KonfirmasiModal from "../../../../components/modal/KonfirmasiModal";
import InformasiModal from "../../../../components/modal/InformasiModal";

const initialSiakadData: ChannelPembayaranSiakad[] = [
  {
    id: "1",
    kode: "01",
    nama: "Bank Syariah Indonesia",
    logo: "bank_BSI.png",
    aktif: true,
  },
  {
    id: "2",
    kode: "02",
    nama: "BPRS Amanah Ummah",
    logo: "bank_amanah Ummah",
    aktif: true,
  },
  {
    id: "3",
    kode: "03",
    nama: "Tokopedia",
    logo: "bank_tokped.png",
    aktif: true,
  },
  {
    id: "4",
    kode: "ACH",
    nama: "Bank Aceh",
    logo: "bank_aceh.png",
    aktif: false,
  },
  {
    id: "5",
    kode: "BCA",
    nama: "Bank Central Asia",
    logo: "bank_bca.png",
    aktif: false,
  },
  {
    id: "6",
    kode: "BTS",
    nama: "BTN Syariah",
    logo: "bank_btnsyariah.png",
    aktif: false,
  },
  {
    id: "7",
    kode: "KSR",
    nama: "Kasir BASK UiKA",
    logo: "bank_Bask",
    aktif: true,
  },
  {
    id: "8",
    kode: "MUA",
    nama: "Bank Muamalat",
    logo: "bank_muamalat.png",
    aktif: true,
  },
  {
    id: "9",
    kode: "NAG",
    nama: "Bank Nagari",
    logo: "bank_nagari.png",
    aktif: false,
  },
  {
    id: "10",
    kode: "OVO",
    nama: "OVO",
    logo: "bank_OVO",
    aktif: true,
  },
];

const ChannelPembayaranSiakadSection: React.FC = () => {
  // Data state
  const [channelData, setChannelData] =
    useState<ChannelPembayaranSiakad[]>(initialSiakadData);

  // Search state
  const searchCategoryOptions = ["-- Semua --", "Kode", "Nama", "Logo"];
  const [searchCategory, setSearchCategory] = useState("-- Semua --");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Add, Edit & Modal states
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [pendingSave, setPendingSave] = useState<
    { type: "add" | "edit"; item: ChannelPembayaranSiakad } | null
  >(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] =
    useState<ChannelPembayaranSiakad | null>(null);

  // Search handlers
  const handleSearch = () => {
    setSearchQuery(searchInput.trim());
  };

  const handleReset = () => {
    setSearchInput("");
    setSearchQuery("");
    setSearchCategory("-- Semua --");
  };

  // Add, Edit, Delete handlers
  const handleSaveAdd = (newItem: ChannelPembayaranSiakad) => {
    setPendingSave({ type: "add", item: newItem });
  };

  const handleCancelAdd = () => {
    setIsAdding(false);
  };

  const handleUpdateItem = (updatedItem: ChannelPembayaranSiakad) => {
    setPendingSave({ type: "edit", item: updatedItem });
  };

  const handleConfirmSave = () => {
    if (!pendingSave) return;
    if (pendingSave.type === "add") {
      setChannelData((prev) => [pendingSave.item, ...prev]);
      setIsAdding(false);
      notifySuccess("Channel pembayaran berhasil ditambahkan");
    } else {
      setChannelData((prev) =>
        prev.map((item) =>
          item.id === pendingSave.item.id ? pendingSave.item : item,
        ),
      );
      setEditingId(null);
      notifySuccess("Channel pembayaran berhasil diperbarui");
    }
    setPendingSave(null);
  };

  const handleDeleteItem = (item: ChannelPembayaranSiakad) => {
    setItemToDelete(item);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      setChannelData((prev) =>
        prev.filter((item) => item.id !== itemToDelete.id),
      );
      setItemToDelete(null);
      notifySuccess("Channel pembayaran berhasil dihapus");
    }
    setIsDeleteModalOpen(false);
  };

  // Filtered Data based on Search
  const filteredData = useMemo(() => {
    if (!searchQuery) return channelData;
    const query = searchQuery.toLowerCase();

    return channelData.filter((item) => {
      if (searchCategory === "Kode") {
        return item.kode.toLowerCase().includes(query);
      } else if (searchCategory === "Nama") {
        return item.nama.toLowerCase().includes(query);
      } else if (searchCategory === "Logo") {
        return item.logo.toLowerCase().includes(query);
      } else {
        return (
          item.kode.toLowerCase().includes(query) ||
          item.nama.toLowerCase().includes(query) ||
          item.logo.toLowerCase().includes(query)
        );
      }
    });
  }, [channelData, searchQuery, searchCategory]);

  return (
    <>
      {/* Search & Actions Header (Image 1) */}
      <div className="flex flex-col sm:flex-row space-y-2 justify-between mb-4">
        <div className="flex flex-col sm:flex-row space-x-0 sm:space-x-4 space-y-2 sm:space-y-0 items-start sm:items-center">
          <Dropdown
            options={searchCategoryOptions}
            value={searchCategory}
            defaultValue="-- Semua --"
            onChange={(value) => setSearchCategory(value)}
            className="w-40 text-xs"
          />
          <div className="flex items-center">
            <TextField
              placeholder="Cari Channel Pembayaran"
              value={searchInput}
              onChange={(value) => setSearchInput(value)}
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
              title="Reset Pencarian"
            />
          </div>
        </div>

        <div className="flex space-x-2">
          <IconButton
            icon={<IoMdAdd />}
            responsive={false}
            text="Tambah"
            variant="success"
            className="text-sm"
            onClick={() => {
              setEditingId(null);
              setIsAdding(true);
            }}
          />
        </div>
      </div>

      {/* Table (Image 1 & Inline Edit Image 2) */}
      <ChannelPembayaranSiakadTable
        data={filteredData}
        isAdding={isAdding}
        editingId={editingId}
        onStartEdit={(id) => {
          setIsAdding(false);
          setEditingId(id);
        }}
        onCancelEdit={() => setEditingId(null)}
        onSaveAdd={handleSaveAdd}
        onCancelAdd={handleCancelAdd}
        onUpdateItem={handleUpdateItem}
        onDeleteItem={handleDeleteItem}
        onValidationError={() => setIsInfoModalOpen(true)}
      />

      {/* Validation Modal */}
      <InformasiModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        title="Informasi"
        message="Mohon mengisi isian yang bergaris merah"
        buttonText="Oke"
      />

      {/* Save Confirmation Modal */}
      <KonfirmasiModal
        isOpen={pendingSave !== null}
        onClose={() => setPendingSave(null)}
        onConfirm={handleConfirmSave}
        title="Konfirmasi"
        message="Apakah anda yakin akan menyimpan data ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
      />

      {/* Delete Confirmation Modal (Image 3) */}
      <KonfirmasiModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setItemToDelete(null);
          setIsDeleteModalOpen(false);
        }}
        onConfirm={handleConfirmDelete}
        title="Konfirmasi"
        message="Apakah anda yakin akan menghapus data ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
      />
    </>
  );
};

export default ChannelPembayaranSiakadSection;
