import { IoMdAdd } from "react-icons/io";
import IconButton from "../../../../components/button/IconButton";
import FilterDataAturanVoucherCard from "../components/FilterDataAturanVoucherCard";
import { useState } from "react";
import AturanVoucherTable from "../components/AturanVoucherTable";

export default function AturanVoucherPage() {
  document.title = "Aturan Voucher";
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedVoucher, setSelectedVoucher] = useState(
    "KIP Aspirasi PKS 150 Kota Bogor - KIPASPUIKA25",
  );

  const handleAddClick = () => {
    setShowAddForm(true);
  };

  const handleAddClose = () => {
    setShowAddForm(false);
  };

  return (
    <>
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium">Voucher</h1>
        <p className="text-sm text-gray-500 mb-1">Aturan Voucher</p>
      </div>
      <div>
        <FilterDataAturanVoucherCard
          onFilter={(voucher) => setSelectedVoucher(voucher)}
        />
      </div>
      <div className="container bg-white shadow-lg rounded border-t-2 border-t-green-800 px-4 py-4 mt-4">
        <div className="flex justify-end mb-4">
          <IconButton
            icon={<IoMdAdd />}
            responsive={false}
            text="Tambah"
            variant="success"
            className="text-sm"
            onClick={handleAddClick}
            disabled={showAddForm}
          />
        </div>
        <div>
          <AturanVoucherTable
            showAddForm={showAddForm}
            onAddClose={handleAddClose}
            selectedVoucher={selectedVoucher}
          />
        </div>
      </div>
    </>
  );
}
