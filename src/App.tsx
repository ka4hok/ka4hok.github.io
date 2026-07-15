/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  DollarSign, 
  Plane, 
  ShoppingCart, 
  ArrowRight, 
  Github, 
  Mail, 
  Cpu, 
  Layers, 
  Copy, 
  Check, 
  Sparkles, 
  Globe, 
  Server, 
  Terminal,
  ExternalLink,
  Lock,
  Code,
  AlertCircle
} from 'lucide-react';

// Multilingual Dictionary
const t = {
  en: {
    tag: "Independent AI Developer",
    subtitle: "Building AI-powered products.",
    description: "I build modern AI web applications, startup experiments and useful tools powered by artificial intelligence.",
    viewProjects: "View Projects",
    github: "GitHub",
    scrollExplore: "Scroll Explore",
    featuredPortfolio: "Featured Portfolio",
    featuredProjects: "Featured Projects",
    portfolioDesc: "A curated selection of experiments and live products leveraging cutting-edge intelligence pipelines.",
    live: "Live",
    comingSoon: "Coming Soon",
    sandboxTitle: "HowMuch AI Sandbox",
    sandboxDesc: "Estimate the real cost of travel plans, bootstrap SaaS setups, or physical assets in real-time.",
    aboutTag: "The Architect",
    aboutTitle: "About Me",
    aboutText1: "Hi! I'm Ka4hok.",
    aboutText2: "I enjoy building AI-powered web applications and experimenting with startup ideas.",
    aboutText3: "My goal is to create useful products that people actually enjoy using. I pair modern machine learning pipelines with high-fidelity, high-speed frontend designs.",
    established: "Established",
    pipelines: "AI Core Pipelines",
    independent: "Independent",
    roadmapTag: "Product Life Cycle",
    roadmapTitle: "Product Roadmap",
    roadmapDesc: "Here is my real-time development vector. I continually iterate, test, and release modular utility nodes.",
    stackTag: "Engine Mechanics",
    stackTitle: "Tech Stack",
    stackDesc: "Curated frameworks and development components calibrated for absolute performance and seamless experience.",
    contactTag: "Inquiries & Channels",
    contactTitle: "Contact & Connections",
    contactDesc: "Interested in a project partnership, startup consultation, or custom AI product implementation? Message below.",
    primaryRoute: "Primary Route",
    activeChannels: "Active Channels",
    yourName: "Your Name",
    emailAddress: "Email Address",
    message: "Your Message",
    sending: "Transmitting...",
    sendMessage: "Submit Inquiries",
    thankYou: "Transmission Complete",
    thankYouSub: "Your inquiry has been logged successfully. I will reach out shortly.",
    interactiveTool: "Interactive Tool",
    productModel: "Product Model",
    latestUpdatesTag: "Changelog Vector",
    latestUpdatesTitle: "Latest Updates",
    latestUpdatesDesc: "Chronicle of public launches, system calibrations, and planned upgrades.",
    statsProjects: "Projects",
    statsVisitors: "Visitors",
    statsSince: "Building Since",
    statsStatus: "Status",
    statusAlways: "Always building",
    hireMe: "Hire Me",
    madeWith: "Made with ❤️ by",
    sandboxInputPlaceholderStartup: "e.g. Build an AI SaaS platform",
    sandboxInputPlaceholderTravel: "e.g. 10-day vacation in Switzerland",
    sandboxInputPlaceholderProduct: "e.g. Total cost of owning a Tesla Model 3",
    pressEnter: "Press Enter",
    runPricingAI: "Run Pricing AI",
    estimating: "Estimating...",
    sandboxEmptyPrompt: "Input custom details or select a preset, then hit 'Run Pricing AI'",
    sandboxEmptySub: "This sandbox models real-world hardware, SaaS stacks, flights, and service overhead indices."
  },
  ru: {
    tag: "Независимый AI-Разработчик",
    subtitle: "Создаю продукты на базе искусственного интеллекта.",
    description: "Я разрабатываю современные AI веб-приложения, стартап-эксперименты и полезные инструменты, работающие на базе нейросетей.",
    viewProjects: "Проекты",
    github: "GitHub",
    scrollExplore: "Листайте вниз",
    featuredPortfolio: "Избранное Портфолио",
    featuredProjects: "Проекты",
    portfolioDesc: "Коллекция экспериментов и работающих продуктов, использующих передовые интеллектуальные конвейеры.",
    live: "Работает",
    comingSoon: "Скоро",
    sandboxTitle: "Интерактивная песочница HowMuch AI",
    sandboxDesc: "Оцените реальную стоимость поездок, запуска SaaS-стартапов или покупки оборудования в реальном времени.",
    aboutTag: "Архитектор",
    aboutTitle: "Обо мне",
    aboutText1: "Привет! Я Ka4hok.",
    aboutText2: "Мне нравится создавать веб-приложения на базе искусственного интеллекта и экспериментировать с идеями для стартапов.",
    aboutText3: "Моя цель — создавать полезные продукты, которыми людям действительно приятно пользоваться. Я объединяю современные конвейеры машинного обучения с высокоточным и быстрым дизайном.",
    established: "Основано в",
    pipelines: "AI-Конвейеров",
    independent: "Независимость",
    roadmapTag: "Жизненный Цикл Продуктов",
    roadmapTitle: "Дорожная Карта",
    roadmapDesc: "Мой вектор развития в реальном времени. Я постоянно улучшаю, тестирую и выпускаю новые модули.",
    stackTag: "Технический Движок",
    stackTitle: "Стек Технологий",
    stackDesc: "Подобранные фреймворки и компоненты разработки, откалиброванные для максимальной производительности и безупречного опыта.",
    contactTag: "Запросы и Контакты",
    contactTitle: "Связаться со мной",
    contactDesc: "Интересует партнерство по проектам, консультации по стартапам или создание кастомного AI-продукта? Напишите мне.",
    primaryRoute: "Основной маршрут",
    activeChannels: "Активные каналы",
    yourName: "Ваше имя",
    emailAddress: "Email адрес",
    message: "Ваше сообщение",
    sending: "Передача...",
    sendMessage: "Отправить запрос",
    thankYou: "Передача завершена",
    thankYouSub: "Ваш запрос успешно зарегистрирован. Я свяжусь с вами в ближайшее время.",
    interactiveTool: "Интерактивный инструмент",
    productModel: "Модель продукта",
    latestUpdatesTag: "Вектор Изменений",
    latestUpdatesTitle: "Последние Обновления",
    latestUpdatesDesc: "Хроника публичных запусков, калибровки систем и планируемых улучшений.",
    statsProjects: "Проектов",
    statsVisitors: "Посетителей",
    statsSince: "Разработка с",
    statsStatus: "Статус",
    statusAlways: "Всегда в процессе создания",
    hireMe: "Сотрудничество",
    madeWith: "Сделано с ❤️ от",
    sandboxInputPlaceholderStartup: "например, Создать AI SaaS платформу",
    sandboxInputPlaceholderTravel: "например, 10-дневный отпуск в Швейцарии",
    sandboxInputPlaceholderProduct: "например, Общая стоимость владения Tesla Model 3",
    pressEnter: "Нажмите Enter",
    runPricingAI: "Запустить ИИ-Оценку",
    estimating: "Оценка...",
    sandboxEmptyPrompt: "Введите детали запроса или выберите шаблон и нажмите 'Запустить ИИ-Оценку'",
    sandboxEmptySub: "Песочница моделирует реальное оборудование, стеки SaaS, авиабилеты и накладные расходы."
  }
};

// Interfaces for Projects & Roadmap
interface Project {
  id: string;
  nameKey: 'howmuch-ai' | 'travel-ai';
  nameEN: string;
  nameRU: string;
  descEN: string;
  descRU: string;
  status: 'Live' | 'Coming Soon';
  icon: React.ReactNode;
  gradient: string;
  themeColor: string;
}

interface RoadmapItem {
  id: string;
  titleEN: string;
  titleRU: string;
  status: 'Completed' | 'In Progress' | 'Planned';
  descEN: string;
  descRU: string;
  tagEN: string;
  tagRU: string;
}

interface UpdateItem {
  date: string;
  title: string;
  tag: string;
  tagColor: string;
  desc: string;
}

// Function to generate updates in active language
const getUpdates = (lang: 'en' | 'ru'): UpdateItem[] => [
  {
    date: lang === 'en' ? "July 2026" : "Июль 2026",
    title: lang === 'en' ? "Released HowMuch AI" : "Запуск HowMuch AI",
    tag: lang === 'en' ? "Launch" : "Запуск",
    tagColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    desc: lang === 'en' 
      ? "Officially introduced HowMuch AI, a pricing intelligence tool utilizing machine learning formulas and real-time grounding."
      : "Официальный релиз HowMuch AI — интеллектуального калькулятора расходов на базе ML-формул и данных в реальном времени."
  },
  {
    date: lang === 'en' ? "Active Now" : "Сейчас",
    title: lang === 'en' ? "Working on Travel AI" : "Разработка Travel AI",
    tag: lang === 'en' ? "Active" : "В процессе",
    tagColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    desc: lang === 'en'
      ? "Refining multi-agent neural engines to construct complex itinerary maps and automated expense allocations."
      : "Калибровка нейросетевых агентов для построения сложных интерактивных маршрутов и автоматического распределения бюджета."
  },
  {
    date: lang === 'en' ? "Coming Soon" : "Скоро",
    title: lang === 'en' ? "New project coming soon..." : "Новый секретный проект...",
    tag: lang === 'en' ? "Pipeline" : "В планах",
    tagColor: "bg-white/5 text-gray-400 border-white/5",
    desc: lang === 'en'
      ? "Brainstorming and prototyping next-generation utility interfaces. Stay connected on GitHub."
      : "Исследование и прототипирование интеллектуальных интерфейсов нового поколения. Следите за обновлениями в GitHub."
  }
];

// Letter Gathering Transition Heading
const SplitLetterHeading = ({ text, className, id }: { text: string; className?: string; id?: string }) => {
  const letters = Array.from(text);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 45,
      filter: "blur(10px)"
    },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        damping: 14,
        stiffness: 90,
      }
    },
  };

  return (
    <motion.h1
      id={id}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`flex flex-wrap select-none ${className}`}
    >
      {letters.map((char, index) => (
        <motion.span
          key={index}
          variants={letterVariants}
          className="inline-block"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </motion.h1>
  );
};

// Spotlight Card Component (Cursor-following glow)
const SpotlightCard = ({ children, className, id }: { children: React.ReactNode; className?: string; id?: string; key?: React.Key }) => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setCoords({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <motion.div
      id={id}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className={`relative overflow-hidden rounded-3xl bg-white/[0.03] border border-white/10 hover:border-indigo-500/40 transition-all duration-300 shadow-xl group ${className}`}
    >
      {/* Dynamic Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 z-0"
        style={{
          background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(129, 140, 248, 0.15), transparent 85%)`,
        }}
      />
      
      {/* Subtle top/right gradient color flash */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-700 pointer-events-none" />
      
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
};

// Animated Stat Counter
const AnimatedCounter = ({ value, duration = 1.5 }: { value: number; duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, duration]);

  return <span>{count.toLocaleString()}</span>;
};

// Dynamic Ticking Visitor Counter
const VisitorCounter = () => {
  const [count, setCount] = useState(12840);

  useEffect(() => {
    // Initial jump to starting value
    let current = 0;
    const target = 14832;
    const increment = Math.ceil(target / 80);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 12);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Ticks up dynamically to simulate live user traffic
    const interval = setInterval(() => {
      setCount(prev => prev + Math.floor(Math.random() * 2) + 1);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return <span>{count.toLocaleString()}</span>;
};

export default function App() {
  const [lang, setLang] = useState<'en' | 'ru'>('en');
  const [activeSection, setActiveSection] = useState('hero');
  const [copiedEmail, setCopiedEmail] = useState(false);
  
  // Cost AI Sandbox Calculator State
  const [costQuery, setCostQuery] = useState('');
  const [costCategory, setCostCategory] = useState<'travel' | 'startup' | 'product'>('startup');
  const [costResult, setCostResult] = useState<any | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Sync scroll detection with menu items
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'projects', 'about', 'roadmap', 'updates', 'tech', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('contact@ka4hok.ai');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // HowMuch AI Sandbox logic with multi-lingual responses
  const handleCalculateCost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!costQuery.trim()) return;

    setIsCalculating(true);
    setCostResult(null);

    setTimeout(() => {
      const query = costQuery.toLowerCase();
      let baseCost = 5000;
      let title = costQuery;
      let items: { name: string; cost: number; percentage: number; icon: string }[] = [];
      let breakdownTitle = lang === 'en' ? 'Startup Initial Investment' : 'Начальные вложения в стартап';
      let currency = '$';
      let period = lang === 'en' ? 'Est. Initial Cost' : 'Оценочная стоимость';

      if (costCategory === 'travel' || query.includes('trip') || query.includes('travel') || query.includes('vacation') || query.includes('paris') || query.includes('tokyo') || query.includes('switzerland') || query.includes('поезд') || query.includes('путеш') || query.includes('отпуск')) {
        breakdownTitle = lang === 'en' ? 'Travel Budget Breakdown' : 'Распределение бюджета на поездку';
        period = lang === 'en' ? 'Est. Total Trip Cost' : 'Итоговая стоимость поездки';
        
        const isPremium = query.includes('luxury') || query.includes('premium') || query.includes('премиум') || query.includes('люкс');
        const duration = 7;
        let multiplier = isPremium ? 2.5 : 1;
        
        items = [
          { 
            name: lang === 'en' ? 'Flights & Transit' : 'Перелеты и транспорт', 
            cost: Math.round(650 * multiplier), 
            percentage: 35, 
            icon: '✈️' 
          },
          { 
            name: lang === 'en' ? 'Accommodation / Hotels' : 'Проживание / Отели', 
            cost: Math.round(580 * multiplier), 
            percentage: 31, 
            icon: '🏨' 
          },
          { 
            name: lang === 'en' ? 'Dining & Food Experiences' : 'Питание и рестораны', 
            cost: Math.round(350 * multiplier), 
            percentage: 19, 
            icon: '🍽️' 
          },
          { 
            name: lang === 'en' ? 'Activities & Sightseeing' : 'Развлечения и экскурсии', 
            cost: Math.round(280 * multiplier), 
            percentage: 15, 
            icon: '🎟️' 
          }
        ];
      } else if (costCategory === 'product' || query.includes('buy') || query.includes('worth') || query.includes('phone') || query.includes('laptop') || query.includes('car') || query.includes('tesla') || query.includes('купить') || query.includes('ноутбук') || query.includes('машин')) {
        breakdownTitle = lang === 'en' ? 'Total Cost of Ownership (1-Year)' : 'Общая стоимость владения (1 год)';
        period = lang === 'en' ? 'Est. Annual Value' : 'Годовая оценка';
        
        let itemPrice = 1200;
        if (query.includes('car') || query.includes('tesla') || query.includes('vehicle') || query.includes('машин') || query.includes('тесл')) {
          itemPrice = 48000;
        } else if (query.includes('macbook') || query.includes('laptop') || query.includes('computer') || query.includes('ноутбук')) {
          itemPrice = 2500;
        }

        items = [
          { 
            name: lang === 'en' ? 'Upfront Purchase Price' : 'Стоимость покупки', 
            cost: Math.round(itemPrice * 0.85), 
            percentage: 85, 
            icon: '📦' 
          },
          { 
            name: lang === 'en' ? 'Taxes & Setup' : 'Налоги и настройка', 
            cost: Math.round(itemPrice * 0.08), 
            percentage: 8, 
            icon: '🧾' 
          },
          { 
            name: lang === 'en' ? 'Accessories & Upgrades' : 'Аксессуары и обновления', 
            cost: Math.round(itemPrice * 0.05), 
            percentage: 5, 
            icon: '🔌' 
          },
          { 
            name: lang === 'en' ? 'Maintenance Index' : 'Индекс обслуживания', 
            cost: Math.round(itemPrice * 0.02), 
            percentage: 2, 
            icon: '🛠️' 
          }
        ];
      } else {
        // Startup/SaaS setup
        breakdownTitle = lang === 'en' ? 'SaaS Bootstrap Cost (Year 1)' : 'Запуск SaaS стартапа (Год 1)';
        period = lang === 'en' ? 'Est. First Year Budget' : 'Бюджет первого года';
        
        const isEnterprise = query.includes('scale') || query.includes('enterprise') || query.includes('complex') || query.includes('масштаб');
        let multiplier = isEnterprise ? 4.5 : 1;

        items = [
          { 
            name: lang === 'en' ? 'Cloud Infrastructure & API Tokens' : 'Облака и токены ИИ API', 
            cost: Math.round(1900 * multiplier), 
            percentage: 22, 
            icon: '☁️' 
          },
          { 
            name: lang === 'en' ? 'Development & Frameworks' : 'Разработка и лицензии', 
            cost: Math.round(3400 * multiplier), 
            percentage: 40, 
            icon: '💻' 
          },
          { 
            name: lang === 'en' ? 'Marketing & Acquisition' : 'Маркетинг и трафик', 
            cost: Math.round(2100 * multiplier), 
            percentage: 25, 
            icon: '📣' 
          },
          { 
            name: lang === 'en' ? 'Legal & Admin Stack' : 'Юридические расходы и админы', 
            cost: Math.round(1100 * multiplier), 
            percentage: 13, 
            icon: '⚖️' 
          }
        ];
      }

      const totalSum = items.reduce((acc, item) => acc + item.cost, 0);

      setCostResult({
        title,
        total: totalSum,
        breakdownTitle,
        period,
        currency,
        items,
        tips: getAIRecommendation(costCategory, totalSum)
      });
      setIsCalculating(false);
    }, 1100);
  };

  const getAIRecommendation = (category: string, total: number) => {
    if (lang === 'en') {
      if (category === 'travel') {
        if (total > 4000) {
          return "AI Recommendation: High budget indicator. Booking flights 6 weeks in advance and choosing dynamic apartment spaces can yield up to 18% savings.";
        }
        return "AI Recommendation: Excellent budget model. Consider utilizing localized multi-day rail passes to minimize ground transit overhead.";
      } else if (category === 'product') {
        if (total > 8000) {
          return "AI Recommendation: Premium purchase index. Make sure to audit the year-over-year asset depreciation. CPO alternatives are highly recommended.";
        }
        return "AI Recommendation: High value rating. Opt for certified manufacturer refurbished units to bypass up to 20% in standard margins.";
      } else {
        return "AI Recommendation: Lean startup architecture. Rely heavily on zero-fixed-cost services (Firebase Auth, Vercel edge runtime) to extend runway.";
      }
    } else {
      // Russian tips
      if (category === 'travel') {
        if (total > 4000) {
          return "ИИ-Совет: Высокий бюджет. Бронирование билетов за 6 недель и выбор апартаментов вместо премиум-отелей сэкономят до 18%.";
        }
        return "ИИ-Совет: Оптимальный бюджет. Используйте локальные проездные на транспорт для минимизации расходов на передвижение.";
      } else if (category === 'product') {
        if (total > 8000) {
          return "ИИ-Совет: Премиальный индекс покупки. Оцените уровень амортизации товара за 1 год; рассмотрите покупку сертифицированной б/у техники.";
        }
        return "ИИ-Совет: Отличная сделка. Покупка в официальных реновированных магазинах производителя сохранит до 20% бюджета без потери качества.";
      } else {
        return "ИИ-Совет: Максимально экономичный стек. Используйте бесплатные тарифные планы облаков (Firebase Auth, Vercel) для увеличения срока жизни проекта.";
      }
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setContactName('');
      setContactEmail('');
      setContactMessage('');
    }, 1300);
  };

  const projects: Project[] = [
    {
      id: 'howmuch-ai',
      nameKey: 'howmuch-ai',
      nameEN: 'HowMuch AI',
      nameRU: 'HowMuch AI',
      descEN: 'AI estimates the real cost of anything including travel, startups, products and services.',
      descRU: 'ИИ оценивает реальную стоимость чего угодно, включая поездки, стартапы, девайсы и услуги.',
      status: 'Live',
      icon: <DollarSign className="w-6 h-6 text-emerald-400" />,
      gradient: 'from-emerald-500 via-teal-500 to-indigo-600',
      themeColor: '#10b981'
    },
    {
      id: 'travel-ai',
      nameKey: 'travel-ai',
      nameEN: 'Travel AI',
      nameRU: 'Travel AI',
      descEN: 'AI travel planner that helps users organize trips, discover hidden gems, and manage budgets.',
      descRU: 'ИИ-планировщик путешествий, помогающий организовать поездки, находить интересные места и считать расходы.',
      status: 'Coming Soon',
      icon: <Plane className="w-6 h-6 text-blue-400" />,
      gradient: 'from-blue-500 via-indigo-500 to-cyan-500',
      themeColor: '#3b82f6'
    }
  ];

  const roadmap: RoadmapItem[] = [
    {
      id: 'r1',
      titleEN: 'HowMuch AI Core Launch',
      titleRU: 'Запуск ядра HowMuch AI',
      status: 'Completed',
      tagEN: 'Completed',
      tagRU: 'Выполнено',
      descEN: 'Implemented multi-source search grounding and semantic pricing formulas to provide instant real-world expense models.',
      descRU: 'Реализованы формулы семантического ценообразования для мгновенного построения реальных финансовых моделей.'
    },
    {
      id: 'r2',
      titleEN: 'Travel AI Multi-Agent Engine',
      titleRU: 'Мультиагентный движок Travel AI',
      status: 'In Progress',
      tagEN: 'In Progress',
      tagRU: 'В процессе',
      descEN: 'Designing agent swarms to negotiate, map, and output structured multi-day visual travel boards dynamically.',
      descRU: 'Проектирование сети агентов для ведения переговоров, построения карт и динамической выдачи подробных планов поездок.'
    },
    {
      id: 'r3',
      titleEN: 'Startup Project #3',
      titleRU: 'Стартап-Проект №3',
      status: 'Planned',
      tagEN: 'Planned',
      tagRU: 'В планах',
      descEN: 'Undisclosed AI utility centering high-efficiency code automation and instant micro-site generation.',
      descRU: 'Закрытый ИИ-инструмент для высокоэффективной автоматизации разработки кода и генерации микро-сайтов.'
    },
    {
      id: 'r4',
      titleEN: 'Startup Project #4',
      titleRU: 'Стартап-Проект №4',
      status: 'Planned',
      tagEN: 'Planned',
      tagRU: 'В планах',
      descEN: 'Next-generation semantic knowledge base engine designed for small engineering teams.',
      descRU: 'Семантическая база знаний нового поколения, специально спроектированная для небольших команд инженеров.'
    },
    {
      id: 'r5',
      titleEN: 'Startup Project #5',
      titleRU: 'Стартап-Проект №5',
      status: 'Planned',
      tagEN: 'Planned',
      tagRU: 'В планах',
      descEN: 'Decentralized AI-native agent infrastructure for browser interaction automation.',
      descRU: 'Децентрализованная инфраструктура ИИ-агентов для полной автоматизации веб-браузинга.'
    }
  ];

  const techStack = [
    { name: 'React', desc: lang === 'en' ? 'Architecture' : 'Архитектура', icon: <Code className="text-sky-400 w-5 h-5" />, color: 'shadow-sky-500/10' },
    { name: 'TypeScript', desc: lang === 'en' ? 'Type Safety' : 'Строгая типизация', icon: <Layers className="text-blue-500 w-5 h-5" />, color: 'shadow-blue-500/10' },
    { name: 'AI / LLMs', desc: lang === 'en' ? 'Neural Pipelines' : 'Нейросети и LLM', icon: <Cpu className="text-purple-400 w-5 h-5" />, color: 'shadow-purple-500/10' },
    { name: 'Firebase', desc: lang === 'en' ? 'Cloud Stack' : 'Облачный бэкенд', icon: <Server className="text-amber-500 w-5 h-5" />, color: 'shadow-amber-500/10' },
    { name: 'GitHub', desc: lang === 'en' ? 'Repository' : 'Репозиторий кода', icon: <Github className="text-neutral-400 w-5 h-5" />, color: 'shadow-neutral-400/10' },
    { name: 'Modern Web', desc: lang === 'en' ? 'UI / Aesthetics' : 'Премиум дизайн', icon: <Globe className="text-indigo-400 w-5 h-5" />, color: 'shadow-indigo-500/10' },
  ];

  // Latest updates list (multilingual, with exact requirements)
  const updatesList = getUpdates(lang);

  return (
    <div className="min-h-screen bg-[#050505] text-[#ededed] font-sans selection:bg-indigo-500/30 selection:text-white overflow-x-hidden relative">
      
      {/* Premium Ambient Background Glows */}
      <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none z-0"></div>
      <div className="absolute top-[30%] left-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[45%] h-[45%] bg-blue-600/5 rounded-full blur-[130px] pointer-events-none z-0"></div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0"></div>

      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/75 backdrop-blur-xl border-b border-white/5 py-5 px-6 md:px-12 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div 
            onClick={() => scrollToSection('hero')}
            className="text-xl font-bold tracking-tighter flex items-center gap-2 cursor-pointer group"
            id="nav-logo"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:to-white transition-all duration-300">
              Ka4hok
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            {['projects', 'about', 'roadmap', 'updates', 'tech', 'contact'].map((sec) => (
              <button
                key={sec}
                onClick={() => scrollToSection(sec)}
                className={`capitalize transition-all duration-300 hover:text-white relative py-1 ${
                  activeSection === sec ? 'text-white font-semibold' : ''
                }`}
                id={`nav-link-${sec}`}
              >
                {sec === 'tech' ? (lang === 'en' ? 'Stack' : 'Стек') : 
                 sec === 'updates' ? (lang === 'en' ? 'Updates' : 'Обновления') : 
                 sec === 'projects' ? (lang === 'en' ? 'Projects' : 'Проекты') : 
                 sec === 'about' ? (lang === 'en' ? 'About' : 'Обо мне') : 
                 sec === 'roadmap' ? (lang === 'en' ? 'Roadmap' : 'Карта') : 
                 (lang === 'en' ? 'Contact' : 'Контакты')}
                {activeSection === sec && (
                  <motion.div 
                    layoutId="activeNavIndicator" 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Lang Selector & Hire Me Button */}
          <div className="flex items-center gap-4">
            <div className="flex bg-white/5 p-1 rounded-full border border-white/5 text-[10px] font-mono">
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-full font-bold transition-all duration-200 ${
                  lang === 'en' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('ru')}
                className={`px-2 py-1 rounded-full font-bold transition-all duration-200 ${
                  lang === 'ru' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'
                }`}
              >
                RU
              </button>
            </div>

            <button 
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all duration-300 active:scale-95 shadow-sm"
              id="nav-contact-btn"
            >
              {t[lang].hireMe}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Sections */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-16 space-y-32 md:space-y-48">
        
        {/* HERO SECTION */}
        <section id="hero" className="min-h-[80vh] flex flex-col justify-center relative pt-8 md:pt-16">
          <div className="max-w-3xl space-y-6">
            
            {/* Tag Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono tracking-wider uppercase"
              id="hero-tag-badge"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              {t[lang].tag}
            </motion.div>

            {/* Giant Title - Letter Gathering Animated Effect */}
            <div className="py-2 overflow-hidden">
              <SplitLetterHeading 
                text="Ka4hok" 
                className="text-7xl md:text-9xl font-extrabold tracking-tighter leading-none text-white select-none"
                id="hero-title"
              />
            </div>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl md:text-4xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-400"
              id="hero-subtitle"
            >
              {t[lang].subtitle}
            </motion.p>

            {/* Small Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg text-gray-400 leading-relaxed max-w-xl"
              id="hero-description"
            >
              {t[lang].description}
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-4"
              id="hero-actions"
            >
              <button 
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all duration-300 flex items-center gap-2 shadow-[0_4px_20px_rgba(255,255,255,0.15)] active:scale-95 group"
                id="hero-btn-projects"
              >
                {t[lang].viewProjects} 
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-4 border border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium rounded-full backdrop-blur-sm transition-all duration-300 flex items-center gap-2 active:scale-95 shadow-sm"
                id="hero-btn-github"
              >
                <Github className="w-4 h-4" />
                {t[lang].github}
              </a>
            </motion.div>

            {/* DYNAMIC METRIC COUNTERS BLOCK */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 max-w-4xl border-t border-b border-white/5 py-8" 
              id="stats-grid"
            >
              <div className="space-y-1">
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{t[lang].statsProjects}</div>
                <div className="text-3xl font-extrabold text-white flex items-baseline gap-1">
                  <AnimatedCounter value={2} />
                  <span className="text-indigo-400 text-lg">+</span>
                </div>
              </div>
              <div className="space-y-1 border-l border-white/5 pl-4 md:pl-8">
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{t[lang].statsVisitors}</div>
                <div className="text-3xl font-extrabold text-white flex items-baseline gap-1 font-mono">
                  <VisitorCounter />
                </div>
              </div>
              <div className="space-y-1 border-l border-white/5 pl-4 md:pl-8">
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{t[lang].statsSince}</div>
                <div className="text-3xl font-extrabold text-white font-mono">2026</div>
              </div>
              <div className="space-y-1 border-l border-white/5 pl-4 md:pl-8">
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{t[lang].statsStatus}</div>
                <div className="text-sm font-semibold text-emerald-400 flex items-center gap-2 pt-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  {t[lang].statusAlways}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Smooth Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            onClick={() => scrollToSection('projects')}
            className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer text-gray-500 hover:text-white transition-colors duration-300 hidden md:flex"
            id="hero-scroll-indicator"
          >
            <span className="text-[10px] font-mono tracking-widest uppercase">{t[lang].scrollExplore}</span>
            <div className="w-6 h-10 rounded-full border-2 border-white/10 p-1 flex justify-center">
              <motion.div 
                animate={{ 
                  y: [0, 12, 0],
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="w-1.5 h-1.5 bg-indigo-400 rounded-full"
              />
            </div>
          </motion.div>
        </section>


        {/* FEATURED PROJECTS WITH CURSOR SPOTLIGHT SHINE */}
        <section id="projects" className="space-y-12 scroll-mt-24">
          <div className="space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-indigo-400 font-mono font-semibold" id="projects-section-tag">
              {t[lang].featuredPortfolio}
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight" id="projects-section-title">
              {t[lang].featuredProjects}
            </h3>
            <p className="text-gray-400 max-w-xl" id="projects-section-desc">
              {t[lang].portfolioDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="projects-grid">
            {projects.map((proj) => (
              <SpotlightCard
                key={proj.id}
                id={`project-card-${proj.id}`}
                className="p-6 h-[290px] flex flex-col justify-between"
              >
                <div className="space-y-5">
                  {/* Icon & Status */}
                  <div className="flex justify-between items-start">
                    <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 inline-flex">
                      {proj.icon}
                    </div>
                    <span 
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        proj.status === 'Live' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-white/5 text-gray-500 border border-white/5'
                      }`}
                      id={`project-status-${proj.id}`}
                    >
                      {proj.status === 'Live' ? t[lang].live : t[lang].comingSoon}
                    </span>
                  </div>

                  {/* Name & Desc */}
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors duration-300" id={`project-name-${proj.id}`}>
                      {lang === 'en' ? proj.nameEN : proj.nameRU}
                    </h4>
                    <p className="text-sm text-gray-400 leading-relaxed" id={`project-desc-${proj.id}`}>
                      {lang === 'en' ? proj.descEN : proj.descRU}
                    </p>
                  </div>
                </div>

                {/* Footer Action inside Card */}
                <div className="pt-6 border-t border-white/5 mt-auto flex justify-between items-center relative z-10">
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">
                    {proj.id === 'howmuch-ai' ? t[lang].interactiveTool : t[lang].productModel}
                  </span>
                  
                  {proj.status === 'Live' ? (
                    <button 
                      onClick={() => {
                        const target = document.getElementById('howmuch-ai-sandbox');
                        if (target) {
                          target.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="p-2.5 rounded-full border border-white/10 bg-white/5 text-white hover:bg-white hover:text-black hover:border-white transition-all duration-300 flex items-center justify-center cursor-pointer"
                      id={`project-btn-demo-${proj.id}`}
                      title="Run Live Sandbox Calculator"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div 
                      className="p-2.5 rounded-full border border-white/5 text-gray-600 cursor-not-allowed flex items-center justify-center"
                      id={`project-btn-locked-${proj.id}`}
                    >
                      <Lock className="w-4 h-4" />
                    </div>
                  )}
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* DYNAMIC HOWMUCH AI SANDBOX DEMO */}
          <div 
            id="howmuch-ai-sandbox" 
            className="p-6 md:p-10 rounded-3xl bg-gradient-to-br from-indigo-950/20 to-purple-950/20 border border-white/10 relative overflow-hidden shadow-2xl scroll-mt-24"
          >
            {/* Decorative mesh glows */}
            <div className="absolute top-[-50%] right-[-20%] w-[60%] h-[100%] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-[-50%] left-[-20%] w-[60%] h-[100%] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-4xl mx-auto space-y-8 relative z-10">
              
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> {lang === 'en' ? 'Live Demonstration' : 'Живая Демонстрация'}
                  </div>
                  <h4 className="text-2xl font-bold tracking-tight">{t[lang].sandboxTitle}</h4>
                  <p className="text-xs text-gray-400">{t[lang].sandboxDesc}</p>
                </div>
                
                {/* Category selectors */}
                <div className="flex bg-white/5 p-1 rounded-full border border-white/10 self-start md:self-auto">
                  {(['startup', 'travel', 'product'] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setCostCategory(cat);
                        setCostResult(null);
                        setCostQuery(
                          cat === 'startup' ? (lang === 'en' ? 'Build a custom SaaS App' : 'Разработать ИИ SaaS приложение') : 
                          cat === 'travel' ? (lang === 'en' ? '1-week trip to Tokyo' : 'Поездка в Токио на неделю') : 
                          (lang === 'en' ? 'Premium high-end gaming laptop' : 'Премиальный игровой ноутбук')
                        );
                      }}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider capitalize transition-all duration-200 ${
                        costCategory === cat 
                          ? 'bg-white text-black shadow-md' 
                          : 'text-gray-400 hover:text-white'
                      }`}
                      id={`sandbox-cat-${cat}`}
                    >
                      {cat === 'startup' ? (lang === 'en' ? 'Startup' : 'Стартап') :
                       cat === 'travel' ? (lang === 'en' ? 'Travel' : 'Поездка') :
                       (lang === 'en' ? 'Product' : 'Товар')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Form */}
              <form onSubmit={handleCalculateCost} className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={costQuery}
                    onChange={(e) => setCostQuery(e.target.value)}
                    placeholder={
                      costCategory === 'startup' ? t[lang].sandboxInputPlaceholderStartup :
                      costCategory === 'travel' ? t[lang].sandboxInputPlaceholderTravel :
                      t[lang].sandboxInputPlaceholderProduct
                    }
                    className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 text-sm transition-all"
                    required
                    id="sandbox-input-query"
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[10px] text-gray-500 font-mono hidden sm:block">
                    {t[lang].pressEnter}
                  </div>
                </div>
                
                <button
                  type="submit"
                  disabled={isCalculating}
                  className="px-8 py-4 rounded-2xl bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-700/50 disabled:cursor-not-allowed text-white font-semibold transition-all duration-200 shadow-lg shadow-indigo-500/10 active:scale-95 text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                  id="sandbox-submit-btn"
                >
                  {isCalculating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      {t[lang].estimating}
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      {t[lang].runPricingAI}
                    </>
                  )}
                </button>
              </form>

              {/* Calculation Output */}
              <AnimatePresence mode="wait">
                {costResult ? (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4"
                    id="sandbox-result-container"
                  >
                    {/* Left details */}
                    <div className="col-span-1 md:col-span-5 space-y-6">
                      <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                        <span className="text-[10px] uppercase font-mono text-gray-500 tracking-widest leading-none">
                          {costResult.period}
                        </span>
                        <div className="text-4xl md:text-5xl font-black text-indigo-400 tracking-tighter" id="sandbox-total-cost">
                          {costResult.currency}{costResult.total.toLocaleString()}
                        </div>
                        <p className="text-xs text-gray-400 font-medium italic">
                          "{costResult.title}"
                        </p>
                      </div>

                      {/* Advice block */}
                      <div className="p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex gap-3">
                        <AlertCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                        <div className="text-xs text-gray-300 leading-relaxed">
                          {costResult.tips}
                        </div>
                      </div>
                    </div>

                    {/* Right progress breakdowns */}
                    <div className="col-span-1 md:col-span-7 space-y-4">
                      <h5 className="text-xs uppercase tracking-widest font-mono text-gray-400 mb-2">
                        {costResult.breakdownTitle}
                      </h5>
                      
                      <div className="space-y-4">
                        {costResult.items.map((item: any, idx: number) => (
                          <div key={idx} className="space-y-1.5" id={`sandbox-item-${idx}`}>
                            <div className="flex justify-between text-xs font-semibold text-gray-300">
                              <span className="flex items-center gap-2">
                                <span className="text-sm">{item.icon}</span>
                                {item.name}
                              </span>
                              <span>
                                {costResult.currency}{item.cost.toLocaleString()} ({item.percentage}%)
                              </span>
                            </div>
                            
                            <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${item.percentage}%` }}
                                transition={{ duration: 0.8, delay: idx * 0.1 }}
                                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : !isCalculating && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 border-dashed text-center flex flex-col items-center gap-2 text-gray-500"
                    id="sandbox-empty-prompt"
                  >
                    <Terminal className="w-8 h-8 text-indigo-500/40" />
                    <p className="text-sm font-medium">{t[lang].sandboxEmptyPrompt}</p>
                    <p className="text-xs">{t[lang].sandboxEmptySub}</p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        </section>


        {/* ABOUT SECTION */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center scroll-mt-24">
          
          <div className="col-span-1 lg:col-span-5 relative" id="about-visual-canvas">
            <div className="absolute inset-0 bg-indigo-500/20 rounded-3xl blur-3xl pointer-events-none scale-90"></div>
            <div className="aspect-square w-full max-w-[400px] mx-auto rounded-3xl bg-gradient-to-tr from-indigo-950 via-neutral-900 to-zinc-950 border border-white/10 p-6 flex flex-col justify-between relative overflow-hidden shadow-xl">
              
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
              
              <div className="flex justify-between items-center text-xs text-gray-500 font-mono relative z-10">
                <span>IDENTITY CARD</span>
                <span>ID: 2026.07A</span>
              </div>
              
              <div className="flex-1 flex items-center justify-center py-6 relative z-10">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full border-2 border-dashed border-indigo-500/20 flex items-center justify-center animate-spin" style={{ animationDuration: '40s' }}>
                    <div className="w-24 h-24 rounded-full border border-dashed border-purple-500/30 flex items-center justify-center animate-spin" style={{ animationDuration: '20s' }}></div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl select-none">👨‍💻</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1 relative z-10">
                <div className="text-sm font-bold text-white">Ka4hok</div>
                <div className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Independent AI Developer</div>
              </div>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-7 space-y-8" id="about-content">
            <div className="space-y-4">
              <h2 className="text-xs uppercase tracking-widest text-indigo-400 font-mono font-semibold" id="about-section-tag">
                {t[lang].aboutTag}
              </h2>
              <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight" id="about-section-title">
                {t[lang].aboutTitle}
              </h3>
            </div>

            <div className="space-y-6 text-gray-300 text-lg leading-relaxed" id="about-text-blocks">
              <p className="font-bold text-white text-xl">
                {t[lang].aboutText1}
              </p>
              <p>
                {t[lang].aboutText2}
              </p>
              <p>
                {t[lang].aboutText3}
              </p>
            </div>

            {/* Quick Micro Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5" id="about-stats">
              <div className="space-y-1">
                <div className="text-2xl font-bold text-white">2026</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">{lang === 'en' ? 'ESTABLISHED' : 'ОСНОВАНО'}</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-white">2</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">{lang === 'en' ? 'ACTIVE CORE' : 'АКТИВНЫХ ЯДЕР'}</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">{lang === 'en' ? 'INDEPENDENT' : 'НЕЗАВИСИМ'}</div>
              </div>
            </div>
          </div>
        </section>


        {/* LATEST UPDATES SECTION (Chronological Changelog Vector) */}
        <section id="updates" className="space-y-12 scroll-mt-24">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-xs uppercase tracking-widest text-indigo-400 font-mono font-semibold" id="updates-section-tag">
              {t[lang].latestUpdatesTag}
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight" id="updates-section-title">
              {t[lang].latestUpdatesTitle}
            </h3>
            <p className="text-gray-400 max-w-xl" id="updates-section-desc">
              {t[lang].latestUpdatesDesc}
            </p>
          </div>

          <div className="max-w-4xl space-y-6" id="updates-list">
            {updatesList.map((upd, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8 p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300"
                id={`update-row-${idx}`}
              >
                {/* Date Block */}
                <div className="md:w-32 shrink-0">
                  <span className="text-xs font-mono font-bold tracking-widest uppercase text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-md border border-indigo-500/10 inline-block">
                    {upd.date}
                  </span>
                </div>

                {/* Details Content */}
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h4 className="text-lg font-bold text-white">{upd.title}</h4>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${upd.tagColor}`}>
                      {upd.tag}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {upd.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>


        {/* ROADMAP SECTION */}
        <section id="roadmap" className="space-y-12 scroll-mt-24">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-xs uppercase tracking-widest text-indigo-400 font-mono font-semibold" id="roadmap-section-tag">
              {t[lang].roadmapTag}
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight" id="roadmap-section-title">
              {t[lang].roadmapTitle}
            </h3>
            <p className="text-gray-400 max-w-xl" id="roadmap-section-desc">
              {t[lang].roadmapDesc}
            </p>
          </div>

          <div className="relative border-l border-white/10 pl-6 ml-4 space-y-12" id="roadmap-timeline">
            {roadmap.map((item, idx) => (
              <div key={item.id} className="relative group" id={`roadmap-step-${item.id}`}>
                
                <div className={`absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border-2 transition-all duration-300 ${
                  item.status === 'Completed' 
                    ? 'bg-[#050505] border-emerald-500 scale-110 shadow-sm' 
                    : item.status === 'In Progress'
                    ? 'bg-indigo-500 border-indigo-400 animate-pulse'
                    : 'bg-[#050505] border-neutral-700'
                }`} />

                <div className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/[0.07] transition-all duration-300 space-y-3 shadow-md max-w-3xl">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-wider font-mono text-xs">
                      {lang === 'en' ? `PHASE 0${idx + 1}` : `ЭТАП 0${idx + 1}`}
                    </span>
                    <span 
                      className={`px-3 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                        item.status === 'Completed'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : item.status === 'In Progress'
                          ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                          : 'bg-white/5 text-gray-500 border border-white/5'
                      }`}
                      id={`roadmap-badge-${item.id}`}
                    >
                      {lang === 'en' ? item.tagEN : item.tagRU}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors duration-300">
                    {lang === 'en' ? item.titleEN : item.titleRU}
                  </h4>
                  
                  <p className="text-sm text-gray-400 leading-relaxed max-w-2xl">
                    {lang === 'en' ? item.descEN : item.descRU}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* TECH STACK SECTION */}
        <section id="tech" className="space-y-12 scroll-mt-24">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-xs uppercase tracking-widest text-indigo-400 font-mono font-semibold" id="tech-section-tag">
              {t[lang].stackTag}
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight" id="tech-section-title">
              {t[lang].stackTitle}
            </h3>
            <p className="text-gray-400 max-w-xl" id="tech-section-desc">
              {t[lang].stackDesc}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" id="tech-grid">
            {techStack.map((tech, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className={`p-5 rounded-3xl bg-white/5 border border-white/5 hover:border-indigo-500/30 flex flex-col items-center justify-center text-center space-y-3 transition-colors duration-300 shadow-xl ${tech.color}`}
                id={`tech-card-${idx}`}
              >
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  {tech.icon}
                </div>
                <div className="space-y-1">
                  <div className="font-bold text-white text-sm">{tech.name}</div>
                  <div className="text-[9px] text-gray-500 font-mono uppercase tracking-wider">{tech.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>


        {/* CONTACT SECTION */}
        <section id="contact" className="space-y-12 scroll-mt-24">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-xs uppercase tracking-widest text-indigo-400 font-mono font-semibold" id="contact-section-tag">
              {t[lang].contactTag}
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight" id="contact-section-title">
              {t[lang].contactTitle}
            </h3>
            <p className="text-gray-400 max-w-xl" id="contact-section-desc">
              {t[lang].contactDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="contact-container">
            
            <div className="col-span-1 lg:col-span-5 space-y-6">
              
              {/* Copyable Email Card */}
              <div className="p-6 rounded-3xl bg-white/5 border border-white/5 space-y-4 shadow-md">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500">
                  {t[lang].primaryRoute}
                </span>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">EMAIL</div>
                      <div className="text-sm font-semibold text-white">contact@ka4hok.ai</div>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all cursor-pointer"
                    id="contact-btn-copy"
                    title="Copy Email Address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Channels list */}
              <div className="p-6 rounded-3xl bg-white/5 border border-white/5 space-y-4 shadow-md">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500">
                  {t[lang].activeChannels}
                </span>
                
                <div className="space-y-3">
                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.02] hover:bg-white/5 border border-white/5 transition-all text-sm group"
                  >
                    <span className="flex items-center gap-2">
                      <Github className="w-4 h-4 text-gray-400" />
                      GitHub Profile
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-white transition-colors" />
                  </a>

                  <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.01] border border-white/5 text-sm opacity-60">
                    <span className="flex items-center gap-2 text-gray-500">
                      <Globe className="w-4 h-4" />
                      Telegram Channel ({t[lang].comingSoon})
                    </span>
                    <Lock className="w-3.5 h-3.5" />
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.01] border border-white/5 text-sm opacity-60">
                    <span className="flex items-center gap-2 text-gray-500">
                      <Layers className="w-4 h-4" />
                      X / Twitter ({t[lang].comingSoon})
                    </span>
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Contact Form */}
            <div className="col-span-1 lg:col-span-7">
              <div className="p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 shadow-xl">
                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.form 
                      onSubmit={handleContactSubmit} 
                      className="space-y-5"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      id="contact-form"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs uppercase tracking-wider font-mono text-gray-400 font-semibold">{t[lang].yourName}</label>
                          <input
                            type="text"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 text-sm transition-all text-white placeholder-gray-600"
                            placeholder="Alex Mercer"
                            required
                            id="contact-input-name"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs uppercase tracking-wider font-mono text-gray-400 font-semibold">{t[lang].emailAddress}</label>
                          <input
                            type="email"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 text-sm transition-all text-white placeholder-gray-600"
                            placeholder="alex@neuralnet.io"
                            required
                            id="contact-input-email"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs uppercase tracking-wider font-mono text-gray-400 font-semibold">{t[lang].message}</label>
                        <textarea
                          rows={4}
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 text-sm transition-all text-white placeholder-gray-600 resize-none"
                          placeholder={lang === 'en' ? "Describe your system requirements or proposal..." : "Опишите ваши технические требования или предложение..."}
                          required
                          id="contact-input-message"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-sm transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                        id="contact-submit-btn"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            {t[lang].sending}
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            {t[lang].sendMessage}
                          </>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      className="text-center py-12 space-y-4"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      id="contact-success-block"
                    >
                      <div className="w-16 h-16 bg-emerald-500/15 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-emerald-400 mb-2">
                        <Check className="w-8 h-8" />
                      </div>
                      <h4 className="text-2xl font-bold text-white">{t[lang].thankYou}</h4>
                      <p className="text-sm text-gray-400 max-w-md mx-auto">
                        {t[lang].thankYouSub}
                      </p>
                      <button 
                        onClick={() => setSubmitted(false)}
                        className="mt-4 px-6 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-semibold transition-all cursor-pointer"
                      >
                        {lang === 'en' ? "Send another message" : "Отправить еще одно сообщение"}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-12 border-t border-white/5 bg-[#050505] relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-gray-500 uppercase tracking-widest">
          <div className="flex gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <span className="text-gray-700">|</span>
            <span className="hover:text-white transition-colors font-mono">Email: contact@ka4hok.ai</span>
            <span className="text-gray-700">|</span>
            <span className="hover:text-white transition-colors">LinkedIn</span>
          </div>
          <div>
            {t[lang].madeWith} Ka4hok &copy; 2026
          </div>
        </div>
      </footer>

    </div>
  );
}
