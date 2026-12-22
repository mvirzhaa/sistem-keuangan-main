import React, { useState } from "react";
import BaseModal from "../../../../components/modal/BaseModal";
import { IoClose, IoCloudUpload } from "react-icons/io5";
import { notifyWarning } from "../../../../common/helpers/toast";

export interface ImportPotonganModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  onImport?: (file: File) => void;
  templateUrl?: string;
  templateFileName?: string;
  loading?: boolean;
}

const ImportPotonganModal: React.FC<ImportPotonganModalProps> = ({
  isOpen,
  onClose,
  title = "Import Potongan",
  onImport,
  templateUrl = "/templates/template_import_potongan.xlsx",
  templateFileName = "template_import_potongan.xlsx",
  loading = false,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!selectedFile) {
      notifyWarning("Silakan pilih file Excel terlebih dahulu");
      return;
    }
    if (onImport) {
      onImport(selectedFile);
    }
    setSelectedFile(null);
    onClose();
  };

  const handleClose = () => {
    setSelectedFile(null);
    onClose();
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={handleClose}
      showCloseButton={false}
      maxWidth="max-w-[620px]"
      className="p-6 sm:p-7 rounded-2xl"
    >
      {/* Header Modal */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold text-gray-900 tracking-tight">
          {title}
        </h2>
        <button
          type="button"
          onClick={handleClose}
          className="text-navy hover:text-blue-950 p-1 transition-colors cursor-pointer"
          aria-label="Tutup modal"
        >
          <IoClose size={24} />
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {/* File Upload Row */}
        <div className="flex flex-col sm:flex-row sm:items-start mb-6">
          <label className="w-32 text-xs font-semibold text-blue-700 mb-1 sm:mb-0 shrink-0 pt-1.5">
            File Upload
          </label>
          <div className="flex-1">
            <div className="border border-gray-300 rounded px-2.5 py-1.5 flex items-center bg-white">
              <label className="bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 text-xs px-2.5 py-1 rounded cursor-pointer shrink-0 transition-colors">
                Choose File
                <input
                  type="file"
                  accept=".xls,.xlsx"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              <span className="text-xs text-gray-600 ml-3 truncate">
                {selectedFile ? selectedFile.name : "No file chosen"}
              </span>
            </div>
            <p className="text-xs text-cyan-600 font-medium mt-1">
              xlsx, xls (maxsize: 5 MB)
            </p>
          </div>
        </div>

        {/* Petunjuk & Download Template Inline */}
        <div className="mb-8 text-xs text-gray-700 leading-relaxed">
          <span>
            Pastikan susunan data file excel yang akan diunggah sesuai dengan
            template yang bisa diunduh di sini:{" "}
          </span>
          <a
            href={templateUrl}
            download={templateFileName}
            className="inline-flex items-center px-3.5 py-1 bg-cyan-500 hover:bg-cyan-500 text-white rounded text-xs font-medium transition-colors cursor-pointer shadow-xs ml-1"
          >
            Download Template
          </a>
        </div>

        {/* Tombol Aksi Kanan Bawah */}
        <div className="flex justify-end space-x-2 pt-2 border-t border-gray-100">
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-medium rounded-lg text-sm flex items-center space-x-1.5 transition-colors cursor-pointer shadow-sm disabled:opacity-50"
          >
            <IoCloudUpload size={18} />
            <span>Import</span>
          </button>
          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="px-5 py-2.5 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-medium rounded-lg text-sm flex items-center space-x-1.5 transition-colors cursor-pointer shadow-sm disabled:opacity-50"
          >
            <IoClose size={18} />
            <span>Batal</span>
          </button>
        </div>
      </form>
    </BaseModal>
  );
};

export default ImportPotonganModal;
