import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  IoCheckmark,
  IoClose,
  IoPrintOutline,
  IoList,
} from "react-icons/io5";
import { IoMdSearch } from "react-icons/io";
import { BsCreditCard2Front } from "react-icons/bs";
import { ROUTES } from "../../../common/routes/routes";
import { notifyWarning } from "../../../common/helpers/toast";
import Dropdown from "../../../components/inputs/Dropdown";
import TextField from "../../../components/inputs/TextField";
import IconButton from "../../../components/button/IconButton";
import ListTable, { type Column } from "../../../components/tables/ListTable";
import { isOfflinePembayaranChannel } from "../components/PembayaranTable";
import transaksiApi, {
  type PembayaranDetailData,
  type TagihanDibayarItem,
  type VirtualAccountItem,
} from "../services/transaksi.api";

const penerimaOptions = ["Mahasiswa", "Pendaftar"];

export default function DetailPembayaranPage() {
  document.title = "Transaksi - Detail Pembayaran";
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramId = searchParams.get("id");

  const [pembayaran, setPembayaran] = useState<PembayaranDetailData | null>(null);
  const [pembayaranList, setPembayaranList] = useState<PembayaranDetailData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Search & Filter State di baris atas
  const [penerima, setPenerima] = useState<string>("Mahasiswa");
  const [searchInput, setSearchInput] = useState<string>("");

  // Load detail pembayaran dari API JSON
  const fetchPembayaranData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await transaksiApi.getPembayaran();
      if (res && res.data && res.data.length > 0) {
        setPembayaranList(res.data);

        let selected = res.data[0];
        if (paramId) {
          const found = res.data.find(
            (p) =>
              String(p.id) === String(paramId) ||
              p.kodePembayaran === paramId ||
              p.nim === paramId
          );
          if (found) {
            selected = found;
          }
        }
        setPembayaran(selected);
        setPenerima(selected.penerima === "Pendaftar" ? "Pendaftar" : "Mahasiswa");
        setSearchInput(`${selected.nim} - ${selected.nama}`);
      } else {
        setPembayaran(null);
      }
    } catch (err) {
      console.error("Gagal memuat data pembayaran:", err);
      setPembayaran(null);
    } finally {
      setLoading(false);
    }
  }, [paramId]);

  useEffect(() => {
    fetchPembayaranData();
  }, [fetchPembayaranData]);

  // Handle tombol Inquiry / Search
  const handleInquiry = () => {
    if (!searchInput.trim()) return;
    const raw = searchInput.trim().toLowerCase();
    const firstPart = raw.split(" - ")[0].trim();
    const found = pembayaranList.find((p) => {
      const nim = (p.nim || "").toLowerCase();
      const nama = (p.nama || "").toLowerCase();
      const kode = (p.kodePembayaran || "").toLowerCase();
      const combined = `${nim} - ${nama}`;
      return (
        combined.includes(raw) ||
        nim.includes(raw) ||
        nama.includes(raw) ||
        kode.includes(raw) ||
        (firstPart !== "" && nim === firstPart)
      );
    });

    if (found) {
      setPembayaran(found);
      setSearchParams({ id: found.id });
      setSearchInput(`${found.nim} - ${found.nama}`);
    } else {
      notifyWarning("Data pembayaran tidak ditemukan");
    }
  };

  // Helper format currency
  const formatCurrency = (val?: number | null) => {
    if (val === null || val === undefined) return "0";
    return val.toLocaleString("id-ID");
  };

  const formatCurrencyDecimal = (val?: number | null) => {
    if (val === null || val === undefined) return "0,00";
    return `${val.toLocaleString("id-ID")},00`;
  };



  // Kolom ListTable untuk Tagihan yang Dibayar
  const tagihanColumns: Column<TagihanDibayarItem>[] = useMemo(
    () => [
      {
        key: "no",
        header: "No.",
        className: "text-center text-sm py-2.5",
        width: "50px",
        render: (item, idx) => item.no ?? idx + 1,
      },
      {
        key: "kodeTagihan",
        header: "Kode Tagihan",
        className: "text-center text-sm py-2.5",
      },
      {
        key: "jenisTagihan",
        header: "Jenis Tagihan",
        className: "text-left text-sm py-2.5",
      },
      {
        key: "cicilan",
        header: "Cicilan Ke-",
        className: "text-center text-sm py-2.5",
        render: (item) => item.cicilan ?? 1,
      },
      {
        key: "bulan",
        header: "Bulan",
        className: "text-center text-sm py-2.5",
        render: (item) => item.bulan ?? "-",
      },
      {
        key: "nominal",
        header: "Nominal",
        className: "text-right text-sm py-2.5",
        render: (item) => formatCurrency(item.nominal),
      },
      {
        key: "denda",
        header: "Denda",
        className: "text-right text-sm py-2.5",
        render: (item) => formatCurrency(item.denda),
      },
      {
        key: "potongan",
        header: "Potongan",
        className: "text-right text-sm py-2.5",
        render: (item) => formatCurrency(item.potongan),
      },
      {
        key: "bayar",
        header: "Bayar",
        className: "text-right font-medium text-sm py-2.5",
        render: (item) => formatCurrency(item.bayar),
      },
    ],
    []
  );

  // Kolom ListTable untuk Virtual Account
  const virtualAccountColumns: Column<VirtualAccountItem>[] = useMemo(
    () => [
      {
        key: "no",
        header: "No.",
        className: "text-center text-sm py-2.5",
        width: "50px",
        render: (item, idx) => item.no ?? idx + 1,
      },
      {
        key: "kodeVirtualAccount",
        header: "Kode Virtual Account",
        className: "text-center text-sm py-2.5",
      },
      {
        key: "metodePembayaran",
        header: "Metode Pembayaran",
        className: "text-center text-sm py-2.5",
      },
      {
        key: "tanggalVA",
        header: "Tanggal VA",
        className: "text-center text-sm py-2.5",
      },
      {
        key: "tanggalJatuhTempo",
        header: "Tanggal Jatuh Tempo",
        className: "text-center text-sm py-2.5",
      },
      {
        key: "tanggalBayar",
        header: "Tanggal Bayar",
        className: "text-center text-sm py-2.5",
      },
      {
        key: "status",
        header: "Status",
        className: "text-center text-sm py-2.5",
      },
      {
        key: "nominal",
        header: "Nominal",
        className: "text-right text-sm py-2.5",
        render: (item) => formatCurrency(item.nominal),
      },
      {
        key: "nominalBayar",
        header: "Nominal Bayar",
        className: "text-right font-medium text-sm py-2.5",
        render: (item) => formatCurrency(item.nominalBayar),
      },
    ],
    []
  );

  const totalTagihanBayar = (pembayaran?.tagihanList || []).reduce(
    (sum, item) => sum + (item.bayar || 0),
    0
  );

  const isOnlinePayment =
    Boolean(pembayaran?.online) &&
    !isOfflinePembayaranChannel(pembayaran?.channel, pembayaran?.metodePembayaran);

  return (
    <>
      {/* Title */}
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-800">Transaksi</h1>
        <p className="text-sm text-gray-500 mb-1">Detail Pembayaran</p>
      </div>

      {/* Main Container Card */}
      <div className="w-full bg-white shadow-md rounded-md border-t-2 border-t-green-800 p-5">
        {/* Top Controls Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-6">
          <Dropdown
            options={penerimaOptions}
            value={penerima}
            defaultValue={penerima}
            onChange={(val) => setPenerima(val)}
            className="w-full sm:w-64 text-xs sm:text-sm"
          />

          <div className="flex items-center w-full sm:w-auto">
            <TextField
              placeholder="Cari NIM / Nama / Kode Pembayaran"
              value={searchInput}
              onChange={(val) => setSearchInput(val)}
              onEnter={handleInquiry}
              className="w-full sm:w-[440px] text-xs"
              inputClassName="h-[34px] rounded-l rounded-r-none border-r-0"
            />

            <IconButton
              icon={<IoMdSearch size={18} />}
              text="Inquiry"
              variant="primary"
              className="rounded-none"
              onClick={handleInquiry}
              title="Inquiry"
            />

            {pembayaran && (
              <IconButton
                icon={<IoPrintOutline size={18} />}
                variant="warning"
                className="rounded-none"
                onClick={() => {
                  window.open(
                    `${ROUTES.TRANSAKSI.KWITANSI_PEMBAYARAN}?id=${pembayaran.id}`,
                    "_blank",
                    "noopener,noreferrer",
                  );
                }}
                title="Cetak Kwitansi"
              />
            )}

            <IconButton
              icon={<IoList size={18} />}
              variant="info"
              className="rounded-l-none rounded-r"
              onClick={() => navigate(ROUTES.TRANSAKSI.PEMBAYARAN)}
              title="Kembali ke Daftar Pembayaran"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12 text-gray-500 text-sm">
            Memuat data pembayaran...
          </div>
        ) : !pembayaran ? (
          <div className="flex justify-center items-center py-12 text-gray-500 text-sm">
            Data pembayaran tidak ditemukan.
          </div>
        ) : (
          <>
            {/* Section 1: PEMBAYARAN */}
            <div className="mb-6">
              <div className="flex items-center space-x-2 text-xs font-bold text-gray-700 uppercase tracking-wide pb-2 border-b border-gray-700 mb-3">
                <BsCreditCard2Front className="text-base" />
                <span>PEMBAYARAN</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 text-sm">
                {/* Left Column - Label Warna Biru */}
                <div className="space-y-2">
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Kode Pembayaran
                    </span>
                    <span className="text-gray-900 font-medium">
                      {pembayaran.kodePembayaran}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Tanggal Pembayaran
                    </span>
                    <span className="text-gray-900">{pembayaran.tanggal}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Periode
                    </span>
                    <span className="text-gray-900">
                      {pembayaran.periodePembayaran || pembayaran.periode}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      {pembayaran.penerima === "Pendaftar" ? "ID Pendaftar" : "NIM"}
                    </span>
                    <span className="text-gray-900 font-medium">
                      {pembayaran.nim}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Nama
                    </span>
                    <span className="text-gray-900 font-semibold uppercase">
                      {pembayaran.nama}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Metode Pembayaran
                    </span>
                    <span className="text-gray-900">
                      {pembayaran.metodePembayaran}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Channel
                    </span>
                    <span className="text-gray-900">{pembayaran.channel}</span>
                  </div>
                </div>

                {/* Right Column - Label Warna Biru */}
                <div className="space-y-2">
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Online?
                    </span>
                    <span className="flex items-center">
                      {isOnlinePayment ? (
                        <IoCheckmark className="text-green-600 font-bold text-base" />
                      ) : (
                        <IoClose className="text-red-500 font-bold text-base" />
                      )}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Nominal
                    </span>
                    <span className="text-gray-900 font-medium">
                      {formatCurrencyDecimal(pembayaran.nominal)}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Biaya Admin
                    </span>
                    <span className="text-gray-900">
                      {formatCurrencyDecimal(pembayaran.biayaAdmin ?? 0)}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Batal?
                    </span>
                    <span className="flex items-center">
                      {pembayaran.batal ? (
                        <IoCheckmark className="text-green-600 font-bold text-base" />
                      ) : (
                        <IoClose className="text-red-500 font-bold text-base" />
                      )}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Eksekutor
                    </span>
                    <span className="text-gray-900">
                      {pembayaran.eksekutor || "-"}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Dokumen Pendukung
                    </span>
                    <span className="text-gray-900">
                      {pembayaran.dokumenPendukung || "-"}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-48 font-semibold text-blue-700 shrink-0">
                      Keterangan
                    </span>
                    <span className="text-gray-900">
                      {pembayaran.keterangan || "-"}
                    </span>
                  </div>
                </div>
              </div>
            </div>



            {/* Section 2: VIRTUAL ACCOUNT (Hanya tampil jika pembayaran online) */}
            {isOnlinePayment && (
              <div className="mb-6">
                <div className="flex items-center space-x-2 text-xs font-bold text-gray-700 uppercase tracking-wide pb-2 border-b border-gray-700 mb-3">
                  <BsCreditCard2Front className="text-base" />
                  <span>VIRTUAL ACCOUNT</span>
                </div>

                <div className="w-full bg-white rounded-md overflow-hidden border border-slate-300">
                  <ListTable<VirtualAccountItem>
                    data={pembayaran.virtualAccountList || []}
                    columns={virtualAccountColumns}
                    rowKey={(item) =>
                      item.kodeVirtualAccount || String(item.no || Math.random())
                    }
                    selectable={false}
                    showFooter={false}
                    className="w-full text-sm"
                    headerClassName="text-xs font-normal"
                    emptyMessage="Tidak ada data virtual account"
                  />
                </div>
              </div>
            )}

            {/* Section 3: TAGIHAN YANG DIBAYAR (Menggunakan ListTable) */}
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-gray-700 uppercase tracking-wide pb-2 border-b border-gray-700 mb-3">
                <BsCreditCard2Front className="text-base" />
                <span>TAGIHAN YANG DIBAYAR</span>
              </div>

              <div className="w-full bg-white rounded-md overflow-hidden border border-slate-300">
                <ListTable<TagihanDibayarItem>
                  data={pembayaran.tagihanList || []}
                  columns={tagihanColumns}
                  rowKey={(item) =>
                    item.kodeTagihan || String(item.no || Math.random())
                  }
                  selectable={false}
                  showFooter={false}
                  className="w-full text-sm"
                  headerClassName="text-xs font-medium"
                  emptyMessage="Tidak ada data tagihan yang dibayar"
                />
                <div className="flex justify-end p-3 font-bold text-gray-900 border-t border-slate-300 bg-white text-sm pr-4">
                  <span>{formatCurrency(totalTagihanBayar)}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
