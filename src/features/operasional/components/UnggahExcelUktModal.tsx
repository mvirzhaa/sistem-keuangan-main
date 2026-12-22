import React, { useState } from "react";
import { IoMdClose, IoMdCloudUpload } from "react-icons/io";
import { FaInfoCircle } from "react-icons/fa";
import BaseModal from "../../../components/modal/BaseModal";
import { notifyWarning } from "../../../common/helpers/toast";

interface UnggahExcelUktModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload?: (fileName: string) => void;
  templateUrl?: string;
  templateFileName?: string;
}

const UnggahExcelUktModal: React.FC<UnggahExcelUktModalProps> = ({
  isOpen,
  onClose,
  onUpload,
  templateUrl = "/templates/UKT_M_20262_.xlsx",
  templateFileName = "UKT_M_20262_.xlsx",
}) => {
  const [uploadedFileName, setUploadedFileName] = useState("");

  const handleUploadClick = () => {
    if (!uploadedFileName) {
      notifyWarning("Silakan pilih file Excel terlebih dahulu");
      return;
    }
    if (onUpload) {
      onUpload(uploadedFileName);
    }
    setUploadedFileName("");
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
    }
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={false}
      noPadding
      maxWidth="max-w-[620px]"
      className="rounded-lg p-6 sm:p-7"
    >
      {/* Header Modal */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-[22px] font-bold text-gray-800 tracking-tight">
            Unggah Excel UKT
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-navy hover:text-blue-900 text-2xl p-0.5 cursor-pointer transition-colors"
            aria-label="Tutup modal"
          >
            <IoMdClose size={24} />
          </button>
        </div>

        {/* Kotak Rekomendasi (Kuning) */}
        <div className="border-l-4 border-amber-300 bg-amber-50 p-4 px-5 mb-4 text-[13px] leading-relaxed text-gray-600 space-y-2 rounded-r-xs">
          <p>
            <span className="font-bold text-gray-800 mr-1.5 inline-flex items-center">
              <FaInfoCircle className="mr-1.5 text-gray-700 shrink-0 text-sm" />
              Rekomendasi:
            </span>
            Tambah filter lain untuk mengambil bagian data yang diperlukan atau
            lakukan unggah bertahap untuk performa yang lebih baik.
          </p>
          <p>
            <span className="font-bold text-gray-800 mr-1.5 inline-flex items-center">
              <FaInfoCircle className="mr-1.5 text-gray-700 shrink-0 text-sm" />
              Info:
            </span>
            Data yang akan diproses maksimal 1,000 baris.
          </p>
        </div>

        {/* Kotak Template Download (Biru Muda) */}
        <div className="border-l-4 border-blue-300 bg-blue-50 p-4 px-5 mb-6 text-[13px] leading-relaxed text-gray-600 rounded-r-xs">
          Pastikan susunan data file excel yang akan diunggah sesuai dengan
          template yang terbaru atau yang telah disediakan. Silakan{" "}
          <a
            href={templateUrl}
            download={templateFileName}
            className="text-blue-700 font-bold underline hover:text-blue-900 cursor-pointer"
          >
            download template di sini!
          </a>
        </div>

        {/* Form Input File */}
        <div className="flex flex-col sm:flex-row sm:items-center mb-6">
          <label className="w-28 text-xs font-bold text-blue-700 mb-1 sm:mb-0 shrink-0">
            File Excel
          </label>
          <div className="flex-1">
            <div className="border border-gray-300 rounded px-2.5 py-1.5 flex items-center bg-white">
              <label className="bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 text-xs px-2.5 py-1 rounded cursor-pointer shrink-0 transition-colors">
                Choose File
                <input
                  type="file"
                  accept=".xls,.xlsx"
                  onChange={handleFileInputChange}
                  className="hidden"
                />
              </label>
              <span className="text-xs text-gray-600 ml-3 truncate">
                {uploadedFileName || "No file chosen"}
              </span>
            </div>
            <p className="text-[11px] text-blue-700 font-medium mt-1">
              xls, xlsx (maxsize: 2.097152 MB)
            </p>
          </div>
        </div>

        {/* Tombol Aksi Modal */}
        <div className="flex justify-end space-x-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded flex items-center space-x-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <IoMdClose size={16} />
            <span>Batal</span>
          </button>
          <button
            type="button"
            onClick={handleUploadClick}
            className="px-4 py-2 bg-white hover:bg-gray-100 border border-gray-300 rounded text-black text-sm font-medium flex items-center space-x-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <IoMdCloudUpload size={18} />
            <span>Unggah Excel</span>
          </button>
        </div>
    </BaseModal>
  );
};

export default UnggahExcelUktModal;
