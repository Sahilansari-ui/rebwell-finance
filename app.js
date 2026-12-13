// =========================================================================
// LINE 4 PAR APNA GROMO LINK (https:// KE SAATH) AUR LINE 5 PAR WHATSAPP NO. DALO
// =========================================================================
const GROMO_WEBSITE_URL = 'sales.gromo.in/gp-website/g/aVqzfTea8Y1Q3f0xaRiQN';
const INSURANCE_WHATSAPP = '917900505784';

function fixUrl(u) {
  const s = String(u || '').trim();
  return /^https?:\/\//i.test(s) ? s : 'https://' + s;
}

const INSURANCE_URL = `https://wa.me/${INSURANCE_WHATSAPP}?text=${encodeURIComponent('Hi, mujhe apni Bike / Car / Commercial vehicle ka best insurance quote chahiye (via RebWell Finance).')}`;

const PARTNER_DEALS = [
  { art: 'cibil', badge: '100% FREE TOOL', title: 'Free CIBIL Score & Vehicle Challan Check', desc: 'Apna credit score aur gaadi ka pending challan 30 second mein free check karein.', cta: 'Free Check Karo →', url: GROMO_WEBSITE_URL },
  { art: 'bank', badge: 'ZERO BALANCE', title: 'Zero-Balance Savings Account (Kotak 811 / Airtel / Jio)', desc: 'Koi minimum balance nahi, 5 min Video KYC aur instant virtual debit card.', cta: 'Account Kholo →', url: GROMO_WEBSITE_URL },
  { art: 'card', badge: 'LIFETIME FREE', title: 'Top Credit Cards & Instant Personal Loan', desc: 'Axis, Unity, Moneyview & InCred — apni eligibility aur best limit abhi check karein.', cta: 'Apply Now →', url: GROMO_WEBSITE_URL },
  { art: 'demat', badge: 'DEMAT & INVEST', title: 'Free Demat Account & High-Return Investments', desc: 'Paytm Money, Kotak Neo, Bajaj Finserv & Jiraaf — zero paperwork online setup.', cta: 'Start Investing →', url: GROMO_WEBSITE_URL },
  { art: 'insurance', badge: 'INSTANT QUOTE', title: 'Bike / Car / Commercial Vehicle Insurance', desc: 'Lowest renewal price aur zero paperwork — direct WhatsApp par instant quote paayein.', cta: '💬 WhatsApp par Quote Lo', url: INSURANCE_URL }
];

// CRISP HD FINTECH CARD BANNERS (0ms Instant Load • Offline Ready)
function dealBannerSVG(kind) {
  if (kind === 'cibil') {
    return `<svg viewBox="0 0 420 130" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b1b2b"/><stop offset="100%" stop-color="#0a2e2a"/></linearGradient></defs>
      <rect width="420" height="130" fill="url(#g1)"/>
      <circle cx="360" cy="20" r="70" fill="#10b981" fill-opacity="0.14"/>
      <path d="M55 96 A62 62 0 0 1 179 96" fill="none" stroke="#1e293b" stroke-width="14" stroke-linecap="round"/>
      <path d="M55 96 A62 62 0 0 1 117 34" fill="none" stroke="#f59e0b" stroke-width="14" stroke-linecap="round"/>
      <path d="M117 34 A62 62 0 0 1 174 74" fill="none" stroke="#10b981" stroke-width="14" stroke-linecap="round"/>
      <text x="117" y="84" text-anchor="middle" fill="#fff" font-size="26" font-weight="800" font-family="system-ui">821</text>
      <text x="117" y="102" text-anchor="middle" fill="#34d399" font-size="10" font-weight="800" font-family="system-ui">EXCELLENT</text>
      <rect x="218" y="28" width="174" height="32" rx="10" fill="rgba(255,255,255,0.08)" stroke="rgba(52,211,153,0.35)"/>
      <text x="305" y="49" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800" font-family="system-ui">✓ FREE CREDIT REPORT</text>
      <rect x="218" y="70" width="174" height="32" rx="10" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.35)"/>
      <text x="305" y="91" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="800" font-family="system-ui">🚗 VEHICLE CHALLAN CHECK</text>
    </svg>`;
  }
  if (kind === 'bank') {
    return `<svg viewBox="0 0 420 130" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0c1930"/><stop offset="100%" stop-color="#0f3443"/></linearGradient>
      <linearGradient id="c2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs>
      <rect width="420" height="130" fill="url(#g2)"/>
      <circle cx="80" cy="115" r="75" fill="#0ea5e9" fill-opacity="0.14"/>
      <rect x="26" y="18" width="164" height="94" rx="14" fill="url(#c2)"/>
      <rect x="40" y="36" width="26" height="19" rx="4" fill="#fde047" fill-opacity="0.9"/>
      <text x="176" y="38" text-anchor="end" fill="#fff" font-size="11" font-weight="800" font-family="system-ui">ZERO BAL</text>
      <text x="40" y="84" fill="#fff" font-size="11" font-weight="700" letter-spacing="2" font-family="system-ui">•••• 8110 2026</text>
      <text x="40" y="100" fill="#ecfeff" font-size="9" font-weight="700" font-family="system-ui">VIRTUAL DEBIT CARD</text>
      <text x="214" y="48" fill="#38bdf8" font-size="11" font-weight="800" font-family="system-ui">DIGITAL SAVINGS A/C</text>
      <text x="214" y="72" fill="#fff" font-size="18" font-weight="800" font-family="system-ui">₹0 Min. Balance</text>
      <text x="214" y="96" fill="#94a3b8" font-size="11" font-weight="700" font-family="system-ui">Kotak 811 • Airtel • Jio</text>
    </svg>`;
  }
  if (kind === 'card') {
    return `<svg viewBox="0 0 420 130" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#151026"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs>
      <rect width="420" height="130" fill="url(#g3)"/>
      <circle cx="330" cy="95" r="78" fill="#a855f7" fill-opacity="0.18"/>
      <g transform="rotate(-7 105 68)">
        <rect x="24" y="24" width="150" height="86" rx="13" fill="#1e293b" stroke="rgba(255,255,255,0.2)"/>
        <rect x="38" y="42" width="24" height="17" rx="4" fill="url(#gold)"/>
        <text x="160" y="42" text-anchor="end" fill="#fbbf24" font-size="10" font-weight="800" font-family="system-ui">PLATINUM</text>
        <text x="38" y="88" fill="#e2e8f0" font-size="10" font-weight="700" letter-spacing="1.5" font-family="system-ui">4592 •••• 9012</text>
      </g>
      <g transform="rotate(6 145 78)">
        <rect x="68" y="30" width="144" height="82" rx="13" fill="linear-gradient(#0f172a,#020617)" style="fill:#0b1220" stroke="#fbbf24" stroke-width="1.2"/>
        <rect x="82" y="46" width="24" height="17" rx="4" fill="url(#gold)"/>
        <text x="198" y="46" text-anchor="end" fill="#34d399" font-size="10" font-weight="800" font-family="system-ui">RuPay UPI</text>
        <text x="82" y="92" fill="#f8fafc" font-size="10" font-weight="800" font-family="system-ui">LIFETIME FREE CARD</text>
      </g>
      <text x="234" y="50" fill="#fbbf24" font-size="11" font-weight="800" font-family="system-ui">CARDS &amp; INSTANT LOANS</text>
      <text x="234" y="75" fill="#fff" font-size="17" font-weight="800" font-family="system-ui">₹0 Joining Fee</text>
      <text x="234" y="98" fill="#cbd5e1" font-size="11" font-weight="700" font-family="system-ui">Axis • Unity • Moneyview</text>
    </svg>`;
  }
  if (kind === 'demat') {
    return `<svg viewBox="0 0 420 130" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#09191f"/><stop offset="100%" stop-color="#111827"/></linearGradient></defs>
      <rect width="420" height="130" fill="url(#g4)"/>
      <polyline points="20,104 68,86 105,94 152,58 195,68 242,32 280,40" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="20,104 68,86 105,94 152,58 195,68 242,32 280,40 280,130 20,130" fill="#10b981" fill-opacity="0.14"/>
      <rect x="44" y="72" width="8" height="24" rx="3" fill="#34d399"/><rect x="86" y="64" width="8" height="32" rx="3" fill="#38bdf8"/>
      <rect x="132" y="50" width="8" height="46" rx="3" fill="#34d399"/><rect x="176" y="42" width="8" height="54" rx="3" fill="#10b981"/>
      <rect x="236" y="24" width="160" height="82" rx="14" fill="rgba(15,23,42,0.82)" stroke="rgba(16,185,129,0.35)"/>
      <text x="252" y="49" fill="#34d399" font-size="11" font-weight="800" font-family="system-ui">▲ WEALTH &amp; DEMAT</text>
      <text x="252" y="73" fill="#fff" font-size="16" font-weight="800" font-family="system-ui">₹0 Account Open</text>
      <text x="252" y="93" fill="#94a3b8" font-size="10" font-weight="700" font-family="system-ui">Kotak Neo • Paytm Money</text>
    </svg>`;
  }
  return `<svg viewBox="0 0 420 130" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="g5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b1f3a"/><stop offset="100%" stop-color="#064e3b"/></linearGradient></defs>
    <rect width="420" height="130" fill="url(#g5)"/>
    <circle cx="98" cy="65" r="56" fill="#10b981" fill-opacity="0.16"/>
    <path d="M98 22 L138 38 V68 C138 92 120 107 98 114 C76 107 58 92 58 68 V38 Z" fill="#10b981" fill-opacity="0.24" stroke="#34d399" stroke-width="3"/>
    <path d="M84 68 L94 78 L114 56" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="174" y="48" fill="#6ee7b7" font-size="11" font-weight="800" font-family="system-ui">INSTANT POLICY PDF</text>
    <text x="174" y="73" fill="#fff" font-size="18" font-weight="800" font-family="system-ui">Bike • Car • Truck</text>
    <text x="174" y="96" fill="#cbd5e1" font-size="11" font-weight="700" font-family="system-ui">Best Renewal Discount on WhatsApp</text>
  </svg>`;
}

const CATEGORIES = {
  Salary:    { icon: '💼', color: '#10b981' },
  Income:    { icon: '💰', color: '#22c55e' },
  Bills:     { icon: '⚡', color: '#a855f7' },
  Food:      { icon: '🍔', color: '#f43f5e' },
  Groceries: { icon: '🛒', color: '#0ea5e9' },
  Fuel:      { icon: '⛽', color: '#f59e0b' },
  Travel:    { icon: '🚕', color: '#06b6d4' },
  Shopping:  { icon: '🛍️', color: '#ec4899' },
  Family:    { icon: '🏠', color: '#f97316' },
  Health:    { icon: '💊', color: '#14b8a6' },
  Fun:       { icon: '🎬', color: '#8b5cf6' },
  Khata:     { icon: '📒', color: '#eab308' },
  General:   { icon: '🧾', color: '#6366f1' }
};

const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const I18N = {
  hinglish: {
    brandSub: 'Smart Paisa Manager', netBalance: 'NET BALANCE', incomeLbl: 'INCOME', expenseLbl: 'EXPENSE', safeDaily: 'SAFE / DAY',
    budgetUsage: 'Monthly Budget Usage', smartAddTitle: '⚡ Automagic Smart-Add', modeAuto: '✨ Auto', modeExp: '− Kharcha', modeInc: '+ Income',
    smartPlaceholder: 'Likho: 40 chay, 5000 ghar se aaye, 200petrol...', addBtn: 'Add', analyticsTitle: '📊 Poora Kharcha Breakdown', recentTitle: '📋 Poora Hisaab',
    fAll: 'All', fExp: 'Kharcha', fInc: 'Income', searchPh: 'Search karo (chay, petrol, salary)...',
    khataGet: 'MUJHE LENA HAI', khataGive: 'MUJHE DENA HAI', newKhata: '📒 Naya Udhaar / Split Jodo', saveKhata: 'Khata Entry Save Karo', activeKhata: 'Active Khata List',
    emiTitle: '🏦 Loan / Bike EMI Calculator', sipTitle: '📈 SIP Wealth Calculator', goalsTitle: '🎯 Savings Goals', addGoalBtn: 'Goal Add Karo',
    dealsTitle: '🎁 RebWell Verified Finance Offers', dealsDesc: 'Free CIBIL score, zero-balance accounts, credit cards, loans & insurance.',
    cardTitle: '🔥 WhatsApp / Insta Status Card', navHome: 'Home', navKhata: 'Khata', navTools: 'Tools', navDeals: 'Deals', navCard: 'Card',
    settingsTitle: '⚙️ RebWell Settings', themeLbl: 'App Theme (Dark / Light)', langLbl: 'Language / Bhasha',
    nameLbl: 'Aapka Naam', salaryLbl: 'Monthly Salary (₹)', budgetLbl: 'Monthly Budget (₹)', upiLbl: 'Aapka UPI ID',
    saveSetBtn: 'Settings Save Karo', clearAllBtn: '🗑️ Saara Data Clear Karo', editTitle: '✏️ Entry Edit Karo', saveChangesBtn: 'Changes Save Karo',
    emptyTxn: 'Is mahine koi entry nahi hai. Upar se naya hisaab add karo!', emptyChart: 'Is mahine kharcha add karte hi saari categories ka Donut Chart dikhega.',
    salaryBtn: '💼 + Salary Add Karo', scoreGreat: '🔥 Solid! Top savers mein ho', scoreGood: '👍 Badhiya control chal raha hai',
    scoreMid: '⚡ Budget par thoda dhyan do', scoreLow: '⚠️ Kharcha budget se upar gaya!', scoreStart: 'Shuruat karo! Apni salary aur kharcha jodo'
  },
  hindi: {
    brandSub: 'स्मार्ट पैसा मैनेजर', netBalance: 'कुल बचत', incomeLbl: 'आमदनी', expenseLbl: 'खर्चा', safeDaily: 'रोज़ का बजट',
    budgetUsage: 'मासिक बजट का उपयोग', smartAddTitle: '⚡ ऑटोमैजिक स्मार्ट-ऐड', modeAuto: '✨ ऑटो', modeExp: '− खर्चा', modeInc: '+ आमदनी',
    smartPlaceholder: 'लिखें: 40 चाय, 5000 घर से आए, 200 पेट्रोल...', addBtn: 'जोड़ें', analyticsTitle: '📊 पूरा खर्चा ब्यौरा', recentTitle: '📋 पूरा हिसाब',
    fAll: 'सभी', fExp: 'खर्चा', fInc: 'आमदनी', searchPh: 'खोजें (चाय, पेट्रोल, सैलरी)...',
    khataGet: 'मुझे लेना है', khataGive: 'मुझे देना है', newKhata: '📒 नया उधार / खाता जोड़ें', saveKhata: 'खाता सेव करें', activeKhata: 'बकाया खाता लिस्ट',
    emiTitle: '🏦 लोन / बाइक EMI कैलकुलेटर', sipTitle: '📈 SIP वेल्थ कैलकुलेटर', goalsTitle: '🎯 सेविंग्स गोल', addGoalBtn: 'लक्ष्य जोड़ें',
    dealsTitle: '🎁 RebWell वेरिफाइड ऑफर्स', dealsDesc: 'फ्री CIBIL स्कोर, जीरो-बैलेंस अकाउंट, क्रेडिट कार्ड, लोन और बीमा।',
    cardTitle: '🔥 व्हाट्सऐप / इंस्टा स्टेटस कार्ड', navHome: 'होम', navKhata: 'खाता', navTools: 'टूल्स', navDeals: 'ऑफर्स', navCard: 'कार्ड',
    settingsTitle: '⚙️ RebWell सेटिंग्स', themeLbl: 'ऐप थीम (डार्क / लाइट)', langLbl: 'भाषा चुनें',
    nameLbl: 'आपका नाम', salaryLbl: 'मासिक सैलरी (₹)', budgetLbl: 'मासिक बजट (₹)', upiLbl: 'आपका UPI ID',
    saveSetBtn: 'सेटिंग्स सेव करें', clearAllBtn: '🗑️ पूरा डेटा साफ करें', editTitle: '✏️ एंट्री एडिट करें', saveChangesBtn: 'बदलाव सेव करें',
    emptyTxn: 'इस महीने कोई एंट्री नहीं है। ऊपर से नया हिसाब जोड़ें!', emptyChart: 'खर्चा जोड़ते ही सभी कैटेगरी का लाइव चार्ट दिखेगा।',
    salaryBtn: '💼 + सैलरी जोड़ें', scoreGreat: '🔥 शानदार! आपकी बचत बढ़िया है', scoreGood: '👍 बजट नियंत्रण में है',
    scoreMid: '⚡ खर्चे पर थोड़ा ध्यान दें', scoreLow: '⚠️ बजट से ज़्यादा खर्चा हो रहा है!', scoreStart: 'शुरुआत करें! अपनी सैलरी और खर्चा जोड़ें'
  },
  english: {
    brandSub: 'Smart Money OS', netBalance: 'NET BALANCE', incomeLbl: 'INCOME', expenseLbl: 'EXPENSE', safeDaily: 'SAFE / DAY',
    budgetUsage: 'Monthly Budget Usage', smartAddTitle: '⚡ Automagic Smart-Add', modeAuto: '✨ Auto', modeExp: '− Expense', modeInc: '+ Income',
    smartPlaceholder: 'Type: 40 tea, 5000 got from home, 200petrol...', addBtn: 'Add', analyticsTitle: '📊 Full Spending Breakdown', recentTitle: '📋 Transaction Ledger',
    fAll: 'All', fExp: 'Expense', fInc: 'Income', searchPh: 'Search transactions...',
    khataGet: 'TO RECEIVE', khataGive: 'TO PAY', newKhata: '📒 Add Udhaar / Split', saveKhata: 'Save Khata Entry', activeKhata: 'Active Khata List',
    emiTitle: '🏦 Loan / Bike EMI Calculator', sipTitle: '📈 SIP Wealth Calculator', goalsTitle: '🎯 Savings Goals', addGoalBtn: 'Add Goal',
    dealsTitle: '🎁 RebWell Verified Offers', dealsDesc: 'Free CIBIL score, zero-balance accounts, credit cards, loans & insurance.',
    cardTitle: '🔥 WhatsApp / Insta Status Card', navHome: 'Home', navKhata: 'Khata', navTools: 'Tools', navDeals: 'Deals', navCard: 'Card',
    settingsTitle: '⚙️ RebWell Settings', themeLbl: 'App Theme (Dark / Light)', langLbl: 'Select Language',
    nameLbl: 'Your Name', salaryLbl: 'Monthly Salary (₹)', budgetLbl: 'Monthly Budget (₹)', upiLbl: 'Your UPI ID',
    saveSetBtn: 'Save Settings', clearAllBtn: '🗑️ Clear All Data', editTitle: '✏️ Edit Transaction', saveChangesBtn: 'Save Changes',
    emptyTxn: 'No entries in this month yet. Add one above!', emptyChart: 'Add an expense to see the full category Donut Chart.',
    salaryBtn: '💼 + Add Salary', scoreGreat: '🔥 Excellent saving habit!', scoreGood: '👍 Great control on your money',
    scoreMid: '⚡ Watch your monthly spending', scoreLow: '⚠️ Spending crossed your budget!', scoreStart: 'Get started! Add salary or expense'
  }
};

const STORE_KEY = 'rebwell_finance_v1';
let filterMode = 'all', catFilter = '', addMode = 'auto';
let manualPrevType = null, manualPrevCat = null, manualPrevPay = null, manualPrevDate = null;
let selectedMonth = getCurrentMonthKey();
let state = loadState();

function getTodayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function getCurrentMonthKey() { return getTodayIso().slice(0, 7); }
function formatShortDate(iso) { const [y, m, d] = iso.split('-'); return `${d} ${MONTHS_SHORT[parseInt(m, 10) - 1] || ''}`; }
function formatMonthLabel(key) { if (key === 'ALL') return 'All Time'; const [y, m] = key.split('-'); return `${MONTHS_SHORT[parseInt(m, 10) - 1]} ${y}`; }
function getTxnIsoDate(x) {
  if (x.isoDate && /^\d{4}-\d{2}-\d{2}$/.test(x.isoDate)) return x.isoDate;
  const yr = (x.id && x.id > 1700000000000) ? new Date(x.id).getFullYear() : new Date().getFullYear();
  if (x.date) {
    const m = String(x.date).match(/(\d{1,2})\s+([A-Za-z]{3})/);
    if (m) {
      const mi = MONTHS_SHORT.findIndex(s => s.toLowerCase() === m[2].toLowerCase());
      if (mi >= 0) return `${yr}-${String(mi + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
    }
  }
  const d = (x.id && x.id > 1700000000000) ? new Date(x.id) : new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function getDefaultInputDate() {
  if (selectedMonth === 'ALL' || selectedMonth === getCurrentMonthKey()) return getTodayIso();
  const [y, m] = selectedMonth.split('-').map(Number);
  return `${y}-${String(m).padStart(2, '0')}-${String(new Date(y, m, 0).getDate()).padStart(2, '0')}`;
}
function defaultState() {
  return { profile: { name: 'RebWell User', upi: '', salary: 0, budget: 15000, privacy: false, theme: 'dark', lang: 'hinglish' }, txns: [], khata: [], goals: [] };
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const p = JSON.parse(raw);
    const txns = Array.isArray(p.txns) ? p.txns.map(x => { const iso = getTxnIsoDate(x); return Object.assign({}, x, { isoDate: iso, date: x.date || formatShortDate(iso) }); }) : [];
    return { profile: Object.assign(defaultState().profile, p.profile || {}), txns, khata: Array.isArray(p.khata) ? p.khata : [], goals: Array.isArray(p.goals) ? p.goals : [] };
  } catch { return defaultState(); }
}
function saveState() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
function t(k) { return (I18N[state.profile.lang] || I18N.hinglish)[k] || k; }
function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.style.display = 'block'; clearTimeout(window._t); window._t = setTimeout(() => el.style.display = 'none', 2400); }
function esc(s) { return String(s || '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
function fmt(n) { if (state.profile.privacy) return '₹ ••••'; return (n < 0 ? '-₹' : '₹') + Math.round(Math.abs(Number(n) || 0)).toLocaleString('en-IN'); }
function fmtAlways(n) { return '₹' + Math.round(Math.abs(Number(n) || 0)).toLocaleString('en-IN'); }
function getVisibleTxns() { return selectedMonth === 'ALL' ? state.txns : state.txns.filter(x => getTxnIsoDate(x).slice(0, 7) === selectedMonth); }

function changeMonth(delta) {
  const base = selectedMonth === 'ALL' ? getCurrentMonthKey() : selectedMonth;
  const [y, m] = base.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  selectedMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  catFilter = ''; renderAll();
}
function toggleAllMonths() { selectedMonth = selectedMonth === 'ALL' ? getCurrentMonthKey() : 'ALL'; catFilter = ''; renderAll(); }
function renderMonthBar() { document.getElementById('monthLabel').textContent = formatMonthLabel(selectedMonth); document.getElementById('monthAllBtn').classList.toggle('active', selectedMonth === 'ALL'); }
function populateCategorySelects() {
  const opts = Object.keys(CATEGORIES).map(k => `<option value="${k}">${CATEGORIES[k].icon} ${k}</option>`).join('');
  document.getElementById('prevCat').innerHTML = opts; document.getElementById('editCat').innerHTML = opts;
}
function applyTheme() {
  const isLight = state.profile.theme === 'light';
  document.body.classList.toggle('light', isLight);
  document.getElementById('themeBtn').textContent = isLight ? '☀️' : '🌙';
  document.getElementById('metaTheme').content = isLight ? '#f1f5f9' : '#070a10';
  document.getElementById('opt-dark').classList.toggle('active', !isLight);
  document.getElementById('opt-light').classList.toggle('active', isLight);
}
function setTheme(m) { state.profile.theme = m; saveState(); applyTheme(); toast(m === 'light' ? 'Light Mode ON ☀️' : 'Dark Mode ON 🌙'); }
function toggleTheme() { setTheme(state.profile.theme === 'light' ? 'dark' : 'light'); }
function applyLang() {
  const lang = state.profile.lang || 'hinglish';
  document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.getAttribute('data-i18n'); if (I18N[lang][k]) el.textContent = I18N[lang][k]; });
  document.getElementById('brandSub').textContent = t('brandSub');
  document.getElementById('smartInput').placeholder = t('smartPlaceholder');
  document.getElementById('searchTxn').placeholder = t('searchPh');
  document.getElementById('langQuickBtn').textContent = lang === 'hindi' ? '🌐 हिं' : lang === 'english' ? '🌐 EN' : '🌐 HN';
  ['hinglish','hindi','english'].forEach(l => document.getElementById('opt-' + l).classList.toggle('active', l === lang));
  renderAll();
}
function setLang(l) { state.profile.lang = l; saveState(); applyLang(); toast('Language updated!'); }
function cycleLang() { const o = ['hinglish','hindi','english']; setLang(o[(o.indexOf(state.profile.lang || 'hinglish') + 1) % 3]); }
function switchTab(id) {
  document.querySelectorAll('.tab-page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === id));
  document.getElementById('tab-' + id).classList.add('active');
  if (id === 'card') drawCard();
}
function togglePrivacy() { state.profile.privacy = !state.profile.privacy; saveState(); renderAll(); drawCard(); toast(state.profile.privacy ? 'Privacy Mode ON 🔒' : 'Privacy Mode OFF 👁️'); }
function quickAddSalary() {
  const amt = parseFloat(prompt('Monthly Salary / Income kitni add karni hai? (₹)', state.profile.salary > 0 ? String(state.profile.salary) : '25000'));
  if (!amt || amt <= 0) return;
  const iso = getDefaultInputDate(); state.profile.salary = amt;
  state.txns.unshift({ id: Date.now(), type: 'income', amount: amt, title: 'Monthly Salary', category: 'Salary', payMode: 'Bank', isoDate: iso, date: formatShortDate(iso) });
  saveState(); renderAll(); toast('+ ' + fmtAlways(amt) + ' Salary added! 💼');
}
function setAddMode(mode) { addMode = mode; manualPrevType = null; ['auto','expense','income'].forEach(m => document.getElementById('mode-' + m).classList.toggle('active', m === mode)); updateLivePreview(); }

function parseSmartText(raw) {
  if (!raw || !raw.trim()) return null;
  const cleaned = raw.replace(/(?:a\/c|ac|acct|account|card|xx|\*{2,})\s*[-:]?\s*\d{3,6}/gi, ' ').trim();
  const match = cleaned.match(/(?:rs\.?|inr|₹)?\s*(\d+(?:,\d+)*(?:\.\d{1,2})?)/i);
  if (!match) return null;
  const amount = parseFloat(match[1].replace(/,/g, ''));
  if (!amount || amount <= 0) return null;
  const spaced = cleaned.replace(/(\d)([a-zA-Z\u0900-\u097F])/g, '$1 $2').replace(/([a-zA-Z\u0900-\u097F])(\d)/g, '$1 $2');
  const lower = spaced.toLowerCase();

  const incomingPhrase = /(se\s+(aaye|aaya|aayi|aye|aya|mile|mila|mili|liye|liya|li)|ne\s+(diye|diya|bheje|bheja|daale|daala|di)|wapas\s+(mile|mila|aaye|aaya)|received\s+from|got\s+from|taken\s+from|sent\s+by|given\s+by|returned\s+by|from\s+(home|ghar|dad|papa|mom|mummy|brother|bhai|friend|dost|client|boss|office)|से\s+(आए|आया|आई|मिले|मिला|मिली|लिए|लिया)|ने\s+(दिए|दिया|भेजे|भेजा)|वापस\s+(मिले|मिला|आए))/i.test(lower);
  const outgoingPhrase = /(ko\s+(diye|diya|bheje|bheja|paid|sent|de\s+diye)|ghar\s+(bheje|bheja|diye|diya)|paid\s+to|gave\s+to|sent\s+to|lent\s+to|transfer\s+to|को\s+(दिए|दिया|भेजे|भेजा)|घर\s+(भेजे|भेजा|दिए))/i.test(lower);
  const salaryHit = /(salary|sellery|sallery|salry|selry|selary|tankhwa|tankha|vetan|pagar|stipend|सैलरी|तनख्वाह|वेतन)/i.test(lower);
  const incomeWord = salaryHit || /(credited|credit|received|recd|income|kamai|aamdani|profit|commission|bonus|refund|cashback|mila|mile|mili|aaya|aaye|aye|earned|deposit|jama|dividend|आमदनी|कमाई|बोनस|कमीशन|रिफंड)/i.test(lower);
  const expenseWord = /(debited|debit|spent|paid|kharch|kharcha|withdrawn|bill|petrol|rashan|ration|chai|chay|tea|recharge|rent|emi|खर्च|खर्चा)/i.test(lower);

  let type = addMode === 'income' ? 'income' : addMode === 'expense' ? 'expense' : incomingPhrase ? 'income' : outgoingPhrase ? 'expense' : (incomeWord && !expenseWord) ? 'income' : 'expense';
  let category = type === 'income' ? (salaryHit ? 'Salary' : 'Income') : 'General';
  if (type === 'expense') {
    if (/(petrol|patrol|diesel|deisel|cng|fuel|bike service|car service|puncture|panchar|fastag|toll|oil change|पेट्रोल|डीजल|सीएनजी)/i.test(lower)) category = 'Fuel';
    else if (/(chay|chai|chaay|tea|coffee|kafi|samosa|kachori|pakoda|jalebi|nashta|nasta|breakfast|lunch|dinner|khana|khaana|roti|paratha|chole|bhature|rajma|paneer|chicken|mutton|egg|anda|ande|omelette|bhurji|biryani|momos|momo|chowmein|noodles|maggi|burger|pizza|sandwich|roll|dhaba|hotel|canteen|restaurant|zomato|swiggy|mithai|sweet|icecream|juice|shake|lassi|cold drink|pepsi|coke|biscuit|namkeen|snacks|snack|panipuri|golgappe|chaat|dosa|idli|poha|thali|tiffin|mess|चाय|खाना|नाश्ता|रोटी|समोसा|मोमो|मिठाई|अंडा|चिकन|पनीर|होटल|ढाबा|बिरयानी|पिज्जा)/i.test(lower)) category = 'Food';
    else if (/(rashan|raashan|ration|kirana|sabzi|sabji|veggies|vegetable|fruit|fruits|fal|kela|banana|seb|apple|doodh|dudh|milk|dahi|curd|ghee|makkhan|butter|bread|atta|aata|chawal|rice|dal|daal|tel|oil|masala|cheeni|sugar|namak|salt|grocery|groceries|blinkit|zepto|instamart|dmart|bigbasket|supermarket|राशन|किराना|सब्जी|सब्ज़ी|फल|दूध|दही|घी|आटा|चावल|दाल|ब्रेड)/i.test(lower)) category = 'Groceries';
    else if (/(recharge|jio|airtel|vi|bsnl|wifi|broadband|fiber|bijli|electricity|light bill|water|pani|gas|cylinder|lpg|rent|kiraya|emi|loan|kist|insurance|bima|policy|fees|fee|school|tuition|रिचार्ज|बिजली|किराया|गैस|सिलेंडर|किस्त|बीमा|फीस)/i.test(lower)) category = 'Bills';
    else if (/(auto|riksha|rickshaw|cab|uber|ola|rapido|bus|train|metro|ticket|irctc|flight|yatra|safar|trip|ऑटो|रिक्शा|बस|ट्रेन|टिकट|सफर)/i.test(lower)) category = 'Travel';
    else if (/(amazon|flipkart|myntra|meesho|ajio|kapde|kapda|clothes|shirt|tshirt|jeans|pant|shoes|joota|chappal|slipper|mobile|phone|charger|earphone|watch|bag|shopping|gift|order|कपड़े|जूते|चप्पल|मोबाइल|शॉपिंग|गिफ्ट)/i.test(lower)) category = 'Shopping';
    else if (/(ghar|home|mummy|mom|papa|dad|bhai|brother|behen|sister|family|wife|घर|मम्मी|पापा|भाई|परिवार)/i.test(lower)) category = 'Family';
    else if (/(dawai|dawa|medicine|medical|chemist|doctor|hospital|clinic|lab|test|gym|protein|health|tablet|syrup|दवाई|दवा|डॉक्टर|अस्पताल|जिम)/i.test(lower)) category = 'Health';
    else if (/(movie|film|cinema|netflix|prime|hotstar|spotify|game|party|outing|club|मूवी|फिल्म|पार्टी)/i.test(lower)) category = 'Fun';
    else if (/(dost|friend|udhaar|udhar|borrow|lent|दोस्त|उधार)/i.test(lower)) category = 'Khata';
  }
  let payMode = /(cash|nakad|nagad|नकद)/i.test(lower) ? 'Cash' : /(card|rupay|visa|mastercard|कार्ड)/i.test(lower) ? 'Card' : /(bank|neft|imps|salary|sellery|sallery|atm|बैंक)/i.test(lower) ? 'Bank' : 'UPI';
  let title = spaced.replace(new RegExp(match[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), ' ').replace(/\b(rs\.?|inr|₹|debited|credited|via|upi|cash|card|bank|rupees|rupaye)\b/gi, ' ').replace(/\s+/g, ' ').trim();
  if (salaryHit && (!title || /^(salary|sellery|sallery|salry|selry|selary|सैलरी)$/i.test(title))) title = 'Monthly Salary';
  if (!title || title.length < 2) title = type === 'income' ? (category === 'Salary' ? 'Monthly Salary' : 'Income Received') : (category + ' Expense');
  title = title.slice(0, 36).split(' ').map(w => w ? w.charAt(0).toUpperCase() + w.slice(1) : '').join(' ');
  return { type, amount, title, category, payMode };
}

function updateLivePreview() {
  const box = document.getElementById('livePreview'), parsed = parseSmartText(document.getElementById('smartInput').value);
  if (!parsed) { box.classList.remove('show'); manualPrevType = manualPrevCat = manualPrevPay = manualPrevDate = null; return; }
  const ft = manualPrevType || parsed.type, fc = manualPrevCat || (ft === 'income' && parsed.type === 'expense' ? 'Income' : parsed.category);
  box.classList.add('show'); box.classList.toggle('expense', ft === 'expense');
  const tb = document.getElementById('prevTypeBtn'); tb.textContent = ft === 'income' ? '+ Income ⇄' : '− Expense ⇄'; tb.style.color = ft === 'income' ? 'var(--green)' : 'var(--red)';
  document.getElementById('prevTitle').textContent = parsed.title;
  document.getElementById('prevAmount').textContent = (ft === 'income' ? '+' : '−') + fmtAlways(parsed.amount);
  document.getElementById('prevAmount').style.color = ft === 'income' ? 'var(--green)' : 'var(--red)';
  document.getElementById('prevCat').value = CATEGORIES[fc] ? fc : 'General';
  document.getElementById('prevPay').value = manualPrevPay || parsed.payMode;
  document.getElementById('prevDate').value = manualPrevDate || getDefaultInputDate();
}
function flipPreviewType() {
  const parsed = parseSmartText(document.getElementById('smartInput').value); if (!parsed) return;
  manualPrevType = (manualPrevType || parsed.type) === 'income' ? 'expense' : 'income';
  manualPrevCat = manualPrevType === 'income' ? 'Income' : (parsed.category === 'Salary' || parsed.category === 'Income' ? 'General' : parsed.category);
  updateLivePreview();
}
function quickFill(txt) { manualPrevType = manualPrevCat = manualPrevPay = manualPrevDate = null; document.getElementById('smartInput').value = txt; updateLivePreview(); handleSmartAdd(); }
function handleSmartAdd() {
  const inp = document.getElementById('smartInput'), parsed = parseSmartText(inp.value);
  if (!parsed) return toast('Amount likho! Jaise: 40 chay ya 5000 ghar se aaye');
  const ft = manualPrevType || parsed.type, fc = document.getElementById('prevCat').value || parsed.category, fp = document.getElementById('prevPay').value || parsed.payMode, fd = document.getElementById('prevDate').value || getDefaultInputDate();
  state.txns.unshift({ id: Date.now(), type: ft, amount: parsed.amount, title: parsed.title, category: fc, payMode: fp, isoDate: fd, date: formatShortDate(fd) });
  saveState(); inp.value = ''; manualPrevType = manualPrevCat = manualPrevPay = manualPrevDate = null;
  document.getElementById('livePreview').classList.remove('show');
  if (selectedMonth !== 'ALL' && fd.slice(0, 7) !== selectedMonth) selectedMonth = fd.slice(0, 7);
  renderAll(); toast((ft === 'income' ? '+ ' : '− ') + fmtAlways(parsed.amount) + ' (' + fc + ') saved!');
  maybeShowSponsoredAd();
}
function startVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return toast('Voice mic sirf Chrome mein chalta hai');
  const btn = document.getElementById('micBtn'), rec = new SR();
  rec.lang = state.profile.lang === 'hindi' ? 'hi-IN' : 'en-IN'; btn.classList.add('listening'); toast('Boliye... jaise "40 chay"');
  rec.onresult = e => { document.getElementById('smartInput').value = e.results[0][0].transcript; updateLivePreview(); handleSmartAdd(); };
  rec.onerror = () => toast('Awaaz clear nahi aayi'); rec.onend = () => btn.classList.remove('listening'); rec.start();
}

function openEdit(id) {
  const x = state.txns.find(i => i.id === id); if (!x) return;
  document.getElementById('editId').value = x.id; document.getElementById('editType').value = x.type;
  document.getElementById('editAmount').value = x.amount; document.getElementById('editName').value = x.title;
  document.getElementById('editCat').value = CATEGORIES[x.category] ? x.category : 'General';
  document.getElementById('editPay').value = x.payMode || 'UPI'; document.getElementById('editDate').value = getTxnIsoDate(x);
  document.getElementById('editModal').classList.add('open');
}
function closeEdit() { document.getElementById('editModal').classList.remove('open'); }
function saveEdit() {
  const x = state.txns.find(i => i.id === Number(document.getElementById('editId').value)), amt = parseFloat(document.getElementById('editAmount').value);
  if (!x || !amt || amt <= 0) return toast('Sahi amount bharo');
  const iso = document.getElementById('editDate').value || getTxnIsoDate(x);
  x.type = document.getElementById('editType').value; x.amount = amt; x.title = document.getElementById('editName').value.trim() || x.title;
  x.category = document.getElementById('editCat').value; x.payMode = document.getElementById('editPay').value; x.isoDate = iso; x.date = formatShortDate(iso);
  saveState(); closeEdit(); renderAll(); toast('Entry updated! ✅');
}
function deleteTxn(id) { state.txns = state.txns.filter(x => x.id !== id); saveState(); renderAll(); toast('Deleted'); }
function setFilter(m) { filterMode = m; ['all','expense','income'].forEach(k => document.getElementById('f-'+k).classList.toggle('active', k === m)); renderTxns(); }
function selectCatFilter(cat) { catFilter = catFilter === cat ? '' : cat; renderAnalytics(); renderTxns(); }
function clearCatFilter() { catFilter = ''; renderAnalytics(); renderTxns(); }

function computeMetrics() {
  const list = getVisibleTxns(); let income = 0, expense = 0; const catTotals = {};
  list.forEach(x => { if (x.type === 'income') income += x.amount; else { expense += x.amount; catTotals[x.category] = (catTotals[x.category] || 0) + x.amount; } });
  const net = income - expense, budget = Number(state.profile.budget) || 15000, budgetPct = Math.min(100, Math.round((expense / budget) * 100));
  const now = new Date(), daysLeft = Math.max(1, new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() - now.getDate() + 1);
  const safeDaily = Math.round(Math.max(0, budget - expense) / daysLeft);
  let score = 50, msg = t('scoreStart');
  if (list.length > 0) {
    const saveRate = income > 0 ? Math.max(0, (income - expense) / income) : 0;
    const budgetBonus = expense <= budget ? 28 : Math.max(0, 28 - Math.round(((expense - budget) / budget) * 35));
    score = Math.max(15, Math.min(99, Math.round(saveRate * 45 + budgetBonus + Math.min(18, list.length * 2) + (state.goals.length ? 9 : 0))));
    msg = score >= 80 ? t('scoreGreat') : score >= 60 ? t('scoreGood') : score >= 40 ? t('scoreMid') : t('scoreLow');
  }
  return { income, expense, net, budget, budgetPct, safeDaily, score, msg, sortedCats: Object.entries(catTotals).sort((a,b) => b[1] - a[1]) };
}

function renderDashboard() {
  const m = computeMetrics();
  document.getElementById('netBalance').textContent = fmt(m.net);
  document.getElementById('totalIncome').textContent = fmt(m.income);
  document.getElementById('totalExpense').textContent = fmt(m.expense);
  document.getElementById('safeDaily').textContent = fmt(m.safeDaily);
  document.getElementById('scoreVal').textContent = m.score;
  document.getElementById('scoreRing').style.setProperty('--p', m.score);
  document.getElementById('scoreMsg').textContent = m.msg;
  document.getElementById('salaryQuickBtn').textContent = t('salaryBtn') + (state.profile.salary > 0 ? ' (' + fmtAlways(state.profile.salary) + ')' : '');
  document.getElementById('budgetText').textContent = state.profile.privacy ? '₹••• / ₹•••' : fmtAlways(m.expense) + ' / ' + fmtAlways(m.budget);
  const bar = document.getElementById('budgetBar'); bar.style.width = m.budgetPct + '%';
  bar.style.background = m.budgetPct > 90 ? '#fb7185' : m.budgetPct > 70 ? '#fbbf24' : 'linear-gradient(90deg,#10b981,#38bdf8)';
  document.getElementById('privacyBtn').classList.toggle('active', state.profile.privacy);
}

// BIG CENTERED DONUT ON TOP + ALL CATEGORIES BELOW
function renderAnalytics() {
  const m = computeMetrics(), wrap = document.getElementById('analyticsBody'), badge = document.getElementById('topCatBadge');
  if (!m.sortedCats.length || m.expense <= 0) { badge.textContent = '—'; wrap.innerHTML = `<div class="empty">${esc(t('emptyChart'))}</div>`; return; }
  const top = m.sortedCats[0];
  badge.textContent = `Top: ${CATEGORIES[top[0]]?.icon || '🧾'} ${top[0]}`;
  const r = 68, circ = 2 * Math.PI * r; let offset = 0;
  const segs = m.sortedCats.map(([cat, amt]) => {
    const len = (amt / m.expense) * circ, col = CATEGORIES[cat]?.color || '#6366f1';
    const s = `<circle cx="88" cy="88" r="${r}" fill="none" stroke="${col}" stroke-width="18" stroke-dasharray="${len} ${circ - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 88 88)" />`;
    offset += len; return s;
  }).join('');
  const bars = m.sortedCats.map(([cat, amt]) => {
    const pct = Math.max(1, Math.round((amt / m.expense) * 100)), col = CATEGORIES[cat]?.color || '#6366f1', ico = CATEGORIES[cat]?.icon || '🧾';
    return `<div class="cat-row ${catFilter===cat?'selected':''}" onclick="selectCatFilter('${esc(cat)}')"><div class="cat-row-head"><span>${ico} ${esc(cat)}</span><span>${fmt(amt)} <small style="color:var(--muted)">(${pct}%)</small></span></div><div class="cat-mini-bar"><div class="cat-mini-fill" style="width:${pct}%;background:${col}"></div></div></div>`;
  }).join('');
  wrap.innerHTML = `<div class="analytics-grid"><div class="donut-wrap"><svg viewBox="0 0 176 176" width="176" height="176"><circle cx="88" cy="88" r="${r}" fill="none" stroke="var(--card2)" stroke-width="18" />${segs}</svg><div class="donut-center"><small>${esc(t('expenseLbl'))}</small><b>${fmt(m.expense)}</b><span>${m.sortedCats.length} Categories</span></div></div><div class="cat-bars">${bars}</div></div>`;
}

function renderTxns() {
  const wrap = document.getElementById('txnList'), q = (document.getElementById('searchTxn').value || '').toLowerCase().trim(), chip = document.getElementById('catFilterChip');
  if (catFilter) { chip.style.display = 'inline-block'; chip.textContent = `${CATEGORIES[catFilter]?.icon || ''} ${catFilter} ✕`; } else chip.style.display = 'none';
  const items = getVisibleTxns().filter(x => (filterMode === 'all' || x.type === filterMode) && (!catFilter || x.category === catFilter) && (!q || x.title.toLowerCase().includes(q) || x.category.toLowerCase().includes(q))).sort((a, b) => getTxnIsoDate(b).localeCompare(getTxnIsoDate(a)) || b.id - a.id);
  if (!items.length) { wrap.innerHTML = `<div class="empty">${esc(t('emptyTxn'))}</div>`; return; }
  wrap.innerHTML = items.map(x => {
    const c = CATEGORIES[x.category] || CATEGORIES.General;
    return `<div class="list-item"><div class="item-left" onclick="openEdit(${x.id})"><div class="cat-dot" style="border-color:${c.color}44">${c.icon}</div><div style="min-width:0"><div class="item-title">${esc(x.title)}</div><div class="item-sub"><span style="color:${c.color};font-weight:700">${esc(x.category)}</span><span>• ${esc(x.date)}</span><span class="mode-tag">${esc(x.payMode||'UPI')}</span></div></div></div><div class="item-right"><strong class="${x.type==='income'?'green':'red'}" style="font-size:14px">${x.type==='income'?'+':'−'}${fmt(x.amount)}</strong><button class="row-ico" onclick="openEdit(${x.id})">✏️</button><button class="row-ico" onclick="deleteTxn(${x.id})">✕</button></div></div>`;
  }).join('');
}

function addKhata() {
  const person = document.getElementById('kPerson').value.trim(), amount = parseFloat(document.getElementById('kAmount').value);
  if (!person || !amount || amount <= 0) return toast('Naam aur sahi amount bharo');
  state.khata.unshift({ id: Date.now(), person, amount, type: document.getElementById('kType').value, note: document.getElementById('kNote').value.trim(), date: formatShortDate(getTodayIso()) });
  saveState(); document.getElementById('kPerson').value = ''; document.getElementById('kAmount').value = ''; document.getElementById('kNote').value = ''; renderKhata(); toast('Khata saved!');
}
function sendWhatsApp(id) {
  const k = state.khata.find(x => x.id === id); if (!k) return;
  const upi = state.profile.upi ? `\nUPI ID: ${state.profile.upi}` : '';
  const msg = k.type === 'receive' ? `Namaste ${k.person} ji, reminder: ₹${Math.round(k.amount)} pending hain${k.note ? ' ('+k.note+')' : ''}.${upi}\n— RebWell Finance` : `Namaste ${k.person} ji, mera ₹${Math.round(k.amount)} due note hai, jaldi clear kar dunga.\n— RebWell Finance`;
  window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
}
function settleKhata(id) {
  const k = state.khata.find(x => x.id === id); if (!k) return;
  const iso = getTodayIso();
  state.txns.unshift({ id: Date.now(), type: k.type === 'receive' ? 'income' : 'expense', amount: k.amount, title: (k.type === 'receive' ? 'Khata Mila: ' : 'Khata Diya: ') + k.person, category: 'Khata', payMode: 'UPI', isoDate: iso, date: formatShortDate(iso) });
  state.khata = state.khata.filter(x => x.id !== id); saveState(); renderAll(); toast('Settled! ✅');
}
function deleteKhata(id) { state.khata = state.khata.filter(x => x.id !== id); saveState(); renderKhata(); }
function renderKhata() {
  let rec = 0, pay = 0; state.khata.forEach(k => k.type === 'receive' ? rec += k.amount : pay += k.amount);
  document.getElementById('khataReceive').textContent = fmt(rec); document.getElementById('khataPay').textContent = fmt(pay);
  const wrap = document.getElementById('khataList');
  if (!state.khata.length) { wrap.innerHTML = '<div class="empty">Koi pending udhaar nahi hai.</div>'; return; }
  wrap.innerHTML = state.khata.map(k => `<div class="list-item" style="flex-direction:column;align-items:stretch"><div style="display:flex;justify-content:space-between"><div><div class="item-title">${esc(k.person)}</div><div class="item-sub">${k.type==='receive'?'Lena hai':'Dena hai'} ${k.note?'• '+esc(k.note):''} • ${esc(k.date)}</div></div><strong class="${k.type==='receive'?'green':'red'}">${fmt(k.amount)}</strong></div><div class="khata-actions"><button class="mini-btn wa" onclick="sendWhatsApp(${k.id})">💬 WhatsApp</button><button class="mini-btn settle" onclick="settleKhata(${k.id})">✅ Settle</button><button class="mini-btn" onclick="deleteKhata(${k.id})">🗑️</button></div></div>`).join('');
}

function calcEMI() {
  const P = parseFloat(document.getElementById('emiP').value) || 0, annual = parseFloat(document.getElementById('emiR').value) || 0, n = parseInt(document.getElementById('emiN').value) || 1;
  document.getElementById('emiNLabel').textContent = n + ' Months';
  const r = annual / 12 / 100, emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1), total = emi * n;
  document.getElementById('emiOut').textContent = fmtAlways(emi); document.getElementById('emiInt').textContent = fmtAlways(Math.max(0, total - P));
  document.getElementById('emiBar').style.width = (total > 0 ? Math.round((P / total) * 100) : 100) + '%';
  document.getElementById('emiTotalOut').textContent = 'Total: ' + fmtAlways(total);
}
function calcSIP() {
  const P = parseFloat(document.getElementById('sipP').value) || 0, rate = parseFloat(document.getElementById('sipR').value) || 0, yrs = parseFloat(document.getElementById('sipY').value) || 1;
  document.getElementById('sipYLabel').textContent = yrs + ' Years';
  const n = yrs * 12, i = rate / 12 / 100, inv = P * n, fv = i === 0 ? inv : P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  document.getElementById('sipInv').textContent = fmtAlways(inv); document.getElementById('sipVal').textContent = fmtAlways(fv);
}
function addGoal() {
  const title = document.getElementById('gTitle').value.trim(), target = parseFloat(document.getElementById('gTarget').value);
  if (!title || !target || target <= 0) return toast('Goal aur target bharo');
  state.goals.unshift({ id: Date.now(), title, target, saved: 0 }); saveState();
  document.getElementById('gTitle').value = ''; document.getElementById('gTarget').value = ''; renderAll(); toast('Goal added! 🎯');
}
function addGoalMoney(id) { const amt = parseFloat(prompt('Kitna ₹ jama karna hai?', '1000')); if (!amt || amt <= 0) return; const g = state.goals.find(x => x.id === id); if (g) { g.saved += amt; saveState(); renderAll(); } }
function deleteGoal(id) { state.goals = state.goals.filter(x => x.id !== id); saveState(); renderAll(); }
function renderGoals() {
  const wrap = document.getElementById('goalList');
  if (!state.goals.length) { wrap.innerHTML = '<div class="empty">Abhi koi goal nahi hai.</div>'; return; }
  wrap.innerHTML = state.goals.map(g => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    return `<div class="stat-pill" style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b>${esc(g.title)} (${pct}%)</b><div style="display:flex;gap:5px"><button class="mini-btn settle" onclick="addGoalMoney(${g.id})">+ ₹</button><button class="mini-btn" onclick="deleteGoal(${g.id})">✕</button></div></div><div class="bar bar-light"><div class="bar-fill" style="width:${pct}%"></div></div><div class="item-sub" style="margin-top:5px">${fmtAlways(g.saved)} / ${fmtAlways(g.target)}</div></div>`;
  }).join('');
}

function renderDeals() {
  document.getElementById('dealsList').innerHTML = PARTNER_DEALS.map(d => `
    <div class="deal-card">
      <div class="deal-banner">${dealBannerSVG(d.art)}</div>
      <div class="deal-body">
        <span class="badge">${esc(d.badge)}</span>
        <h3>${esc(d.title)}</h3>
        <p>${esc(d.desc)}</p>
        <a href="${esc(fixUrl(d.url))}" target="_blank" rel="noopener" style="text-decoration:none">
          <button class="btn" style="width:100%">${esc(d.cta)}</button>
        </a>
      </div>
    </div>
  `).join('');
}

function drawCard() {
  const c = document.getElementById('statusCanvas'), ctx = c.getContext('2d'), m = computeMetrics();
  const savePct = m.income > 0 ? Math.max(0, Math.round(((m.income - m.expense) / m.income) * 100)) : 0;
  const topCat = m.sortedCats.length ? m.sortedCats[0][0] : 'Balanced';
  const grad = ctx.createLinearGradient(0, 0, 720, 900); grad.addColorStop(0, '#09111f'); grad.addColorStop(1, '#06080f');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 720, 900);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 2; ctx.strokeRect(28, 28, 664, 844);
  ctx.fillStyle = '#10b981'; ctx.font = '800 24px system-ui, sans-serif'; ctx.fillText('REBWELL FINANCE', 64, 92);
  ctx.fillStyle = '#94a3b8'; ctx.font = '700 18px system-ui, sans-serif'; ctx.fillText(formatMonthLabel(selectedMonth).toUpperCase() + ' • ' + (state.profile.name || 'USER').toUpperCase(), 64, 126);
  ctx.beginPath(); ctx.arc(360, 315, 114, 0, Math.PI * 2); ctx.strokeStyle = '#1d2738'; ctx.lineWidth = 20; ctx.stroke();
  ctx.beginPath(); ctx.arc(360, 315, 114, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (m.score / 100)); ctx.strokeStyle = '#10b981'; ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.stroke();
  ctx.textAlign = 'center'; ctx.fillStyle = '#f8fafc'; ctx.font = '800 84px system-ui, sans-serif'; ctx.fillText(String(m.score), 360, 336);
  ctx.fillStyle = '#34d399'; ctx.font = '700 19px system-ui, sans-serif'; ctx.fillText('MONEY SCORE / 100', 360, 376);
  ctx.fillStyle = '#e2e8f0'; ctx.font = '700 24px system-ui, sans-serif'; ctx.fillText(m.msg, 360, 480);
  ctx.textAlign = 'left';
  [{ x:64, y:525, l:'NET BALANCE', v:fmt(m.net), col:'#f8fafc' }, { x:376, y:525, l:'SAVINGS RATE', v:savePct+'%', col:'#34d399' },
   { x:64, y:655, l:'SAFE DAILY', v:fmt(m.safeDaily), col:'#38bdf8' }, { x:376, y:655, l:'TOP CATEGORY', v:topCat, col:'#fbbf24' }].forEach(b => {
    ctx.fillStyle = '#111827'; ctx.fillRect(b.x, b.y, 280, 110); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.strokeRect(b.x, b.y, 280, 110);
    ctx.fillStyle = '#94a3b8'; ctx.font = '700 15px system-ui, sans-serif'; ctx.fillText(b.l, b.x+20, b.y+38);
    ctx.fillStyle = b.col; ctx.font = '800 30px system-ui, sans-serif'; ctx.fillText(String(b.v).slice(0, 14), b.x+20, b.y+84);
  });
  ctx.textAlign = 'center'; ctx.fillStyle = '#10b981'; ctx.font = '800 22px system-ui, sans-serif'; ctx.fillText('Powered by RebWell Finance', 360, 826); ctx.textAlign = 'left';
}
function downloadCard() { drawCard(); const a = document.createElement('a'); a.download = 'RebWell-Score.png'; a.href = document.getElementById('statusCanvas').toDataURL('image/png'); a.click(); toast('Downloaded! 🔥'); }
async function shareCard() {
  drawCard(); const c = document.getElementById('statusCanvas');
  if (navigator.share && c.toBlob) { c.toBlob(async blob => { try { await navigator.share({ title: 'RebWell Money Score', files: [new File([blob], 'RebWell-Score.png', { type: 'image/png' })] }); } catch { downloadCard(); } }); }
  else downloadCard();
}

function openSettings() {
  document.getElementById('setName').value = state.profile.name || '';
  document.getElementById('setSalary').value = state.profile.salary || '';
  document.getElementById('setBudget').value = state.profile.budget || 15000;
  document.getElementById('setUpi').value = state.profile.upi || '';
  document.getElementById('settingsModal').classList.add('open');
}
function closeSettings() { document.getElementById('settingsModal').classList.remove('open'); }
function saveSettings() {
  state.profile.name = document.getElementById('setName').value.trim() || 'RebWell User';
  state.profile.salary = parseFloat(document.getElementById('setSalary').value) || 0;
  state.profile.budget = parseFloat(document.getElementById('setBudget').value) || 15000;
  state.profile.upi = document.getElementById('setUpi').value.trim();
  saveState(); closeSettings(); renderAll(); toast('Settings saved! ✅');
}
function exportCSV() {
  if (!state.txns.length) return toast('Koi data nahi hai');
  let csv = 'Date,ISO,Type,Category,Mode,Title,Amount\n';
  state.txns.forEach(x => csv += `"${x.date}","${getTxnIsoDate(x)}","${x.type}","${x.category}","${x.payMode||'UPI'}","${x.title.replace(/"/g,'""')}",${x.amount}\n`);
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'RebWell-Report.csv'; a.click();
}
function exportBackup() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })); a.download = 'RebWell-Backup.json'; a.click(); }
function importBackup(e) {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if (!Array.isArray(d.txns)) throw 0; state = Object.assign(defaultState(), d); saveState(); applyTheme(); applyLang(); closeSettings(); toast('Restored! ✅'); } catch { toast('Invalid file'); } };
  r.readAsText(f);
}
function loadDemo() {
  const ym = getCurrentMonthKey(); state.profile.salary = 28000;
  state.txns = [
    { id: 1, type: 'income', amount: 28000, title: 'Monthly Salary', category: 'Salary', payMode: 'Bank', isoDate: ym+'-01', date: formatShortDate(ym+'-01') },
    { id: 2, type: 'expense', amount: 1850, title: 'Petrol & Fuel', category: 'Fuel', payMode: 'UPI', isoDate: ym+'-04', date: formatShortDate(ym+'-04') },
    { id: 3, type: 'expense', amount: 2400, title: 'Rashan & Sabzi', category: 'Groceries', payMode: 'Cash', isoDate: ym+'-07', date: formatShortDate(ym+'-07') },
    { id: 4, type: 'expense', amount: 699, title: 'Jio & WiFi Recharge', category: 'Bills', payMode: 'UPI', isoDate: ym+'-10', date: formatShortDate(ym+'-10') },
    { id: 5, type: 'expense', amount: 240, title: 'Chay Samosa', category: 'Food', payMode: 'UPI', isoDate: ym+'-12', date: formatShortDate(ym+'-12') }
  ];
  saveState(); closeSettings(); renderAll(); toast('Demo loaded! 🧪');
}
function resetAll() {
  if (!confirm('Saara data clear karna hai?')) return;
  const th = state.profile.theme, lg = state.profile.lang;
  state = defaultState(); state.profile.theme = th; state.profile.lang = lg;
  saveState(); closeSettings(); renderAll(); toast('Data cleared');
}

function maybeShowSponsoredAd() {
  const today = getTodayIso();
  if (localStorage.getItem('rebwell_ad_day') === today || document.getElementById('rwAutoInstall')?.style.display === 'flex' || document.getElementById('rwAdOverlay')) return;
  localStorage.setItem('rebwell_ad_day', today);
  const offer = PARTNER_DEALS[Math.floor(Math.random() * 3)];
  const ov = document.createElement('div');
  ov.id = 'rwAdOverlay';
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.78);backdrop-filter:blur(6px);z-index:9990;display:flex;align-items:center;justify-content:center;padding:16px;';
  ov.innerHTML = `
    <div style="width:100%;max-width:350px;background:#111622;border:1px solid rgba(16,185,129,0.45);border-radius:22px;overflow:hidden;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,0.7);font-family:system-ui,sans-serif;">
      <div style="height:112px;width:100%;position:relative;">${dealBannerSVG(offer.art)}<button id="rwAdClose" disabled style="position:absolute;top:10px;right:10px;background:rgba(15,23,42,0.85);color:#94a3b8;border:1px solid rgba(255,255,255,0.2);border-radius:99px;padding:4px 10px;font-size:11px;font-weight:800;cursor:not-allowed;">5s</button></div>
      <div style="padding:16px 18px 18px;">
        <span style="font-size:10px;font-weight:800;padding:4px 9px;border-radius:99px;background:rgba(16,185,129,0.16);color:#34d399;display:inline-block;margin-bottom:8px;">SPONSORED • ${esc(offer.badge)}</span>
        <h3 style="font-size:16px;font-weight:800;margin-bottom:6px;line-height:1.3;">${esc(offer.title)}</h3>
        <p style="font-size:12px;color:#94a3b8;line-height:1.5;margin-bottom:14px;">${esc(offer.desc)}</p>
        <a href="${esc(fixUrl(offer.url))}" target="_blank" rel="noopener" style="text-decoration:none;"><button style="width:100%;background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;padding:13px;border-radius:13px;font-weight:800;font-size:14px;cursor:pointer;">${esc(offer.cta)}</button></a>
      </div>
    </div>`;
  document.body.appendChild(ov);
  const closeBtn = document.getElementById('rwAdClose'); let sec = 5;
  const iv = setInterval(() => {
    sec--;
    if (sec <= 0) { clearInterval(iv); closeBtn.disabled = false; closeBtn.textContent = '✕ Close'; closeBtn.style.color = '#fff'; closeBtn.style.cursor = 'pointer'; closeBtn.onclick = () => ov.remove(); }
    else closeBtn.textContent = sec + 's';
  }, 1000);
}

(function initInstallPopup() {
  if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) return;
  let installPrompt = null;
  const box = document.createElement('div');
  box.id = 'rwAutoInstall';
  box.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.78);backdrop-filter:blur(6px);z-index:9999;align-items:center;justify-content:center;padding:16px;';
  box.innerHTML = `<div style="width:100%;max-width:345px;background:#111622;border:1px solid rgba(16,185,129,0.5);border-radius:22px;padding:22px 18px;text-align:center;color:#f8fafc;font-family:system-ui,sans-serif;"><img src="./icon-192.png" alt="RW" style="width:62px;height:62px;border-radius:16px;margin:0 auto 12px;display:block;" /><h3 style="font-size:18px;font-weight:800;margin-bottom:6px;">Install RebWell Finance</h3><p id="rwPopMsg" style="font-size:12px;color:#94a3b8;line-height:1.5;margin-bottom:16px;">1 tap mein full-screen app install karo — bina Chrome bar ke aur offline bhi chalega.</p><button id="rwPopBtn" style="width:100%;background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;padding:13px;border-radius:13px;font-weight:800;font-size:14px;cursor:pointer;margin-bottom:8px;">⬇️ Download &amp; Install App</button><button id="rwPopClose" style="width:100%;background:transparent;color:#94a3b8;border:1px solid rgba(255,255,255,0.14);padding:10px;border-radius:12px;font-weight:700;font-size:12px;cursor:pointer;">Abhi nahi</button></div>`;
  document.body.appendChild(box);
  document.getElementById('rwPopClose').onclick = () => { box.style.display = 'none'; };
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e; document.getElementById('rwPopMsg').innerHTML = '✅ <b>Install Ready!</b> 1 tap mein full-screen app install karo.'; box.style.display = 'flex'; });
  window.addEventListener('appinstalled', () => { box.style.display = 'none'; });
  document.getElementById('rwPopBtn').onclick = async () => { if (installPrompt) { installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; box.style.display = 'none'; } else { toast('Chrome menu (⋮) → Install app par tap karo'); box.style.display = 'none'; } };
})();

function renderAll() { renderMonthBar(); renderDashboard(); renderAnalytics(); renderTxns(); renderKhata(); renderGoals(); }

populateCategorySelects(); renderDeals(); applyTheme(); applyLang(); calcEMI(); calcSIP();
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
