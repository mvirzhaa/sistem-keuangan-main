import React, { useState, useMemo, useEffect } from "react";
import ListTable, { type Column } from "../../../components/tables/ListTable";
import Dropdown from "../../../components/inputs/Dropdown";
import {
  IoCheckmark,
  IoClose,
  IoPencil,
  IoTrash,
} from "react-icons/io5";
import { IoMdSave, IoMdRefresh } from "react-icons/io";
import {
  formatCurrencyID,
  formatLiveCurrencyWithDecimal,
  parseCurrencyInput,
  placeCaretBeforeDecimal,
} from "../../../common/helpers/currencyInput";
import {
  TARIF_PERIODE_POTONGAN_OPTIONS,
  TARIF_POTONGAN_TYPE_OPTIONS,
} from "../constants/tarifReferensi";
import {
  MOCK_MAHASISWA_POTONGAN,
  type MahasiswaPotonganOption,
  type TarifPotonganItem,
} from "../constants/mockTarif";

export type TarifPotongan = TarifPotonganItem;

export interface InlinePotonganPayload {
  nim: string;
  nama: string;
  potongan: string;
  periodeMulai: string;
  nominal: number;
  aktif: boolean;
  angkatan?: string;
  programStudi?: string;
}

interface TarifPotonganTableProps {
  data: TarifPotonganItem[];
  loading?: boolean;
  isAdding?: boolean;
  editingId?: string | null;
  onSaveAdd?: (payload: InlinePotonganPayload) => void;
  onCancelAdd?: () => void;
  onStartEdit?: (item: TarifPotonganItem) => void;
  onSaveEdit?: (id: string, payload: Omit<InlinePotonganPayload, "nim" | "nama">) => void;
  onCancelEdit?: () => void;
  onDelete?: (item: TarifPotonganItem) => void;
  onSelectionChange?: (selectedItems: TarifPotonganItem[]) => void;
  className?: string;
}

const formatNominal = (val: number) => `${val.toLocaleString("id-ID")},00`;

const TarifPotonganTable: React.FC<TarifPotonganTableProps> = ({
  data = [],
  loading = false,
  isAdding = false,
  editingId = null,
  onSaveAdd,
  onCancelAdd,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
  onSelectionChange,
  className = "",
}) => {
  // Inline Add state
  const [searchMhs, setSearchMhs] = useState("");
  const [selectedMhs, setSelectedMhs] =
    useState<MahasiswaPotonganOption | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [addPotongan, setAddPotongan] = useState(
    TARIF_POTONGAN_TYPE_OPTIONS[0]
  );
  const [addPeriode, setAddPeriode] = useState(
    TARIF_PERIODE_POTONGAN_OPTIONS[0]
  );
  const [addNominal, setAddNominal] = useState("");
  const [addAktif, setAddAktif] = useState(true);
  const [addError, setAddError] = useState(false);

  // Inline Edit state
  const [editPotongan, setEditPotongan] = useState(
    TARIF_POTONGAN_TYPE_OPTIONS[0]
  );
  const [editPeriode, setEditPeriode] = useState(
    TARIF_PERIODE_POTONGAN_OPTIONS[0]
  );
  const [editNominal, setEditNominal] = useState("");
  const [editAktif, setEditAktif] = useState(true);

  const mhsSuggestions = useMemo(() => {
    const q = searchMhs.trim().toLowerCase();
    if (!q) return MOCK_MAHASISWA_POTONGAN.slice(0, 6);
    return MOCK_MAHASISWA_POTONGAN.filter(
      (m) =>
        m.nim.toLowerCase().includes(q) || m.nama.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchMhs]);

  const resetAddForm = () => {
    setSearchMhs("");
    setSelectedMhs(null);
    setShowSuggestions(false);
    setAddPotongan(TARIF_POTONGAN_TYPE_OPTIONS[0]);
    setAddPeriode(TARIF_PERIODE_POTONGAN_OPTIONS[0]);
    setAddNominal("");
    setAddAktif(true);
    setAddError(false);
  };

  useEffect(() => {
    if (!isAdding) {
      resetAddForm();
    }
  }, [isAdding]);

  const handleAddNominalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputEl = e.target;
    const { formatted } = formatLiveCurrencyWithDecimal(
      inputEl.value,
      addNominal,
      { allowEmpty: true },
    );
    setAddNominal(formatted);
    setAddError(false);
    placeCaretBeforeDecimal(inputEl, formatted);
  };

  const handleEditNominalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputEl = e.target;
    const { formatted } = formatLiveCurrencyWithDecimal(
      inputEl.value,
      editNominal,
      { allowEmpty: true },
    );
    setEditNominal(formatted);
    placeCaretBeforeDecimal(inputEl, formatted);
  };

  const handleSaveAddClick = () => {
    const chosenMhs =
      selectedMhs ||
      MOCK_MAHASISWA_POTONGAN.find(
        (m) =>
          searchMhs.trim() &&
          (`${m.nim} - ${m.nama}`.toLowerCase() ===
            searchMhs.trim().toLowerCase() ||
            m.nim === searchMhs.trim() ||
            m.nama.toLowerCase() === searchMhs.trim().toLowerCase())
      ) ||
      null;

    const parsedNominal = parseCurrencyInput(addNominal);

    if (!chosenMhs || !addNominal.trim() || parsedNominal <= 0) {
      setAddError(true);
      return;
    }

    onSaveAdd?.({
      nim: chosenMhs.nim,
      nama: chosenMhs.nama,
      angkatan: chosenMhs.angkatan,
      programStudi: chosenMhs.programStudi,
      potongan: addPotongan,
      periodeMulai: addPeriode,
      nominal: parsedNominal,
      aktif: addAktif,
    });
  };

  const handleCancelAddClick = () => {
    resetAddForm();
    onCancelAdd?.();
  };

  const handleBeginEdit = (item: TarifPotonganItem) => {
    setEditPotongan(item.potongan || TARIF_POTONGAN_TYPE_OPTIONS[0]);
    setEditPeriode(item.periodeMulai || TARIF_PERIODE_POTONGAN_OPTIONS[0]);
    setEditNominal(formatCurrencyID(item.nominal ?? 0));
    setEditAktif(Boolean(item.aktif));
    onStartEdit?.(item);
  };

  const columns: Column<TarifPotonganItem>[] = [
    {
      key: "no",
      header: "No.",
      className: "text-center",
      width: "60px",
    },
    {
      key: "nama",
      header: "Mahasiswa",
      sortable: true,
      className: "font-medium text-gray-800",
      render: (item) => `${item.nim} - ${item.nama}`,
    },
    {
      key: "potongan",
      header: "Potongan",
      sortable: true,
      className: "text-gray-700",
    },
    {
      key: "periodeMulai",
      header: "Periode Mulai",
      sortable: true,
      className: "text-center whitespace-nowrap",
      width: "130px",
    },
    {
      key: "nominal",
      header: "Nominal",
      sortable: true,
      className: "text-right font-medium text-gray-900 whitespace-nowrap",
      width: "140px",
      render: (item) => formatNominal(item.nominal),
    },
    {
      key: "persentase",
      header: "Persentase",
      sortable: true,
      className: "text-center text-gray-700 whitespace-nowrap",
      width: "110px",
      render: (item) =>
        item.persentase !== null &&
        item.persentase !== undefined &&
        item.persentase > 0
          ? `${item.persentase}%`
          : "-",
    },
    {
      key: "aktif",
      header: "Aktif?",
      sortable: true,
      className: "text-center",
      width: "80px",
      render: (item) => (
        <div className="flex justify-center">
          {item.aktif ? (
            <IoCheckmark className="text-green-600 text-lg" />
          ) : (
            <IoClose className="text-red-500 text-lg" />
          )}
        </div>
      ),
    },
    {
      key: "aksi",
      header: "Aksi",
      className: "text-center whitespace-nowrap",
      width: "90px",
      render: (item) => (
        <div className="flex justify-center items-center gap-1.5">
          {onStartEdit && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleBeginEdit(item);
              }}
              className="p-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded shadow-xs transition-colors cursor-pointer"
              title="Edit"
            >
              <IoPencil className="text-sm" />
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(item);
              }}
              className="p-1.5 bg-red-500 hover:bg-red-600 text-white rounded shadow-xs transition-colors cursor-pointer"
              title="Hapus"
            >
              <IoTrash className="text-sm" />
            </button>
          )}
        </div>
      ),
    },
  ];

  const topRow = isAdding ? (
    <tr className="bg-blue-50/40 border-b border-gray-200">
      <td className="p-3 text-center" />
      <td className="p-3 text-center text-xs text-gray-400">-</td>
      <td className="p-2 relative">
        <input
          type="text"
          value={searchMhs}
          onChange={(e) => {
            setSearchMhs(e.target.value);
            setSelectedMhs(null);
            setShowSuggestions(true);
            setAddError(false);
          }}
          onFocus={() => setShowSuggestions(true)}
          placeholder="Cari Mahasiswa"
          className={`w-full px-2.5 py-1.5 text-sm border rounded bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 ${
            addError && !selectedMhs ? "border-red-500" : "border-gray-300"
          }`}
        />
        {showSuggestions && mhsSuggestions.length > 0 && (
          <div className="absolute left-2 right-2 top-full mt-0.5 bg-white border border-gray-200 rounded shadow-lg z-30 max-h-44 overflow-y-auto">
            {mhsSuggestions.map((m) => (
              <button
                key={m.nim}
                type="button"
                onClick={() => {
                  setSelectedMhs(m);
                  setSearchMhs(`${m.nim} - ${m.nama}`);
                  setShowSuggestions(false);
                  setAddError(false);
                }}
                className="w-full text-left px-3 py-1.5 text-xs hover:bg-blue-50 flex justify-between items-center cursor-pointer"
              >
                <span className="font-medium text-gray-800">{m.nama}</span>
                <span className="font-mono text-gray-500">{m.nim}</span>
              </button>
            ))}
          </div>
        )}
      </td>
      <td className="p-2 min-w-[160px]">
        <Dropdown
          options={TARIF_POTONGAN_TYPE_OPTIONS}
          value={addPotongan}
          onChange={setAddPotongan}
          className="w-full"
        />
      </td>
      <td className="p-2 min-w-[110px]">
        <Dropdown
          options={TARIF_PERIODE_POTONGAN_OPTIONS}
          value={addPeriode}
          onChange={setAddPeriode}
          className="w-full"
        />
      </td>
      <td className="p-2 min-w-[120px]">
        <input
          type="text"
          inputMode="numeric"
          value={addNominal}
          onChange={handleAddNominalChange}
          placeholder="0,00"
          className={`w-full px-2.5 py-1.5 text-sm text-right border rounded bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 ${
            addError && (!addNominal.trim() || parseCurrencyInput(addNominal) <= 0)
              ? "border-red-500"
              : "border-gray-300"
          }`}
        />
      </td>
      <td className="p-3 text-center text-sm text-gray-400">-</td>
      <td className="p-3 text-center">
        <input
          type="checkbox"
          checked={addAktif}
          onChange={(e) => setAddAktif(e.target.checked)}
          className="w-4 h-4 accent-blue-600 cursor-pointer"
        />
      </td>
      <td className="p-2 text-center whitespace-nowrap">
        <div className="flex justify-center items-center gap-1.5">
          <button
            type="button"
            onClick={handleSaveAddClick}
            className="p-1.5 bg-green-600 hover:bg-green-700 text-white rounded shadow-xs transition-colors cursor-pointer"
            title="Simpan"
          >
            <IoMdSave className="text-sm" />
          </button>
          <button
            type="button"
            onClick={handleCancelAddClick}
            className="p-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded shadow-xs transition-colors cursor-pointer"
            title="Batal"
          >
            <IoMdRefresh className="text-sm" />
          </button>
        </div>
      </td>
    </tr>
  ) : null;

  const customRow = (
    item: TarifPotonganItem,
    index: number,
    isSelected: boolean,
    toggleSelect: () => void
  ) => {
    if (editingId !== item.id) return null;

    return (
      <tr
        key={item.id}
        className="bg-amber-50/40 border-b border-gray-200"
      >
        <td className="p-3 text-center">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={toggleSelect}
            className="w-4 h-4 accent-blue-600 cursor-pointer"
          />
        </td>
        <td className="p-3 text-center text-sm text-gray-700">{index + 1}</td>
        <td className="p-3 text-sm font-medium text-gray-800">
          {item.nim} - {item.nama}
        </td>
        <td className="p-2 min-w-[160px]">
          <Dropdown
            options={TARIF_POTONGAN_TYPE_OPTIONS}
            value={editPotongan}
            onChange={setEditPotongan}
            className="w-full"
          />
        </td>
        <td className="p-2 min-w-[110px]">
          <Dropdown
            options={TARIF_PERIODE_POTONGAN_OPTIONS}
            value={editPeriode}
            onChange={setEditPeriode}
            className="w-full"
          />
        </td>
        <td className="p-2 min-w-[120px]">
          <input
            type="text"
            inputMode="numeric"
            value={editNominal}
            onChange={handleEditNominalChange}
            placeholder="0,00"
            className="w-full px-2.5 py-1.5 text-sm text-right border border-gray-300 rounded bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </td>
        <td className="p-3 text-center text-sm text-gray-700">
          {item.persentase !== null &&
          item.persentase !== undefined &&
          item.persentase > 0
            ? `${item.persentase}%`
            : "-"}
        </td>
        <td className="p-3 text-center">
          <input
            type="checkbox"
            checked={editAktif}
            onChange={(e) => setEditAktif(e.target.checked)}
            className="w-4 h-4 accent-blue-600 cursor-pointer"
          />
        </td>
        <td className="p-2 text-center whitespace-nowrap">
          <div className="flex justify-center items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                onSaveEdit?.(item.id, {
                  potongan: editPotongan,
                  periodeMulai: editPeriode,
                  nominal: parseCurrencyInput(editNominal),
                  aktif: editAktif,
                })
              }
              className="p-1.5 bg-green-600 hover:bg-green-700 text-white rounded shadow-xs transition-colors cursor-pointer"
              title="Simpan"
            >
              <IoMdSave className="text-sm" />
            </button>
            <button
              type="button"
              onClick={() => onCancelEdit?.()}
              className="p-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded shadow-xs transition-colors cursor-pointer"
              title="Batal"
            >
              <IoMdRefresh className="text-sm" />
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
        selectable={true}
        onSelectionChange={onSelectionChange}
        loading={loading}
        emptyMessage="Tidak ada data tarif potongan yang ditemukan"
        pageSize={10}
        topRow={topRow}
        customRow={customRow}
        headerClassName="text-xs"
        className="text-[13px]"
      />
    </div>
  );
};

export default TarifPotonganTable;
