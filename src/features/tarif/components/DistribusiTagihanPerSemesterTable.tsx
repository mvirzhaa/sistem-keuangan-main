import React, { useState } from "react";
import { formatLiveIntegerInput } from "../../../common/helpers/currencyInput";

export interface DistribusiSemesterItem {
  semester: number;
  nominal: string;
  aktif: boolean;
}

export const createDefaultDistribusi = (
  totalSemesters = 8,
): DistribusiSemesterItem[] =>
  Array.from({ length: totalSemesters }, (_, idx) => ({
    semester: idx + 1,
    nominal: "",
    aktif: false,
  }));

interface DistribusiTagihanPerSemesterTableProps {
  data?: DistribusiSemesterItem[];
  onDataChange?: (data: DistribusiSemesterItem[]) => void;
  readOnly?: boolean;
  className?: string;
}

const DistribusiTagihanPerSemesterTable: React.FC<
  DistribusiTagihanPerSemesterTableProps
> = ({ data, onDataChange, readOnly = false, className = "" }) => {
  const [internalData, setInternalData] = useState<DistribusiSemesterItem[]>(
    () => createDefaultDistribusi(),
  );

  const rows = data ?? internalData;

  const updateRows = (nextRows: DistribusiSemesterItem[]) => {
    if (!data) {
      setInternalData(nextRows);
    }
    onDataChange?.(nextRows);
  };

  const handleToggleAktif = (semester: number, checked: boolean) => {
    if (readOnly) return;
    const nextRows = rows.map((row) =>
      row.semester === semester ? { ...row, aktif: checked } : row,
    );
    updateRows(nextRows);
  };

  const handleNominalChange = (semester: number, rawValue: string) => {
    if (readOnly) return;
    const { formatted } = formatLiveIntegerInput(rawValue, {
      allowEmpty: true,
    });
    const nextRows = rows.map((row) =>
      row.semester === semester ? { ...row, nominal: formatted } : row,
    );
    updateRows(nextRows);
  };

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full border-collapse text-sm">
        <thead>
          <tr className="bg-navy text-white text-xs">
            <th className="py-2.5 px-3 text-center border border-slate-300 font-semibold w-[28%]">
              Semester
            </th>
            <th className="py-2.5 px-3 text-center border border-slate-300 font-semibold">
              Nominal Tarif
            </th>
            <th className="py-2.5 px-3 text-center border border-slate-300 font-semibold w-[12%]">
              Aktif?
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            const isInputDisabled = readOnly || !row.aktif;
            return (
              <tr
                key={row.semester}
                className={idx % 2 === 0 ? "bg-gray-50" : "bg-white"}
              >
                <td className="py-2 px-3 border border-slate-200 text-gray-800 text-xs font-normal align-middle">
                  Semester {row.semester}
                </td>
                <td className="py-1.5 px-3 border border-slate-200 align-middle">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={row.nominal}
                    disabled={isInputDisabled}
                    onChange={(e) =>
                      handleNominalChange(row.semester, e.target.value)
                    }
                    placeholder={`Nominal Tarif Semester ${row.semester}`}
                    className={`w-full h-8 px-2.5 text-xs text-right border rounded transition-colors focus:outline-none ${
                      isInputDisabled
                        ? "bg-gray-200 border-gray-300 text-gray-500 placeholder:text-gray-400 cursor-not-allowed"
                        : "bg-white border-gray-300 text-gray-800 placeholder:text-gray-400 focus:border-blue-500"
                    }`}
                  />
                </td>
                <td className="py-2 px-3 border border-slate-200 text-center align-middle">
                  <input
                    type="checkbox"
                    checked={row.aktif}
                    disabled={readOnly}
                    onChange={(e) =>
                      handleToggleAktif(row.semester, e.target.checked)
                    }
                    aria-label={`Aktifkan Semester ${row.semester}`}
                    className={`h-4 w-4 rounded border-gray-300 accent-blue-600 ${
                      readOnly ? "cursor-not-allowed opacity-60" : "cursor-pointer"
                    }`}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default DistribusiTagihanPerSemesterTable;
