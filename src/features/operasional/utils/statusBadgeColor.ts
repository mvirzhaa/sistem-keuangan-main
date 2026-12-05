export function getStatusKuliahBadgeClass(status?: string): string {
  const normalized = (status || "").trim().toLowerCase();

  if (
    !normalized ||
    normalized === "-" ||
    normalized.includes("tidak memiliki akm")
  ) {
    return "bg-gray-400 text-white";
  }
  if (normalized === "aktif") {
    return "bg-green-600 text-white";
  }
  if (normalized.includes("cuti")) {
    return "bg-amber-500 text-white";
  }
  if (normalized.includes("lulus")) {
    return "bg-blue-600 text-white";
  }
  if (
    normalized.includes("non aktif") ||
    normalized.includes("non-aktif") ||
    normalized.includes("nonaktif")
  ) {
    return "bg-red-600 text-white";
  }
  if (
    normalized.includes("double degree") ||
    normalized.includes("kampus merdeka")
  ) {
    return "bg-sky-600 text-white";
  }
  if (
    normalized.includes("keluar") ||
    normalized.includes("drop out") ||
    normalized === "do"
  ) {
    return "bg-red-600 text-white";
  }

  return "bg-gray-400 text-white";
}

export function getStatusKeuanganBadgeClass(
  status?: string,
  isTercekal?: boolean,
): string {
  if (isTercekal) {
    return "bg-red-600 text-white";
  }

  const normalized = (status || "").trim().toLowerCase();

  if (
    !normalized ||
    normalized === "-" ||
    normalized.includes("tidak ada tagihan")
  ) {
    return "bg-gray-400 text-white";
  }
  if (
    normalized.includes("tercekal") ||
    normalized.includes("belum bayar") ||
    normalized.includes("dibatalkan") ||
    normalized.includes("menunggak")
  ) {
    return "bg-red-600 text-white";
  }
  if (
    normalized.includes("belum lunas") ||
    normalized.includes("sebagian") ||
    normalized.includes("menunggu") ||
    normalized.includes("ada tagihan")
  ) {
    return "bg-amber-500 text-white";
  }
  if (normalized === "lunas") {
    return "bg-green-600 text-white";
  }

  return "bg-gray-400 text-white";
}
