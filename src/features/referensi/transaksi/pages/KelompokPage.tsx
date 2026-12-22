import { useState } from "react";
import Dropdown from "../../../../components/inputs/Dropdown";
import KelompokTable from "../components/KelompokTable";

export default function KelompokPage() {
  document.title = "Referensi - Kelompok";

  const jenisTransaksiOptions = [
    "-- Semua Jenis Transaksi --",
    "DEP - Deposit",
    "PAY - Pembayaran",
    "INV - Tagihan",
  ];

  const [selectedJenisTransaksi, setSelectedJenisTransaksi] = useState(
    jenisTransaksiOptions[0],
  );

  return (
    <>
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium">Kelompok</h1>
      </div>

      <div className="shadow-md bg-white border-t-2 border-t-green-800 rounded-md p-5 text-xs mb-4">
        <div className="flex items-center max-w-lg">
          <label className="w-36 font-semibold text-xs text-blue-700 shrink-0">
            Jenis Transaksi
          </label>
          <Dropdown
            options={jenisTransaksiOptions}
            value={selectedJenisTransaksi}
            defaultValue={selectedJenisTransaksi}
            onChange={(value) => setSelectedJenisTransaksi(value)}
            className="w-full text-xs"
          />
        </div>
      </div>

      <KelompokTable filterJenisTransaksi={selectedJenisTransaksi} />
    </>
  );
}
