import React, { useEffect, useState } from "react";
import ListTable, { type Column } from "../../../components/tables/ListTable";
import { IoSave, IoCalendarOutline, IoPencil, IoTrash } from "react-icons/io5";
import { IoMdRefresh } from "react-icons/io";
import {
  formatCurrencyID,
  formatLiveCurrencyWithDecimal,
  parseCurrencyInput,
  placeCaretBeforeDecimal,
} from "../../../common/helpers/currencyInput";

export interface TarifFormulir {
  id: string;
  jenisAkun: string;
  jenisProgram: string;
  nominalTarif: number;
  tanggalAkhir: string;
  periode?: string;
  jalur?: string;
  gelombang?: string;
  sistemKuliah?: string;
}

interface TarifFormulirTableProps {
  data: TarifFormulir[];
  isAdding?: boolean;
  editingId?: string | null;
  onSaveNewRow?: (newItem: TarifFormulir) => void;
  onCancelNewRow?: () => void;
  onStartEdit?: (item: TarifFormulir) => void;
  onSaveEdit?: (updatedItem: TarifFormulir) => void;
  onCancelEdit?: () => void;
  onDelete?: (item: TarifFormulir) => void;
  loading?: boolean;
  className?: string;
}

const JENIS_AKUN_OPTIONS = [
  "Formulir",
  "Formulir S1 Reguler",
  "Formulir S1 Mandiri",
  "Formulir S1 Kelas Karyawan",
  "Formulir Pascasarjana (S2)",
  "Formulir Beasiswa Prestasi",
];

const JENIS_PROGRAM_OPTIONS = [
  "1 Pilihan",
  "2 Pilihan",
  "3 Pilihan",
  "Sarjana (S1)",
  "Magister (S2)",
  "Diploma (D3)",
  "Doktor (S3)",
  "Profesi",
];

const EMPTY_ROW = {
  jenisAkun: "Formulir",
  jenisProgram: "",
  nominalTarif: "",
  tanggalAkhir: "",
};

const TarifFormulirTable: React.FC<TarifFormulirTableProps> = ({
  data = [],
  isAdding = false,
  editingId = null,
  onSaveNewRow,
  onCancelNewRow,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
  loading = false,
  className = "",
}) => {
  // State for new inline row
  const [newRow, setNewRow] = useState(EMPTY_ROW);

  // State for inline edit row
  const [editRow, setEditRow] = useState(EMPTY_ROW);

  // Reset newRow when exiting add mode
  useEffect(() => {
    if (!isAdding) {
      setNewRow(EMPTY_ROW);
    }
  }, [isAdding]);

  // Populate editRow when entering edit mode
  useEffect(() => {
    if (!editingId) return;
    const target = data.find((item) => item.id === editingId);
    if (target) {
      setEditRow({
        jenisAkun: target.jenisAkun || "Formulir",
        jenisProgram: target.jenisProgram || "",
        nominalTarif: target.nominalTarif
          ? formatCurrencyID(target.nominalTarif)
          : "",
        tanggalAkhir: target.tanggalAkhir || "",
      });
    }
  }, [editingId, data]);

  // Format date
  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const handleSave = () => {
    if (onSaveNewRow) {
      onSaveNewRow({
        id: String(Date.now()),
        jenisAkun: newRow.jenisAkun || "Formulir",
        jenisProgram: newRow.jenisProgram || "Sarjana (S1)",
        nominalTarif: parseCurrencyInput(newRow.nominalTarif),
        tanggalAkhir:
          newRow.tanggalAkhir || new Date().toISOString().split("T")[0],
      });
    }
  };

  const handleCancel = () => {
    setNewRow(EMPTY_ROW);
    onCancelNewRow?.();
  };

  const handleSaveEditClick = (item: TarifFormulir) => {
    if (onSaveEdit) {
      onSaveEdit({
        ...item,
        jenisAkun: editRow.jenisAkun || "Formulir",
        jenisProgram: editRow.jenisProgram || item.jenisProgram,
        nominalTarif: parseCurrencyInput(editRow.nominalTarif),
        tanggalAkhir: editRow.tanggalAkhir || item.tanggalAkhir,
      });
    }
  };

  const handleNewNominalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputEl = e.target;
    const { formatted } = formatLiveCurrencyWithDecimal(
      inputEl.value,
      newRow.nominalTarif,
      { allowEmpty: true },
    );
    setNewRow((prev) => ({ ...prev, nominalTarif: formatted }));
    placeCaretBeforeDecimal(inputEl, formatted);
  };

  const handleEditNominalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputEl = e.target;
    const { formatted } = formatLiveCurrencyWithDecimal(
      inputEl.value,
      editRow.nominalTarif,
      { allowEmpty: true },
    );
    setEditRow((prev) => ({ ...prev, nominalTarif: formatted }));
    placeCaretBeforeDecimal(inputEl, formatted);
  };

  // Define columns
  const columns: Column<TarifFormulir>[] = [
    {
      key: "jenisAkun",
      header: "Jenis Akun",
      sortable: true,
      className: "text-left",
    },
    {
      key: "jenisProgram",
      header: "Jenis Program",
      sortable: true,
      className: "text-left",
    },
    {
      key: "nominalTarif",
      header: "Nominal Tarif",
      sortable: true,
      className: "text-right",
      render: (item) => formatCurrencyID(item.nominalTarif),
    },
    {
      key: "tanggalAkhir",
      header: "Tanggal Akhir",
      sortable: true,
      className: "text-center",
      render: (item) => formatDate(item.tanggalAkhir),
    },
    {
      key: "actions",
      header: "Aksi",
      className: "text-center w-24",
      render: (item) => (
        <div className="flex items-center justify-center space-x-1">
          {onStartEdit && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onStartEdit(item);
              }}
              className="p-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded cursor-pointer transition-colors shadow-sm"
              title="Edit"
            >
              <IoPencil size={14} />
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(item);
              }}
              className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded cursor-pointer transition-colors shadow-sm"
              title="Hapus"
            >
              <IoTrash size={14} />
            </button>
          )}
        </div>
      ),
    },
  ];

  // Top inline input row for "+ Tambah"
  const topRow = isAdding ? (
    <tr className="bg-gray-50 border-b border-slate-300">
      {/* Jenis Akun */}
      <td className="p-2 border border-slate-300">
        <select
          value={newRow.jenisAkun}
          onChange={(e) =>
            setNewRow({ ...newRow, jenisAkun: e.target.value })
          }
          className="relative z-10 w-full px-2 py-1.5 border border-gray-300 rounded text-xs bg-white text-gray-700 outline-none cursor-pointer"
        >
          {JENIS_AKUN_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </td>

      {/* Jenis Program */}
      <td className="p-2 border border-slate-300">
        <select
          value={newRow.jenisProgram}
          onChange={(e) =>
            setNewRow({ ...newRow, jenisProgram: e.target.value })
          }
          className="relative z-10 w-full px-2 py-1.5 border border-gray-300 rounded text-xs bg-white text-gray-700 outline-none cursor-pointer"
        >
          <option value="">-- Pilih Program --</option>
          {JENIS_PROGRAM_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </td>

      {/* Nominal Tarif */}
      <td className="p-2 border border-slate-300">
        <input
          type="text"
          inputMode="numeric"
          value={newRow.nominalTarif}
          onChange={handleNewNominalChange}
          placeholder="0,00"
          className="relative z-10 w-full px-2 py-1.5 border border-gray-300 rounded text-xs bg-white text-right outline-none"
        />
      </td>

      {/* Tanggal Akhir */}
      <td className="p-2 border border-slate-300">
        <div className="relative flex items-center border border-gray-300 rounded bg-white overflow-hidden text-xs">
          <span className="p-1.5 text-gray-500 bg-gray-50 border-r border-gray-300 flex items-center justify-center pointer-events-none">
            <IoCalendarOutline size={15} />
          </span>
          <input
            type="date"
            value={newRow.tanggalAkhir}
            onChange={(e) =>
              setNewRow({ ...newRow, tanggalAkhir: e.target.value })
            }
            className="relative w-full px-2 py-1 text-xs outline-none bg-transparent cursor-pointer"
            placeholder="dd-mm-yyyy"
          />
        </div>
      </td>

      {/* Aksi */}
      <td className="p-2 border border-slate-300 text-center">
        <div className="relative z-10 flex items-center justify-center space-x-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleSave();
            }}
            className="p-1.5 bg-green-600 hover:bg-green-700 text-white rounded cursor-pointer transition-colors shadow-sm"
            title="Simpan"
          >
            <IoSave size={15} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleCancel();
            }}
            className="p-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded cursor-pointer transition-colors shadow-sm"
            title="Batal"
          >
            <IoMdRefresh size={15} />
          </button>
        </div>
      </td>
    </tr>
  ) : null;

  // Custom inline edit row
  const customRow = (item: TarifFormulir) => {
    if (editingId !== item.id) return undefined;

    return (
      <tr key={item.id} className="bg-amber-50/40 border-b border-slate-300">
        {/* Jenis Akun */}
        <td className="p-2 border border-slate-300">
          <select
            value={editRow.jenisAkun}
            onChange={(e) =>
              setEditRow({ ...editRow, jenisAkun: e.target.value })
            }
            className="relative z-10 w-full px-2 py-1.5 border border-gray-300 rounded text-xs bg-white text-gray-700 outline-none cursor-pointer"
          >
            {JENIS_AKUN_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </td>

        {/* Jenis Program */}
        <td className="p-2 border border-slate-300">
          <select
            value={editRow.jenisProgram}
            onChange={(e) =>
              setEditRow({ ...editRow, jenisProgram: e.target.value })
            }
            className="relative z-10 w-full px-2 py-1.5 border border-gray-300 rounded text-xs bg-white text-gray-700 outline-none cursor-pointer"
          >
            <option value="">-- Pilih Program --</option>
            {JENIS_PROGRAM_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </td>

        {/* Nominal Tarif */}
        <td className="p-2 border border-slate-300">
          <input
            type="text"
            inputMode="numeric"
            value={editRow.nominalTarif}
            onChange={handleEditNominalChange}
            placeholder="0,00"
            className="relative z-10 w-full px-2 py-1.5 border border-gray-300 rounded text-xs bg-white text-right outline-none"
          />
        </td>

        {/* Tanggal Akhir */}
        <td className="p-2 border border-slate-300">
          <div className="relative flex items-center border border-gray-300 rounded bg-white overflow-hidden text-xs">
            <span className="p-1.5 text-gray-500 bg-gray-50 border-r border-gray-300 flex items-center justify-center pointer-events-none">
              <IoCalendarOutline size={15} />
            </span>
            <input
              type="date"
              value={editRow.tanggalAkhir}
              onChange={(e) =>
                setEditRow({ ...editRow, tanggalAkhir: e.target.value })
              }
              className="relative w-full px-2 py-1 text-xs outline-none bg-transparent cursor-pointer"
              placeholder="dd-mm-yyyy"
            />
          </div>
        </td>

        {/* Aksi */}
        <td className="p-2 border border-slate-300 text-center">
          <div className="relative z-10 flex items-center justify-center space-x-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleSaveEditClick(item);
              }}
              className="p-1.5 bg-green-600 hover:bg-green-700 text-white rounded cursor-pointer transition-colors shadow-sm"
              title="Simpan"
            >
              <IoSave size={15} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCancelEdit?.();
              }}
              className="p-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded cursor-pointer transition-colors shadow-sm"
              title="Batal"
            >
              <IoMdRefresh size={15} />
            </button>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div className={className}>
      <ListTable
        data={data}
        columns={columns}
        rowKey={(item) => item.id}
        selectable={false}
        topRow={topRow}
        customRow={customRow}
        pageSize={10}
        pageSizeOptions={[10, 25, 50, 100]}
        initialSortColumn="jenisAkun"
        initialSortDirection="asc"
        loading={loading}
        emptyMessage="Data kosong"
        className="text-xs"
      />
    </div>
  );
};

export default TarifFormulirTable;
