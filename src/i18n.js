import { KEYWORD_COPY, PROPOSALS } from './keyword-copy.js';
// UI copy. Project, journey and contact facts live in content.js (verified, numbers verbatim).
export const dict = {
  id: {
    skip: 'Lompat ke konten',
    'nav.home': 'beranda', 'nav.me': 'aku', 'nav.now': 'sekarang', 'nav.work': 'kerja', 'nav.projects': 'proyek', 'nav.ask': 'tanya', 'nav.journey': 'jejak', 'nav.talk': 'ngobrol',
    'theme.auto': 'Tema: Auto (ikut sistem)', 'theme.light': 'Tema: Terang', 'theme.dark': 'Tema: Gelap', 'theme.label': 'Tema tampilan', 'theme.auto.s': 'Auto', 'theme.light.s': 'Terang', 'theme.dark.s': 'Gelap', 'lang.label': 'Bahasa',
    avail: 'Open buat kolaborasi',
    'title.a': 'Iklan', 'title.b': '& Agen',
    lead: 'Operasional harian di Google Workspace dan platform iklan dijalankan AI agent, dengan otonomi yang aku atur.',
    'v.ads': 'Versi Iklan', 'v.agent': 'Versi Agen',
    'stage.alt': 'Ilustrasi meja kerja Rifqy Hazim: versi iklan dengan dasbor iklan marketplace, dan versi agen dengan jaringan AI agent', 'scr.ads': 'DASBOR IKLAN', 'scr.agent': 'JARING AGEN',
    'bubble.ads': 'Lagi urus iklan', 'bubble.agent': 'Lagi nata agen',
    'scene.hint': 'geser kursor ke karakter · scroll buat masuk',
    'now.title': 'Lagi ngerjain apa', 'now.eyebrow': 'Lagi dikerjain',
    'now.s1': 'Saat ini saya Ads Operation di The Circle Digital (TCD) secara full-time hybrid (Nov 2026 – sekarang), sambil tetap freelance mengelola iklan marketplace dan mengarahkan sistem AI agent.',
    'now.s2': 'Di TCD saya mengelola kampanye multi-channel: Meta CPAS, Google Ads SEM/PMAX, TikTok Ads, dan Shopee Official Shop.',
    'mark.a': 'Iklan & marketplace', 'mark.b': 'Operasi toko', 'mark.c': 'Tim AI agent',
    'now.updated': 'Diperbarui Des 2026',
    'work.title': 'Cara aku kerja',
    'w1.h': 'Kerja harian dijalankan agen', 'w1.p': 'Konektor platform iklan, rekonsiliasi angka, dan pembaruan sheet serta dokumen dijalankan penuh oleh AI agent.',
    'w2.h': 'Approval itu kebijakan', 'w2.p': 'Aksi rutin jalan otomatis. Aksi berdampak besar lewat kartu persetujuan. Itu tata kelola, bukan batas kemampuan agen.',
    'w3.h': 'Enam lapis, sepuluh langkah', 'w3.p': 'Arsitektur enam lapis dan alur 10 langkah, dari pemicu sampai laporan problem-first, dengan baca-ulang setelah eksekusi.',
    'w4.h': 'Data klien tetap tertutup', 'w4.p': 'Kebijakan data v1.2 dan prinsip ZDR: ruang data terpisah, dan nol data klien di output publik.',
    'proj.title': 'Proyek pilihan',
    'agent.system': 'Lihat My AI Agent System Center',
    'agent.system.aria': 'Lihat My AI Agent System Center karya Rifqy Hazim (buka di tab baru)',
    'proj.a.alt': 'Kartu hasil Shopee Ads: blended ROAS 15,0× menjadi 22,2×, GMV iklan +50,6%, pesanan +73,9%, CPO −41,4%.',
    'proj.b.alt': '168 kesalahan entri data terdeteksi otomatis; laporan harian siap setiap pagi.',
    'proj.c.alt': 'Grafik omzet riil relatif per bulan untuk scale-up 3 toko marketplace.',
    'tag.ads': 'Iklan', 'tag.agent': 'Agen AI', 'tag.ecom': 'E-commerce', 'p.open': 'Lihat detail',
    'tools.title': 'Alat yang sering dipakai',
    't1': 'Shopee Ads', 't2': 'GMV Max Tokopedia/TikTok', 't3': 'Meta Ads CPAS', 't4': 'Google Ads', 't5': 'Google Workspace', 't6': 'Orkestrasi AI agent',
    'ask.title': 'Tanya aja soal',
    'a1': 'Shopee Ads berbasis agen', 'a2': 'Operasi Google Workspace', 'a3': 'Otonomi dan approval', 'a4': 'Arsitektur enam lapis', 'a5': 'Kebijakan data ZDR', 'a6': 'Scale-up toko marketplace',
    'faq.title': 'Tanya jawab', 'jr.title': 'Perjalanan', 'jr.now': 'sekarang',
    'photo.title': 'Ini aku', 'photo.alt': 'Rifqy Hazim di meja kerja dengan laptop',
    'talk.title': 'Yuk ngobrol', 'talk.h': 'Punya brief, toko, atau ide agen? Kirim aja.', 'talk.loc': 'Berbasis di Jakarta, Indonesia',
    'cta.send': 'Kirim pesan', 'cta.cv': 'Unduh CV', 'cta.cvShort': 'CV', 'cta.cvAria': 'Unduh CV (PDF)', 'cta.soon': 'segera', 'cta.cvSoon': 'CV menyusul, segera', top: 'Ke atas', 'links.label': 'Profil',
    'cur.link': 'Buka', 'cur.card': 'Lihat', 'cur.cta': 'Kirim', 'menu.open': 'Buka menu', 'menu.close': 'Tutup menu', 'menu.label': 'Menu navigasi', 'swipe': 'geser ke bawah buat tutup',
    loading: 'Menyiapkan meja kerja',
    'kerja.scan': 'Memindai versi diri', back: 'Kembali', 'cta.next': 'Proyek berikutnya',
    'detail.ctx': 'Konteks', 'detail.did': 'Yang aku kerjain', 'detail.res': 'Hasil', 'detail.links': 'Tautan',
    'sound.on': 'Nyalakan musik kafe', 'sound.off': 'Matikan musik',
    'vol.label': 'Volume musik', 'vol.short': 'Volume musik',
    'greet.title': 'Selamat datang!', 'greet.msg': 'Mau ditemani musik kafe sambil lihat-lihat?', 'greet.yes': 'Boleh, nyalakan', 'greet.no': 'Nggak usah, makasih', 'greet.close': 'Tutup', 'greet.note': 'Mulainya pelan kok, volumenya bisa diatur di tombol musik.',
    'greetBack.title': 'Selamat datang lagi!', 'greetBack.msgYes': 'Musik kafenya mau dinyalakan lagi?', 'greetBack.msgNo': 'Mau coba ditemani musik kafe kali ini?', 'greetBack.yes': 'Nyalakan musik', 'greetBack.no': 'Tanpa musik', 'greetBack.noteYes': 'Pilihan terakhirmu: dengan musik.', 'greetBack.noteNo': 'Pilihan terakhirmu: tanpa musik.',
    'upd.msg': 'Ada versi baru situs ini', 'upd.btn': 'Muat ulang', 'upd.later': 'Nanti', 'upd.auto': 'Otomatis dimuat ulang sebentar lagi',
  },
  en: {
    skip: 'Skip to content',
    'nav.home': 'home', 'nav.me': 'me', 'nav.now': 'now', 'nav.work': 'work', 'nav.projects': 'projects', 'nav.ask': 'ask', 'nav.journey': 'journey', 'nav.talk': 'talk',
    'theme.auto': 'Theme: Auto (follows system)', 'theme.light': 'Theme: Light', 'theme.dark': 'Theme: Dark', 'theme.label': 'Display theme', 'theme.auto.s': 'Auto', 'theme.light.s': 'Light', 'theme.dark.s': 'Dark', 'lang.label': 'Language',
    avail: 'Open for collabs',
    'title.a': 'Ads', 'title.b': '& Agents',
    lead: 'Daily work in Google Workspace and on ad platforms is run by AI agents, with autonomy I configure.',
    'v.ads': 'Ads Version', 'v.agent': 'Agent Version',
    'stage.alt': "Illustration of Rifqy Hazim's desk: the ads version with a marketplace ads dashboard, and the agent version with an AI agent network", 'scr.ads': 'ADS DASHBOARD', 'scr.agent': 'AGENT NETWORK',
    'bubble.ads': 'Running ads', 'bubble.agent': 'Setting up agents',
    'scene.hint': 'hover a character · scroll to enter',
    'now.title': "What I'm working on", 'now.eyebrow': 'In progress',
    'now.s1': "I'm currently in Ads Operation at The Circle Digital (TCD), full-time and hybrid (Nov 2026 – present), while freelancing on marketplace ads and directing an AI-agent system.",
    'now.s2': 'At TCD I run multi-channel campaigns: Meta CPAS, Google Ads SEM/PMAX, TikTok Ads, and Shopee Official Shop.',
    'mark.a': 'Ads & marketplace', 'mark.b': 'Store ops', 'mark.c': 'AI agent team',
    'now.updated': 'Updated Dec 2026',
    'work.title': 'How I work',
    'w1.h': 'Agents run the daily work', 'w1.p': 'Ad-platform connectors, reconciliation, and sheet and document updates are executed in full by AI agents.',
    'w2.h': 'Approval is a policy', 'w2.p': 'Routine actions run automatically. High-impact actions go through an approval card. That is governance, not a limit on what agents can do.',
    'w3.h': 'Six layers, ten steps', 'w3.p': 'A six-layer architecture and a 10-step flow, from the trigger to a problem-first report, with read-back after execution.',
    'w4.h': 'Client data stays closed', 'w4.p': 'Data policy v1.2 and ZDR principles: separated data spaces, and zero client data in public outputs.',
    'proj.title': 'Selected projects',
    'agent.system': 'View My AI Agent System Center',
    'agent.system.aria': 'View My AI Agent System Center by Rifqy Hazim (opens in a new tab)',
    'proj.a.alt': 'Shopee Ads result card: blended ROAS from 15.0× to 22.2×, ad GMV +50.6%, orders +73.9%, CPO −41.4%.',
    'proj.b.alt': '168 data entry errors caught automatically; the daily report is ready each morning.',
    'proj.c.alt': 'Chart of relative monthly real revenue for the 3-store marketplace scale-up.',
    'tag.ads': 'Ads', 'tag.agent': 'AI agents', 'tag.ecom': 'E-commerce', 'p.open': 'View details',
    'tools.title': 'Tools I use a lot',
    't1': 'Shopee Ads', 't2': 'Tokopedia/TikTok GMV Max', 't3': 'Meta Ads CPAS', 't4': 'Google Ads', 't5': 'Google Workspace', 't6': 'AI agent orchestration',
    'ask.title': 'Ask me about',
    'a1': 'Agent-driven Shopee Ads', 'a2': 'Google Workspace operations', 'a3': 'Autonomy and approval', 'a4': 'Six-layer architecture', 'a5': 'ZDR data policy', 'a6': 'Scaling marketplace stores',
    'faq.title': 'FAQ', 'jr.title': 'Journey', 'jr.now': 'now',
    'photo.title': 'This is me', 'photo.alt': 'Rifqy Hazim at his desk with a laptop',
    'talk.title': "Let's talk", 'talk.h': 'Got a brief, a store, or an agent idea? Just send it.', 'talk.loc': 'Based in Jakarta, Indonesia',
    'cta.send': 'Send a message', 'cta.cv': 'Download CV', 'cta.cvShort': 'CV', 'cta.cvAria': 'Download CV (PDF)', 'cta.soon': 'soon', 'cta.cvSoon': 'CV coming soon', top: 'Back to top', 'links.label': 'Profiles',
    'cur.link': 'Open', 'cur.card': 'View', 'cur.cta': 'Send', 'menu.open': 'Open menu', 'menu.close': 'Close menu', 'menu.label': 'Navigation menu', 'swipe': 'swipe down to close',
    loading: 'Setting up the desk',
    'kerja.scan': 'Scanning both versions', back: 'Back', 'cta.next': 'Next project',
    'detail.ctx': 'Context', 'detail.did': 'What I did', 'detail.res': 'Results', 'detail.links': 'Links',
    'sound.on': 'Turn on cafe music', 'sound.off': 'Turn music off',
    'vol.label': 'Music volume', 'vol.short': 'Music volume',
    'greet.title': 'Welcome in!', 'greet.msg': 'Care for some cafe music while you look around?', 'greet.yes': 'Yes, please', 'greet.no': 'No, thanks', 'greet.close': 'Close', 'greet.note': 'It starts soft, and the music button has a volume control.',
    'greetBack.title': 'Welcome back!', 'greetBack.msgYes': 'Shall I put the cafe music on again?', 'greetBack.msgNo': 'Care to try some cafe music this time?', 'greetBack.yes': 'Play the music', 'greetBack.no': 'No music', 'greetBack.noteYes': 'Your last choice: with music.', 'greetBack.noteNo': 'Your last choice: without music.',
    'upd.msg': 'A new version of this site is ready', 'upd.btn': 'Reload', 'upd.later': 'Later', 'upd.auto': 'Reloads by itself in a moment',
  },
};

const listeners = new Set();
let current = 'id';
export const t = (k) => dict[current][k] ?? dict.id[k] ?? k;
export const lang = () => current;
export function onLang(fn) { listeners.add(fn); }
/** Apply UI copy for language l to any document (the live page, or the build-time prerender). */
export function applyDict(doc, l) {
  const tr = (k) => dict[l][k] ?? dict.id[k] ?? k;
  doc.documentElement.setAttribute('lang', l);
  doc.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = tr(el.getAttribute('data-i18n')); });
  doc.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', tr(el.getAttribute('data-i18n-aria'))); });
  doc.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.setAttribute('alt', tr(el.getAttribute('data-i18n-alt'))); });
  doc.querySelectorAll('[data-lang-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-btn') === l)));
}
if (KEYWORD_COPY) for (const l of ['id', 'en']) Object.assign(dict[l], PROPOSALS.dict[l]); // keyword copy proposals (off by default)
// Each language has its own indexable URL: / (Indonesian) and /en/ (English).
export const langPath = (l) => (l === 'en' ? '/en/' : '/');
export const pathLang = (p) => (/^\/en(\/|$)/.test(p) ? 'en' : 'id');
// Page title + descriptions per language (used by the build-time prerender and on a live language switch).
export const SEO = {
  id: {
    title: 'Rifqy Hazim · Ads & E-commerce Specialist · AI Agent Orchestrator',
    desc: 'Rifqy Hazim, Ads & E-commerce Specialist · AI Agent Orchestrator. Operasi Google Workspace dan Shopee Ads dijalankan AI agent, dengan ROAS dari invoice.',
    ogDesc: 'Ads & E-commerce Specialist di Jakarta: operasi Google Workspace dan iklan marketplace dijalankan AI agent, termasuk studi kasus Shopee Ads.',
    ogAlt: 'Rifqy Hazim, Ads & E-commerce Specialist dan AI Agent Orchestrator: meja kerja 3D dengan dua versi diri, versi iklan dan versi agen AI',
    locale: 'id_ID',
  },
  en: {
    title: 'Rifqy Hazim · Ads & E-commerce Specialist · AI Agent Orchestrator',
    desc: 'Rifqy Hazim, Ads & E-commerce Specialist · AI Agent Orchestrator. Google Workspace operations and Shopee Ads run by AI agents, with ROAS from invoices.',
    ogDesc: 'Ads and e-commerce specialist in Jakarta: Google Workspace operations and marketplace ads run by AI agents, including a Shopee Ads case study.',
    ogAlt: 'Rifqy Hazim, Ads & E-commerce Specialist and AI Agent Orchestrator: a 3D desk with two versions of him, the ads version and the AI agent version',
    locale: 'en_US',
  },
};
export function setLang(l, { push = true } = {}) {
  current = l === 'en' ? 'en' : 'id';
  applyDict(document, current);
  // keep the address bar on the matching language URL (same page, no reload), and the head in sync
  if (push && pathLang(location.pathname) !== current) history.replaceState(history.state, '', langPath(current) + location.search + location.hash);
  document.querySelector('meta[name="description"]')?.setAttribute('content', SEO[current].desc);
  const alt = document.querySelector(`link[rel="alternate"][hreflang="${current}"]`);
  if (alt) document.querySelector('link[rel="canonical"]')?.setAttribute('href', alt.getAttribute('href'));
  document.title = SEO[current].title;
  listeners.forEach((fn) => fn(current));
}
export function initLang() {
  // the URL decides the language (so / and /en/ are stable for search engines); the old saved choice is cleared
  try { localStorage.removeItem('rh-lang'); } catch {}
  setLang(pathLang(location.pathname), { push: false });
}
