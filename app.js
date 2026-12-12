// APNE EARNING / REFERRAL LINKS YAHAN PASTE KAREIN
const PARTNER_DEALS = [
  { badge: 'ZERO BALANCE', title: 'Instant Zero-Balance Savings Account', desc: 'Koi minimum balance nahi, 5 minute mein Video KYC aur free virtual debit card.', cta: 'Account Kholo →', url: 'https://rebwell.in' },
  { badge: 'LIFETIME FREE', title: 'Top RuPay UPI Credit Card', desc: 'UPI scan & pay par cashback, zero joining fee aur instant eligibility check.', cta: 'Eligibility Check Karo →', url: 'https://rebwell.in' },
  { badge: 'QUICK CASH', title: 'Low-Interest Personal Loan', desc: '100% digital process, direct bank account transfer aur flexible EMI options.', cta: 'Apply Now →', url: 'https://rebwell.in' },
  { badge: 'SAVE MONEY', title: 'Bike / Car / Commercial Insurance', desc: 'Zero paperwork, 2 minute mein policy PDF aur best renewal discount.', cta: 'Quote Dekho →', url: 'https://rebwell.in' }
];

const CATEGORIES = {
  Salary: { icon: '💼', color: '#10b981' }, Income: { icon: '💰', color: '#34d399' },
  Fuel: { icon: '⛽', color: '#f59e0b' }, Groceries: { icon: '🛒', color: '#38bdf8' },
  Food: { icon: '🍔', color: '#fb7185' }, Bills: { icon: '⚡', color: '#a78bfa' },
  Travel: { icon: '🚕', color: '#22d3ee' }, Shopping: { icon: '🛍️', color: '#f472b6' },
  Health: { icon: '💊', color: '#4ade80' }, Fun: { icon: '🎬', color: '#c084fc' },
  Khata: { icon: '📒', color: '#fbbf24' }, General: { icon: '🧾', color: '#94a3b8' }
};

const I18N = {
  hinglish: {
    brandSub: 'Smart Paisa Manager', netBalance: 'NET BALANCE (IS MAHINE)', incomeLbl: 'INCOME', expenseLbl: 'EXPENSE', safeDaily: 'SAFE / DAY',
    budgetUsage: 'Monthly Budget Usage', smartAddTitle: '⚡ Automagic Smart-Add', modeAuto: '✨ Auto', modeExp: '− Kharcha', modeInc: '+ Income',
    smartPlaceholder: 'Likho: 200petrol, 500rashan, 25000 salary...', addBtn: 'Add', analyticsTitle: '📊 Kharcha Breakdown', recentTitle: '📋 Poora Hisaab',
    fAll: 'All', fExp: 'Kharcha', fInc: 'Income', searchPh: 'Search karo (petrol, salary, rashan)...',
    khataGet: 'MUJHE LENA HAI', khataGive: 'MUJHE DENA HAI', newKhata: '📒 Naya Udhaar / Split Jodo', saveKhata: 'Khata Entry Save Karo', activeKhata: 'Active Khata List',
    emiTitle: '🏦 Loan / Bike EMI Calculator', sipTitle: '📈 SIP Wealth Calculator', goalsTitle: '🎯 Savings Goals', addGoalBtn: 'Goal Add Karo',
    dealsTitle: '🎁 RebWell Verified Finance Offers', dealsDesc: 'Zero-balance accounts, lifetime free credit cards aur instant loans.',
    cardTitle: '🔥 WhatsApp / Insta Status Card', navHome: 'Home', navKhata: 'Khata', navTools: 'Tools', navDeals: 'Deals', navCard: 'Card',
    settingsTitle: '⚙️ RebWell Settings', themeLbl: 'App Theme (Dark / Light)', langLbl: 'Language / Bhasha',
    nameLbl: 'Aapka Naam', salaryLbl: 'Monthly Salary (₹)', budgetLbl: 'Monthly Budget (₹)', upiLbl: 'Aapka UPI ID',
    saveSetBtn: 'Settings Save Karo', clearAllBtn: '🗑️ Saara Data Clear Karo', editTitle: '✏️ Entry Edit Karo', saveChangesBtn: 'Changes Save Karo',
    emptyTxn: 'Abhi koi entry nahi hai. Upar "200petrol" ya "25000 salary" likh kar test karo!', emptyChart: 'Kharcha add karte hi yahan live Donut Chart dikhega.',
    salaryBtn: '💼 + Salary Add Karo', scoreGreat: '🔥 Solid! Top savers mein ho', scoreGood: '👍 Badhiya control chal raha hai',
    scoreMid: '⚡ Budget par thoda dhyan do', scoreLow: '⚠️ Kharcha zyada ho raha hai!', scoreStart: 'Shuruat karo! Apni salary aur kharcha jodo'
  },
  hindi: {
    brandSub: 'स्मार्ट पैसा मैनेजर', netBalance: 'कुल बचत (इस महीने)', incomeLbl: 'आमदनी', expenseLbl: 'खर्चा', safeDaily: 'रोज़ का बजट',
    budgetUsage: 'मासिक बजट का उपयोग', smartAddTitle: '⚡ ऑटोमैजिक स्मार्ट-ऐड', modeAuto: '✨ ऑटो', modeExp: '− खर्चा', modeInc: '+ आमदनी',
    smartPlaceholder: 'लिखें: 200petrol, 500rashan, 25000 salary...', addBtn: 'जोड़ें', analyticsTitle: '📊 खर्चे का पूरा ब्यौरा', recentTitle: '📋 पूरा हिसाब',
    fAll: 'सभी', fExp: 'खर्चा', fInc: 'आमदनी', searchPh: 'खोजें (पेट्रोल, सैलरी, राशन)...',
    khataGet: 'मुझे लेना है', khataGive: 'मुझे देना है', newKhata: '📒 नया उधार / खाता जोड़ें', saveKhata: 'खाता सेव करें', activeKhata: 'बकाया खाता लिस्ट',
    emiTitle: '🏦 लोन / बाइक EMI कैलकुलेटर', sipTitle: '📈 SIP वेल्थ कैलकुलेटर', goalsTitle: '🎯 सेविंग्स गोल', addGoalBtn: 'लक्ष्य जोड़ें',
    dealsTitle: '🎁 RebWell वेरिफाइड ऑफर्स', dealsDesc: 'जीरो-बैलेंस अकाउंट, लाइफटाइम फ्री क्रेडिट कार्ड और आसान लोन।',
    cardTitle: '🔥 व्हाट्सऐप / इंस्टा स्टेटस कार्ड', navHome: 'होम', navKhata: 'खाता', navTools: 'टूल्स', navDeals: 'ऑफर्स', navCard: 'कार्ड',
    settingsTitle: '⚙️ RebWell सेटिंग्स', themeLbl: 'ऐप थीम (डार्क / लाइट)', langLbl: 'भाषा चुनें',
    nameLbl: 'आपका नाम', salaryLbl: 'मासिक सैलरी (₹)', budgetLbl: 'मासिक बजट (₹)', upiLbl: 'आपका UPI ID',
    saveSetBtn: 'सेटिंग्स सेव करें', clearAllBtn: '🗑️ पूरा डेटा साफ करें', editTitle: '✏️ एंट्री एडिट करें', saveChangesBtn: 'बदलाव सेव करें',
    emptyTxn: 'अभी कोई एंट्री नहीं है। ऊपर "200petrol" या "25000 salary" लिखकर शुरू करें!', emptyChart: 'खर्चा जोड़ते ही यहाँ लाइव चार्ट दिखेगा।',
    salaryBtn: '💼 + सैलरी जोड़ें', scoreGreat: '🔥 शानदार! आपकी बचत बढ़िया है', scoreGood: '👍 बजट नियंत्रण में है',
    scoreMid: '⚡ खर्चे पर थोड़ा ध्यान दें', scoreLow: '⚠️ बजट से ज़्यादा खर्चा हो रहा है!', scoreStart: 'शुरुआत करें! अपनी सैलरी और खर्चा जोड़ें'
  },
  english: {
    brandSub: 'Smart Money OS', netBalance: 'NET BALANCE (THIS MONTH)', incomeLbl: 'INCOME', expenseLbl: 'EXPENSE', safeDaily: 'SAFE / DAY',
    budgetUsage: 'Monthly Budget Usage', smartAddTitle: '⚡ Automagic Smart-Add', modeAuto: '✨ Auto', modeExp: '− Expense', modeInc: '+ Income',
    smartPlaceholder: 'Type: 200petrol, 500rashan, 25000 salary...', addBtn: 'Add', analyticsTitle: '📊 Spending Breakdown', recentTitle: '📋 Transaction Ledger',
    fAll: 'All', fExp: 'Expense', fInc: 'Income', searchPh: 'Search transactions...',
    khataGet: 'TO RECEIVE', khataGive: 'TO PAY', newKhata: '📒 Add Udhaar / Split', saveKhata: 'Save Khata Entry', activeKhata: 'Active Khata List',
    emiTitle: '🏦 Loan / Bike EMI Calculator', sipTitle: '📈 SIP Wealth Calculator', goalsTitle: '🎯 Savings Goals', addGoalBtn: 'Add Goal',
    dealsTitle: '🎁 RebWell Verified Offers', dealsDesc: 'Zero-balance accounts, lifetime free credit cards & instant loans.',
    cardTitle: '🔥 WhatsApp / Insta Status Card', navHome: 'Home', navKhata: 'Khata', navTools: 'Tools', navDeals: 'Deals', navCard: 'Card',
    settingsTitle: '⚙️ RebWell Settings', themeLbl: 'App Theme (Dark / Light)', langLbl: 'Select Language',
    nameLbl: 'Your Name', salaryLbl: 'Monthly Salary (₹)', budgetLbl: 'Monthly Budget (₹)', upiLbl: 'Your UPI ID',
    saveSetBtn: 'Save Settings', clearAllBtn: '🗑️ Clear All Data', editTitle: '✏️ Edit Transaction', saveChangesBtn: 'Save Changes',
    emptyTxn: 'No entries yet. Try typing "200petrol" or "25000 salary" above!', emptyChart: 'Add your first expense to see the live Donut Chart.',
    salaryBtn: '💼 + Add Salary', scoreGreat: '🔥 Excellent saving habit!', scoreGood: '👍 Great control on your money',
    scoreMid: '⚡ Watch your monthly spending', scoreLow: '⚠️ Spending is crossing budget!', scoreStart: 'Get started! Add salary or expense'
  }
};

const STORE_KEY = 'rebwell_finance_v1';
let filterMode = 'all', addMode = 'auto', manualPrevType = null, manualPrevCat = null, manualPrevPay = null;
let state = loadState();

function defaultState() {
  return { profile: { name: 'RebWell User', upi: '', salary: 0, budget: 15000, privacy: false, theme: 'dark', lang: 'hinglish' }, txns: [], khata: [], goals: [] };
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const p = JSON.parse(raw);
    return {
      profile: Object.assign(defaultState().profile, p.profile || {}),
      txns: Array.isArray(p.txns) ? p.txns : [],
      khata: Array.isArray(p.khata) ? p.khata : [],
      goals: Array.isArray(p.goals) ? p.goals : []
    };
  } catch { return defaultState(); }
}
function saveState() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
function t(k) { return (I18N[state.profile.lang] || I18N.hinglish)[k] || k; }
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.style.display = 'block';
  clearTimeout(window._t); window._t = setTimeout(() => el.style.display = 'none', 2300);
}
function esc(s) { return String(s || '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
function fmt(n) {
  if (state.profile.privacy) return '₹ ••••';
  return (n < 0 ? '-₹' : '₹') + Math.round(Math.abs(Number(n) || 0)).toLocaleString('en-IN');
}
function fmtAlways(n) { return '₹' + Math.round(Math.abs(Number(n) || 0)).toLocaleString('en-IN'); }

function populateCategorySelects() {
  const opts = Object.keys(CATEGORIES).map(k => `<option value="${k}">${CATEGORIES[k].icon} ${k}</option>`).join('');
  document.getElementById('prevCat').innerHTML = opts;
  document.getElementById('editCat').innerHTML = opts;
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
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (I18N[lang][k]) el.textContent = I18N[lang][k];
  });
  document.getElementById('brandSub').textContent = t('brandSub');
  document.getElementById('smartInput').placeholder = t('smartPlaceholder');
  document.getElementById('searchTxn').placeholder = t('searchPh');
  document.getElementById('langQuickBtn').textContent = lang === 'hindi' ? '🌐 हिं' : lang === 'english' ? '🌐 EN' : '🌐 HN';
  ['hinglish','hindi','english'].forEach(l => document.getElementById('opt-' + l).classList.toggle('active', l === lang));
  renderAll();
}
function setLang(l) { state.profile.lang = l; saveState(); applyLang(); toast('Language updated!'); }
function cycleLang() {
  const order = ['hinglish', 'hindi', 'english'];
  setLang(order[(order.indexOf(state.profile.lang || 'hinglish') + 1) % order.length]);
}

function switchTab(id) {
  document.querySelectorAll('.tab-page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === id));
  document.getElementById('tab-' + id).classList.add('active');
  if (id === 'card') drawCard();
}
function togglePrivacy() {
  state.profile.privacy = !state.profile.privacy; saveState(); renderAll(); drawCard();
  toast(state.profile.privacy ? 'Privacy Mode ON 🔒' : 'Privacy Mode OFF 👁️');
}

function quickAddSalary() {
  const def = state.profile.salary > 0 ? String(state.profile.salary) : '25000';
  const amt = parseFloat(prompt('Monthly Salary / Income kitni add karni hai? (₹)', def));
  if (!amt || amt <= 0) return;
  state.profile.salary = amt;
  state.txns.unshift({ id: Date.now(), type: 'income', amount: amt, title: 'Monthly Salary', category: 'Salary', payMode: 'Bank', date: new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short' }) });
  saveState(); renderAll(); toast('+ ' + fmtAlways(amt) + ' Salary added! 💼');
}

function setAddMode(mode) {
  addMode = mode; manualPrevType = null;
  ['auto','expense','income'].forEach(m => document.getElementById('mode-' + m).classList.toggle('active', m === mode));
  updateLivePreview();
}

function parseSmartText(raw) {
  if (!raw || !raw.trim()) return null;
  const cleaned = raw.replace(/(?:a\/c|ac|acct|account|card|xx|\*{2,})\s*[-:]?\s*\d{3,6}/gi, ' ').trim();
  const match = cleaned.match(/(?:rs\.?|inr|₹)?\s*(\d+(?:,\d+)*(?:\.\d{1,2})?)/i);
  if (!match) return null;
  const amount = parseFloat(match[1].replace(/,/g, ''));
  if (!amount || amount <= 0) return null;

  const spaced = cleaned.replace(/(\d)([a-zA-Z\u0900-\u097F])/g, '$1 $2').replace(/([a-zA-Z\u0900-\u097F])(\d)/g, '$1 $2');
  const lower = spaced.toLowerCase();

  const salaryHit = /(salary|sellery|sallery|salry|selry|selary|tankhwa|tankha|vetan|pagar|stipend)/i.test(lower);
  const incomeWord = salaryHit || /(credited|credit|received|income|kamai|aamdani|profit|commission|bonus|refund|cashback|mila|mile|mili|aaya|aaye|earned|deposit|jama)/i.test(lower);
  const expenseWord = /(debited|debit|spent|paid|kharch|kharcha|sent|bill|petrol|rashan|ration|chai|recharge|rent|emi)/i.test(lower);

  let type = addMode === 'income' ? 'income' : addMode === 'expense' ? 'expense' : (incomeWord && !expenseWord ? 'income' : 'expense');
  let category = type === 'income' ? (salaryHit ? 'Salary' : 'Income') : 'General';
  if (type === 'expense') {
    if (/(petrol|diesel|cng|fuel|bike service|car service|puncture|fastag|toll)/i.test(lower)) category = 'Fuel';
    else if (/(rashan|raashan|ration|kirana|sabzi|sabji|vegetable|fruit|doodh|dudh|milk|atta|chawal|dal|grocery|blinkit|zepto|dmart)/i.test(lower)) category = 'Groceries';
    else if (/(chai|tea|coffee|samosa|nashta|lunch|dinner|khana|roti|dhaba|hotel|zomato|swiggy|burger|pizza|momos|biryani|snack)/i.test(lower)) category = 'Food';
    else if (/(recharge|jio|airtel|vi|wifi|broadband|bijli|electricity|water|gas|cylinder|rent|kiraya|emi|loan|kist|insurance|fee)/i.test(lower)) category = 'Bills';
    else if (/(auto|cab|uber|ola|rapido|bus|train|metro|ticket|irctc|flight|trip)/i.test(lower)) category = 'Travel';
    else if (/(amazon|flipkart|myntra|meesho|kapde|clothes|shoes|mobile|phone|shopping|gift|order)/i.test(lower)) category = 'Shopping';
    else if (/(dawai|dawa|medicine|medical|doctor|hospital|gym|health)/i.test(lower)) category = 'Health';
    else if (/(movie|film|netflix|prime|hotstar|game|party)/i.test(lower)) category = 'Fun';
  }

  let payMode = /(cash|nakad)/i.test(lower) ? 'Cash' : /(card|rupay|visa)/i.test(lower) ? 'Card' : /(bank|neft|imps|salary|sellery|sallery|atm)/i.test(lower) ? 'Bank' : 'UPI';

  let title = spaced.replace(new RegExp(match[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), ' ')
    .replace(/\b(rs\.?|inr|₹|debited|credited|from|to|via|upi|cash|card|bank|for|ka|ke|ki|mein|me|rupees)\b/gi, ' ')
    .replace(/\s+/g, ' ').trim();
  if (salaryHit && (!title || /^(salary|sellery|sallery|salry|selry|selary)$/i.test(title))) title = 'Monthly Salary';
  if (!title || title.length < 2) title = type === 'income' ? (category === 'Salary' ? 'Monthly Salary' : 'Income Received') : (category + ' Expense');
  title = title.slice(0, 34).split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return { type, amount, title, category, payMode };
}

function updateLivePreview() {
  const box = document.getElementById('livePreview');
  const parsed = parseSmartText(document.getElementById('smartInput').value);
  if (!parsed) { box.classList.remove('show'); manualPrevType = manualPrevCat = manualPrevPay = null; return; }
  const finalType = manualPrevType || parsed.type;
  const finalCat = manualPrevCat || (finalType === 'income' && parsed.type === 'expense' ? 'Income' : parsed.category);
  const finalPay = manualPrevPay || parsed.payMode;
  box.classList.add('show');
  box.classList.toggle('expense', finalType === 'expense');
  const tb = document.getElementById('prevTypeBtn');
  tb.textContent = finalType === 'income' ? '+ Income ⇄' : '− Expense ⇄';
  tb.style.color = finalType === 'income' ? 'var(--green)' : 'var(--red)';
  document.getElementById('prevTitle').textContent = parsed.title;
  document.getElementById('prevAmount').textContent = (finalType === 'income' ? '+' : '−') + fmtAlways(parsed.amount);
  document.getElementById('prevAmount').style.color = finalType === 'income' ? 'var(--green)' : 'var(--red)';
  document.getElementById('prevCat').value = CATEGORIES[finalCat] ? finalCat : 'General';
  document.getElementById('prevPay').value = finalPay;
}

function flipPreviewType() {
  const parsed = parseSmartText(document.getElementById('smartInput').value);
  if (!parsed) return;
  manualPrevType = (manualPrevType || parsed.type) === 'income' ? 'expense' : 'income';
  manualPrevCat = manualPrevType === 'income' ? 'Salary' : (parsed.category === 'Salary' || parsed.category === 'Income' ? 'General' : parsed.category);
  updateLivePreview();
}

function quickFill(txt) {
  manualPrevType = manualPrevCat = manualPrevPay = null;
  document.getElementById('smartInput').value = txt;
  updateLivePreview(); handleSmartAdd();
}

function handleSmartAdd() {
  const inp = document.getElementById('smartInput');
  const parsed = parseSmartText(inp.value);
  if (!parsed) return toast('Amount likho! Jaise: 200petrol ya 25000 salary');
  const finalType = manualPrevType || parsed.type;
  const finalCat = document.getElementById('prevCat').value || parsed.category;
  const finalPay = document.getElementById('prevPay').value || parsed.payMode;
  state.txns.unshift({ id: Date.now(), type: finalType, amount: parsed.amount, title: parsed.title, category: finalCat, payMode: finalPay, date: new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short' }) });
  saveState(); inp.value = ''; manualPrevType = manualPrevCat = manualPrevPay = null;
  document.getElementById('livePreview').classList.remove('show');
  renderAll();
  toast((finalType === 'income' ? '+ ' : '− ') + fmtAlways(parsed.amount) + ' (' + finalCat + ') saved!');
}

function startVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast('Voice mic sirf Chrome mein chalta hai');
  const btn = document.getElementById('micBtn'), rec = new SR();
  rec.lang = state.profile.lang === 'hindi' ? 'hi-IN' : 'en-IN';
  btn.classList.add('listening'); toast('Boliye... jaise "200 petrol"');
  rec.onresult = e => { document.getElementById('smartInput').value = e.results[0][0].transcript; updateLivePreview(); handleSmartAdd(); };
  rec.onerror = () => toast('Awaaz clear nahi aayi');
  rec.onend = () => btn.classList.remove('listening');
  rec.start();
}

function openEdit(id) {
  const x = state.txns.find(i => i.id === id); if (!x) return;
  document.getElementById('editId').value = x.id;
  document.getElementById('editType').value = x.type;
  document.getElementById('editAmount').value = x.amount;
  document.getElementById('editName').value = x.title;
  document.getElementById('editCat').value = CATEGORIES[x.category] ? x.category : 'General';
  document.getElementById('editPay').value = x.payMode || 'UPI';
  document.getElementById('editModal').classList.add('open');
}
function closeEdit() { document.getElementById('editModal').classList.remove('open'); }
function saveEdit() {
  const x = state.txns.find(i => i.id === Number(document.getElementById('editId').value));
  const amt = parseFloat(document.getElementById('editAmount').value);
  if (!x || !amt || amt <= 0) return toast('Sahi amount bharo');
  x.type = document.getElementById('editType').value; x.amount = amt;
  x.title = document.getElementById('editName').value.trim() || x.title;
  x.category = document.getElementById('editCat').value; x.payMode = document.getElementById('editPay').value;
  saveState(); closeEdit(); renderAll(); toast('Entry updated! ✅');
}
function deleteTxn(id) { state.txns = state.txns.filter(x => x.id !== id); saveState(); renderAll(); toast('Deleted'); }
function setFilter(m) {
  filterMode = m; ['all','expense','income'].forEach(k => document.getElementById('f-'+k).classList.toggle('active', k === m));
  renderTxns();
}

function computeMetrics() {
  let income = 0, expense = 0; const catTotals = {};
  state.txns.forEach(x => { if (x.type === 'income') income += x.amount; else { expense += x.amount; catTotals[x.category] = (catTotals[x.category] || 0) + x.amount; } });
  const net = income - expense, budget = Number(state.profile.budget) || 15000;
  const budgetPct = Math.min(100, Math.round((expense / budget) * 100));
  const now = new Date(), daysLeft = Math.max(1, new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() - now.getDate() + 1);
  const safeDaily = Math.round(Math.max(0, budget - expense) / daysLeft);
  let score = 50, msg = t('scoreStart');
  if (state.txns.length > 0) {
    const saveRate = income > 0 ? Math.max(0, (income - expense) / income) : 0;
    const budgetBonus = expense <= budget ? 28 : Math.max(0, 28 - Math.round(((expense - budget) / budget) * 35));
    score = Math.max(15, Math.min(99, Math.round(saveRate * 45 + budgetBonus + Math.min(18, state.txns.length * 2) + (state.goals.length ? 9 : 0))));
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
  const bar = document.getElementById('budgetBar');
  bar.style.width = m.budgetPct + '%';
  bar.style.background = m.budgetPct > 90 ? '#fb7185' : m.budgetPct > 70 ? '#fbbf24' : 'linear-gradient(90deg,#10b981,#38bdf8)';
  document.getElementById('privacyBtn').classList.toggle('active', state.profile.privacy);
}

function renderAnalytics() {
  const m = computeMetrics(), wrap = document.getElementById('analyticsBody'), badge = document.getElementById('topCatBadge');
  if (!m.sortedCats.length || m.expense <= 0) { badge.textContent = '—'; wrap.innerHTML = `<div class="empty">${esc(t('emptyChart'))}</div>`; return; }
  const top = m.sortedCats[0]; badge.textContent = 'Top: ' + (CATEGORIES[top[0]]?.icon || '🧾') + ' ' + top[0];
  const r = 44, circ = 2 * Math.PI * r; let offset = 0;
  const segs = m.sortedCats.slice(0, 5).map(([cat, amt]) => {
    const len = (amt / m.expense) * circ, col = CATEGORIES[cat]?.color || '#94a3b8';
    const s = `<circle cx="57" cy="57" r="${r}" fill="none" stroke="${col}" stroke-width="13" stroke-dasharray="${len} ${circ - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 57 57)" />`;
    offset += len; return s;
  }).join('');
  const bars = m.sortedCats.slice(0, 4).map(([cat, amt]) => {
    const pct = Math.round((amt / m.expense) * 100), col = CATEGORIES[cat]?.color || '#94a3b8', ico = CATEGORIES[cat]?.icon || '🧾';
    return `<div class="cat-row"><div class="cat-row-head"><span>${ico} ${esc(cat)}</span><span>${fmt(amt)} <small style="color:var(--muted)">(${pct}%)</small></span></div><div class="cat-mini-bar"><div class="cat-mini-fill" style="width:${pct}%;background:${col}"></div></div></div>`;
  }).join('');
  wrap.innerHTML = `<div class="analytics-grid"><div class="donut-wrap"><svg viewBox="0 0 114 114" width="114" height="114"><circle cx="57" cy="57" r="${r}" fill="none" stroke="var(--card2)" stroke-width="13" />${segs}</svg><div class="donut-center"><small>${esc(t('expenseLbl'))}</small><b>${fmt(m.expense)}</b></div></div><div class="cat-bars">${bars}</div></div>`;
}

function renderTxns() {
  const wrap = document.getElementById('txnList'), q = (document.getElementById('searchTxn').value || '').toLowerCase().trim();
  const items = state.txns.filter(x => (filterMode === 'all' || x.type === filterMode) && (!q || x.title.toLowerCase().includes(q) || x.category.toLowerCase().includes(q)));
  if (!items.length) { wrap.innerHTML = `<div class="empty">${esc(t('emptyTxn'))}</div>`; return; }
  wrap.innerHTML = items.map(x => {
    const c = CATEGORIES[x.category] || CATEGORIES.General;
    return `<div class="list-item"><div class="item-left" onclick="openEdit(${x.id})"><div class="cat-dot">${c.icon}</div><div style="min-width:0"><div class="item-title">${esc(x.title)}</div><div class="item-sub"><span>${esc(x.category)} • ${esc(x.date)}</span><span class="mode-tag">${esc(x.payMode||'UPI')}</span></div></div></div><div class="item-right"><strong class="${x.type==='income'?'green':'red'}" style="font-size:14px">${x.type==='income'?'+':'−'}${fmt(x.amount)}</strong><button class="row-ico" onclick="openEdit(${x.id})">✏️</button><button class="row-ico" onclick="deleteTxn(${x.id})">✕</button></div></div>`;
  }).join('');
}

function addKhata() {
  const person = document.getElementById('kPerson').value.trim(), amount = parseFloat(document.getElementById('kAmount').value);
  if (!person || !amount || amount <= 0) return toast('Naam aur sahi amount bharo');
  state.khata.unshift({ id: Date.now(), person, amount, type: document.getElementById('kType').value, note: document.getElementById('kNote').value.trim(), date: new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short' }) });
  saveState(); document.getElementById('kPerson').value = ''; document.getElementById('kAmount').value = ''; document.getElementById('kNote').value = '';
  renderKhata(); toast('Khata saved!');
}
function sendWhatsApp(id) {
  const k = state.khata.find(x => x.id === id); if (!k) return;
  const upi = state.profile.upi ? `\nUPI ID: ${state.profile.upi}` : '';
  const msg = k.type === 'receive' ? `Namaste ${k.person} ji, reminder: ₹${Math.round(k.amount)} pending hain${k.note ? ' ('+k.note+')' : ''}.${upi}\n— RebWell Finance` : `Namaste ${k.person} ji, mera ₹${Math.round(k.amount)} due note hai, jaldi clear kar dunga.\n— RebWell Finance`;
  window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
}
function settleKhata(id) {
  const k = state.khata.find(x => x.id === id); if (!k) return;
  state.txns.unshift({ id: Date.now(), type: k.type === 'receive' ? 'income' : 'expense', amount: k.amount, title: (k.type === 'receive' ? 'Khata Mila: ' : 'Khata Diya: ') + k.person, category: 'Khata', payMode: 'UPI', date: new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short' }) });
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
function addGoalMoney(id) {
  const amt = parseFloat(prompt('Kitna ₹ jama karna hai?', '1000')); if (!amt || amt <= 0) return;
  const g = state.goals.find(x => x.id === id); if (g) { g.saved += amt; saveState(); renderAll(); }
}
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
  document.getElementById('dealsList').innerHTML = PARTNER_DEALS.map(d => `<div class="deal-card"><span class="badge">${esc(d.badge)}</span><h3>${esc(d.title)}</h3><p>${esc(d.desc)}</p><a href="${esc(d.url)}" target="_blank" rel="noopener" style="text-decoration:none"><button class="btn" style="width:100%">${esc(d.cta)}</button></a></div>`).join('');
}

function drawCard() {
  const c = document.getElementById('statusCanvas'), ctx = c.getContext('2d'), m = computeMetrics();
  const savePct = m.income > 0 ? Math.max(0, Math.round(((m.income - m.expense) / m.income) * 100)) : 0;
  const topCat = m.sortedCats.length ? m.sortedCats[0][0] : 'Balanced';
  const grad = ctx.createLinearGradient(0, 0, 720, 900); grad.addColorStop(0, '#09111f'); grad.addColorStop(1, '#06080f');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 720, 900);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 2; ctx.strokeRect(28, 28, 664, 844);
  ctx.fillStyle = '#10b981'; ctx.font = '800 24px system-ui, sans-serif'; ctx.fillText('REBWELL FINANCE', 64, 92);
  ctx.fillStyle = '#94a3b8'; ctx.font = '700 18px system-ui, sans-serif'; ctx.fillText('MONTHLY REPORT • ' + (state.profile.name || 'USER').toUpperCase(), 64, 126);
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
  let csv = 'Date,Type,Category,Mode,Title,Amount\n';
  state.txns.forEach(x => csv += `"${x.date}","${x.type}","${x.category}","${x.payMode||'UPI'}","${x.title.replace(/"/g,'""')}",${x.amount}\n`);
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'RebWell-Report.csv'; a.click();
}
function exportBackup() {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })); a.download = 'RebWell-Backup.json'; a.click();
}
function importBackup(e) {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if (!Array.isArray(d.txns)) throw 0; state = Object.assign(defaultState(), d); saveState(); applyTheme(); applyLang(); closeSettings(); toast('Restored! ✅'); } catch { toast('Invalid file'); } };
  r.readAsText(f);
}
function loadDemo() {
  state.profile.salary = 28000;
  state.txns = [
    { id: 1, type: 'income', amount: 28000, title: 'Monthly Salary', category: 'Salary', payMode: 'Bank', date: '01 Dec' },
    { id: 2, type: 'expense', amount: 1850, title: 'Petrol & Fuel', category: 'Fuel', payMode: 'UPI', date: '04 Dec' },
    { id: 3, type: 'expense', amount: 2400, title: 'Rashan & Sabzi', category: 'Groceries', payMode: 'Cash', date: '07 Dec' },
    { id: 4, type: 'expense', amount: 699, title: 'Jio & WiFi Recharge', category: 'Bills', payMode: 'UPI', date: '10 Dec' }
  ];
  state.khata = [{ id: 11, person: 'Rahul', type: 'receive', amount: 1200, note: 'Petrol split', date: '08 Dec' }];
  state.goals = [{ id: 21, title: 'Emergency Fund', target: 50000, saved: 18500 }];
  saveState(); closeSettings(); renderAll(); toast('Demo loaded! 🧪');
}
function resetAll() {
  if (!confirm('Saara data clear karna hai?')) return;
  const th = state.profile.theme, lg = state.profile.lang;
  state = defaultState(); state.profile.theme = th; state.profile.lang = lg;
  saveState(); closeSettings(); renderAll(); toast('Data cleared');
}

function renderAll() { renderDashboard(); renderAnalytics(); renderTxns(); renderKhata(); renderGoals(); }

populateCategorySelects(); renderDeals(); applyTheme(); applyLang(); calcEMI(); calcSIP();
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const bar = document.getElementById('installBar');
  if (bar) bar.style.display = 'flex';
});

async function installPWA() {
  if (!deferredPrompt) return toast('Chrome menu (⋮) → Install app par tap karo');
  deferredPrompt.prompt();
  const res = await deferredPrompt.userChoice;
  if (res.outcome === 'accepted') {
    toast('RebWell Finance install ho raha hai! 🎉');
    document.getElementById('installBar').style.display = 'none';
  }
  deferredPrompt = null;
}
(function () {
  if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) return;

  let promptEvent = null;

  const wrap = document.createElement('div');
  wrap.id = 'rwInstallPopup';
  wrap.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.74);backdrop-filter:blur(6px);z-index:999;align-items:center;justify-content:center;padding:16px;';
  wrap.innerHTML = `
    <div style="width:100%;max-width:360px;background:#111622;border:1px solid rgba(16,185,129,0.45);border-radius:22px;padding:22px 18px;text-align:center;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,0.65);font-family:system-ui,sans-serif;">
      <div style="width:58px;height:58px;border-radius:16px;background:linear-gradient(135deg,#10b981,#0ea5e9);color:#04130d;font-weight:800;font-size:22px;display:grid;place-items:center;margin:0 auto 12px;">RW</div>
      <h3 style="font-size:18px;font-weight:800;margin-bottom:6px;">Install RebWell Finance</h3>
      <p id="rwInstallStatus" style="font-size:12px;color:#94a3b8;line-height:1.5;margin-bottom:16px;">1 tap mein full-screen app install karo — bina Chrome bar ke aur offline bhi chalega.</p>
      <button id="rwInstallBtn" style="width:100%;background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;padding:13px;border-radius:13px;font-weight:800;font-size:14px;cursor:pointer;margin-bottom:8px;">⬇️ Download & Install App</button>
      <button id="rwCloseBtn" style="width:100%;background:transparent;color:#94a3b8;border:1px solid rgba(255,255,255,0.14);padding:10px;border-radius:12px;font-weight:700;font-size:12px;cursor:pointer;">Abhi nahi</button>
    </div>
  `;
  document.body.appendChild(wrap);

  const statusEl = document.getElementById('rwInstallStatus');
  const installBtn = document.getElementById('rwInstallBtn');
  document.getElementById('rwCloseBtn').onclick = () => { wrap.style.display = 'none'; };

  setTimeout(() => { wrap.style.display = 'flex'; }, 1200);

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    promptEvent = e;
    statusEl.innerHTML = '✅ <b>Install Ready!</b> Neeche button dabao aur 1 tap mein install karo.';
    wrap.style.display = 'flex';
  });

  window.addEventListener('appinstalled', () => {
    wrap.style.display = 'none';
    if (typeof toast === 'function') toast('RebWell Finance Install ho gaya! 🎉');
  });

  installBtn.onclick = async () => {
    if (promptEvent) {
      promptEvent.prompt();
      const res = await promptEvent.userChoice;
      if (res.outcome === 'accepted') wrap.style.display = 'none';
      promptEvent = null;
      return;
    }

    statusEl.textContent = 'Check kar raha hoon ki install kyun ruka hai...';
    const errors = [];
    try {
      const mRes = await fetch('./manifest.json?t=' + Date.now());
      if (!mRes.ok) errors.push('manifest.json missing (' + mRes.status + ')');
      else {
        const mJson = await mRes.json();
        if (!mJson.icons || !mJson.icons.length) errors.push('manifest.json mein icons missing');
      }
    } catch {
      errors.push('manifest.json mein JSON format galat hai');
    }

    for (const f of ['icon-192.png', 'icon-512.png']) {
      try {
        const r = await fetch('./' + f + '?t=' + Date.now());
        const ct = r.headers.get('content-type') || '';
        if (!r.ok) errors.push(f + ' repo mein upload nahi hai (404)');
        else if (!ct.includes('image/png')) errors.push(f + ' asli PNG nahi hai');
      } catch {
        errors.push(f + ' load nahi hui');
      }
    }

    if (errors.length) {
      statusEl.innerHTML = '❌ <b>Is wajah se ruka hai:</b><br>' + errors.join('<br>');
    } else {
      statusEl.innerHTML = '✅ Saari files sahi hain! Chrome menu (⋮) → <b>Add to Home screen → Install</b> dabao.';
    }
  };
})();

window.addEventListener('appinstalled', () => {
  const bar = document.getElementById('installBar');
  if (bar) bar.style.display = 'none';
});
