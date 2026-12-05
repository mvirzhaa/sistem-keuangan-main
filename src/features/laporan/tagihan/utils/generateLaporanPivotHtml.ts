import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  formatPlainInteger,
  getLogoAbsoluteUrl,
} from "./reportPrintHelper";

export interface PivotRowData {
  no: number;
  namaMahasiswa: string;
  jumlahTagihan: number;
  nominalTagihan: number;
  denda: number;
  potongan: number; // Potongan / Beasiswa
  totalTagihan: number;
  nominalBayar: number;
  sisaTagihan: number;
}

export interface GenerateLaporanPivotHtmlParams {
  useKop: boolean;
  periodeTagihan: string[];
  unitKerja: string;
  jenisTagihan: string;
  tglCutOff: string;
  penerima: string;
  kolomPivot: string;
  pivotData: PivotRowData[];
  formatRupiah: (num: number) => string;
}

export function generateLaporanPivotHtml(
  params: GenerateLaporanPivotHtmlParams,
): string {
  const { useKop, unitKerja, kolomPivot, pivotData } = params;

  const barTitle = "Distribusi Tagihan";
  const pivotHeader = kolomPivot || "Angkatan";
  const unitLabel = unitKerja || "Universitas Ibn Khaldun";

  const totalJumlahTagihan = pivotData.reduce(
    (acc, curr) => acc + curr.jumlahTagihan,
    0,
  );
  const totalNominalTagihan = pivotData.reduce(
    (acc, curr) => acc + curr.nominalTagihan,
    0,
  );
  const totalDenda = pivotData.reduce((acc, curr) => acc + curr.denda, 0);
  const totalPotongan = pivotData.reduce((acc, curr) => acc + curr.potongan, 0);
  const totalTagihan = pivotData.reduce(
    (acc, curr) => acc + curr.totalTagihan,
    0,
  );
  const totalNominalBayar = pivotData.reduce(
    (acc, curr) => acc + curr.nominalBayar,
    0,
  );
  const totalSisaTagihan = pivotData.reduce(
    (acc, curr) => acc + curr.sisaTagihan,
    0,
  );
  const logoUrl = getLogoAbsoluteUrl();

  return `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>${barTitle}</title>
      <style>${COMMON_REPORT_HTML_CSS}</style>
    </head>
    <body>
      <div class="top-bar no-print">
        <h1 class="top-bar-title">${barTitle}</h1>
        <div class="top-bar-actions">
          <button type="button" class="btn-print" onclick="window.print()">
            ${PRINT_ICON_SVG}
            <span>Cetak</span>
          </button>
        </div>
      </div>

      <div class="sheet">
        ${
          useKop
            ? `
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
        `
            : ""
        }

        <div class="report-title">DISTRIBUSI TAGIHAN</div>

        <table class="info-grid">
          <tr>
            <td class="info-label">Nama Unit</td>
            <td class="info-colon">:</td>
            <td class="info-val">${unitLabel}</td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th width="42">No.</th>
              <th>${pivotHeader}</th>
              <th>Jumlah Tagihan</th>
              <th>Nominal Tagihan</th>
              <th>Denda</th>
              <th>Potongan / Beasiswa</th>
              <th>Total Tagihan</th>
              <th>Nominal Bayar</th>
              <th>Sisa Tagihan</th>
            </tr>
          </thead>
          <tbody>
            ${
              pivotData.length === 0
                ? `<tr><td colspan="9" class="text-center font-bold">Data Distribusi Tagihan tidak ditemukan</td></tr>`
                : pivotData
                    .map(
                      (row) => `
              <tr>
                <td class="text-left">${row.no}</td>
                <td class="text-left">${row.namaMahasiswa}</td>
                <td class="text-right font-bold" style="white-space: nowrap;">${formatPlainInteger(row.jumlahTagihan)}</td>
                <td class="text-right font-bold" style="white-space: nowrap;">${formatPlainInteger(row.nominalTagihan)}</td>
                <td class="text-right font-bold" style="white-space: nowrap;">${formatPlainInteger(row.denda)}</td>
                <td class="text-right font-bold" style="white-space: nowrap;">${formatPlainInteger(row.potongan)}</td>
                <td class="text-right font-bold" style="white-space: nowrap;">${formatPlainInteger(row.totalTagihan)}</td>
                <td class="text-right font-bold" style="white-space: nowrap;">${formatPlainInteger(row.nominalBayar)}</td>
                <td class="text-right font-bold" style="white-space: nowrap;">${formatPlainInteger(row.sisaTagihan)}</td>
              </tr>
            `,
                    )
                    .join("")
            }
          </tbody>
          ${
            pivotData.length > 0
              ? `
          <tfoot>
            <tr>
              <td colspan="2" class="text-center">TOTAL</td>
              <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(totalJumlahTagihan)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(totalNominalTagihan)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(totalDenda)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(totalPotongan)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(totalTagihan)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(totalNominalBayar)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(totalSisaTagihan)}</td>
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
