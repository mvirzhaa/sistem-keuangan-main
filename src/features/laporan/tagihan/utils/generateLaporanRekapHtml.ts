import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  formatPlainInteger,
  formatTodayBogor,
  getLogoAbsoluteUrl,
} from "./reportPrintHelper";

export interface RekapRowData {
  no: number;
  kodeProdi: string;
  prodi: string;
  jenisTagihan: string;
  nominal: number; // Tagihan
  potongan: number;
  denda: number;
  totalTagihan: number;
  bayar: number; // Pembayaran
  sisa: number; // Sisa Tagihan
  jumlahTagihan: number; // Jumlah Tagihan
  jumlahLunas: number; // Jumlah Lunas
}

export interface GenerateLaporanRekapHtmlParams {
  useKop: boolean;
  tahunAkademik: string;
  selectedProdi: string;
  selectedJenisTagihan: string;
  tglCutOff: string;
  periodeMasuk: string;
  jalurPendaftaran: string;
  gelombang: string;
  sistemKuliah: string;
  selectedPenerima: string;
  rekapData: RekapRowData[];
  formatRupiah: (num: number) => string;
}

export function generateLaporanRekapHtml(
  params: GenerateLaporanRekapHtmlParams,
): string {
  const {
    useKop,
    tahunAkademik,
    selectedProdi,
    selectedJenisTagihan,
    selectedPenerima,
    rekapData,
    formatRupiah,
  } = params;

  const periodeLabel = tahunAkademik || "Semua Periode";
  const barTitle = `Rekap Tagihan Periode ${periodeLabel}`;
  const unitKerjaLabel =
    !selectedProdi ||
    selectedProdi === "Universitas Ibn Khaldun" ||
    selectedProdi.startsWith("--")
      ? "Semua Unit"
      : selectedProdi;
  const penerimaLabel =
    !selectedPenerima || selectedPenerima.startsWith("--")
      ? "Semua Penerima"
      : selectedPenerima;
  const jenisTagihanLabel =
    !selectedJenisTagihan || selectedJenisTagihan.startsWith("--")
      ? "Semua Jenis Tagihan"
      : selectedJenisTagihan;

  const totalNominal = rekapData.reduce((acc, curr) => acc + curr.nominal, 0);
  const totalPotongan = rekapData.reduce((acc, curr) => acc + curr.potongan, 0);
  const totalDenda = rekapData.reduce((acc, curr) => acc + curr.denda, 0);
  const totalTagihan = rekapData.reduce(
    (acc, curr) => acc + curr.totalTagihan,
    0,
  );
  const totalBayar = rekapData.reduce((acc, curr) => acc + curr.bayar, 0);
  const totalSisa = rekapData.reduce((acc, curr) => acc + curr.sisa, 0);
  const totalJumlahTagihan = rekapData.reduce(
    (acc, curr) => acc + curr.jumlahTagihan,
    0,
  );
  const totalJumlahLunas = rekapData.reduce(
    (acc, curr) => acc + curr.jumlahLunas,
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

        <div class="report-title">
          REKAP TAGIHAN PERIODE ${periodeLabel.toUpperCase()}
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
            <td class="info-val" colspan="4">${penerimaLabel}</td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th width="36">No.</th>
              <th>Kode Prodi</th>
              <th>Program Studi</th>
              <th>Jenis Tagihan</th>
              <th>Tagihan</th>
              <th>Potongan</th>
              <th>Denda</th>
              <th>Total Tagihan</th>
              <th>Pembayaran</th>
              <th>Sisa Tagihan</th>
              <th>Jumlah Tagihan</th>
              <th>Jumlah Lunas</th>
            </tr>
          </thead>
          <tbody>
            ${
              rekapData.length === 0
                ? `<tr><td colspan="12" class="text-center font-bold">Data Rekap Tagihan tidak ditemukan</td></tr>`
                : rekapData
                    .map(
                      (row) => `
              <tr>
                <td class="text-center">${row.no}</td>
                <td class="text-center">${row.kodeProdi}</td>
                <td>${row.prodi}</td>
                <td>${row.jenisTagihan}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.nominal)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.potongan)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.denda)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.totalTagihan)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.bayar)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.sisa)}</td>
                <td class="text-right">${formatPlainInteger(row.jumlahTagihan)}</td>
                <td class="text-right">${formatPlainInteger(row.jumlahLunas)}</td>
              </tr>
            `,
                    )
                    .join("")
            }
          </tbody>
          ${
            rekapData.length > 0
              ? `
          <tfoot>
            <tr>
              <td colspan="4" class="text-center">TOTAL</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalNominal)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalPotongan)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalDenda)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalTagihan)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalBayar)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalSisa)}</td>
              <td class="text-right">${formatPlainInteger(totalJumlahTagihan)}</td>
              <td class="text-right">${formatPlainInteger(totalJumlahLunas)}</td>
            </tr>
          </tfoot>
          `
              : ""
          }
        </table>

        <div class="signature-date">${formatTodayBogor()}</div>
      </div>
    </body>
    </html>
  `;
}
