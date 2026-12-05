import React from "react";
import BaseModal from "../../../components/modal/BaseModal";
import ListTable, { type Column } from "../../../components/tables/ListTable";
import {
  getStatusKeuanganBadgeClass,
  getStatusKuliahBadgeClass,
} from "../utils/statusBadgeColor";

export interface ItemTagihanDetail {
  kodeTagihan: string;
  cicilan: string;
  bulan: string;
  nominal: string;
  denda: string;
  potongan: string;
  bayar: string;
  sisaTagihan: string;
  status: string;
  pembayaran: string;
}

export interface MahasiswaTagihanDetail {
  id: string;
  nim: string;
  nama: string;
  programStudi: string;
  angkatan: string;
  noTelepon?: string;
  email?: string;
  statusKuliah: string;
  sksSemester?: string;
  statusTagihan: string;
  statusKeuangan?: string;
  isTercekal?: boolean;
  tagihanHarusDibayar?: string;
  tagihanList?: ItemTagihanDetail[];
}

interface DetailTagihanSemesterModalProps {
  isOpen: boolean;
  onClose: () => void;
  mahasiswa: MahasiswaTagihanDetail | null;
  periode?: string;
}

const DetailTagihanSemesterModal: React.FC<DetailTagihanSemesterModalProps> = ({
  isOpen,
  onClose,
  mahasiswa,
  periode = "2026 Ganjil",
}) => {
  if (!isOpen || !mahasiswa) return null;

  const tagihanList = mahasiswa.tagihanList || [];
  const statusKuliahLabel = mahasiswa.statusKuliah || "Tidak Memiliki AKM";
  const statusKeuanganLabel = mahasiswa.isTercekal
    ? "Tercekal Keuangan"
    : mahasiswa.statusKeuangan || mahasiswa.statusTagihan || "Tidak Ada Tagihan";

  const columns: Column<ItemTagihanDetail>[] = [
    {
      key: "kodeTagihan",
      header: "Kode Tagihan",
      className: "text-center whitespace-nowrap",
    },
    {
      key: "cicilan",
      header: "Cicilan",
      className: "text-center whitespace-nowrap",
    },
    {
      key: "bulan",
      header: "Bulan",
      className: "text-center whitespace-nowrap",
    },
    {
      key: "nominal",
      header: "Nominal",
      className: "text-right whitespace-nowrap",
    },
    {
      key: "denda",
      header: "Denda",
      className: "text-right whitespace-nowrap",
    },
    {
      key: "potongan",
      header: "Potongan",
      className: "text-right whitespace-nowrap",
    },
    {
      key: "bayar",
      header: "Bayar",
      className: "text-right whitespace-nowrap",
    },
    {
      key: "sisaTagihan",
      header: "Sisa Tagihan",
      className: "text-right whitespace-nowrap",
    },
    {
      key: "status",
      header: "Status",
      className: "text-center whitespace-nowrap",
      render: (tagihan) => (
        <span
          className={`inline-block ${getStatusKeuanganBadgeClass(tagihan.status)} text-[11px] px-2 py-0.5 rounded font-medium`}
        >
          {tagihan.status}
        </span>
      ),
    },
    {
      key: "pembayaran",
      header: "Pembayaran",
      className: "text-center whitespace-nowrap",
    },
  ];

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={false}
      maxWidth="max-w-5xl"
      className="p-5 sm:p-6"
    >
      {/* Header Modal */}
      <div className="border-b-2 border-[#004e82] pb-2 mb-4">
        <h2 className="text-lg font-bold text-[#004e82]">
          Daftar Tagihan Periode {periode}
        </h2>
      </div>

      {/* Informasi Mahasiswa Box (Background Biru Muda) */}
      <div className="bg-[#f0f6fe] border border-[#cce0f5] rounded-sm p-4 mb-5 text-xs sm:text-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
          {/* Baris 1: NIM & Nama */}
          <div className="flex items-center">
            <span className="w-36 text-[#337ab7] font-semibold">NIM</span>
            <span className="text-gray-800 font-normal">{mahasiswa.nim}</span>
          </div>
          <div className="flex items-center">
            <span className="w-36 text-[#337ab7] font-semibold">Nama</span>
            <span className="text-gray-800 font-normal">{mahasiswa.nama}</span>
          </div>

          {/* Baris 2: Program Studi & Angkatan */}
          <div className="flex items-center">
            <span className="w-36 text-[#337ab7] font-semibold">
              Program Studi
            </span>
            <span className="text-gray-800 font-normal">
              {mahasiswa.programStudi}
            </span>
          </div>
          <div className="flex items-center">
            <span className="w-36 text-[#337ab7] font-semibold">
              Angkatan
            </span>
            <span className="text-gray-800 font-normal">
              {mahasiswa.angkatan}
            </span>
          </div>

          {/* Baris 3: No. Telepon & Email (Warna Hijau) */}
          <div className="flex items-center">
            <span className="w-36 text-[#337ab7] font-semibold">
              No. Telepon
            </span>
            <span className="text-emerald-600 font-medium">
              {mahasiswa.noTelepon || "082118829239"}
            </span>
          </div>
          <div className="flex items-center">
            <span className="w-36 text-[#337ab7] font-semibold">Email</span>
            <span className="text-emerald-600 font-medium">
              {mahasiswa.email || "fikriahdika02@gmail.com"}
            </span>
          </div>

          {/* Baris 4: Status Kuliah & SKS Semester */}
          <div className="flex items-center">
            <span className="w-36 text-[#337ab7] font-semibold">
              Status Kuliah
            </span>
            <span>
              <span
                className={`inline-block ${getStatusKuliahBadgeClass(statusKuliahLabel)} text-[11px] font-medium px-2 py-0.5 rounded shadow-xs`}
              >
                {statusKuliahLabel}
              </span>
            </span>
          </div>
          <div className="flex items-center">
            <span className="w-36 text-[#337ab7] font-semibold">
              SKS Semester
            </span>
            <span className="text-gray-800 font-normal">
              {mahasiswa.sksSemester || "-"}
            </span>
          </div>

          {/* Baris 5: Status Tagihan & Tagihan Harus Dibayar */}
          <div className="flex items-center">
            <span className="w-36 text-[#337ab7] font-semibold">
              Status Tagihan
            </span>
            <span>
              <span
                className={`inline-block ${getStatusKeuanganBadgeClass(statusKeuanganLabel, mahasiswa.isTercekal)} text-[11px] font-medium px-2 py-0.5 rounded shadow-xs`}
              >
                {statusKeuanganLabel}
              </span>
            </span>
          </div>
          <div className="flex items-center">
            <span className="w-36 text-[#337ab7] font-semibold">
              Tagihan Harus Dibayar
            </span>
            <span className="text-gray-800 font-normal">
              {mahasiswa.tagihanHarusDibayar || "-"}
            </span>
          </div>
        </div>
      </div>

      {/* Tabel Tagihan */}
      <ListTable
        data={tagihanList}
        columns={columns}
        rowKey={(item) => item.kodeTagihan}
        pageSize={100}
        showFooter={false}
        selectable={false}
        className="w-full text-xs"
        headerClassName="text-xs"
        emptyMessage="Tidak ada tagihan"
      />

      {/* Tombol Tutup di Pojok Kanan Bawah */}
      <div className="flex justify-end mt-5">
        <button
          type="button"
          onClick={onClose}
          className="bg-[#00c0ef] hover:bg-[#00acd6] active:bg-[#0097be] text-white px-4 py-2 rounded font-semibold text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
        >
          <span className="text-sm font-black leading-none">✕</span>
          <span>Tutup</span>
        </button>
      </div>
    </BaseModal>
  );
};

export default DetailTagihanSemesterModal;
