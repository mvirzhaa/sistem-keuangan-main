import React, { useMemo } from "react";
import { IoMdClose } from "react-icons/io";
import Dropdown from "../../../../components/inputs/Dropdown";
import ListTable, { type Column } from "../../../../components/tables/ListTable";
import { type AturanPotonganItem } from "./PotonganTable";

export type { AturanPotonganItem };

interface DetailAturanPotonganTableProps {
  aturanList: AturanPotonganItem[];
  onAddAturan?: (item: Omit<AturanPotonganItem, "id">) => void;
  onUpdateAturan?: (id: string, updated: Partial<AturanPotonganItem>) => void;
  onDeleteAturan?: (id: string) => void;
  searchKeyword?: string;
  isReadOnly?: boolean;
}

const jenisAkunOptions = [
  "SPP",
  "SKS",
  "Ujian Akhir Semester",
  "Heregistrasi",
  "UPM (Uang Pembinaan Mahasiswa)",
  "Uang Gedung Tahap 2",
  "TA AWUN",
  "UKT",
  "Registrasi Ulang",
];

const formatCurrency = (val: number | string): string => {
  const num =
    typeof val === "string" ? parseFloat(val.replace(/[^\d]/g, "")) : val;
  if (isNaN(num)) return "0,00";
  return num.toLocaleString("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const formatThousands = (val: number): string => {
  return val.toLocaleString("id-ID");
};

const DetailAturanPotonganTable: React.FC<DetailAturanPotonganTableProps> = ({
  aturanList,
  onAddAturan,
  onUpdateAturan,
  onDeleteAturan,
  searchKeyword = "",
  isReadOnly = false,
}) => {
  const filteredAturan = useMemo(() => {
    if (!searchKeyword.trim()) return aturanList;
    const q = searchKeyword.toLowerCase();
    return aturanList.filter((a) => a.jenisAkun.toLowerCase().includes(q));
  }, [aturanList, searchKeyword]);

  const handleTambahAturanRow = () => {
    const nextNo =
      aturanList.length > 0
        ? Math.max(...aturanList.map((a) => a.noUrut)) + 1
        : 1;
    onAddAturan?.({
      noUrut: nextNo,
      jenisAkun: jenisAkunOptions[0],
      maksimalNominal: 0,
    });
  };

  const tableData = useMemo(() => {
    const rows: AturanPotonganItem[] = [...filteredAturan];
    if (!isReadOnly) {
      rows.push({
        id: "button-add-row",
        noUrut: 0,
        jenisAkun: "",
        maksimalNominal: 0,
        isButtonRow: true,
      });
    }
    return rows;
  }, [filteredAturan, isReadOnly]);

  const columns: Column<AturanPotonganItem>[] = [
    {
      key: "noUrut",
      header: "No. Urut",
      width: "10%",
      className: "text-center",
      render: (item) => {
        if (item.isButtonRow) return "";
        if (!isReadOnly) {
          return (
            <input
              type="number"
              value={item.noUrut}
              onChange={(e) =>
                onUpdateAturan?.(item.id, {
                  noUrut: parseInt(e.target.value, 10) || 1,
                })
              }
              className="w-16 border border-gray-300 rounded px-2 py-1.5 text-xs text-right bg-white focus:outline-none focus:border-blue-500"
            />
          );
        }
        return item.noUrut;
      },
    },
    {
      key: "jenisAkun",
      header: "Jenis Akun",
      width: isReadOnly ? "45%" : "40%",
      render: (item) => {
        if (item.isButtonRow) return "";
        if (!isReadOnly) {
          return (
            <Dropdown
              options={jenisAkunOptions}
              value={item.jenisAkun}
              onChange={(val) => onUpdateAturan?.(item.id, { jenisAkun: val })}
              className="w-full text-xs"
            />
          );
        }
        return item.jenisAkun;
      },
    },
    {
      key: "maksimalNominal",
      header: "Maksimal Nominal",
      width: isReadOnly ? "45%" : "42%",
      className: "text-right",
      render: (item) => {
        if (item.isButtonRow) return "";
        if (!isReadOnly) {
          return (
            <input
              type="text"
              value={formatThousands(item.maksimalNominal)}
              onChange={(e) => {
                const digits = e.target.value.replace(/[^\d]/g, "");
                onUpdateAturan?.(item.id, {
                  maksimalNominal: digits ? Number(digits) : 0,
                });
              }}
              className="w-full border border-gray-300 rounded px-3 py-1.5 text-xs text-right bg-white focus:outline-none focus:border-blue-500"
              placeholder="0"
            />
          );
        }
        return formatCurrency(item.maksimalNominal);
      },
    },
    ...(!isReadOnly
      ? [
          {
            key: "aksi",
            header: "Aksi",
            width: "8%",
            className: "text-center",
            render: (item: AturanPotonganItem) => {
              if (item.isButtonRow) return "";
              return (
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => onDeleteAturan?.(item.id)}
                    className="p-1.5 bg-red-600 text-white rounded hover:bg-red-700 cursor-pointer shadow-xs"
                    title="Hapus"
                  >
                    <IoMdClose size={14} />
                  </button>
                </div>
              );
            },
          } satisfies Column<AturanPotonganItem>,
        ]
      : []),
  ];

  return (
    <div className="overflow-x-auto text-xs">
      <ListTable
        data={tableData}
        columns={columns}
        rowKey={(item) => item.id}
        headerClassName="text-white text-xs font-semibold"
        showFooter={false}
        emptyMessage="Tidak ada aturan potongan"
        customRow={(item) => {
          if (item.isButtonRow) {
            return (
              <tr key={item.id}>
                <td
                  colSpan={4}
                  className="p-3 border border-slate-300 bg-white"
                >
                  <button
                    type="button"
                    onClick={handleTambahAturanRow}
                    className="w-full py-2.5 border border-gray-300 rounded-md text-center text-sm font-semibold text-gray-700 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer"
                  >
                    Tambah Aturan
                  </button>
                </td>
              </tr>
            );
          }
          return null;
        }}
      />
    </div>
  );
};

export default DetailAturanPotonganTable;
