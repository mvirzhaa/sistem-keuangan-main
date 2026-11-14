import React, { useState } from "react";
import SearchableDropdown from "../../../../components/inputs/SearchableDropdown";

interface FilterDataAturanPotonganCardProps {
  onFilter?: (selectedPotongan: string) => void;
  className?: string;
  initialPotongan?: string;
}

const FilterDataAturanPotonganCard: React.FC<
  FilterDataAturanPotonganCardProps
> = ({ onFilter, className = "", initialPotongan }) => {
  const [selectedPotongan, setSelectedPotongan] = useState(
    initialPotongan || "Beasiswa Pemerintah Kota Bogor 2023",
  );

  const potonganOptions = [
    "Beasiswa Pemerintah Kota Bogor 2023",
    "Beasiswa Hafidz 30 Juz 2025 Skema Diamond",
    "Beasiswa Hafidz 30 Juz 2025 Skema Gold",
    "Beasiswa Hafidz 30 Juz 2025 Skema Platinum",
    "Beasiswa Hafidz 30 Juz 2025 Skema Silver",
    "KIP Kuliah 2024",
  ];

  const handlePotonganChange = (value: string) => {
    setSelectedPotongan(value);
    if (onFilter) {
      onFilter(value);
    }
  };

  return (
    <div
      className={`bg-white border-t-4 border-t-amber-500 rounded-md shadow-md p-5 text-xs ${className}`}
    >
      <div className="flex flex-col md:flex-row md:items-center max-w-2xl">
        <label className="w-32 text-sm font-medium text-amber-600 mb-2 md:mb-0 shrink-0">
          Potongan
        </label>
        <div className="flex-1">
          <SearchableDropdown
            options={potonganOptions}
            defaultValue={selectedPotongan}
            value={selectedPotongan}
            onChange={handlePotonganChange}
            className="w-full text-xs"
            placeholder="Pilih potongan"
            searchPlaceholder="Cari potongan..."
          />
        </div>
      </div>
    </div>
  );
};

export default FilterDataAturanPotonganCard;
