import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  getLogoAbsoluteUrl,
} from "../../tagihan/utils/reportPrintHelper";

export interface LaporanMahasiswaTercekalRowData {
  no: number;
  nim: string;
  nama: string;
  prodi: string;
  aturanAkademik: string;
  alasanTercekal: string;
  tunggakan: number;
  status: string;
  email?: string;
  telepon?: string;
  periodeMasuk?: string;
  jenisTagihan?: string;
}

export interface MahasiswaTercekalGroup {
  prodi: string;
  aturanAkademik: string;
  periodeMasuk: string;
  rows: LaporanMahasiswaTercekalRowData[];
}

export function groupMahasiswaTercekal(
  data: LaporanMahasiswaTercekalRowData[],
  defaults: {
    fallbackProdi: string;
    fallbackAturan: string;
    fallbackPeriodeMasuk: string;
  }
): MahasiswaTercekalGroup[] {
  const map = new Map<string, MahasiswaTercekalGroup>();
  for (const row of data) {
    const prodi = row.prodi || defaults.fallbackProdi;
    const periodeMasuk = row.periodeMasuk || defaults.fallbackPeriodeMasuk;
    const key = `${prodi}||${periodeMasuk}`;
    if (!map.has(key)) {
      map.set(key, {
        prodi,
        aturanAkademik: row.aturanAkademik || defaults.fallbackAturan,
        periodeMasuk,
        rows: [],
      });
    }
    map.get(key)!.rows.push(row);
  }
  return Array.from(map.values());
}

export function generateLaporanMahasiswaTercekalHtml(params: {
  useKop: boolean;
  unitKerja: string;
  periodeAkademik: string;
  aturanAkademik: string;
  periodeMasuk: string;
  statusSemester: string;
  data: LaporanMahasiswaTercekalRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const {
    useKop,
    unitKerja,
    periodeAkademik,
    aturanAkademik,
    periodeMasuk,
    data,
  } = params;

  const barTitle = "Laporan Mahasiswa Tercekal Aturan Akademik";
  const cleanPeriodeMasuk =
    !periodeMasuk || periodeMasuk.startsWith("---") ? "Semua" : periodeMasuk;
  const groups = groupMahasiswaTercekal(data, {
    fallbackProdi: unitKerja || "Universitas Ibn Khaldun",
    fallbackAturan: aturanAkademik || "-",
    fallbackPeriodeMasuk: cleanPeriodeMasuk,
  });
  const logoUrl = getLogoAbsoluteUrl();

  const renderGroupHtml = (group: MahasiswaTercekalGroup) => `
    <div style="margin-bottom: 24px;">
      <table class="info-grid">
        <tr>
          <td style="width: 120px;">Program Studi</td>
          <td class="info-colon">:</td>
          <td class="info-val" style="width: 38%;">${group.prodi}</td>
          <td style="width: 120px;">Aturan Akademik</td>
          <td class="info-colon">:</td>
          <td class="info-val">${group.aturanAkademik}</td>
        </tr>
        <tr>
          <td>Periode Akademik</td>
          <td class="info-colon">:</td>
          <td class="info-val">${periodeAkademik || "-"}</td>
          <td>Periode Masuk</td>
          <td class="info-colon">:</td>
          <td class="info-val">${group.periodeMasuk}</td>
        </tr>
      </table>

      <table class="data-table">
        <thead>
          <tr>
            <th style="width: 38px;">No</th>
            <th>NIM</th>
            <th>Mahasiswa</th>
            <th>Email</th>
            <th>Telepon</th>
            <th>Jenis Tagihan</th>
          </tr>
        </thead>
        <tbody>
          ${group.rows
            .map(
              (row) => `
            <tr>
              <td class="text-right">${row.no}</td>
              <td class="text-center" style="white-space: nowrap;">${row.nim}</td>
              <td>${row.nama}</td>
              <td class="text-center" style="white-space: nowrap;">${row.email || "-"}</td>
              <td class="text-center" style="white-space: nowrap;">${row.telepon || "-"}</td>
              <td>${row.jenisTagihan || row.alasanTercekal || "Belum Lunas"}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;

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

      <div class="sheet" style="max-width: 1024px;">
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

        ${
          groups.length > 0
            ? groups.map(renderGroupHtml).join("")
            : `
          <table class="info-grid">
            <tr>
              <td style="width: 120px;">Program Studi</td>
              <td class="info-colon">:</td>
              <td class="info-val" style="width: 38%;">${unitKerja || "Universitas Ibn Khaldun"}</td>
              <td style="width: 120px;">Aturan Akademik</td>
              <td class="info-colon">:</td>
              <td class="info-val">${aturanAkademik || "-"}</td>
            </tr>
            <tr>
              <td>Periode Akademik</td>
              <td class="info-colon">:</td>
              <td class="info-val">${periodeAkademik || "-"}</td>
              <td>Periode Masuk</td>
              <td class="info-colon">:</td>
              <td class="info-val">${cleanPeriodeMasuk}</td>
            </tr>
          </table>
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 38px;">No</th>
                <th>NIM</th>
                <th>Mahasiswa</th>
                <th>Email</th>
                <th>Telepon</th>
                <th>Jenis Tagihan</th>
              </tr>
            </thead>
            <tbody>
              <tr><td colspan="6" class="text-center">Data tidak ditemukan</td></tr>
            </tbody>
          </table>
        `
        }
      </div>
    </body>
    </html>
  `;
}
