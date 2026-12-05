import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  getLogoAbsoluteUrl,
} from "../../tagihan/utils/reportPrintHelper";

export interface LaporanManualRowData {
  no: number;
  nim: string;
  nama: string;
  prodi: string;
  periodeMasuk: string;
  jalur: string;
  gelombang: string;
  sistemKuliah: string;
  status: string;
  statusSemester?: string;
  statusMahasiswa?: string;
  periodeAkademik?: string;
}

export function generateLaporanManualHtml(params: {
  useKop: boolean;
  namaLaporan: string;
  periodeMasuk: string;
  programStudi: string;
  gelombang: string;
  jalur: string;
  sistemKuliah: string;
  data: LaporanManualRowData[];
}): string {
  const { useKop, namaLaporan, data } = params;
  const titleLabel =
    !namaLaporan || namaLaporan.startsWith("--")
      ? "Laporan Manual"
      : namaLaporan;
  const logoUrl = getLogoAbsoluteUrl();

  return `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>${titleLabel}</title>
      <style>${COMMON_REPORT_HTML_CSS}</style>
    </head>
    <body>
      <div class="top-bar no-print">
        <h1 class="top-bar-title">${titleLabel}</h1>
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

        <div class="report-title" style="text-transform: none; font-size: 15px;">
          ${titleLabel}
        </div>

        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 36px;">No</th>
              <th>Nama</th>
              <th>Status Semester</th>
              <th>NIM</th>
              <th>Prodi</th>
              <th>Periode Masuk</th>
              <th>Gelombang</th>
              <th>Jalur Pendaftaran</th>
              <th>Sistem Kuliah</th>
              <th>Status Mahasiswa</th>
              <th>Periode Akademik</th>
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
                  <td>${row.nama}</td>
                  <td style="white-space: nowrap;">${row.statusSemester || row.status || "Aktif"}</td>
                  <td style="white-space: nowrap;">${row.nim}</td>
                  <td>${row.prodi}</td>
                  <td style="white-space: nowrap;">${row.periodeMasuk}</td>
                  <td>${row.gelombang}</td>
                  <td>${row.jalur}</td>
                  <td style="white-space: nowrap;">${row.sistemKuliah}</td>
                  <td style="white-space: nowrap;">${row.statusMahasiswa || "Aktif"}</td>
                  <td style="white-space: nowrap;">${row.periodeAkademik || "2026 Ganjil"}</td>
                </tr>
              `
                    )
                    .join("")
                : `<tr><td colspan="11" class="text-center">Data tidak ditemukan</td></tr>`
            }
          </tbody>
        </table>
      </div>
    </body>
    </html>
  `;
}
