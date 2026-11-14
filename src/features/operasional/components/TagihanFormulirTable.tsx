import React, { useEffect, useMemo, useState } from "react";
import ComplexTable, { type ColumnDef, type FooterConfig } from "../../../components/tables/ComplexTable";
import { IoCalendarOutline } from "react-icons/io5";
import { IoMdCheckmark } from "react-icons/io";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";
import { ValidationModal } from "../../laporan/tagihan/components/ValidationModal";

const INDONESIAN_MONTH_MAP: Record<string, number> = {
  januari: 0,
  februari: 1,
  maret: 2,
  april: 3,
  mei: 4,
  juni: 5,
  juli: 6,
  agustus: 7,
  september: 8,
  oktober: 9,
  nopember: 10,
  november: 10,
  desember: 11,
};

function parseIndonesianDate(dateStr: string): Date | null {
  if (!dateStr) return null;
  const trimmed = dateStr.trim();
  const match = /^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/.exec(trimmed);
  if (match) {
    const day = Number(match[1]);
    const month = INDONESIAN_MONTH_MAP[match[2].toLowerCase()];
    const year = Number(match[3]);
    if (month !== undefined) {
      return new Date(year, month, day, 23, 59, 59, 999);
    }
  }
  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

// Interface untuk data tagihan formulir
interface TagihanFormulirItem {
  id: string;
  kode: string;
  periode: string;
  tanggal: string;
  jatuhTempo: string;
  jenis: string;
  nominal: number;
  nominalPotongan: number;
  nominalBayar?: number;
}

export interface FormulirPaymentData {
  metodePembayaran: string;
  tanggalBayar: string;
  channel: string;
  totalBayar: string;
}

const CHANNEL_OPTIONS = [
  "01 - Bank Syariah Indonesia",
  "02 - BPRS Amanah Ummah",
  "03 - Tokopedia",
  "04 - Bank Amanah Ummah Formulir",
  "KSR - Kasir BASK UIKA",
  "MUA - Bank Muamalat",
  "OVO - OVO",
];

interface TagihanFormulirTableProps {
  data?: TagihanFormulirItem[];
  loading?: boolean;
  submitting?: boolean;
  onBayarTagihan?: (selectedItems: string[], paymentData: FormulirPaymentData) => Promise<void> | void;
}

const formatRupiah = (value: number): string => {
  return new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

const getRowPayableAmount = (row: TagihanFormulirItem): number => {
  if (typeof row.nominalBayar === "number") {
    return row.nominalBayar;
  }
  return Math.max(0, (row.nominal || 0) - (row.nominalPotongan || 0));
};

const TagihanFormulirTable: React.FC<TagihanFormulirTableProps> = ({
  data = [],
  loading = false,
  submitting = false,
  onBayarTagihan,
}) => {
  const tableData = useMemo(() => (Array.isArray(data) ? data : []), [data]);
  const isEmpty = !tableData.length;

  // State untuk baris yang dipilih
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  // State untuk form pembayaran
  const [metodePembayaran, setMetodePembayaran] = useState<string>("Kasir BASK UIKA");
  const [tanggalBayar, setTanggalBayar] = useState<string>(new Date().toISOString().split("T")[0]);
  const [channel, setChannel] = useState<string>("");
  const [totalBayar, setTotalBayar] = useState<string>("");
  const [validationMessage, setValidationMessage] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);

  // Reset pilihan ketika data pendaftar berubah
  useEffect(() => {
    setSelectedRows([]);
    setTotalBayar("");
    setShowConfirmModal(false);
    setValidationMessage(null);
  }, [tableData]);

  // Hitung total tagihan dari item yang dicentang
  const totalTagihan = useMemo(() => {
    return selectedRows.reduce((sum, idx) => {
      const row = tableData[idx];
      return row ? sum + getRowPayableAmount(row) : sum;
    }, 0);
  }, [selectedRows, tableData]);

  // Sinkronkan Total Bayar dengan Total Tagihan terpilih saat checkbox berubah
  useEffect(() => {
    setTotalBayar(totalTagihan > 0 ? String(totalTagihan) : "");
  }, [totalTagihan]);

  const saldoDeposit = 0;
  const parsedTotalBayar = totalBayar ? parseFloat(totalBayar.replace(/[^\d]/g, "")) || 0 : 0;
  const saldoPembayaran = Math.max(0, parsedTotalBayar - totalTagihan + saldoDeposit);

  // Handle pilih baris
  const handleRowSelect = (index: number) => {
    if (selectedRows.includes(index)) {
      setSelectedRows(selectedRows.filter((i) => i !== index));
    } else {
      setSelectedRows([...selectedRows, index]);
    }
  };

  // Handle pilih semua baris
  const handleToggleAll = () => {
    if (selectedRows.length === tableData.length && tableData.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(Array.from({ length: tableData.length }, (_, i) => i));
    }
  };

  // Validasi sebelum membuka modal konfirmasi
  const handleBayarTagihan = () => {
    if (selectedRows.length === 0 || totalTagihan <= 0) {
      setValidationMessage("Silakan pilih minimal satu tagihan formulir yang akan dibayar.");
      return;
    }
    if (parsedTotalBayar < totalTagihan) {
      setValidationMessage("Nominal Total Bayar tidak boleh kurang dari Total Tagihan yang dipilih.");
      return;
    }
    setShowConfirmModal(true);
  };

  // Eksekusi pembayaran setelah user menekan Ya, Bayar
  const handleConfirmPayment = async () => {
    const selectedItems = selectedRows
      .map((index) => tableData[index]?.id)
      .filter((id): id is string => Boolean(id));

    if (onBayarTagihan) {
      await onBayarTagihan(selectedItems, {
        metodePembayaran,
        tanggalBayar,
        channel,
        totalBayar: String(parsedTotalBayar || totalTagihan),
      });
    }
    setShowConfirmModal(false);
    setSelectedRows([]);
    setTotalBayar("");
  };

  // Definisi kolom tabel
  const columns: ColumnDef[] = [
    {
      id: "no",
      header: "No.",
      accessor: (_, index) => index + 1,
      width: "50px",
      className: "text-center",
    },
    {
      id: "kode",
      header: "Kode",
      accessor: (row) => <span className="text-green-600 font-medium">{row.kode}</span>,
    },
    {
      id: "periode",
      header: "Periode",
      accessor: (row) => row.periode,
    },
    {
      id: "tanggal",
      header: "Tanggal",
      accessor: (row) => row.tanggal,
    },
    {
      id: "jatuhTempo",
      header: "Jatuh Tempo",
      accessor: (row) => {
        const parsedDate = parseIndonesianDate(row.jatuhTempo);
        const isOverdue = parsedDate !== null && parsedDate < new Date();
        return <div className={`${isOverdue ? "bg-red-600 text-white text-center py-0.5 px-2 rounded" : ""}`}>{row.jatuhTempo}</div>;
      },
    },
    {
      id: "jenis",
      header: "Jenis",
      accessor: (row) => row.jenis,
    },
    {
      id: "nominal",
      header: "Nominal",
      accessor: (row) => formatRupiah(row.nominal),
      className: "text-right",
    },
    {
      id: "nominalPotongan",
      header: "Nominal Potongan",
      accessor: (row) => formatRupiah(row.nominalPotongan || 0),
      className: "text-right",
    },
    {
      id: "nominalBayar",
      header: "Nominal Bayar",
      accessor: (row) => (
        <input
          type="text"
          value={formatRupiah(getRowPayableAmount(row))}
          readOnly
          className="w-full border border-gray-300 rounded px-2 py-1 text-right bg-gray-50"
        />
      ),
    },
    {
      id: "select",
      header: (
        <input
          type="checkbox"
          checked={selectedRows.length === tableData.length && tableData.length > 0}
          onChange={handleToggleAll}
          className="form-checkbox h-4 w-4 cursor-pointer"
        />
      ),
      accessor: (_, rowIndex) => (
        <input
          type="checkbox"
          checked={selectedRows.includes(rowIndex)}
          onChange={() => handleRowSelect(rowIndex)}
          className="form-checkbox h-4 w-4 cursor-pointer"
        />
      ),
      width: "50px",
      className: "text-center",
    },
  ];

  // Definisi footer tabel
  const footer: FooterConfig[] = [
    {
      cells: [
        {
          content: "Total Tagihan",
          colSpan: 8,
          align: "right",
          className: "font-medium",
        },
        {
          content: <input type="text" value={formatRupiah(totalTagihan)} readOnly className="w-full border border-gray-300 rounded px-2 py-1 text-right bg-gray-50 font-semibold" />,
          colSpan: 1,
        },
        {
          content: "",
          colSpan: 1,
        },
      ],
    },
    {
      cells: [
        {
          content: "Saldo Deposit",
          colSpan: 8,
          align: "right",
          className: "font-medium",
        },
        {
          content: <input type="text" value={formatRupiah(saldoDeposit)} readOnly className="w-full border border-gray-300 rounded px-2 py-1 text-right bg-gray-50" />,
          colSpan: 1,
        },
        {
          content: "",
          colSpan: 1,
        },
      ],
    },
  ];

  // Konten tambahan untuk form pembayaran
  const additionalContent = (
    <div className="mt-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div>
          <select value={metodePembayaran} onChange={(e) => setMetodePembayaran(e.target.value)} className="w-full border border-gray-300 rounded px-2 py-1.5">
            <option value="Kasir BASK UIKA">Kasir BASK UIKA</option>
          </select>
        </div>

        <div className="relative">
          <input type="date" value={tanggalBayar} onChange={(e) => setTanggalBayar(e.target.value)} className="w-full border border-gray-300 rounded px-2 py-1.5 pr-8 cursor-pointer" />
          <IoCalendarOutline className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
        </div>

        <div>
          <select value={channel} onChange={(e) => setChannel(e.target.value)} className="w-full border border-gray-300 rounded px-2 py-1.5">
            <option value="">-- Pilih Channel --</option>
            {CHANNEL_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="hidden sm:block sm:col-span-2"></div>
        <div>
          <div className="flex justify-between items-center mb-2">
            <div className="font-medium">Total Bayar</div>
            <div className="w-3/5 ml-2">
              <input
                type="text"
                value={totalBayar}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^\d]/g, "");
                  setTotalBayar(value);
                }}
                placeholder="0"
                className="w-full border border-gray-300 rounded px-2 py-1 text-right"
              />
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="font-medium">Saldo Pembayaran</div>
            <div className="w-3/5 ml-2">
              <input type="text" value={formatRupiah(saldoPembayaran)} readOnly className="w-full border border-gray-300 rounded px-2 py-1 text-right bg-gray-50" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button
          type="button"
          onClick={handleBayarTagihan}
          className={`bg-green-600 text-white py-2 px-4 rounded uppercase font-medium hover:bg-green-700 transition-colors cursor-pointer ${isEmpty || submitting ? "hidden" : ""}`}
          disabled={isEmpty || submitting}
        >
          <IoMdCheckmark className="inline-block mr-2" />
          Bayar Tagihan Formulir
        </button>
      </div>

      <ComplexTable
        columns={columns}
        data={loading ? [] : tableData}
        isSelectable={false}
        headerClassName="text-xs bg-[#004e82] text-white font-semibold py-2.5"
        emptyMessage={loading ? "Memuat data..." : "Tidak ada data tagihan formulir"}
        footer={!isEmpty ? footer : []}
        additionalContent={!isEmpty ? additionalContent : null}
      />

      <ValidationModal
        isOpen={Boolean(validationMessage)}
        onClose={() => setValidationMessage(null)}
        title="Perhatian"
        message={validationMessage || ""}
      />

      <KonfirmasiModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleConfirmPayment}
        title="Konfirmasi Pembayaran"
        message={`Apakah Anda yakin ingin memproses pembayaran ${selectedRows.length} tagihan formulir sebesar Rp ${formatRupiah(totalTagihan)}?`}
        cancelText="Tidak"
        confirmText="Ya, Bayar"
        confirmVariant="primary"
        loading={submitting}
      />
    </div>
  );
};

export default TagihanFormulirTable;
