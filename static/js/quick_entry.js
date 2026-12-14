/**
 * SpendWise Quick-Add, Category Match, SMS/CSV Batch Import & Recurring Due Engine
 */
(function () {
  'use strict';

  const EXPENSE_CATEGORIES = [
    { value: 'Food', label: 'Food & Dining' },
    { value: 'Transport', label: 'Transport' },
    { value: 'Shopping', label: 'Shopping' },
    { value: 'Bills', label: 'Bills & Utilities' },
    { value: 'Entertainment', label: 'Entertainment' },
    { value: 'Health', label: 'Health' },
    { value: 'Education', label: 'Education' },
    { value: 'Travel', label: 'Travel' },
    { value: 'Rent', label: 'Rent' },
    { value: 'Other', label: 'Other' }
  ];

  const INCOME_CATEGORIES = [
    { value: 'Salary', label: 'Salary' },
    { value: 'Freelance', label: 'Freelance' },
    { value: 'Business', label: 'Business' },
    { value: 'Investment', label: 'Investment' },
    { value: 'Interest', label: 'Interest' },
    { value: 'Rental Income', label: 'Rental Income' },
    { value: 'Gift', label: 'Gift' },
    { value: 'Bonus', label: 'Bonus' },
    { value: 'Other', label: 'Other' }
  ];

  const EXPENSE_METHODS = ['UPI', 'Cash', 'Debit Card', 'Credit Card', 'Bank Transfer', 'Other'];
  const INCOME_ACCOUNTS = ['Bank Account', 'UPI', 'Cash', 'Digital Wallet', 'Other'];

  const EXPENSE_PRESETS = [
    { label: 'Tea / Coffee', name: 'Coffee', amount: 50, category: 'Food', method: 'UPI' },
    { label: 'Lunch', name: 'Lunch', amount: 200, category: 'Food', method: 'UPI' },
    { label: 'Cab / Auto', name: 'Cab Ride', amount: 180, category: 'Transport', method: 'UPI' },
    { label: 'Groceries', name: 'Groceries', amount: 600, category: 'Food', method: 'UPI' },
    { label: 'Recharge', name: 'Mobile Recharge', amount: 299, category: 'Bills', method: 'UPI' }
  ];

  const INCOME_PRESETS = [
    { label: 'Monthly Salary', name: 'Monthly Salary', amount: 45000, category: 'Salary', method: 'Bank Account', recurring: true, frequency: 'Monthly' },
    { label: 'Freelance Payout', name: 'Freelance Project', amount: 12000, category: 'Freelance', method: 'Bank Transfer' },
    { label: 'Dividend / Interest', name: 'Bank Interest', amount: 1500, category: 'Interest', method: 'Bank Account' },
    { label: 'Cashback / Bonus', name: 'Cashback Reward', amount: 500, category: 'Bonus', method: 'UPI' }
  ];

  const EXPENSE_KEYWORDS = [
    { cat: 'Food', words: ['swiggy', 'zomato', 'food', 'coffee', 'tea', 'chai', 'lunch', 'dinner', 'breakfast', 'grocery', 'groceries', 'milk', 'pizza', 'burger', 'cafe', 'restaurant', 'bakery', 'blinkit', 'zepto', 'instamart', 'bigbasket', 'snack', 'meal', 'biryani'] },
    { cat: 'Transport', words: ['uber', 'ola', 'rapido', 'cab', 'auto', 'rickshaw', 'taxi', 'metro', 'bus', 'petrol', 'diesel', 'fuel', 'parking', 'toll', 'commute'] },
    { cat: 'Shopping', words: ['amazon', 'flipkart', 'myntra', 'ajio', 'meesho', 'mall', 'clothes', 'shoes', 'shopping', 'electronics', 'watch', 'store', 'market'] },
    { cat: 'Bills', words: ['electricity', 'water', 'wifi', 'internet', 'broadband', 'jio', 'airtel', 'vi', 'bsnl', 'recharge', 'bill', 'gas', 'cylinder', 'utility', 'dth', 'emi', 'postpaid'] },
    { cat: 'Entertainment', words: ['netflix', 'spotify', 'prime', 'hotstar', 'movie', 'cinema', 'pvr', 'inox', 'bookmyshow', 'game', 'youtube', 'concert'] },
    { cat: 'Health', words: ['pharmacy', 'medicine', 'medical', 'doctor', 'hospital', 'clinic', 'gym', 'fitness', 'apollo', 'pharmeasy', '1mg', 'health', 'checkup', 'dentist'] },
    { cat: 'Education', words: ['course', 'udemy', 'coursera', 'book', 'books', 'tuition', 'fees', 'college', 'school', 'exam', 'stationery', 'workshop'] },
    { cat: 'Travel', words: ['flight', 'indigo', 'air', 'train', 'irctc', 'rail', 'hotel', 'oyo', 'airbnb', 'trip', 'makemytrip', 'goibibo', 'redbus', 'vacation', 'ticket'] },
    { cat: 'Rent', words: ['rent', 'pg', 'hostel', 'flat', 'apartment', 'maintenance', 'society', 'landlord'] }
  ];

  const INCOME_KEYWORDS = [
    { cat: 'Salary', words: ['salary', 'payroll', 'paycheck', 'stipend', 'wages', 'pay'] },
    { cat: 'Freelance', words: ['freelance', 'client', 'project', 'upwork', 'fiverr', 'consulting', 'gig', 'invoice'] },
    { cat: 'Business', words: ['business', 'sales', 'revenue', 'shop', 'store', 'profit', 'commission'] },
    { cat: 'Investment', words: ['dividend', 'stock', 'stocks', 'mutual', 'sip', 'crypto', 'shares', 'zerodha', 'groww', 'returns'] },
    { cat: 'Interest', words: ['interest', 'fd', 'rd', 'savings'] },
    { cat: 'Rental Income', words: ['rent', 'rental', 'tenant', 'lease'] },
    { cat: 'Gift', words: ['gift', 'present', 'birthday', 'family'] },
    { cat: 'Bonus', words: ['bonus', 'incentive', 'cashback', 'reward', 'refund', 'prize'] }
  ];

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function getSym() {
    return window.SpendWiseCurrency ? window.SpendWiseCurrency.getSymbol() : '₹';
  }

  function formatMoney(v) {
    if (window.SpendWiseCurrency) return window.SpendWiseCurrency.format(v, 0);
    return getSym() + Number(v || 0).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }

  // --- Shared Budget Cache & Live Budget Status Hint ---
  let cachedBudgets = null;
  let budgetsFetching = null;

  async function fetchBudgetsOnce(force) {
    if (cachedBudgets && !force) return cachedBudgets;
    if (budgetsFetching && !force) return budgetsFetching;
    budgetsFetching = (async () => {
      try {
        const res = await fetch('/api/budgets', { headers: { Accept: 'application/json' } });
        if (res.ok) {
          const data = await res.json();
          cachedBudgets = Array.isArray(data) ? data : (data.budgets || []);
          return cachedBudgets;
        }
      } catch (_) {}
      return cachedBudgets || [];
    })();
    const out = await budgetsFetching;
    budgetsFetching = null;
    return out;
  }

  window.addEventListener('spendwise-data-changed', () => { cachedBudgets = null; });

  function updateBudgetHint(hintEl, category, amountVal, dateVal) {
    if (!hintEl) return;
    if (!category || !cachedBudgets || !cachedBudgets.length) {
      hintEl.style.display = 'none';
      return;
    }
    const monthStr = String(dateVal || localDateStr(0)).slice(0, 7);
    const match = cachedBudgets.find(b => b.category === category && String(b.budget_month || '').slice(0, 7) === monthStr)
      || cachedBudgets.find(b => b.category === category)
      || cachedBudgets.find(b => b.category === 'Overall' && String(b.budget_month || '').slice(0, 7) === monthStr);

    if (!match) {
      hintEl.style.display = 'none';
      return;
    }

    const limit = Number(match.amount || match.budget_amount || 0);
    const spent = Number(match.spent || match.spent_amount || 0);
    if (limit <= 0) {
      hintEl.style.display = 'none';
      return;
    }

    const addAmt = Math.max(0, Number(amountVal) || 0);
    const projected = spent + addAmt;
    const pct = Math.round((projected / limit) * 100);
    const diff = limit - projected;

    hintEl.className = 'sw-budget-hint';
    if (projected > limit) {
      hintEl.classList.add('over');
      hintEl.textContent = `Over ${match.category} budget (${pct}%): exceeds ${formatMoney(limit)} limit by ${formatMoney(Math.abs(diff))}`;
    } else if (pct >= 80) {
      hintEl.classList.add('warn');
      hintEl.textContent = `Warning: ${match.category} budget at ${pct}% (${formatMoney(projected)} / ${formatMoney(limit)} · ${formatMoney(diff)} left)`;
    } else {
      hintEl.textContent = `Within ${match.category} budget: ${formatMoney(projected)} / ${formatMoney(limit)} (${formatMoney(diff)} left)`;
    }
    hintEl.style.display = 'block';
  }

  function localDateStr(offsetDays) {
    const d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    const str = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (window.SpendWisePolicy && typeof window.SpendWisePolicy.clampDate === 'function') {
      return window.SpendWisePolicy.clampDate(str) || str;
    }
    return str;
  }

  function rawLocalDateStr(offsetDays) {
    const d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // --- Learned Source/Description -> Category History Map ---
  function getHistoryMap(kind) {
    try {
      return JSON.parse(localStorage.getItem('spendwise_cat_map_' + kind) || '{}') || {};
    } catch (_) {
      return {};
    }
  }

  function saveHistoryEntry(kind, name, category) {
    const key = String(name || '').trim().toLowerCase();
    if (!key || !category) return;
    try {
      const map = getHistoryMap(kind);
      map[key] = category;
      const keys = Object.keys(map);
      if (keys.length > 150) {
        delete map[keys[0]];
      }
      localStorage.setItem('spendwise_cat_map_' + kind, JSON.stringify(map));
    } catch (_) {}
  }

  function recordHistory(kind, items) {
    if (!Array.isArray(items) || !items.length) return;
    try {
      const map = getHistoryMap(kind);
      // Iterate oldest->newest so most recent entry wins
      [...items].reverse().forEach(it => {
        const name = kind === 'income' ? it.source : (it.description || it.expense_name || it.name);
        const key = String(name || '').trim().toLowerCase();
        if (key && it.category) map[key] = it.category;
      });
      localStorage.setItem('spendwise_cat_map_' + kind, JSON.stringify(map));
    } catch (_) {}
  }

  function matchHistoryCategory(text, kind) {
    const q = String(text || '').trim().toLowerCase();
    if (!q || q.length < 2) return '';
    const map = getHistoryMap(kind);
    if (map[q]) return map[q];
    for (const [k, cat] of Object.entries(map)) {
      if (k.startsWith(q) || (q.length >= 3 && k.includes(q))) {
        return cat;
      }
    }
    return '';
  }

  function suggestCategory(text, kind) {
    const lower = String(text || '').toLowerCase();
    if (!lower.trim()) return '';
    const rules = kind === 'income' ? INCOME_KEYWORDS : EXPENSE_KEYWORDS;
    for (const rule of rules) {
      for (const word of rule.words) {
        const re = new RegExp(`\\b${word}\\b`, 'i');
        if (re.test(lower)) return rule.cat;
      }
    }
    return '';
  }

  function detectMethod(lower, kind) {
    if (/\b(upi|gpay|google pay|phonepe|paytm|bhim)\b/i.test(lower)) return 'UPI';
    if (/\b(cash|cod)\b/i.test(lower)) return 'Cash';
    if (kind === 'income') {
      if (/\b(wallet|paytm wallet|amazon pay)\b/i.test(lower)) return 'Digital Wallet';
      if (/\b(bank|neft|imps|rtgs|account|hdfc|sbi|icici|axis)\b/i.test(lower)) return 'Bank Account';
      return 'Bank Account';
    }
    if (/\b(credit card|credit|cc|visa|mastercard)\b/i.test(lower)) return 'Credit Card';
    if (/\b(debit card|debit|dc|atm)\b/i.test(lower)) return 'Debit Card';
    if (/\b(bank|neft|imps|transfer|netbanking)\b/i.test(lower)) return 'Bank Transfer';
    return 'UPI';
  }

  function detectKind(text, fallbackKind) {
    const lower = String(text || '').toLowerCase();
    if (/\b(credited|received|salary|stipend|dividend|bonus|refund|cashback|deposited)\b/i.test(lower)) {
      return 'income';
    }
    if (/\b(debited|spent|paid|bought|purchased|expense)\b/i.test(lower)) {
      return 'expense';
    }
    return fallbackKind || 'expense';
  }

  function toTitleCase(str) {
    return str.replace(/\b\w+/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  }

  function parseSmartLine(rawText, kindHint) {
    const text = String(rawText || '').trim();
    if (!text) return null;

    const kind = kindHint === 'auto' ? detectKind(text, 'expense') : (kindHint || 'expense');
    let working = text;

    // 1. Extract explicit YYYY-MM-DD date if present
    let parsedDate = localDateStr(0);
    const isoMatch = working.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
    if (isoMatch) {
      parsedDate = isoMatch[1];
      if (window.SpendWisePolicy && typeof window.SpendWisePolicy.clampDate === 'function') {
        parsedDate = window.SpendWisePolicy.clampDate(parsedDate) || parsedDate;
      }
      working = working.replace(isoMatch[0], ' ');
    } else if (/\byesterday\b/i.test(working)) {
      parsedDate = localDateStr(-1);
      working = working.replace(/\byesterday\b/ig, ' ');
    } else if (/\btoday\b/i.test(working)) {
      parsedDate = localDateStr(0);
      working = working.replace(/\btoday\b/ig, ' ');
    }

    // 2. Extract amount (currency prefixed first, then standalone number)
    let amount = null;
    const currencyMatch = working.match(/(?:₹|rs\.?|inr)\s*([\d,]+(?:\.\d{1,2})?)/i);
    if (currencyMatch) {
      amount = parseFloat(currencyMatch[1].replace(/,/g, ''));
      working = working.replace(currencyMatch[0], ' ');
    } else {
      const numMatches = [...working.matchAll(/\b(\d[\d,]*(?:\.\d{1,2})?)\b/g)];
      for (const m of numMatches) {
        const val = parseFloat(m[1].replace(/,/g, ''));
        if (!isNaN(val) && val > 0) {
          amount = val;
          working = working.replace(m[0], ' ');
          break;
        }
      }
    }

    // 3. Detect payment method / account & strip method tokens from title
    const method = detectMethod(text, kind);
    working = working.replace(/\b(via|using|through|on|by|from|towards|for|at|debited|credited|spent|paid|received|inr|rs\.?|gpay|google pay|phonepe|paytm|bhim|upi|cash|credit card|debit card|bank transfer|bank account|bank|neft|imps|rtgs|digital wallet|wallet|account|a\/c|xx\d+)\b/ig, ' ');

    // 4. Detect recurring & frequency
    let recurring = false;
    let frequency = 'Monthly';
    if (/\b(daily|every day)\b/i.test(text) && kind === 'expense') {
      recurring = true;
      frequency = 'Daily';
    } else if (/\b(weekly|every week)\b/i.test(text)) {
      recurring = true;
      frequency = 'Weekly';
    } else if (/\b(monthly|every month)\b/i.test(text)) {
      recurring = true;
      frequency = 'Monthly';
    } else if (/\b(yearly|annual|annually|every year)\b/i.test(text)) {
      recurring = true;
      frequency = 'Yearly';
    } else if (/\brecurring\b/i.test(text)) {
      recurring = true;
    }
    working = working.replace(/\b(daily|weekly|monthly|yearly|annual|annually|recurring|every day|every week|every month|every year)\b/ig, ' ');

    // 5. Category suggestion from original text
    const suggested = suggestCategory(text, kind) || (kind === 'income' ? 'Other' : 'Other');

    // 6. Clean merchant / title
    let cleanName = working
      .replace(/[₹,]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // If SMS stripped everything, try extracting merchant after "at " / "to " / "towards "
    if (!cleanName) {
      const merchantMatch = text.match(/\b(?:at|to|towards)\s+([A-Za-z0-9 &._-]{2,40})/i);
      if (merchantMatch) {
        cleanName = merchantMatch[1].replace(/\b(via|using|on|upi|ref|no).*$/i, '').trim();
      }
    }
    if (!cleanName) {
      cleanName = suggested !== 'Other' ? suggested : (kind === 'income' ? 'Income' : 'Expense');
    }

    return {
      kind,
      name: toTitleCase(cleanName).slice(0, kind === 'income' ? 100 : 150),
      amount: amount && amount > 0 ? Math.round(amount * 100) / 100 : null,
      category: suggested,
      date: parsedDate,
      method,
      recurring,
      frequency
    };
  }

  function parseBatch(rawText, kind) {
    const lines = String(rawText || '')
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(Boolean);

    const allowedCats = new Set((kind === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map(c => c.value));
    const results = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      // Skip obvious CSV header
      if (i === 0 && /amount/i.test(line) && /(description|source|category|name)/i.test(line)) {
        continue;
      }

      // Check CSV format (at least 2 commas)
      if (line.includes(',')) {
        const parts = line.split(',').map(p => p.trim());
        if (parts.length >= 2 && !isNaN(parseFloat(parts[1]))) {
          const name = parts[0];
          const amount = parseFloat(parts[1]);
          const catCandidate = parts[2] && allowedCats.has(parts[2]) ? parts[2] : (suggestCategory(name, kind) || 'Other');
          let dt = parts[3] && /^\d{4}-\d{2}-\d{2}$/.test(parts[3]) ? parts[3] : localDateStr(0);
          if (window.SpendWisePolicy && typeof window.SpendWisePolicy.clampDate === 'function') {
            dt = window.SpendWisePolicy.clampDate(dt) || dt;
          }
          const method = parts[4] || (kind === 'income' ? 'Bank Account' : 'UPI');
          const ok = Boolean(name && amount > 0);
          results.push({
            ok,
            raw: line,
            error: ok ? '' : 'Missing name or valid amount',
            item: kind === 'income'
              ? { source: name, amount, category: catCandidate, income_date: dt, account: method, recurring: false, frequency: null, notes: '' }
              : { description: name, amount, category: catCandidate, expense_date: dt, payment_method: method, recurring: false, frequency: null, notes: '' }
          });
          continue;
        }
      }

      const parsed = parseSmartLine(line, kind);
      const ok = Boolean(parsed && parsed.name && parsed.amount && parsed.amount > 0);
      results.push({
        ok,
        raw: line,
        error: ok ? '' : 'Could not detect amount (e.g. "Swiggy 320 upi")',
        item: parsed ? (
          kind === 'income'
            ? { source: parsed.name, amount: parsed.amount, category: parsed.category, income_date: parsed.date, account: parsed.method, recurring: parsed.recurring, frequency: parsed.recurring ? parsed.frequency : null, notes: '' }
            : { description: parsed.name, amount: parsed.amount, category: parsed.category, expense_date: parsed.date, payment_method: parsed.method, recurring: parsed.recurring, frequency: parsed.recurring ? parsed.frequency : null, notes: '' }
        ) : null
      });
    }
    return results;
  }

  // --- Repeat Last Storage Helper ---
  function saveLastEntry(kind, item) {
    try {
      localStorage.setItem('spendwise_last_' + kind, JSON.stringify(item));
    } catch (_) {}
  }

  function getLastEntry(kind) {
    try {
      return JSON.parse(localStorage.getItem('spendwise_last_' + kind) || 'null');
    } catch (_) {
      return null;
    }
  }

  // --- Bind Interactive Pills, Presets & Smart Bar to Income/Expenses Form ---
  function enhanceFormPage(opts) {
    const kind = opts.kind; // 'expense' | 'income'
    const form = document.getElementById(opts.formId);
    if (!form || form.dataset.swEnhanced) return;
    form.dataset.swEnhanced = 'true';

    const nameEl = document.getElementById(opts.nameId);
    const amountEl = document.getElementById(opts.amountId);
    const catSelect = document.getElementById(opts.categoryId);
    const dateEl = document.getElementById(opts.dateId);
    const methodSelect = document.getElementById(opts.methodId);
    const recEl = document.getElementById('recurring');
    const freqField = document.getElementById('frequencyField');
    const freqEl = document.getElementById('frequency');
    const notesEl = document.getElementById('notes');

    const cats = kind === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    const methods = kind === 'income' ? INCOME_ACCOUNTS : EXPENSE_METHODS;
    const presets = kind === 'income' ? INCOME_PRESETS : EXPENSE_PRESETS;

    let manualCategoryPicked = false;

    // 1. Build Smart Bar + Presets + Quick Import Row above the form
    const smartHost = document.createElement('div');
    smartHost.className = 'sw-smart-box';
    smartHost.innerHTML = `
      <div class="sw-smart-top">
        <div class="sw-smart-input-wrap">
          <label for="swSmartInput" class="sw-sr-select">Quick-Add transaction</label>
          <input type="text" class="sw-smart-input" id="swSmartInput" placeholder="${kind === 'income'
            ? 'e.g. Salary 50000 today'
            : 'e.g. 250 chai today'}" autocomplete="off">
          <button type="button" class="sw-smart-apply" id="swSmartAddBtn">Add Now</button>
        </div>
        <button type="button" class="sw-bulk-btn" id="swBulkOpenBtn" title="Import multiple lines, SMS alerts, or CSV">
          <svg class="ic" style="width:15px;height:15px;" aria-hidden="true"><use href="#i-upload" /></svg>
          <span>Bulk / SMS</span>
        </button>
      </div>
      <div class="sw-smart-preview" id="swSmartPreview" style="display:none;"></div>
      <div class="sw-presets-row" id="swPresetsRow"></div>
    `;
    form.parentNode.insertBefore(smartHost, form);

    const smartInput = smartHost.querySelector('#swSmartInput');
    const smartAddBtn = smartHost.querySelector('#swSmartAddBtn');
    const smartPreview = smartHost.querySelector('#swSmartPreview');
    const presetsRow = smartHost.querySelector('#swPresetsRow');

    function renderPresets() {
      const last = getLastEntry(kind);
      const chips = [];
      if (last && last.name && last.amount) {
        chips.push(`<button type="button" class="sw-chip sw-chip-repeat" data-preset="repeat">Repeat: ${esc(last.name)} (${formatMoney(last.amount)})</button>`);
      }
      presets.forEach((p, idx) => {
        chips.push(`<button type="button" class="sw-chip" data-preset="${idx}">${esc(p.label)} · ${formatMoney(p.amount)}</button>`);
      });
      presetsRow.innerHTML = chips.join('');
    }
    renderPresets();

    function applyParsedToForm(parsed) {
      if (!parsed) return;
      if (nameEl && parsed.name) nameEl.value = parsed.name;
      if (amountEl && parsed.amount) amountEl.value = parsed.amount;
      if (catSelect && parsed.category) {
        catSelect.value = parsed.category;
        syncCategoryPills();
      }
      if (dateEl && parsed.date) dateEl.value = parsed.date;
      if (methodSelect && parsed.method) {
        methodSelect.value = parsed.method;
        syncMethodPills();
      }
      if (recEl) {
        recEl.checked = Boolean(parsed.recurring);
        if (typeof syncRepeatUI === 'function') syncRepeatUI();
        if (freqEl && parsed.frequency) freqEl.value = parsed.frequency;
      }
      if (typeof setNotesOpen === 'function' && notesEl && notesEl.value.trim()) {
        setNotesOpen(true);
      }
    }

    smartInput.addEventListener('input', () => {
      const parsed = parseSmartLine(smartInput.value, kind);
      if (!parsed || !smartInput.value.trim()) {
        smartPreview.style.display = 'none';
        return;
      }
      smartPreview.style.display = 'flex';
      smartPreview.innerHTML = `
        <span class="sw-pv-tag"><b>${esc(parsed.name)}</b></span>
        <span class="sw-pv-tag">${parsed.amount ? formatMoney(parsed.amount) : 'Enter amount'}</span>
        <span class="sw-pv-tag">${esc(parsed.category)}</span>
        <span class="sw-pv-tag">${esc(parsed.method)}</span>
        <span class="sw-pv-tag">${esc(parsed.date)}</span>
        ${parsed.recurring ? `<span class="sw-pv-tag">Recurring: ${esc(parsed.frequency)}</span>` : ''}
      `;
      applyParsedToForm(parsed);
    });

    async function triggerInstantSmartAdd() {
      const parsed = parseSmartLine(smartInput.value, kind);
      if (!parsed || !parsed.amount) {
        if (window.showToast) window.showToast('Include an amount, e.g. "Swiggy 320 upi"', 'error');
        smartInput.focus();
        return;
      }
      applyParsedToForm(parsed);
      smartInput.value = '';
      smartPreview.style.display = 'none';
      form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    }

    smartInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        triggerInstantSmartAdd();
      }
    });
    smartAddBtn.addEventListener('click', triggerInstantSmartAdd);

    presetsRow.addEventListener('click', e => {
      const btn = e.target.closest('[data-preset]');
      if (!btn) return;
      const key = btn.getAttribute('data-preset');
      let p;
      if (key === 'repeat') {
        p = getLastEntry(kind);
      } else {
        p = presets[Number(key)];
      }
      if (!p) return;
      manualCategoryPicked = true;
      applyParsedToForm({
        name: p.name,
        amount: p.amount,
        category: p.category,
        date: localDateStr(0),
        method: p.method,
        recurring: Boolean(p.recurring),
        frequency: p.frequency || 'Monthly'
      });
      if (amountEl) {
        amountEl.focus();
        amountEl.select();
      }
    });

    smartHost.querySelector('#swBulkOpenBtn').addEventListener('click', () => {
      openBulkModal(kind, () => {
        if (typeof opts.onReload === 'function') opts.onReload();
        window.dispatchEvent(new CustomEvent('spendwise-data-changed', { detail: { kind } }));
      });
    });

    // 2. Quick Additive Amount Chips + Clear chip under amount input
    if (amountEl) {
      const amtChips = document.createElement('div');
      amtChips.className = 'sw-mini-chips';
      amtChips.setAttribute('role', 'group');
      amtChips.setAttribute('aria-label', 'Add amount presets');
      const hint = document.createElement('span');
      hint.className = 'sw-chips-hint';
      hint.textContent = 'Add:';
      amtChips.appendChild(hint);

      [100, 500, 1000, 5000].forEach(val => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sw-mini-chip';
        b.textContent = '+' + getSym() + val.toLocaleString('en-IN');
        b.setAttribute('aria-label', `Add ${getSym()}${val.toLocaleString('en-IN')} to amount`);
        b.addEventListener('click', () => {
          const cur = parseFloat(amountEl.value) || 0;
          amountEl.value = (cur + val).toFixed(0);
          amountEl.dispatchEvent(new Event('input', { bubbles: true }));
        });
        amtChips.appendChild(b);
      });

      const clearChip = document.createElement('button');
      clearChip.type = 'button';
      clearChip.className = 'sw-mini-chip sw-chip-clear';
      clearChip.textContent = 'Clear';
      clearChip.setAttribute('aria-label', 'Clear amount');
      clearChip.addEventListener('click', () => {
        amountEl.value = '';
        amountEl.dispatchEvent(new Event('input', { bubbles: true }));
        amountEl.focus();
      });
      amtChips.appendChild(clearChip);
      amountEl.closest('.field').appendChild(amtChips);
    }

    // 3. Date Quick Pills (Today / Yesterday) respecting 60-day policy bounds
    let yesterdayBtn = null;
    if (dateEl) {
      if (window.SpendWisePolicy) {
        window.SpendWisePolicy.applyToInput(dateEl);
      }
      const dtChips = document.createElement('div');
      dtChips.className = 'sw-mini-chips';
      [
        { label: 'Today', offset: 0 },
        { label: 'Yesterday', offset: -1 }
      ].forEach(opt => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sw-mini-chip';
        b.textContent = opt.label;
        if (opt.offset === -1) yesterdayBtn = b;
        b.addEventListener('click', () => {
          dateEl.value = localDateStr(opt.offset);
          dateEl.dispatchEvent(new Event('change', { bubbles: true }));
        });
        dtChips.appendChild(b);
      });

      function updateDateQuickChips() {
        if (!yesterdayBtn) return;
        const yRaw = rawLocalDateStr(-1);
        const minD = dateEl.min || (window.SpendWisePolicy && window.SpendWisePolicy.data ? window.SpendWisePolicy.data.minDate : '');
        const maxD = dateEl.max || (window.SpendWisePolicy && window.SpendWisePolicy.data ? window.SpendWisePolicy.data.maxDate : '');
        const blocked = Boolean((minD && yRaw < minD) || (maxD && yRaw > maxD));
        yesterdayBtn.disabled = blocked;
        yesterdayBtn.title = blocked ? `Yesterday (${yRaw}) is outside your 60-day policy window` : 'Set date to yesterday';
      }
      updateDateQuickChips();
      window.addEventListener('spendwise-policy-ready', updateDateQuickChips);

      const hintNode = dateEl.closest('.field').querySelector('.field-hint');
      if (hintNode) {
        dateEl.closest('.field').insertBefore(dtChips, hintNode);
      } else {
        dateEl.closest('.field').appendChild(dtChips);
      }
    }

    // 4. Category Pills (synced with hidden/accessible <select>, paired cleanly in grid)
    let catPillsWrap = null;
    let autoFilledSalarySource = false;
    if (catSelect) {
      catSelect.classList.add('sw-sr-select');
      catSelect.setAttribute('tabindex', '-1');
      catPillsWrap = document.createElement('div');
      catPillsWrap.className = 'sw-pill-grid';
      catPillsWrap.setAttribute('role', 'group');
      catPillsWrap.setAttribute('aria-label', 'Category options');
      cats.forEach(c => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sw-pill-opt';
        b.dataset.value = c.value;
        b.setAttribute('aria-pressed', 'false');
        b.innerHTML = `<svg class="ic sw-pill-check" aria-hidden="true"><use href="#i-check" /></svg><span>${esc(c.value === 'Bills' ? 'Bills' : c.value)}</span>`;
        b.addEventListener('click', () => {
          manualCategoryPicked = true;
          catSelect.value = c.value;
          catSelect.dispatchEvent(new Event('change', { bubbles: true }));
          syncCategoryPills();
        });
        catPillsWrap.appendChild(b);
      });
      const catField = catSelect.closest('.field');
      catField.appendChild(catPillsWrap);
    }

    function syncCategoryPills() {
      if (!catPillsWrap || !catSelect) return;
      const val = catSelect.value;
      catPillsWrap.querySelectorAll('.sw-pill-opt').forEach(btn => {
        const active = btn.dataset.value === val;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
    if (catSelect) {
      catSelect.addEventListener('change', () => {
        syncCategoryPills();
        // Smart default: choosing Salary pre-fills source with "Salary" if empty
        if (kind === 'income' && catSelect.value === 'Salary' && nameEl) {
          if (!nameEl.value.trim()) {
            nameEl.value = 'Salary';
            autoFilledSalarySource = true;
            nameEl.dispatchEvent(new Event('input', { bubbles: true }));
          }
        }
      });
      syncCategoryPills();
    }

    let budgetHintEl = null;
    if (kind === 'expense' && catSelect) {
      budgetHintEl = document.createElement('div');
      budgetHintEl.className = 'sw-budget-hint';
      budgetHintEl.style.display = 'none';
      catSelect.closest('.field').appendChild(budgetHintEl);
      fetchBudgetsOnce(false).then(() => {
        updateBudgetHint(budgetHintEl, catSelect.value, amountEl?.value, dateEl?.value);
      });
      const refreshHint = () => updateBudgetHint(budgetHintEl, catSelect.value, amountEl?.value, dateEl?.value);
      catSelect.addEventListener('change', refreshHint);
      if (amountEl) amountEl.addEventListener('input', refreshHint);
      if (dateEl) dateEl.addEventListener('change', refreshHint);
    }

    // 5. Payment / Account Pills (synced with <select>, paired with Category)
    let methodPillsWrap = null;
    if (methodSelect) {
      methodSelect.classList.add('sw-sr-select');
      methodSelect.setAttribute('tabindex', '-1');
      methodPillsWrap = document.createElement('div');
      methodPillsWrap.className = 'sw-pill-grid';
      methodPillsWrap.setAttribute('role', 'group');
      methodPillsWrap.setAttribute('aria-label', kind === 'income' ? 'Account or wallet options' : 'Payment method options');
      methods.forEach(m => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sw-pill-opt';
        b.dataset.value = m;
        b.setAttribute('aria-pressed', 'false');
        b.innerHTML = `<svg class="ic sw-pill-check" aria-hidden="true"><use href="#i-check" /></svg><span>${esc(m)}</span>`;
        b.addEventListener('click', () => {
          methodSelect.value = m;
          methodSelect.dispatchEvent(new Event('change', { bubbles: true }));
          syncMethodPills();
        });
        methodPillsWrap.appendChild(b);
      });
      const mField = methodSelect.closest('.field');
      mField.appendChild(methodPillsWrap);
    }

    function syncMethodPills() {
      if (!methodPillsWrap || !methodSelect) return;
      const val = methodSelect.value;
      methodPillsWrap.querySelectorAll('.sw-pill-opt').forEach(btn => {
        const active = btn.dataset.value === val;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
    if (methodSelect) {
      methodSelect.addEventListener('change', syncMethodPills);
      syncMethodPills();
    }

    // 6. Auto-Category Suggestion while typing name/source (history match first, then keyword)
    if (nameEl && catSelect) {
      nameEl.addEventListener('input', () => {
        if (autoFilledSalarySource && nameEl.value.trim() !== 'Salary') {
          autoFilledSalarySource = false;
        }
        if (manualCategoryPicked && catSelect.value) return;
        const fromHistory = matchHistoryCategory(nameEl.value, kind);
        const suggested = fromHistory || suggestCategory(nameEl.value, kind);
        if (suggested && catSelect.value !== suggested) {
          catSelect.value = suggested;
          syncCategoryPills();
          if (budgetHintEl) updateBudgetHint(budgetHintEl, catSelect.value, amountEl?.value, dateEl?.value);
        }
      });
    }

    // 7. Separate "Repeats monthly" toggle (with optional Day of month) and collapsible optional Notes
    const recField = recEl ? recEl.closest('.field') : null;
    const notesField = notesEl ? notesEl.closest('.field') : null;
    let notesToggle = null;
    let repeatSubEl = null;
    let repeatDayEl = null;

    function syncRepeatUI() {
      if (!recEl) return;
      const on = Boolean(recEl.checked);
      if (repeatSubEl) repeatSubEl.classList.toggle('show', on);
      if (freqField) freqField.classList.toggle('show', on);
      if (on && freqEl && !freqEl.value) freqEl.value = 'Monthly';
    }

    function setNotesOpen(open) {
      if (notesField) notesField.style.display = open ? '' : 'none';
      if (notesToggle) {
        notesToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        notesToggle.textContent = open ? '− Hide note' : '+ Add note (optional)';
      }
    }

    if (recField && recEl) {
      // Transform recurring field into a compact "Repeats monthly" switch + optional day of month
      recField.classList.add('full');
      const oldCheckRow = recField.querySelector('.check-row');
      const oldTopLabel = recField.querySelector(':scope > label:not(.check-row)');
      if (oldTopLabel) oldTopLabel.style.display = 'none';

      const wrap = document.createElement('div');
      wrap.className = 'sw-extra-row';
      const switchLbl = document.createElement('label');
      switchLbl.className = 'sw-repeat-toggle-wrap';
      switchLbl.setAttribute('for', 'recurring');
      const sw = document.createElement('span');
      sw.className = 'switch';
      const slider = document.createElement('span');
      slider.className = 'slider';
      sw.appendChild(recEl);
      sw.appendChild(slider);
      const txt = document.createElement('span');
      txt.textContent = 'Repeats monthly';
      switchLbl.appendChild(sw);
      switchLbl.appendChild(txt);
      wrap.appendChild(switchLbl);

      if (notesField) {
        notesToggle = document.createElement('button');
        notesToggle.type = 'button';
        notesToggle.className = 'sw-more-toggle';
        notesToggle.setAttribute('aria-expanded', 'false');
        notesToggle.addEventListener('click', () => {
          const isOpen = notesToggle.getAttribute('aria-expanded') === 'true';
          setNotesOpen(!isOpen);
          if (!isOpen && notesEl) notesEl.focus();
        });
        wrap.appendChild(notesToggle);
      }

      if (oldCheckRow) oldCheckRow.remove();
      recField.appendChild(wrap);

      // Optional Day of month + Frequency row when Repeats monthly is toggled ON
      repeatSubEl = document.createElement('div');
      repeatSubEl.className = 'sw-repeat-sub';

      const dayWrap = document.createElement('div');
      dayWrap.className = 'field';
      const dayLbl = document.createElement('label');
      dayLbl.setAttribute('for', 'swRepeatDay');
      dayLbl.textContent = 'Day of month (optional)';
      repeatDayEl = document.createElement('select');
      repeatDayEl.id = 'swRepeatDay';
      repeatDayEl.innerHTML = '<option value="">Same as entry date</option>' +
        Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}">Day ${i + 1}</option>`).join('');
      dayWrap.appendChild(dayLbl);
      dayWrap.appendChild(repeatDayEl);
      repeatSubEl.appendChild(dayWrap);

      if (freqField) {
        freqField.classList.remove('frequency');
        freqField.style.display = 'flex';
        repeatSubEl.appendChild(freqField);
        if (freqEl) freqEl.value = 'Monthly';
      }
      recField.appendChild(repeatSubEl);

      recEl.addEventListener('change', syncRepeatUI);
      syncRepeatUI();
    }

    if (notesField) {
      setNotesOpen(false);
    }

    // Record last saved entry + source->category history on form submit
    form.addEventListener('submit', () => {
      if (nameEl && amountEl && catSelect && methodSelect) {
        const amt = parseFloat(amountEl.value);
        if (nameEl.value.trim() && amt > 0 && catSelect.value) {
          saveHistoryEntry(kind, nameEl.value.trim(), catSelect.value);
          saveLastEntry(kind, {
            name: nameEl.value.trim(),
            amount: amt,
            category: catSelect.value || 'Other',
            method: methodSelect.value,
            recurring: Boolean(recEl && recEl.checked),
            frequency: freqEl ? freqEl.value : 'Monthly'
          });
          setTimeout(renderPresets, 400);
        }
      }
      manualCategoryPicked = false;
      autoFilledSalarySource = false;
    });

    form.addEventListener('reset', () => {
      manualCategoryPicked = false;
      autoFilledSalarySource = false;
      setTimeout(() => {
        syncCategoryPills();
        syncMethodPills();
        syncRepeatUI();
        setNotesOpen(false);
        if (repeatDayEl) repeatDayEl.value = '';
      }, 10);
    });

    // Expose sync helpers for startEdit() and post-save state restoration
    window.SpendWiseQuick._syncForm = function () {
      manualCategoryPicked = true;
      syncCategoryPills();
      syncMethodPills();
      syncRepeatUI();
      const hasNotes = Boolean(notesEl && notesEl.value.trim());
      setNotesOpen(hasNotes);
    };
    window.SpendWiseQuick._syncPills = function () {
      syncCategoryPills();
      syncMethodPills();
      syncRepeatUI();
    };
  }

  // --- Bulk / SMS / CSV Import Modal ---
  function openBulkModal(kind, onDone) {
    const existing = document.getElementById('swBulkModal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.className = 'sw-modal-overlay';
    modal.id = 'swBulkModal';
    modal.innerHTML = `
      <div class="sw-modal-card" role="dialog" aria-modal="true" aria-labelledby="swBulkTitle">
        <div class="sw-modal-head">
          <div>
            <h3 id="swBulkTitle">Bulk / SMS / CSV Import (${kind === 'income' ? 'Income' : 'Expenses'})</h3>
            <p>Paste multiple lines, bank/UPI SMS alerts, or CSV rows (name, amount, category, YYYY-MM-DD, method).</p>
          </div>
          <button type="button" class="sw-modal-close" aria-label="Close">&times;</button>
        </div>
        <textarea id="swBulkText" class="sw-bulk-textarea" placeholder="${kind === 'income'
          ? 'Salary 45000 bank\nFreelance design 12000 upi\nCredited INR 1,500 towards Interest'
          : 'Swiggy 320 upi\nUber 180 cash yesterday\nDebited Rs.450.00 at Amazon via UPI\nCoffee, 60, Food, ${localDateStr(0)}, UPI'}"></textarea>
        <div class="sw-bulk-preview" id="swBulkPreview">Paste entries above to preview parsed transactions.</div>
        <div class="sw-modal-foot">
          <button type="button" class="btn ghost sw-bulk-cancel">Cancel</button>
          <button type="button" class="btn sw-bulk-import" id="swBulkImportBtn" disabled>Import Valid Entries</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    requestAnimationFrame(() => modal.classList.add('open'));

    const ta = modal.querySelector('#swBulkText');
    const preview = modal.querySelector('#swBulkPreview');
    const importBtn = modal.querySelector('#swBulkImportBtn');
    let parsedRows = [];

    function close() {
      modal.classList.remove('open');
      setTimeout(() => modal.remove(), 200);
    }

    modal.querySelector('.sw-modal-close').addEventListener('click', close);
    modal.querySelector('.sw-bulk-cancel').addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    ta.addEventListener('input', () => {
      parsedRows = parseBatch(ta.value, kind);
      const valid = parsedRows.filter(r => r.ok);
      if (!parsedRows.length) {
        preview.innerHTML = 'Paste entries above to preview parsed transactions.';
        importBtn.disabled = true;
        return;
      }
      importBtn.disabled = valid.length === 0;
      importBtn.textContent = `Import ${valid.length} Valid ${valid.length === 1 ? 'Entry' : 'Entries'}`;
      preview.innerHTML = parsedRows.slice(0, 12).map(r => {
        if (!r.ok) {
          return `<div class="sw-bulk-row bad"><span>Invalid: ${esc(r.raw)}</span><small>${esc(r.error)}</small></div>`;
        }
        const it = r.item;
        const label = kind === 'income' ? it.source : it.description;
        const dt = kind === 'income' ? it.income_date : it.expense_date;
        const m = kind === 'income' ? it.account : it.payment_method;
        return `<div class="sw-bulk-row ok"><span><b>${esc(label)}</b> · ${esc(it.category)} · ${esc(m)} · ${esc(dt)}</span><b>${formatMoney(it.amount)}</b></div>`;
      }).join('') + (parsedRows.length > 12 ? `<div class="sw-bulk-more">+ ${parsedRows.length - 12} more lines</div>` : '');
    });

    importBtn.addEventListener('click', async () => {
      const items = parsedRows.filter(r => r.ok).map(r => r.item);
      if (!items.length) return;
      importBtn.disabled = true;
      importBtn.textContent = 'Importing...';
      try {
        const res = await fetch(kind === 'income' ? '/api/income/bulk' : '/api/expenses/bulk', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) throw new Error(data.message || 'Import failed');
        if (window.showToast) window.showToast(data.message || `Imported ${items.length} entries!`, 'success');
        if (window.spendwiseConfetti) window.spendwiseConfetti();
        close();
        if (typeof onDone === 'function') onDone();
      } catch (err) {
        if (window.showToast) window.showToast(err.message || 'Import failed', 'error');
        importBtn.disabled = false;
        importBtn.textContent = `Import ${items.length} Valid Entries`;
      }
    });

    setTimeout(() => ta.focus(), 60);
  }

  // --- Global Quick-Add Modal (Available on ALL Logged-In Pages) ---
  function openModal(defaultKind) {
    const existing = document.getElementById('swQuickModal');
    if (existing) existing.remove();

    let kind = defaultKind === 'income' ? 'income' : 'expense';
    let manualCat = false;

    const modal = document.createElement('div');
    modal.className = 'sw-modal-overlay';
    modal.id = 'swQuickModal';
    modal.innerHTML = `
      <div class="sw-modal-card sw-quick-card" role="dialog" aria-modal="true" aria-labelledby="swQuickTitle">
        <div class="sw-modal-head">
          <div>
            <h3 id="swQuickTitle">Quick Add Transaction</h3>
            <p>Type naturally (e.g. <code>Swiggy 320 upi</code>) or tap a preset below.</p>
          </div>
          <button type="button" class="sw-modal-close" aria-label="Close">&times;</button>
        </div>

        <div class="sw-type-switch" role="tablist">
          <button type="button" class="sw-type-btn ${kind === 'expense' ? 'active' : ''}" data-kind="expense">Expense</button>
          <button type="button" class="sw-type-btn ${kind === 'income' ? 'active' : ''}" data-kind="income">Income</button>
        </div>

        <div class="sw-smart-input-wrap" style="margin-bottom:10px;">
          <label for="swModalSmart" class="sw-sr-select">Quick-Add transaction line</label>
          <input type="text" class="sw-smart-input" id="swModalSmart" placeholder='e.g. "250 chai" or "Salary 50000 today"' autocomplete="off">
          <button type="button" class="sw-smart-apply" id="swModalInstant">Add Now</button>
        </div>

        <div class="sw-presets-row" id="swModalPresets" style="margin-bottom:14px;"></div>

        <form id="swModalForm" class="sw-modal-form" novalidate>
          <div class="sw-modal-grid">
            <div class="sw-mf">
              <label id="swModalNameLbl" for="swModalName">${kind === 'income' ? 'Income source *' : 'Expense name *'}</label>
              <input id="swModalName" type="text" required maxlength="150" placeholder="${kind === 'income' ? 'e.g. Monthly Salary' : 'e.g. Grocery shopping'}">
            </div>
            <div class="sw-mf">
              <label for="swModalAmt">Amount (${getSym()}) *</label>
              <input id="swModalAmt" type="number" min="0.01" step="0.01" required placeholder="0.00">
              <div class="sw-mini-chips">
                <span class="sw-chips-hint">Add:</span>
                <button type="button" class="sw-mini-chip" data-amt="100">+${getSym()}100</button>
                <button type="button" class="sw-mini-chip" data-amt="500">+${getSym()}500</button>
                <button type="button" class="sw-mini-chip" data-amt="1000">+${getSym()}1,000</button>
                <button type="button" class="sw-mini-chip sw-chip-clear" id="swModalAmtClear">Clear</button>
              </div>
            </div>
            <div class="sw-mf full">
              <label>Category *</label>
              <div class="sw-pill-grid" id="swModalCats"></div>
              <div class="sw-budget-hint" id="swModalBudgetHint" style="display:none;"></div>
            </div>
            <div class="sw-mf">
              <label id="swModalMethodLbl">${kind === 'income' ? 'Account' : 'Payment Method'}</label>
              <div class="sw-pill-grid" id="swModalMethods"></div>
            </div>
            <div class="sw-mf">
              <label for="swModalDate">Date *</label>
              <input id="swModalDate" type="date" required value="${localDateStr(0)}">
              <div class="sw-mini-chips">
                <button type="button" class="sw-mini-chip" data-day="0">Today</button>
                <button type="button" class="sw-mini-chip" data-day="-1">Yesterday</button>
              </div>
            </div>
          </div>

          <div class="sw-modal-foot">
            <a id="swModalFullLink" href="${kind === 'income' ? '/income' : '/expenses'}" class="sw-modal-full-link">Open full ${kind} page →</a>
            <div style="display:flex;gap:10px;">
              <button type="button" class="btn ghost sw-modal-cancel">Cancel</button>
              <button type="submit" class="btn" id="swModalSubmit">Save ${kind === 'income' ? 'Income' : 'Expense'}</button>
            </div>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);
    requestAnimationFrame(() => modal.classList.add('open'));

    const smartEl = modal.querySelector('#swModalSmart');
    const nameEl = modal.querySelector('#swModalName');
    const amtEl = modal.querySelector('#swModalAmt');
    const dateEl = modal.querySelector('#swModalDate');
    const catsEl = modal.querySelector('#swModalCats');
    const methodsEl = modal.querySelector('#swModalMethods');
    const presetsEl = modal.querySelector('#swModalPresets');
    const submitBtn = modal.querySelector('#swModalSubmit');
    const fullLink = modal.querySelector('#swModalFullLink');
    const modalBudgetHint = modal.querySelector('#swModalBudgetHint');

    let selectedCat = '';
    let selectedMethod = kind === 'income' ? 'Bank Account' : 'UPI';

    function refreshModalBudgetHint() {
      if (kind !== 'expense') {
        if (modalBudgetHint) modalBudgetHint.style.display = 'none';
        return;
      }
      updateBudgetHint(modalBudgetHint, selectedCat, amtEl.value, dateEl.value);
    }

    fetchBudgetsOnce(false).then(refreshModalBudgetHint);

    if (window.SpendWisePolicy) {
      window.SpendWisePolicy.applyToInput(dateEl);
    }

    function renderKindState() {
      manualCat = false;
      const cats = kind === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
      const methods = kind === 'income' ? INCOME_ACCOUNTS : EXPENSE_METHODS;
      const presets = kind === 'income' ? INCOME_PRESETS : EXPENSE_PRESETS;
      if (!cats.some(c => c.value === selectedCat)) selectedCat = cats[0].value;
      if (!methods.includes(selectedMethod)) selectedMethod = methods[0];

      modal.querySelector('#swModalNameLbl').textContent = kind === 'income' ? 'Income source *' : 'Expense name *';
      nameEl.placeholder = kind === 'income' ? 'e.g. Monthly Salary' : 'e.g. Grocery shopping';
      modal.querySelector('#swModalMethodLbl').textContent = kind === 'income' ? 'Account' : 'Payment Method';
      submitBtn.textContent = kind === 'income' ? 'Save Income' : 'Save Expense';
      fullLink.href = kind === 'income' ? '/income' : '/expenses';
      fullLink.textContent = `Open full ${kind} page →`;

      catsEl.innerHTML = cats.map(c =>
        `<button type="button" class="sw-pill-opt ${c.value === selectedCat ? 'active' : ''}" aria-pressed="${c.value === selectedCat ? 'true' : 'false'}" data-cat="${esc(c.value)}"><svg class="ic sw-pill-check" aria-hidden="true"><use href="#i-check" /></svg><span>${esc(c.value)}</span></button>`
      ).join('');
      methodsEl.innerHTML = methods.map(m =>
        `<button type="button" class="sw-pill-opt ${m === selectedMethod ? 'active' : ''}" aria-pressed="${m === selectedMethod ? 'true' : 'false'}" data-method="${esc(m)}"><svg class="ic sw-pill-check" aria-hidden="true"><use href="#i-check" /></svg><span>${esc(m)}</span></button>`
      ).join('');

      const last = getLastEntry(kind);
      const chips = [];
      if (last && last.name && last.amount) {
        chips.push(`<button type="button" class="sw-chip sw-chip-repeat" data-preset="repeat">Repeat: ${esc(last.name)} (${formatMoney(last.amount)})</button>`);
      }
      presets.forEach((p, idx) => {
        chips.push(`<button type="button" class="sw-chip" data-preset="${idx}">${esc(p.label)} · ${formatMoney(p.amount)}</button>`);
      });
      presetsEl.innerHTML = chips.join('');
      refreshModalBudgetHint();
    }
    renderKindState();

    function close() {
      modal.classList.remove('open');
      setTimeout(() => modal.remove(), 200);
    }

    modal.querySelector('.sw-modal-close').addEventListener('click', close);
    modal.querySelector('.sw-modal-cancel').addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    modal.querySelectorAll('.sw-type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        kind = btn.dataset.kind;
        modal.querySelectorAll('.sw-type-btn').forEach(b => b.classList.toggle('active', b === btn));
        selectedCat = '';
        renderKindState();
      });
    });

    catsEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      manualCat = true;
      selectedCat = btn.dataset.cat;
      catsEl.querySelectorAll('.sw-pill-opt').forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (kind === 'income' && selectedCat === 'Salary' && !nameEl.value.trim()) {
        nameEl.value = 'Salary';
      }
      refreshModalBudgetHint();
    });

    methodsEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-method]');
      if (!btn) return;
      selectedMethod = btn.dataset.method;
      methodsEl.querySelectorAll('.sw-pill-opt').forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    });

    modal.querySelectorAll('[data-amt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = parseFloat(amtEl.value) || 0;
        amtEl.value = (cur + Number(btn.dataset.amt)).toFixed(0);
        refreshModalBudgetHint();
      });
    });
    modal.querySelector('#swModalAmtClear')?.addEventListener('click', () => {
      amtEl.value = '';
      refreshModalBudgetHint();
      amtEl.focus();
    });

    amtEl.addEventListener('input', refreshModalBudgetHint);
    dateEl.addEventListener('change', refreshModalBudgetHint);

    modal.querySelectorAll('[data-day]').forEach(btn => {
      btn.addEventListener('click', () => {
        dateEl.value = localDateStr(Number(btn.dataset.day));
      });
    });

    presetsEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-preset]');
      if (!btn) return;
      const key = btn.dataset.preset;
      const presets = kind === 'income' ? INCOME_PRESETS : EXPENSE_PRESETS;
      const p = key === 'repeat' ? getLastEntry(kind) : presets[Number(key)];
      if (!p) return;
      selectedCat = p.category;
      selectedMethod = p.method || selectedMethod;
      dateEl.value = localDateStr(0);
      renderKindState();
      manualCat = true;
      nameEl.value = p.name;
      amtEl.value = p.amount;
    });

    nameEl.addEventListener('input', () => {
      if (manualCat) return;
      const sug = matchHistoryCategory(nameEl.value, kind) || suggestCategory(nameEl.value, kind);
      if (sug && sug !== selectedCat) {
        selectedCat = sug;
        catsEl.querySelectorAll('.sw-pill-opt').forEach(b => {
          const active = b.dataset.cat === selectedCat;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }
    });

    function applySmart(parsed) {
      if (!parsed) return;
      if (parsed.kind !== kind) {
        kind = parsed.kind;
        modal.querySelectorAll('.sw-type-btn').forEach(b => b.classList.toggle('active', b.dataset.kind === kind));
        renderKindState();
      }
      nameEl.value = parsed.name;
      if (parsed.amount) amtEl.value = parsed.amount;
      selectedCat = parsed.category;
      selectedMethod = parsed.method;
      dateEl.value = parsed.date;
      catsEl.querySelectorAll('.sw-pill-opt').forEach(b => b.classList.toggle('active', b.dataset.cat === selectedCat));
      methodsEl.querySelectorAll('.sw-pill-opt').forEach(b => b.classList.toggle('active', b.dataset.method === selectedMethod));
    }

    smartEl.addEventListener('input', () => {
      const parsed = parseSmartLine(smartEl.value, 'auto');
      if (parsed && smartEl.value.trim()) applySmart(parsed);
    });

    async function saveEntry(e) {
      if (e) e.preventDefault();
      const name = nameEl.value.trim();
      const amount = parseFloat(amtEl.value);
      const dt = dateEl.value;
      if (!name || !amount || amount <= 0 || !dt) {
        if (window.showToast) window.showToast('Please enter a name, valid amount, and date.', 'error');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Saving...';

      const endpoint = kind === 'income' ? '/api/income' : '/api/expenses';
      const payload = kind === 'income'
        ? { source: name, amount, category: selectedCat, income_date: dt, account: selectedMethod, recurring: false, frequency: null, notes: '' }
        : { description: name, amount, category: selectedCat, expense_date: dt, payment_method: selectedMethod, recurring: false, frequency: null, notes: '' };

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) throw new Error(data.message || 'Could not save entry');

        saveLastEntry(kind, { name, amount, category: selectedCat, method: selectedMethod, recurring: false });
        saveHistoryEntry(kind, name, selectedCat);
        if (window.showToast) window.showToast(`${kind === 'income' ? 'Income' : 'Expense'} added: ${name} (${formatMoney(amount)})`, 'success');
        if (kind === 'income' && window.spendwiseConfetti) window.spendwiseConfetti();
        close();
        window.dispatchEvent(new CustomEvent('spendwise-data-changed', { detail: { kind } }));
      } catch (err) {
        if (window.showToast) window.showToast(err.message || 'Save failed', 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = kind === 'income' ? 'Save Income' : 'Save Expense';
      }
    }

    modal.querySelector('#swModalForm').addEventListener('submit', saveEntry);
    modal.querySelector('#swModalInstant').addEventListener('click', () => {
      const parsed = parseSmartLine(smartEl.value, 'auto');
      if (!parsed || !parsed.amount) {
        if (window.showToast) window.showToast('Include an amount, e.g. "Swiggy 320 upi"', 'error');
        smartEl.focus();
        return;
      }
      applySmart(parsed);
      saveEntry();
    });
    smartEl.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        modal.querySelector('#swModalInstant').click();
      }
    });

    setTimeout(() => smartEl.focus(), 60);
  }

  // --- Due Recurring Banner ---
  async function renderDueBanner(containerSelector, filterKind) {
    const host = document.querySelector(containerSelector);
    if (!host) return;
    if (sessionStorage.getItem('sw_recurring_dismissed') === '1') return;

    try {
      const res = await fetch('/api/recurring/due', { headers: { Accept: 'application/json' } });
      if (!res.ok) return;
      const data = await res.json();
      let due = (data && data.due) || [];
      if (filterKind) due = due.filter(d => d.kind === filterKind);

      const old = document.getElementById('swRecurringBanner');
      if (old) old.remove();
      if (!due.length) return;

      const summary = due.slice(0, 3).map(d => `${esc(d.title)} (${formatMoney(d.amount)})`).join(', ') +
        (due.length > 3 ? ` +${due.length - 3} more` : '');

      const banner = document.createElement('div');
      banner.className = 'sw-rec-banner';
      banner.id = 'swRecurringBanner';
      banner.innerHTML = `
        <div class="sw-rec-left">
          <svg class="ic" aria-hidden="true" style="color:var(--primary)"><use href="#i-calendar" /></svg>
          <div>
            <b>${due.length} recurring ${due.length === 1 ? 'item is' : 'items are'} due today</b>
            <span>${summary}</span>
          </div>
        </div>
        <div class="sw-rec-actions">
          <button type="button" class="btn" id="swLogDueBtn">Log ${due.length === 1 ? 'It' : 'All'} Now</button>
          <button type="button" class="btn ghost" id="swDismissDueBtn">Later</button>
        </div>
      `;
      host.prepend(banner);

      banner.querySelector('#swDismissDueBtn').addEventListener('click', () => {
        sessionStorage.setItem('sw_recurring_dismissed', '1');
        banner.remove();
      });

      banner.querySelector('#swLogDueBtn').addEventListener('click', async function () {
        this.disabled = true;
        this.textContent = 'Logging...';
        try {
          const r = await fetch('/api/recurring/log', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ items: due.map(d => ({ kind: d.kind, id: d.id })) })
          });
          const resp = await r.json().catch(() => ({}));
          if (!r.ok || !resp.success) throw new Error(resp.message || 'Could not log recurring items');
          if (window.showToast) window.showToast(resp.message || 'Recurring items logged!', 'success');
          banner.remove();
          window.dispatchEvent(new CustomEvent('spendwise-data-changed', { detail: { kind: filterKind || 'all' } }));
        } catch (err) {
          if (window.showToast) window.showToast(err.message || 'Could not log items', 'error');
          this.disabled = false;
          this.textContent = `Log ${due.length === 1 ? 'It' : 'All'} Now`;
        }
      });
    } catch (_) {}
  }

  // --- Global Topbar "+ Quick Add" Button & Ctrl+K Shortcut ---
  function initGlobalQuickAdd() {
    if (window.__swQuickBooted) return;
    window.__swQuickBooted = true;

    const isAppPage = ['/dashboard', '/income', '/expenses', '/budget', '/reports', '/goals', '/settings'].some(p => location.pathname.startsWith(p));
    if (!isAppPage) return;

    const topActions = document.querySelector('.top-actions');
    if (topActions && !document.getElementById('swTopQuickAdd')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'swTopQuickAdd';
      btn.className = 'sw-quick-trigger';
      btn.title = 'Quick Add Transaction (Ctrl+K)';
      btn.innerHTML = `<svg class="ic" style="width:16px;height:16px;"><use href="#i-plus" /></svg><span>Quick Add</span>`;
      btn.addEventListener('click', () => {
        const defaultKind = location.pathname.startsWith('/income') ? 'income' : 'expense';
        openModal(defaultKind);
      });
      topActions.prepend(btn);
    }

    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const defaultKind = location.pathname.startsWith('/income') ? 'income' : 'expense';
        openModal(defaultKind);
      }
    });
  }

  window.SpendWiseQuick = {
    parseSmartLine,
    parseBatch,
    suggestCategory,
    recordHistory,
    enhanceFormPage,
    openBulkModal,
    openModal,
    renderDueBanner
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobalQuickAdd);
  } else {
    initGlobalQuickAdd();
  }
})();
