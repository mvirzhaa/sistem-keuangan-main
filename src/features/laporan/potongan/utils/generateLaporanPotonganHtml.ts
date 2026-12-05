import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  formatRupiahSheet,
  formatTodayBogor,
  getLogoAbsoluteUrl,
} from "../../tagihan/utils/reportPrintHelper";

export interface LaporanPenerimaPotonganRowData {
  no: number;
  nim: string;
  nama: string;
  prodi: string;
  sumber: string;
  potongan: string;
  nominal: number;
  persentase: number | string;
  digunakan: number | string;
  // compatibility:
  jenisPotongan?: string;
  namaPotongan?: string;
  nominalPotongan?: number;
  status?: string;
}

export interface RekapPotonganBeasiswaRowData {
  no: number;
  namaPotongan: string;
  rekanan: string;
  periodeAwal: string;
  periodeAkhir: string;
  nominal: number;
  persentase: number | string;
  anggaran: number;
  digunakan: number | string;
  // compatibility:
  jenis?: string;
  jumlahPenerima?: number;
  totalNominal?: number;
}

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

// 1. Generate HTML Laporan Penerima Potongan (matching image-30)
export function generateLaporanPenerimaPotonganHtml(params: {
  useKop: boolean;
  tahunAkademik: string;
  programStudi: string;
  jenisPotongan: string;
  namaPotongan: string;
  penerima: string;
  data: LaporanPenerimaPotonganRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const { useKop, tahunAkademik, programStudi, namaPotongan, data } = params;

  const barTitle = `Daftar Penerima Potongan Tahun Akademik ${tahunAkademik || "-"}`;
  const ptLabel =
    !programStudi || programStudi.startsWith("--")
      ? "Universitas Ibn Khaldun"
      : programStudi;
  const namaPotonganLabel =
    !namaPotongan || namaPotongan.startsWith("--")
      ? "Semua Potongan"
      : namaPotongan;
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
        ${buildKopHtml(useKop, logoUrl)}

        ${
          data.length === 0
            ? `<div class="empty-banner">Tidak ada data yang ditemukan</div>`
            : ""
        }

        <div class="report-title">
          <div>DAFTAR PENERIMA POTONGAN</div>
          <div style="margin-top: 2px;">TAHUN AKADEMIK ${(tahunAkademik || "-").toUpperCase()}</div>
        </div>

        <table class="info-grid">
          <tr>
            <td class="info-label">Perguruan Tinggi</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${ptLabel}</td>
            <td class="info-label">Nama Potongan</td>
            <td class="info-colon">:</td>
            <td class="info-val">${namaPotonganLabel}</td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 44px;">No.</th>
              <th>NIM</th>
              <th>Nama</th>
              <th>Program Studi</th>
              <th>Sumber</th>
              <th>Potongan</th>
              <th>Nominal</th>
              <th>Persentase</th>
              <th>Digunakan</th>
            </tr>
          </thead>
          <tbody>
            ${
              data.length > 0
                ? data
                    .map(
                      (row) => `
                <tr>
                  <td class="text-right">${row.no}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.nim}</td>
                  <td>${row.nama}</td>
                  <td>${row.prodi}</td>
                  <td>${row.sumber || row.jenisPotongan || "-"}</td>
                  <td>${row.potongan || row.namaPotongan || "-"}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.nominal ?? row.nominalPotongan ?? 0)}</td>
                  <td class="text-center">${row.persentase ? (typeof row.persentase === "number" ? `${row.persentase}%` : row.persentase) : "-"}</td>
                  <td class="text-right" style="white-space: nowrap;">${typeof row.digunakan === "number" ? formatRupiahSheet(row.digunakan) : row.digunakan || row.status || "-"}</td>
                </tr>
              `
                    )
                    .join("")
                : `<tr><td colspan="9" class="text-center">Data tidak ditemukan</td></tr>`
            }
          </tbody>
        </table>

        <div class="signature-date">
          <div style="display: inline-block; text-align: center;">
            <div>${formatTodayBogor()}</div>
            <div style="margin-top: 4px;">Universitas Ibn Khaldun</div>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

// 2. Generate HTML Rekap Potongan / Beasiswa (matching image-31)
export function generateRekapPotonganBeasiswaHtml(params: {
  useKop: boolean;
  jenisPotongan: string;
  rekanan: string;
  periodeAwal: string;
  periodeAkhir: string;
  data: RekapPotonganBeasiswaRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const { useKop, jenisPotongan, rekanan, periodeAwal, periodeAkhir, data } =
    params;

  const jenisLabel =
    !jenisPotongan || jenisPotongan.startsWith("--")
      ? "Potongan"
      : jenisPotongan;
  const barTitle = `Rekap ${jenisLabel}`;
  const rekananLabel =
    !rekanan || rekanan.startsWith("--") ? "Semua" : rekanan;
  const awalLabel =
    !periodeAwal || periodeAwal.startsWith("--") ? "-" : periodeAwal;
  const akhirLabel =
    !periodeAkhir || periodeAkhir.startsWith("--") ? "-" : periodeAkhir;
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
        ${buildKopHtml(useKop, logoUrl)}

        ${
          data.length === 0
            ? `<div class="empty-banner">Tidak ada data yang ditemukan</div>`
            : ""
        }

        <div class="report-title">${barTitle.toUpperCase()}</div>

        <table class="info-grid">
          <tr>
            <td class="info-label">Jenis Potongan</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${jenisLabel}</td>
            <td class="info-label">Periode Awal</td>
            <td class="info-colon">:</td>
            <td class="info-val">${awalLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Rekanan</td>
            <td class="info-colon">:</td>
            <td class="info-val">${rekananLabel}</td>
            <td class="info-label">Periode Akhir</td>
            <td class="info-colon">:</td>
            <td class="info-val">${akhirLabel}</td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 44px;">No.</th>
              <th>Nama Potongan</th>
              <th>Rekanan</th>
              <th>Periode Awal</th>
              <th>Periode Akhir</th>
              <th>Nominal</th>
              <th>Persentase</th>
              <th>Anggaran</th>
              <th>Digunakan</th>
            </tr>
          </thead>
          <tbody>
            ${
              data.length > 0
                ? data
                    .map(
                      (row) => `
                <tr>
                  <td class="text-right">${row.no}</td>
                  <td>${row.namaPotongan}</td>
                  <td>${row.rekanan}</td>
                  <td class="text-center">${row.periodeAwal || "-"}</td>
                  <td class="text-center">${row.periodeAkhir || "-"}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.nominal ?? row.totalNominal ?? 0)}</td>
                  <td class="text-center">${row.persentase ? (typeof row.persentase === "number" ? `${row.persentase}%` : row.persentase) : "-"}</td>
                  <td class="text-right" style="white-space: nowrap;">${row.anggaran ? formatRupiahSheet(row.anggaran) : "-"}</td>
                  <td class="text-right" style="white-space: nowrap;">${typeof row.digunakan === "number" ? formatRupiahSheet(row.digunakan) : row.digunakan || `${row.jumlahPenerima || 0} Orang`}</td>
                </tr>
              `
                    )
                    .join("")
                : `<tr><td colspan="9" class="text-center">Data tidak ditemukan</td></tr>`
            }
          </tbody>
        </table>
      </div>
    </body>
    </html>
  `;
}
