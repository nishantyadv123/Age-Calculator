// =============================================
//  Birthday Calculator — script.js
// =============================================

// ---- Data constants ----
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const DOT_COLORS = [
  '#378ADD', '#1D9E75', '#D85A30', '#7F77DD',
  '#D4537E', '#BA7517', '#E24B4A', '#0F6E56'
];

const ZODIACS = [
  { m: 1,  d: 20, n: 'Capricorn',   e: '♑' },
  { m: 2,  d: 19, n: 'Aquarius',    e: '♒' },
  { m: 3,  d: 21, n: 'Pisces',      e: '♓' },
  { m: 4,  d: 20, n: 'Aries',       e: '♈' },
  { m: 5,  d: 21, n: 'Taurus',      e: '♉' },
  { m: 6,  d: 21, n: 'Gemini',      e: '♊' },
  { m: 7,  d: 23, n: 'Cancer',      e: '♋' },
  { m: 8,  d: 23, n: 'Leo',         e: '♌' },
  { m: 9,  d: 23, n: 'Virgo',       e: '♍' },
  { m: 10, d: 23, n: 'Libra',       e: '♎' },
  { m: 11, d: 22, n: 'Scorpio',     e: '♏' },
  { m: 12, d: 22, n: 'Sagittarius', e: '♐' }
];

const LANGUAGES = [
  { l: 'Hindi',    d: ['Ravivar',    'Somvar',     'Mangalvar',  'Budhvar',    'Guruvar',    'Shukravar',  'Shanivar'   ] },
  { l: 'Spanish',  d: ['Domingo',    'Lunes',      'Martes',     'Miércoles',  'Jueves',     'Viernes',    'Sábado'     ] },
  { l: 'French',   d: ['Dimanche',   'Lundi',      'Mardi',      'Mercredi',   'Jeudi',      'Vendredi',   'Samedi'     ] },
  { l: 'German',   d: ['Sonntag',    'Montag',     'Dienstag',   'Mittwoch',   'Donnerstag', 'Freitag',    'Samstag'    ] },
  { l: 'Japanese', d: ['日曜日',     '月曜日',     '火曜日',     '水曜日',     '木曜日',     '金曜日',     '土曜日'     ] },
  { l: 'Arabic',   d: ['الأحد',     'الاثنين',   'الثلاثاء',  'الأربعاء',  'الخميس',    'الجمعة',    'السبت'      ] },
  { l: 'Russian',  d: ['Воскресенье','Понедельник','Вторник',    'Среда',      'Четверг',    'Пятница',    'Суббота'    ] },
  { l: 'Chinese',  d: ['星期日',     '星期一',     '星期二',     '星期三',     '星期四',     '星期五',     '星期六'     ] },
];

// ---- Helper functions ----

function isLeapYear(y) {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

function getZodiac(month, day) {
  // month is 1-based
  for (let z of ZODIACS) {
    if (month < z.m || (month === z.m && day <= z.d)) return z;
  }
  return ZODIACS[0]; // default Capricorn
}

function getSeason(month) {
  if (month >= 3 && month <= 5)  return 'Spring';
  if (month >= 6 && month <= 8)  return 'Summer';
  if (month >= 9 && month <= 11) return 'Autumn';
  return 'Winter';
}

function lifeNumber(day, month, year) {
  const digits = String(day) + String(month) + String(year);
  let sum = digits.split('').reduce((a, c) => a + parseInt(c), 0);
  while (sum > 9) {
    sum = String(sum).split('').reduce((a, c) => a + parseInt(c), 0);
  }
  return sum;
}

function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / 86400000);
}

// ---- Live check (auto-calculate as user types) ----

function liveCheck() {
  const d = parseInt(document.getElementById('bDay').value);
  const mStr = document.getElementById('bMonth').value;
  const y = parseInt(document.getElementById('bYear').value);

  if (d && mStr !== '' && y && y >= 1900 && y <= 2025) {
    const m = parseInt(mStr);
    const bd = new Date(y, m, d);
    const today = new Date();
    if (bd.getMonth() === m && bd.getDate() === d && bd <= today) {
      calculate();
    }
  }
}

// ---- Main calculate function ----

function calculate() {
  const errEl = document.getElementById('errMsg');
  errEl.style.display = 'none';

  const d    = parseInt(document.getElementById('bDay').value);
  const mStr = document.getElementById('bMonth').value;
  const y    = parseInt(document.getElementById('bYear').value);

  // Validation
  if (!d || mStr === '' || !y) {
    showError('Please fill in all fields.');
    return;
  }
  if (y < 1900 || y > 2025) {
    showError('Year must be between 1900 and 2025.');
    return;
  }

  const m = parseInt(mStr);
  const bDate = new Date(y, m, d);

  if (bDate.getMonth() !== m || bDate.getDate() !== d) {
    showError('Invalid date — please check day and month.');
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (bDate > today) {
    showError('Birth date cannot be in the future.');
    return;
  }

  // --- Core calculations ---
  const dow = bDate.getDay();
  const totalDays = Math.floor((today - bDate) / 86400000);

  let ageY = today.getFullYear() - y;
  let ageM = today.getMonth() - m;
  let ageD = today.getDate() - d;
  if (ageD < 0) { ageM--; ageD += new Date(today.getFullYear(), today.getMonth(), 0).getDate(); }
  if (ageM < 0) { ageY--; ageM += 12; }

  let nextBday = new Date(today.getFullYear(), m, d);
  if (nextBday <= today) nextBday = new Date(today.getFullYear() + 1, m, d);
  const daysToNext = Math.floor((nextBday - today) / 86400000);

  const z        = getZodiac(m + 1, d);
  const doy      = getDayOfYear(bDate);
  const daysInYr = isLeapYear(y) ? 366 : 365;
  const pct      = Math.round(doy / daysInYr * 100);

  // --- Render ---
  renderDayHero(dow, MONTHS[m], d, y);
  renderStats(ageY, ageM, ageD, totalDays, daysToNext, nextBday, z);
  renderProgressBar(doy, daysInYr, pct, y);
  renderDetails(dow, m, d, y, z, totalDays, ageY, ageM, doy, daysInYr);
  renderMilestones(ageY, m, d, y);
  renderLanguages(dow);

  // Show results with staggered animation
  const results = document.getElementById('results');
  results.style.display = 'block';
  results.querySelectorAll('.fade-in').forEach((el, i) => {
    el.style.animation = 'none';
    el.offsetHeight; // trigger reflow
    el.style.animationDelay = (i * 0.08) + 's';
    el.style.animation = 'fadeIn 0.4s ease both';
  });
}

// ---- Render helpers ----

function showError(msg) {
  const el = document.getElementById('errMsg');
  el.textContent = msg;
  el.style.display = 'block';
}

function renderDayHero(dow, monthName, d, y) {
  document.getElementById('dayBadge').textContent    = DAYS[dow].slice(0, 3).toUpperCase();
  document.getElementById('bigDay').textContent      = DAYS[dow];
  document.getElementById('fullDateLine').textContent = monthName + ' ' + d + ', ' + y;

  // Animated confetti dots
  const confRow = document.getElementById('confettiRow');
  confRow.innerHTML = '';
  DOT_COLORS.forEach((color, i) => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.style.background = color;
    dot.style.animationDelay = (i * 0.06) + 's';
    confRow.appendChild(dot);
  });
}

function renderStats(ageY, ageM, ageD, totalDays, daysToNext, nextBday, z) {
  document.getElementById('sAge').textContent    = ageY;
  document.getElementById('sAgeSub').textContent = ageM + ' mo ' + ageD + ' d';
  document.getElementById('sDays').textContent   = totalDays.toLocaleString();
  document.getElementById('sNext').textContent   = daysToNext + ' days';
  document.getElementById('sNextDate').textContent =
    MONTHS[nextBday.getMonth()] + ' ' + nextBday.getDate() + ', ' + nextBday.getFullYear();
  document.getElementById('sZodiac').textContent    = z.e;
  document.getElementById('sZodiacSign').textContent = z.n;
}

function renderProgressBar(doy, daysInYr, pct, y) {
  document.getElementById('progLabel').textContent = 'Day ' + doy + ' of ' + daysInYr + ' in ' + y;
  document.getElementById('progPct').textContent   = pct + '% through the year';
  // Slight delay for smooth animation
  setTimeout(() => {
    document.getElementById('yearBar').style.width = pct + '%';
  }, 150);
}

function renderDetails(dow, m, d, y, z, totalDays, ageY, ageM, doy, daysInYr) {
  document.getElementById('iFullDate').textContent = DAYS[dow] + ', ' + MONTHS[m] + ' ' + d + ', ' + y;
  document.getElementById('iZodiac').textContent   = z.e + ' ' + z.n;
  document.getElementById('iSeason').textContent   = getSeason(m + 1);
  document.getElementById('iHours').textContent    = (totalDays * 24).toLocaleString() + ' hrs';
  document.getElementById('iWeeks').textContent    = Math.floor(totalDays / 7).toLocaleString() + ' weeks';
  document.getElementById('iMonths').textContent   = (ageY * 12 + ageM) + ' months';
  document.getElementById('iLifeNum').textContent  = lifeNumber(d, m + 1, y);
  document.getElementById('iLeap').textContent     = isLeapYear(y) ? 'Yes — leap year' : 'No';
  document.getElementById('iDayOfYear').textContent = 'Day ' + doy + ' of ' + daysInYr;
}

function renderMilestones(ageY, m, d, y) {
  const mEl = document.getElementById('milestones');
  mEl.innerHTML = '';
  const targets = [18, 21, 25, 30, 40, 50, 60, 70, 80, 100];

  targets.forEach(a => {
    if (a > ageY) {
      const mDate = new Date(y + a, m, d);
      const yearsLeft = a - ageY;
      const pill = document.createElement('div');
      pill.className = 'pill';
      pill.innerHTML =
        '<strong>Age ' + a + '</strong>' +
        '<span>' + DAYS[mDate.getDay()] + ', ' + (y + a) +
        ' &bull; in ' + yearsLeft + ' yr' + (yearsLeft !== 1 ? 's' : '') + '</span>';
      mEl.appendChild(pill);
    }
  });

  if (!mEl.children.length) {
    mEl.innerHTML = '<span style="font-size:13px;color:#9ca3af;">All standard milestones have passed.</span>';
  }
}

function renderLanguages(dow) {
  const lg = document.getElementById('langGrid');
  lg.innerHTML = '';
  LANGUAGES.forEach(lang => {
    const card = document.createElement('div');
    card.className = 'lang-card';
    card.innerHTML =
      '<p class="lang-name">' + lang.l + '</p>' +
      '<p class="lang-day">' + lang.d[dow] + '</p>';
    lg.appendChild(card);
  });
}

// ---- Keyboard shortcut ----
document.addEventListener('keydown', e => {
  if (e.key === 'Enter') calculate();
});
