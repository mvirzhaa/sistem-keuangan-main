import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AutoComplete from "../../../components/inputs/AutoComplete";
import Dropdown from "../../../components/inputs/Dropdown";
import { IoMdRefresh, IoMdSearch } from "react-icons/io";
import { IoCheckmarkCircle, IoClose, IoList } from "react-icons/io5";
import InformasiMahasiswaCard, {
  type MahasiswaData,
} from "../components/InformasiMahasiswaCard";
import InformasiPendaftarCard, {
  type PendaftarData,
} from "../components/InformasiPendaftarCard";
import TagihanTable, {
  type BayarTagihanPayload,
} from "../components/TagihanTable";
import IconButton from "../../../components/button/IconButton";
import HighlightText from "../../../components/highlightText/HighLightText";
import { operasionalApi } from "../services/operasional.api";
import { notifyError, notifySuccess } from "../../../common/helpers/toast";

export interface Student extends MahasiswaData {
  id?: string;
  nim: string;
  nama: string;
  name?: string;
  fullName?: string;
}

export interface PendaftarPembayaran extends PendaftarData {
  id?: string;
  idPendaftar: string;
  nama: string;
  periode: string;
  gelombang: string;
  jalurPendaftaran: string;
  sistemKuliah: string;
  fakultas?: string;
  programStudi?: string;
}

type SearchTarget = Student | PendaftarPembayaran;

const isPendaftarTarget = (target: SearchTarget): target is PendaftarPembayaran =>
  "idPendaftar" in target && Boolean(target.idPendaftar);

const getTargetIdentifier = (target: SearchTarget): string =>
  isPendaftarTarget(target) ? target.idPendaftar : target.nim;

const getTargetDisplayName = (target: SearchTarget): string =>
  target.nama ||
  ("fullName" in target ? target.fullName : undefined) ||
  ("name" in target ? target.name : undefined) ||
  "";

export default function PembayaranPage() {
  document.title = "Pembayaran - Tagihan";
  const navigate = useNavigate();

  const [userType, setUserType] = useState<"Mahasiswa" | "Pendaftar">("Mahasiswa");
  const [searchValue, setSearchValue] = useState("");
  const [searchResults, setSearchResults] = useState<SearchTarget[]>([]);
  const [selectedTarget, setSelectedTarget] = useState<SearchTarget | null>(null);
  const [inquiredTarget, setInquiredTarget] = useState<SearchTarget | null>(null);
  const [tagihanData, setTagihanData] = useState<any[]>([]);
  const [loadingTagihan, setLoadingTagihan] = useState(false);
  const [submittingPayment, setSubmittingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState<string | null>(null);

  // Pencarian mahasiswa / pendaftar sesuai tipe pengguna dengan debounce
  useEffect(() => {
    let isCancelled = false;
    const handler = setTimeout(async () => {
      const query = searchValue.trim();
      try {
        const response =
          userType === "Pendaftar"
            ? await operasionalApi.getPendaftar(query || undefined)
            : await operasionalApi.getStudents(query || undefined);

        if (!isCancelled && response?.data && Array.isArray(response.data)) {
          setSearchResults(response.data);
        }
      } catch (err) {
        console.error(`Gagal melakukan pencarian ${userType.toLowerCase()}:`, err);
      }
    }, 250);

    return () => {
      isCancelled = true;
      clearTimeout(handler);
    };
  }, [searchValue, userType]);

  // Tetap berada di halaman operasional/pembayaran saat tipe pengguna diganti
  const handleUserTypeChange = (type: string) => {
    const nextType = type === "Pendaftar" ? "Pendaftar" : "Mahasiswa";
    setUserType(nextType);
    setSearchValue("");
    setSearchResults([]);
    setSelectedTarget(null);
    setInquiredTarget(null);
    setTagihanData([]);
    setPaymentSuccess(null);
  };

  // Handle saat memilih item dari AutoComplete dropdown
  const handleSelectTarget = (target: SearchTarget) => {
    setSelectedTarget(target);
    const identifier = getTargetIdentifier(target);
    const displayName = getTargetDisplayName(target);
    setSearchValue(`${identifier} - ${displayName}`);
    setPaymentSuccess(null);
  };

  // Handle klik tombol Inquiry: ambil data tagihan sesuai NIM / ID Pendaftar
  const handleInquiry = async () => {
    setPaymentSuccess(null);
    let target = selectedTarget;

    if (!target && searchValue.trim()) {
      const cleanInput = searchValue.trim().toLowerCase();
      const idCandidate = searchValue.split(" - ")[0].trim().toLowerCase();

      target =
        searchResults.find((item) => {
          const identifier = getTargetIdentifier(item).toLowerCase();
          const name = getTargetDisplayName(item).toLowerCase();
          return (
            identifier === idCandidate ||
            identifier.includes(cleanInput) ||
            name.includes(cleanInput)
          );
        }) || null;

      if (!target) {
        try {
          const res =
            userType === "Pendaftar"
              ? await operasionalApi.getPendaftar(idCandidate || cleanInput)
              : await operasionalApi.getStudents(idCandidate || cleanInput);
          if (res.data && res.data.length > 0) {
            target = res.data[0];
          }
        } catch (e) {
          console.error(`Gagal mencari data ${userType.toLowerCase()}:`, e);
        }
      }
    }

    if (target) {
      const completeTarget: SearchTarget = {
        ...target,
        nama: getTargetDisplayName(target),
      };
      setInquiredTarget(completeTarget);
      if (isPendaftarTarget(completeTarget)) {
        setTagihanData([]);
        return;
      }
      setLoadingTagihan(true);
      try {
        const res = await operasionalApi.getTagihanPembayaran(
          getTargetIdentifier(completeTarget),
        );
        setTagihanData(res.data || []);
      } catch (err) {
        console.error("Gagal mengambil data tagihan:", err);
        setTagihanData([]);
      } finally {
        setLoadingTagihan(false);
      }
    }
  };

  // Handle klik tombol Reset / Refresh: mengembalikan ke kondisi awal
  const handleReset = () => {
    setSearchValue("");
    setSelectedTarget(null);
    setInquiredTarget(null);
    setTagihanData([]);
    setPaymentSuccess(null);
  };

  // Handle klik tombol List: navigasi ke /transaksi/pembayaran
  const handleNavigateToList = () => {
    navigate("/transaksi/pembayaran");
  };

  // Handle proses bayar tagihan setelah user konfirmasi "Ya, Bayar"
  const handleBayarTagihan = async (payload: BayarTagihanPayload) => {
    if (!inquiredTarget) return;
    const identifier = getTargetIdentifier(inquiredTarget);
    const displayName = getTargetDisplayName(inquiredTarget);

    setSubmittingPayment(true);
    try {
      const res = await operasionalApi.bayarTagihanPembayaran(
        identifier,
        payload.items.map((item) => ({
          id: item.id,
          nominalBayar: item.nominalBayar,
        })),
        {
          periodePembayaran: payload.periodePembayaran,
          metodePembayaran: payload.metodePembayaran,
          tanggalBayar: payload.tanggalBayar,
          channel: payload.channel,
          mataUang: payload.mataUang,
        },
      );
      setTagihanData(res.data || []);
      const formattedTotal = new Intl.NumberFormat("id-ID", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(payload.totalBayar);
      const successMsg = `Pembayaran ${payload.items.length} tagihan untuk ${displayName} (${identifier}) sebesar Rp ${formattedTotal} berhasil diproses.`;
      setPaymentSuccess(successMsg);
      notifySuccess("Pembayaran berhasil diproses", successMsg);
    } catch (err) {
      console.error("Gagal memproses pembayaran tagihan:", err);
      notifyError("Gagal memproses pembayaran tagihan");
    } finally {
      setSubmittingPayment(false);
    }
  };

  // Render opsi AutoComplete dropdown untuk Mahasiswa maupun Pendaftar
  const renderSearchOption = (item: SearchTarget, inputValue: string) => {
    const identifier = getTargetIdentifier(item);
    const displayName = getTargetDisplayName(item);
    return (
      <div className="flex items-center text-xs sm:text-sm">
        <span className="mr-1.5 font-medium text-gray-700">{identifier} -</span>
        <HighlightText
          text={displayName}
          searchTerm={inputValue}
          highlightClassName="font-bold text-blue-800"
        />
      </div>
    );
  };

  return (
    <>
      {/* Page Title & Breadcrumb */}
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-800">Pembayaran</h1>
        <p className="text-sm text-gray-500 mb-1">Tagihan</p>
      </div>

      {/* Main Container Card */}
      <div className="container shadow-lg rounded border-t-2 border-t-green-800 p-4 min-h-96 bg-white">
        {/* Filter / Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start space-y-2 sm:space-y-0 sm:space-x-3 mb-5">
          {/* User Type Dropdown */}
          <Dropdown
            options={["Mahasiswa", "Pendaftar"]}
            defaultValue="Mahasiswa"
            value={userType}
            onChange={handleUserTypeChange}
            className="w-full sm:w-56"
          />

          {/* Search Input AutoComplete + Buttons Group */}
          <div className="flex items-center w-full sm:w-auto">
            <AutoComplete
              data={searchResults}
              value={searchValue}
              onChange={(val) => {
                setSearchValue(val);
                setSelectedTarget(null);
              }}
              onSelect={handleSelectTarget}
              getOptionLabel={(item) =>
                `${getTargetIdentifier(item)} ${getTargetDisplayName(item)}`
              }
              renderOption={renderSearchOption}
              placeholder={
                userType === "Pendaftar"
                  ? "Masukkan ID / Nama Pendaftar"
                  : "Masukkan NIM / Nama Mahasiswa"
              }
              className="w-full sm:w-[420px]"
              inputClassName="rounded-l rounded-r-none border-r-0"
            />

            {/* Button 1: Inquiry */}
            <IconButton
              icon={<IoMdSearch size={18} />}
              text="Inquiry"
              variant="primary"
              className="rounded-none"
              onClick={handleInquiry}
            />

            {/* Button 2: Refresh & Reset */}
            <IconButton
              icon={<IoMdRefresh size={18} />}
              variant="warning"
              className="rounded-none"
              onClick={handleReset}
            />

            {/* Button 3: Navigasi ke Daftar Pembayaran */}
            <IconButton
              icon={<IoList size={18} />}
              variant="info"
              className="rounded-l-none rounded-r"
              onClick={handleNavigateToList}
            />
          </div>
        </div>

        {/* Info Sukses Pembayaran */}
        {paymentSuccess && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm text-emerald-800">
            <div className="flex items-center gap-2">
              <IoCheckmarkCircle className="shrink-0 text-emerald-600" size={18} />
              <span>{paymentSuccess}</span>
            </div>
            <button
              type="button"
              onClick={() => setPaymentSuccess(null)}
              className="text-emerald-700 hover:text-emerald-900 cursor-pointer"
              aria-label="Tutup notifikasi"
            >
              <IoClose size={16} />
            </button>
          </div>
        )}

        {/* Info Card sesuai tipe pengguna */}
        <div className="mb-4">
          {userType === "Pendaftar" ? (
            <InformasiPendaftarCard
              data={
                inquiredTarget && isPendaftarTarget(inquiredTarget)
                  ? inquiredTarget
                  : undefined
              }
            />
          ) : (
            <InformasiMahasiswaCard
              data={
                inquiredTarget && !isPendaftarTarget(inquiredTarget)
                  ? inquiredTarget
                  : undefined
              }
            />
          )}
        </div>

        {/* Tabel Tagihan (selalu tampil; untuk Pendaftar selalu kosong / tanpa data tagihan) */}
        <div className="text-xs">
          <TagihanTable
            data={userType === "Mahasiswa" && inquiredTarget ? tagihanData : []}
            loading={loadingTagihan}
            submitting={submittingPayment}
            onBayarTagihan={handleBayarTagihan}
          />
        </div>
      </div>
    </>
  );
}
