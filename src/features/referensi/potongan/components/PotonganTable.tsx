import React from "react";
import { IoTrash, IoEyeSharp } from "react-icons/io5";
import ListTable, {
  type Column,
} from "../../../../components/tables/ListTable";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../common/routes/routes";

export interface AturanPotonganItem {
  id: string;
  noUrut: number;
  jenisAkun: string;
  maksimalNominal: number;
  isButtonRow?: boolean;
  isAddingRow?: boolean;
}

export interface Potongan {
  id: string;
  namaBeasiswa: string;
  periodeAwal: string;
  periodeAkhir: string;
  nominalBeasiswa: number;
  persentase?: number | null;
  anggaran: number;
  jumlahPenerima: number;
  realisasi: number;
  memotongTagihan: boolean;
  tipePotongan: string;
  metodePotongan?: string;
  rekanan?: string;
  jenisPotongan?: string;
  aturanList?: AturanPotonganItem[];
}

export const defaultPotonganList: Potongan[] = [
  {
    id: "p1",
    namaBeasiswa: "Potongan Alumni UIKA",
    periodeAwal: "2025 Ganjil",
    periodeAkhir: "2025 Genap",
    nominalBeasiswa: 1500000,
    persentase: null,
    anggaran: 150000000,
    jumlahPenerima: 12,
    realisasi: 18000000,
    memotongTagihan: true,
    tipePotongan: "Potongan Rata",
    metodePotongan: "Nominal",
    rekanan: "Universitas Ibn Khaldun",
    jenisPotongan: "Potongan",
  },
  {
    id: "p2",
    namaBeasiswa: "Potongan Keringanan UKT 25%",
    periodeAwal: "2025 Ganjil",
    periodeAkhir: "2025 Genap",
    nominalBeasiswa: 0,
    persentase: 25,
    anggaran: 200000000,
    jumlahPenerima: 18,
    realisasi: 45000000,
    memotongTagihan: true,
    tipePotongan: "Persentase",
    metodePotongan: "Persentase",
    rekanan: "Universitas Ibn Khaldun",
    jenisPotongan: "Potongan",
  },
  {
    id: "p3",
    namaBeasiswa: "Potongan Saudara Kandung",
    periodeAwal: "2024 Ganjil",
    periodeAkhir: "2025 Genap",
    nominalBeasiswa: 1000000,
    persentase: null,
    anggaran: 100000000,
    jumlahPenerima: 8,
    realisasi: 8000000,
    memotongTagihan: true,
    tipePotongan: "Potongan Rata",
    metodePotongan: "Nominal",
    rekanan: "Universitas Ibn Khaldun",
    jenisPotongan: "Potongan",
  },
  {
    id: "1",
    namaBeasiswa: "ADiK Disabilitas 2022",
    periodeAwal: "2022 Ganjil",
    periodeAkhir: "2025 Genap",
    nominalBeasiswa: 4320000,
    anggaran: 34560000,
    jumlahPenerima: 2,
    realisasi: 4960000,
    memotongTagihan: true,
    tipePotongan: "Potongan Rata",
    metodePotongan: "Nominal",
    rekanan: "PUSLAPDIK",
    jenisPotongan: "Beasiswa",
    aturanList: [
      { id: "a1", noUrut: 1, jenisAkun: "SPP", maksimalNominal: 2000000 },
      { id: "a2", noUrut: 2, jenisAkun: "SKS", maksimalNominal: 1100000 },
      {
        id: "a3",
        noUrut: 3,
        jenisAkun: "Ujian Akhir Semester",
        maksimalNominal: 880000,
      },
      {
        id: "a4",
        noUrut: 4,
        jenisAkun: "Heregistrasi",
        maksimalNominal: 300000,
      },
      {
        id: "a5",
        noUrut: 5,
        jenisAkun: "UPM (Uang Pembinaan Mahasiswa)",
        maksimalNominal: 300000,
      },
    ],
  },
  {
    id: "2",
    namaBeasiswa: "Beasiswa Hafidz 30 Juz 2025 Skema Diamond",
    periodeAwal: "2025 Ganjil",
    periodeAkhir: "2025 Genap",
    nominalBeasiswa: 18000000,
    anggaran: 5000000000,
    jumlahPenerima: 7,
    realisasi: 101200000,
    memotongTagihan: true,
    tipePotongan: "Potongan Rata",
    metodePotongan: "Nominal",
    rekanan: "Universitas Ibn Khaldun",
    jenisPotongan: "Beasiswa",
  },
  {
    id: "3",
    namaBeasiswa: "Beasiswa Hafidz 30 Juz 2025 Skema Gold",
    periodeAwal: "2025 Ganjil",
    periodeAkhir: "2025 Genap",
    nominalBeasiswa: 13500000,
    anggaran: 5000000000,
    jumlahPenerima: 1,
    realisasi: 7300000,
    memotongTagihan: true,
    tipePotongan: "Potongan Rata",
    metodePotongan: "Nominal",
    rekanan: "Universitas Ibn Khaldun",
    jenisPotongan: "Beasiswa",
  },
  {
    id: "4",
    namaBeasiswa: "Beasiswa Hafidz 30 Juz 2025 Skema Platinum",
    periodeAwal: "2025 Ganjil",
    periodeAkhir: "2025 Genap",
    nominalBeasiswa: 15000000,
    anggaran: 5000000000,
    jumlahPenerima: 3,
    realisasi: 29900000,
    memotongTagihan: true,
    tipePotongan: "Potongan Rata",
    metodePotongan: "Nominal",
    rekanan: "Universitas Ibn Khaldun",
    jenisPotongan: "Beasiswa",
  },
  {
    id: "5",
    namaBeasiswa: "Beasiswa Hafidz 30 Juz 2025 Skema Silver",
    periodeAwal: "2025 Ganjil",
    periodeAkhir: "2025 Genap",
    nominalBeasiswa: 11500000,
    anggaran: 5000000000,
    jumlahPenerima: 9,
    realisasi: 78500000,
    memotongTagihan: true,
    tipePotongan: "Potongan Rata",
    metodePotongan: "Nominal",
    rekanan: "Universitas Ibn Khaldun",
    jenisPotongan: "Beasiswa",
  },
];

let potonganStore: Potongan[] = defaultPotonganList.map((item) => ({
  ...item,
  aturanList: item.aturanList ? [...item.aturanList] : undefined,
}));

export function getMockPotonganList(): Potongan[] {
  return potonganStore.map((item) => ({
    ...item,
    aturanList: item.aturanList ? [...item.aturanList] : undefined,
  }));
}

export function upsertMockPotongan(
  payload: Omit<Potongan, "id"> & { id?: string },
): Potongan {
  if (payload.id) {
    const idx = potonganStore.findIndex((p) => p.id === payload.id);
    if (idx !== -1) {
      const updated: Potongan = {
        ...potonganStore[idx],
        ...payload,
        id: payload.id,
      };
      potonganStore[idx] = updated;
      return updated;
    }
  }
  const created: Potongan = {
    ...payload,
    id: payload.id || `pot-${Date.now()}`,
  };
  potonganStore = [created, ...potonganStore];
  return created;
}

export function deleteMockPotongan(ids: string | string[]): Potongan[] {
  const idSet = new Set(Array.isArray(ids) ? ids : [ids]);
  potonganStore = potonganStore.filter((item) => !idSet.has(item.id));
  return getMockPotonganList();
}

interface PotonganTableProps {
  data?: Potongan[];
  jenisPotongan?: string;
  selectable?: boolean;
  onSelectionChange?: (selectedItems: Potongan[]) => void;
  onViewDetail?: (item: Potongan) => void;
  onDeleteItem?: (item: Potongan) => void;
}

const PotonganTable: React.FC<PotonganTableProps> = ({
  data,
  jenisPotongan = "Potongan",
  selectable = true,
  onSelectionChange,
  onViewDetail,
  onDeleteItem,
}) => {
  const navigate = useNavigate();
  const currentData = data !== undefined ? data : potonganStore;
  const isBeasiswa = jenisPotongan.toLowerCase() === "beasiswa";

  const formatCurrency = (value: number): string => {
    return value.toLocaleString("id-ID");
  };

  const columns: Column<Potongan>[] = [
    {
      key: "namaBeasiswa",
      header: isBeasiswa ? "Nama Beasiswa" : "Nama Potongan",
      width: "18%",
    },
    {
      key: "periodeAwal",
      header: "Periode Awal",
      width: "9%",
      render: (item) => item.periodeAwal,
    },
    {
      key: "periodeAkhir",
      header: "Periode Akhir",
      width: "9%",
      render: (item) => item.periodeAkhir,
    },
    {
      key: "nominalBeasiswa",
      header: isBeasiswa ? "Nominal Beasiswa" : "Nominal Potongan",
      width: "10%",
      className: "text-right",
      render: (item) => formatCurrency(item.nominalBeasiswa),
    },
    {
      key: "persentase",
      header: isBeasiswa ? "Persentase Beasiswa" : "Persentase Potongan",
      width: "9%",
      className: "text-center",
      render: (item) =>
        item.persentase !== null &&
        item.persentase !== undefined &&
        item.persentase > 0
          ? `${item.persentase}%`
          : "-",
    },
    {
      key: "anggaran",
      header: "Anggaran",
      width: "10%",
      className: "text-right",
      render: (item) => formatCurrency(item.anggaran),
    },
    {
      key: "jumlahPenerima",
      header: "Jumlah Penerima",
      width: "7%",
      className: "text-center",
      render: (item) => item.jumlahPenerima,
    },
    {
      key: "realisasi",
      header: "Realisasi",
      width: "9%",
      className: "text-right",
      render: (item) => formatCurrency(item.realisasi),
    },
    {
      key: "memotongTagihan",
      header: "Memotong Tagihan?",
      width: "8%",
      className: "text-center",
      render: (item) => (
        <span
          className={item.memotongTagihan ? "text-green-600" : "text-red-600"}
        >
          {item.memotongTagihan ? "✓" : "✕"}
        </span>
      ),
    },
    {
      key: "tipePotongan",
      header: "Tipe Potongan",
      width: "11%",
      render: (item) => item.tipePotongan,
    },
    {
      key: "aksi",
      header: "Aksi",
      width: "10%",
      className: "text-center",
      render: (item) => (
        <div className="flex justify-center space-x-1">
          <button
            type="button"
            className="p-1.5 bg-cyan-500 text-white rounded hover:bg-cyan-500 cursor-pointer shadow-xs"
            title="Lihat Detail"
            onClick={() => {
              if (onViewDetail) {
                onViewDetail(item);
              } else {
                navigate(ROUTES.REFERENSI.POTONGAN.DETAIL_POTONGAN, {
                  state: { item, mode: "view" },
                });
              }
            }}
          >
            <IoEyeSharp size={16} />
          </button>
          <button
            type="button"
            className="p-1.5 bg-red-600 text-white rounded hover:bg-red-700 cursor-pointer shadow-xs"
            title="Hapus"
            onClick={() => {
              if (onDeleteItem) {
                onDeleteItem(item);
              }
            }}
          >
            <IoTrash size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="overflow-x-auto text-xs">
      <ListTable
        data={currentData}
        columns={columns}
        rowKey={(item) => item.id}
        selectable={selectable}
        onSelectionChange={onSelectionChange}
        headerClassName="text-white text-xs"
        showFooter={true}
        emptyMessage="Tidak ada data potongan"
      />
    </div>
  );
};

export default PotonganTable;
