import React, { useState } from "react";
import ListTable, { type Column } from "../../../components/tables/ListTable";
import {
  IoEye,
  IoPrintOutline,
  IoCheckmark,
  IoClose,
  IoTrash,
} from "react-icons/io5";

export const isOfflinePembayaranChannel = (
  channel?: string,
  metodePembayaran?: string,
): boolean => {
  const ch = (channel || "").toLowerCase();
  const metode = (metodePembayaran || "").toLowerCase();
  return (
    ch.includes("amanah ummah") ||
    ch.includes("kasir bask") ||
    metode.includes("amanah ummah") ||
    metode.includes("kasir bask")
  );
};

export interface PembayaranData {
  id: string;
  kodePembayaran: string;
  nim: string;
  nama: string;
  periode: string;
  metodePembayaran: string;
  channel: string;
  online: boolean;
  tanggal: string;
  nominal: number;
  batal: boolean;
}

interface PembayaranTableProps {
  data: PembayaranData[];
  loading?: boolean;
  penerima?: string;
  onView?: (item: PembayaranData) => void;
  onPrint?: (item: PembayaranData) => void;
  onCancelPayment?: (item: PembayaranData) => void;
  onSelectionChange?: (selectedItems: PembayaranData[]) => void;
}

const PembayaranTable: React.FC<PembayaranTableProps> = ({
  data,
  loading = false,
  penerima = "Mahasiswa",
  onView,
  onPrint,
  onCancelPayment,
  onSelectionChange,
}) => {
  const [selectedItems, setSelectedItems] = useState<PembayaranData[]>([]);

  const handleSelectionChange = (items: PembayaranData[]) => {
    setSelectedItems(items);
    if (onSelectionChange) {
      onSelectionChange(items);
    }
  };

  // Format number to currency
  const formatCurrency = (value: number | null) => {
    if (value === null || value === 0) return "0";
    return value.toLocaleString("id-ID");
  };

  const columns: Column<PembayaranData>[] = [
    {
      key: "kodePembayaran",
      header: "Kode Pembayaran",
      sortable: true,
    },
    {
      key: "nim",
      header: penerima === "Pendaftar" ? "ID Pendaftar" : "NIM",
      sortable: true,
    },
    {
      key: "nama",
      header: "Nama",
      sortable: true,
    },
    {
      key: "periode",
      header: "Periode",
      sortable: true,
      className: "text-center",
    },
    {
      key: "metodePembayaran",
      header: "Metode Pembayaran",
      sortable: true,
    },
    {
      key: "channel",
      header: "Channel",
      sortable: true,
    },
    {
      key: "online",
      header: "Online?",
      sortable: true,
      className: "text-center",
      render: (item) => {
        const isOnline =
          Boolean(item.online) &&
          !isOfflinePembayaranChannel(item.channel, item.metodePembayaran);
        return (
          <div className="flex justify-center">
            {isOnline ? (
              <IoCheckmark className="text-green-600" size={18} />
            ) : (
              <IoClose className="text-red-500" size={18} />
            )}
          </div>
        );
      },
    },
    {
      key: "tanggal",
      header: "Tanggal",
      sortable: true,
      className: "text-center",
    },
    {
      key: "nominal",
      header: "Nominal",
      sortable: true,
      className: "text-right",
      render: (item) => formatCurrency(item.nominal),
    },
    {
      key: "batal",
      header: "Batal?",
      sortable: true,
      className: "text-center",
      render: (item) => (
        <div className="flex justify-center">
          {item.batal ? (
            <IoCheckmark className="text-green-600" size={18} />
          ) : (
            <IoClose className="text-red-500" size={18} />
          )}
        </div>
      ),
    },
    {
      key: "actions",
      header: "Aksi",
      render: (item) => {
        const isOffline =
          !item.online ||
          isOfflinePembayaranChannel(item.channel, item.metodePembayaran);
        return (
          <div className="flex justify-center space-x-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onView && onView(item);
              }}
              className="p-1.5 bg-cyan-500 text-white rounded hover:bg-cyan-500 cursor-pointer"
              title="Lihat detail"
            >
              <IoEye />
            </button>

            {isOffline && !item.batal && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onCancelPayment && onCancelPayment(item);
                }}
                className="p-1.5 bg-red-600 text-white rounded hover:bg-red-700 cursor-pointer"
                title="Batalkan Pembayaran"
              >
                <IoTrash />
              </button>
            )}

            <button
              onClick={(e) => {
                e.stopPropagation();
                onPrint && onPrint(item);
              }}
              className="p-1.5 bg-amber-500 text-white rounded hover:bg-amber-500 cursor-pointer"
              title="Cetak kuitansi"
            >
              <IoPrintOutline />
            </button>
          </div>
        );
      },
      className: "text-center",
      width: "130px",
    },
  ];

  return (
    <div className="w-full bg-white rounded-md overflow-hidden">
      <ListTable
        data={data}
        columns={columns}
        rowKey={(item) => item.id}
        initialSortColumn="kodePembayaran"
        initialSortDirection="asc"
        pageSize={10}
        pageSizeOptions={[10, 25, 50, 100]}
        selectable={false}
        onSelectionChange={handleSelectionChange}
        className="w-full text-xs bg-white"
        headerClassName="text-xs"
        loading={loading}
        emptyMessage="Tidak ada data pembayaran"
      />
    </div>
  );
};

export default PembayaranTable;
