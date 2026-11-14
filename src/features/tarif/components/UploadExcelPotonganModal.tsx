import React, { useState, useRef } from "react";
import BaseModal from "../../../components/modal/BaseModal";
import IconButton from "../../../components/button/IconButton";
import { IoInformationCircle, IoCloudUpload, IoDownload, IoClose } from "react-icons/io5";

export interface UploadExcelPotonganModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload?: (file: File) => void;
}

const MAX_FILE_SIZE_BYTES = Math.round(2.097152 * 1024 * 1024);

const UploadExcelPotonganModal: React.FC<UploadExcelPotonganModalProps> = ({
  isOpen,
  onClose,
  onUpload,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setSelectedFile(null);
    setErrorMsg("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    onClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setErrorMsg("");

    if (!file) {
      setSelectedFile(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    if (!lowerName.endsWith(".xls") && !lowerName.endsWith(".xlsx")) {
      setSelectedFile(null);
      setErrorMsg("Format file harus .xls atau .xlsx");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setSelectedFile(null);
      setErrorMsg("Ukuran file maksimal 2.097152 MB");
      return;
    }

    setSelectedFile(file);
  };

  const handleUploadSubmit = () => {
    if (!selectedFile) {
      setErrorMsg("Silakan pilih file excel terlebih dahulu");
      return;
    }
    if (onUpload) {
      onUpload(selectedFile);
    }
    handleClose();
  };

  const handleDownloadTemplate = () => {
    const link = document.createElement("a");
    link.href = encodeURI("/templates/Template Penerima Potongan.xlsx");
    link.download = "Template Penerima Potongan.xlsx";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={handleClose}
      title="Upload Excel Penerima Potongan"
      maxWidth="max-w-xl"
      showCloseButton={true}
    >
      <div className="space-y-4">
        <div className="bg-cyan-50 border border-cyan-200 text-cyan-800 rounded-md p-3.5 text-sm flex items-start gap-2.5">
          <IoInformationCircle className="text-lg text-cyan-600 shrink-0 mt-0.5" />
          <span>
            Pastikan susunan data file excel yang akan diupload sesuai dengan
            template yang bisa di-download dengan menekan tombol Download
            Template.
          </span>
        </div>

        <div className="grid grid-cols-12 items-start gap-3 pt-1">
          <label className="col-span-4 text-sm font-medium text-gray-700 pt-1.5">
            File Excel
          </label>
          <div className="col-span-8 space-y-1.5">
            <input
              ref={fileInputRef}
              type="file"
              accept=".xls,.xlsx"
              onChange={handleFileChange}
              className="block w-full text-sm text-gray-700 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-gray-300 file:text-xs file:font-medium file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 border border-gray-300 rounded-md p-1"
            />
            <p className="text-xs text-amber-600">
              xls, xlsx (maxsize: 2.097152 MB)
            </p>
            {errorMsg && (
              <p className="text-xs text-red-600 font-medium">{errorMsg}</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-2 pt-3 border-t border-gray-100">
          <IconButton
            icon={<IoCloudUpload className="text-base" />}
            text="Upload Excel"
            variant="success"
            className="text-sm cursor-pointer"
            onClick={handleUploadSubmit}
          />
          <IconButton
            icon={<IoDownload className="text-base" />}
            text="Download Template"
            variant="primary"
            className="text-sm cursor-pointer"
            onClick={handleDownloadTemplate}
          />
          <IconButton
            icon={<IoClose className="text-base" />}
            text="Batal"
            variant="danger"
            className="text-sm cursor-pointer"
            onClick={handleClose}
          />
        </div>
      </div>
    </BaseModal>
  );
};

export default UploadExcelPotonganModal;

