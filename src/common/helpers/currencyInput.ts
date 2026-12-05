/**
 * Format angka bulat ke format ribuan Indonesia dengan titik, contoh: 20000 -> "20.000".
 */
export function formatIntegerID(value: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));
  return safe.toLocaleString("id-ID");
}

/**
 * Format angka ke format mata uang Indonesia dengan titik ribuan dan ",00", contoh: 5000 -> "5.000,00".
 */
export function formatCurrencyID(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safe);
}

/**
 * Parse string angka bertitik ribuan (mis. "20.000") menjadi number.
 */
export function parseIntegerInput(raw: string): number {
  const digits = raw.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

/**
 * Parse string angka mata uang Indonesia (mis. "5.000,00" atau "5.000") menjadi number.
 */
export function parseCurrencyInput(raw: string): number {
  if (!raw || !raw.trim()) return 0;
  const normalized = raw.trim().replace(/\./g, "").replace(",", ".");
  const numeric = Number(normalized);
  return Number.isFinite(numeric) ? numeric : 0;
}

/**
 * Live format input ribuan tanpa desimal saat user mengetik: "20000" -> "20.000".
 */
export function formatLiveIntegerInput(
  raw: string,
  options?: { allowEmpty?: boolean },
): { formatted: string; numeric: number } {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) {
    return {
      formatted: options?.allowEmpty ? "" : "0",
      numeric: 0,
    };
  }
  const numeric = Number(digits);
  return {
    formatted: formatIntegerID(numeric),
    numeric,
  };
}

/**
 * Live format input mata uang dengan titik ribuan & ",00" langsung saat user mengetik:
 * "5" -> "5,00", "5000" -> "5.000,00".
 * Menangani mengetik & backspace baik saat kursor berada sebelum maupun sesudah ",00".
 */
export function formatLiveCurrencyWithDecimal(
  nextRaw: string,
  prevFormatted: string,
  options?: { max?: number; allowEmpty?: boolean },
): { formatted: string; numeric: number } {
  const allowEmpty = options?.allowEmpty ?? true;
  let integerDigits = "";

  if (!nextRaw.trim()) {
    return {
      formatted: allowEmpty ? "" : "0,00",
      numeric: 0,
    };
  }

  const prevHadDecimalSuffix = /,\d{2}$/.test(prevFormatted);

  if (prevHadDecimalSuffix && /,\d$/.test(nextRaw)) {
    // User menekan Backspace tepat di ujung belakang ",00" -> hapus 1 digit terakhir bagian bulat
    const beforeComma = nextRaw.split(",")[0].replace(/[^\d]/g, "");
    integerDigits = beforeComma.slice(0, -1);
  } else if (prevHadDecimalSuffix && /^.*,00(\d+)$/.test(nextRaw)) {
    // User mengetik digit setelah ",00" -> gabungkan digit baru ke bagian bulat
    const match = /^(.*),00(\d+)$/.exec(nextRaw);
    const beforeComma = (match?.[1] || "").replace(/[^\d]/g, "");
    const extraDigits = match?.[2] || "";
    integerDigits = beforeComma + extraDigits;
  } else if (nextRaw.includes(",")) {
    // Edit normal di bagian sebelum koma atau paste "20.000,00"
    integerDigits = nextRaw.split(",")[0].replace(/[^\d]/g, "");
  } else {
    // Input angka polos atau paste "20000" / "20.000"
    integerDigits = nextRaw.replace(/[^\d]/g, "");
  }

  // Hapus leading zeros berlebih
  integerDigits = integerDigits.replace(/^0+(?=\d)/, "");

  if (!integerDigits) {
    return {
      formatted: allowEmpty ? "" : "0,00",
      numeric: 0,
    };
  }

  let numeric = Number(integerDigits);
  if (typeof options?.max === "number") {
    numeric = Math.min(options.max, Math.max(0, numeric));
  }

  if (numeric === 0 && allowEmpty) {
    return { formatted: "", numeric: 0 };
  }

  return {
    formatted: formatCurrencyID(numeric),
    numeric,
  };
}

/**
 * Memindahkan kursor input tepat sebelum ",00" agar pengetikan angka berjalan mulus.
 */
export function placeCaretBeforeDecimal(input: HTMLInputElement | null, formatted: string): void {
  if (!input || !formatted.endsWith(",00")) return;
  const pos = Math.max(0, formatted.length - 3);
  requestAnimationFrame(() => {
    try {
      input.setSelectionRange(pos, pos);
    } catch {
      // Abaikan jika browser tidak mendukung setSelectionRange
    }
  });
}
