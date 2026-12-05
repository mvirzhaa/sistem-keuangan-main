import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  getLogoAbsoluteUrl,
} from "./reportPrintHelper";

export interface PerwalianRowData {
  no: number;
  nim: string;
  nama: string;
  prodi: string;
  periodeSemester: string; // Periode / Semester
  statusSemester: string;
  sks: number;
  jenisTagihan: string;
  idTagihan: string;
  bulanTagihan: string;
  nominalTagihan: number;
  denda: number;
  potongan: number;
  totalTagihan: number;
  totalBayar: number;
  sisaTagihan: number;
  status: string;
}

export interface GenerateTagihanPerwalianHtmlParams {
  useKop: boolean;
  periodePerwalian: string;
  selectedProdi: string;
  angkatan: string;
  statusSemester: string;
  statusTagihan: string;
  jenisTagihan: string;
  tahunTagihan?: string;
  bulanTagihan?: string;
  tampilkanKontak?: boolean;
  tampilkanDenda?: string;
  reportData: PerwalianRowData[];
  formatRupiah: (num: number) => string;
}

export function generateTagihanPerwalianHtml(
  params: GenerateTagihanPerwalianHtmlParams,
): string {
  const {
    useKop,
    periodePerwalian,
    selectedProdi,
    statusSemester,
    jenisTagihan,
    tahunTagihan,
    bulanTagihan,
    reportData,
    formatRupiah,
  } = params;

  const barTitle = "Laporan Daftar Tagihan Perwalian";
  const periodeLabel = periodePerwalian || "Semua Periode";
  const statusSmtLabel = statusSemester || "Semua Status";
  const jenisLabel = jenisTagihan || "Semua Jenis Tagihan";
  const tahunLabel =
    !tahunTagihan || tahunTagihan.startsWith("--") ? "-" : tahunTagihan;
  const bulanLabel =
    !bulanTagihan || bulanTagihan.startsWith("--") ? "-" : bulanTagihan;
  const unitLabel = selectedProdi || "Universitas Ibn Khaldun";

  const totalNominal = reportData.reduce(
    (acc, curr) => acc + curr.nominalTagihan,
    0,
  );
  const totalDenda = reportData.reduce((acc, curr) => acc + curr.denda, 0);
  const totalPotongan = reportData.reduce(
    (acc, curr) => acc + curr.potongan,
    0,
  );
  const totalTagihan = reportData.reduce(
    (acc, curr) => acc + curr.totalTagihan,
    0,
  );
  const totalBayar = reportData.reduce((acc, curr) => acc + curr.totalBayar, 0);
  const totalSisa = reportData.reduce((acc, curr) => acc + curr.sisaTagihan, 0);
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

        ${
          reportData.length === 0
            ? `<div class="empty-banner">Tidak ada data yang ditemukan</div>`
            : ""
        }

        <div class="report-title">LAPORAN DAFTAR TAGIHAN PERWALIAN</div>
        <div class="double-line"></div>

        <table class="info-grid">
          <tr>
            <td class="info-label">Periode</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${periodeLabel}</td>
            <td class="info-label">Unit Kerja</td>
            <td class="info-colon">:</td>
            <td class="info-val">${unitLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Status Semester</td>
            <td class="info-colon">:</td>
            <td class="info-val">${statusSmtLabel}</td>
            <td class="info-label">Jenis Tagihan</td>
            <td class="info-colon">:</td>
            <td class="info-val">${jenisLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Tahun</td>
            <td class="info-colon">:</td>
            <td class="info-val">${tahunLabel}</td>
            <td class="info-label">Bulan</td>
            <td class="info-colon">:</td>
            <td class="info-val">${bulanLabel}</td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>NIM</th>
              <th>Nama</th>
              <th>Program Studi</th>
              <th>Periode / Semester</th>
              <th>Status Semester</th>
              <th>SKS</th>
              <th>Jenis Tagihan</th>
              <th>ID Tagihan</th>
              <th>Bulan Tagihan</th>
              <th>Nominal Tagihan</th>
              <th>Denda</th>
              <th>Potongan</th>
              <th>Total Tagihan</th>
              <th>Total Bayar</th>
              <th>Sisa Tagihan</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${
              reportData.length === 0
                ? `<tr><td colspan="17" class="text-center font-bold">Data Tagihan Mahasiswa tidak ditemukan</td></tr>`
                : reportData
                    .map(
                      (row) => `
              <tr>
                <td class="text-center">${row.no}</td>
                <td class="text-center" style="white-space: nowrap;">${row.nim}</td>
                <td>${row.nama}</td>
                <td>${row.prodi}</td>
                <td class="text-center">${row.periodeSemester}</td>
                <td class="text-center">${row.statusSemester}</td>
                <td class="text-center">${row.sks}</td>
                <td>${row.jenisTagihan}</td>
                <td class="text-center" style="white-space: nowrap;">${row.idTagihan}</td>
                <td class="text-center">${row.bulanTagihan}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.nominalTagihan)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.denda)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.potongan)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.totalTagihan)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.totalBayar)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiah(row.sisaTagihan)}</td>
                <td class="text-center">${row.status}</td>
              </tr>
            `,
                    )
                    .join("")
            }
          </tbody>
          ${
            reportData.length > 0
              ? `
          <tfoot>
            <tr>
              <td colspan="10" class="text-center">TOTAL</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalNominal)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalDenda)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalPotongan)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalTagihan)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalBayar)}</td>
              <td class="text-right" style="white-space: nowrap;">${formatRupiah(totalSisa)}</td>
              <td></td>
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
