import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  formatPlainInteger,
  getLogoAbsoluteUrl,
} from "../../tagihan/utils/reportPrintHelper";

export interface DistribusiPembayaranPerTanggalRowData {
  no?: number;
  tanggal: string;
  bankSyariahIndonesia: number;
  bprsAmanahUmmah: number;
  tokopedia: number;
  bankAmanahUmmahFormulir: number;
  bankAceh: number;
  bankCentralAsia: number;
  btnSyariah: number;
  kasirBaskUika: number;
  bankMuamalat: number;
  bankNagari: number;
  ovo: number;
  shopee: number;
  mpnG3: number;
  total: number;
  // compatibility:
  channel?: string;
  akunBank?: string;
  jumlahTransaksi?: number;
  totalPembayaran?: number;
  persentase?: number;
}

export interface PivotPembayaranRowData {
  no: number;
  namaMahasiswa: string;
  totalNominal: number;
  // compatibility:
  pivotKey?: string;
  suksesCount?: number;
  batalCount?: number;
  totalCount?: number;
  suksesNominal?: number;
  batalNominal?: number;
  persentaseSukses?: number;
}

export const CHANNEL_PER_TANGGAL_COLS: {
  key: keyof DistribusiPembayaranPerTanggalRowData;
  label: string;
}[] = [
  { key: "bankSyariahIndonesia", label: "Bank Syariah Indonesia" },
  { key: "bprsAmanahUmmah", label: "BPRS Amanah Ummah" },
  { key: "tokopedia", label: "Tokopedia" },
  { key: "bankAmanahUmmahFormulir", label: "Bank Amanah Ummah Formulir" },
  { key: "bankAceh", label: "Bank Aceh" },
  { key: "bankCentralAsia", label: "Bank Central Asia" },
  { key: "btnSyariah", label: "BTN Syariah" },
  { key: "kasirBaskUika", label: "Kasir BASK UIKA" },
  { key: "bankMuamalat", label: "Bank Muamalat" },
  { key: "bankNagari", label: "Bank Nagari" },
  { key: "ovo", label: "OVO" },
  { key: "shopee", label: "Shopee" },
  { key: "mpnG3", label: "MPN G3" },
];

function buildKopHtml(useKop: boolean, logoUrl: string): string {
  if (!useKop) return "";
  return `
    <div class="kop-header">
      <div class="kop-logo-wrap">
        <img src="${logoUrl}" alt="Logo UIKA" class="kop-logo" />
      </div>
      <div class="kop-text">
        <h2>UNIVERSITAS IBN KHALDUN BOGOR</h2>
        <p>Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor</p>
        <p>Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884</p>
      </div>
      <div></div>
    </div>
    <div class="double-line"></div>
  `;
}

function currRowTotal(row: DistribusiPembayaranPerTanggalRowData): number {
  return CHANNEL_PER_TANGGAL_COLS.reduce(
    (acc, col) => acc + (Number(row[col.key]) || 0),
    0
  );
}

// 1. Generate HTML Distribusi Pembayaran Per Tanggal (matching image-21)
export function generateDistribusiPembayaranPerTanggalHtml(params: {
  useKop: boolean;
  unitKerja: string;
  metodePembayaran: string;
  tglAwal: string;
  tglAkhir: string;
  data: DistribusiPembayaranPerTanggalRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const { useKop, unitKerja, tglAwal, tglAkhir, data } = params;

  const colTotals = CHANNEL_PER_TANGGAL_COLS.map((col) =>
    data.reduce((acc, curr) => acc + (Number(curr[col.key]) || 0), 0)
  );
  const grandTotal = data.reduce(
    (acc, curr) =>
      acc + (curr.total || curr.totalPembayaran || currRowTotal(curr)),
    0
  );
  const logoUrl = getLogoAbsoluteUrl();

  return `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>Distribusi Pembayaran Pembayaran Per Tanggal</title>
      <style>
        ${COMMON_REPORT_HTML_CSS}
        table.data-table { font-size: 10px; }
        table.data-table th, table.data-table td { padding: 5px 6px; }
      </style>
    </head>
    <body>
      <div class="top-bar no-print">
        <h1 class="top-bar-title">Distribusi Pembayaran Pembayaran Per Tanggal</h1>
        <div class="top-bar-actions">
          <button type="button" class="btn-print" onclick="window.print()">
            ${PRINT_ICON_SVG}
            <span>Cetak</span>
          </button>
        </div>
      </div>

      <div class="sheet">
        ${buildKopHtml(useKop, logoUrl)}

        <div class="report-title">DISTRIBUSI PEMBAYARAN PEMBAYARAN PER TANGGAL</div>

        <table class="info-grid">
          <tr>
            <td class="info-label">Nama Unit</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${unitKerja || "Universitas Ibn Khaldun"}</td>
            <td class="info-label">Tanggal Pembayaran</td>
            <td class="info-colon">:</td>
            <td class="info-val">${tglAwal || "-"} s.d. ${tglAkhir || "-"}</td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th>Tanggal</th>
              ${CHANNEL_PER_TANGGAL_COLS.map((c) => `<th>${c.label}</th>`).join("")}
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${
              data.length > 0
                ? data
                    .map(
                      (row) => `
                <tr>
                  <td style="white-space: nowrap;">${row.tanggal}</td>
                  ${CHANNEL_PER_TANGGAL_COLS.map((c) => {
                    const v = Number(row[c.key]) || 0;
                    return `<td class="text-right" style="white-space: nowrap;">${v > 0 ? formatPlainInteger(v) : ""}</td>`;
                  }).join("")}
                  <td class="text-right font-bold" style="white-space: nowrap;">${formatPlainInteger(row.total || row.totalPembayaran || currRowTotal(row))}</td>
                </tr>
              `
                    )
                    .join("")
                : `<tr><td colspan="${CHANNEL_PER_TANGGAL_COLS.length + 2}" class="text-center font-bold">Data Distribusi Pembayaran Per Tanggal tidak ditemukan</td></tr>`
            }
          </tbody>
          ${
            data.length > 0
              ? `
            <tfoot>
              <tr>
                <td class="text-center">TOTAL</td>
                ${colTotals.map((t) => `<td class="text-right" style="white-space: nowrap;">${formatPlainInteger(t)}</td>`).join("")}
                <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(grandTotal)}</td>
              </tr>
            </tfoot>
          `
              : ""
          }
        </table>
      </div>
    </body>
    </html>
  `;
}

// 2. Generate HTML Pivot Pembayaran (3 Kolom matching image-22)
export function generatePivotPembayaranHtml(params: {
  useKop: boolean;
  unitKerja: string;
  metodePembayaran: string;
  tglAwal: string;
  tglAkhir: string;
  kolomPivot?: string;
  data: PivotPembayaranRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const { useKop, unitKerja, tglAwal, tglAkhir, kolomPivot, data } = params;

  const grandTotalNominal = data.reduce(
    (acc, curr) => acc + (curr.totalNominal || 0),
    0
  );
  const pivotHeader =
    !kolomPivot || kolomPivot.startsWith("--") ? "Angkatan" : kolomPivot;
  const logoUrl = getLogoAbsoluteUrl();

  return `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>Distribusi Pembayaran</title>
      <style>${COMMON_REPORT_HTML_CSS}</style>
    </head>
    <body>
      <div class="top-bar no-print">
        <h1 class="top-bar-title">Distribusi Pembayaran</h1>
        <div class="top-bar-actions">
          <button type="button" class="btn-print" onclick="window.print()">
            ${PRINT_ICON_SVG}
            <span>Cetak</span>
          </button>
        </div>
      </div>

      <div class="sheet">
        ${buildKopHtml(useKop, logoUrl)}

        <div class="report-title">DISTRIBUSI PEMBAYARAN</div>

        <table class="info-grid">
          <tr>
            <td class="info-label">Nama Unit</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${unitKerja || "Universitas Ibn Khaldun"}</td>
            <td class="info-label">Tanggal Pembayaran</td>
            <td class="info-colon">:</td>
            <td class="info-val">${tglAwal || "-"} s.d. ${tglAkhir || "-"}</td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 52px;">No.</th>
              <th>${pivotHeader}</th>
              <th style="width: 210px;">Total Nominal</th>
            </tr>
          </thead>
          <tbody>
            ${
              data.length > 0
                ? data
                    .map(
                      (row) => `
                <tr>
                  <td>${row.no}</td>
                  <td>${row.namaMahasiswa || row.pivotKey || "-"}</td>
                  <td class="text-right font-bold" style="white-space: nowrap;">${formatPlainInteger(row.totalNominal || 0)}</td>
                </tr>
              `
                    )
                    .join("")
                : `<tr><td colspan="3" class="text-center font-bold">Data Distribusi Pembayaran tidak ditemukan</td></tr>`
            }
          </tbody>
          ${
            data.length > 0
              ? `
            <tfoot>
              <tr>
                <td colspan="2" class="text-center">TOTAL</td>
                <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(grandTotalNominal)}</td>
              </tr>
            </tfoot>
          `
              : ""
          }
        </table>
      </div>
    </body>
    </html>
  `;
}
