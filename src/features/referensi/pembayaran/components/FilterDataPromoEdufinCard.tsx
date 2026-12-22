import React, { useState, useEffect } from "react";
import Dropdown from "../../../../components/inputs/Dropdown";

export interface FilterValues {
  channel: string;
}

export const defaultFilterValues: FilterValues = {
  channel: "-- Semua Channel --",
};

interface FilterDataPromoEdufinCardProps {
  onFilter?: (filters: FilterValues) => void;
  className?: string;
  initialFilters?: FilterValues;
}

const FilterDataPromoEdufinCard: React.FC<FilterDataPromoEdufinCardProps> = ({
  onFilter,
  className = "",
  initialFilters,
}) => {
  const [filters, setFilters] = useState<FilterValues>(
    initialFilters || defaultFilterValues,
  );

  useEffect(() => {
    if (initialFilters) {
      setFilters(initialFilters);
    }
  }, [initialFilters]);

  // Options untuk dropdown
  const channelOptions = [
    "-- Semua Channel --",
    "Bank Syariah Indonesia",
    "BPRS Amanah Ummah",
    "OVO",
    "Tokopedia",
    "Kasir BASK UiKA",
  ];

  // Handle perubahan filter langsung memfilter tabel
  const handleFilterChange = (key: keyof FilterValues, value: string) => {
    const updated = {
      ...filters,
      [key]: value,
    };
    setFilters(updated);
    if (onFilter) {
      onFilter(updated);
    }
  };

  return (
    <div
      className={`bg-white border-t-2 border-t-green-800 rounded-md shadow-md p-5 text-xs ${className}`}
    >
      <div className="flex items-center max-w-lg">
        <label className="w-24 font-semibold text-blue-700 text-xs shrink-0">
          Channel
        </label>
        <Dropdown
          options={channelOptions}
          value={filters.channel}
          defaultValue={filters.channel}
          onChange={(value) => handleFilterChange("channel", value)}
          className="w-full text-xs"
        />
      </div>
    </div>
  );
};

export default FilterDataPromoEdufinCard;
