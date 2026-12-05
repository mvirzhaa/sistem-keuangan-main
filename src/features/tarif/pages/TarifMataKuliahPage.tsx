import { useState, useMemo } from "react";
import { MOCK_TARIF_MATA_KULIAH } from "../constants/mockTarif";
import { IoMdSearch, IoMdRefresh } from "react-icons/io";
import IconButton from "../../../components/button/IconButton";
import Dropdown from "../../../components/inputs/Dropdown";
import TextField from "../../../components/inputs/TextField";
import FilterDataTarifMataKuliahCard, {
  type FilterValues,
} from "../components/FilterDataTarifMataKuliahCard";
import TarifMataKuliahTable from "../components/TarifMataKuliahTable";

const initialData = MOCK_TARIF_MATA_KULIAH;

const defaultFilters: FilterValues = {
  periodeMasuk: "-- Semua Periode Masuk --",
  jalur: "-- Semua Jalur --",
  programStudi: "Universitas Ibn Khaldun",
  gelombang: "-- Semua Gelombang --",
  sistemKuliah: "-- Semua Sistem Kuliah --",
  kurikulum: "-- Semua Kurikulum --",
};

export default function TarifMataKuliahPage() {
  document.title = "Tarif -  Mata Kuliah";

  const [filterForm, setFilterForm] = useState<FilterValues>(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState<FilterValues>(defaultFilters);

  const [searchCategory, setSearchCategory] = useState("-- Semua --");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [appliedKeyword, setAppliedKeyword] = useState("");

  const handleFilterChange = (key: keyof FilterValues, val: string) => {
    setFilterForm((prev) => ({
      ...prev,
      [key]: val,
    }));
  };

  const handleApplyFilter = (filters: FilterValues) => {
    setAppliedFilters(filters);
  };

  const handleSearch = () => {
    setAppliedKeyword(searchKeyword.trim());
  };

  const handleReset = () => {
    setFilterForm(defaultFilters);
    setAppliedFilters(defaultFilters);
    setSearchKeyword("");
    setAppliedKeyword("");
    setSearchCategory("-- Semua --");
  };

  const filteredData = useMemo(() => {
    return initialData.filter((item) => {
      // Filter dari Card
      if (
        appliedFilters.periodeMasuk &&
        !appliedFilters.periodeMasuk.includes("Semua") &&
        item.periodeMasuk !== appliedFilters.periodeMasuk
      ) {
        return false;
      }
      if (
        appliedFilters.jalur &&
        !appliedFilters.jalur.includes("Semua") &&
        item.jalur !== appliedFilters.jalur
      ) {
        return false;
      }
      if (
        appliedFilters.programStudi &&
        appliedFilters.programStudi !== "Universitas Ibn Khaldun" &&
        !appliedFilters.programStudi.includes("Semua") &&
        item.programStudi !== appliedFilters.programStudi
      ) {
        return false;
      }
      if (
        appliedFilters.gelombang &&
        !appliedFilters.gelombang.includes("Semua") &&
        item.gelombang !== appliedFilters.gelombang
      ) {
        return false;
      }
      if (
        appliedFilters.sistemKuliah &&
        !appliedFilters.sistemKuliah.includes("Semua") &&
        item.sistemKuliah !== appliedFilters.sistemKuliah
      ) {
        return false;
      }
      if (
        appliedFilters.kurikulum &&
        !appliedFilters.kurikulum.includes("Semua") &&
        item.kurikulum !== appliedFilters.kurikulum
      ) {
        return false;
      }

      // Filter dari Search Bar
      if (appliedKeyword) {
        const kw = appliedKeyword.toLowerCase();
        if (searchCategory === "Kode") {
          return item.kode.toLowerCase().includes(kw);
        }
        if (searchCategory === "Nama") {
          return item.nama.toLowerCase().includes(kw);
        }
        if (searchCategory === "Jenis") {
          return item.jenis.toLowerCase().includes(kw);
        }
        return (
          item.kode.toLowerCase().includes(kw) ||
          item.nama.toLowerCase().includes(kw) ||
          item.jenis.toLowerCase().includes(kw) ||
          item.programStudi.toLowerCase().includes(kw)
        );
      }

      return true;
    });
  }, [appliedFilters, appliedKeyword, searchCategory]);

  return (
    <>
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-900">Tarif</h1>
        <p className="text-sm text-gray-500 mb-1">Mata Kuliah</p>
      </div>

      <div>
        <FilterDataTarifMataKuliahCard
          value={filterForm}
          onChange={handleFilterChange}
          onFilter={handleApplyFilter}
        />
      </div>

      <div className="container shadow-md rounded-md border-t-2 border-t-green-800 p-4 mt-4 bg-white">
        <div className="flex flex-col sm:flex-row space-y-2 justify-between mb-4">
          <div className="flex flex-col sm:flex-row space-x-2 items-center">
            <Dropdown
              options={["-- Semua --", "Kode", "Nama", "Jenis"]}
              value={searchCategory}
              onChange={(val) => setSearchCategory(val)}
              className="mr-2 mb-2 sm:mb-0 w-40 text-xs"
            />
            <div className="flex items-center">
              <TextField
                placeholder="Cari Tarif Mata Kuliah"
                value={searchKeyword}
                onChange={(val) => {
                  setSearchKeyword(val);
                  if (!val) setAppliedKeyword("");
                }}
                onEnter={handleSearch}
                className="w-full sm:w-80 text-xs"
                inputClassName="h-[34px] rounded-l rounded-r-none border-r-0"
              />
              <IconButton
                icon={<IoMdSearch size={18} />}
                variant="success"
                className="rounded-none"
                onClick={handleSearch}
                title="Cari"
              />
              <IconButton
                icon={<IoMdRefresh size={18} />}
                variant="primary"
                className="rounded-l-none rounded-r"
                onClick={handleReset}
                title="Reset & Refresh Data"
              />
            </div>
          </div>

        </div>

        <div className="mb-4">
          <TarifMataKuliahTable data={filteredData} />
        </div>
      </div>
    </>
  );
}
