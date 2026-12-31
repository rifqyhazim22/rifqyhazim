// Verified public content (Des 2026). Numbers are copied verbatim, never computed:
// ID uses comma decimals (ROAS 5,82), EN uses dot decimals (5.82).
import { KEYWORD_COPY, PROPOSALS } from './keyword-copy.js';
export const FLAGS = {
  freelanceLine: true, // confirmed Nov 2026
  upwork: true,        // confirmed Nov 2026
  cvDownload: true,         // public CV (no phone/TTL); the public PDF is at public/cv/CV-Rifqy-Hazim-2026.pdf
  portfolioDownload: true, // ON once the public PDF is at public/portofolio/Portofolio-Rifqy-Hazim-2026.pdf
};
// Instagram handle only (no @, no URL). Empty string hides the Instagram button everywhere.
// Confirmed handle: rifqyhazim._  →  https://www.instagram.com/rifqyhazim._
export const INSTAGRAM_HANDLE = 'rifqyhazim._';

/** Public Instagram URL, or '' when the handle is empty. */
export function instagramHref(handle = INSTAGRAM_HANDLE) {
  const h = String(handle || '').trim().replace(/^@/, '');
  return h ? `https://www.instagram.com/${h}` : '';
}
export function instagramLabel(handle = INSTAGRAM_HANDLE) {
  const h = String(handle || '').trim().replace(/^@/, '');
  return h ? `@${h}` : '';
}

// Download buttons (header, contact, mobile menu). Flag OFF = disabled chip with "segera".
export const DOWNLOADS = [
  { key: 'cv', flag: 'cvDownload', href: '/cv/CV-Rifqy-Hazim-2026.pdf', label: { id: 'Unduh CV', en: 'Download CV' }, short: { id: 'CV', en: 'CV' } },
  { key: 'porto', flag: 'portfolioDownload', href: '/portofolio/Portofolio-Rifqy-Hazim-2026.pdf', label: { id: 'Unduh Portofolio', en: 'Download Portfolio' }, short: { id: 'Porto', en: 'Porto' } },
];

export const CONTACT = {
  email: 'rifqyhazim22@gmail.com',
  links: [
    { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/rifqyhazim/' },
    { key: 'github', label: 'GitHub', href: 'https://github.com/rifqyhazim22' },
    { key: 'upwork', label: 'Upwork', href: 'https://www.upwork.com/freelancers/~01e5a18464e476bfa5', flag: 'upwork' },
  ],
};

/** Profile links that should render, including Instagram only when INSTAGRAM_HANDLE is set. */
export function profileLinks() {
  const links = CONTACT.links.filter((x) => !x.flag || FLAGS[x.flag]).map((x) => ({ ...x }));
  const href = instagramHref();
  if (href) links.push({ key: 'instagram', label: instagramLabel(), href, aria: `Instagram ${instagramLabel()}` });
  return links;
}

export const PROJECTS = {
  a: {
    year: '2026',
    id: {
      title: 'Shopee Ads berbasis AI agent',
      lead: 'Untuk brand kecantikan global, blended ROAS dari 15,0× menjadi 22,2×. GMV iklan +50,6%, pesanan +73,9%, CPO −41,4%.',
      stats: [['22,2×', 'blended ROAS'], ['+50,6%', 'GMV iklan'], ['+73,9%', 'pesanan']],
      ctx: ['Shopee Official Shop untuk brand kecantikan global. Perbandingan apples-to-apples tanggal 1–29: Des 2026 dibanding Jul–Nov 2026. Nama brand tidak ditampilkan.'],
      did: ['Export harian per channel, SKU, dan event diolah lewat pipeline data yang dibangun dengan Antigravity.', 'AI agent menganalisis hasilnya untuk pacing fase event, scale SKU, target bid/ROAS, dan katalog hygiene harian.', 'Keputusan pacing dan setup di platform mengikuti kebijakan otonomi, lalu diverifikasi dengan baca-ulang.'],
      resNote: 'Des 2026 vs Jul–Nov 2026, tanggal 1–29',
      res: ['Blended ROAS 15,0× → 22,2× (+47,9%); ACOS 6,6% → 4,5%', 'GMV iklan +50,6%, dengan spend +1,9%', 'Pesanan +73,9% (10.240 pesanan); unit +78% (12.091 unit)', 'CPO −41,4%; CVR 5,5% → 8,2%; CTR 4,35% → 4,74%', 'Spend SKU low-ROAS −75% (12,6% → 3,1%)', '12.12: omzet +69% vs 11.11; ROAS 27,8× dari 17,5×. ROAS harian puncak 42,2×'],
    },
    en: {
      title: 'AI-agent-driven Shopee Ads',
      lead: 'For a global beauty brand, blended ROAS rose from 15.0× to 22.2×. Ad GMV +50.6%, orders +73.9%, CPO −41.4%.',
      stats: [['22.2×', 'blended ROAS'], ['+50.6%', 'ad GMV'], ['+73.9%', 'orders']],
      ctx: ['Shopee Official Shop for a global beauty brand. Apples-to-apples comparison for days 1–29: December 2026 versus July–November 2026. The brand is not named.'],
      did: ['Daily exports by channel, SKU, and event were processed through a data pipeline built with Antigravity.', 'An AI agent analysed the output for event-phase pacing, SKU scaling, bid/ROAS targets, and daily catalog hygiene.', 'Pacing decisions and platform setup followed the autonomy policy, then were checked with read-back verification.'],
      resNote: 'Dec 2026 vs Jul–Nov 2026, days 1–29',
      res: ['Blended ROAS 15.0× → 22.2× (+47.9%); ACOS 6.6% → 4.5%', 'Ad GMV +50.6%, with spend +1.9%', 'Orders +73.9% (10,240 orders); units +78% (12,091 units)', 'CPO −41.4%; CVR 5.5% → 8.2%; CTR 4.35% → 4.74%', 'Low-ROAS SKU spend −75% (12.6% → 3.1%)', '12.12: revenue +69% vs 11.11; ROAS 27.8× from 17.5×. Peak daily ROAS 42.2×'],
    },
  },
  b: {
    year: '2026',
    id: {
      title: 'Workspace oleh AI agent',
      lead: 'Operasional harian di Google Workspace dan platform iklan dijalankan penuh oleh AI agent. Approval adalah kebijakan tata kelola, bukan batas kemampuan.',
      stats: [['6', 'lapisan arsitektur'], ['10', 'langkah alur kerja'], ['~40', 'rutinitas terjadwal']],
      ctx: ['Sistem multi-agen produksi, dibangun Okt–Des 2026, menjalankan kerja harian: konektor platform iklan, rekonsiliasi, pembaruan sheet dan dokumen, serta rutinitas berulang.'],
      did: ['Enam lapisan: kontrol manusia, orkestrasi, agen spesialis, pekerja latar, konektor API, serta state dan memori.', 'Alur 10 langkah: pemicu, tugas, brief, baca konektor, proposal, approval atau otomatis, eksekusi penuh, baca-ulang, catat di Sheets, laporan problem-first.', 'Otonomi dikonfigurasi per jenis aksi. Aksi rutin berjalan otomatis. Aksi berdampak besar menunggu kartu persetujuan.', 'Kebijakan data dan kerahasiaan v1.2: pemisahan ruang data, prinsip ZDR, dan nol data klien di output publik.'],
      res: ['~45 konektor API dan ~40 rutinitas terjadwal (~28 aktif)', 'Setiap aksi tulis diikuti verifikasi baca-ulang dan jejak di Google Sheets', 'Pesan ke pihak luar disiapkan sebagai draf; pemilik yang menekan kirim', 'File sementara kerja dihapus paling lama dalam 72 jam'],
    },
    en: {
      title: 'Workspace ops by AI agents',
      lead: 'Daily work in Google Workspace and on ad platforms is executed in full by AI agents. Approval is a governance policy, not a capability limit.',
      stats: [['6', 'architecture layers'], ['10', 'workflow steps'], ['~40', 'scheduled routines']],
      ctx: ['A production multi-agent system, built Oct–Dec 2026, runs the daily work: ad-platform connectors, reconciliation, sheet and document updates, and recurring routines.'],
      did: ['Six layers: human control, orchestration, specialist agents, background workers, API connectors, and state and memory.', 'A 10-step flow: trigger, task, brief, connector read, proposal, approval or automatic, full execution, read-back, Sheets log, problem-first report.', 'Autonomy is configured per action type. Routine actions run automatically. High-impact actions wait for an approval card.', 'Data and confidentiality policy v1.2: separated data spaces, ZDR principles, and zero client data in public outputs.'],
      res: ['~45 API connectors and ~40 scheduled routines (~28 active)', 'Every write is followed by read-back verification and a log in Google Sheets', 'Outbound messages are prepared as drafts; the owner presses send', 'Temporary work files are deleted within 72 hours'],
    },
  },
  c: {
    year: '2026',
    id: {
      title: 'Scale-up 3 toko marketplace',
      lead: 'Omzet riil rata-rata per bulan 3,2×, dengan ROAS riil 5,82 yang di atas titik balik modal setiap bulan.',
      stats: [['3,2×', 'omzet riil / bulan'], ['5,82', 'ROAS riil'], ['7.900+', 'invoice']],
      ctx: ['Bisnis B2B geotekstil. Iklan dan penjualan 3 toko di Shopee dan Tokopedia/TikTok GMV Max, dengan ROAS dihitung dari invoice.'],
      did: ['Struktur kampanye per brand dan platform.', 'ROAS riil dari invoice, bukan hanya dashboard iklan.', 'Data bolong dicatat, tidak ditimpa tebakan.', 'Alert harian saat ROAS turun di bawah titik balik modal.'],
      resNote: 'Mei–Okt 2026 dibanding Jan–Mar 2026',
      res: ['Omzet riil rata-rata per bulan 3,2× (+219,5%)', 'ROAS riil 5,82, di atas titik balik modal setiap bulan', 'Margin profit bersih sekitar 24%', '7.900+ invoice terverifikasi', 'Profit setelah iklan +107,6%', 'Tingkat batal 7,70%', '34 file Google Sheets / 73 tab, dengan 168 salah input tertangkap otomatis'],
    },
    en: {
      title: 'Scaling 3 marketplace stores',
      lead: 'Average monthly real revenue 3.2×, with a real ROAS of 5.82 that stayed above break-even every month.',
      stats: [['3.2×', 'real revenue / month'], ['5.82', 'real ROAS'], ['7,900+', 'invoices']],
      ctx: ['A B2B geotextile business. Ads and sales for 3 stores on Shopee and Tokopedia/TikTok GMV Max, with ROAS calculated from invoices.'],
      did: ['Campaign structure per brand and platform.', 'Real ROAS from invoices, not only the ads dashboard.', 'Missing data is logged, never overwritten with guesses.', 'A daily alert when ROAS drops below break-even.'],
      resNote: 'May–Oct 2026 vs Jan–Mar 2026',
      res: ['Average monthly real revenue 3.2× (+219.5%)', 'Real ROAS 5.82, above break-even every month', 'Net profit margin about 24%', '7,900+ verified invoices', 'Profit after ads +107.6%', 'Cancellation rate 7.70%', '34 Google Sheets files / 73 tabs, with 168 entry errors caught automatically'],
    },
  },
};

if (KEYWORD_COPY) for (const [k, v] of Object.entries(PROPOSALS.projects)) for (const l of ['id', 'en']) Object.assign(PROJECTS[k][l], v[l]); // keyword copy proposals (off by default)

/** Org label for a language. Most are the same in ID/EN; a few are a `{ id, en }` pair. */
export function orgName(j, l = 'en') {
  return typeof j.org === 'string' ? j.org : j.org[l];
}

// Public FAQ (third person, so AI engines can quote it). Public rules: no brand names, no bot names, no BEP number, no 5,15–6,68 range.
export const FAQ = [
  {
    q: { id: 'Siapa Rifqy?', en: 'Who is Rifqy?' },
    a: {
      id: 'Rifqy Hazim adalah Ads & E-commerce Specialist dan AI Agent Orchestrator. Ia merancang dan mengarahkan sistem AI agent yang menjalankan operasional harian di Google Workspace dan platform iklan. Sejak Nov 2026 ia Ads Operation di The Circle Digital (TCD) secara full-time hybrid, sambil tetap freelance mengelola iklan marketplace di Tiga Pilar Utama Karya Sentosa.',
      en: 'Rifqy Hazim is an Ads & E-commerce Specialist and AI Agent Orchestrator. He designs and directs an AI-agent system that runs daily operations in Google Workspace and on ad platforms. Since November 2026 he has been in Ads Operation at The Circle Digital (TCD), full-time and hybrid, while freelancing on marketplace ads at Tiga Pilar Utama Karya Sentosa.',
    },
  },
  {
    q: { id: 'Apakah AI agent hanya memberi saran?', en: 'Do the AI agents only make recommendations?' },
    a: {
      id: 'Tidak. Seluruh aksi operasional bisa dieksekusi dan dijalankan penuh oleh AI agent, termasuk pembaruan sheet dan dokumen serta setup atau perubahan iklan. Approval adalah kebijakan tata kelola yang diatur per jenis aksi, bukan batasan kemampuan.',
      en: 'No. Operational actions can be executed in full by AI agents, including sheet and document updates and ad setup or changes. Approval is a governance policy set per action type, not a capability limit.',
    },
  },
  {
    q: { id: 'Bagaimana arsitektur dan alur kerjanya?', en: 'How do the architecture and workflow work?' },
    a: {
      id: 'Sistemnya enam lapis: kontrol manusia, orkestrasi, agen spesialis, pekerja latar, konektor API, serta state dan memori. Alur kerjanya 10 langkah, dari pemicu sampai laporan problem-first, dengan baca-ulang setelah setiap eksekusi.',
      en: 'The system has six layers: human control, orchestration, specialist agents, background workers, API connectors, and state and memory. The workflow has 10 steps, from the trigger to a problem-first report, with read-back after every execution.',
    },
  },
  {
    q: { id: 'Bagaimana data klien dijaga?', en: 'How is client data protected?' },
    a: {
      id: 'Kebijakan data dan kerahasiaan v1.2 memisahkan ruang data, menerapkan prinsip ZDR, dan melarang nama brand klien, angka sensitif, serta ID akun di output publik. Kredensial tidak pernah ditulis atau ditampilkan.',
      en: 'Data and confidentiality policy v1.2 separates data spaces, applies ZDR principles, and keeps client brand names, sensitive figures, and account IDs out of public outputs. Credentials are never written or displayed.',
    },
  },
  {
    q: { id: 'Apa hasil studi kasus Shopee Ads?', en: 'What were the Shopee Ads case results?' },
    a: {
      id: 'Untuk brand kecantikan global, pada tanggal 1–29 Des 2026 dibanding Jul–Nov 2026, blended ROAS dari 15,0× menjadi 22,2×, GMV iklan +50,6%, pesanan +73,9%, dan CPO −41,4%. Nama brand tidak dipublikasikan.',
      en: 'For a global beauty brand, comparing days 1–29 of December 2026 with July–November 2026, blended ROAS rose from 15.0× to 22.2×, ad GMV rose 50.6%, orders rose 73.9%, and CPO fell 41.4%. The brand is not named publicly.',
    },
  },
];

// Journey, updated from the Dec 2026 CVs. "PT." is omitted on the public site.
export const JOURNEY = [
  { yr: { id: '2008–2015', en: '2008–2015' }, org: 'SDIT Tunas Harapan Ilahi' },
  { yr: { id: '2015–2018', en: '2015–2018' }, org: 'MTs Husnul Khotimah' },
  { yr: { id: '2018–2021', en: '2018–2021' }, org: 'MA Husnul Khotimah' },
  { yr: { id: '2022–2025', en: '2022–2025' }, org: 'UIN Syarif Hidayatullah Jakarta, FDI' },
  { yr: { id: 'Sep 2024 – Apr 2026', en: 'Sep 2024 – Apr 2026' }, org: 'Tiga Pilar Utama Karya Sentosa', role: { id: 'Strategy & Networking / Vice Director / Marketing Executive', en: 'Strategy & Networking / Vice Director / Marketing Executive' } },
  { yr: { id: 'Apr – Mei 2025', en: 'Apr – May 2025' }, org: 'Lautan Berlian Utama Motors (Mitsubishi)', role: { id: 'Intern Sales Consultant', en: 'Intern Sales Consultant' } },
  { yr: { id: 'Jul – 10 Nov 2025', en: 'Jul – 10 Nov 2025' }, org: 'The Social Linked', role: { id: 'AI Content Creator · Prompt & Context Engineer', en: 'AI Content Creator · Prompt & Context Engineer' } },
  { yr: { id: 'Jan – Mar 2026', en: 'Jan – Mar 2026' }, org: 'Hacktiv8 Full Stack Developer Bootcamp', role: { id: 'Sertifikat partisipasi', en: 'Participation certificate' } },
  { yr: { id: 'Apr 2026 – sekarang', en: 'Apr 2026 – present' }, org: 'Tiga Pilar Utama Karya Sentosa', role: { id: 'Ads & E-commerce Specialist', en: 'Ads & E-commerce Specialist' }, type: { id: 'Freelance', en: 'Freelance' }, now: true },
  { yr: { id: 'Apr 2026 – sekarang', en: 'Apr 2026 – present' }, org: { id: 'Sistem multi-agen AI', en: 'Multi-agent AI system' }, role: { id: 'AI Agent Orchestration & Governance', en: 'AI Agent Orchestration & Governance' }, now: true },
  { yr: { id: 'Nov 2026 – sekarang', en: 'Nov 2026 – present' }, org: 'The Circle Digital (TCD)', role: { id: 'Ads Operation', en: 'Ads Operation' }, type: { id: 'Full-time · Hybrid', en: 'Full-time · Hybrid' }, now: true },
];
