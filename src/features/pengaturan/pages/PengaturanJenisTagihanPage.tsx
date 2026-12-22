import { useRef, useState } from "react";
import { IoMdSave } from "react-icons/io";
import IconButton from "../../../components/button/IconButton";
import FilterDataPengaturanJenisTagihanCard from "../components/FilterDataPengaturanJenisTagihanCard";
import PengaturanJenisTagihanTable, {
  type PengaturanJenisTagihanTableHandle,
} from "../components/PengaturanJenisTagihanTable";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";
import { notifySuccess } from "../../../common/helpers/toast";

let inMemoryJenisTagihanPeriode = "2024 Genap";

export default function PengaturanJenisTagihanPage() {
  document.title = "Pengaturan - Jenis Tagihan";

  const [periode, setPeriode] = useState<string>(
    () => inMemoryJenisTagihanPeriode,
  );
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [isConfirmSaveOpen, setIsConfirmSaveOpen] = useState(false);
  const tableRef = useRef<PengaturanJenisTagihanTableHandle>(null);

  const handleSaveFilter = (selectedPeriode: string) => {
    setPeriode(selectedPeriode);
    inMemoryJenisTagihanPeriode = selectedPeriode;
    setShowSuccessAlert(false);
  };

  const handleSaveSettings = () => {
    setIsConfirmSaveOpen(true);
  };

  const handleConfirmSave = () => {
    tableRef.current?.save();
    setIsConfirmSaveOpen(false);
    setShowSuccessAlert(true);
    notifySuccess("Pengaturan jenis tagihan berhasil disimpan");
  };

  return (
    <>
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium">Pengaturan</h1>
        <p className="text-sm text-gray-500 mb-1">Jenis Tagihan</p>
      </div>

      {showSuccessAlert && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded mb-4 flex justify-between items-center text-xs sm:text-sm shadow-xs transition-all">
          <span>Pengaturan jenis tagihan berhasil disimpan</span>
          <button
            type="button"
            onClick={() => setShowSuccessAlert(false)}
            className="text-emerald-800 hover:text-green-900 font-bold text-lg leading-none cursor-pointer opacity-70 hover:opacity-100"
            aria-label="Close"
          >
            &times;
          </button>
        </div>
      )}

      <div>
        <FilterDataPengaturanJenisTagihanCard
          currentPeriode={periode}
          onSaveFilter={handleSaveFilter}
        />
      </div>
      <div className="container bg-white shadow-lg rounded border-t-2 border-t-green-800 px-4 py-4 mt-4">
        <PengaturanJenisTagihanTable ref={tableRef} periode={periode} />
        <div className="flex justify-center mt-4">
          <IconButton
            icon={<IoMdSave />}
            text="Simpan Pengaturan"
            variant="success"
            onClick={handleSaveSettings}
          />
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
