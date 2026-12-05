import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  formatRupiahSheet,
  formatTodayBogor,
  getLogoAbsoluteUrl,
} from "../../tagihan/utils/reportPrintHelper";

export interface PembayaranRowData {
  no: number;
  kodePembayaran: string;
  nim: string; // NIM / Kode Pendaftar
  nama: string;
  prodi: string;
  periode: string;
  metodePembayaran: string;
  channel: string;
  tanggalBayar: string; // Tanggal
  nominal: number;
  status: string; // Status Pembatalan ("Tidak" / "Batal")
}

export interface GenerateLaporanPembayaranParams {
  useKop: boolean;
  selectedPeriods: string[];
  metodePembayaran: string;
  channel: string;
  tglAwal: string;
  tglAkhir: string;
  penerima: string;
  statusPembatalan: string;
  kelasKuliah?: string;
  pembayaranData: PembayaranRowData[];
  formatRupiah?: (num: number) => string;
}

export function generateLaporanPembayaranHtml(
  params: GenerateLaporanPembayaranParams
): string {
  const {
    useKop,
    selectedPeriods,
    metodePembayaran,
    channel,
    kelasKuliah,
    pembayaranData,
  } = params;

  const hasPeriods = selectedPeriods.length > 0;
  const periodeLabel = hasPeriods
    ? selectedPeriods.join(", ")
    : "Semua Periode";
  const barTitle = hasPeriods
    ? `Pembayaran Per Mahasiswa dan Per Pendaftar Periode ${periodeLabel}`
    : "Pembayaran Per Mahasiswa dan Per Pendaftar Semua Periode";

  const metodeLabel =
    !metodePembayaran || metodePembayaran.startsWith("--")
      ? "Semua Metode Pembayaran"
      : metodePembayaran;
  const channelLabel =
    !channel || channel.startsWith("--") ? "Semua Channel" : channel;
  const kelasLabel =
    !kelasKuliah || kelasKuliah.startsWith("--")
      ? "Semua Kelas Perkuliahan"
      : kelasKuliah;

  const totalNominal = pembayaranData.reduce(
    (acc, curr) =>
      acc + (curr.status === "Batal" || curr.status === "Ya" ? 0 : curr.nominal),
    0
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

        <div class="report-title">${barTitle.toUpperCase()}</div>

        <table class="info-grid">
          <tr>
            <td class="info-label">Unit Kerja</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">Semua</td>
            <td class="info-label">Metode Pembayaran</td>
            <td class="info-colon">:</td>
            <td class="info-val">${metodeLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Channel</td>
            <td class="info-colon">:</td>
            <td class="info-val">${channelLabel}</td>
            <td class="info-label">Angkatan</td>
            <td class="info-colon">:</td>
            <td class="info-val">Semua Angkatan</td>
          </tr>
          <tr>
            <td class="info-label">Kelas Mahasiswa</td>
            <td class="info-colon">:</td>
            <td class="info-val">${kelasLabel}</td>
            <td colspan="3"></td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 36px;">No.</th>
              <th>Kode Pembayaran</th>
              <th>NIM / Kode Pendaftar</th>
              <th>Nama</th>
              <th>Program Studi</th>
              <th>Periode</th>
              <th>Metode Pembayaran</th>
              <th>Channel</th>
              <th>Tanggal</th>
              <th>Nominal</th>
              <th>Status Pembatalan</th>
            </tr>
          </thead>
          <tbody>
            ${
              pembayaranData.length > 0
                ? pembayaranData
                    .map((row) => {
                      const statusText =
                        row.status === "Batal" || row.status === "Ya"
                          ? "YA"
                          : "TIDAK";
                      return `
                <tr>
                  <td class="text-center">${row.no}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.kodePembayaran}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.nim}</td>
                  <td>${row.nama}</td>
                  <td>${row.prodi}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.periode}</td>
                  <td class="text-center">${row.metodePembayaran}</td>
                  <td class="text-center">${row.channel}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.tanggalBayar}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.nominal)}</td>
                  <td class="text-center" style="white-space: nowrap;">${statusText}</td>
                </tr>
              `;
                    })
                    .join("")
                : `<tr><td colspan="11" class="text-center font-bold">Data Pembayaran tidak ditemukan</td></tr>`
            }
          </tbody>
          ${
            pembayaranData.length > 0
              ? `
            <tfoot>
              <tr>
                <td colspan="9" class="text-center">TOTAL</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(totalNominal)}</td>
                <td></td>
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
