// Initialize Lucide Vector Icons
if (typeof lucide !== 'undefined') {
  lucide.createIcons();
}

// State Management
let lang = localStorage.getItem('ka4hok_lang') || 'en';
let activeCategory = 'startup';
let count = 14832;

// Update languages UI state
function setLang(newLang) {
  lang = newLang;
  localStorage.setItem('ka4hok_lang', lang);
  
  // Update document attribute
  document.documentElement.setAttribute('lang', lang);

  // Update active classes on language switcher buttons
  const enBtn = document.getElementById('lang-en-btn');
  const ruBtn = document.getElementById('lang-ru-btn');
  if (enBtn && ruBtn) {
    if (newLang === 'en') {
      enBtn.className = "px-2 py-1 rounded-full font-bold transition-all duration-200 bg-white text-black";
      ruBtn.className = "px-2 py-1 rounded-full font-bold transition-all duration-200 text-gray-400 hover:text-white";
    } else {
      ruBtn.className = "px-2 py-1 rounded-full font-bold transition-all duration-200 bg-white text-black";
      enBtn.className = "px-2 py-1 rounded-full font-bold transition-all duration-200 text-gray-400 hover:text-white";
    }
  }

  // Update input and contact placeholders
  updatePlaceholders();
}

function updatePlaceholders() {
  const contactName = document.getElementById('contact-name');
  const contactEmail = document.getElementById('contact-email');
  const contactMessage = document.getElementById('contact-message');
  const sandboxInput = document.getElementById('sandbox-input');

  if (contactName) contactName.placeholder = lang === 'en' ? 'Your Name' : 'Ваше имя';
  if (contactEmail) contactEmail.placeholder = lang === 'en' ? 'Email Address' : 'Email адрес';
  if (contactMessage) contactMessage.placeholder = lang === 'en' ? 'Your Message' : 'Ваше сообщение';

  if (sandboxInput) {
    if (activeCategory === 'startup') {
      sandboxInput.placeholder = lang === 'en' ? 'e.g. Build an AI SaaS platform' : 'например, Создать AI SaaS платформу';
    } else if (activeCategory === 'travel') {
      sandboxInput.placeholder = lang === 'en' ? 'e.g. 10-day vacation in Switzerland' : 'например, 10-дневный отпуск в Швейцарии';
    } else {
      sandboxInput.placeholder = lang === 'en' ? 'e.g. Total cost of owning a Tesla Model 3' : 'например, Общая стоимость владения Tesla Model 3';
    }
  }
}

// Spotlight Cards hover glow effect
document.querySelectorAll('.spotlight-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
  });
});

// Split title characters for staggering loading animation
const heroTitle = document.getElementById('hero-title');
if (heroTitle) {
  const originalText = heroTitle.innerText;
  heroTitle.innerHTML = '';
  originalText.split('').forEach((char, idx) => {
    const span = document.createElement('span');
    span.innerText = char;
    span.className = 'inline-block transition-all duration-300 hover:text-indigo-400 hover:scale-115 cursor-pointer transform';
    span.style.animation = 'fadeInBlur 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards';
    span.style.animationDelay = `${idx * 0.1}s`;
    span.style.opacity = '0';
    if (char === ' ') {
      span.style.whiteSpace = 'pre';
    }
    heroTitle.appendChild(span);
  });
}

// Visitor Counter Ticking
const visitorCounter = document.getElementById('visitor-counter');
if (visitorCounter) {
  let current = 0;
  const target = 14832;
  const increment = Math.ceil(target / 80);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      visitorCounter.innerText = target.toLocaleString();
      clearInterval(timer);
      
      // Dynamic Ticker
      setInterval(() => {
        count += Math.floor(Math.random() * 2) + 1;
        visitorCounter.innerText = count.toLocaleString();
      }, 3500);
    } else {
      visitorCounter.innerText = current.toLocaleString();
    }
  }, 12);
}

// Stat Counters Animation
function animateValue(obj, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    obj.innerHTML = Math.floor(progress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

document.querySelectorAll('.stat-counter').forEach(counter => {
  const target = parseInt(counter.getAttribute('data-target'));
  animateValue(counter, 0, target, 1200);
});

// Active Section Observer for Navigation highlighting
const observerOptions = {
  root: null,
  rootMargin: '-30% 0px -50% 0px',
  threshold: 0
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      document.querySelectorAll('nav a').forEach(el => {
        el.classList.remove('text-white', 'font-semibold');
        el.classList.add('text-gray-400');
        const indicator = el.querySelector('.nav-indicator');
        if (indicator) indicator.classList.add('opacity-0');
      });

      const activeLink = document.getElementById(`nav-link-${id}`);
      if (activeLink) {
        activeLink.classList.remove('text-gray-400');
        activeLink.classList.add('text-white', 'font-semibold');
        const indicator = activeLink.querySelector('.nav-indicator');
        if (indicator) indicator.classList.remove('opacity-0');
      }
    }
  });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// Sandbox category selector
function selectSandboxCategory(cat) {
  activeCategory = cat;
  
  const categories = ['startup', 'travel', 'product'];
  categories.forEach(c => {
    const btn = document.getElementById(`sandbox-cat-${c}`);
    if (btn) {
      if (c === cat) {
        btn.className = "px-4 py-1.5 rounded-full uppercase tracking-wider transition-all duration-200 bg-white text-black shadow-md";
      } else {
        btn.className = "px-4 py-1.5 rounded-full uppercase tracking-wider transition-all duration-200 text-gray-400 hover:text-white";
      }
    }
  });

  // Hide output, show empty state
  const emptyState = document.getElementById('sandbox-empty-state');
  const loadingState = document.getElementById('sandbox-loading-state');
  const outputState = document.getElementById('sandbox-output-state');

  if (emptyState) emptyState.classList.remove('hidden');
  if (loadingState) loadingState.classList.add('hidden');
  if (outputState) outputState.classList.add('hidden');

  updatePlaceholders();
}

// Form transmission handles
function handleCalculate(e) {
  e.preventDefault();
  const input = document.getElementById('sandbox-input');
  if (!input || !input.value.trim()) return;

  const query = input.value.trim();

  // UI States Switching
  const emptyState = document.getElementById('sandbox-empty-state');
  const outputState = document.getElementById('sandbox-output-state');
  const loadingState = document.getElementById('sandbox-loading-state');

  if (emptyState) emptyState.classList.add('hidden');
  if (outputState) outputState.classList.add('hidden');
  if (loadingState) loadingState.classList.remove('hidden');

  // Progress Ticking
  const progressEl = document.getElementById('sandbox-progress');
  const terminalEl = document.getElementById('sandbox-terminal-log');
  
  if (progressEl) progressEl.style.width = '0%';
  
  const logs_en = [
    "Initializing secure sandbox...",
    "Calibrating machine learning indexes...",
    "Synthesizing expense models...",
    "Finalizing cost breakdown..."
  ];
  const logs_ru = [
    "Инициализация безопасной песочницы...",
    "Калибровка индексов машинного обучения...",
    "Синтез моделей расходов...",
    "Финальное распределение бюджета..."
  ];
  const logs = lang === 'en' ? logs_en : logs_ru;

  let step = 0;
  const progressTimer = setInterval(() => {
    step += 4;
    if (progressEl) progressEl.style.width = `${step}%`;
    
    if (terminalEl) {
      if (step === 20) terminalEl.innerText = logs[0];
      if (step === 50) terminalEl.innerText = logs[1];
      if (step === 75) terminalEl.innerText = logs[2];
      if (step === 95) terminalEl.innerText = logs[3];
    }

    if (step >= 100) {
      clearInterval(progressTimer);
      renderSandboxResults(query);
    }
  }, 40);
}

function renderSandboxResults(query) {
  // Hide loading state, show outputs
  const loadingState = document.getElementById('sandbox-loading-state');
  if (loadingState) loadingState.classList.add('hidden');

  const outputState = document.getElementById('sandbox-output-state');
  if (outputState) outputState.classList.remove('hidden');

  let title = query;
  let items = [];
  let breakdownTitle = lang === 'en' ? 'SaaS Bootstrap Cost (Year 1)' : 'Запуск SaaS стартапа (Год 1)';
  let period = lang === 'en' ? 'Est. First Year Budget' : 'Бюджет первого года';
  let tip = "";

  const lowerQuery = query.toLowerCase();

  // Computing Logic
  if (activeCategory === 'travel' || lowerQuery.includes('trip') || lowerQuery.includes('travel') || lowerQuery.includes('vacation') || lowerQuery.includes('поезд') || lowerQuery.includes('путеш') || lowerQuery.includes('отпуск')) {
    breakdownTitle = lang === 'en' ? 'Travel Budget Breakdown' : 'Распределение бюджета на поездку';
    period = lang === 'en' ? 'Est. Total Trip Cost' : 'Итоговая стоимость поездки';
    
    const isPremium = lowerQuery.includes('luxury') || lowerQuery.includes('premium') || lowerQuery.includes('премиум') || lowerQuery.includes('люкс');
    let multiplier = isPremium ? 2.5 : 1;

    items = [
      { name_en: 'Flights & Transit', name_ru: 'Перелеты и транспорт', cost: Math.round(650 * multiplier), percentage: 35, icon: '✈️' },
      { name_en: 'Accommodation / Hotels', name_ru: 'Проживание / Отели', cost: Math.round(580 * multiplier), percentage: 31, icon: '🏨' },
      { name_en: 'Dining & Food Experiences', name_ru: 'Питание и рестораны', cost: Math.round(350 * multiplier), percentage: 19, icon: '🍽️' },
      { name_en: 'Activities & Sightseeing', name_ru: 'Развлечения и экскурсии', cost: Math.round(280 * multiplier), percentage: 15, icon: '🎟️' }
    ];

    const total = items.reduce((acc, i) => acc + i.cost, 0);
    if (total > 4000) {
      tip = lang === 'en' 
        ? "AI Recommendation: High budget indicator. Booking flights 6 weeks in advance and choosing dynamic apartment spaces can yield up to 18% savings."
        : "ИИ-Совет: Высокий бюджет. Бронирование билетов за 6 недель и выбор апартаментов вместо премиум-отелей сэкономят до 18%.";
    } else {
      tip = lang === 'en'
        ? "AI Recommendation: Excellent budget model. Consider utilizing localized multi-day rail passes to minimize ground transit overhead."
        : "ИИ-Совет: Оптимальный бюджет. Используйте локальные проездные на транспорт для минимизации расходов на передвижение.";
    }

  } else if (activeCategory === 'product' || lowerQuery.includes('buy') || lowerQuery.includes('phone') || lowerQuery.includes('laptop') || lowerQuery.includes('car') || lowerQuery.includes('tesla') || lowerQuery.includes('купить') || lowerQuery.includes('ноутбук') || lowerQuery.includes('машин')) {
    breakdownTitle = lang === 'en' ? 'Total Cost of Ownership (1-Year)' : 'Общая стоимость владения (1 год)';
    period = lang === 'en' ? 'Est. Annual Value' : 'Годовая оценка';
    
    let itemPrice = 1200;
    if (lowerQuery.includes('car') || lowerQuery.includes('tesla') || lowerQuery.includes('vehicle') || lowerQuery.includes('машин') || lowerQuery.includes('тесл')) {
      itemPrice = 48000;
    } else if (lowerQuery.includes('macbook') || lowerQuery.includes('laptop') || lowerQuery.includes('computer') || lowerQuery.includes('ноутбук')) {
      itemPrice = 2500;
    }

    items = [
      { name_en: 'Upfront Purchase Price', name_ru: 'Стоимость покупки', cost: Math.round(itemPrice * 0.85), percentage: 85, icon: '📦' },
      { name_en: 'Taxes & Setup', name_ru: 'Налоги и настройка', cost: Math.round(itemPrice * 0.08), percentage: 8, icon: '🧾' },
      { name_en: 'Accessories & Upgrades', name_ru: 'Аксессуары и обновления', cost: Math.round(itemPrice * 0.05), percentage: 5, icon: '🔌' },
      { name_en: 'Maintenance Index', name_ru: 'Индекс обслуживания', cost: Math.round(itemPrice * 0.02), percentage: 2, icon: '🛠️' }
    ];

    const total = items.reduce((acc, i) => acc + i.cost, 0);
    if (total > 8000) {
      tip = lang === 'en'
        ? "AI Recommendation: Premium purchase index. Make sure to audit the year-over-year asset depreciation. Certified pre-owned alternatives are highly recommended."
        : "ИИ-Совет: Премиальный индекс покупки. Оцените уровень амортизации товара за 1 год; рассмотрите покупку сертифицированной б/у техники.";
    } else {
      tip = lang === 'en'
        ? "AI Recommendation: High value rating. Opt for certified manufacturer refurbished units to bypass up to 20% in standard margins."
        : "ИИ-Совет: Отличная сделка. Покупка в официальных реновированных магазинах производителя сохранит до 20% бюджета без потери качества.";
    }

  } else {
    // Startup / SaaS
    breakdownTitle = lang === 'en' ? 'SaaS Bootstrap Cost (Year 1)' : 'Запуск SaaS стартапа (Год 1)';
    period = lang === 'en' ? 'Est. First Year Budget' : 'Бюджет первого года';
    
    const isEnterprise = lowerQuery.includes('scale') || lowerQuery.includes('enterprise') || lowerQuery.includes('complex') || lowerQuery.includes('масштаб');
    let multiplier = isEnterprise ? 4.5 : 1;

    items = [
      { name_en: 'Cloud Infrastructure & API Tokens', name_ru: 'Облака и токены ИИ API', cost: Math.round(1900 * multiplier), percentage: 22, icon: '☁️' },
      { name_en: 'Development & Frameworks', name_ru: 'Разработка и лицензии', cost: Math.round(3400 * multiplier), percentage: 40, icon: '💻' },
      { name_en: 'Marketing & Acquisition', name_ru: 'Маркетинг и трафик', cost: Math.round(2100 * multiplier), percentage: 25, icon: '📣' },
      { name_en: 'Legal & Admin Stack', name_ru: 'Юридические расходы и админы', cost: Math.round(1100 * multiplier), percentage: 13, icon: '⚖️' }
    ];

    tip = lang === 'en'
      ? "AI Recommendation: Lean startup architecture. Rely heavily on zero-fixed-cost services (Firebase Auth, Vercel edge runtime) to extend runway."
      : "ИИ-Совет: Максимально экономичный стек. Используйте бесплатные тарифные планы облаков (Firebase Auth, Vercel) для увеличения срока жизни проекта.";
  }

  const totalSum = items.reduce((acc, i) => acc + i.cost, 0);

  // Render Titles
  const resTitle = document.getElementById('sandbox-result-title');
  const resPeriod = document.getElementById('sandbox-result-period');
  const bdownTitle = document.getElementById('sandbox-breakdown-title');
  const resTip = document.getElementById('sandbox-result-tip');

  if (resTitle) resTitle.innerText = title;
  if (resPeriod) resPeriod.innerText = period;
  if (bdownTitle) bdownTitle.innerText = breakdownTitle;
  if (resTip) resTip.innerText = tip;

  // Animate counter for total cost
  const totalValEl = document.getElementById('sandbox-result-total');
  if (totalValEl) animateValue(totalValEl, 0, totalSum, 1000);

  // Render Breakdown items
  const breakdownRows = document.getElementById('sandbox-breakdown-rows');
  if (breakdownRows) {
    breakdownRows.innerHTML = '';
    
    items.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'space-y-1.5';
      
      const label = lang === 'en' ? item.name_en : item.name_ru;
      
      row.innerHTML = `
        <div class="flex justify-between items-center text-xs">
          <span class="text-gray-300 font-medium flex items-center gap-1.5">
            <span>${item.icon}</span> ${label}
          </span>
          <span class="font-mono text-white font-semibold">$${item.cost.toLocaleString()}</span>
        </div>
        <div class="w-full bg-white/5 rounded-full h-1 overflow-hidden">
          <div class="bg-indigo-500 h-1 rounded-full transition-all duration-1000" style="width: 0%" id="bar-${index}"></div>
        </div>
      `;
      breakdownRows.appendChild(row);

      // Stagger row bar widths loading
      setTimeout(() => {
        const bar = document.getElementById(`bar-${index}`);
        if (bar) bar.style.width = `${item.percentage}%`;
      }, 50 + index * 100);
    });
  }

  // Parse Lucide Icons newly added if any
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// Copy email to clipboard
function handleCopyEmail() {
  navigator.clipboard.writeText('contact@ka4hok.ai');
  
  const icon = document.getElementById('copy-icon');
  const textEn = document.getElementById('copy-btn-text');
  const textRu = document.getElementById('copy-btn-text-ru');

  if (icon && textEn && textRu) {
    icon.setAttribute('data-lucide', 'check');
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
    
    textEn.innerText = "Email Copied!";
    textRu.innerText = "Email скопирован!";

    setTimeout(() => {
      icon.setAttribute('data-lucide', 'copy');
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
      textEn.innerText = "Copy Email Route";
      textRu.innerText = "Скопировать Email";
    }, 2000);
  }
}

// Contact Form submit
function handleContactSubmit(e) {
  e.preventDefault();
  
  const submitBtn = document.getElementById('contact-submit-btn');
  if (!submitBtn) return;

  const btnTextEn = submitBtn.querySelector('.lang-en');
  const btnTextRu = submitBtn.querySelector('.lang-ru');

  submitBtn.disabled = true;
  if (btnTextEn) btnTextEn.innerText = "Transmitting...";
  if (btnTextRu) btnTextRu.innerText = "Передача...";

  setTimeout(() => {
    // Hide success button state and show panel
    const successPanel = document.getElementById('contact-success-panel');
    if (successPanel) successPanel.classList.remove('hidden');
    
    // Clear inputs
    const contactName = document.getElementById('contact-name');
    const contactEmail = document.getElementById('contact-email');
    const contactMessage = document.getElementById('contact-message');

    if (contactName) contactName.value = '';
    if (contactEmail) contactEmail.value = '';
    if (contactMessage) contactMessage.value = '';

    // Reset button after 4 seconds
    setTimeout(() => {
      if (successPanel) successPanel.classList.add('hidden');
      submitBtn.disabled = false;
      if (btnTextEn) btnTextEn.innerText = "Submit Inquiries";
      if (btnTextRu) btnTextRu.innerText = "Отправить запрос";
    }, 4000);

  }, 1300);
}

// Ensure functions are globally accessible (needed for inline HTML event attributes on GitHub pages / static HTML)
window.setLang = setLang;
window.selectSandboxCategory = selectSandboxCategory;
window.handleCalculate = handleCalculate;
window.handleCopyEmail = handleCopyEmail;
window.handleContactSubmit = handleContactSubmit;

// Initialize state on load
document.addEventListener('DOMContentLoaded', () => {
  setLang(lang);
});
