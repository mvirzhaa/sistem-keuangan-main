import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { IoChevronBack, IoPencil, IoSave, IoInformationCircle } from "react-icons/io5";
import { IoMdRefresh, IoMdSearch } from "react-icons/io";
import { ROUTES } from "../../../../common/routes/routes";
import KonfirmasiModal from "../../../../components/modal/KonfirmasiModal";
import { notifySuccess } from "../../../../common/helpers/toast";

interface MetodePembayaranDetailData {
  noUrut: string;
  metodePembayaran: string;
  channel: string;
  idChannel: string;
  jenisPembayaran: string;
  jumlahDigitVA: string;
  prefixVA: string;
  format: string;
  linkUrl: string;
  nomorRekening: string;
  namaPemilikRekening: string;
  nominalMaksimal: string;
  biayaAdmin: string;
  statusEdufin: boolean;
  dokuPaymentLink: boolean;
}

export default function DetailPengaturanMetodePembayaranPage() {
  document.title = "Detail Pengaturan Metode Pembayaran";
  const navigate = useNavigate();
  const location = useLocation();

  // Read item from navigation state or default to Bank Muamalat (Gambar 2)
  const passedItem = location.state?.item;

  const initialData: MetodePembayaranDetailData = {
    noUrut: "",
    metodePembayaran: "EduFin",
    channel: passedItem?.metodePembayaran || "Bank Muamalat",
    idChannel: passedItem?.idChannel || "Muamalat",
    jenisPembayaran: passedItem?.jenisPembayaran || "Virtual Account",
    jumlahDigitVA:
      passedItem?.idChannel === "Tokopedia"
        ? "11"
        : passedItem?.idChannel === "Shopee"
          ? "16"
          : "16",
    prefixVA: passedItem?.prefixVA || (passedItem?.idChannel === "Tokopedia" ? "" : "709906"),
    format:
      passedItem?.idChannel === "Tokopedia"
        ? ""
        : '$uid=str_pad($idva, 10, "0", STR_PAD_LEFT);',
    linkUrl: "",
    nomorRekening:
      passedItem?.nomorRekening && passedItem.nomorRekening !== "--"
        ? passedItem.nomorRekening
        : "",
    namaPemilikRekening: "",
    nominalMaksimal: "",
    biayaAdmin: "4.000,00",
    statusEdufin: passedItem?.statusEdufin ?? true,
    dokuPaymentLink: false,
  };

  const [formData] = useState<MetodePembayaranDetailData>(initialData);
  const [isEdit, setIsEdit] = useState(false);
  const [isConfirmSaveOpen, setIsConfirmSaveOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSave = () => {
    setIsConfirmSaveOpen(true);
  };

  const handleConfirmSave = () => {
    setIsConfirmSaveOpen(false);
    setIsEdit(false);
    notifySuccess("Pengaturan metode pembayaran berhasil disimpan");
  };

  const handleCancel = () => {
    setIsEdit(false);
  };

  return (
    <>
      {/* Header with Title and Subtitle */}
      <div className="flex flex-wrap items-baseline gap-2 mb-4">
        <h1 className="text-2xl font-medium text-gray-800">
          Pengaturan Metode Pembayaran
        </h1>
        <span className="text-gray-400 text-sm font-normal">
          Detail Pengaturan Metode Pembayaran
        </span>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-md shadow-md border-t-2 border-t-green-800 p-5 sm:p-6">
        {/* Top Action Bar matching Gambar 2 and Gambar 3 */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
          {/* Search Input on Left */}
          <div className="flex items-center w-full sm:w-auto">
            <input
              type="text"
              placeholder="Cari Pengaturan Metode Pembayaran"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border border-gray-300 rounded-l px-3 py-1.5 text-xs sm:text-sm w-full sm:w-80 focus:outline-none focus:border-blue-500 bg-white"
            />
            <button
              type="button"
              className="bg-green-600 hover:bg-green-700 text-white px-3.5 py-2 rounded-r flex items-center justify-center transition-colors cursor-pointer shrink-0"
              title="Cari"
            >
              <IoMdSearch size={16} />
            </button>
          </div>

          {/* Action Buttons on Right */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={() =>
                navigate(ROUTES.REFERENSI.PEMBAYARAN.PENGATURAN_METODE_PEMBAYARAN)
              }
              className="bg-cyan-500 hover:bg-cyan-500 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <IoChevronBack size={15} />
              <span>Kembali ke Daftar</span>
            </button>

            {!isEdit ? (
              <button
                type="button"
                onClick={() => setIsEdit(true)}
                className="bg-amber-500 hover:bg-amber-500 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <IoPencil size={15} />
                <span>Edit</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleSave}
                  className="bg-green-600 hover:bg-green-700 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <IoSave size={15} />
                  <span>Simpan</span>
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-amber-500 hover:bg-amber-500 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <IoMdRefresh size={15} />
                  <span>Batal</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Section 1: Detail Metode Pembayaran */}
        <div className="mb-8">
          <div className="border-b-2 border-emerald-600 pb-2 mb-4">
            <h2 className="text-lg font-bold text-emerald-800">
              Detail Metode Pembayaran
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-1 text-xs sm:text-sm">
            {/* Left Column */}
            <div className="divide-y divide-gray-100">
              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">No Urut</span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.noUrut || ""}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">
                  Metode Pembayaran
                </span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.metodePembayaran}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">Channel</span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.channel}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">ID Channel</span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.idChannel}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">
                  Jenis Pembayaran
                </span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.jenisPembayaran}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">
                  Jumlah Digit VA
                </span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.jumlahDigitVA}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">Prefix VA</span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.prefixVA || ""}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">Format</span>
                <span className="flex-1 text-gray-800 font-normal text-xs">
                  {formData.format || ""}
                </span>
              </div>
            </div>

            {/* Right Column */}
            <div className="divide-y divide-gray-100">
              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">Link URL</span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.linkUrl || ""}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">
                  Nomor Rekening
                </span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.nomorRekening || ""}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">
                  Nama Pemilik Rekening
                </span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.namaPemilikRekening || ""}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">
                  Nominal Maksimal
                </span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.nominalMaksimal || ""}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">Biaya Admin</span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.biayaAdmin}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">
                  Status Edufin Aktif?
                </span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.statusEdufin ? (
                    <span className="text-green-600 font-bold text-base leading-none">
                      ✓
                    </span>
                  ) : (
                    <span className="text-red-600 font-bold text-base leading-none">
                      ✗
                    </span>
                  )}
                </span>
              </div>

              <div className="py-2.5 flex items-center">
                <span className="w-48 font-bold text-blue-700">
                  Doku Payment Link?
                </span>
                <span className="flex-1 text-gray-800 font-normal">
                  {formData.dokuPaymentLink ? (
                    <span className="text-green-600 font-bold text-base leading-none">
                      ✓
                    </span>
                  ) : (
                    <span className="text-red-600 font-bold text-base leading-none">
                      ✗
                    </span>
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Aturan Penerapan Periode Masuk */}
        <div>
          <div className="border-b-2 border-emerald-600 pb-2 mb-4">
            <h2 className="text-lg font-bold text-emerald-800">
              Aturan Penerapan Periode Masuk
            </h2>
          </div>

          <div className="space-y-1.5">
            <div className="text-sm font-bold text-blue-700">
              Periode Masuk Mahasiswa & Pendaftar Baru
            </div>
            <div className="text-sm text-gray-700">
              Diterapkan pada semua periode masuk dan seterusnya
            </div>
            {isEdit && (
              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-blue-700 mt-3 bg-blue-50/50 p-2 rounded">
                <IoInformationCircle className="text-base text-blue-600 shrink-0" />
                <span>
                  Tidak dapat diubah, karena Aturan Periode Masuk tidak aktif
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
      <KonfirmasiModal
        isOpen={isConfirmSaveOpen}
        onClose={() => setIsConfirmSaveOpen(false)}
        onConfirm={handleConfirmSave}
        title="Konfirmasi"
        message="Apakah anda yakin akan menyimpan data ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
      />
    </>
  );
}
