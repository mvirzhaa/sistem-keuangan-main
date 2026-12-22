import React, { useState } from "react";
import SearchableDropdown from "../../../../components/inputs/SearchableDropdown";

interface FilterDataAturanVoucherCardProps {
  onFilter?: (selectedVoucher: string) => void;
  className?: string;
  initialVoucher?: string;
}

const FilterDataAturanVoucherCard: React.FC<
  FilterDataAturanVoucherCardProps
> = ({ onFilter, className = "", initialVoucher }) => {
  const [selectedVoucher, setSelectedVoucher] = useState(
    initialVoucher || "KIP Aspirasi PKS 150 Kota Bogor - KIPASPUIKA25",
  );

  // Sample voucher options
  const voucherOptions = [
    "KIP Aspirasi PKS 150 Kota Bogor - KIPASPUIKA25",
    "KIP Abah Sogir 30 - KIPSGRUIKA25",
    "KIP Aspirasi Nasdem 31 - KIPNSDMUIKA25",
    "KIP Aspirasi PKS 25 Kab. Bogor - KIPKASP25",
    "KIP Khusus Kota Bekasi - KIPBEKASI25",
    "KIP Khusus Kota Depok - KIPDEPOK25",
    "KIP Sekolah Undangan - KIPUIKA25",
    "KIP Sekolah Undangan - KIP2025UIKAJ4Y4",
  ];

  const handleVoucherChange = (value: string) => {
    setSelectedVoucher(value);
    if (onFilter) {
      onFilter(value);
    }
  };

  return (
    <div
      className={`bg-white border-t-2 border-t-green-800 rounded-md shadow-md p-5 text-xs ${className}`}
    >
      <div className="flex flex-col md:flex-row md:items-center max-w-2xl">
        <label className="text-blue-700 text-xs font-semibold mb-2 md:mb-0 md:w-32 shrink-0">
          Voucher
        </label>
        <div className="flex-1">
          <SearchableDropdown
            options={voucherOptions}
            defaultValue={selectedVoucher}
            value={selectedVoucher}
            onChange={handleVoucherChange}
            className="w-full text-xs"
            placeholder="Pilih voucher"
            searchPlaceholder="Cari voucher..."
          />
        </div>
      </div>
    </div>
  );
};

export default FilterDataAturanVoucherCard;
