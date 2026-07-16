// Initialize Lucide Vector Icons
if (typeof lucide !== 'undefined') {
  lucide.createIcons();
}

// State Management
let lang = localStorage.getItem('ka4hok_lang') || 'en';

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

  if (contactName) contactName.placeholder = lang === 'en' ? 'Your Name' : 'Ваше имя';
  if (contactEmail) contactEmail.placeholder = lang === 'en' ? 'Email Address' : 'Email адрес';
  if (contactMessage) contactMessage.placeholder = lang === 'en' ? 'Your Message' : 'Ваше сообщение';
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
window.handleCopyEmail = handleCopyEmail;
window.handleContactSubmit = handleContactSubmit;

// Initialize state on load
document.addEventListener('DOMContentLoaded', () => {
  setLang(lang);
});
