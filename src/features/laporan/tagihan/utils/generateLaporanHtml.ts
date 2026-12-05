import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  getLogoAbsoluteUrl,
} from "./reportPrintHelper";

export interface ReportRowData {
  no: number;
  kodeTagihan: string;
  nim: string;
  nama: string;
  prodi: string;
  periode: string;
  jenisTagihan: string;
  cicilan: string;
  bulan: string;
  nominal: number; // Tagihan
  denda: number;
  potongan: number;
  bayar: number; // Pembayaran
  status: string; // Lunas?
  sisa: number; // Sisa Tagihan
  suspend: string; // Suspend?
}

export interface GenerateLaporanHtmlParams {
  useKop: boolean;
  selectedPenerima: string;
  selectedPeriods: string[];
  selectedStatus: string;
  selectedProdi: string;
  selectedJenisTagihan: string;
  reportData: ReportRowData[];
  formatRupiah: (num: number) => string;
}

export function generateLaporanHtml(params: GenerateLaporanHtmlParams): string {
  const {
    useKop,
    selectedPenerima,
    selectedPeriods,
    selectedProdi,
    selectedJenisTagihan,
    reportData,
    formatRupiah,
  } = params;

  const periodeLabel =
    selectedPeriods.length > 0 ? selectedPeriods.join(", ") : "Semua Periode";
  const barTitle = `Tagihan ${selectedPenerima} Periode ${periodeLabel}`;
  const unitKerjaLabel =
    !selectedProdi ||
    selectedProdi === "Universitas Ibn Khaldun" ||
    selectedProdi.startsWith("--")
      ? "Semua Unit"
      : selectedProdi;
  const jenisTagihanLabel =
    !selectedJenisTagihan || selectedJenisTagihan.startsWith("--")
      ? "Semua Jenis Tagihan"
      : selectedJenisTagihan;

  const totalNominal = reportData.reduce((acc, r) => acc + r.nominal, 0);
  const totalDenda = reportData.reduce((acc, r) => acc + r.denda, 0);
  const totalPotongan = reportData.reduce((acc, r) => acc + r.potongan, 0);
  const totalBayar = reportData.reduce((acc, r) => acc + r.bayar, 0);
  const totalSisa = reportData.reduce((acc, r) => acc + r.sisa, 0);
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

        <div class="report-title">
          TAGIHAN ${selectedPenerima.toUpperCase()} PERIODE ${periodeLabel.toUpperCase()}
        </div>

        <table class="info-grid">
          <tr>
            <td class="info-label">Unit Kerja</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${unitKerjaLabel}</td>
            <td class="info-label">Jenis Tagihan</td>
            <td class="info-colon">:</td>
            <td class="info-val">${jenisTagihanLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Penerima</td>
            <td class="info-colon">:</td>
            <td class="info-val" colspan="4">${selectedPenerima}</td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th width="36">No.</th>
              <th>Kode Tagihan</th>
              <th>NIM</th>
              <th>Nama</th>
              <th>Program Studi</th>
              <th>Periode</th>
              <th>Jenis Tagihan</th>
              <th>Cicilan</th>
              <th>Bulan</th>
              <th>Tagihan</th>
              <th>Denda</th>
              <th>Potongan</th>
              <th>Pembayaran</th>
              <th>Lunas?</th>
              <th>Sisa Tagihan</th>
              <th>Suspend?</th>
            </tr>
          </thead>
          <tbody>
            ${
              reportData.length === 0
                ? `<tr><td colspan="16" class="text-center font-bold">Data Tagihan tidak ditemukan</td></tr>`
                : reportData
                    .map((row) => {
                      const isLunas =
                        row.status === "Lunas" || row.status === "Ya";
                      const isSuspended =
                        row.suspend === "Ya" ||
                        row.suspend === "Suspended" ||
                        row.suspend === "true";
                      const bulanText =
                        row.bulan && row.bulan !== "-" ? row.bulan : "";
                      return `
                <tr>
                  <td class="text-center">${row.no}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.kodeTagihan}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.nim}</td>
                  <td>${row.nama}</td>
                  <td>${row.prodi}</td>
                  <td class="text-center">${row.periode}</td>
                  <td class="text-center">${row.jenisTagihan}</td>
                  <td class="text-center">${row.cicilan}</td>
                  <td class="text-center">${bulanText}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.nominal)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.denda)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.potongan)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.bayar)}</td>
                  <td class="text-center">${isLunas ? '<span class="icon-check">&#10004;</span>' : '<span class="icon-cross">&#10006;</span>'}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.sisa)}</td>
                  <td class="text-center">${isSuspended ? '<span class="icon-check">&#10004;</span>' : '<span class="icon-cross">&#10006;</span>'}</td>
                </tr>
              `;
                    })
                    .join("")
            }
          </tbody>
          ${
            reportData.length > 0
              ? `
          <tfoot>
            <tr>
              <td colspan="9" class="text-center">TOTAL</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalNominal)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalDenda)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalPotongan)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalBayar)}</td>
              <td class="text-center"><span class="icon-check">&#10004;</span></td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalSisa)}</td>
              <td class="text-center"><span class="icon-cross">&#10006;</span></td>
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
