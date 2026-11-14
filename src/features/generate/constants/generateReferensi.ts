export interface GenerateUnitColumn {
  code: string;
  name: string;
}

export interface GenerateUnitNode {
  id: string;
  name: string;
  type: "universitas" | "fakultas" | "program";
  values: Record<string, number>;
  totalTagihan: number;
  denda: number;
  potongan: number;
  lunas: number;
  jumlahTagihan: number;
  children?: GenerateUnitNode[];
}

export const GENERATE_MAHASISWA_COLUMNS: GenerateUnitColumn[] = [
  { code: "1018", name: "UKT" },
  { code: "1160", name: "Biaya Praktikum" },
  { code: "1220", name: "Biaya PKKMB" },
  { code: "1250", name: "Biaya KKN" },
  { code: "2042", name: "Biaya Wisuda" },
  { code: "2043", name: "Biaya Yudisium" },
  { code: "2045", name: "Biaya UAS Susulan" },
  { code: "2046", name: "Biaya UTS Susulan" },
  { code: "2048", name: "Biaya Legalisir" },
  { code: "2049", name: "Biaya Transkrip" },
  { code: "3202", name: "Denda Keterlambatan" },
  { code: "3203", name: "Denda Buku" },
  { code: "3204", name: "Denda Lainnya" },
  { code: "6158", name: "Sumbangan" },
  { code: "6162", name: "Asrama" },
  { code: "7123", name: "Ujian Pendadaran" },
  { code: "7124", name: "Ujian Proposal" },
  { code: "7133", name: "Sidang Skripsi" },
  { code: "7135", name: "Seminar" },
  { code: "7136", name: "Sidang Tesis" },
  { code: "1061", name: "SPP" },
];

export const GENERATE_PENDAFTAR_COLUMNS: GenerateUnitColumn[] = [
  { code: "1200", name: "Biaya Pendaftaran" },
];

export const GENERATE_REFERENSI = {
  frekuensi: ["Tiap Transaksi", "Bulanan", "Semesteran", "Tahunan"],
  periodeTagihan: [
    "2027 Genap",
    "2026 Genap",
    "2026 Ganjil",
    "2025 Genap",
    "2025 Ganjil",
    "2024 Genap",
    "2024 Ganjil",
  ],
  periodeMasukFilter: [
    "-- Semua Periode Masuk --",
    "2026",
    "2025",
    "2024",
    "2023",
    "2022",
    "2021",
  ],
  periodeMasukMahasiswa: [
    "-- Semua Periode Masuk --",
    "2024 Ganjil",
    "2023 Ganjil",
    "2022 Ganjil",
    "2021 Ganjil",
  ],
  periodeMasukPendaftar: [
    "-- Semua Periode Masuk --",
    "2027",
    "2026",
    "2025",
    "2024",
    "2023",
  ],
  gelombang: ["-- Semua Gelombang --", "Gelombang 1", "Gelombang 2", "Gelombang 3"],
  jalurPendaftaran: [
    "-- Semua Jalur Pendaftaran --",
    "Mandiri",
    "SNMPTN",
    "SBMPTN",
    "UTBK",
    "Prestasi",
  ],
  sistemKuliah: ["-- Semua Sistem Kuliah --", "Reguler", "Kelas Karyawan", "Online"],
  unitKerja: [
    "Universitas Ibn Khaldun",
    "Fakultas Teknik",
    "Fakultas Ekonomi dan Bisnis",
    "Fakultas Hukum",
    "Fakultas Keguruan dan Ilmu Pendidikan",
    "Fakultas Agama Islam",
    "Fakultas Ilmu Kesehatan",
  ],
  unitDetailOptions: [
    "Universitas Ibn Khaldun",
    "Fakultas Teknik",
    "Fakultas Ekonomi dan Bisnis",
    "Fakultas Hukum",
    "Fakultas Keguruan dan Ilmu Pendidikan",
    "Fakultas Agama Islam",
    "Fakultas Ilmu Kesehatan",
    "S1 - Teknik Informatika",
    "S1 - Teknik Sipil",
    "S1 - Teknik Elektro",
    "S1 - Teknik Mesin",
    "S1 - Pendidikan Agama Islam",
    "S1 - Pendidikan Guru Sekolah Dasar",
    "S1 - Pendidikan Bahasa Inggris",
    "S1 - Ilmu Hukum",
    "S1 - Manajemen",
    "S1 - Akuntansi",
    "S1 - Bisnis Digital",
    "S1 - Perbankan dan Keuangan Digital",
    "S1 - Komunikasi dan Penyiaran Islam",
    "S1 - Ahwal Al-Syakhshiyyah",
    "S1 - Kesehatan Masyarakat",
  ],
  statusMahasiswa: ["-- Semua --", "A"],
  statusPendaftar: ["-- Semua --", "Lunas", "Belum Lunas"],
};

export const GENERATE_FACULTY_STRUCTURE = [
  {
    id: "ft",
    name: "Fakultas Teknik",
    programs: [
      { id: "ti", name: "Teknik Informatika" },
      { id: "ts", name: "Teknik Sipil" },
      { id: "te", name: "Teknik Elektro" },
      { id: "tm", name: "Teknik Mesin" },
    ],
  },
  {
    id: "fkip",
    name: "Fakultas Keguruan dan Ilmu Pendidikan",
    programs: [
      { id: "pai", name: "Pendidikan Agama Islam" },
      { id: "pgsd", name: "Pendidikan Guru Sekolah Dasar" },
      { id: "pbi", name: "Pendidikan Bahasa Inggris" },
    ],
  },
  {
    id: "fh",
    name: "Fakultas Hukum",
    programs: [{ id: "ilmuhukum", name: "Ilmu Hukum" }],
  },
  {
    id: "feb",
    name: "Fakultas Ekonomi dan Bisnis",
    programs: [
      { id: "manajemen", name: "Manajemen" },
      { id: "akuntansi", name: "Akuntansi" },
      { id: "bisnisdigital", name: "Bisnis Digital" },
      { id: "perbankan", name: "Perbankan dan Keuangan Digital" },
    ],
  },
  {
    id: "fai",
    name: "Fakultas Agama Islam",
    programs: [
      { id: "kpi", name: "Komunikasi dan Penyiaran Islam" },
      { id: "as", name: "Ahwal Al-Syakhshiyyah" },
    ],
  },
  {
    id: "fikes",
    name: "Fakultas Ilmu Kesehatan",
    programs: [{ id: "kesmas", name: "Kesehatan Masyarakat" }],
  },
];

function createEmptyValues(columns: { code: string }[]): Record<string, number> {
  const values: Record<string, number> = {};
  for (const col of columns) {
    values[col.code] = 0;
  }
  return values;
}

export function buildGenerateUnitTree(columns: { code: string }[]): GenerateUnitNode[] {
  const createNode = (
    id: string,
    name: string,
    type: GenerateUnitNode["type"],
    children?: GenerateUnitNode[],
  ): GenerateUnitNode => ({
    id,
    name,
    type,
    values: createEmptyValues(columns),
    totalTagihan: 0,
    denda: 0,
    potongan: 0,
    lunas: 0,
    jumlahTagihan: 0,
    ...(children ? { children } : {}),
  });

  return [
    createNode(
      "uik",
      "Universitas Ibn Khaldun",
      "universitas",
      GENERATE_FACULTY_STRUCTURE.map((fac) =>
        createNode(
          fac.id,
          fac.name,
          "fakultas",
          fac.programs.map((prog) => createNode(prog.id, prog.name, "program")),
        ),
      ),
    ),
  ];
}

export function filterGenerateUnitTree(
  tree: GenerateUnitNode[],
  selectedUnit: string,
): GenerateUnitNode[] {
  if (
    !selectedUnit ||
    selectedUnit === "Universitas Ibn Khaldun" ||
    selectedUnit.includes("Semua")
  ) {
    return tree;
  }

  const uni = tree[0];
  const q = selectedUnit.toLowerCase();
  if (uni?.children) {
    const matchedFaculty = uni.children.find(
      (fac) =>
        fac.name.toLowerCase() === q ||
        q.includes(fac.name.toLowerCase()) ||
        fac.name.toLowerCase().includes(q),
    );
    if (matchedFaculty) return [matchedFaculty];

    for (const fac of uni.children) {
      const matchedProgram = fac.children?.find(
        (prog) =>
          prog.name.toLowerCase() === q ||
          q.includes(prog.name.toLowerCase()) ||
          prog.name.toLowerCase().includes(q),
      );
      if (matchedProgram) return [matchedProgram];
    }
  }

  return tree;
}

export function resolveGenerateUnitOption(rawUnit?: string): string {
  if (!rawUnit || rawUnit === "Universitas Ibn Khaldun") {
    return "Universitas Ibn Khaldun";
  }
  const q = rawUnit.toLowerCase().trim();
  const exact = GENERATE_REFERENSI.unitDetailOptions.find(
    (opt) => opt.toLowerCase() === q,
  );
  if (exact) return exact;

  const partial = GENERATE_REFERENSI.unitDetailOptions.find(
    (opt) => opt.toLowerCase().endsWith(`- ${q}`) || opt.toLowerCase().includes(q),
  );
  return partial || rawUnit;
}

export function matchesGenerateUnitFilter(
  selectedUnit: string | undefined,
  itemUnit?: string,
  itemFakultas?: string,
): boolean {
  if (
    !selectedUnit ||
    selectedUnit === "Universitas Ibn Khaldun" ||
    selectedUnit.includes("Semua")
  ) {
    return true;
  }

  const q = selectedUnit.toLowerCase().trim();
  const normalizedUnit = itemUnit?.toLowerCase() || "";
  const normalizedFac = itemFakultas?.toLowerCase() || "";

  if (normalizedUnit.includes(q) || (normalizedFac && normalizedFac.includes(q))) {
    return true;
  }

  const stripPrefix = q.replace(/^s\d+\s*-\s*/i, "");
  if (stripPrefix && normalizedUnit.includes(stripPrefix)) {
    return true;
  }

  const fac = GENERATE_FACULTY_STRUCTURE.find(
    (f) => f.name.toLowerCase() === q || f.name.toLowerCase().includes(q),
  );
  if (fac) {
    return fac.programs.some((p) => normalizedUnit.includes(p.name.toLowerCase()));
  }

  return false;
}

