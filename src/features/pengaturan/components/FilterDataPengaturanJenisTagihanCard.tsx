import React, { useState, useEffect } from "react";
import Dropdown from "../../../components/inputs/Dropdown";

interface FilterDataPengaturanJenisTagihanCardProps {
  currentPeriode?: string;
  onFilter?: (periode: string) => void;
  onSaveFilter?: (periode: string) => void;
  className?: string;
}

const periodeOptions = [
  "2024 Genap",
  "2024 Ganjil",
  "2025 Genap",
  "2025 Ganjil",
];

const FilterDataPengaturanJenisTagihanCard: React.FC<
  FilterDataPengaturanJenisTagihanCardProps
> = ({ currentPeriode, onFilter, onSaveFilter, className = "" }) => {
  const [periode, setPeriode] = useState(currentPeriode || periodeOptions[0]);

  useEffect(() => {
    if (currentPeriode) {
      setPeriode(currentPeriode);
    }
  }, [currentPeriode]);

  const handlePeriodeChange = (val: string) => {
    setPeriode(val);
    if (onSaveFilter) {
      onSaveFilter(val);
    } else if (onFilter) {
      onFilter(val);
    }
  };

  return (
    <div
      className={`bg-white border-t-4 border-t-amber-500 rounded-md shadow-md p-4 text-xs ${className}`}
    >
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <label className="font-bold text-amber-600 w-36 sm:w-40 text-sm shrink-0">
          Periode Akademik
        </label>
        <Dropdown
          options={periodeOptions}
          value={periode}
          defaultValue={periode}
          onChange={handlePeriodeChange}
          className="w-64"
        />
      </div>
    </div>
  );
};

export default FilterDataPengaturanJenisTagihanCard;
