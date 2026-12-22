import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  IoMdArrowBack,
  IoMdCreate,
  IoMdTrash,
  IoMdSave,
  IoMdClose,
  IoMdCheckmark,
} from "react-icons/io";
import { IoEye } from "react-icons/io5";
import { ROUTES } from "../../../common/routes/routes";
import { notifyError, notifySuccess } from "../../../common/helpers/toast";
import ListTable, { type Column } from "../../../components/tables/ListTable";
import transaksiApi, {
  type PotonganDanBeasiswaData,
  type AturanPotonganAkunItem,
  type MonitoringBeasiswaTagihanItem,
} from "../services/transaksi.api";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";
import InformasiModal from "../../../components/modal/InformasiModal";
import {
  formatIntegerID,
  formatLiveIntegerInput,
  parseIntegerInput,
} from "../../../common/helpers/currencyInput";

type MonitoringTableRow =
  | {
      rowType: "item";
      id: string;
      item: MonitoringBeasiswaTagihanItem;
    }
  | {
      rowType: "subtotal";
      id: string;
      jenisAkun: string;
      nominalTagihan: number;
      denda: number;
      nominalPotonganDigunakan: number;
      totalPotongan: number;
      bayar: number;
      sisaTagihan: number;
    };

function DetailInfoRow({
  label,
  value,
  required = false,
  className = "",
}: {
  label: string;
  value: React.ReactNode;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className="flex items-center pb-2.5 border-b border-gray-100">
      <span className="w-48 font-semibold text-blue-700 shrink-0">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </span>
      <span className={`text-gray-900 flex-1 ${className}`}>{value}</span>
    </div>
  );
}

export default function DetailPotonganDanBeasiswaPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const paramId = searchParams.get("id") || "1";

  const [detail, setDetail] = useState<PotonganDanBeasiswaData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [nominalInput, setNominalInput] = useState<string>("0");
  const [nominalError, setNominalError] = useState<boolean>(false);

  const [isInfoModalOpen, setIsInfoModalOpen] = useState<boolean>(false);
  const [isSaveConfirmOpen, setIsSaveConfirmOpen] = useState<boolean>(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState<boolean>(false);
  const [actionLoading, setActionLoading] = useState<boolean>(false);

  const fetchDetail = useCallback(async () => {
    setLoading(true);
    try {
      const res = await transaksiApi.getPotonganDanBeasiswaById(paramId);
      if (res && res.data) {
        setDetail(res.data);
        setNominalInput(formatIntegerID(res.data.nominal ?? 0));
      } else {
        setDetail(null);
      }
    } catch (err) {
      console.error("Gagal memuat detail potongan & beasiswa:", err);
      setDetail(null);
    } finally {
      setLoading(false);
    }
  }, [paramId]);

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  document.title = "Transaksi - Detail Penerima Potongan dan Beasiswa";

  const formatCurrency = (val?: number | null) => {
    if (val === null || val === undefined) return "0";
    return val.toLocaleString("id-ID");
  };

  const isPendaftar = detail?.penerima === "Pendaftar";

  // Fallback rows when a record has no aturanPotonganList defined
  const aturanRows: AturanPotonganAkunItem[] = useMemo(() => {
    if (!detail) return [];
    if (detail.aturanPotonganList && detail.aturanPotonganList.length > 0) {
      return detail.aturanPotonganList;
    }
    return [
      {
        jenisAkun: "SPP",
        aturanPotonganPerAkun: detail.nominal || 0,
        nominalDigunakan: detail.digunakan || 0,
      },
    ];
  }, [detail]);

  const aturanColumns: Column<AturanPotonganAkunItem>[] = useMemo(
    () => [
      {
        key: "jenisAkun",
        header: "Jenis Akun",
        className: "text-gray-800",
        render: (row) => row.jenisAkun,
      },
      {
        key: "aturanPotonganPerAkun",
        header: "Aturan Potongan Per Akun",
        headerClassName: "text-right",
        className: "text-right text-gray-800",
        render: (row) => formatCurrency(row.aturanPotonganPerAkun),
      },
      {
        key: "nominalDigunakan",
        header: "Nominal Digunakan",
        headerClassName: "text-right",
        className: "text-right text-gray-800",
        render: (row) => formatCurrency(row.nominalDigunakan),
      },
    ],
    []
  );

  // Flatten grouped Monitoring Beasiswa rows with per-account subtotal rows for ListTable
  const monitoringRows: MonitoringTableRow[] = useMemo(() => {
    const items = detail?.monitoringBeasiswaList || [];
    const groups = new Map<string, MonitoringBeasiswaTagihanItem[]>();
    for (const row of items) {
      const key = row.jenisAkun || "Lainnya";
      const existing = groups.get(key) || [];
      existing.push(row);
      groups.set(key, existing);
    }

    const flattened: MonitoringTableRow[] = [];
    for (const [jenisAkun, rows] of groups.entries()) {
      for (const row of rows) {
        flattened.push({
          rowType: "item",
          id: `${jenisAkun}-${row.kodeTagihan}`,
          item: row,
        });
      }
      flattened.push({
        rowType: "subtotal",
        id: `subtotal-${jenisAkun}`,
        jenisAkun,
        nominalTagihan: rows.reduce((s, r) => s + (r.nominalTagihan || 0), 0),
        denda: rows.reduce((s, r) => s + (r.denda || 0), 0),
        nominalPotonganDigunakan: rows.reduce(
          (s, r) => s + (r.nominalPotonganDigunakan || 0),
          0
        ),
        totalPotongan: rows.reduce((s, r) => s + (r.totalPotongan || 0), 0),
        bayar: rows.reduce((s, r) => s + (r.bayar || 0), 0),
        sisaTagihan: rows.reduce((s, r) => s + (r.sisaTagihan || 0), 0),
      });
    }
    return flattened;
  }, [detail]);

  const monitoringColumns: Column<MonitoringTableRow>[] = useMemo(
    () => [
      {
        key: "kodeTagihan",
        header: "Kode Tagihan",
        headerClassName: "text-center",
        className: "text-center text-gray-800",
        render: (row) => (row.rowType === "item" ? row.item.kodeTagihan : ""),
      },
      {
        key: "jenisAkun",
        header: "Jenis Akun",
        className: "text-gray-800",
        render: (row) => (row.rowType === "item" ? row.item.jenisAkun : ""),
      },
      {
        key: "cicilan",
        header: "Cicilan",
        headerClassName: "text-center",
        className: "text-center text-gray-800",
        render: (row) => (row.rowType === "item" ? row.item.cicilan : ""),
      },
      {
        key: "nominalTagihan",
        header: "Nominal Tagihan",
        headerClassName: "text-right",
        className: "text-right text-gray-800",
        render: (row) =>
          row.rowType === "item" ? formatCurrency(row.item.nominalTagihan) : "",
      },
      {
        key: "denda",
        header: "Denda",
        headerClassName: "text-right",
        className: "text-right text-gray-800",
        render: (row) =>
          row.rowType === "item" ? formatCurrency(row.item.denda) : "",
      },
      {
        key: "nominalPotonganDigunakan",
        header: "Nominal Potongan Digunakan",
        headerClassName: "text-right",
        className: "text-right text-gray-800",
        render: (row) =>
          row.rowType === "item"
            ? formatCurrency(row.item.nominalPotonganDigunakan)
            : "",
      },
      {
        key: "totalPotongan",
        header: "Total Potongan",
        headerClassName: "text-right",
        className: "text-right text-gray-800",
        render: (row) =>
          row.rowType === "item" ? formatCurrency(row.item.totalPotongan) : "",
      },
      {
        key: "bayar",
        header: "Bayar",
        headerClassName: "text-right",
        className: "text-right text-gray-800",
        render: (row) =>
          row.rowType === "item" ? formatCurrency(row.item.bayar) : "",
      },
      {
        key: "sisaTagihan",
        header: "Sisa Tagihan",
        headerClassName: "text-right",
        className: "text-right text-gray-800",
        render: (row) =>
          row.rowType === "item" ? formatCurrency(row.item.sisaTagihan) : "",
      },
      {
        key: "lunas",
        header: "Lunas",
        headerClassName: "text-center",
        className: "text-center",
        render: (row) =>
          row.rowType === "item" ? (
            <div className="flex justify-center">
              {row.item.lunas ? (
                <IoMdCheckmark className="text-green-600 text-base" />
              ) : (
                <IoMdClose className="text-red-500 text-base" />
              )}
            </div>
          ) : null,
      },
      {
        key: "aksi",
        header: "Aksi",
        headerClassName: "text-center",
        className: "text-center",
        render: (row) =>
          row.rowType === "item" ? (
            <button
              type="button"
              onClick={() =>
                navigate(
                  `${ROUTES.TRANSAKSI.DETAIL_TAGIHAN}?id=${row.item.tagihanId || 2}`
                )
              }
              className="p-1.5 bg-cyan-500 hover:bg-cyan-500 text-white rounded cursor-pointer transition-colors"
              title="Detail Tagihan"
            >
              <IoEye size={14} />
            </button>
          ) : null,
      },
    ],
    [navigate]
  );

  const handleOpenEdit = () => {
    if (!detail) return;
    setNominalInput(formatIntegerID(detail.nominal ?? 0));
    setNominalError(false);
    setIsEditMode(true);
  };

  const handleCancelEdit = () => {
    if (detail) {
      setNominalInput(formatIntegerID(detail.nominal ?? 0));
    }
    setNominalError(false);
    setIsEditMode(false);
  };

  const handleRequestSave = () => {
    const parsed = parseIntegerInput(nominalInput);
    if (nominalInput.trim() === "" || isNaN(parsed) || parsed <= 0) {
      setNominalError(true);
      setIsInfoModalOpen(true);
      return;
    }
    setNominalError(false);
    setIsSaveConfirmOpen(true);
  };

  const handleConfirmSave = async () => {
    if (!detail) return;
    const newNominal = parseIntegerInput(nominalInput);
    setActionLoading(true);
    try {
      await transaksiApi.updatePotonganDanBeasiswa(detail.id, {
        nominal: newNominal,
      });
      setDetail((prev) => (prev ? { ...prev, nominal: newNominal } : prev));
      setIsSaveConfirmOpen(false);
      setIsEditMode(false);
      notifySuccess("Data potongan & beasiswa berhasil diperbarui");
    } catch (err) {
      console.error("Gagal menyimpan perubahan potongan & beasiswa:", err);
      notifyError("Gagal menyimpan perubahan potongan & beasiswa");
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!detail) return;
    setActionLoading(true);
    try {
      await transaksiApi.deletePotonganDanBeasiswa(detail.id);
      setIsDeleteConfirmOpen(false);
      notifySuccess("Data potongan & beasiswa berhasil dihapus");
      navigate(ROUTES.TRANSAKSI.POTONGAN_BEASISWA);
    } catch (err) {
      console.error("Gagal menghapus data potongan & beasiswa:", err);
      notifyError("Gagal menghapus data potongan & beasiswa");
    } finally {
      setActionLoading(false);
    }
  };

  const totalAturan = aturanRows.reduce(
    (sum, r) => sum + (r.aturanPotonganPerAkun || 0),
    0
  );
  const totalAturanDigunakan = aturanRows.reduce(
    (sum, r) => sum + (r.nominalDigunakan || 0),
    0
  );

  return (
    <>
      {/* Page Title */}
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-800">
          Penerima Potongan & Beasiswa
        </h1>
        <p className="text-sm text-gray-500 mb-1">
          Detail Penerima Potongan dan Beasiswa
        </p>
      </div>

      {/* Main Container */}
      <div className="w-full bg-white shadow-md rounded-md border-t-2 border-t-green-800 p-5 sm:p-6">
        {/* Top Action Bar */}
        <div className="flex flex-wrap justify-end gap-2 pb-4 mb-5 border-b border-gray-100">
          <button
            type="button"
            onClick={() => navigate(ROUTES.TRANSAKSI.POTONGAN_BEASISWA)}
            className="bg-cyan-500 hover:bg-cyan-500 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors"
          >
            <IoMdArrowBack className="text-base" />
            <span>Kembali ke Daftar</span>
          </button>

          {detail &&
            (isEditMode ? (
              <>
                <button
                  type="button"
                  onClick={handleRequestSave}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                >
                  <IoMdSave className="text-base" />
                  <span>Simpan</span>
                </button>
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-amber-500 hover:bg-amber-500 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                >
                  <IoMdClose className="text-base" />
                  <span>Batal</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsDeleteConfirmOpen(true)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                >
                  <IoMdTrash className="text-base" />
                  <span>Hapus</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleOpenEdit}
                  className="bg-amber-500 hover:bg-amber-500 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                >
                  <IoMdCreate className="text-base" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsDeleteConfirmOpen(true)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                >
                  <IoMdTrash className="text-base" />
                  <span>Hapus</span>
                </button>
              </>
            ))}
        </div>

        {loading ? (
          <div className="py-12 text-center text-gray-500 text-sm">
            Memuat detail penerima potongan & beasiswa...
          </div>
        ) : !detail ? (
          <div className="py-12 text-center text-gray-500 text-sm">
            Data tidak ditemukan.
          </div>
        ) : (
          <div className="space-y-6">
            {/* Section 1: Informasi Mahasiswa / Pendaftar */}
            <div>
              <h2 className="text-sm font-bold text-emerald-600 pb-1.5 border-b-2 border-emerald-600 mb-4">
                {isPendaftar ? "Informasi Pendaftar" : "Informasi Mahasiswa"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2.5 text-xs sm:text-sm">
                <div className="space-y-2.5">
                  <DetailInfoRow
                    label={isPendaftar ? "ID Pendaftar" : "NIM"}
                    value={detail.nim}
                  />
                  <DetailInfoRow
                    label={isPendaftar ? "Nama Pendaftar" : "Nama Mahasiswa"}
                    value={detail.nama}
                    className="uppercase"
                  />
                  <DetailInfoRow
                    label="Periode Masuk"
                    value={detail.periodeMasuk || detail.angkatan || "-"}
                  />
                  <DetailInfoRow
                    label="Jalur Pendaftaran"
                    value={detail.jalurPendaftaran || "SELEKSI MANDIRI"}
                  />
                </div>

                <div className="space-y-2.5">
                  <DetailInfoRow
                    label="Sistem Kuliah"
                    value={detail.sistemKuliah || "Reguler"}
                  />
                  <DetailInfoRow
                    label="Program Studi"
                    value={detail.programStudi || "-"}
                  />
                  <DetailInfoRow
                    label="Gelombang"
                    value={detail.gelombang || "Gelombang 1"}
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Informasi Beasiswa */}
            <div>
              <h2 className="text-sm font-bold text-emerald-600 pb-1.5 border-b-2 border-emerald-600 mb-4">
                Informasi Beasiswa
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2.5 text-xs sm:text-sm">
                <div className="space-y-2.5">
                  <DetailInfoRow label="Sumber" value={detail.sumber} />
                  <DetailInfoRow label="Beasiswa" value={detail.beasiswa} />
                  <DetailInfoRow
                    label="Tipe Beasiswa"
                    value={detail.tipeBeasiswa || detail.jenisPotongan || "Potongan Rata"}
                  />
                  <DetailInfoRow label="Periode" value={detail.periode} />
                </div>

                <div className="space-y-2.5">
                  <DetailInfoRow
                    label="Maks Nominal Potongan"
                    required={isEditMode}
                    value={
                      isEditMode ? (
                        <input
                          type="text"
                          inputMode="numeric"
                          value={nominalInput}
                          onChange={(e) => {
                            const { formatted, numeric } = formatLiveIntegerInput(
                              e.target.value,
                              { allowEmpty: true },
                            );
                            setNominalInput(formatted);
                            if (numeric > 0) setNominalError(false);
                          }}
                          placeholder="0"
                          className={`w-full border ${
                            nominalError
                              ? "border-red-500 ring-1 ring-red-500"
                              : "border-gray-300 focus:border-blue-500"
                          } rounded px-3 py-1.5 text-xs sm:text-sm text-right bg-white focus:outline-none`}
                        />
                      ) : (
                        formatCurrency(detail.nominal)
                      )
                    }
                  />
                  <DetailInfoRow
                    label="Nominal Digunakan"
                    value={formatCurrency(detail.digunakan)}
                  />
                  <DetailInfoRow
                    label="Sisa Nominal Beasiswa"
                    value={formatCurrency(
                      Math.max(
                        0,
                        (isEditMode
                          ? parseIntegerInput(nominalInput)
                          : detail.nominal || 0) - (detail.digunakan || 0)
                      )
                    )}
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Aturan Potongan Per Akun ListTable */}
            <ListTable
              data={aturanRows}
              columns={aturanColumns}
              rowKey={(row) => row.jenisAkun}
              showFooter={false}
              headerClassName="text-xs"
              className="text-sm"
              pageSize={50}
              emptyMessage="Tidak ada aturan potongan per akun"
              footerRow={
                <tr className="bg-gray-50 font-bold text-gray-900">
                  <td className="p-2 border border-slate-300">Total</td>
                  <td className="p-2 border border-slate-300 text-right">
                    {formatCurrency(totalAturan)}
                  </td>
                  <td className="p-2 border border-slate-300 text-right">
                    {formatCurrency(totalAturanDigunakan)}
                  </td>
                </tr>
              }
            />

            {/* Section 4: Monitoring Beasiswa ListTable */}
            <div>
              <h2 className="text-sm font-bold text-emerald-600 pb-1.5 border-b-2 border-emerald-600 mb-4">
                Monitoring Beasiswa
              </h2>
              <ListTable
                data={monitoringRows}
                columns={monitoringColumns}
                rowKey={(row) => row.id}
                showFooter={false}
                pageSize={100}
                headerClassName="text-xs"
              className="text-sm"
                emptyMessage="Tidak ada data tagihan monitoring beasiswa"
                customRow={(row) =>
                  row.rowType === "subtotal" ? (
                    <tr
                      key={row.id}
                      className="bg-gray-100 font-semibold text-gray-900"
                    >
                      <td
                        colSpan={3}
                        className="p-2 border border-slate-300 text-left"
                      >
                        Total {row.jenisAkun}
                      </td>
                      <td className="p-2 border border-slate-300 text-right">
                        {formatCurrency(row.nominalTagihan)}
                      </td>
                      <td className="p-2 border border-slate-300 text-right">
                        {formatCurrency(row.denda)}
                      </td>
                      <td className="p-2 border border-slate-300 text-right">
                        {formatCurrency(row.nominalPotonganDigunakan)}
                      </td>
                      <td className="p-2 border border-slate-300 text-right">
                        {formatCurrency(row.totalPotongan)}
                      </td>
                      <td className="p-2 border border-slate-300 text-right">
                        {formatCurrency(row.bayar)}
                      </td>
                      <td className="p-2 border border-slate-300 text-right">
                        {formatCurrency(row.sisaTagihan)}
                      </td>
                      <td colSpan={2} className="p-2 border border-slate-300" />
                    </tr>
                  ) : null
                }
              />
            </div>
          </div>
        )}
      </div>

      {/* Modal Informasi Validasi */}
      <InformasiModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        title="Informasi"
        message="Mohon mengisi isian yang bergaris merah"
        buttonText="Oke"
      />

      {/* Modal Konfirmasi Simpan Edit */}
      <KonfirmasiModal
        isOpen={isSaveConfirmOpen}
        onClose={() => setIsSaveConfirmOpen(false)}
        onConfirm={handleConfirmSave}
        title="Konfirmasi"
        message="Apakah anda yakin akan menyimpan data ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
        loading={actionLoading}
      />

      {/* Modal Konfirmasi Hapus */}
      <KonfirmasiModal
        isOpen={isDeleteConfirmOpen}
        onClose={() => setIsDeleteConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Konfirmasi"
        message="Apakah anda yakin akan menghapus data ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
        confirmVariant="danger"
        loading={actionLoading}
      />
    </>
  );
}

