import React, { useState } from "react";
import ListTable, { type Column } from "../../../components/tables/ListTable";

export interface DistribusiItem {
  id: string;
  no: number;
  jenisAkun: string;
  nominal: number;
}

interface DistribusiTagihanPerSemesterTableProps {
  data?: DistribusiItem[];
  onDataChange?: (data: DistribusiItem[]) => void;
  className?: string;
}

const DEFAULT_DISTRIBUSI: DistribusiItem[] = [
  { id: "dist-1", no: 1, jenisAkun: "SPP Tetap", nominal: 1500000 },
  { id: "dist-2", no: 2, jenisAkun: "SPP Variabel", nominal: 2000000 },
  { id: "dist-3", no: 3, jenisAkun: "Biaya Praktikum", nominal: 500000 },
];

const formatCurrency = (amount: number) =>
  `Rp ${amount.toLocaleString("id-ID")}`;

const DistribusiTagihanPerSemesterTable: React.FC<
  DistribusiTagihanPerSemesterTableProps
> = ({ data, onDataChange: _onDataChange, className = "" }) => {
  const [internalData] = useState<DistribusiItem[]>(DEFAULT_DISTRIBUSI);
  const tableData = data ?? internalData;

  const columns: Column<DistribusiItem>[] = [
    {
      key: "no",
      header: "No.",
      width: "60px",
      className: "text-center font-medium text-gray-800",
    },
    {
      key: "jenisAkun",
      header: "Nama Jenis Akun",
      className: "text-gray-800",
    },
    {
      key: "nominal",
      header: "Nominal",
      className: "text-right font-medium text-gray-800 whitespace-nowrap",
      render: (item) => formatCurrency(item.nominal),
    },
  ];

  return (
    <div className={`mt-6 ${className}`}>
      <div className="mb-3">
        <h3 className="text-base font-medium text-[#1b4332]">
          Distribusi Tagihan Per Semester
        </h3>
      </div>

      <ListTable
        data={tableData}
        columns={columns}
        rowKey={(item) => item.id}
        selectable={false}
        showFooter={false}
        pageSize={20}
        emptyMessage="Tidak ada data distribusi tagihan"
        className="text-sm"
        headerClassName="text-xs"
      />
    </div>
  );
};

export default DistribusiTagihanPerSemesterTable;
