export interface ProdiGroupLike {
  fakultas: string;
  prodiList: string[];
}

const DEFAULT_PLACEHOLDERS = new Set([
  "",
  "semua",
  "semua channel",
  "semua kelas perkuliahan",
  "universitas ibn khaldun",
]);

/**
 * Checks whether a filter value represents "no filter applied" (empty or placeholder option).
 */
export function isPlaceholderValue(
  value?: string | null,
  extras: string[] = [],
): boolean {
  const trimmed = (value ?? "").trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("--") && trimmed.endsWith("--")) return true;
  const lower = trimmed.toLowerCase();
  if (DEFAULT_PLACEHOLDERS.has(lower)) return true;
  return extras.some((item) => item.toLowerCase() === lower);
}

/**
 * Parses `YYYY-MM-DD` or `DD-MM-YYYY` into a comparable YYYYMMDD integer.
 */
export function parseFlexibleDate(dateStr?: string | null): number | null {
  const trimmed = (dateStr ?? "").trim();
  if (!trimmed) return null;

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (isoMatch) {
    return Number(`${isoMatch[1]}${isoMatch[2]}${isoMatch[3]}`);
  }

  const dmyMatch = /^(\d{2})-(\d{2})-(\d{4})$/.exec(trimmed);
  if (dmyMatch) {
    return Number(`${dmyMatch[3]}${dmyMatch[2]}${dmyMatch[1]}`);
  }

  return null;
}

export function isDateInRange(
  rowDateStr?: string | null,
  startDateStr?: string | null,
  endDateStr?: string | null,
): boolean {
  const start = parseFlexibleDate(startDateStr);
  const end = parseFlexibleDate(endDateStr);
  if (start === null && end === null) return true;

  const target = parseFlexibleDate(rowDateStr);
  if (target === null) return true;

  if (start !== null && target < start) return false;
  if (end !== null && target > end) return false;
  return true;
}

export function isOnOrBeforeDate(
  rowDateStr?: string | null,
  cutOffDateStr?: string | null,
): boolean {
  const cutOff = parseFlexibleDate(cutOffDateStr);
  if (cutOff === null) return true;

  const target = parseFlexibleDate(rowDateStr);
  if (target === null) return true;

  return target <= cutOff;
}

/**
 * Matches a selected Prodi or Fakultas name against a row's prodi/fakultas metadata.
 */
export function matchesProdiOrFakultas(
  rowProdi: string,
  rowFakultas: string | undefined,
  selectedUnit: string | undefined,
  groups: ProdiGroupLike[],
): boolean {
  if (isPlaceholderValue(selectedUnit)) return true;
  const target = (selectedUnit ?? "").trim();
  if (rowProdi === target || rowProdi.includes(target)) return true;
  if (rowFakultas && rowFakultas === target) return true;

  const matchedGroup = groups.find((g) => g.fakultas === target);
  if (matchedGroup) {
    return matchedGroup.prodiList.some(
      (prodiName) => rowProdi === prodiName || rowProdi.includes(prodiName),
    );
  }
  return false;
}

export function matchesSearchQuery(
  query: string | undefined,
  fields: Array<string | undefined>,
): boolean {
  const q = (query ?? "").trim().toLowerCase();
  if (!q) return true;
  return fields.some((field) => (field ?? "").toLowerCase().includes(q));
}

export function renumberRows<T extends { no: number }>(rows: T[]): T[] {
  return rows.map((row, idx) => ({ ...row, no: idx + 1 }));
}

