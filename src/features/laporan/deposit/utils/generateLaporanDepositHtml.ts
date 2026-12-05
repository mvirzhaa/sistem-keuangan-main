import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  formatRupiahSheet,
  formatTodayBogor,
  getLogoAbsoluteUrl,
} from "../../tagihan/utils/reportPrintHelper";

export interface LaporanDepositRowData {
  no: number;
  kodeDeposit: string;
  nim: string;
  nama: string;
  prodi: string;
  periode: string;
  metodePembayaran: string;
  keterangan: string;
  tanggal: string;
  masuk: number;
  keluar: number;
  // compatibility:
  channel?: string;
  tanggalDeposit?: string;
  nominalDeposit?: number;
  status?: string;
}

export interface LaporanRekapDepositRowData {
  no: number;
  prodi: string;
  masuk: number;
  keluar: number;
  // compatibility:
  metodePembayaran?: string;
  channel?: string;
  jumlahTransaksi?: number;
  totalDepositMasuk?: number;
  totalTerpakai?: number;
  sisaSaldo?: number;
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

// 1. Generate HTML Laporan Deposit (matching image-27 & image-28)
export function generateLaporanDepositHtml(params: {
  useKop: boolean;
  tahunAkademik: string;
  programStudi: string;
  metodePembayaran: string;
  channel: string;
  penerima: string;
  data: LaporanDepositRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const { useKop, tahunAkademik, penerima, data } = params;

  const penerimaLabel =
    !penerima || penerima.startsWith("--") ? "Mahasiswa" : penerima;
  const barTitle = `Deposit ${penerimaLabel} Periode ${tahunAkademik || "-"}`;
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

        <div class="report-title">${barTitle.toUpperCase()}</div>

        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 36px;">No.</th>
              <th>Kode Deposit</th>
              <th>NIM</th>
              <th>Nama</th>
              <th>Program Studi</th>
              <th>Periode</th>
              <th>Metode Pembayaran</th>
              <th>Keterangan</th>
              <th>Tanggal</th>
              <th>Masuk</th>
              <th>Keluar</th>
            </tr>
          </thead>
          <tbody>
            ${
              data.length > 0
                ? data
                    .map((row) => {
                      const masukVal = row.masuk ?? row.nominalDeposit ?? 0;
                      const keluarVal = row.keluar ?? 0;
                      const ket =
                        row.keterangan && row.keterangan !== "-"
                          ? row.keterangan
                          : "";
                      return `
                <tr>
                  <td class="text-right">${row.no}</td>
                  <td style="white-space: nowrap;">${row.kodeDeposit || "-"}</td>
                  <td style="white-space: nowrap;">${row.nim}</td>
                  <td>${row.nama}</td>
                  <td>${row.prodi}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.periode || "-"}</td>
                  <td>${row.metodePembayaran}</td>
                  <td style="white-space: nowrap;">${ket}</td>
                  <td class="text-center">${row.tanggal || row.tanggalDeposit || "-"}</td>
                  <td class="text-right" style="white-space: nowrap;">${masukVal > 0 ? formatRupiahSheet(masukVal) : ""}</td>
                  <td class="text-right" style="white-space: nowrap;">${keluarVal > 0 ? formatRupiahSheet(keluarVal) : ""}</td>
                </tr>
              `;
                    })
                    .join("")
                : `<tr><td colspan="11" class="text-center">Data tidak ditemukan</td></tr>`
            }
          </tbody>
        </table>

        <div class="signature-date">${formatTodayBogor()}</div>
      </div>
    </body>
    </html>
  `;
}

// 2. Generate HTML Laporan Rekap Deposit (matching image-29)
export function generateLaporanRekapDepositHtml(params: {
  useKop: boolean;
  tahunAkademik: string;
  programStudi: string;
  metodePembayaran: string;
  channel: string;
  tglAwal?: string;
  tglAkhir?: string;
  data: LaporanRekapDepositRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const {
    useKop,
    tahunAkademik,
    programStudi,
    metodePembayaran,
    channel,
    data,
  } = params;

  const barTitle = `Rekap Deposit Periode ${tahunAkademik || "-"}`;
  const ptLabel =
    !programStudi || programStudi.startsWith("--")
      ? "Universitas Ibn Khaldun"
      : programStudi;
  const metodeLabel =
    !metodePembayaran || metodePembayaran.startsWith("--")
      ? "Semua Metode Pembayaran"
      : metodePembayaran;
  const channelLabel =
    !channel || channel.startsWith("--") ? "Semua Channel" : channel;

  const totalMasuk = data.reduce(
    (acc, curr) => acc + (curr.masuk ?? curr.totalDepositMasuk ?? 0),
    0
  );
  const totalKeluar = data.reduce(
    (acc, curr) => acc + (curr.keluar ?? curr.totalTerpakai ?? 0),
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
        ${buildKopHtml(useKop, logoUrl)}

        <div class="report-title">${barTitle.toUpperCase()}</div>

        <table class="info-grid">
          <tr>
            <td class="info-label">Perguruan Tinggi</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${ptLabel}</td>
            <td class="info-label">Metode Pembayaran</td>
            <td class="info-colon">:</td>
            <td class="info-val">${metodeLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Channel</td>
            <td class="info-colon">:</td>
            <td class="info-val">${channelLabel}</td>
            <td colspan="3"></td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 48px;">No.</th>
              <th>Program Studi</th>
              <th style="width: 190px;">Masuk</th>
              <th style="width: 190px;">Keluar</th>
            </tr>
          </thead>
          <tbody>
            ${
              data.length > 0
                ? data
                    .map(
                      (row) => `
                <tr>
                  <td class="text-center">${row.no}</td>
                  <td>${row.prodi}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.masuk ?? row.totalDepositMasuk ?? 0)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.keluar ?? row.totalTerpakai ?? 0)}</td>
                </tr>
              `
                    )
                    .join("")
                : `<tr><td colspan="4" class="text-center">Data tidak ditemukan</td></tr>`
            }
          </tbody>
          ${
            data.length > 0
              ? `
            <tfoot>
              <tr>
                <td colspan="2" class="text-center">TOTAL</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(totalMasuk)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(totalKeluar)}</td>
              </tr>
            </tfoot>
          `
              : ""
          }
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
