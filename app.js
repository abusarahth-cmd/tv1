/* ==========================================================
   التفعيل الشامل — الإصدار 1 (v1.0.0)
   تطبيق PWA متجاوب (آيفون / جلاكسي / كمبيوتر) مع التحديث التلقائي
   ========================================================== */

const APP_VERSION = '1.3.2';
const APP_RELEASE = 1;
const DEVELOPER_PIN = '1401';

const STORAGE_KEYS = {
  unlocked: 'dev_unlocked',
  ghToken: 'gh_activation_token',
  ghOwner: 'gh_activation_owner',
  ghBranch: 'gh_activation_branch',
  ghAppRepo: 'gh_activation_app_repo',
  theme: 'shamel_theme',
  mode: 'shamel_mode',
  selectedProg: 'shamel_selected_program',
  favorites: 'shamel_favorite_programs',
  recents: 'shamel_recent_programs',
  history: 'shamel_activation_history',
  extendedDevices: 'shamel_extended_devices',
  programsCache: 'shamel_programs_cache',
  programsLastSync: 'shamel_programs_last_sync',
  iosDismissed: 'shamel_ios_banner_dismissed'
};

// قائمة البرامج الافتراضية المضمنة (تعمل 100% أوفلاين وتتحدث تلقائياً من programs.json)
const DEFAULT_PROGRAMS = [
  { id: 'saham', name: 'نبض الأسهم — المحلل الذكي للأسهم', codeName: 'saham', salt: 'NABD_ALASHUM_STOCK_2026_PRO_V1', prefix: 'SHM-', repo: 'saham', algo: 'sha256', category: 'مالي وأسهم', featured: true },
  { id: 'amlakblus', name: 'أملاك بلس — إدارة الأملاك العقارية', codeName: 'amlakblus', salt: 'AMLAKPLUS_REALESTATE_2026_PRO_KEY', prefix: 'AML-', repo: 'amlakblus', algo: 'sha256', category: 'عقاري', featured: true },
  { id: 'motabatymtor', name: 'المتابع الرقمي', codeName: 'motabatymtor', salt: 'ALTHAWWAB_MOTABATYMTOR_2026_PRO', prefix: 'SCH-', repo: 'motabaonlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'motabaty', name: 'المتابع الآلي', codeName: 'motabaty', salt: 'ALTHAWWAB_MOTABATY_2026_PRO', prefix: 'SCH-', repo: 'motabaaleonlain', algo: 'sha256', category: 'مدرسي' },
  { id: 'mojehrgdmg11', name: 'الموجه الرقمي', codeName: 'mojehrgdmg11', salt: 'ALTHAWWAB_MOJEH11_2026_PRO', prefix: 'SCH-', repo: 'mojahonlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'wakeelrg11', name: 'الوكيل الرقمي', codeName: 'wakeelrg11', salt: 'ALTHAWWAB_WAKEEL11_2026_PRO', prefix: 'SCH-', repo: 'wakelonlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'mosalatrg11', name: 'المساءلات الرقمية', codeName: 'mosalatrg11', salt: 'ALTHAWWAB_MOSALAT11_2026_PRO', prefix: 'SCH-', repo: 'mosalatonlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'alnashatrg11', name: 'النشاط الطلابي الرقمي', codeName: 'alnashatrg11', salt: 'ALTHAWWAB_ALNASHAT11_2026_PRO', prefix: 'SCH-', repo: 'nashatonlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'ntajm', name: 'دراسة النتائج', codeName: 'ntajm', salt: 'ALTHAWWAB_NTAJM_2026_PRO', prefix: 'SCH-', repo: 'ntajonlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'sjelhothor', name: 'سجل الحضور', codeName: 'sjelhothor', salt: 'ALTHAWWAB_SJELHOTHOR_2026_PRO', prefix: 'SCH-', repo: 'sjelonlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'skrtershaml', name: 'السكرتير الرقمي الشامل', codeName: 'skrtershaml', salt: 'ALTHAWWAB_SKRTERSHAML_2026_PRO', prefix: 'SCH-', repo: 'skrtershamlonlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'skrterrg', name: 'السكرتير الرقمي', codeName: 'skrterrg', salt: 'ALTHAWWAB_SKRTERRG_2026_PRO', prefix: 'SCH-', repo: 'skrteronlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'sader', name: 'الصادر والوارد', codeName: 'sader', salt: 'ALTHAWWAB_SADER_2026_PRO', prefix: 'SCH-', repo: 'saderonlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'mojehrgdmg', name: 'الموجه الرقمي الاحتياطي', codeName: 'mojehrgdmg', salt: 'ALTHAWWAB_MOJEH_2026_PRO', prefix: 'SCH-', repo: 'mojahonlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'aldragat', name: 'إدارة الدرجات للمعلمين والمعلمات', codeName: 'aldragat', salt: 'ALTHAWWAB_ALDRAGAT_2026_PRO', prefix: 'SCH-', repo: 'drjatonlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'lijan', name: 'لجان الاختبارات', codeName: 'lijan', salt: 'ALTHAWWAB_LIJAN_2026_PRO', prefix: 'SCH-', repo: 'lijanonlin', algo: 'sha256', category: 'مدرسي' },
  { id: 'dwratonlin', name: 'البرامج التدريبية', codeName: 'dwratonlin', salt: 'ALTHAWWAB_DWRAT_2026_PRO', prefix: 'SCH-', repo: 'dwratonlin', algo: 'sha256', category: 'تدريبي' },
  { id: 'wakeelkas', name: 'الوكيل برو', codeName: 'wakeelkas', salt: 'ALTHAWWAB_WAKEEL11_2026_PRO', prefix: 'SCH-', repo: 'wakeelkas', algo: 'sha256', category: 'مدرسي' },
  { id: 'atharonlin', name: 'قياس الأثر — التوجيه الطلابي', codeName: 'atharonlin', salt: 'ALTHAWWAB_GUIDANCE_2026_PRO_KEY', prefix: 'SR-', repo: 'atharonlin', algo: 'sr-act', category: 'توجيه وتقارير' },
  { id: 'taqreronlin', name: 'منشئ التقارير الرسمية الذكي', codeName: 'taqreronlin', salt: 'ALTHAWWAB_ADMIN_2026_PRO_KEY', prefix: 'SR-', repo: 'taqareronlin', algo: 'sr-act', category: 'توجيه وتقارير' },
  { id: 'qamah', name: 'الصعود للقمة', codeName: 'qamah', salt: 'ALTHAWWAB_QAMAH_2026_PRO', prefix: 'SCH-', altPrefixes: ['QMH-'], repo: 'qamah', algo: 'sha256', category: 'مدرسي' },
  { id: 'mojehpro', name: 'الموجه الطلابي برو', codeName: 'mojehpro', salt: 'ALTHAWWAB_MOJEHPRO_2026_PRO', prefix: 'SCH-', repo: 'mojehpro', algo: 'sha256', category: 'مدرسي', featured: true },
  { id: 'jdawl', name: 'برنامج الجدول المدرسي', codeName: 'jdawl', salt: 'ALTHAWWAB_JDAWL_2026_PRO', prefix: 'SCH-', altPrefixes: ['JDW-'], repo: 'jdawl', algo: 'sha256', maxExtendRounds: 12, category: 'مدرسي', featured: true },
  { id: 'jadawlpro', name: 'الجدول المدرسي برو', codeName: 'jadawlpro', salt: 'ALTHAWWAB_JADAWLPRO_2026_V1', prefix: 'JDP-', repo: 'jadawlpro', algo: 'sha256', maxExtendRounds: 12, category: 'مدرسي', featured: true }
];

// ================= حالة التطبيق =================
const state = {
  programs: [],
  selectedProgramId: 'amlakblus',
  mode: 'online',
  activeCategory: 'الكل',
  favorites: [],
  recents: [],
  history: [],
  extendedDevices: {},
  historyTab: 'server',
  serverClients: [],
  serverClientsProgramId: '__ALL__',
  serverClientsFilter: 'all',
  serverClientsUpdatedAt: '',
  editingClientTarget: null,
  currentResult: null,
  isEditingMessage: false,
  deferredInstallPrompt: null,
  swRegistration: null,
  waitingWorker: null
};

// ================= أدوات مساعدة آمنة =================
function safeGet(key, fallback = '') {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch (e) {
    return fallback;
  }
}

function safeSet(key, val) {
  try { localStorage.setItem(key, val); } catch (e) {}
}

function safeRemove(key) {
  try { localStorage.removeItem(key); } catch (e) {}
}

function safeJsonGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function getGithubConfig() {
  return {
    token: safeGet(STORAGE_KEYS.ghToken, '').trim(),
    owner: safeGet(STORAGE_KEYS.ghOwner, 'abusarahth-cmd').trim() || 'abusarahth-cmd',
    branch: safeGet(STORAGE_KEYS.ghBranch, 'main').trim() || 'main',
    appRepo: safeGet(STORAGE_KEYS.ghAppRepo, 'tv1').trim() || 'tv1'
  };
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function base64ToUtf8(b64) {
  const clean = String(b64 || '').replace(/\s+/g, '');
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder('utf-8').decode(bytes);
}

function formatDateTime(iso) {
  if (!iso) return '—';
  try {
    const d = new Date(iso);
    return d.toLocaleString('ar-SA', {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  } catch (e) {
    return iso;
  }
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('floatingToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function showInlineAlert(elId, type, msg) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.className = `inline-alert ${type}`;
  el.textContent = msg;
  el.classList.remove('hidden');
}

function hideInlineAlert(elId) {
  const el = document.getElementById(elId);
  if (el) el.classList.add('hidden');
}

// ================= خوارزميات التشفير (متطابقة 100% مع التفعيل الشامل الأصلي) =================
function sha256(ascii) {
  function rightRotate(value, amount) { return (value >>> amount) | (value << (32 - amount)); }
  var mathPow = Math.pow, maxWord = mathPow(2, 32), lengthProperty = 'length';
  var i, j, result = '', words = [], asciiBitLength = ascii[lengthProperty] * 8;
  var hash = sha256.h = sha256.h || [], k = sha256.k = sha256.k || [];
  var primeCounter = k[lengthProperty], isComposite = {};
  for (var candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, .5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  ascii += '\x80';
  while (ascii[lengthProperty] % 64 - 56) ascii += '\x00';
  for (i = 0; i < ascii[lengthProperty]; i++) {
    j = ascii.charCodeAt(i);
    if (j >> 8) return;
    words[i >> 2] |= j << ((3 - i) % 4) * 8;
  }
  words[words[lengthProperty]] = ((asciiBitLength / maxWord) | 0);
  words[words[lengthProperty]] = (asciiBitLength);
  for (j = 0; j < words[lengthProperty];) {
    var w = words.slice(j, j += 16), oldHash = hash;
    hash = hash.slice(0, 8);
    for (i = 0; i < 64; i++) {
      var w15 = w[i - 15], w2 = w[i - 2], a = hash[0], e = hash[4];
      var temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
        + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i]
        + (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
      var temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }
    for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (i = 0; i < 8; i++) {
    for (j = 3; j + 1; j--) {
      var b = (hash[i] >> (j * 8)) & 255;
      result += ((b < 16) ? 0 : '') + b.toString(16);
    }
  }
  return result;
}

function utf8Encode(str) { return unescape(encodeURIComponent(str)); }

function computePermanentCode(deviceId, info) {
  if (info && info.algo === 'sr-act') {
    const cleanId = (deviceId || '').trim().toUpperCase();
    const raw = cleanId + '::' + info.salt;
    let hash1 = 0, hash2 = 5381;
    for (let i = 0; i < raw.length; i++) {
      const ch = raw.charCodeAt(i);
      hash1 = ((hash1 << 5) - hash1) + ch;
      hash1 |= 0;
      hash2 = ((hash2 << 5) + hash2) ^ ch;
    }
    const part1 = Math.abs(hash1).toString(16).toUpperCase().padStart(6, '0').slice(0, 6);
    const part2 = Math.abs(hash2).toString(16).toUpperCase().padStart(6, '0').slice(0, 6);
    return `ACT-${part1}-${part2}`;
  }
  return sha256(utf8Encode(deviceId + info.salt)).substring(0, 10).toUpperCase();
}

function computeExtendCode(deviceId, info, round = 1) {
  const cleanId = String(deviceId || '').trim().toUpperCase();
  const r = Number(round) || 1;
  if (r >= 2 && info && Number(info.maxExtendRounds) >= r) {
    const hash = sha256(utf8Encode(cleanId + info.salt + '_EXT5_' + r));
    return `EXT5-${r}-${hash.substring(0, 8).toUpperCase()}`;
  }
  const hash = sha256(utf8Encode(cleanId + info.salt + '_EXT5'));
  return 'EXT5-' + hash.substring(0, 8).toUpperCase();
}

// ================= استخراج وتنظيف رمز الجهاز =================
function extractDeviceIdFromText(raw) {
  if (!raw) return '';
  const upper = String(raw).toUpperCase();
  const knownPrefixes = Array.from(new Set(
    state.programs.flatMap(p => [p.prefix, ...(Array.isArray(p.altPrefixes) ? p.altPrefixes : [])])
      .map(x => String(x || '').toUpperCase())
      .filter(Boolean)
  ));
  for (const pref of knownPrefixes) {
    const escaped = pref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const rx = new RegExp(escaped + '[A-Z0-9]+(?:-[A-Z0-9]+)*');
    const m = upper.match(rx);
    if (m) return m[0];
  }
  const tokenMatch = upper.match(/[A-Z0-9]+(?:-[A-Z0-9]+)+|[A-Z0-9]{4,}/);
  if (tokenMatch) return tokenMatch[0];
  return upper.replace(/[^A-Z0-9-]/g, '');
}

function cleanTypingDeviceId(raw) {
  if (!raw) return '';
  const str = String(raw);
  if (/[\s\u0600-\u06FF]/.test(str)) {
    return extractDeviceIdFromText(str);
  }
  return str.toUpperCase().replace(/[^A-Z0-9-]/g, '');
}

// ================= إدارة البرامج =================
function normalizeProgram(p, idx) {
  const codeName = String(p.codeName || p.id || `prog_${idx}`).trim();
  const altPrefixes = Array.isArray(p.altPrefixes)
    ? p.altPrefixes.map(x => String(x || '').trim().toUpperCase()).filter(Boolean)
    : [];
  return {
    id: String(p.id || codeName).trim(),
    name: String(p.name || codeName).trim(),
    codeName,
    salt: String(p.salt || '').trim(),
    prefix: String(p.prefix || 'SCH-').trim().toUpperCase(),
    altPrefixes,
    repo: String(p.repo || codeName).trim(),
    algo: p.algo === 'sr-act' ? 'sr-act' : 'sha256',
    maxExtendRounds: Number(p.maxExtendRounds) > 1 ? Number(p.maxExtendRounds) : 1,
    category: String(p.category || 'مدرسي').trim(),
    featured: Boolean(p.featured)
  };
}

function loadInitialPrograms() {
  const cached = safeJsonGet(STORAGE_KEYS.programsCache, null);
  if (Array.isArray(cached) && cached.length > 0) {
    state.programs = cached.map(normalizeProgram);
  } else {
    state.programs = DEFAULT_PROGRAMS.map(normalizeProgram);
  }
  state.favorites = safeJsonGet(STORAGE_KEYS.favorites, ['saham', 'amlakblus', 'qamah']);
  state.recents = safeJsonGet(STORAGE_KEYS.recents, []);
  state.history = safeJsonGet(STORAGE_KEYS.history, []);
  state.extendedDevices = safeJsonGet(STORAGE_KEYS.extendedDevices, {});

  const savedProg = safeGet(STORAGE_KEYS.selectedProg, '');
  if (savedProg && state.programs.some(p => p.id === savedProg)) {
    state.selectedProgramId = savedProg;
  } else if (state.programs.length) {
    state.selectedProgramId = state.programs[0].id;
  }
}

function getSelectedProgram() {
  const prog = state.programs.find(p => p.id === state.selectedProgramId) || state.programs[0];
  const cfg = getGithubConfig();
  return { ...prog, owner: cfg.owner, branch: cfg.branch };
}

function prefixBadgeClass(prefix) {
  const p = String(prefix || '').toUpperCase();
  if (p.startsWith('SHM')) return 'shm';
  if (p.startsWith('JDP')) return 'jdp';
  if (p.startsWith('AML')) return 'aml';
  if (p.startsWith('SR')) return 'sr';
  if (p.startsWith('KTB')) return 'ktb';
  return '';
}

function selectProgram(id, opts = {}) {
  const prog = state.programs.find(p => p.id === id);
  if (!prog) return;
  state.selectedProgramId = prog.id;
  safeSet(STORAGE_KEYS.selectedProg, prog.id);

  // تحديث الأخيرة
  state.recents = [prog.id, ...state.recents.filter(x => x !== prog.id)].slice(0, 6);
  safeSet(STORAGE_KEYS.recents, JSON.stringify(state.recents));

  renderSelectedProgram();
  renderQuickChips();
  renderProgramPickerList();

  if (!opts.keepDevice) {
    document.getElementById('deviceId').value = '';
    document.getElementById('btnClearDevice').classList.add('hidden');
    hideInlineAlert('autoDetectAlert');
    hideInlineAlert('prefixWarning');
    hideInlineAlert('onlineStatusAlert');
    hideInlineAlert('offlineStatusAlert');
  } else {
    updatePrefixWarning();
  }

  if (opts.closePicker !== false) {
    document.getElementById('programPicker').classList.add('hidden');
    document.getElementById('btnToggleProgramGrid').textContent = 'عرض القائمة الكاملة';
  }
}

function toggleFavorite(progId) {
  if (state.favorites.includes(progId)) {
    state.favorites = state.favorites.filter(x => x !== progId);
    showToast('تمت الإزالة من المفضلة');
  } else {
    state.favorites = [progId, ...state.favorites];
    showToast('⭐ تمت الإضافة للمفضلة');
  }
  safeSet(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
  renderSelectedProgram();
  renderQuickChips();
  renderProgramPickerList();
  renderProgramsDirectory();
}

function programAllPrefixes(p) {
  return [p.prefix, ...(Array.isArray(p.altPrefixes) ? p.altPrefixes : [])].filter(Boolean);
}

function autoDetectProgramForDeviceId(deviceId) {
  hideInlineAlert('autoDetectAlert');
  if (!deviceId || deviceId.length < 4) return;
  const matching = state.programs.filter(p => programAllPrefixes(p).some(pref => deviceId.startsWith(pref)));
  if (matching.length === 1 && matching[0].id !== state.selectedProgramId) {
    selectProgram(matching[0].id, { keepDevice: true, closePicker: true });
    const matchedPref = programAllPrefixes(matching[0]).find(pref => deviceId.startsWith(pref)) || matching[0].prefix;
    showInlineAlert('autoDetectAlert', 'info', `✨ تم اختيار برنامج «${matching[0].name}» تلقائياً بناءً على البادئة (${matchedPref}).`);
  }
}

function updatePrefixWarning() {
  const info = getSelectedProgram();
  const val = document.getElementById('deviceId').value.trim().toUpperCase();
  if (!val || val.length < 3) {
    hideInlineAlert('prefixWarning');
    return;
  }
  const allPrefixes = Array.from(new Set(state.programs.flatMap(programAllPrefixes)));
  const detectedPrefix = allPrefixes.find(pref => val.startsWith(pref)) || '';
  const allowedForCurrent = programAllPrefixes(info);
  if (detectedPrefix && !allowedForCurrent.includes(detectedPrefix)) {
    showInlineAlert(
      'prefixWarning',
      'warn',
      `⚠️ تنبيه: البرنامج المختار يستخدم بادئة ${allowedForCurrent.join(' أو ')} وليس ${detectedPrefix} — تأكد من اختيار البرنامج الصحيح.`
    );
  } else {
    hideInlineAlert('prefixWarning');
  }
}

// ================= واجهة اختيار البرنامج =================
function renderSelectedProgram() {
  const prog = getSelectedProgram();
  if (!prog) return;

  const badge = document.getElementById('selectedProgramPrefix');
  badge.textContent = prog.prefix;
  badge.className = `prefix-badge ${prefixBadgeClass(prog.prefix)}`;

  document.getElementById('selectedProgramName').textContent = prog.name;
  document.getElementById('selectedProgramMeta').textContent = `${prog.codeName} • المستودع: ${prog.repo} • ${prog.algo === 'sr-act' ? 'SR-ACT' : 'SHA-256'}`;

  const favBtn = document.getElementById('btnFavSelected');
  const isFav = state.favorites.includes(prog.id);
  favBtn.textContent = isFav ? '★' : '☆';
  favBtn.classList.toggle('fav-active', isFav);

  const devInput = document.getElementById('deviceId');
  devInput.placeholder = prog.prefix === 'SR-' ? 'SR-XXXXXXXX' : `${prog.prefix}XXXX-XXXX`;
  document.getElementById('devicePrefixHint').textContent = `يبدأ بـ ${prog.prefix}`;

  const roundWrap = document.getElementById('extendRoundWrap');
  const roundSelect = document.getElementById('extendRoundSelect');
  if (roundWrap && roundSelect) {
    const supportsRounds = Number(prog.maxExtendRounds) > 1;
    roundWrap.classList.toggle('hidden', !supportsRounds);
    if (!supportsRounds) roundSelect.value = '1';
  }
}

function renderQuickChips() {
  const container = document.getElementById('quickProgramChips');
  const quickIds = Array.from(new Set([...state.favorites, ...state.recents])).slice(0, 7);
  const items = quickIds
    .map(id => state.programs.find(p => p.id === id))
    .filter(Boolean);

  if (!items.length) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = items.map(p => {
    const active = p.id === state.selectedProgramId ? 'active' : '';
    const star = state.favorites.includes(p.id) ? '★ ' : '';
    const shortName = p.name.split('—')[0].trim();
    return `<button type="button" class="chip-btn ${active}" data-quick-prog="${escapeHtml(p.id)}">${star}${escapeHtml(shortName)}</button>`;
  }).join('');

  container.querySelectorAll('[data-quick-prog]').forEach(btn => {
    btn.addEventListener('click', () => selectProgram(btn.getAttribute('data-quick-prog')));
  });
}

function renderCategoryPills() {
  const container = document.getElementById('categoryFilterPills');
  const categories = ['الكل', 'المفضلة ⭐', ...Array.from(new Set(state.programs.map(p => p.category).filter(Boolean)))];
  container.innerHTML = categories.map(cat => {
    const active = state.activeCategory === cat ? 'active' : '';
    return `<button type="button" class="chip-btn ${active}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`;
  }).join('');

  container.querySelectorAll('[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.getAttribute('data-cat');
      renderCategoryPills();
      renderProgramPickerList();
    });
  });
}

function renderProgramPickerList() {
  const container = document.getElementById('programPickerList');
  const query = (document.getElementById('programSearch').value || '').trim().toLowerCase();

  const filtered = state.programs.filter(p => {
    if (state.activeCategory === 'المفضلة ⭐' && !state.favorites.includes(p.id)) return false;
    if (state.activeCategory !== 'الكل' && state.activeCategory !== 'المفضلة ⭐' && p.category !== state.activeCategory) return false;
    if (!query) return true;
    return (
      p.name.toLowerCase().includes(query) ||
      p.codeName.toLowerCase().includes(query) ||
      p.prefix.toLowerCase().includes(query) ||
      p.repo.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
  });

  if (!filtered.length) {
    container.innerHTML = `<div class="inline-alert info">لا توجد برامج مطابقة لـ «${escapeHtml(query)}»</div>`;
    return;
  }

  container.innerHTML = filtered.map(p => {
    const selected = p.id === state.selectedProgramId ? 'selected' : '';
    const isFav = state.favorites.includes(p.id);
    return `
      <div class="program-option ${selected}" data-pick-id="${escapeHtml(p.id)}">
        <div class="po-left">
          <span class="prefix-badge ${prefixBadgeClass(p.prefix)}">${escapeHtml(p.prefix)}</span>
          <div>
            <div class="po-name">${escapeHtml(p.name)}</div>
            <div class="po-sub">${escapeHtml(p.codeName)} • ${escapeHtml(p.repo)}</div>
          </div>
        </div>
        <button type="button" class="icon-btn sm ${isFav ? 'fav-active' : ''}" data-fav-id="${escapeHtml(p.id)}" title="مفضلة">${isFav ? '★' : '☆'}</button>
      </div>
    `;
  }).join('');

  container.querySelectorAll('[data-pick-id]').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-fav-id]')) return;
      selectProgram(el.getAttribute('data-pick-id'));
    });
  });
  container.querySelectorAll('[data-fav-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(btn.getAttribute('data-fav-id'));
    });
  });
}

function renderProgramsDirectory() {
  const count = state.programs.length;
  document.getElementById('programsTotalCount').textContent = count;
  document.getElementById('sidebarProgramsCount').textContent = `${count} برنامجاً`;
  document.getElementById('settingsProgramsCount').textContent = `${count} برنامجاً`;

  const container = document.getElementById('programsDirectoryList');
  const query = (document.getElementById('manageProgramSearch').value || '').trim().toLowerCase();

  const filtered = state.programs.filter(p => {
    if (!query) return true;
    return (
      p.name.toLowerCase().includes(query) ||
      p.codeName.toLowerCase().includes(query) ||
      p.prefix.toLowerCase().includes(query) ||
      p.repo.toLowerCase().includes(query)
    );
  });

  container.innerHTML = filtered.map(p => {
    const isFav = state.favorites.includes(p.id);
    return `
      <div class="prog-dir-card">
        <div class="pdc-head">
          <div>
            <div class="pdc-name">${escapeHtml(p.name)}</div>
            <div class="pdc-meta">${escapeHtml(p.codeName)} • المستودع: ${escapeHtml(p.repo)}</div>
          </div>
          <span class="prefix-badge ${prefixBadgeClass(p.prefix)}">${escapeHtml(p.prefix)}</span>
        </div>
        <div class="pdc-foot">
          <button type="button" class="btn btn-primary btn-sm" data-use-prog="${escapeHtml(p.id)}">⚡ اختر للتفعيل</button>
          <button type="button" class="icon-btn sm ${isFav ? 'fav-active' : ''}" data-dir-fav="${escapeHtml(p.id)}" title="مفضلة">${isFav ? '★' : '☆'}</button>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('[data-use-prog]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectProgram(btn.getAttribute('data-use-prog'));
      switchView('activate');
      showToast('تم اختيار البرنامج للتفعيل');
    });
  });
  container.querySelectorAll('[data-dir-fav]').forEach(btn => {
    btn.addEventListener('click', () => toggleFavorite(btn.getAttribute('data-dir-fav')));
  });
}

// ================= منع التمديد المكرر (أونلاين + بالرمز أوفلاين) =================
function makeExtendRegistryKey(info, deviceId, round = 1) {
  const scope = String((info && (info.repo || info.id)) || '').trim().toLowerCase();
  const dev = String(deviceId || '').trim().toUpperCase();
  const r = Number(round) || 1;
  return r >= 2 ? `${scope}::${dev}::r${r}` : `${scope}::${dev}`;
}

function getLocalExtensionRecord(info, deviceId, round = 1) {
  const r = Number(round) || 1;
  const key = makeExtendRegistryKey(info, deviceId, r);
  if (state.extendedDevices && state.extendedDevices[key]) {
    return state.extendedDevices[key];
  }
  if (r >= 2) return null;
  const devUpper = String(deviceId || '').trim().toUpperCase();
  const past = (state.history || []).find(h => {
    if (!h) return false;
    const isExt = h.mode === 'offline-ext' || h.mode === 'online-ext';
    if (!isExt) return false;
    const sameDev = String(h.deviceId || '').trim().toUpperCase() === devUpper;
    if (!sameDev) return false;
    if (h.programId === info.id) return true;
    const hProg = state.programs.find(p => p.id === h.programId);
    return Boolean(hProg && info.repo && hProg.repo === info.repo);
  });
  if (past) {
    return {
      at: past.at || '',
      mode: past.mode === 'online-ext' ? 'online' : 'offline',
      code: past.code || ''
    };
  }
  return null;
}

function recordLocalExtension(info, deviceId, mode, code, atIso, round = 1) {
  const key = makeExtendRegistryKey(info, deviceId, round);
  if (!state.extendedDevices || typeof state.extendedDevices !== 'object') {
    state.extendedDevices = {};
  }
  state.extendedDevices[key] = {
    at: atIso || new Date().toISOString(),
    mode: mode === 'online' ? 'online' : 'offline',
    round: Number(round) || 1,
    code: code || '',
    programName: info.name || ''
  };
  safeSet(STORAGE_KEYS.extendedDevices, JSON.stringify(state.extendedDevices));
}

function inspectServerLicenseForExtension(data, deviceId, round = 1) {
  const r = Number(round) || 1;
  const devUpper = String(deviceId || '').trim().toUpperCase();
  const activatedList = Array.isArray(data && data.activated) ? data.activated : [];
  const inActivated = activatedList.some(x => String(x || '').trim().toUpperCase() === devUpper);
  const devices = (data && data.devices && typeof data.devices === 'object') ? data.devices : {};
  const entry = devices[devUpper] || devices[devUpper.toLowerCase()] || null;
  const offlineExtMap = (data && data.offlineExtended && typeof data.offlineExtended === 'object') ? data.offlineExtended : {};
  const offlineKey = r >= 2 ? `${devUpper}_R${r}` : devUpper;
  const offlineRec = offlineExtMap[offlineKey] || offlineExtMap[offlineKey.toLowerCase()] || null;

  if (inActivated || (entry && entry.status === 'active')) {
    return { alreadyActive: true, at: (entry && (entry.activatedAt || entry.updatedAt)) || '' };
  }
  if (r === 1 && entry && (entry.status === 'extend' || entry.extendedBefore === true || entry.extendId)) {
    return {
      alreadyExtended: true,
      mode: entry.extendMode || 'online',
      at: entry.extendedAt || entry.updatedAt || ''
    };
  }
  if (offlineRec) {
    return {
      alreadyExtended: true,
      mode: offlineRec.mode || 'offline',
      at: offlineRec.at || ''
    };
  }
  return { alreadyActive: false, alreadyExtended: false };
}

function formatAlreadyExtendedMsg(deviceId, rec, info, round = 1) {
  const r = Number(round) || 1;
  const modeLabel = rec && rec.mode === 'online' ? 'أونلاين' : 'بالرمز (أوفلاين)';
  const datePart = rec && rec.at ? ` بتاريخ ${formatDateTime(rec.at)}` : '';
  const roundPart = r >= 2 ? ` (الجولة ${r})` : '';
  const multiHint = (info && Number(info.maxExtendRounds) > 1 && r < Number(info.maxExtendRounds))
    ? ` — لبرنامج «${info.name}» يمكنك اختيار الجولة التالية (${r + 1} إلى ${info.maxExtendRounds}) من القائمة أعلاه أو إصدار تفعيل دائم.`
    : ' يُسمح بالتمديد مرة واحدة فقط، ويمكنك إصدار تفعيل دائم.';
  return `🚫 لا يمكن التمديد مرة أخرى — هذا الجهاز (${deviceId}) سبق التمديد له مسبقاً${roundPart} (${modeLabel}${datePart}).${multiHint}`;
}

async function syncOfflineExtensionMarkerToGithub(info, deviceId, code, nowIso, round = 1) {
  const { token } = getGithubConfig();
  if (!navigator.onLine || !token) return;
  try {
    const fetched = await fetchLicensesFromGithub(info, token);
    const data = fetched.data;
    if (!data.offlineExtended || typeof data.offlineExtended !== 'object') {
      data.offlineExtended = {};
    }
    const r = Number(round) || 1;
    const key = r >= 2 ? `${deviceId}_R${r}` : deviceId;
    data.offlineExtended[key] = { at: nowIso, mode: 'offline', round: r, code };
    data.updatedAt = nowIso;
    await saveLicensesToGithub(info, token, data, fetched.sha, `Record offline extension${r >= 2 ? ` (round ${r})` : ''} for ${deviceId} (${info.codeName || info.repo})`);
  } catch (e) {}
}

// ================= التفعيل أوفلاين =================
async function generateOfflineCode(mode) {
  const info = getSelectedProgram();
  const deviceId = extractDeviceIdFromText(document.getElementById('deviceId').value).trim().toUpperCase();
  document.getElementById('deviceId').value = deviceId;
  document.getElementById('btnClearDevice').classList.toggle('hidden', !deviceId);
  updatePrefixWarning();
  hideInlineAlert('offlineStatusAlert');

  if (!deviceId) {
    showToast('⚠️ يرجى إدخال رمز جهاز العميل أولاً');
    document.getElementById('deviceId').focus();
    return;
  }

  const clientNote = document.getElementById('clientNote').value.trim();
  const clientPhone = document.getElementById('clientPhone').value.trim();
  let code = '';
  let title = '';
  let badge = '';
  let message = '';
  let styleClass = '';

  if (mode === 'EXT5') {
    const roundEl = document.getElementById('extendRoundSelect');
    const round = (Number(info.maxExtendRounds) > 1 && roundEl) ? (Number(roundEl.value) || 1) : 1;

    const localExt = getLocalExtensionRecord(info, deviceId, round);
    if (localExt) {
      const msg = formatAlreadyExtendedMsg(deviceId, localExt, info, round);
      showInlineAlert('offlineStatusAlert', 'err', msg);
      showToast('🚫 سبق التمديد لهذا الجهاز مسبقاً');
      return;
    }

    const extBtn = document.getElementById('btnOfflineExt');
    if (navigator.onLine) {
      if (extBtn) extBtn.disabled = true;
      showInlineAlert('offlineStatusAlert', 'info', '🔍 جاري التحقق من عدم وجود تمديد سابق لهذا الجهاز...');
      try {
        const { token } = getGithubConfig();
        const fetched = await fetchProgramLicensesSmart(info, token);
        const check = inspectServerLicenseForExtension(fetched.data, deviceId, round);
        if (check.alreadyActive) {
          showInlineAlert('offlineStatusAlert', 'warn', `⚠️ هذا الجهاز (${deviceId}) مفعّل دائماً بالفعل على السيرفر ولا يحتاج إلى تمديد.`);
          showToast('⚠️ الجهاز مفعّل دائماً بالفعل');
          return;
        }
        if (check.alreadyExtended) {
          recordLocalExtension(info, deviceId, check.mode, '', check.at, round);
          const msg = formatAlreadyExtendedMsg(deviceId, check, info, round);
          showInlineAlert('offlineStatusAlert', 'err', msg);
          showToast('🚫 سبق التمديد لهذا الجهاز مسبقاً');
          return;
        }
        hideInlineAlert('offlineStatusAlert');
      } catch (e) {
        hideInlineAlert('offlineStatusAlert');
      } finally {
        if (extBtn) extBtn.disabled = false;
      }
    }

    const nowIso = new Date().toISOString();
    code = computeExtendCode(deviceId, info, round);
    recordLocalExtension(info, deviceId, 'offline', code, nowIso, round);
    syncOfflineExtensionMarkerToGithub(info, deviceId, code, nowIso, round);

    const roundLabel = round >= 2 ? ` — الجولة ${round}` : '';
    title = `⏳ كود تمديد الفترة التجريبية (5 أيام${roundLabel}):`;
    badge = `تمديد أوفلاين (5 أيام${roundLabel})`;
    styleClass = 'ext-mode';
    message = `⏳ *تم إصدار كود تمديد الفترة التجريبية (5 أيام${roundLabel})* ⏳

📌 *البرنامج:* ${info.name}${info.codeName ? ` (${info.codeName})` : ''}
💻 *رمز الجهاز:* ${deviceId}
🔑 *كود التمديد:*
${code}

📝 *طريقة التفعيل:*
1. افتح البرنامج واضغط على (تفعيل النسخة).
2. الصق كود التمديد أعلاه ثم اضغط (تفعيل).

🌟 *نسعد بخدمتكم دائماً!*`;
  } else {
    code = computePermanentCode(deviceId, info);
    title = '🔐 كود التفعيل الدائم الخاص بهذا الجهاز:';
    badge = 'تفعيل دائم (أوفلاين)';
    styleClass = '';
    message = `حياكم الله، تم إصدار ترخيص التفعيل الدائم لبرنامج (${info.name}${info.codeName ? ` - ${info.codeName}` : ''}) الخاص بجهازكم (${deviceId}):

🔑 كود التفعيل: ${code}

نسعد بخدمتكم دائماً.`;
  }

  displayResult({
    mode: mode === 'EXT5' ? 'offline-ext' : 'offline-perm',
    styleClass,
    badge,
    title,
    code,
    message,
    deviceId,
    programName: info.name,
    programId: info.id,
    clientNote,
    clientPhone
  });
}

// ================= التفعيل والفحص المباشر أونلاين (GitHub API) =================
async function fetchLicensesFromGithub(info, token) {
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(info.owner)}/${encodeURIComponent(info.repo)}/contents/licenses.json?ref=${encodeURIComponent(info.branch)}&t=${Date.now()}`;
  const headers = { 'Accept': 'application/vnd.github+json' };
  if (token) headers['Authorization'] = 'Bearer ' + token;
  const res = await fetch(apiUrl, {
    headers,
    cache: 'no-store'
  });
  if (res.status === 404) {
    return {
      sha: null,
      data: {
        program: info.codeName || info.repo,
        updatedAt: new Date().toISOString(),
        activated: [],
        devices: {}
      }
    };
  }
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      if (errJson && errJson.message) msg += ` (${errJson.message})`;
    } catch (e) {}
    throw new Error(msg);
  }
  const fileObj = await res.json();
  const rawText = base64ToUtf8(fileObj.content || '');
  let parsed = rawText.trim() ? JSON.parse(rawText) : {};
  if (!parsed || typeof parsed !== 'object') parsed = {};
  if (!Array.isArray(parsed.activated)) parsed.activated = [];
  if (!parsed.devices || typeof parsed.devices !== 'object') parsed.devices = {};
  return { sha: fileObj.sha, data: parsed };
}

async function saveLicensesToGithub(info, token, dataObj, sha, commitMessage) {
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(info.owner)}/${encodeURIComponent(info.repo)}/contents/licenses.json`;
  const body = {
    message: commitMessage,
    content: utf8ToBase64(JSON.stringify(dataObj, null, 2) + '\n'),
    branch: info.branch
  };
  if (sha) body.sha = sha;

  const res = await fetch(apiUrl, {
    method: 'PUT',
    headers: {
      'Authorization': 'Bearer ' + token,
      'Accept': 'application/vnd.github+json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    let detail = `HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      if (errJson && errJson.message) detail += ` — ${errJson.message}`;
    } catch (e) {}
    throw new Error(detail);
  }
  return await res.json();
}

function setOnlineButtonsDisabled(disabled) {
  ['btnOnlineActivate', 'btnOnlineExtend', 'btnCheckDeviceStatus'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.disabled = disabled;
  });
}

async function checkDeviceStatusOnline() {
  const info = getSelectedProgram();
  const deviceId = extractDeviceIdFromText(document.getElementById('deviceId').value).trim().toUpperCase();
  document.getElementById('deviceId').value = deviceId;
  if (!deviceId) {
    showToast('⚠️ أدخل رمز الجهاز أولاً للفحص');
    return;
  }
  const { token } = getGithubConfig();
  if (!token) {
    showInlineAlert('onlineStatusAlert', 'warn', '⚠️ يرجى ضبط رمز GitHub Token من تبويب «الإعدادات» أولاً.');
    return;
  }

  setOnlineButtonsDisabled(true);
  showInlineAlert('onlineStatusAlert', 'info', '🔍 جاري فحص حالة الجهاز في السيرفر...');

  try {
    const { data } = await fetchLicensesFromGithub(info, token);
    const inList = (data.activated || []).some(x => String(x || '').trim().toUpperCase() === deviceId);
    const entry = data.devices[deviceId] || data.devices[deviceId.toLowerCase()] || null;

    if (inList || (entry && entry.status === 'active')) {
      const noteTxt = entry && entry.note ? ` — (${entry.note})` : '';
      const dateTxt = entry && entry.activatedAt ? ` • منذ ${formatDateTime(entry.activatedAt)}` : '';
      showInlineAlert('onlineStatusAlert', 'ok', `✅ الجهاز (${deviceId}) مفعّل دائماً أونلاين${noteTxt}${dateTxt}`);
    } else if (entry && entry.status === 'extend') {
      const noteTxt = entry.note ? ` — (${entry.note})` : '';
      showInlineAlert('onlineStatusAlert', 'warn', `⏳ الجهاز (${deviceId}) سبق تمديده أونلاين (${entry.days || 5} أيام)${noteTxt} • بتاريخ: ${formatDateTime(entry.extendedAt || entry.updatedAt)}`);
    } else if (data.offlineExtended && (data.offlineExtended[deviceId] || data.offlineExtended[deviceId.toLowerCase()])) {
      const offRec = data.offlineExtended[deviceId] || data.offlineExtended[deviceId.toLowerCase()];
      showInlineAlert('onlineStatusAlert', 'warn', `⏳ الجهاز (${deviceId}) سبق تمديده بالرمز (أوفلاين) بتاريخ: ${formatDateTime(offRec.at)}`);
    } else {
      showInlineAlert('onlineStatusAlert', 'info', `ℹ️ الجهاز (${deviceId}) غير مسجل بعد في مستودع (${info.repo}).`);
    }
  } catch (err) {
    showInlineAlert('onlineStatusAlert', 'err', `❌ تعذر الفحص: ${err.message}`);
  } finally {
    setOnlineButtonsDisabled(false);
  }
}

async function onlineAction(actionType) {
  const info = getSelectedProgram();
  const deviceId = extractDeviceIdFromText(document.getElementById('deviceId').value).trim().toUpperCase();
  document.getElementById('deviceId').value = deviceId;
  document.getElementById('btnClearDevice').classList.toggle('hidden', !deviceId);
  updatePrefixWarning();

  if (!deviceId) {
    showToast('⚠️ يرجى إدخال رمز جهاز العميل أولاً');
    document.getElementById('deviceId').focus();
    return;
  }

  const { token } = getGithubConfig();
  if (!token) {
    showInlineAlert('onlineStatusAlert', 'warn', '⚠️ يرجى إدخال رمز GitHub Token في تبويب «الإعدادات» مرة واحدة فقط.');
    switchView('settings');
    document.getElementById('ghTokenInput').focus();
    return;
  }

  if (actionType === 'extend') {
    const localExt = getLocalExtensionRecord(info, deviceId);
    if (localExt) {
      const msg = formatAlreadyExtendedMsg(deviceId, localExt);
      showInlineAlert('onlineStatusAlert', 'err', msg);
      showToast('🚫 سبق التمديد لهذا الجهاز مسبقاً');
      return;
    }
  }

  const days = 5;
  const nowIso = new Date().toISOString();
  const customNote = document.getElementById('clientNote').value.trim();
  const clientPhone = document.getElementById('clientPhone').value.trim();

  setOnlineButtonsDisabled(true);
  showInlineAlert('onlineStatusAlert', 'info', actionType === 'extend' ? '⏳ جاري التحقق والتمديد أونلاين (5 أيام)...' : '⏳ جاري التفعيل الدائم أونلاين...');

  try {
    const fetched = await fetchLicensesFromGithub(info, token);
    const data = fetched.data;

    if (actionType === 'extend') {
      const check = inspectServerLicenseForExtension(data, deviceId);
      if (check.alreadyActive) {
        showInlineAlert('onlineStatusAlert', 'warn', `⚠️ هذا الجهاز (${deviceId}) مفعّل دائماً بالفعل ولا يحتاج إلى تمديد.`);
        showToast('⚠️ الجهاز مفعّل دائماً بالفعل');
        return;
      }
      if (check.alreadyExtended) {
        recordLocalExtension(info, deviceId, check.mode, '', check.at);
        const msg = formatAlreadyExtendedMsg(deviceId, check);
        showInlineAlert('onlineStatusAlert', 'err', msg);
        showToast('🚫 سبق التمديد لهذا الجهاز مسبقاً');
        return;
      }
    }

    const normalizedActivated = Array.from(new Set(
      (Array.isArray(data.activated) ? data.activated : [])
        .map(x => String(x || '').trim().toUpperCase())
        .filter(Boolean)
    ));

    const existingEntry = data.devices[deviceId] || data.devices[deviceId.toLowerCase()] || null;
    if (data.devices[deviceId.toLowerCase()] && deviceId.toLowerCase() !== deviceId) {
      delete data.devices[deviceId.toLowerCase()];
    }

    const note = customNote || (existingEntry && existingEntry.note) || ('عميل ' + info.name);
    const phoneVal = clientPhone || (existingEntry && existingEntry.phone) || '';
    let commitMsg = '';

    if (actionType === 'active') {
      if (!normalizedActivated.includes(deviceId)) normalizedActivated.push(deviceId);
      data.activated = normalizedActivated;
      data.devices[deviceId] = {
        status: 'active',
        note,
        ...(phoneVal ? { phone: phoneVal } : {}),
        activatedAt: (existingEntry && existingEntry.activatedAt) || nowIso,
        updatedAt: nowIso
      };
      commitMsg = `Activate ${deviceId} (${info.codeName || info.repo})`;
    } else {
      data.activated = normalizedActivated.filter(id => id !== deviceId);
      data.devices[deviceId] = {
        status: 'extend',
        days,
        extendId: `ext_${Date.now()}`,
        extendedBefore: true,
        extendedAt: nowIso,
        extendMode: 'online',
        note,
        ...(phoneVal ? { phone: phoneVal } : {}),
        updatedAt: nowIso
      };
      commitMsg = `Extend ${deviceId} by ${days} days (${info.codeName || info.repo})`;
    }

    data.program = info.codeName || info.repo;
    data.updatedAt = nowIso;

    await saveLicensesToGithub(info, token, data, fetched.sha, commitMsg);
    if (actionType === 'extend') {
      recordLocalExtension(info, deviceId, 'online', computeExtendCode(deviceId, info), nowIso);
    }

    const backupPermCode = computePermanentCode(deviceId, info);
    const backupExtCode = computeExtendCode(deviceId, info);

    if (actionType === 'active') {
      displayResult({
        mode: 'online-perm',
        styleClass: 'online-mode',
        badge: '☁️ تفعيل دائم أونلاين ✓',
        title: '☁️ تم التفعيل الدائم أونلاين بنجاح (+ كود احتياطي):',
        code: backupPermCode,
        message: `حياكم الله، تم تفعيل النسخة الدائمة لبرنامج (${info.name}) أونلاين لجهازكم (${deviceId}) بنجاح ✅

🌐 *للتفعيل الفوري أونلاين:*
افتح البرنامج واضغط على (تحقق من التفعيل أونلاين) أو أعد تشغيل البرنامج وسيتم التفعيل تلقائياً.

🔑 *كود التفعيل الاحتياطي (في حال عدم توفر إنترنت):* ${backupPermCode}

نسعد بخدمتكم دائماً.`,
        deviceId,
        programName: info.name,
        programId: info.id,
        clientNote: note,
        clientPhone
      });
      showInlineAlert('onlineStatusAlert', 'ok', '✅ تم التفعيل الدائم أونلاين وحفظه في السيرفر بنجاح!');
    } else {
      displayResult({
        mode: 'online-ext',
        styleClass: 'ext-mode',
        badge: `☁️ تمديد أونلاين (${days} أيام) ✓`,
        title: `☁️ تم التمديد أونلاين (${days} أيام) بنجاح (+ كود احتياطي):`,
        code: backupExtCode,
        message: `⏳ *تم تمديد الفترة التجريبية أونلاين (${days} أيام)* ⏳

📌 *البرنامج:* ${info.name}
💻 *رمز الجهاز:* ${deviceId}

🌐 افتح البرنامج واضغط على (تحقق من التفعيل أونلاين) أو أعد تشغيله لتفعيل التمديد تلقائياً.
🔑 *كود التمديد الاحتياطي (أوفلاين):* ${backupExtCode}

🌟 *نسعد بخدمتكم دائماً!*`,
        deviceId,
        programName: info.name,
        programId: info.id,
        clientNote: note,
        clientPhone
      });
      showInlineAlert('onlineStatusAlert', 'ok', '✅ تم التمديد أونلاين لمدة 5 أيام بنجاح!');
    }
  } catch (err) {
    showInlineAlert('onlineStatusAlert', 'err', `❌ تعذر التنفيذ أونلاين: ${err.message}`);
  } finally {
    setOnlineButtonsDisabled(false);
  }
}

// ================= عرض النتيجة وحفظ السجل =================
function displayResult(resObj) {
  state.currentResult = resObj;
  state.isEditingMessage = false;

  document.getElementById('emptyResultState').classList.add('hidden');
  const box = document.getElementById('resultBox');
  box.className = `result-content ${resObj.styleClass || ''}`;
  box.classList.remove('hidden');

  document.getElementById('resultBadge').textContent = resObj.badge;
  document.getElementById('resultProgTag').textContent = `${resObj.programName.split('—')[0].trim()} • ${resObj.deviceId}`;
  document.getElementById('resultTitle').textContent = resObj.title;
  document.getElementById('generatedCode').textContent = resObj.code;
  document.getElementById('promoPreview').textContent = resObj.message;
  document.getElementById('promoEditor').value = resObj.message;

  document.getElementById('promoPreview').classList.remove('hidden');
  document.getElementById('promoEditor').classList.add('hidden');
  document.getElementById('btnToggleEditMsg').textContent = '✏️ تعديل النص';
  document.getElementById('manualCopyBox').classList.add('hidden');

  // حفظ في السجل المحلي
  addToHistory({
    id: 'h_' + Date.now(),
    at: new Date().toISOString(),
    ...resObj
  });

  // تمرير سلس لبطاقة النتيجة في الجوال
  if (window.innerWidth < 960) {
    document.getElementById('resultPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function getCurrentMessageText() {
  if (state.isEditingMessage) {
    return document.getElementById('promoEditor').value;
  }
  return document.getElementById('promoPreview').textContent;
}

// ================= النسخ والواتساب والمشاركة =================
async function copyTextReliable(text, successMsg) {
  const box = document.getElementById('manualCopyBox');
  const area = document.getElementById('manualCopyArea');
  area.value = text;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      box.classList.add('hidden');
      showToast(successMsg);
      return true;
    }
  } catch (e) {}

  // احتياطي يعمل على Safari / iOS وملفات محلية
  try {
    box.classList.remove('hidden');
    area.removeAttribute('readonly');
    area.value = text;
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    if (ok) {
      box.classList.add('hidden');
      showToast(successMsg);
      return true;
    }
  } catch (e) {}

  box.classList.remove('hidden');
  area.focus();
  area.select();
  showToast('تم تحديد النص — اضغط (نسخ)');
  return false;
}

function normalizeWhatsAppPhone(raw) {
  let digits = String(raw || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.startsWith('05') && digits.length === 10) digits = '966' + digits.slice(1);
  else if (digits.startsWith('5') && digits.length === 9) digits = '966' + digits;
  return digits;
}

function openWhatsAppWithMessage(message, phoneRaw = '') {
  const phone = normalizeWhatsAppPhone(phoneRaw);
  const encoded = encodeURIComponent(message);
  const url = phone
    ? `https://wa.me/${phone}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

async function shareMessageNative(title, text) {
  if (navigator.share) {
    try {
      await navigator.share({ title, text });
      return;
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
  }
  await copyTextReliable(text, '✅ تم نسخ الرسالة (المشاركة المباشرة غير مدعومة في هذا المتصفح)');
}

// ================= السجل المحلي =================
function addToHistory(entry) {
  state.history = [entry, ...state.history].slice(0, 100);
  safeSet(STORAGE_KEYS.history, JSON.stringify(state.history));
  renderHistory();
}

function renderHistory() {
  const badge = document.getElementById('historyCountBadge');
  badge.textContent = state.history.length;
  badge.classList.toggle('hidden', state.history.length === 0);

  const container = document.getElementById('historyList');
  const query = (document.getElementById('historySearch').value || '').trim().toLowerCase();

  const filtered = state.history.filter(item => {
    if (!query) return true;
    return (
      (item.deviceId || '').toLowerCase().includes(query) ||
      (item.programName || '').toLowerCase().includes(query) ||
      (item.code || '').toLowerCase().includes(query) ||
      (item.clientNote || '').toLowerCase().includes(query) ||
      (item.clientPhone || '').toLowerCase().includes(query)
    );
  });

  if (!filtered.length) {
    container.innerHTML = `<div class="empty-result"><div class="empty-ico">📋</div><h3>لا توجد عمليات مسجلة بعد</h3><p>كل عملية تفعيل أو تمديد تصدرها ستُحفظ هنا للرجوع السريع وإعادة الإرسال.</p></div>`;
    return;
  }

  container.innerHTML = filtered.map(item => `
    <div class="history-card">
      <div class="hc-top">
        <div class="hc-title">${escapeHtml(item.programName)}${item.clientNote ? ` — ${escapeHtml(item.clientNote)}` : ''}</div>
        <div class="hc-time">${escapeHtml(item.badge || '')} • ${formatDateTime(item.at)}</div>
      </div>
      <div class="hc-codes">
        <span class="hc-pill">${escapeHtml(item.deviceId)}</span>
        <span class="hc-pill code">${escapeHtml(item.code)}</span>
        ${item.clientPhone ? `<span class="hc-pill phone">📱 ${escapeHtml(item.clientPhone)}</span>` : ''}
      </div>
      <div class="hc-actions">
        <button type="button" class="btn btn-slate btn-sm" data-h-copy-code="${escapeHtml(item.id)}">📋 الكود</button>
        <button type="button" class="btn btn-primary btn-sm" data-h-copy-msg="${escapeHtml(item.id)}">✨ الرسالة</button>
        <button type="button" class="btn btn-whatsapp btn-sm" data-h-wa="${escapeHtml(item.id)}">💬 واتساب</button>
        <button type="button" class="btn btn-soft btn-sm" data-h-edit="${escapeHtml(item.id)}">✏️ الاسم والجوال</button>
        <button type="button" class="btn btn-ghost btn-sm" data-h-open="${escapeHtml(item.id)}">🔁 فتح</button>
        <button type="button" class="btn btn-danger-soft btn-sm" data-h-del="${escapeHtml(item.id)}">🗑️ حذف</button>
      </div>
    </div>
  `).join('');

  const byId = id => state.history.find(x => x.id === id);

  container.querySelectorAll('[data-h-copy-code]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = byId(btn.getAttribute('data-h-copy-code'));
      if (item) copyTextReliable(item.code, '✅ تم نسخ الكود');
    });
  });
  container.querySelectorAll('[data-h-copy-msg]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = byId(btn.getAttribute('data-h-copy-msg'));
      if (item) copyTextReliable(item.message, '✅ تم نسخ الرسالة');
    });
  });
  container.querySelectorAll('[data-h-wa]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = byId(btn.getAttribute('data-h-wa'));
      if (item) openWhatsAppWithMessage(item.message, item.clientPhone || '');
    });
  });
  container.querySelectorAll('[data-h-edit]').forEach(btn => {
    btn.addEventListener('click', () => openEditClientModal('local', btn.getAttribute('data-h-edit')));
  });
  container.querySelectorAll('[data-h-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = byId(btn.getAttribute('data-h-open'));
      if (!item) return;
      if (item.programId) selectProgram(item.programId, { keepDevice: true });
      document.getElementById('deviceId').value = item.deviceId || '';
      document.getElementById('clientNote').value = item.clientNote || '';
      document.getElementById('clientPhone').value = item.clientPhone || '';
      document.getElementById('btnClearDevice').classList.toggle('hidden', !item.deviceId);
      switchView('activate');
      showToast('تم تحميل البيانات في شاشة التفعيل');
    });
  });
  container.querySelectorAll('[data-h-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-h-del');
      const item = byId(id);
      if (!item) return;
      if (!confirm(`هل تريد حذف (${item.deviceId}) من السجل المحلي؟`)) return;
      state.history = state.history.filter(x => x.id !== id);
      safeSet(STORAGE_KEYS.history, JSON.stringify(state.history));
      renderHistory();
      showToast('🗑️ تم حذف السجل المحلي');
    });
  });
}

// ================= عملاء السيرفر المتزامنين من licenses.json =================
function switchHistoryTab(tab) {
  state.historyTab = tab === 'local' ? 'local' : 'server';
  const tabSrv = document.getElementById('tabHistoryServer');
  const tabLoc = document.getElementById('tabHistoryLocal');
  const panelSrv = document.getElementById('historyServerPanel');
  const panelLoc = document.getElementById('historyLocalPanel');

  if (state.historyTab === 'server') {
    tabSrv.className = 'seg-btn active-online';
    tabSrv.setAttribute('aria-selected', 'true');
    tabLoc.className = 'seg-btn';
    tabLoc.setAttribute('aria-selected', 'false');
    panelSrv.classList.remove('hidden');
    panelLoc.classList.add('hidden');
  } else {
    tabLoc.className = 'seg-btn active-offline';
    tabLoc.setAttribute('aria-selected', 'true');
    tabSrv.className = 'seg-btn';
    tabSrv.setAttribute('aria-selected', 'false');
    panelLoc.classList.remove('hidden');
    panelSrv.classList.add('hidden');
  }
}

function populateServerProgramSelect() {
  const select = document.getElementById('serverProgramSelect');
  if (!select) return;
  const prevVal = select.value || state.serverClientsProgramId || '__ALL__';
  const allOpt = `<option value="__ALL__">🌐 جميع البرامج (${state.programs.length} برنامجاً — الكل)</option>`;
  const progOpts = state.programs.map(p =>
    `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} (${escapeHtml(p.repo)})</option>`
  ).join('');
  select.innerHTML = allOpt + progOpts;

  if (prevVal === '__ALL__' || state.programs.some(p => p.id === prevVal)) {
    select.value = prevVal;
  } else {
    select.value = '__ALL__';
  }
}

function getProgramInfoById(programId) {
  const prog = state.programs.find(p => p.id === programId) || state.programs[0];
  const cfg = getGithubConfig();
  return { ...prog, owner: cfg.owner, branch: cfg.branch };
}

async function fetchProgramLicensesSmart(info, token) {
  if (token) {
    return await fetchLicensesFromGithub(info, token);
  }
  // بدون Token نستخدم raw.githubusercontent لتجنب حد 60 طلب/ساعة من GitHub API عند جلب كل البرامج
  const rawUrl = `https://raw.githubusercontent.com/${encodeURIComponent(info.owner)}/${encodeURIComponent(info.repo)}/${encodeURIComponent(info.branch)}/licenses.json?t=${Date.now()}`;
  const res = await fetch(rawUrl, { cache: 'no-store' });
  if (res.status === 404) {
    return { sha: null, data: { activated: [], devices: {} } };
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const parsed = await res.json();
  return {
    sha: null,
    data: {
      activated: Array.isArray(parsed && parsed.activated) ? parsed.activated : [],
      devices: (parsed && parsed.devices && typeof parsed.devices === 'object') ? parsed.devices : {},
      offlineExtended: (parsed && parsed.offlineExtended && typeof parsed.offlineExtended === 'object') ? parsed.offlineExtended : {},
      updatedAt: (parsed && parsed.updatedAt) || ''
    }
  };
}

function extractClientsFromLicenseData(data, progInfo) {
  const activatedSet = new Set(
    (Array.isArray(data.activated) ? data.activated : [])
      .map(x => String(x || '').trim().toUpperCase())
      .filter(Boolean)
  );
  const devicesMap = (data.devices && typeof data.devices === 'object') ? data.devices : {};
  const mergedMap = new Map();

  for (const [rawId, entry] of Object.entries(devicesMap)) {
    const id = String(rawId || '').trim().toUpperCase();
    if (!id) continue;
    const e = (entry && typeof entry === 'object') ? entry : {};
    const isActive = activatedSet.has(id) || e.status === 'active';
    const status = isActive ? 'active' : (e.status === 'extend' ? 'extend' : 'active');
    mergedMap.set(id, {
      key: `${progInfo.id}::${id}`,
      programId: progInfo.id,
      programName: progInfo.name,
      repo: progInfo.repo,
      deviceId: id,
      status,
      days: e.days || 5,
      note: String(e.note || '').trim(),
      phone: String(e.phone || '').trim(),
      activatedAt: e.activatedAt || '',
      updatedAt: e.updatedAt || e.activatedAt || ''
    });
  }

  for (const id of activatedSet) {
    if (!mergedMap.has(id)) {
      mergedMap.set(id, {
        key: `${progInfo.id}::${id}`,
        programId: progInfo.id,
        programName: progInfo.name,
        repo: progInfo.repo,
        deviceId: id,
        status: 'active',
        days: 0,
        note: '',
        phone: '',
        activatedAt: '',
        updatedAt: ''
      });
    }
  }

  return Array.from(mergedMap.values());
}

async function fetchServerClients() {
  if (!navigator.onLine) {
    showInlineAlert('serverClientsAlert', 'warn', '⚠️ لا يوجد اتصال بالإنترنت لجلب قائمة السيرفر.');
    return;
  }

  const select = document.getElementById('serverProgramSelect');
  const selectedVal = (select && select.value) || '__ALL__';
  const { token, owner, branch } = getGithubConfig();
  const btn = document.getElementById('btnFetchServerClients');
  btn.disabled = true;

  try {
    let targets = [];
    if (selectedVal === '__ALL__') {
      // إزالة تكرار المستودعات المشتركة (مثل mojahonlin) حتى لا تتكرر نفس الأجهزة مرتين
      const seenRepos = new Set();
      for (const p of state.programs) {
        const repoKey = (p.repo || '').trim().toLowerCase();
        if (!repoKey || seenRepos.has(repoKey)) continue;
        seenRepos.add(repoKey);
        targets.push({ ...p, owner, branch });
      }
    } else {
      const one = getProgramInfoById(selectedVal);
      if (one) targets = [one];
    }

    if (!targets.length) return;

    const allClients = [];
    let completed = 0;
    let failedCount = 0;
    let latestUpdatedTs = 0;
    let latestUpdatedIso = '';

    const updateProgress = () => {
      if (selectedVal === '__ALL__') {
        showInlineAlert('serverClientsAlert', 'info', `⏳ جاري جلب العملاء من جميع البرامج (${completed} / ${targets.length})...`);
      } else {
        showInlineAlert('serverClientsAlert', 'info', `⏳ جاري جلب عملاء «${targets[0].name}» من مستودع (${targets[0].repo})...`);
      }
    };
    updateProgress();

    // تنفيذ الجلب على دفعات متوازية (5 مستودعات معاً) لسرعة فائقة
    const BATCH_SIZE = 5;
    for (let i = 0; i < targets.length; i += BATCH_SIZE) {
      const batch = targets.slice(i, i + BATCH_SIZE);
      await Promise.all(batch.map(async (progInfo) => {
        try {
          const fetched = await fetchProgramLicensesSmart(progInfo, token);
          const data = fetched.data || {};
          const items = extractClientsFromLicenseData(data, progInfo);
          allClients.push(...items);
          const ts = data.updatedAt ? Date.parse(data.updatedAt) || 0 : 0;
          if (ts > latestUpdatedTs) {
            latestUpdatedTs = ts;
            latestUpdatedIso = data.updatedAt;
          }
        } catch (err) {
          failedCount++;
        } finally {
          completed++;
          if (selectedVal === '__ALL__') updateProgress();
        }
      }));
    }

    allClients.sort((a, b) => {
      const ta = Date.parse(a.updatedAt || a.activatedAt || '') || 0;
      const tb = Date.parse(b.updatedAt || b.activatedAt || '') || 0;
      return tb - ta;
    });

    state.serverClients = allClients;
    state.serverClientsProgramId = selectedVal;
    state.serverClientsUpdatedAt = latestUpdatedIso;

    const activeCount = allClients.filter(x => x.status === 'active').length;
    const extendCount = allClients.filter(x => x.status === 'extend').length;

    document.getElementById('statTotal').textContent = allClients.length;
    document.getElementById('statActive').textContent = activeCount;
    document.getElementById('statExtend').textContent = extendCount;
    document.getElementById('serverStatsStrip').classList.remove('hidden');
    document.getElementById('serverFilterRow').classList.toggle('hidden', allClients.length === 0);

    if (selectedVal === '__ALL__') {
      const okRepos = targets.length - failedCount;
      const failNote = failedCount > 0 ? ` (تعذر قراءة ${failedCount} مستودع${!token ? ' — أضف GitHub Token للمستودعات الخاصة' : ''})` : '';
      showInlineAlert('serverClientsAlert', failedCount === targets.length ? 'err' : 'ok',
        `✅ تم جلب ${allClients.length} عميل من جميع البرامج (${state.programs.length} برنامجاً عبر ${okRepos} مستودعاً)${failNote}`);
    } else {
      if (failedCount > 0) {
        showInlineAlert('serverClientsAlert', 'err', `❌ تعذر جلب عملاء «${targets[0].name}»${!token ? ' — تأكد من ضبط GitHub Token إذا كان المستودع خاصاً.' : ''}`);
      } else {
        const lastUpd = latestUpdatedIso ? ` • آخر تحديث: ${formatDateTime(latestUpdatedIso)}` : '';
        showInlineAlert('serverClientsAlert', 'ok', `✅ تم جلب ${allClients.length} عميل من مستودع (${targets[0].repo})${lastUpd}`);
      }
    }

    renderServerClientsList();
  } catch (err) {
    showInlineAlert('serverClientsAlert', 'err', `❌ تعذر جلب القائمة: ${err.message}`);
  } finally {
    btn.disabled = false;
  }
}

function buildServerClientMessage(item, info, backupCode) {
  if (item.status === 'extend') {
    return `⏳ *تم تمديد الفترة التجريبية أونلاين (${item.days || 5} أيام)* ⏳

📌 *البرنامج:* ${info.name}
💻 *رمز الجهاز:* ${item.deviceId}

🌐 افتح البرنامج واضغط على (تحقق من التفعيل أونلاين) أو أعد تشغيله لتفعيل التمديد تلقائياً.
🔑 *كود التمديد الاحتياطي (أوفلاين):* ${backupCode}

🌟 *نسعد بخدمتكم دائماً!*`;
  }
  return `حياكم الله، تم تفعيل النسخة الدائمة لبرنامج (${info.name}) أونلاين لجهازكم (${item.deviceId}) بنجاح ✅

🌐 *للتفعيل الفوري أونلاين:*
افتح البرنامج واضغط على (تحقق من التفعيل أونلاين) أو أعد تشغيل البرنامج وسيتم التفعيل تلقائياً.

🔑 *كود التفعيل الاحتياطي (في حال عدم توفر إنترنت):* ${backupCode}

نسعد بخدمتكم دائماً.`;
}

function renderServerClientsList() {
  const container = document.getElementById('serverClientsList');
  const query = (document.getElementById('serverClientsSearch').value || '').trim().toLowerCase();

  const filtered = state.serverClients.filter(item => {
    if (state.serverClientsFilter !== 'all' && item.status !== state.serverClientsFilter) return false;
    if (!query) return true;
    return (
      item.deviceId.toLowerCase().includes(query) ||
      (item.note || '').toLowerCase().includes(query) ||
      (item.phone || '').toLowerCase().includes(query) ||
      (item.programName || '').toLowerCase().includes(query) ||
      (item.repo || '').toLowerCase().includes(query)
    );
  });

  if (!state.serverClients.length) {
    container.innerHTML = `<div class="empty-result"><div class="empty-ico">📭</div><h3>لا يوجد عملاء مفعّلون أونلاين بعد</h3><p>أي عميل يتم تفعيله أو تمديده أونلاين لأي برنامج سيظهر هنا تلقائياً مع اسم برنامجه.</p></div>`;
    return;
  }

  if (!filtered.length) {
    container.innerHTML = `<div class="inline-alert info">لا توجد نتائج مطابقة للبحث الحالي.</div>`;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const info = getProgramInfoById(item.programId);
    const isExt = item.status === 'extend';
    const backupCode = isExt ? computeExtendCode(item.deviceId, info) : computePermanentCode(item.deviceId, info);
    const badgeText = isExt ? `⏳ تمديد (${item.days || 5} أيام)` : '✅ مفعّل دائم';
    const dateLabel = item.updatedAt ? formatDateTime(item.updatedAt) : (item.activatedAt ? formatDateTime(item.activatedAt) : 'سجل قديم');
    const displayName = item.note || 'عميل بدون اسم';
    const shortProg = (item.programName || info.name).split('—')[0].trim();

    return `
      <div class="history-card">
        <div class="hc-top">
          <div class="hc-title">👤 ${escapeHtml(displayName)}</div>
          <span class="srv-status-badge ${isExt ? 'extend' : 'active'}">${badgeText}</span>
        </div>
        <div class="srv-prog-row">
          <span class="srv-prog-badge">📦 ${escapeHtml(shortProg)}</span>
          <span class="hc-time">${escapeHtml(dateLabel)}</span>
        </div>
        <div class="hc-codes">
          <span class="hc-pill">${escapeHtml(item.deviceId)}</span>
          <span class="hc-pill code">${escapeHtml(backupCode)}</span>
          ${item.phone ? `<span class="hc-pill phone">📱 ${escapeHtml(item.phone)}</span>` : ''}
        </div>
        <div class="hc-actions">
          <button type="button" class="btn btn-slate btn-sm" data-srv-copy="${escapeHtml(item.key)}">📋 الكود</button>
          <button type="button" class="btn btn-whatsapp btn-sm" data-srv-wa="${escapeHtml(item.key)}">💬 واتساب</button>
          <button type="button" class="btn btn-soft btn-sm" data-srv-rename="${escapeHtml(item.key)}">✏️ الاسم والجوال</button>
          ${isExt ? `<button type="button" class="btn btn-online btn-sm" data-srv-upgrade="${escapeHtml(item.key)}">☁️ تفعيل دائم</button>` : ''}
          <button type="button" class="btn btn-ghost btn-sm" data-srv-open="${escapeHtml(item.key)}">🔁 فتح</button>
          <button type="button" class="btn btn-danger-soft btn-sm" data-srv-del="${escapeHtml(item.key)}">🗑️ حذف</button>
        </div>
      </div>
    `;
  }).join('');

  const findItem = key => state.serverClients.find(x => x.key === key);

  container.querySelectorAll('[data-srv-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = findItem(btn.getAttribute('data-srv-copy'));
      if (!item) return;
      const info = getProgramInfoById(item.programId);
      const code = item.status === 'extend' ? computeExtendCode(item.deviceId, info) : computePermanentCode(item.deviceId, info);
      copyTextReliable(code, '✅ تم نسخ الكود الاحتياطي');
    });
  });

  container.querySelectorAll('[data-srv-wa]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = findItem(btn.getAttribute('data-srv-wa'));
      if (!item) return;
      const info = getProgramInfoById(item.programId);
      const code = item.status === 'extend' ? computeExtendCode(item.deviceId, info) : computePermanentCode(item.deviceId, info);
      openWhatsAppWithMessage(buildServerClientMessage(item, info, code), item.phone || '');
    });
  });

  container.querySelectorAll('[data-srv-rename]').forEach(btn => {
    btn.addEventListener('click', () => openEditClientModal('server', btn.getAttribute('data-srv-rename')));
  });

  container.querySelectorAll('[data-srv-upgrade]').forEach(btn => {
    btn.addEventListener('click', () => upgradeServerClientToPermanent(btn.getAttribute('data-srv-upgrade')));
  });

  container.querySelectorAll('[data-srv-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = findItem(btn.getAttribute('data-srv-open'));
      if (!item) return;
      selectProgram(item.programId, { keepDevice: true });
      document.getElementById('deviceId').value = item.deviceId;
      document.getElementById('clientNote').value = item.note || '';
      document.getElementById('clientPhone').value = item.phone || '';
      document.getElementById('btnClearDevice').classList.remove('hidden');
      switchView('activate');
      showToast(`تم تحميل العميل (${item.programName.split('—')[0].trim()})`);
    });
  });

  container.querySelectorAll('[data-srv-del]').forEach(btn => {
    btn.addEventListener('click', () => deleteServerClient(btn.getAttribute('data-srv-del')));
  });
}

async function deleteServerClient(itemKey) {
  const item = state.serverClients.find(x => x.key === itemKey);
  if (!item) return;
  const { token } = getGithubConfig();
  if (!token) {
    showToast('⚠️ اضبط رمز GitHub Token في الإعدادات أولاً للحذف من السيرفر');
    return;
  }
  const displayName = item.note || 'عميل بدون اسم';
  if (!confirm(`هل تريد حذف العميل «${displayName}» (${item.deviceId}) من سجل التفعيل في السيرفر لبرنامج «${item.programName}»؟\nسيتم إزالة تفعيله أونلاين من ملف licenses.json.`)) {
    return;
  }

  const info = getProgramInfoById(item.programId);
  showInlineAlert('serverClientsAlert', 'info', `⏳ جاري حذف (${item.deviceId}) من مستودع ${info.repo}...`);
  try {
    const fetched = await fetchLicensesFromGithub(info, token);
    const data = fetched.data;
    const devUpper = item.deviceId.toUpperCase();
    const nowIso = new Date().toISOString();

    data.activated = (Array.isArray(data.activated) ? data.activated : [])
      .map(x => String(x || '').trim().toUpperCase())
      .filter(id => id && id !== devUpper);

    if (data.devices && typeof data.devices === 'object') {
      for (const k of Object.keys(data.devices)) {
        if (k.trim().toUpperCase() === devUpper) {
          delete data.devices[k];
        }
      }
    }
    data.updatedAt = nowIso;

    await saveLicensesToGithub(info, token, data, fetched.sha, `Remove ${devUpper} (${info.codeName || info.repo})`);

    state.serverClients = state.serverClients.filter(x => x.key !== itemKey);
    const activeCount = state.serverClients.filter(x => x.status === 'active').length;
    const extendCount = state.serverClients.filter(x => x.status === 'extend').length;
    document.getElementById('statTotal').textContent = state.serverClients.length;
    document.getElementById('statActive').textContent = activeCount;
    document.getElementById('statExtend').textContent = extendCount;
    renderServerClientsList();

    showInlineAlert('serverClientsAlert', 'ok', `✅ تم حذف العميل (${devUpper}) من سجل السيرفر بنجاح.`);
    showToast('🗑️ تم الحذف من السيرفر بنجاح');
  } catch (err) {
    showInlineAlert('serverClientsAlert', 'err', `❌ تعذر الحذف من السيرفر: ${err.message}`);
  }
}

function openEditClientModal(scope, idOrKey) {
  if (scope === 'server') {
    const { token } = getGithubConfig();
    if (!token) {
      showToast('⚠️ اضبط رمز GitHub Token في الإعدادات أولاً للتعديل على السيرفر');
      return;
    }
    const item = state.serverClients.find(x => x.key === idOrKey);
    if (!item) return;
    state.editingClientTarget = { scope: 'server', key: idOrKey };
    document.getElementById('editClientModalSub').textContent = `${item.programName} • ${item.deviceId}`;
    document.getElementById('editClientNameInput').value = item.note || '';
    document.getElementById('editClientPhoneInput').value = item.phone || '';
  } else {
    const item = state.history.find(x => x.id === idOrKey);
    if (!item) return;
    state.editingClientTarget = { scope: 'local', id: idOrKey };
    document.getElementById('editClientModalSub').textContent = `${item.programName} • ${item.deviceId}`;
    document.getElementById('editClientNameInput').value = item.clientNote || '';
    document.getElementById('editClientPhoneInput').value = item.clientPhone || '';
  }
  document.getElementById('editClientModal').classList.remove('hidden');
  document.getElementById('editClientNameInput').focus();
}

function closeEditClientModal() {
  state.editingClientTarget = null;
  document.getElementById('editClientModal').classList.add('hidden');
}

async function submitEditClientModal(e) {
  e.preventDefault();
  const target = state.editingClientTarget;
  if (!target) return;

  const cleanName = document.getElementById('editClientNameInput').value.trim();
  const cleanPhone = document.getElementById('editClientPhoneInput').value.trim();

  if (target.scope === 'local') {
    const item = state.history.find(x => x.id === target.id);
    if (!item) return closeEditClientModal();
    item.clientNote = cleanName;
    item.clientPhone = cleanPhone;
    safeSet(STORAGE_KEYS.history, JSON.stringify(state.history));
    renderHistory();
    closeEditClientModal();
    showToast('✅ تم تحديث بيانات العميل في السجل المحلي');
    return;
  }

  const item = state.serverClients.find(x => x.key === target.key);
  if (!item) return closeEditClientModal();
  const { token } = getGithubConfig();
  if (!token) {
    showToast('⚠️ اضبط رمز GitHub Token في الإعدادات أولاً');
    return;
  }

  const saveBtn = document.getElementById('btnSaveEditClient');
  saveBtn.disabled = true;
  saveBtn.textContent = '⏳ جاري الحفظ...';
  const info = getProgramInfoById(item.programId);
  showInlineAlert('serverClientsAlert', 'info', `⏳ جاري تحديث بيانات العميل (${item.deviceId}) في ${info.repo}...`);

  try {
    const fetched = await fetchLicensesFromGithub(info, token);
    const data = fetched.data;
    const nowIso = new Date().toISOString();
    const existing = data.devices[item.deviceId] || { status: item.status || 'active' };
    const updatedEntry = {
      ...existing,
      status: existing.status || item.status || 'active',
      note: cleanName || ('عميل ' + info.name),
      updatedAt: nowIso
    };
    if (cleanPhone) {
      updatedEntry.phone = cleanPhone;
    } else {
      delete updatedEntry.phone;
    }
    data.devices[item.deviceId] = updatedEntry;
    data.updatedAt = nowIso;

    await saveLicensesToGithub(info, token, data, fetched.sha, `Update client info for ${item.deviceId} (${info.codeName || info.repo})`);
    item.note = updatedEntry.note;
    item.phone = updatedEntry.phone || '';
    item.updatedAt = nowIso;
    renderServerClientsList();
    closeEditClientModal();
    showInlineAlert('serverClientsAlert', 'ok', `✅ تم حفظ بيانات العميل «${item.note}»${item.phone ? ` (${item.phone})` : ''} على السيرفر بنجاح!`);
    showToast('✅ تم تحديث الاسم والجوال على السيرفر');
  } catch (err) {
    showInlineAlert('serverClientsAlert', 'err', `❌ تعذر حفظ البيانات: ${err.message}`);
  } finally {
    saveBtn.disabled = false;
    saveBtn.textContent = '💾 حفظ التعديل';
  }
}

async function upgradeServerClientToPermanent(itemKey) {
  const item = state.serverClients.find(x => x.key === itemKey);
  if (!item) return;
  const { token } = getGithubConfig();
  if (!token) {
    showToast('⚠️ اضبط رمز GitHub Token في الإعدادات أولاً');
    return;
  }
  if (!confirm(`هل تريد ترقية الجهاز (${item.deviceId}) في برنامج «${item.programName}» إلى «تفعيل دائم أونلاين»؟`)) return;

  const info = getProgramInfoById(item.programId);
  showInlineAlert('serverClientsAlert', 'info', `⏳ جاري ترقية (${item.deviceId}) إلى تفعيل دائم...`);
  try {
    const fetched = await fetchLicensesFromGithub(info, token);
    const data = fetched.data;
    const nowIso = new Date().toISOString();
    const activated = Array.from(new Set(
      (Array.isArray(data.activated) ? data.activated : []).map(x => String(x || '').trim().toUpperCase()).filter(Boolean)
    ));
    if (!activated.includes(item.deviceId)) activated.push(item.deviceId);
    data.activated = activated;
    data.devices[item.deviceId] = {
      status: 'active',
      note: item.note || ('عميل ' + info.name),
      ...(item.phone ? { phone: item.phone } : {}),
      activatedAt: nowIso,
      updatedAt: nowIso
    };
    data.updatedAt = nowIso;

    await saveLicensesToGithub(info, token, data, fetched.sha, `Upgrade ${item.deviceId} to permanent (${info.codeName || info.repo})`);
    showToast('✅ تمت الترقية إلى تفعيل دائم بنجاح!');
    await fetchServerClients();
  } catch (err) {
    showInlineAlert('serverClientsAlert', 'err', `❌ تعذرت الترقية: ${err.message}`);
  }
}

// ================= المزامنة السحابية للبرامج والتحديث التلقائي =================
async function syncProgramsAndVersion(manual = false) {
  if (!navigator.onLine) {
    if (manual) showInlineAlert('updateSettingsAlert', 'warn', '⚠️ لا يوجد اتصال بالإنترنت حالياً — يعمل التطبيق بالنسخة المحفوظة.');
    return;
  }

  const cfg = getGithubConfig();
  let latestPrograms = null;
  let remoteVersion = null;

  // 1) محاولة قراءة programs.json من نفس الاستضافة (GitHub Pages) ثم raw.githubusercontent كاحتياط وأسرع مزامنة
  const sources = [
    `./programs.json?t=${Date.now()}`,
    `https://raw.githubusercontent.com/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.appRepo)}/${encodeURIComponent(cfg.branch)}/programs.json?t=${Date.now()}`
  ];

  let bestUpdated = 0;
  for (const url of sources) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) continue;
      const json = await res.json();
      if (json && Array.isArray(json.programs) && json.programs.length > 0) {
        const ts = json.updatedAt ? Date.parse(json.updatedAt) || 0 : 0;
        if (!latestPrograms || ts >= bestUpdated) {
          latestPrograms = json.programs.map(normalizeProgram);
          bestUpdated = ts;
        }
      }
    } catch (e) {}
  }

  if (latestPrograms) {
    const prevCount = state.programs.length;
    state.programs = latestPrograms;
    if (!state.programs.some(p => p.id === state.selectedProgramId) && state.programs.length) {
      state.selectedProgramId = state.programs[0].id;
      safeSet(STORAGE_KEYS.selectedProg, state.selectedProgramId);
    }
    safeSet(STORAGE_KEYS.programsCache, JSON.stringify(state.programs));
    const syncIso = new Date().toISOString();
    safeSet(STORAGE_KEYS.programsLastSync, syncIso);
    document.getElementById('settingsLastSync').textContent = formatDateTime(syncIso);

    renderSelectedProgram();
    renderQuickChips();
    renderCategoryPills();
    renderProgramPickerList();
    renderProgramsDirectory();
    populateServerProgramSelect();

    if (manual) {
      showToast(`✅ تم تحديث قائمة البرامج (${state.programs.length} برنامجاً)`);
    } else if (state.programs.length !== prevCount) {
      showToast(`✨ تم تحديث قائمة البرامج تلقائياً (${state.programs.length} برنامجاً)`);
    }
  }

  // 2) فحص إصدار التطبيق (version.json)
  try {
    const vRes = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (vRes.ok) remoteVersion = await vRes.json();
  } catch (e) {}

  if (remoteVersion && (remoteVersion.version !== APP_VERSION || Number(remoteVersion.release) > APP_RELEASE)) {
    const banner = document.getElementById('updateBanner');
    document.getElementById('updateBannerText').textContent = `✨ يتوفر الإصدار ${remoteVersion.version || remoteVersion.release} — اضغط للتحديث الفوري`;
    banner.classList.remove('hidden');
  }

  // 3) طلب فحص Service Worker
  if (state.swRegistration) {
    try { await state.swRegistration.update(); } catch (e) {}
  }

  if (manual) {
    showInlineAlert(
      'updateSettingsAlert',
      'ok',
      `✅ تم الفحص بنجاح — الإصدار الحالي (${APP_VERSION}) وقائمة البرامج محدّثة (${state.programs.length} برنامجاً).`
    );
  }
}

// إضافة برنامج جديد ودفعه مباشرة لـ programs.json في مستودع التطبيق tv1
async function saveNewProgram(pushToGithub) {
  const name = document.getElementById('newProgName').value.trim();
  const codeName = document.getElementById('newProgCodeName').value.trim();
  const salt = document.getElementById('newProgSalt').value.trim();
  let prefix = document.getElementById('newProgPrefix').value.trim().toUpperCase();
  const repo = document.getElementById('newProgRepo').value.trim();
  const algo = document.getElementById('newProgAlgo').value;
  const category = document.getElementById('newProgCategory').value.trim() || 'مدرسي';

  if (!name || !codeName || !salt || !prefix || !repo) {
    showInlineAlert('addProgramAlert', 'warn', '⚠️ يرجى تعبئة جميع الحقول المطلوبة.');
    return;
  }
  if (!prefix.endsWith('-')) prefix += '-';

  const newProg = normalizeProgram({
    id: codeName.toLowerCase().replace(/[^a-z0-9_-]/g, ''),
    name, codeName, salt, prefix, repo, algo, category
  }, state.programs.length);

  if (!pushToGithub) {
    state.programs = [...state.programs.filter(p => p.id !== newProg.id), newProg];
    safeSet(STORAGE_KEYS.programsCache, JSON.stringify(state.programs));
    renderProgramsDirectory();
    renderCategoryPills();
    renderProgramPickerList();
    populateServerProgramSelect();
    showInlineAlert('addProgramAlert', 'ok', `✅ تمت إضافة «${newProg.name}» محلياً على هذا الجهاز.`);
    document.getElementById('addProgramForm').reset();
    return;
  }

  const cfg = getGithubConfig();
  if (!cfg.token) {
    showInlineAlert('addProgramAlert', 'warn', '⚠️ لإضافة البرنامج لجميع الأجهزة، اضبط رمز GitHub Token في الإعدادات أولاً.');
    return;
  }

  const btn = document.getElementById('btnSaveProgramToGithub');
  btn.disabled = true;
  showInlineAlert('addProgramAlert', 'info', `⏳ جاري حفظ «${newProg.name}» في ${cfg.owner}/${cfg.appRepo}/programs.json...`);

  try {
    const getUrl = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.appRepo)}/contents/programs.json?ref=${encodeURIComponent(cfg.branch)}&t=${Date.now()}`;
    const getRes = await fetch(getUrl, {
      headers: { 'Authorization': 'Bearer ' + cfg.token, 'Accept': 'application/vnd.github+json' },
      cache: 'no-store'
    });

    let sha = null;
    let payload = { version: APP_RELEASE, updatedAt: new Date().toISOString(), programs: [...state.programs] };

    if (getRes.ok) {
      const fileObj = await getRes.json();
      sha = fileObj.sha;
      const parsed = JSON.parse(base64ToUtf8(fileObj.content || '{}'));
      if (parsed && Array.isArray(parsed.programs)) payload = parsed;
    }

    payload.programs = [...payload.programs.filter(p => p.id !== newProg.id), newProg];
    payload.updatedAt = new Date().toISOString();

    const putUrl = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.appRepo)}/contents/programs.json`;
    const putBody = {
      message: `Add program: ${newProg.name} (${newProg.codeName})`,
      content: utf8ToBase64(JSON.stringify(payload, null, 2) + '\n'),
      branch: cfg.branch
    };
    if (sha) putBody.sha = sha;

    const putRes = await fetch(putUrl, {
      method: 'PUT',
      headers: {
        'Authorization': 'Bearer ' + cfg.token,
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(putBody)
    });

    if (!putRes.ok) {
      const errJ = await putRes.json().catch(() => ({}));
      throw new Error(`HTTP ${putRes.status}${errJ.message ? ' — ' + errJ.message : ''}`);
    }

    state.programs = payload.programs.map(normalizeProgram);
    safeSet(STORAGE_KEYS.programsCache, JSON.stringify(state.programs));
    renderProgramsDirectory();
    renderCategoryPills();
    renderProgramPickerList();
    populateServerProgramSelect();
    document.getElementById('addProgramForm').reset();
    showInlineAlert('addProgramAlert', 'ok', `✅ تم حفظ «${newProg.name}» في المستودع بنجاح! سيظهر تلقائياً في جميع الجوالات والأجهزة.`);
  } catch (err) {
    showInlineAlert('addProgramAlert', 'err', `❌ تعذر الحفظ على GitHub: ${err.message}`);
  } finally {
    btn.disabled = false;
  }
}

// ================= إعدادات GitHub والمظهر والتنقل =================
function refreshGithubStatusUI() {
  const { token, owner } = getGithubConfig();
  const topEl = document.getElementById('topGhStatus');
  const sideEl = document.getElementById('sidebarGhStatus');

  if (token) {
    topEl.textContent = `☁️ متصل (${owner}) ✓`;
    topEl.className = 'topbar-status ok';
    sideEl.classList.add('connected');
    sideEl.querySelector('.status-text').textContent = `الأونلاين: متصل (${owner}) ✓`;
  } else {
    topEl.textContent = '☁️ اضبط GitHub Token للأونلاين';
    topEl.className = 'topbar-status warn';
    sideEl.classList.remove('connected');
    sideEl.querySelector('.status-text').textContent = 'GitHub: غير مربوط';
  }
}

async function saveGithubSettings() {
  const token = document.getElementById('ghTokenInput').value.trim();
  const owner = document.getElementById('ghOwnerInput').value.trim() || 'abusarahth-cmd';
  const branch = document.getElementById('ghBranchInput').value.trim() || 'main';
  const appRepo = document.getElementById('ghAppRepoInput').value.trim() || 'tv1';

  safeSet(STORAGE_KEYS.ghOwner, owner);
  safeSet(STORAGE_KEYS.ghBranch, branch);
  safeSet(STORAGE_KEYS.ghAppRepo, appRepo);

  if (!token) {
    safeRemove(STORAGE_KEYS.ghToken);
    refreshGithubStatusUI();
    showInlineAlert('ghSettingsAlert', 'warn', 'تم حفظ الإعدادات بدون رمز GitHub Token.');
    return;
  }

  showInlineAlert('ghSettingsAlert', 'info', '⏳ جاري التحقق من الاتصال بـ GitHub...');
  try {
    const res = await fetch('https://api.github.com/user', {
      headers: {
        'Authorization': 'Bearer ' + token,
        'Accept': 'application/vnd.github+json'
      },
      cache: 'no-store'
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const user = await res.json();
    safeSet(STORAGE_KEYS.ghToken, token);
    refreshGithubStatusUI();
    showInlineAlert('ghSettingsAlert', 'ok', `✅ تم الربط بنجاح بحساب (${user.login || owner})`);
  } catch (err) {
    showInlineAlert('ghSettingsAlert', 'err', '❌ تعذر التحقق من الرمز، تأكد من صحته وصلاحياته.');
  }
}

function clearGithubToken() {
  safeRemove(STORAGE_KEYS.ghToken);
  document.getElementById('ghTokenInput').value = '';
  refreshGithubStatusUI();
  showInlineAlert('ghSettingsAlert', 'warn', 'تم مسح رمز GitHub من هذا الجهاز.');
}

function applyTheme(theme) {
  const t = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t);
  safeSet(STORAGE_KEYS.theme, t);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', t === 'light' ? '#ffffff' : '#0f172a');
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
  showToast(current === 'dark' ? '☀️ تم التبديل إلى المظهر الفاتح' : '🌙 تم التبديل إلى المظهر الداكن');
}

function switchView(viewName) {
  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('hidden', sec.id !== `view-${viewName}`);
    sec.classList.toggle('active', sec.id === `view-${viewName}`);
  });
  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view') === viewName);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchMode(mode) {
  state.mode = mode === 'offline' ? 'offline' : 'online';
  safeSet(STORAGE_KEYS.mode, state.mode);

  const tabOn = document.getElementById('tabOnline');
  const tabOff = document.getElementById('tabOffline');
  const panelOn = document.getElementById('onlinePanel');
  const panelOff = document.getElementById('offlinePanel');

  if (state.mode === 'online') {
    tabOn.className = 'seg-btn active-online';
    tabOn.setAttribute('aria-selected', 'true');
    tabOff.className = 'seg-btn';
    tabOff.setAttribute('aria-selected', 'false');
    panelOn.classList.remove('hidden');
    panelOff.classList.add('hidden');
  } else {
    tabOff.className = 'seg-btn active-offline';
    tabOff.setAttribute('aria-selected', 'true');
    tabOn.className = 'seg-btn';
    tabOn.setAttribute('aria-selected', 'false');
    panelOff.classList.remove('hidden');
    panelOn.classList.add('hidden');
  }
  hideInlineAlert('onlineStatusAlert');
  hideInlineAlert('offlineStatusAlert');
}

function updateNetworkIndicators() {
  const online = navigator.onLine;
  const netBadge = document.getElementById('networkBadge');
  const settingsNet = document.getElementById('settingsOnlineState');
  if (netBadge) {
    netBadge.textContent = online ? 'متصل' : 'أوفلاين';
    netBadge.classList.toggle('offline', !online);
  }
  if (settingsNet) {
    settingsNet.textContent = online ? 'متصل بالإنترنت ✓' : 'غير متصل (الوضع المحلي)';
  }
}

// ================= شاشة القفل =================
function updatePinDots() {
  const val = document.getElementById('pinInput').value;
  const dots = document.querySelectorAll('#pinDots span');
  dots.forEach((dot, idx) => dot.classList.toggle('filled', idx < val.length));
}

function unlockApp() {
  const rawPin = document.getElementById('pinInput').value.trim();
  const pin = rawPin.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  if (pin === DEVELOPER_PIN) {
    safeSet(STORAGE_KEYS.unlocked, '1');
    document.getElementById('lockScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    hideInlineAlert('pinError');
    initMainApp();
  } else {
    showInlineAlert('pinError', 'err', '❌ رمز الدخول غير صحيح');
    document.getElementById('pinInput').value = '';
    updatePinDots();
  }
}

function lockApp() {
  safeRemove(STORAGE_KEYS.unlocked);
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('lockScreen').classList.remove('hidden');
  document.getElementById('pinInput').value = '';
  updatePinDots();
  hideInlineAlert('pinError');
}

// ================= PWA: التثبيت و Service Worker =================
function setupPwaInstall() {
  const installBtns = [
    document.getElementById('btnInstallSidebar'),
    document.getElementById('btnInstallTop'),
    document.getElementById('btnInstallSettings')
  ];

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    installBtns.forEach(b => b && b.classList.remove('hidden'));
  });

  window.addEventListener('appinstalled', () => {
    state.deferredInstallPrompt = null;
    installBtns.forEach(b => b && b.classList.add('hidden'));
    showToast('✅ تم تثبيت التطبيق بنجاح على جهازك!');
  });

  installBtns.forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      installBtns.forEach(b => b && b.classList.add('hidden'));
    });
  });

  // إظهار تلميح التثبيت للآيفون فقط إذا لم يكن مثبتاً بعد
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isIos && !isStandalone && safeGet(STORAGE_KEYS.iosDismissed, '') !== '1') {
    document.getElementById('iosInstallBanner').classList.remove('hidden');
  }

  document.getElementById('btnDismissIos').addEventListener('click', () => {
    safeSet(STORAGE_KEYS.iosDismissed, '1');
    document.getElementById('iosInstallBanner').classList.add('hidden');
  });
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
    return;
  }

  navigator.serviceWorker.register('./sw.js').then((reg) => {
    state.swRegistration = reg;

    if (reg.waiting) {
      state.waitingWorker = reg.waiting;
      document.getElementById('updateBanner').classList.remove('hidden');
    }

    reg.addEventListener('updatefound', () => {
      const newWorker = reg.installing;
      if (!newWorker) return;
      newWorker.addEventListener('statechange', () => {
        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
          state.waitingWorker = newWorker;
          document.getElementById('updateBanner').classList.remove('hidden');
        }
      });
    });
  }).catch(() => {});

  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });
}

// ================= تهيئة الأحداث =================
let mainInitialized = false;
function initMainApp() {
  const cfg = getGithubConfig();
  document.getElementById('ghTokenInput').value = cfg.token;
  document.getElementById('ghOwnerInput').value = cfg.owner;
  document.getElementById('ghBranchInput').value = cfg.branch;
  document.getElementById('ghAppRepoInput').value = cfg.appRepo;

  document.getElementById('sidebarVersion').textContent = `الإصدار ${APP_VERSION}`;
  document.getElementById('topVersionBadge').textContent = `v${APP_VERSION}`;
  document.getElementById('settingsAppVersion').textContent = `الإصدار ${APP_RELEASE} (v${APP_VERSION})`;

  const lastSync = safeGet(STORAGE_KEYS.programsLastSync, '');
  document.getElementById('settingsLastSync').textContent = lastSync ? formatDateTime(lastSync) : 'النسخة المدمجة';

  refreshGithubStatusUI();
  updateNetworkIndicators();
  renderSelectedProgram();
  renderQuickChips();
  renderCategoryPills();
  renderProgramPickerList();
  renderProgramsDirectory();
  populateServerProgramSelect();
  renderHistory();
  switchHistoryTab('server');
  switchMode(safeGet(STORAGE_KEYS.mode, 'online'));

  if (!mainInitialized) {
    mainInitialized = true;
    syncProgramsAndVersion(false);
  }
}

function bindEvents() {
  // القفل
  const pinInput = document.getElementById('pinInput');
  pinInput.addEventListener('input', () => {
    updatePinDots();
    const cleaned = pinInput.value.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    if (cleaned.length === DEVELOPER_PIN.length && cleaned === DEVELOPER_PIN) {
      unlockApp();
    }
  });
  pinInput.addEventListener('keyup', (e) => { if (e.key === 'Enter') unlockApp(); });
  document.getElementById('btnUnlock').addEventListener('click', unlockApp);

  document.querySelectorAll('.pin-keypad .key-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-key');
      if (k === 'clear') pinInput.value = '';
      else if (k === 'back') pinInput.value = pinInput.value.slice(0, -1);
      else if (pinInput.value.length < 8) pinInput.value += k;
      updatePinDots();
      if (pinInput.value === DEVELOPER_PIN) unlockApp();
    });
  });

  // التنقل بين الصفحات
  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.getAttribute('data-view');
      switchView(v);
      if (v === 'history') {
        populateServerProgramSelect();
        if (state.historyTab === 'server' && state.serverClients.length === 0 && navigator.onLine) {
          fetchServerClients();
        }
      }
    });
  });

  // تبديل المظهر والقفل والتحديث
  ['btnThemeSidebar', 'btnThemeTop', 'btnThemeSettings'].forEach(id => {
    document.getElementById(id).addEventListener('click', toggleTheme);
  });
  ['btnLockSidebar', 'btnLockTop', 'btnLockSettings'].forEach(id => {
    document.getElementById(id).addEventListener('click', lockApp);
  });
  ['btnCheckUpdateSidebar', 'btnSyncTop', 'btnCheckUpdateSettings', 'btnRefreshPrograms'].forEach(id => {
    document.getElementById(id).addEventListener('click', () => syncProgramsAndVersion(true));
  });

  document.getElementById('btnApplyUpdate').addEventListener('click', applyAppUpdateNow);

  // منتقي البرامج
  const togglePicker = () => {
    const picker = document.getElementById('programPicker');
    const isHidden = picker.classList.toggle('hidden');
    document.getElementById('btnToggleProgramGrid').textContent = isHidden ? 'عرض القائمة الكاملة' : 'إخفاء القائمة';
    if (!isHidden) document.getElementById('programSearch').focus();
  };
  document.getElementById('btnToggleProgramGrid').addEventListener('click', togglePicker);
  document.getElementById('btnOpenPicker').addEventListener('click', (e) => { e.stopPropagation(); togglePicker(); });
  document.getElementById('selectedProgramCard').addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    togglePicker();
  });
  document.getElementById('btnFavSelected').addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorite(state.selectedProgramId);
  });
  document.getElementById('programSearch').addEventListener('input', renderProgramPickerList);
  document.getElementById('manageProgramSearch').addEventListener('input', renderProgramsDirectory);

  // إدخال رمز الجهاز واللصق الذكي
  const devInput = document.getElementById('deviceId');
  const clearBtn = document.getElementById('btnClearDevice');

  devInput.addEventListener('paste', (e) => {
    const cd = e.clipboardData || window.clipboardData;
    if (!cd) return;
    const text = cd.getData('text');
    if (!text) return;
    e.preventDefault();
    const cleaned = extractDeviceIdFromText(text);
    devInput.value = cleaned;
    clearBtn.classList.toggle('hidden', !cleaned);
    autoDetectProgramForDeviceId(cleaned);
    updatePrefixWarning();
  });

  devInput.addEventListener('input', () => {
    const cleaned = cleanTypingDeviceId(devInput.value);
    if (devInput.value !== cleaned) devInput.value = cleaned;
    clearBtn.classList.toggle('hidden', !cleaned);
    autoDetectProgramForDeviceId(cleaned);
    updatePrefixWarning();
  });

  clearBtn.addEventListener('click', () => {
    devInput.value = '';
    clearBtn.classList.add('hidden');
    hideInlineAlert('autoDetectAlert');
    hideInlineAlert('prefixWarning');
    hideInlineAlert('onlineStatusAlert');
    hideInlineAlert('offlineStatusAlert');
    devInput.focus();
  });

  document.getElementById('btnSmartPaste').addEventListener('click', async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const txt = await navigator.clipboard.readText();
        if (!txt || !txt.trim()) {
          showToast('الحافظة فارغة');
          return;
        }
        const cleaned = extractDeviceIdFromText(txt);
        devInput.value = cleaned;
        clearBtn.classList.toggle('hidden', !cleaned);
        autoDetectProgramForDeviceId(cleaned);
        updatePrefixWarning();
        showToast(cleaned ? `📋 تم استخراج الرمز: ${cleaned}` : 'لم يُعثر على رمز جهاز في الحافظة');
        return;
      }
    } catch (e) {}
    devInput.focus();
    showToast('اضغط مطولاً داخل الحقل واختر «لصق» وسيُستخرج الرمز تلقائياً');
  });

  // التبويبات والأزرار
  document.getElementById('tabOnline').addEventListener('click', () => switchMode('online'));
  document.getElementById('tabOffline').addEventListener('click', () => switchMode('offline'));
  document.getElementById('btnOnlineActivate').addEventListener('click', () => onlineAction('active'));
  document.getElementById('btnOnlineExtend').addEventListener('click', () => onlineAction('extend'));
  document.getElementById('btnCheckDeviceStatus').addEventListener('click', checkDeviceStatusOnline);
  document.getElementById('btnOfflinePerm').addEventListener('click', () => generateOfflineCode('PERM'));
  document.getElementById('btnOfflineExt').addEventListener('click', () => generateOfflineCode('EXT5'));

  // النسخ والمشاركة وتعديل الرسالة
  const copyCode = () => {
    const code = document.getElementById('generatedCode').textContent;
    if (code && code !== '----------') copyTextReliable(code, '✅ تم نسخ الكود فقط بنجاح');
  };
  document.getElementById('btnCopyCode').addEventListener('click', copyCode);
  document.getElementById('codeCardBtn').addEventListener('click', copyCode);

  document.getElementById('btnCopyFull').addEventListener('click', () => {
    copyTextReliable(getCurrentMessageText(), '✅ تم نسخ رسالة العميل كاملة');
  });

  document.getElementById('btnSendWhatsApp').addEventListener('click', () => {
    const phone = document.getElementById('clientPhone').value.trim();
    openWhatsAppWithMessage(getCurrentMessageText(), phone);
  });

  document.getElementById('btnNativeShare').addEventListener('click', () => {
    const title = state.currentResult ? `تفعيل ${state.currentResult.programName}` : 'التفعيل الشامل';
    shareMessageNative(title, getCurrentMessageText());
  });

  document.getElementById('btnToggleEditMsg').addEventListener('click', () => {
    const preview = document.getElementById('promoPreview');
    const editor = document.getElementById('promoEditor');
    const btn = document.getElementById('btnToggleEditMsg');
    state.isEditingMessage = !state.isEditingMessage;
    if (state.isEditingMessage) {
      editor.value = preview.textContent;
      preview.classList.add('hidden');
      editor.classList.remove('hidden');
      btn.textContent = '✓ اعتماد التعديل';
      editor.focus();
    } else {
      preview.textContent = editor.value;
      editor.classList.add('hidden');
      preview.classList.remove('hidden');
      btn.textContent = '✏️ تعديل النص';
      showToast('تم اعتماد نص الرسالة');
    }
  });

  // نافذة تعديل الاسم والجوال
  document.getElementById('editClientForm').addEventListener('submit', submitEditClientModal);
  document.getElementById('btnCloseEditClientModal').addEventListener('click', closeEditClientModal);
  document.getElementById('btnCancelEditClient').addEventListener('click', closeEditClientModal);
  document.getElementById('editClientModal').addEventListener('click', (e) => {
    if (e.target.id === 'editClientModal') closeEditClientModal();
  });

  // السجل (السيرفر والمحلي)
  document.getElementById('tabHistoryServer').addEventListener('click', () => switchHistoryTab('server'));
  document.getElementById('tabHistoryLocal').addEventListener('click', () => switchHistoryTab('local'));
  document.getElementById('btnFetchServerClients').addEventListener('click', fetchServerClients);
  document.getElementById('serverProgramSelect').addEventListener('change', () => {
    state.serverClientsFilter = 'all';
    document.querySelectorAll('[data-srv-filter]').forEach(b => b.classList.toggle('active', b.getAttribute('data-srv-filter') === 'all'));
    document.getElementById('serverClientsSearch').value = '';
    fetchServerClients();
  });
  document.getElementById('serverClientsSearch').addEventListener('input', renderServerClientsList);
  document.querySelectorAll('[data-srv-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.serverClientsFilter = btn.getAttribute('data-srv-filter');
      document.querySelectorAll('[data-srv-filter]').forEach(b => b.classList.toggle('active', b === btn));
      renderServerClientsList();
    });
  });

  document.getElementById('historySearch').addEventListener('input', renderHistory);
  document.getElementById('btnClearHistory').addEventListener('click', () => {
    if (!state.history.length) return;
    if (!confirm('هل تريد مسح سجل التفعيلات المحفوظ على هذا الجهاز؟')) return;
    state.history = [];
    safeRemove(STORAGE_KEYS.history);
    renderHistory();
    showToast('تم مسح السجل');
  });

  // إضافة برنامج
  document.getElementById('btnOpenAddProgram').addEventListener('click', () => {
    const p = document.getElementById('addProgramPanel');
    p.classList.remove('hidden');
    p.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.getElementById('btnCloseAddProgram').addEventListener('click', () => {
    document.getElementById('addProgramPanel').classList.add('hidden');
  });
  document.getElementById('addProgramForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveNewProgram(true);
  });
  document.getElementById('btnSaveProgramLocal').addEventListener('click', () => saveNewProgram(false));

  // إعدادات GitHub
  document.getElementById('btnToggleTokenVis').addEventListener('click', () => {
    const inp = document.getElementById('ghTokenInput');
    inp.type = inp.type === 'password' ? 'text' : 'password';
  });
  document.getElementById('btnSaveGithub').addEventListener('click', saveGithubSettings);
  document.getElementById('btnClearGithub').addEventListener('click', clearGithubToken);

  // مراقبة حالة الشبكة
  window.addEventListener('online', () => {
    updateNetworkIndicators();
    syncProgramsAndVersion(false);
  });
  window.addEventListener('offline', updateNetworkIndicators);
}

async function applyAppUpdateNow() {
  const btn = document.getElementById('btnApplyUpdate');
  if (btn) {
    btn.disabled = true;
    btn.textContent = '⏳ جاري التحديث...';
  }
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.unregister()));
    }
  } catch (e) {}

  const baseUrl = window.location.origin + window.location.pathname;
  window.location.replace(`${baseUrl}?updated=${Date.now()}`);
}

function cleanUpdateQueryParam() {
  try {
    const u = new URL(window.location.href);
    if (u.searchParams.has('updated')) {
      u.searchParams.delete('updated');
      window.history.replaceState({}, '', u.pathname + u.search + u.hash);
    }
  } catch (e) {}
}

// ================= نقطة البداية =================
document.addEventListener('DOMContentLoaded', () => {
  cleanUpdateQueryParam();
  applyTheme(safeGet(STORAGE_KEYS.theme, 'dark'));
  loadInitialPrograms();
  bindEvents();
  setupPwaInstall();
  registerServiceWorker();

  if (safeGet(STORAGE_KEYS.unlocked, '') === '1') {
    document.getElementById('lockScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    initMainApp();
  } else {
    document.getElementById('pinInput').focus();
  }
});
