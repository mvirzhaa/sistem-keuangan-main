import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  formatPlainInteger,
  formatRupiahSheet,
  formatTodayBogor,
  getLogoAbsoluteUrl,
} from "../../tagihan/utils/reportPrintHelper";

export interface RekapPembayaranRowData {
  no: number;
  kodeProdi: string;
  prodi: string;
  bankSyariahIndonesia: number;
  kasirBaskUika: number;
  bankAmanahUmmah: number;
  hostToHost: number;
  eduFin: number;
  deposit: number;
  simponi: number;
  total: number;
  jumlahPembayaran: number;
  fakultas?: string;
  jumlahTransaksi?: number;
  totalSukses?: number;
  totalBatal?: number;
  penerimaanBersih?: number;
}

export interface GenerateLaporanRekapPembayaranParams {
  useKop: boolean;
  periodePembayaran: string;
  prodi: string;
  metodePembayaran: string;
  channel: string;
  tglAwal: string;
  tglAkhir: string;
  periodeMasuk: string;
  jalurPendaftaran: string;
  gelombang: string;
  sistemKuliah: string;
  penerima: string;
  data: RekapPembayaranRowData[];
  formatRupiah?: (num: number) => string;
}

export function generateLaporanRekapPembayaranHtml(
  params: GenerateLaporanRekapPembayaranParams
): string {
  const {
    useKop,
    periodePembayaran,
    prodi,
    metodePembayaran,
    channel,
    tglAwal,
    tglAkhir,
    penerima,
    data,
  } = params;

  const cleanPeriode =
    !periodePembayaran || periodePembayaran.startsWith("--")
      ? ""
      : periodePembayaran;
  const barTitle = cleanPeriode
    ? `Rekap Pembayaran Periode ${cleanPeriode}`
    : "Rekap Pembayaran Semua Periode";

  const prodiLabel =
    !prodi || prodi.startsWith("--") ? "Semua Program Studi" : prodi;
  const metodeLabel =
    !metodePembayaran || metodePembayaran.startsWith("--")
      ? "Semua Metode Pembayaran"
      : metodePembayaran;
  const channelLabel =
    !channel || channel.startsWith("--") ? "Semua Channel" : channel;
  const penerimaLabel =
    !penerima || penerima.startsWith("--") ? "Semua Penerima" : penerima;
  const tanggalLabel =
    tglAwal || tglAkhir ? `${tglAwal || "-"} s/d ${tglAkhir || "-"}` : "-";

  const totalBsi = data.reduce(
    (acc, curr) => acc + (curr.bankSyariahIndonesia || 0),
    0
  );
  const totalBask = data.reduce(
    (acc, curr) => acc + (curr.kasirBaskUika || 0),
    0
  );
  const totalAmanah = data.reduce(
    (acc, curr) => acc + (curr.bankAmanahUmmah || 0),
    0
  );
  const totalH2h = data.reduce((acc, curr) => acc + (curr.hostToHost || 0), 0);
  const totalEdufin = data.reduce((acc, curr) => acc + (curr.eduFin || 0), 0);
  const totalDeposit = data.reduce((acc, curr) => acc + (curr.deposit || 0), 0);
  const totalSimponi = data.reduce((acc, curr) => acc + (curr.simponi || 0), 0);
  const grandTotal = data.reduce((acc, curr) => acc + (curr.total || 0), 0);
  const totalJumlahPembayaran = data.reduce(
    (acc, curr) => acc + (curr.jumlahPembayaran || 0),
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
            <td class="info-label">Program Studi</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${prodiLabel}</td>
            <td class="info-label">Metode Pembayaran</td>
            <td class="info-colon">:</td>
            <td class="info-val">${metodeLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Channel</td>
            <td class="info-colon">:</td>
            <td class="info-val">${channelLabel}</td>
            <td class="info-label">Tanggal</td>
            <td class="info-colon">:</td>
            <td class="info-val">${tanggalLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Penerima</td>
            <td class="info-colon">:</td>
            <td class="info-val">${penerimaLabel}</td>
            <td colspan="3"></td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 34px;">No.</th>
              <th style="width: 68px;">Kode Prodi</th>
              <th>Program Studi</th>
              <th>Bank Syariah Indonesia</th>
              <th>Kasir BASK UIKA</th>
              <th>Bank Amanah Ummah</th>
              <th>Host to Host</th>
              <th>EduFin</th>
              <th style="color: #9ca3af;">Deposit</th>
              <th>SIMPONI</th>
              <th>Total</th>
              <th>Jumlah Pembayaran</th>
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
                  <td class="text-center" style="white-space: nowrap;">${row.kodeProdi}</td>
                  <td>${row.prodi}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.bankSyariahIndonesia || 0)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.kasirBaskUika || 0)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.bankAmanahUmmah || 0)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.hostToHost || 0)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.eduFin || 0)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.deposit || 0)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.simponi || 0)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(row.total || 0)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(row.jumlahPembayaran || 0)}</td>
                </tr>
              `
                    )
                    .join("")
                : `<tr><td colspan="12" class="text-center font-bold">Data Rekap Pembayaran tidak ditemukan</td></tr>`
            }
          </tbody>
          ${
            data.length > 0
              ? `
            <tfoot>
              <tr>
                <td colspan="3" class="text-center">TOTAL</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(totalBsi)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(totalBask)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(totalAmanah)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(totalH2h)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(totalEdufin)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(totalDeposit)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(totalSimponi)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatRupiahSheet(grandTotal)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(totalJumlahPembayaran)}</td>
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
