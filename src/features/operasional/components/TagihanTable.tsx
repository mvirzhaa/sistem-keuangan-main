import React, { useEffect, useMemo, useState } from "react";
import ComplexTable, {
  type ColumnDef,
  type FooterConfig,
} from "../../../components/tables/ComplexTable";
import { IoCalendarOutline } from "react-icons/io5";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";
import { ValidationModal } from "../../laporan/tagihan/components/ValidationModal";
import {
  formatCurrencyID,
  formatLiveCurrencyWithDecimal,
  parseCurrencyInput,
  placeCaretBeforeDecimal,
} from "../../../common/helpers/currencyInput";

export interface BayarTagihanPayload {
  items: Array<{
    id: string;
    kodeTagihan: string;
    nominalBayar: number;
  }>;
  totalBayar: number;
  periodePembayaran: string;
  metodePembayaran: string;
  tanggalBayar: string;
  channel: string;
  mataUang: string;
}

interface TagihanTableProps {
  data?: any[];
  loading?: boolean;
  submitting?: boolean;
  onBayarTagihan?: (payload: BayarTagihanPayload) => Promise<void> | void;
}

const formatCurrency = formatCurrencyID;

const getRowId = (row: any, index: number): string =>
  String(row?.id ?? row?.kodeTagihan ?? index);

const TagihanTable: React.FC<TagihanTableProps> = ({
  data = [],
  loading = false,
  submitting = false,
  onBayarTagihan,
}) => {
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [nominalInputs, setNominalInputs] = useState<Record<string, string>>({});
  const [totalBayarInput, setTotalBayarInput] = useState<string>("0,00");
  const [periodePembayaran, setPeriodePembayaran] =
    useState<string>("2026 Ganjil");
  const [metodePembayaran, setMetodePembayaran] =
    useState<string>("Kasir BASK UIKA");
  const [tanggalBayar, setTanggalBayar] = useState<string>(
    new Date().toISOString().split("T")[0],
  );
  const [channel, setChannel] = useState<string>("Kasir BASK UIKA");
  const [mataUang, setMataUang] = useState<string>("IDR");

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [validationMessage, setValidationMessage] = useState<string | null>(null);

  const tableData = useMemo(() => (Array.isArray(data) ? data : []), [data]);
  const isEmpty = tableData.length === 0;

  // Reset pilihan & kosongkan input nominal bayar ketika daftar tagihan berubah
  useEffect(() => {
    setSelectedRowIds([]);
    setNominalInputs({});
    setTotalBayarInput("0,00");
  }, [tableData]);

  // Hitung daftar item yang dicentang beserta nominal bayar validnya
  const selectedPaymentItems = useMemo(() => {
    return tableData
      .map((row, index) => {
        const rowId = getRowId(row, index);
        if (!selectedRowIds.includes(rowId)) return null;
        const maxBayar = Math.max(0, Number(row.subTotal) || 0);
        const inputStr = nominalInputs[rowId];
        const parsed =
          inputStr !== undefined ? parseCurrencyInput(inputStr) : maxBayar;
        const clamped = Math.min(maxBayar, Math.max(0, parsed));
        if (clamped <= 0) return null;
        return {
          id: String(row.id ?? rowId),
          kodeTagihan: String(row.kodeTagihan || ""),
          nominalBayar: clamped,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [tableData, selectedRowIds, nominalInputs]);

  const totalTagihanSelected = useMemo(
    () => selectedPaymentItems.reduce((sum, item) => sum + item.nominalBayar, 0),
    [selectedPaymentItems],
  );

  // Sinkronkan Total Bayar setiap total tagihan terpilih berubah
  useEffect(() => {
    setTotalBayarInput(formatCurrency(totalTagihanSelected));
  }, [totalTagihanSelected]);

  const parsedTotalBayar = useMemo(() => {
    if (!totalBayarInput.trim()) return 0;
    const normalized = totalBayarInput.replace(/\./g, "").replace(",", ".");
    const numeric = Number(normalized);
    return Number.isFinite(numeric) ? numeric : 0;
  }, [totalBayarInput]);

  const saldoPembayaran = Math.max(0, parsedTotalBayar - totalTagihanSelected);

  const toggleRow = (row: any, index: number) => {
    const rowId = getRowId(row, index);
    const isChecked = selectedRowIds.includes(rowId);

    if (isChecked) {
      setSelectedRowIds((prev) => prev.filter((id) => id !== rowId));
      setNominalInputs((prev) => {
        const next = { ...prev };
        delete next[rowId];
        return next;
      });
    } else {
      const defaultVal = formatCurrency(Math.max(0, Number(row.subTotal) || 0));
      setSelectedRowIds((prev) => [...prev, rowId]);
      setNominalInputs((prev) => ({
        ...prev,
        [rowId]: prev[rowId] || defaultVal,
      }));
    }
  };

  const toggleAllRows = () => {
    if (selectedRowIds.length === tableData.length && tableData.length > 0) {
      setSelectedRowIds([]);
      setNominalInputs({});
      return;
    }

    const nextIds: string[] = [];
    const nextInputs: Record<string, string> = {};
    tableData.forEach((row, index) => {
      const rowId = getRowId(row, index);
      nextIds.push(rowId);
      nextInputs[rowId] = formatCurrency(Math.max(0, Number(row.subTotal) || 0));
    });
    setSelectedRowIds(nextIds);
    setNominalInputs(nextInputs);
  };

  const handleNominalInputChange = (
    row: any,
    index: number,
    value: string,
    inputEl: HTMLInputElement,
  ) => {
    const rowId = getRowId(row, index);
    const maxBayar = Math.max(0, Number(row.subTotal) || 0);
    const prevFormatted = nominalInputs[rowId] ?? "";
    const { formatted, numeric } = formatLiveCurrencyWithDecimal(
      value,
      prevFormatted,
      { max: maxBayar, allowEmpty: true },
    );

    setNominalInputs((prev) => ({
      ...prev,
      [rowId]: formatted,
    }));

    placeCaretBeforeDecimal(inputEl, formatted);

    if (numeric > 0 && !selectedRowIds.includes(rowId)) {
      setSelectedRowIds((prev) => [...prev, rowId]);
    } else if (numeric === 0 && selectedRowIds.includes(rowId)) {
      setSelectedRowIds((prev) => prev.filter((id) => id !== rowId));
    }
  };

  const handleNominalInputBlur = (row: any, index: number) => {
    const rowId = getRowId(row, index);
    const raw = nominalInputs[rowId];
    if (raw === undefined || raw.trim() === "") return;
    const maxBayar = Math.max(0, Number(row.subTotal) || 0);
    const clamped = Math.min(maxBayar, Math.max(0, parseCurrencyInput(raw)));
    setNominalInputs((prev) => ({
      ...prev,
      [rowId]: clamped > 0 ? formatCurrency(clamped) : "",
    }));
  };

  const handleClickBayar = () => {
    if (selectedPaymentItems.length === 0 || totalTagihanSelected <= 0) {
      setValidationMessage(
        "Silakan pilih minimal satu tagihan yang akan dibayar.",
      );
      return;
    }
    setIsConfirmOpen(true);
  };

  const handleConfirmBayar = async () => {
    if (!onBayarTagihan) {
      setIsConfirmOpen(false);
      return;
    }
    await onBayarTagihan({
      items: selectedPaymentItems,
      totalBayar: totalTagihanSelected,
      periodePembayaran,
      metodePembayaran,
      tanggalBayar,
      channel,
      mataUang,
    });
    setIsConfirmOpen(false);
  };

  const columns: ColumnDef[] = [
    {
      id: "no",
      header: "No.",
      accessor: (_, index) => index + 1,
      className: "text-center",
      width: "45px",
    },
    {
      id: "kodeTagihan",
      header: "Kode Tagihan",
      accessor: (row) => (
        <span className="text-green-800 font-semibold hover:underline cursor-pointer">
          {row.kodeTagihan}
        </span>
      ),
    },
    {
      id: "periode",
      header: "Periode",
      accessor: (row) => row.periode,
      className: "text-center",
    },
    {
      id: "jenisTagihan",
      header: "Jenis Tagihan",
      accessor: (row) => (
        <div className="flex items-center space-x-1.5">
          <span className="font-bold text-gray-900">
            {row.jenisTagihanKode}
          </span>
          <span className="text-gray-700">{row.jenisTagihanDesc}</span>
        </div>
      ),
    },
    {
      id: "nominal",
      header: "Nominal",
      accessor: (row) => formatCurrency(row.nominal),
      className: "text-right",
    },
    {
      id: "denda",
      header: "Denda",
      accessor: (row) => formatCurrency(row.denda),
      className: "text-right",
    },
    {
      id: "potongan",
      header: "Potongan",
      accessor: (row) => formatCurrency(row.potongan),
      className: "text-right",
    },
    {
      id: "pembayaran",
      header: "Pembayaran",
      accessor: (row) => formatCurrency(row.pembayaran),
      className: "text-right",
    },
    {
      id: "subTotal",
      header: "Sub Total",
      accessor: (row) => formatCurrency(row.subTotal),
      className: "text-right font-medium",
    },
    {
      id: "nominalBayar",
      header: "Nominal Bayar",
      accessor: (row, index) => {
        const rowId = getRowId(row, index);
        return (
          <input
            type="text"
            inputMode="numeric"
            value={nominalInputs[rowId] ?? ""}
            onChange={(e) =>
              handleNominalInputChange(row, index, e.target.value, e.currentTarget)
            }
            onFocus={(e) =>
              placeCaretBeforeDecimal(e.currentTarget, nominalInputs[rowId] ?? "")
            }
            onBlur={() => handleNominalInputBlur(row, index)}
            className="w-full border border-gray-300 rounded px-2 py-1 text-right text-xs focus:outline-none focus:border-blue-500"
            placeholder="0,00"
          />
        );
      },
      className: "w-36",
    },
    {
      id: "select",
      header: (
        <input
          type="checkbox"
          checked={
            selectedRowIds.length === tableData.length && tableData.length > 0
          }
          onChange={toggleAllRows}
          className="form-checkbox h-4 w-4 text-emerald-600 rounded cursor-pointer"
        />
      ),
      accessor: (row, index) => {
        const rowId = getRowId(row, index);
        return (
          <input
            type="checkbox"
            checked={selectedRowIds.includes(rowId)}
            onChange={() => toggleRow(row, index)}
            className="form-checkbox h-4 w-4 text-emerald-600 rounded cursor-pointer"
          />
        );
      },
      className: "text-center",
      width: "45px",
    },
  ];

  const footerConfig: FooterConfig[] = [
    {
      className: "bg-white border-t border-gray-200",
      cells: [
        { content: "", colSpan: 8, className: "border-none" },
        {
          content: "Total Tagihan",
          className:
            "font-bold text-gray-800 text-right pr-4 border-none text-xs",
        },
        {
          content: (
            <div className="relative">
              <input
                type="text"
                value={formatCurrency(totalTagihanSelected)}
                className="w-full bg-gray-100 border border-gray-300 rounded px-2 py-1 text-right text-xs font-medium text-gray-700"
                readOnly
              />
            </div>
          ),
          className: "border-none",
        },
        { content: "", className: "border-none" },
      ],
    },
  ];

  const additionalContent = (
    <div className="mt-4 border-t border-amber-200/80 pt-3">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Kolom 1: Periode & Metode */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">
              Periode Pembayaran
            </label>
            <select
              value={periodePembayaran}
              onChange={(e) => setPeriodePembayaran(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-1.5 text-xs text-gray-700 bg-white focus:outline-none focus:border-blue-500"
            >
              <option value="2026 Ganjil">2026 Ganjil</option>
              <option value="2026 Genap">2026 Genap</option>
              <option value="2025 Ganjil">2025 Ganjil</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">
              Metode Pembayaran
            </label>
            <select
              value={metodePembayaran}
              onChange={(e) => setMetodePembayaran(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-1.5 text-xs text-gray-700 bg-white focus:outline-none focus:border-blue-500"
            >
              <option value="Kasir BASK UIKA">Kasir BASK UIKA</option>
              <option value="Bank Syariah Indonesia">
                Bank Syariah Indonesia
              </option>
              <option value="Bank Amanah Ummah">Bank Amanah Ummah</option>
            </select>
          </div>
        </div>

        {/* Kolom 2: Tanggal & Channel */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">
              Tanggal Bayar <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="date"
                value={tanggalBayar}
                onChange={(e) => setTanggalBayar(e.target.value)}
                onClick={(e) =>
                  (e.currentTarget as HTMLInputElement).showPicker?.()
                }
                className="w-full border border-gray-300 rounded pl-8 pr-3 py-1.5 text-xs text-gray-700 bg-white focus:outline-none focus:border-blue-500 cursor-pointer"
              />
              <IoCalendarOutline className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">
              Channel <span className="text-red-500">*</span>
            </label>
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-1.5 text-xs text-gray-700 bg-white focus:outline-none focus:border-blue-500"
            >
              <option value="Kasir BASK UIKA">Kasir BASK UIKA</option>
            </select>
          </div>
        </div>

        {/* Kolom 3: Mata Uang, Total Bayar, Saldo */}
        <div className="space-y-3">
          <div className="flex space-x-3 items-end">
            <div className="w-1/3">
              <label className="block text-xs font-semibold text-blue-700 mb-1">
                Mata Uang
              </label>
              <select
                value={mataUang}
                onChange={(e) => setMataUang(e.target.value)}
                className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs text-gray-700 bg-white focus:outline-none focus:border-blue-500"
              >
                <option value="IDR">IDR</option>
              </select>
            </div>

            <div className="w-2/3">
              <label className="block text-xs font-semibold text-blue-700 mb-1 text-right">
                Total Bayar <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={totalBayarInput}
                onChange={(e) => {
                  const { formatted } = formatLiveCurrencyWithDecimal(
                    e.target.value,
                    totalBayarInput,
                    { allowEmpty: false },
                  );
                  setTotalBayarInput(formatted);
                  placeCaretBeforeDecimal(e.currentTarget, formatted);
                }}
                onFocus={(e) =>
                  placeCaretBeforeDecimal(e.currentTarget, totalBayarInput)
                }
                onBlur={() => setTotalBayarInput(formatCurrency(parsedTotalBayar))}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-right text-xs text-gray-700 bg-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1 text-right">
              Saldo Pembayaran
            </label>
            <input
              type="text"
              readOnly
              value={formatCurrency(saldoPembayaran)}
              className="w-full bg-gray-100 border border-gray-300 rounded px-3 py-1.5 text-right text-xs text-gray-700 font-medium"
            />
          </div>
        </div>
      </div>

      {/* Tombol Bayar Tagihan */}
      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={handleClickBayar}
          disabled={submitting}
          className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-bold text-xs py-2.5 px-6 rounded shadow-sm flex items-center space-x-1.5 transition-colors cursor-pointer"
        >
          <span>✔</span>
          <span>{submitting ? "MEMPROSES..." : "BAYAR TAGIHAN"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div>
      <ComplexTable
        columns={columns}
        data={tableData}
        className="border-collapse"
        headerClassName="text-xs bg-navy text-white font-semibold py-2.5"
        rowClassName="text-xs"
        emptyMessage={
          loading ? "Memuat data tagihan..." : "Tidak ada data tagihan"
        }
        footer={!isEmpty ? footerConfig : []}
        additionalContent={!isEmpty ? additionalContent : null}
      />

      <ValidationModal
        isOpen={Boolean(validationMessage)}
        onClose={() => setValidationMessage(null)}
        title="Informasi"
        message={validationMessage || ""}
      />

      <KonfirmasiModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmBayar}
        title="Konfirmasi Pembayaran"
        message={`Apakah Anda yakin ingin memproses pembayaran ${selectedPaymentItems.length} tagihan sebesar Rp ${formatCurrency(totalTagihanSelected)}?`}
        cancelText="Tidak"
        confirmText="Ya, Bayar"
        confirmVariant="primary"
        loading={submitting}
      />
    </div>
  );
};

export default TagihanTable;
