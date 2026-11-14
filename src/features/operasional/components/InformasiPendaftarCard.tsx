import React from "react";
import InformationCard, { type FieldItem } from "../../../components/card/InformationCard";

export interface PendaftarData {
  idPendaftar?: string;
  nama?: string;
  periode?: string;
  gelombang?: string;
  jalurPendaftaran?: string;
  sistemKuliah?: string;
  [key: string]: any; // Untuk field tambahan
}

interface InformasiPendaftarCardProps {
  data?: PendaftarData;
  isLoading?: boolean;
  className?: string;
  customFields?: FieldItem[];
  showProgramFields?: boolean;
}

const InformasiPendaftarCard: React.FC<InformasiPendaftarCardProps> = ({
  data,
  isLoading = false,
  className = "",
  customFields = [],
  showProgramFields = true,
}) => {
  // Membuat field items untuk pendaftar (opsional label Fakultas & Program Studi tanpa value)
  const fields: FieldItem[] = [
    { label: "ID Pendaftar", value: data?.idPendaftar, position: "left" },
    { label: "Periode", value: data?.periode, position: "left" },
    { label: "Jalur Pendaftaran", value: data?.jalurPendaftaran, position: "left" },
    ...(showProgramFields
      ? [{ label: "Fakultas", value: undefined, position: "left" as const }]
      : []),

    { label: "Nama", value: data?.nama, position: "right" },
    { label: "Gelombang", value: data?.gelombang, position: "right" },
    { label: "Sistem Kuliah", value: data?.sistemKuliah, position: "right" },
    ...(showProgramFields
      ? [{ label: "Program Studi", value: undefined, position: "right" as const }]
      : []),

    // Tambahkan custom fields jika ada
    ...customFields,
  ];

  return (
    <InformationCard
      fields={fields}
      isLoading={isLoading}
      className={className}
      bgColorClass="bg-[#f0f6fe]"
      borderColorClass="border-[#84b5ea]"
      labelColorClass="text-blue-800"
    />
  );
};

export default InformasiPendaftarCard;
