const MONTH_FULL_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

/**
 * Format currency matching UIKA SIM Keuangan report sheet style:
 * e.g. 750000 -> "Rp. 750.000,00", 0 -> "Rp. 0,00"
 */
export function formatRupiahSheet(num: number): string {
  const formatted = (Number.isFinite(num) ? num : 0).toLocaleString("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `Rp. ${formatted}`;
}

/**
 * Format plain integer with Indonesian thousand separator (no Rp. and no ,00):
 * e.g. 40055145000 -> "40.055.145.000"
 */
export function formatPlainInteger(num: number): string {
  return Math.round(Number.isFinite(num) ? num : 0).toLocaleString("id-ID");
}

/**
 * Format decimal number with Indonesian thousand separator and 2 decimals (no Rp. prefix):
 * e.g. 50000 -> "50.000,00"
 */
export function formatDecimalNumber(num: number): string {
  return (Number.isFinite(num) ? num : 0).toLocaleString("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Format today's date in Indonesian report signature format:
 * e.g. "Bogor, 05 Desember 2026"
 */
export function formatTodayBogor(): string {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = MONTH_FULL_ID[now.getMonth()];
  const year = now.getFullYear();
  return `Bogor, ${day} ${month} ${year}`;
}

export function getLogoAbsoluteUrl(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return `${window.location.origin}/images/logo-uika.png`;
  }
  return "/images/logo-uika.png";
}

/**
 * Print an HTML report document cleanly using an invisible iframe
 * so the dashboard sidebar/header is never included in the printout.
 */
export function printReportHtml(html: string): void {
  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  document.body.appendChild(iframe);

  const doc = iframe.contentDocument || iframe.contentWindow?.document;
  if (!doc || !iframe.contentWindow) {
    document.body.removeChild(iframe);
    window.print();
    return;
  }

  doc.open();
  doc.write(html);
  doc.close();

  const triggerPrint = () => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      setTimeout(() => {
        if (iframe.parentNode) {
          iframe.parentNode.removeChild(iframe);
        }
      }, 1000);
    }
  };

  setTimeout(triggerPrint, 250);
}

/**
 * Shared CSS for all new-tab HTML report sheets matching UIKA SIM Keuangan print view.
 */
export const COMMON_REPORT_HTML_CSS = `
  @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap");
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 0;
    font-family: "Poppins", system-ui, -apple-system, sans-serif;
    color: #111827;
    background: #ffffff;
    font-size: 12px;
  }
  .top-bar {
    background: #f8f9fa;
    border-bottom: 1px solid #e5e7eb;
    padding: 12px 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .top-bar-title {
    font-size: 18px;
    font-weight: 400;
    color: #6b7280;
    margin: 0;
  }
  .top-bar-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .btn-print {
    background: #5bc0de;
    color: #ffffff;
    border: none;
    border-radius: 3px;
    padding: 8px 16px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .btn-print:hover {
    background: #46b8da;
  }
  .sheet {
    padding: 20px 24px 36px 24px;
    max-width: 100%;
    margin: 0 auto;
  }
  .kop-header {
    display: grid;
    grid-template-columns: 140px 1fr 140px;
    align-items: center;
    padding-bottom: 10px;
  }
  .kop-logo-wrap {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .kop-logo {
    width: 82px;
    height: 82px;
    object-fit: contain;
  }
  .kop-text {
    text-align: center;
  }
  .kop-text h2 {
    margin: 0;
    font-size: 20px;
    font-weight: 700;
    color: #111827;
    letter-spacing: 0.4px;
    text-transform: uppercase;
  }
  .kop-text p {
    margin: 3px 0 0 0;
    font-size: 12px;
    color: #1f2937;
  }
  .double-line {
    width: 100%;
    border-top: 1px solid #111827;
    border-bottom: 1px solid #111827;
    height: 3px;
    margin: 6px 0 12px 0;
  }
  .report-title {
    text-align: center;
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    color: #111827;
    margin: 8px 0 14px 0;
    letter-spacing: 0.3px;
  }
  .info-grid {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 14px;
    font-size: 12px;
  }
  .info-grid td {
    padding: 3px 4px;
    vertical-align: top;
  }
  .info-label {
    font-weight: 700;
    color: #111827;
    width: 130px;
    white-space: nowrap;
  }
  .info-colon {
    width: 14px;
    text-align: center;
  }
  .info-val {
    color: #111827;
  }
  table.data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 11px;
    background: #ffffff;
  }
  table.data-table th,
  table.data-table td {
    border: 1px solid #111827;
    padding: 6px 8px;
    vertical-align: top;
    color: #111827;
    background: #ffffff;
  }
  table.data-table th {
    font-weight: 700;
    text-align: center;
    vertical-align: middle;
  }
  table.data-table tfoot td {
    font-weight: 700;
    padding: 8px;
    vertical-align: middle;
  }
  .text-right { text-align: right !important; }
  .text-center { text-align: center !important; }
  .text-left { text-align: left !important; }
  .font-bold { font-weight: 700; }
  .icon-check { color: #15803d; font-weight: 700; font-size: 13px; }
  .icon-cross { color: #dc2626; font-weight: 700; font-size: 13px; }
  .empty-banner {
    background: #fcf8e3;
    border: 1px solid #faebcc;
    color: #8a6d3b;
    text-align: center;
    padding: 12px 16px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 700;
    margin: 12px 0 16px 0;
  }
  .signature-date {
    margin-top: 28px;
    text-align: right;
    padding-right: 48px;
    font-size: 12px;
    color: #111827;
  }
  @media print {
    .no-print { display: none !important; }
    .sheet { padding: 0; }
  }
`;

export const PRINT_ICON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>`;
