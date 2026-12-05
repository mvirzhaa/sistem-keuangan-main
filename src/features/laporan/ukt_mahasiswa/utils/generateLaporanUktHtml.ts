import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  formatRupiahSheet,
  formatTodayBogor,
  getLogoAbsoluteUrl,
} from "../../tagihan/utils/reportPrintHelper";

export interface LaporanPenerimaUktRowData {
  no: number;
  nim: string;
  nama: string;
  prodi: string;
  kelompokUkt: string;
  nominalUkt: number;
  valid: string;
  // compatibility:
  tarifNominal?: number;
  status?: string;
  jalurPendaftaran?: string;
  sistemKuliah?: string;
}

export interface LaporanTarifUktRowData {
  no: number;
  prodi: string;
  gelombang: string;
  jalurPendaftaran: string;
  sistemKuliah: string;
  kelompokUkt: string;
  nominalTarif: number;
  kuota: number | string;
  // compatibility:
  besaranTarif?: number;
}

export interface LaporanTarifTagihanRowData {
  no: number;
  prodi: string;
  gelombang: string;
  jalurPendaftaran: string;
  sistemKuliah: string;
  jenisAkun: string;
  nominalTarif: number;
  jmlCicilan: number | string;
  semester: string;
  // compatibility:
  jenisTagihan?: string;
  frekuensi?: string;
  besaranTarif?: number;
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

function buildSignatureHtml(): string {
  return `
    <div class="signature-date">
      <div style="display: inline-block; text-align: center;">
        <div>${formatTodayBogor()}</div>
        <div style="margin-top: 4px;">Universitas Ibn Khaldun</div>
      </div>
    </div>
  `;
}

// 1. Generate HTML Laporan Penerima UKT (matching image-23)
export function generateLaporanPenerimaUktHtml(params: {
  useKop: boolean;
  tahunAkademik: string;
  programStudi: string;
  kelompokUkt: string;
  sistemKuliah: string;
  jalurPendaftaran: string;
  gelombang: string;
  penerima: string;
  data: LaporanPenerimaUktRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const {
    useKop,
    tahunAkademik,
    programStudi,
    kelompokUkt,
    sistemKuliah,
    jalurPendaftaran,
    gelombang,
    data,
  } = params;

  const barTitle = `UKT Mahasiswa Periode Masuk ${tahunAkademik || "-"}`;
  const ptLabel =
    !programStudi || programStudi.startsWith("--")
      ? "Universitas Ibn Khaldun"
      : programStudi;
  const kelompokLabel =
    !kelompokUkt || kelompokUkt.startsWith("--")
      ? "Semua Kelompok UKT"
      : kelompokUkt;
  const sistemLabel =
    !sistemKuliah || sistemKuliah.startsWith("--")
      ? "Semua Sistem Kuliah"
      : sistemKuliah;
  const jalurLabel =
    !jalurPendaftaran || jalurPendaftaran.startsWith("--")
      ? "Semua Jalur Pendaftaran"
      : jalurPendaftaran;
  const gelombangLabel =
    !gelombang || gelombang.startsWith("--") ? "Semua Gelombang" : gelombang;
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
            <td class="info-label">Perguruan Tinggi</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${ptLabel}</td>
            <td class="info-label">Kelompok UKT</td>
            <td class="info-colon">:</td>
            <td class="info-val">${kelompokLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Sistem Kuliah</td>
            <td class="info-colon">:</td>
            <td class="info-val">${sistemLabel}</td>
            <td class="info-label">Jalur Pendaftaran</td>
            <td class="info-colon">:</td>
            <td class="info-val">${jalurLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Gelombang</td>
            <td class="info-colon">:</td>
            <td class="info-val">${gelombangLabel}</td>
            <td colspan="3"></td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 44px;">No.</th>
              <th>NIM</th>
              <th>Nama</th>
              <th>Program Studi</th>
              <th>Kelompok UKT</th>
              <th>Nominal UKT</th>
              <th style="width: 80px;">Valid?</th>
            </tr>
          </thead>
          <tbody>
            ${
              data.length > 0
                ? data
                    .map((row) => {
                      const isValid =
                        (row.valid || row.status) === "Ya" ||
                        (row.valid || row.status) === "Valid" ||
                        row.status === "Lunas" ||
                        row.status === "Aktif";
                      return `
                <tr>
                  <td class="text-right">${row.no}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.nim}</td>
                  <td>${row.nama}</td>
                  <td>${row.prodi}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.kelompokUkt}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.nominalUkt || row.tarifNominal || 0)}</td>
                  <td class="text-center">${isValid ? '<span class="icon-check">&#10004;</span>' : '<span class="icon-cross">&#10006;</span>'}</td>
                </tr>
              `;
                    })
                    .join("")
                : `<tr><td colspan="7" class="text-center">Data tidak ditemukan</td></tr>`
            }
          </tbody>
        </table>

        ${buildSignatureHtml()}
      </div>
    </body>
    </html>
  `;
}

// 2. Generate HTML Laporan Tarif UKT (matching image-24)
export function generateLaporanTarifUktHtml(params: {
  useKop: boolean;
  tahunAkademik: string;
  programStudi: string;
  kelompokUkt: string;
  sistemKuliah: string;
  jalurPendaftaran: string;
  gelombang: string;
  data: LaporanTarifUktRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const {
    useKop,
    tahunAkademik,
    programStudi,
    kelompokUkt,
    sistemKuliah,
    jalurPendaftaran,
    gelombang,
    data,
  } = params;

  const barTitle = `Tarif UKT Periode Masuk ${tahunAkademik || "-"}`;
  const ptLabel =
    !programStudi || programStudi.startsWith("--")
      ? "Universitas Ibn Khaldun"
      : programStudi;
  const kelompokLabel =
    !kelompokUkt || kelompokUkt.startsWith("--")
      ? "Semua Kelompok UKT"
      : kelompokUkt;
  const sistemLabel =
    !sistemKuliah || sistemKuliah.startsWith("--")
      ? "Semua Sistem Kuliah"
      : sistemKuliah;
  const jalurLabel =
    !jalurPendaftaran || jalurPendaftaran.startsWith("--")
      ? "Semua Jalur Pendaftaran"
      : jalurPendaftaran;
  const gelombangLabel =
    !gelombang || gelombang.startsWith("--") ? "Semua Gelombang" : gelombang;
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
            <td class="info-label">Perguruan Tinggi</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${ptLabel}</td>
            <td class="info-label">Kelompok UKT</td>
            <td class="info-colon">:</td>
            <td class="info-val">${kelompokLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Sistem Kuliah</td>
            <td class="info-colon">:</td>
            <td class="info-val">${sistemLabel}</td>
            <td class="info-label">Jalur Pendaftaran</td>
            <td class="info-colon">:</td>
            <td class="info-val">${jalurLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Gelombang</td>
            <td class="info-colon">:</td>
            <td class="info-val">${gelombangLabel}</td>
            <td colspan="3"></td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 44px;">No.</th>
              <th>Program Studi</th>
              <th>Gelombang</th>
              <th>Jalur Pendaftaran</th>
              <th>Sistem Kuliah</th>
              <th>Kelompok UKT</th>
              <th>Nominal Tarif</th>
              <th style="width: 72px;">kuota</th>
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
                  <td>${row.prodi}</td>
                  <td>${row.gelombang}</td>
                  <td>${row.jalurPendaftaran}</td>
                  <td>${row.sistemKuliah}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.kelompokUkt}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.nominalTarif || row.besaranTarif || 0)}</td>
                  <td class="text-center">${row.kuota ?? ""}</td>
                </tr>
              `
                    )
                    .join("")
                : `<tr><td colspan="8" class="text-center">Data tidak ditemukan</td></tr>`
            }
          </tbody>
        </table>

        ${buildSignatureHtml()}
      </div>
    </body>
    </html>
  `;
}

// 3. Generate HTML Laporan Tarif Tagihan (matching image-25 & image-26)
export function generateLaporanTarifTagihanHtml(params: {
  useKop: boolean;
  tahunAkademik: string;
  programStudi: string;
  sistemKuliah: string;
  jalurPendaftaran: string;
  gelombang: string;
  jenisTagihan?: string;
  data: LaporanTarifTagihanRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const {
    useKop,
    tahunAkademik,
    programStudi,
    sistemKuliah,
    jalurPendaftaran,
    gelombang,
    jenisTagihan,
    data,
  } = params;

  const barTitle = `Tarif Tagihan Periode Masuk ${tahunAkademik || "-"}`;
  const ptLabel =
    !programStudi || programStudi.startsWith("--")
      ? "Universitas Ibn Khaldun"
      : programStudi;
  const sistemLabel =
    !sistemKuliah || sistemKuliah.startsWith("--")
      ? "Semua Sistem Kuliah"
      : sistemKuliah;
  const jalurLabel =
    !jalurPendaftaran || jalurPendaftaran.startsWith("--")
      ? "Semua Jalur Pendaftaran"
      : jalurPendaftaran;
  const gelombangLabel =
    !gelombang || gelombang.startsWith("--") ? "Semua Gelombang" : gelombang;
  const jenisLabel =
    !jenisTagihan || jenisTagihan.startsWith("--")
      ? "Semua Jenis Tagihan"
      : jenisTagihan;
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
            <td class="info-label">Perguruan Tinggi</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${ptLabel}</td>
            <td class="info-label">Sistem Kuliah</td>
            <td class="info-colon">:</td>
            <td class="info-val">${sistemLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Jalur Pendaftaran</td>
            <td class="info-colon">:</td>
            <td class="info-val">${jalurLabel}</td>
            <td class="info-label">Gelombang</td>
            <td class="info-colon">:</td>
            <td class="info-val">${gelombangLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Jenis Tagihan</td>
            <td class="info-colon">:</td>
            <td class="info-val">${jenisLabel}</td>
            <td colspan="3"></td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 44px;">No.</th>
              <th>Program Studi</th>
              <th>Gelombang</th>
              <th>Jalur Pendaftaran</th>
              <th>Sistem Kuliah</th>
              <th>Jenis Akun</th>
              <th>Nominal Tarif</th>
              <th>Jml. Cicilan</th>
              <th>Semester</th>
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
                  <td>${row.prodi}</td>
                  <td>${row.gelombang}</td>
                  <td>${row.jalurPendaftaran}</td>
                  <td>${row.sistemKuliah}</td>
                  <td style="white-space: nowrap;">${row.jenisAkun || row.jenisTagihan || "-"}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.nominalTarif || row.besaranTarif || 0)}</td>
                  <td class="text-center">${row.jmlCicilan ?? 1}</td>
                  <td class="text-center">${row.semester && row.semester !== "-" ? row.semester : ""}</td>
                </tr>
              `
                    )
                    .join("")
                : `<tr><td colspan="9" class="text-center">Data tidak ditemukan</td></tr>`
            }
          </tbody>
        </table>

        ${buildSignatureHtml()}
      </div>
    </body>
    </html>
  `;
}
