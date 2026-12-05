import {
  COMMON_REPORT_HTML_CSS,
  PRINT_ICON_SVG,
  formatDecimalNumber,
  formatPlainInteger,
  formatTodayBogor,
  getLogoAbsoluteUrl,
} from "../../tagihan/utils/reportPrintHelper";

export interface PembayaranPerMahasiswaRowData {
  no: number;
  nim: string;
  idPendaftar: string;
  nama: string;
  semesterAktif: string;
  prodi: string;
  pembayaran: string;
  tanggal: string;
  nominalTransaksi: number;
  kodeTagihan: string;
  jenisTagihan: string;
  cicilanKe: string | number;
  bulan: string;
  nominalDetail: number;
  batal: string;
  semesterTa: string;
  totalTagihan: number;
  totalPembayaran: number;
  // compatibility fields:
  periode?: string;
  kodePembayaran?: string;
  tanggalBayar?: string;
  kelompokUkt?: string;
  metodePembayaran?: string;
  channel?: string;
  nominal?: number;
  status?: string;
}

export interface DistribusiPembayaranRowData {
  no?: number;
  kodeFakultas: string;
  namaFakultas: string;
  sumberData: string;
  uangGedungTahap1: number;
  spp: number;
  heregistrasi: number;
  upm: number;
  ujianAkhirSemester: number;
  uktAfirmasiUika: number;
  praktikumRpl: number;
  praktikumJarkom: number;
  praktikumEmbedded: number;
  praktikumMetodeNumerik: number;
  praktikumAr: number;
  praktikumKnowledgeGraph: number;
  praktikumPengenalanPola: number;
  praktikumStrukturData: number;
  sks: number;
  // compatibility fields:
  label?: string;
  jumlahTransaksi?: number;
  totalNominal?: number;
  persentase?: number;
}

export interface DistribusiJenisTagihanRowData {
  no?: number;
  tanggal: string;
  spp: number;
  heregistrasi: number;
  upm: number;
  uktAfirmasiUika: number;
  ujianAkhirSemester: number;
  praktikumRpl: number;
  praktikumJarkom: number;
  praktikumMetodeNumerik: number;
  praktikumStrukturData: number;
  sks: number;
  wakafMasjid: number;
  taaruf: number;
  sksSemester1: number;
  kolokium: number;
  uangGedungTahap1: number;
  praktikumKnowledgeGraph: number;
  praktikumPengenalanPola: number;
  praktikumAlgoritma: number;
  kerjaPraktik: number;
  praktikumEmbedded: number;
  praktikumAr: number;
  sumbanganFasilitas: number;
  biayaPendaftaranRusunawa: number;
  rusunawa: number;
  praktikumPenginderaanJauh: number;
  praktikumPerangkatBergerak: number;
  praktikumBahasaInggris: number;
  praktikumKeamananInformasi: number;
  praktikumPermodelanSpasial: number;
  praktikumPemrogramanWeb: number;
  praktikumSig: number;
  praktikumPermodelanSimulasi: number;
  total: number;
  // compatibility:
  jenisTagihan?: string;
  jumlahTransaksi?: number;
  totalPembayaran?: number;
  persentase?: number;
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

// 1. Generate HTML Pembayaran Per Mahasiswa
export function generatePembayaranPerMahasiswaHtml(params: {
  useKop: boolean;
  periodePembayaran: string;
  metodePembayaran: string;
  channel: string;
  tglAwal: string;
  tglAkhir: string;
  jenisTagihan: string;
  penerima: string;
  statusPembatalan: string;
  tampilkanKelompokUkt?: boolean;
  data: PembayaranPerMahasiswaRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const { useKop, periodePembayaran, metodePembayaran, channel, data } = params;

  const cleanPeriode =
    !periodePembayaran || periodePembayaran.startsWith("--")
      ? ""
      : periodePembayaran;
  const periodeTitle = cleanPeriode
    ? `Periode ${cleanPeriode}`
    : "Semua Periode";
  const barTitle = `Rekap Pembayaran Per Mahasiswa dan Per Pendaftar ${periodeTitle}`;
  const metodeLabel =
    !metodePembayaran || metodePembayaran.startsWith("--")
      ? "Semua Metode Pembayaran"
      : metodePembayaran;
  const channelLabel =
    !channel || channel.startsWith("--") ? "Semua Channel" : channel;

  const totalTagihanSemua = data.reduce(
    (acc, curr) => acc + (curr.totalTagihan || curr.nominal || 0),
    0
  );
  const totalPembayaranSemua = data.reduce(
    (acc, curr) =>
      acc +
      (curr.batal === "Ya" || curr.status === "Batal"
        ? 0
        : curr.totalPembayaran || curr.nominal || 0),
    0
  );
  const logoUrl = getLogoAbsoluteUrl();

  return `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>${barTitle}</title>
      <style>
        ${COMMON_REPORT_HTML_CSS}
        table.data-table { font-size: 10px; }
        table.data-table th, table.data-table td { padding: 5px 6px; }
      </style>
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
            <td class="info-label">Metode Pembayaran</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${metodeLabel}</td>
            <td class="info-label">Channel</td>
            <td class="info-colon">:</td>
            <td class="info-val">${channelLabel}</td>
          </tr>
          <tr>
            <td class="info-label">Angkatan</td>
            <td class="info-colon">:</td>
            <td class="info-val">Semua Angkatan</td>
            <td class="info-label">Kelas Mahasiswa</td>
            <td class="info-colon">:</td>
            <td class="info-val">Semua Kelas Perkuliahan</td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 28px;">No.</th>
              <th>NIM</th>
              <th>ID Pendaftar</th>
              <th>Nama</th>
              <th>Semester Aktif</th>
              <th>Prodi</th>
              <th>Pembayaran</th>
              <th>Tanggal</th>
              <th>Nominal Transaksi</th>
              <th>Kode Tagihan</th>
              <th>Jenis Tagihan</th>
              <th>Cicilan Ke-</th>
              <th>Bulan</th>
              <th>Nominal Detail</th>
              <th>Batal</th>
              <th>Semester / TA</th>
              <th>Total Tagihan</th>
              <th>Total Pembayaran</th>
            </tr>
          </thead>
          <tbody>
            ${
              data.length > 0
                ? data
                    .map((row) => {
                      const isBatal =
                        row.batal === "Ya" || row.status === "Batal";
                      return `
                <tr>
                  <td class="text-center">${row.no}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.nim || "-"}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.idPendaftar && row.idPendaftar !== "-" ? row.idPendaftar : ""}</td>
                  <td>${row.nama}</td>
                  <td class="text-center">${row.semesterAktif && row.semesterAktif !== "-" ? row.semesterAktif : ""}</td>
                  <td>${row.prodi}</td>
                  <td style="white-space: nowrap;">${row.pembayaran || row.metodePembayaran || "-"}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.tanggal || row.tanggalBayar || "-"}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatDecimalNumber(row.nominalTransaksi || row.nominal || 0)}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.kodeTagihan || "-"}</td>
                  <td>${row.jenisTagihan || "-"}</td>
                  <td class="text-center">${row.cicilanKe ?? ""}</td>
                  <td class="text-center">${row.bulan && row.bulan !== "-" ? row.bulan : ""}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatDecimalNumber(row.nominalDetail || row.nominal || 0)}</td>
                  <td class="text-center">${isBatal ? '<span class="icon-check">&#10004;</span>' : '<span class="icon-cross">&#10006;</span>'}</td>
                  <td class="text-center" style="white-space: nowrap;">${row.semesterTa || "-"}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatDecimalNumber(row.totalTagihan || row.nominal || 0)}</td>
                  <td class="text-right" style="white-space: nowrap;">${formatDecimalNumber(row.totalPembayaran || row.nominal || 0)}</td>
                </tr>
              `;
                    })
                    .join("")
                : `<tr><td colspan="18" class="text-center font-bold">Data Pembayaran Per Mahasiswa tidak ditemukan</td></tr>`
            }
          </tbody>
          ${
            data.length > 0
              ? `
            <tfoot>
              <tr>
                <td colspan="16" class="text-right">TOTAL</td>
                <td class="text-right" style="white-space: nowrap;">${formatDecimalNumber(totalTagihanSemua)}</td>
                <td class="text-right" style="white-space: nowrap;">${formatDecimalNumber(totalPembayaranSemua)}</td>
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

const DISTRIBUSI_COLS: {
  key: keyof DistribusiPembayaranRowData;
  label: string;
}[] = [
  { key: "uangGedungTahap1", label: "Uang Gedung Tahap 1" },
  { key: "spp", label: "SPP" },
  { key: "heregistrasi", label: "Heregistrasi" },
  { key: "upm", label: "UPM (Uang Pembinaan Mahasiswa)" },
  { key: "ujianAkhirSemester", label: "Ujian Akhir Semester" },
  { key: "uktAfirmasiUika", label: "UKT Afirmasi UIKA" },
  { key: "praktikumRpl", label: "Praktikum Rekayasa Perangkat Lunak" },
  { key: "praktikumJarkom", label: "Praktikum Jaringan Komputer" },
  {
    key: "praktikumEmbedded",
    label: "Praktikum Sistem Embedded & Waktu Nyata",
  },
  { key: "praktikumMetodeNumerik", label: "Praktikum Metode Numerik" },
  { key: "praktikumAr", label: "Praktikum Augmented Reality" },
  { key: "praktikumKnowledgeGraph", label: "Praktikum Knowledge Graph" },
  { key: "praktikumPengenalanPola", label: "Praktikum Pengenalan Pola" },
  { key: "praktikumStrukturData", label: "praktikum Struktur Data" },
  { key: "sks", label: "SKS" },
];

// 2. Generate HTML Distribusi Pembayaran
export function generateDistribusiPembayaranHtml(params: {
  useKop: boolean;
  unitKerja: string;
  metodePembayaran: string;
  tglAwal: string;
  tglAkhir: string;
  tingkatDistribusi: string;
  data: DistribusiPembayaranRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const { useKop, unitKerja, tglAwal, tglAkhir, data } = params;

  const colTotals = DISTRIBUSI_COLS.map((col) =>
    data.reduce((acc, curr) => acc + (Number(curr[col.key]) || 0), 0)
  );
  const getRowTotal = (row: DistribusiPembayaranRowData) =>
    DISTRIBUSI_COLS.reduce((acc, col) => acc + (Number(row[col.key]) || 0), 0) ||
    row.totalNominal ||
    0;
  const grandTotal = data.reduce((acc, curr) => acc + getRowTotal(curr), 0);
  const logoUrl = getLogoAbsoluteUrl();

  return `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>Distribusi Pembayaran</title>
      <style>
        ${COMMON_REPORT_HTML_CSS}
        table.data-table { font-size: 10px; }
        table.data-table th, table.data-table td { padding: 5px 6px; }
      </style>
    </head>
    <body>
      <div class="top-bar no-print">
        <h1 class="top-bar-title">Distribusi Pembayaran</h1>
        <div class="top-bar-actions">
          <button type="button" class="btn-print" onclick="window.print()">
            ${PRINT_ICON_SVG}
            <span>Cetak</span>
          </button>
        </div>
      </div>

      <div class="sheet">
        ${buildKopHtml(useKop, logoUrl)}

        <div class="report-title">DISTRIBUSI PEMBAYARAN</div>

        <table class="info-grid">
          <tr>
            <td class="info-label">Nama Unit</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${unitKerja || "Universitas Ibn Khaldun"}</td>
            <td class="info-label">Tanggal Pembayaran</td>
            <td class="info-colon">:</td>
            <td class="info-val">${tglAwal || "-"} s.d. ${tglAkhir || "-"}</td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th>Kode Fakultas</th>
              <th>Nama Fakultas</th>
              <th>Sumber Data</th>
              ${DISTRIBUSI_COLS.map((c) => `<th>${c.label}</th>`).join("")}
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${
              data.length > 0
                ? data
                    .map((row) => {
                      const rowTotal = getRowTotal(row);
                      return `
                <tr>
                  <td style="white-space: nowrap;">${row.kodeFakultas}</td>
                  <td style="white-space: nowrap;">${row.namaFakultas}</td>
                  <td style="white-space: nowrap;">${row.sumberData}</td>
                  ${DISTRIBUSI_COLS.map((c) => {
                    const v = Number(row[c.key]) || 0;
                    return `<td class="text-right" style="white-space: nowrap;">${v > 0 ? formatPlainInteger(v) : ""}</td>`;
                  }).join("")}
                  <td class="text-right font-bold" style="white-space: nowrap;">${formatPlainInteger(rowTotal)}</td>
                </tr>
              `;
                    })
                    .join("")
                : `<tr><td colspan="${DISTRIBUSI_COLS.length + 4}" class="text-center font-bold">Data Distribusi Pembayaran tidak ditemukan</td></tr>`
            }
          </tbody>
          ${
            data.length > 0
              ? `
            <tfoot>
              <tr>
                <td colspan="3" class="text-center">TOTAL</td>
                ${colTotals.map((t) => `<td class="text-right" style="white-space: nowrap;">${formatPlainInteger(t)}</td>`).join("")}
                <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(grandTotal)}</td>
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

export const DISTRIBUSI_JENIS_TAGIHAN_COLS: {
  key: keyof DistribusiJenisTagihanRowData;
  label: string;
}[] = [
  { key: "spp", label: "SPP" },
  { key: "heregistrasi", label: "Heregistrasi" },
  { key: "upm", label: "UPM (Uang Pembinaan Mahasiswa)" },
  { key: "uktAfirmasiUika", label: "UKT Afirmasi UIKA" },
  { key: "ujianAkhirSemester", label: "Ujian Akhir Semester" },
  { key: "praktikumRpl", label: "Praktikum Rekayasa Perangkat Lunak" },
  { key: "praktikumJarkom", label: "Praktikum Jaringan Komputer" },
  { key: "praktikumMetodeNumerik", label: "Praktikum Metode Numerik" },
  { key: "praktikumStrukturData", label: "praktikum Struktur Data" },
  { key: "sks", label: "SKS" },
  { key: "wakafMasjid", label: "Wakaf Masjid Ibn Khaldun" },
  { key: "taaruf", label: "Ta'aruf" },
  { key: "sksSemester1", label: "SKS Semester 1" },
  { key: "kolokium", label: "Kolokium" },
  { key: "uangGedungTahap1", label: "Uang Gedung Tahap 1" },
  { key: "praktikumKnowledgeGraph", label: "Praktikum Knowledge Graph" },
  { key: "praktikumPengenalanPola", label: "Praktikum Pengenalan Pola" },
  { key: "praktikumAlgoritma", label: "Praktikum Algoritma dan pemrograman" },
  { key: "kerjaPraktik", label: "Kerja Praktik" },
  {
    key: "praktikumEmbedded",
    label: "Praktikum Sistem Embedded & Waktu Nyata",
  },
  { key: "praktikumAr", label: "Praktikum Augmented Reality" },
  { key: "sumbanganFasilitas", label: "Sumbangan Fasilitas" },
  { key: "biayaPendaftaranRusunawa", label: "Biaya Pendaftaran Rusunawa" },
  { key: "rusunawa", label: "Rusunawa" },
  { key: "praktikumPenginderaanJauh", label: "Praktikum Penginderaan Jauh I" },
  {
    key: "praktikumPerangkatBergerak",
    label: "Praktikum Pemrograman Perangkat Bergerak",
  },
  { key: "praktikumBahasaInggris", label: "Praktikum Bahasa Inggris" },
  { key: "praktikumKeamananInformasi", label: "Praktikum Keamanan Informasi" },
  { key: "praktikumPermodelanSpasial", label: "Praktikum Permodelan Spasial" },
  {
    key: "praktikumPemrogramanWeb",
    label: "Praktikum Perancangan & Pemrograman Web",
  },
  { key: "praktikumSig", label: "Praktikum Sistem Informasi Geografis" },
  {
    key: "praktikumPermodelanSimulasi",
    label: "Praktikum Permodelan dan Simulasi",
  },
];

// 3. Generate HTML Distribusi Pembayaran Jenis Tagihan Per Tanggal (matching image-19 & image-20)
export function generateDistribusiJenisTagihanHtml(params: {
  useKop: boolean;
  unitKerja: string;
  metodePembayaran: string;
  tglAwal: string;
  tglAkhir: string;
  data: DistribusiJenisTagihanRowData[];
  formatRupiah?: (num: number) => string;
}): string {
  const { useKop, unitKerja, tglAwal, tglAkhir, data } = params;

  const colTotals = DISTRIBUSI_JENIS_TAGIHAN_COLS.map((col) =>
    data.reduce((acc, curr) => acc + (Number(curr[col.key]) || 0), 0)
  );
  const grandTotal = data.reduce(
    (acc, curr) => acc + (curr.total || curr.totalPembayaran || 0),
    0
  );
  const logoUrl = getLogoAbsoluteUrl();

  return `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>Distribusi Pembayaran Jenis Tagihan Per Tanggal</title>
      <style>
        ${COMMON_REPORT_HTML_CSS}
        table.data-table { font-size: 9px; }
        table.data-table th, table.data-table td { padding: 4px 5px; }
      </style>
    </head>
    <body>
      <div class="top-bar no-print">
        <h1 class="top-bar-title">Distribusi Pembayaran Jenis Tagihan Per Tanggal</h1>
        <div class="top-bar-actions">
          <button type="button" class="btn-print" onclick="window.print()">
            ${PRINT_ICON_SVG}
            <span>Cetak</span>
          </button>
        </div>
      </div>

      <div class="sheet">
        ${buildKopHtml(useKop, logoUrl)}

        <div class="report-title">DISTRIBUSI PEMBAYARAN JENIS TAGIHAN PER TANGGAL</div>

        <table class="info-grid">
          <tr>
            <td class="info-label">Nama Unit</td>
            <td class="info-colon">:</td>
            <td class="info-val" style="width: 38%;">${unitKerja || "Universitas Ibn Khaldun"}</td>
            <td class="info-label">Tanggal Pembayaran</td>
            <td class="info-colon">:</td>
            <td class="info-val">${tglAwal || "-"} s.d. ${tglAkhir || "-"}</td>
          </tr>
        </table>

        <table class="data-table">
          <thead>
            <tr>
              <th>Tanggal</th>
              ${DISTRIBUSI_JENIS_TAGIHAN_COLS.map((c) => `<th>${c.label}</th>`).join("")}
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${
              data.length > 0
                ? data
                    .map(
                      (row) => `
                <tr>
                  <td style="white-space: nowrap;">${row.tanggal}</td>
                  ${DISTRIBUSI_JENIS_TAGIHAN_COLS.map((c) => {
                    const v = Number(row[c.key]) || 0;
                    return `<td class="text-right" style="white-space: nowrap;">${v > 0 ? formatPlainInteger(v) : ""}</td>`;
                  }).join("")}
                  <td class="text-right font-bold" style="white-space: nowrap;">${formatPlainInteger(row.total || row.totalPembayaran || 0)}</td>
                </tr>
              `
                    )
                    .join("")
                : `<tr><td colspan="${DISTRIBUSI_JENIS_TAGIHAN_COLS.length + 2}" class="text-center font-bold">Data Distribusi Pembayaran Jenis Tagihan Per Tanggal tidak ditemukan</td></tr>`
            }
          </tbody>
          ${
            data.length > 0
              ? `
            <tfoot>
              <tr>
                <td class="text-center">TOTAL</td>
                ${colTotals.map((t) => `<td class="text-right" style="white-space: nowrap;">${formatPlainInteger(t)}</td>`).join("")}
                <td class="text-right" style="white-space: nowrap;">${formatPlainInteger(grandTotal)}</td>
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
