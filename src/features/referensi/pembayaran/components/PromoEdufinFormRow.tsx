import React, { useState, useEffect } from "react";
import { IoSave } from "react-icons/io5";
import { IoMdRefresh } from "react-icons/io";
import DatePicker from "../../../../components/inputs/DatePicker";
import type { PromoEdufin } from "./PromoEdufinTable";

const MONTH_MAP: Record<string, string> = {
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  mei: "05",
  may: "05",
  jun: "06",
  jul: "07",
  agu: "08",
  agt: "08",
  aug: "08",
  sep: "09",
  okt: "10",
  oct: "10",
  nov: "11",
  des: "12",
  dec: "12",
};

const MONTH_SHORT_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

const toIsoDate = (val?: string): string => {
  if (!val) return "";
  const trimmed = val.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const dmy = trimmed.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (dmy) {
    return `${dmy[3]}-${dmy[2].padStart(2, "0")}-${dmy[1].padStart(2, "0")}`;
  }
  const textMatch = trimmed.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (textMatch) {
    const mKey = textMatch[2].slice(0, 3).toLowerCase();
    const month = MONTH_MAP[mKey];
    if (month) {
      return `${textMatch[3]}-${month}-${textMatch[1].padStart(2, "0")}`;
    }
  }
  return "";
};

const formatDisplayDate = (iso: string): string => {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return iso;
  const day = parseInt(match[3], 10);
  const monthIdx = parseInt(match[2], 10) - 1;
  const monthLabel = MONTH_SHORT_ID[monthIdx] || match[2];
  return `${day} ${monthLabel} ${match[1]}`;
};

export interface PromoEdufinFormRowProps {
  initialData?: PromoEdufin;
  nextNo?: number;
  isEdit?: boolean;
  onSave: (data: PromoEdufin) => void;
  onCancel: () => void;
  onValidationError?: () => void;
}

const CHANNEL_OPTIONS = [
  "Tokopedia",
  "OVO",
  "BPRS Amanah Ummah",
  "Bank Syariah Indonesia",
  "Kasir BASK UiKA",
];

const PromoEdufinFormRow: React.FC<PromoEdufinFormRowProps> = ({
  initialData,
  nextNo = 1,
  isEdit = false,
  onSave,
  onCancel,
  onValidationError,
}) => {
  const [channel, setChannel] = useState(initialData?.channel || "Tokopedia");
  const [namaPromo, setNamaPromo] = useState(initialData?.namaPromo || "");
  const [deskripsi, setDeskripsi] = useState(initialData?.deskripsi || "");
  const [tglMulai, setTglMulai] = useState(
    toIsoDate(initialData?.tglMulai) || "",
  );
  const [tglSelesai, setTglSelesai] = useState(
    toIsoDate(initialData?.tglSelesai) || "",
  );
  const [aktif, setAktif] = useState(initialData?.aktif ?? true);
  const [errors, setErrors] = useState<{
    namaPromo?: boolean;
    tglMulai?: boolean;
    tglSelesai?: boolean;
  }>({});

  useEffect(() => {
    if (initialData) {
      setChannel(initialData.channel || "Tokopedia");
      setNamaPromo(initialData.namaPromo || "");
      setDeskripsi(initialData.deskripsi || "");
      setTglMulai(toIsoDate(initialData.tglMulai) || "");
      setTglSelesai(toIsoDate(initialData.tglSelesai) || "");
      setAktif(initialData.aktif ?? true);
    }
  }, [initialData]);

  const handleSave = () => {
    const nextErrors: {
      namaPromo?: boolean;
      tglMulai?: boolean;
      tglSelesai?: boolean;
    } = {};

    if (!namaPromo.trim()) nextErrors.namaPromo = true;
    if (!tglMulai.trim()) nextErrors.tglMulai = true;
    if (!tglSelesai.trim()) nextErrors.tglSelesai = true;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      onValidationError?.();
      return;
    }

    setErrors({});
    const item: PromoEdufin = {
      id: initialData?.id || Date.now().toString(),
      no: initialData?.no ?? nextNo,
      channel: channel || "Tokopedia",
      namaPromo: namaPromo.trim(),
      deskripsi: deskripsi.trim(),
      tglMulai: formatDisplayDate(tglMulai.trim()),
      tglSelesai: formatDisplayDate(tglSelesai.trim()),
      aktif,
    };
    void isEdit;
    onSave(item);
  };

  return (
    <tr className="bg-gray-50 border-b border-slate-300">
      {/* No */}
      <td className="p-2 border border-slate-300 text-center text-xs">
        {initialData?.no ?? nextNo}
      </td>

      {/* Channel */}
      <td className="p-1.5 border border-slate-300">
        <select
          value={channel}
          onChange={(e) => setChannel(e.target.value)}
          className="w-full bg-white border border-gray-300 rounded px-1.5 py-1 text-xs focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          {CHANNEL_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </td>

      {/* Nama Promo */}
      <td className="p-1.5 border border-slate-300">
        <input
          type="text"
          value={namaPromo}
          onChange={(e) => {
            setNamaPromo(e.target.value);
            if (errors.namaPromo)
              setErrors((prev) => ({ ...prev, namaPromo: false }));
          }}
          className={`w-full bg-white border rounded px-2 py-1 text-xs focus:outline-none focus:border-blue-500 ${
            errors.namaPromo
              ? "border-red-500 ring-1 ring-red-500"
              : "border-gray-300"
          }`}
          placeholder="Nama Promo"
        />
      </td>

      {/* Deskripsi */}
      <td className="p-1.5 border border-slate-300">
        <textarea
          value={deskripsi}
          onChange={(e) => setDeskripsi(e.target.value)}
          className="w-full h-24 bg-white border border-gray-300 rounded p-1.5 text-xs focus:outline-none focus:border-blue-500 resize-y"
          placeholder="Deskripsi promo"
        />
      </td>

      {/* Tgl. Mulai */}
      <td className="p-1.5 border border-slate-300 min-w-[140px]">
        <DatePicker
          value={tglMulai}
          onChange={(val) => {
            setTglMulai(val);
            if (errors.tglMulai)
              setErrors((prev) => ({ ...prev, tglMulai: false }));
          }}
          placeholder="dd-mm-yyyy"
          iconPosition="left"
          error={Boolean(errors.tglMulai)}
          className="w-full"
        />
      </td>

      {/* Tgl. Selesai */}
      <td className="p-1.5 border border-slate-300 min-w-[140px]">
        <DatePicker
          value={tglSelesai}
          onChange={(val) => {
            setTglSelesai(val);
            if (errors.tglSelesai)
              setErrors((prev) => ({ ...prev, tglSelesai: false }));
          }}
          placeholder="dd-mm-yyyy"
          iconPosition="left"
          error={Boolean(errors.tglSelesai)}
          className="w-full"
        />
      </td>

      {/* Aktif */}
      <td className="p-1.5 border border-slate-300 text-center">
        <div className="flex justify-center items-center">
          <input
            type="checkbox"
            checked={aktif}
            onChange={(e) => setAktif(e.target.checked)}
            className="form-checkbox h-4 w-4 text-blue-600 rounded cursor-pointer"
          />
        </div>
      </td>

      {/* Aksi: Simpan & Batal */}
      <td className="p-1.5 border border-slate-300 text-center">
        <div className="flex justify-center items-center space-x-1.5">
          <button
            type="button"
            onClick={handleSave}
            className="p-1.5 bg-green-600 hover:bg-green-700 text-white rounded transition-colors cursor-pointer shadow-xs"
            title="Simpan"
          >
            <IoSave size={15} />
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="p-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded transition-colors cursor-pointer shadow-xs"
            title="Batal"
          >
            <IoMdRefresh size={15} />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default PromoEdufinFormRow;
