import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Dropdown from "../../../components/inputs/Dropdown";
import ListTable, { type Column } from "../../../components/tables/ListTable";
import { IoSearchOutline, IoCalendarOutline } from "react-icons/io5";
import { IoMdSave } from "react-icons/io";
import { TRANSAKSI_REFERENSI as referensi } from "../constants/transaksiReferensi";
import transaksiApi, {
  type VATagihanItem,
  type VirtualAccountData,
} from "../services/transaksi.api";
import { operasionalApi } from "../../operasional/services/operasional.api";
import { MOCK_MAHASISWA_TRANSAKSI } from "../constants/mockTransaksi";
import { MOCK_PENDAFTAR } from "../../operasional/constants/mockOperasional";
import { ROUTES } from "../../../common/routes/routes";
import { notifyError, notifySuccess } from "../../../common/helpers/toast";
import InformasiModal from "../../../components/modal/InformasiModal";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";

interface StudentOption {
  id?: string;
  nim: string;
  nama: string;
  programStudi?: string;
  fakultas?: string;
}

const defaultStudentOptions: StudentOption[] = MOCK_MAHASISWA_TRANSAKSI;

const defaultPendaftarOptions: StudentOption[] = MOCK_PENDAFTAR.map((p) => ({
  nim: p.idPendaftar,
  nama: p.nama,
  programStudi: p.prodi,
}));

const DEFAULT_UNPAID_VA_BILLS: VATagihanItem[] = [
  {
    kodeTagihan: "INV/20261/0022471",
    jenisTagihan: "1040 - Heregistrasi",
    periode: "20261",
    bulan: "",
    angsuran: 1,
    nominal: 100000,
    denda: 0,
    potongan: 0,
    sisaTagihan: 100000,
    jumlahBayar: 100000,
  },
  {
    kodeTagihan: "INV/20261/0022472",
    jenisTagihan: "1050 - UPM (Uang Pembinaan Mahasiswa)",
    periode: "20261",
    bulan: "",
    angsuran: 1,
    nominal: 200000,
    denda: 0,
    potongan: 0,
    sisaTagihan: 200000,
    jumlahBayar: 200000,
  },
  {
    kodeTagihan: "INV/20261/0022473",
    jenisTagihan: "1020 - SPP",
    periode: "20261",
    bulan: "",
    angsuran: 1,
    nominal: 2000000,
    denda: 0,
    potongan: 0,
    sisaTagihan: 2000000,
    jumlahBayar: 2000000,
  },
];

export default function DataTransaksiVAForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialPenerima =
    (location.state as { penerima?: string } | null)?.penerima === "Pendaftar"
      ? "Pendaftar"
      : "Mahasiswa";

  // Students list from server
  const [students, setStudents] = useState<StudentOption[]>(defaultStudentOptions);
  const [studentInput, setStudentInput] = useState<string>("");
  const [selectedStudent, setSelectedStudent] = useState<StudentOption | null>(null);
  const [showStudentDropdown, setShowStudentDropdown] = useState<boolean>(false);

  // Form Fields
  const [penerimaTagihan, setPenerimaTagihan] = useState<string>(initialPenerima);
  const placeholderMetode =
    penerimaTagihan === "Pendaftar"
      ? "-- Tentukan Pendaftar terlebih dahulu --"
      : "-- Tentukan Mahasiswa terlebih dahulu --";
  const [metodePembayaran, setMetodePembayaran] = useState<string>(placeholderMetode);
  const [kelompokTagihan, setKelompokTagihan] = useState<string>(
    "-- Pilih Kelompok Tagihan --"
  );
  const [tanggalJatuhTempo, setTanggalJatuhTempo] = useState<string>("");

  // State Table Tagihan & Modal Validasi / Konfirmasi
  const [showTagihan, setShowTagihan] = useState<boolean>(false);
  const [tagihanList, setTagihanList] = useState<VATagihanItem[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errors, setErrors] = useState<{ student: boolean; metodePembayaran: boolean }>({
    student: false,
    metodePembayaran: false,
  });
  const [isInfoModalOpen, setIsInfoModalOpen] = useState<boolean>(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState<boolean>(false);

  const isPendaftar = penerimaTagihan === "Pendaftar";
  const activeRecipientList = isPendaftar ? defaultPendaftarOptions : students;

  // Load students from API
  useEffect(() => {
    const loadStudents = async () => {
      try {
        const res = await operasionalApi.getStudents();
        if (res && res.data && res.data.length > 0) {
          setStudents(res.data);
        }
      } catch (err) {
        // Fallback to default options
        console.warn("Using default student list:", err);
      }
    };
    loadStudents();
  }, []);

  // Filter students based on input
  const filteredStudents = activeRecipientList.filter(
    (s) =>
      s.nim.toLowerCase().includes(studentInput.toLowerCase()) ||
      s.nama.toLowerCase().includes(studentInput.toLowerCase())
  );

  // Options diambil dari constants referensi
  const penerimaOptions = referensi.penerima?.length
    ? referensi.penerima
    : ["Mahasiswa", "Pendaftar"];

  const metodePembayaranOptions =
    selectedStudent || studentInput.trim()
      ? referensi.metodePembayaran?.filter(
          (m) => m !== "-- Semua Metode Pembayaran --"
        ) || [
          "Bank Muamalat",
          "Shopee",
          "Tokopedia",
          "Transfer",
          "QRIS",
          "Virtual Account",
        ]
      : [placeholderMetode];

  const kelompokOptions = [
    "-- Pilih Kelompok Tagihan --",
    ...(referensi.kelompok?.filter(
      (k) =>
        k !== "-- Semua --" &&
        k !== "-- Semua Kelompok --" &&
        k !== "-- Pilih Kelompok Tagihan --"
    ) || [
      "01 - Kuliah",
      "UKT",
      "SPP",
      "Denda",
      "Wisuda",
      "Praktikum",
    ]),
  ];

  // Handle select student
  const handleSelectStudent = (student: StudentOption) => {
    setSelectedStudent(student);
    setStudentInput(`${student.nim} - ${student.nama}`);
    setShowStudentDropdown(false);

    // Otomatis aktifkan metode pembayaran ke Bank Muamalat
    setMetodePembayaran("Bank Muamalat");
    setKelompokTagihan("01 - Kuliah");
    setErrors({ student: false, metodePembayaran: false });
  };

  // Format rupiah
  const formatCurrency = (val: number | undefined | null) => {
    if (val === undefined || val === null) return "0";
    return val.toLocaleString("id-ID");
  };

  const validateRequiredFields = () => {
    const studentMissing = !selectedStudent && !studentInput.trim();
    const metodeMissing =
      !metodePembayaran ||
      metodePembayaran.startsWith("-- Tentukan") ||
      metodePembayaran.startsWith("-- Pilih");
    if (studentMissing || metodeMissing) {
      setErrors({ student: studentMissing, metodePembayaran: metodeMissing });
      setIsInfoModalOpen(true);
      return false;
    }
    setErrors({ student: false, metodePembayaran: false });
    return true;
  };

  // Handle click Tampilkan Tagihan
  const handleTampilkanTagihan = async () => {
    if (!validateRequiredFields()) return;

    const targetNim = (
      selectedStudent?.nim ||
      studentInput.split(" - ")[0] ||
      ""
    )
      .trim()
      .toLowerCase();
    const targetName = (
      selectedStudent?.nama ||
      studentInput.split(" - ")[1] ||
      studentInput
    )
      .trim()
      .toLowerCase();

    let bills: VATagihanItem[] = [];

    try {
      const res = await transaksiApi.getTagihan();
      const allTagihan = Array.isArray(res?.data) ? res.data : [];
      const unpaid = allTagihan.filter((t) => {
        const sisa =
          typeof t.sisaTagihan === "number"
            ? t.sisaTagihan
            : Math.max(
                0,
                (t.nominal || 0) +
                  (t.denda || 0) -
                  (t.potongan || 0) -
                  (t.bayar || 0),
              );
        const isUnpaid = !t.lunas && sisa > 0;
        if (!isUnpaid) return false;
        const matchNim =
          Boolean(targetNim) && t.nim?.toLowerCase() === targetNim;
        const matchNama =
          Boolean(targetName) && t.nama?.toLowerCase().includes(targetName);
        return matchNim || matchNama;
      });

      if (unpaid.length > 0) {
        bills = unpaid.map((t) => {
          const sisa =
            typeof t.sisaTagihan === "number"
              ? t.sisaTagihan
              : Math.max(
                  0,
                  (t.nominal || 0) +
                    (t.denda || 0) -
                    (t.potongan || 0) -
                    (t.bayar || 0),
                );
          return {
            kodeTagihan: t.kodeTagihan,
            jenisTagihan: t.jenisTagihan || t.jenis || "-",
            periode: t.periodeTagihan || t.periodeMasuk || "20261",
            bulan: t.bulan && t.bulan !== "-" ? t.bulan : "",
            angsuran: t.cicilan || 1,
            nominal: t.nominal || 0,
            denda: t.denda || 0,
            potongan: t.potongan || 0,
            sisaTagihan: sisa,
            jumlahBayar: sisa,
          };
        });
      }
    } catch {
      // Fallback ke data tagihan default jika fetch gagal
    }

    if (bills.length === 0) {
      bills = DEFAULT_UNPAID_VA_BILLS;
    }

    setTagihanList(bills);
    setShowTagihan(true);
  };

  // Handle click Generate VA -> buka KonfirmasiModal bila valid
  const handleGenerateVA = () => {
    if (!validateRequiredFields()) return;
    setIsConfirmModalOpen(true);
  };

  // Eksekusi Generate VA setelah user konfirmasi
  const handleConfirmGenerateVA = async () => {
    const fallbackStudent: StudentOption = {
      nim: studentInput.split(" - ")[0] || "231106040904",
      nama: studentInput.split(" - ")[1] || studentInput,
      programStudi: "Teknik Informatika",
    };
    const student = selectedStudent || fallbackStudent;

    const currentBills: VATagihanItem[] =
      tagihanList.length > 0 ? tagihanList : DEFAULT_UNPAID_VA_BILLS;

    const totalNominal = currentBills.reduce((acc, curr) => acc + curr.nominal, 0);

    setIsGenerating(true);
    try {
      const newVA: Partial<VirtualAccountData> = {
        kodeVA: student.nim || "70990600000" + Math.floor(Math.random() * 90000 + 10000),
        nim: student.nim,
        nama: student.nama,
        channel: metodePembayaran,
        tglJatuhTempo: tanggalJatuhTempo || "21 Okt 2026, 23:59:59",
        nominal: totalNominal,
        bayar: null,
        tglBayar: null,
        status: "AKTIF",
        penerimaTagihan,
        kelompokTagihan: kelompokTagihan !== "-- Pilih Kelompok Tagihan --" ? kelompokTagihan : "01 - Kuliah",
        metodePembayaran,
        prodi: student.programStudi || "Teknik Informatika",
        tglVA: "18 Oktober 2026, 10:00:00",
        paymentUrl: "",
        tagihanList: currentBills,
      };

      await transaksiApi.createVirtualAccount(newVA);
      setIsConfirmModalOpen(false);
      notifySuccess("Virtual Account berhasil dibuat");
      navigate(ROUTES.TRANSAKSI.VIRTUAL_ACCOUNT);
    } catch (err) {
      console.error("Gagal membuat Virtual Account:", err);
      setIsConfirmModalOpen(false);
      notifyError("Gagal membuat Virtual Account");
      navigate(ROUTES.TRANSAKSI.VIRTUAL_ACCOUNT);
    } finally {
      setIsGenerating(false);
    }
  };

  // Table columns sesuai referensi image-4 (No., Kode Tagihan, Jenis Tagihan, Periode, Bulan, Angsuran, Nominal, Denda, Potongan, Sisa Tagihan)
  const columns: Column<VATagihanItem>[] = [
    {
      key: "no",
      header: "No.",
      className: "text-center text-xs text-gray-800",
      width: "50px",
      render: (_item, idx) => idx + 1,
    },
    {
      key: "kodeTagihan",
      header: "Kode Tagihan",
      sortable: true,
      className: "text-xs text-gray-800 whitespace-nowrap",
    },
    {
      key: "jenisTagihan",
      header: "Jenis Tagihan",
      sortable: true,
      className: "text-xs text-gray-800 whitespace-nowrap",
    },
    {
      key: "periode",
      header: "Periode",
      sortable: true,
      className: "text-center text-xs text-gray-800 whitespace-nowrap",
      render: (item) => item.periode || "-",
    },
    {
      key: "bulan",
      header: "Bulan",
      sortable: true,
      className: "text-center text-xs text-gray-800 whitespace-nowrap",
      render: (item) => (item.bulan && item.bulan !== "-" ? item.bulan : ""),
    },
    {
      key: "angsuran",
      header: "Angsuran",
      sortable: true,
      className: "text-center text-xs text-gray-800 whitespace-nowrap",
      render: (item) => item.angsuran || 1,
    },
    {
      key: "nominal",
      header: "Nominal",
      sortable: true,
      className: "text-right text-xs text-gray-800 whitespace-nowrap",
      render: (item) => formatCurrency(item.nominal),
    },
    {
      key: "denda",
      header: "Denda",
      sortable: true,
      className: "text-right text-xs text-gray-800 whitespace-nowrap",
      render: (item) => formatCurrency(item.denda || 0),
    },
    {
      key: "potongan",
      header: "Potongan",
      sortable: true,
      className: "text-right text-xs text-gray-800 whitespace-nowrap",
      render: (item) => formatCurrency(item.potongan || 0),
    },
    {
      key: "sisaTagihan",
      header: "Sisa Tagihan",
      sortable: true,
      className: "text-right text-xs text-gray-800 font-medium whitespace-nowrap",
      render: (item) =>
        formatCurrency(item.sisaTagihan ?? item.jumlahBayar ?? item.nominal),
    },
  ];

  const totalNominal = tagihanList.reduce((acc, curr) => acc + (curr.nominal || 0), 0);
  const totalDenda = tagihanList.reduce((acc, curr) => acc + (curr.denda || 0), 0);
  const totalPotongan = tagihanList.reduce((acc, curr) => acc + (curr.potongan || 0), 0);
  const totalSisaTagihan = tagihanList.reduce(
    (acc, curr) => acc + (curr.sisaTagihan ?? curr.jumlahBayar ?? curr.nominal ?? 0),
    0
  );

  const footerRow = (
    <tr className="font-bold text-gray-900 border border-slate-300 bg-white">
      <td className="p-2 border border-slate-300 text-left font-bold text-xs" colSpan={6}>
        Total
      </td>
      <td className="p-2 border border-slate-300 text-right font-bold text-xs whitespace-nowrap">
        {formatCurrency(totalNominal)}
      </td>
      <td className="p-2 border border-slate-300 text-right font-bold text-xs whitespace-nowrap">
        {formatCurrency(totalDenda)}
      </td>
      <td className="p-2 border border-slate-300 text-right font-bold text-xs whitespace-nowrap">
        {formatCurrency(totalPotongan)}
      </td>
      <td className="p-2 border border-slate-300 text-right font-bold text-xs whitespace-nowrap">
        {formatCurrency(totalSisaTagihan)}
      </td>
    </tr>
  );

  return (
    <div className="w-full">
      {/* Form Grid (Gambar 1) */}
      <div className="max-w-3xl mx-auto space-y-4 py-2">
        {/* Penerima Tagihan */}
        <div className="flex flex-col sm:flex-row sm:items-center">
          <label className="w-52 text-blue-700 font-semibold text-xs mb-1 sm:mb-0">
            Penerima Tagihan
          </label>
          <div className="flex-1">
            <Dropdown
              options={penerimaOptions}
              value={penerimaTagihan}
              defaultValue={penerimaTagihan}
              onChange={(val) => {
                setPenerimaTagihan(val);
                setSelectedStudent(null);
                setStudentInput("");
                setMetodePembayaran(
                  val === "Pendaftar"
                    ? "-- Tentukan Pendaftar terlebih dahulu --"
                    : "-- Tentukan Mahasiswa terlebih dahulu --"
                );
                setShowTagihan(false);
                setTagihanList([]);
                setErrors({ student: false, metodePembayaran: false });
              }}
              className="w-full text-sm"
            />
          </div>
        </div>

        {/* Mahasiswa* / Pendaftar* */}
        <div className="flex flex-col sm:flex-row sm:items-center relative">
          <label className="w-52 text-blue-700 font-semibold text-xs mb-1 sm:mb-0">
            {isPendaftar ? "Pendaftar" : "Mahasiswa"}
            <span className="text-red-500">*</span>
          </label>
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder={isPendaftar ? "Cari Pendaftar" : "Cari Mahasiswa"}
              value={studentInput}
              onChange={(e) => {
                setStudentInput(e.target.value);
                setSelectedStudent(null);
                setShowStudentDropdown(true);
                if (e.target.value.trim()) {
                  setErrors((prev) => ({ ...prev, student: false }));
                }
              }}
              onFocus={() => setShowStudentDropdown(true)}
              className={`w-full px-3 py-2 border ${
                errors.student ? "border-red-500 ring-1 ring-red-500" : "border-gray-300 focus:border-blue-500"
              } rounded text-sm text-gray-800 placeholder-gray-400 focus:outline-none bg-white`}
            />

            {/* Dropdown Suggestions */}
            {showStudentDropdown && filteredStudents.length > 0 && (
              <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg max-h-56 overflow-y-auto">
                {filteredStudents.map((student) => (
                  <div
                    key={student.nim}
                    onClick={() => handleSelectStudent(student)}
                    className="px-3 py-2 text-sm text-gray-800 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                  >
                    <span className="font-semibold text-blue-700">{student.nim}</span>
                    {" - "}
                    <span>{student.nama}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Metode Pembayaran* */}
        <div className="flex flex-col sm:flex-row sm:items-center">
          <label className="w-52 text-blue-700 font-semibold text-xs mb-1 sm:mb-0">
            Metode Pembayaran<span className="text-red-500">*</span>
          </label>
          <div className="flex-1">
            <Dropdown
              options={metodePembayaranOptions}
              value={metodePembayaran}
              defaultValue={metodePembayaran}
              error={errors.metodePembayaran}
              onChange={(val) => {
                setMetodePembayaran(val);
                if (!val.startsWith("-- Tentukan")) {
                  setErrors((prev) => ({ ...prev, metodePembayaran: false }));
                }
              }}
              className="w-full text-sm"
            />
          </div>
        </div>

        {/* Kelompok Tagihan */}
        <div className="flex flex-col sm:flex-row sm:items-center">
          <label className="w-52 text-blue-700 font-semibold text-xs mb-1 sm:mb-0">
            Kelompok Tagihan
          </label>
          <div className="flex-1">
            <Dropdown
              options={kelompokOptions}
              value={kelompokTagihan}
              defaultValue="-- Pilih Kelompok Tagihan --"
              onChange={(val) => setKelompokTagihan(val)}
              className="w-full text-sm"
            />
          </div>
        </div>

        {/* Tanggal Jatuh Tempo */}
        <div className="flex flex-col sm:flex-row sm:items-center">
          <label className="w-52 text-blue-700 font-semibold text-xs mb-1 sm:mb-0">
            Tanggal Jatuh Tempo
          </label>
          <div className="flex-1 relative">
            <div className="relative flex items-center">
              <input
                type="text"
                value={tanggalJatuhTempo}
                onChange={(e) => setTanggalJatuhTempo(e.target.value)}
                placeholder="dd-mm-yyyy"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm text-gray-800 focus:outline-none focus:border-blue-500 bg-white pr-10"
              />
              <div className="absolute right-3 text-gray-500 pointer-events-none">
                <IoCalendarOutline size={18} />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons (Gambar 1) */}
        <div className="flex justify-center items-center space-x-3 pt-4">
          <button
            type="button"
            onClick={handleTampilkanTagihan}
            className="bg-cyan-500 hover:bg-cyan-500 text-white px-4 py-2 rounded text-xs font-medium flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
          >
            <IoSearchOutline size={15} />
            Tampilkan Tagihan
          </button>
          <button
            type="button"
            onClick={handleGenerateVA}
            disabled={isGenerating}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-xs font-medium flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors disabled:opacity-50"
          >
            <IoMdSave size={15} />
            {isGenerating ? "Menyimpan..." : "Generate VA"}
          </button>
        </div>
      </div>

      {/* Daftar Tagihan Virtual Account (Gambar 2) */}
      {showTagihan && (
        <div className="mt-8 border-t-2 border-green-700 pt-4">
          <h2 className="text-xl font-bold text-green-700 mb-3">
            Daftar Tagihan Virtual Account
          </h2>

          <div className="w-full overflow-x-auto">
            <ListTable
              data={tagihanList}
              columns={columns}
              rowKey={(item) => item.kodeTagihan}
              showFooter={false}
              footerRow={footerRow}
              className="w-full text-xs"
              headerClassName="text-xs bg-navy text-white"
            />
          </div>
        </div>
      )}
      {/* Modal Informasi Validasi */}
      <InformasiModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        title="Informasi"
        message="Mohon mengisi isian yang bergaris merah"
        buttonText="Oke"
      />

      {/* Modal Konfirmasi Generate VA */}
      <KonfirmasiModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleConfirmGenerateVA}
        title="Konfirmasi"
        message="Apakah anda yakin akan membuat Virtual Account ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
        loading={isGenerating}
      />
    </div>
  );
}
