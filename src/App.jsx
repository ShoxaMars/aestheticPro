import React, { useState, useEffect } from 'react';

// ИМПОРТ ИЗОБРАЖЕНИЙ ПРОЕКТОВ ИЗ src/assets/
import uzbekistanImg from './assets/uzbekistan_airports.jpg';
import paynetImg from './assets/paynet_expo.jpg';
import bigFamilyImg from './assets/big_family_group.jpg';
import luxuryShowroomImg from './assets/luxury_showroom.jpg';
import villaImg from './assets/villa_exterior.jpg';
import diningImg from './assets/dining_interior.jpg';

// СЛОВАРЬ ПЕРЕВОДОВ (I18N)
const translations = {
  ru: {
    topBarProd: "🏭 Собственное производство в Ташкенте",
    topBarNds: "🏛️ Работаем с НДС (12%)",
    topBarWarranty: "⚡ Гарантия от 24 месяцев",
    schedule: "Пн-Сб: 09:00 — 19:00",
    nav: { services: "Услуги", advantages: "Преимущества", portfolio: "Проекты", steps: "Этапы", contacts: "Контакты" },
    dept: "Отдел проектов",
    btnOrder: "Сделать заказ",
    btnOrderHero: "Сделать заказ напрямую",
    btnProjects: "Смотреть выполненные объекты",
    badgeHero: "Производственная компания полного цикла",
    heroTitle1: "Проектирование и застройка ",
    heroTitle2: "рекламных объектов и ЭКСПО",
    heroTitle3: " в Узбекистане",
    heroDesc: "Собственный цех 1500 м², ЧПУ оборудование и инжиниринговый отдел. Изготавливаем крышные установки, выставочные стенды, музейные мультимедиа и премиальную мебель. С соблюдением ГОСТ и гарантией по договору.",
    stats: [
      { val: "8+ ЛЕТ", label: "Опыта на рынке РУз" },
      { val: "1500 М²", label: "Площадь производственного цеха" },
      { val: "450+", label: "Сданных объектов под ключ" },
      { val: "100%", label: "Соблюдение сроков по SLA" }
    ],
    servicesSub: "Наши ключевые компетенции",
    servicesTitle: "Полный спектр производственных услуг",
    advSub: "Почему нас выбирают институциональные клиенты",
    advTitle: "Бескомпромиссный подход к качеству и праву",
    portSub: "Портфолио выполненных объектов",
    portTitle: "Реализованные проекты",
    stepsSub: "Прозрачный регламент",
    stepsTitle: "Как строится работа по объекту",
    formSub: "Прямой контакт с инжинирингом",
    formTitle: "Оформить заказ",
    formDesc: "Заполните форму — наш главный инженер свяжется с вами, уточнит детали и оформит ваш проект.",
    nameLabel: "Ваше имя *",
    phoneLabel: "Номер телефона *",
    companyLabel: "Название компании",
    taskLabel: "Суть задачи",
    btnSubmit: "Отправить заказ",
    formNotice: "Нажимая кнопку, вы подтверждаете согласие на обработку персональных данных.",
    categories: ['Все', 'ЭКСПО', 'Шоурумы', 'Мебель', 'Архитектура'],
    catsMap: { 'Все': 'Все', 'ЭКСПО': 'ЭКСПО', 'Шоурумы': 'Шоурумы', 'Мебель': 'Мебель', 'Архитектура': 'Архитектура' }
  },
  uz: {
    topBarProd: "🏭 Toshkentda o'z ishlab chiqarishimiz",
    topBarNds: "🏛️ QQS (12%) bilan ishlaymiz",
    topBarWarranty: "⚡ 24 oydan kafolat",
    schedule: "Dush-Shan: 09:00 — 19:00",
    nav: { services: "Xizmatlar", advantages: "Afzalliklar", portfolio: "Loyihalar", steps: "Bosqichlar", contacts: "Kontaktlar" },
    dept: "Loyihalar bo'limi",
    btnOrder: "Buyurtma berish",
    btnOrderHero: "To'g'ridan-to'g'ri buyurtma",
    btnProjects: "Bajarilgan loyihalar",
    badgeHero: "To'liq tsiklli ishlab chiqarish kompaniyasi",
    heroTitle1: "O'zbekistonda ",
    heroTitle2: "reklama ob'ektlari va EXPO",
    heroTitle3: " loyihalash va qurish",
    heroDesc: "1500 m² shaxsiy sex, CNC uskunalar va muhandislik bo'limi. Tom qurilmalari, ko'rgazma stendlari, muzey multimediasi va premium mebellar tayyorlaymiz.",
    stats: [
      { val: "8+ YIL", label: "O'zbekiston bozoridagi tajriba" },
      { val: "1500 M²", label: "Ishlab chiqarish sexi maydoni" },
      { val: "450+", label: "Topshirilgan loyihalar" },
      { val: "100%", label: "Muddasiga rioya qilish" }
    ],
    servicesSub: "Bizning asosiy kompetensiyalarimiz",
    servicesTitle: "Ishlab chiqarish xizmatlarining to'liq spektri",
    advSub: "Nima uchun bizni tanlashadi",
    advTitle: "Sifat va qonunchilikka murosasiz yondashuv",
    portSub: "Bajarilgan ob'ektlar portfoliosi",
    portTitle: "Amalga oshirilgan loyihalar",
    stepsSub: "Shaffof reglament",
    stepsTitle: "Ish jarayoni qanday quriladi",
    formSub: "Muhandislik bo'limi bilan aloqa",
    formTitle: "Buyurtma berish",
    formDesc: "Formani to'ldiring — bosh muhandisimiz siz bilan bog'lanadi va loyihangizni rasmiylashtiradi.",
    nameLabel: "Ismingiz *",
    phoneLabel: "Telefon raqamingiz *",
    companyLabel: "Kompaniya nomi",
    taskLabel: "Vazifa mazmuni",
    btnSubmit: "Buyurtmani yuborish",
    formNotice: "Tugmani bosish orqali siz shaxsiy ma'lumotlarni qayta ishlashga rozilik bildirasiz.",
    categories: ['Barchasi', 'EXPO', 'Shorumlar', 'Mebel', 'Arxitektura'],
    catsMap: { 'Все': 'Barchasi', 'ЭКСПО': 'EXPO', 'Шоурумы': 'Shorumlar', 'Мебель': 'Mebel', 'Архитектура': 'Arxitektura' }
  },
  en: {
    topBarProd: "🏭 Own manufacturing facility in Tashkent",
    topBarNds: "🏛️ VAT (12%) included",
    topBarWarranty: "⚡ 24+ months warranty",
    schedule: "Mon-Sat: 09:00 — 19:00",
    nav: { services: "Services", advantages: "Benefits", portfolio: "Projects", steps: "Steps", contacts: "Contacts" },
    dept: "Project Department",
    btnOrder: "Place Order",
    btnOrderHero: "Order Directly",
    btnProjects: "View Completed Projects",
    badgeHero: "Full-Cycle Production Company",
    heroTitle1: "Design & Construction of ",
    heroTitle2: "Advertising Objects & EXPO",
    heroTitle3: " in Uzbekistan",
    heroDesc: "1500 m² production facility, CNC machinery & engineering team. We manufacture rooftop structures, exhibition stands, museum multimedia & custom furniture.",
    stats: [
      { val: "8+ YEARS", label: "Experience in UZ market" },
      { val: "1500 M²", label: "Production facility area" },
      { val: "450+", label: "Turnkey completed projects" },
      { val: "100%", label: "SLA Deadline compliance" }
    ],
    servicesSub: "Our Key Competencies",
    servicesTitle: "Full Spectrum of Manufacturing Services",
    advSub: "Why Institutional Clients Choose Us",
    advTitle: "Uncompromising Approach to Quality & Law",
    portSub: "Portfolio of Completed Projects",
    portTitle: "Realized Projects",
    stepsSub: "Transparent Process",
    stepsTitle: "How We Build Your Project",
    formSub: "Direct Contact with Engineering",
    formTitle: "Place an Order",
    formDesc: "Fill out the form — our chief engineer will contact you to discuss details and finalize your order.",
    nameLabel: "Your Name *",
    phoneLabel: "Phone Number *",
    companyLabel: "Company Name",
    taskLabel: "Project Overview",
    btnSubmit: "Submit Order",
    formNotice: "By clicking the button you agree to the processing of personal data.",
    categories: ['All', 'EXPO', 'Showrooms', 'Furniture', 'Architecture'],
    catsMap: { 'Все': 'All', 'ЭКСПО': 'EXPO', 'Шоурумы': 'Showrooms', 'Мебель': 'Furniture', 'Архитектура': 'Architecture' }
  }
};

const portfolioProjects = [
  { title: "Uzbekistan Airports Expo Complex", category: "ЭКСПО", image: uzbekistanImg, stats: "320 м² • 12 days", desc: "Turnkey construction of a large-scale exhibition booth." },
  { title: "PAYNET Interactive Stand", category: "ЭКСПО", image: paynetImg, stats: "180 м² • 9 days", desc: "Futuristic space with integrated Tangible Engine touch tables." },
  { title: "Big Family Group Exposition", category: "ЭКСПО", image: bigFamilyImg, stats: "210 м² • 10 days", desc: "Natural veneer, heavy light systems, custom furniture." },
  { title: "Flagship Luxury Showroom", category: "Шоурумы", image: luxuryShowroomImg, stats: "450 м² • 22 days", desc: "Complete space reconstruction, CNC milling shelves, triplex glass." },
  { title: "Mansion Facade & Landscape", category: "Архитектура", image: villaImg, stats: "850 м² • 35 days", desc: "Composite facade panels, architectural lighting, street structures." },
  { title: "Executive Dining Area Interior", category: "Мебель", image: diningImg, stats: "120 м² • 15 days", desc: "Premium solid wood and steel furniture, acoustic wall panels." }
];

const fullServices = [
  { title: "Outdoor Advertising & Navigation", badge: "Heavy Duty", icon: "🏗️", desc: "Capital advertising structures with wind resistance and UV protection.", items: ["Rooftop installations (up to 30m)", "Liquid acrylic illuminated letters", "Inlaid composite lightboxes", "Airport & city navigation pylons"] },
  { title: "Museums, EXPO & Scenography", badge: "Turnkey Expo", icon: "🏛️", desc: "Exhibition stand construction of any complexity with warranty support.", items: ["Two-story & exclusive expo stands", "Museum displays & sealed showcases", "Flagship showroom decoration", "Theater scenery & stage sets"] },
  { title: "Museum Digital & LED Systems", badge: "High-Tech", icon: "🖥️", desc: "Integration of multimedia tech into architectural environments.", items: ["TES (Tangible Engine) interactive tables", "Vandal-proof touch kiosks", "Interior & outdoor LED screens", "3D Projection mapping & holo-cubes"] },
  { title: "Corporate Furniture & POSM", badge: "Custom Order", icon: "🛋️", desc: "Custom and batch production of commercial & office furniture.", items: ["Executive meeting room furniture", "Composite stone & metal reception desks", "Retail islands & branded POS stands", "Acoustic partitions & wall panels"] }
];

const advantages = [
  { title: "1500 m² Production Facility", desc: "CNC machines, metal laser cutting, welding & powder coating stations.", num: "01" },
  { title: "VAT (12%) Contract Compliance", desc: "Full legal documentation package with strict delay penalty terms.", num: "02" },
  { title: "24-Month Warranty", desc: "Using high-grade European and Korean LEDs (Baltled, Samsung) and IP67 power units.", num: "03" },
  { title: "24/7 Installation Across UZ", desc: "In-house fleet and certified high-altitude mounting team.", num: "04" }
];

const stepsData = [
  { num: "01", title: "Technical Audit & Survey", desc: "On-site engineering inspection, load check, electrical hookup audit, and technical task creation." },
  { num: "02", title: "3D Visuals & Engineering", desc: "Photorealistic 3D rendering, blueprint creation, and fixed-price calculation." },
  { num: "03", title: "In-House Manufacturing", desc: "CNC milling, bending, frame welding, powder coating, and LED module assembly." },
  { num: "04", title: "Logistics & Night Assembly", desc: "Special transport delivery, safe overnight installation without stopping your workflow." },
  { num: "05", title: "Handover & Warranty Support", desc: "Act signing, documentation transfer, and 24-month maintenance warranty setup." }
];

export default function App() {
  const [formData, setFormData] = useState({ name: '', phone: '', company: '', task: '' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Все');
  const [lang, setLang] = useState('ru');
  const [darkMode, setDarkMode] = useState(false); // Светлая тема по умолчанию

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const t = translations[lang];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const TELEGRAM_TOKEN = '8789762188:AAHHoTVVVkkZokBywcgFRApomADMZzD9IRQ';
    const CHAT_ID = '5836081232';
    const text = `💼 *НОВАЯ ЗАЯВКА С САЙТА [${lang.toUpperCase()}]*\n\n👤 *Имя:* ${formData.name}\n📞 *Телефон:* ${formData.phone}\n🏢 *Компания:* ${formData.company || '-'}\n📝 *Задача:* ${formData.task || '-'}`;
    
    try {
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: text, parse_mode: 'Markdown' })
      });

      if (response.ok) {
        alert('Заявка принята! / Buyurtma qabul qilindi!');
        setFormData({ name: '', phone: '', company: '', task: '' });
      } else {
        alert('Ошибка при отправке.');
      }
    } catch (error) {
      alert('Ошибка соединения.');
    }
  };

  const filteredProjects = activeFilter === 'Все'
    ? portfolioProjects
    : portfolioProjects.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#00102b] text-slate-800 dark:text-slate-100 font-sans antialiased selection:bg-[#BDA06A] selection:text-black transition-colors duration-300">
      
      {/* TOP INFOBAR */}
      <div className="bg-[#002157] border-b border-[#BDA06A]/30 text-[11px] font-medium text-slate-200 py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
            <span>{t.topBarProd}</span>
            <span className="hidden md:inline">{t.topBarNds}</span>
            <span className="hidden md:inline">{t.topBarWarranty}</span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <span className="hidden sm:inline">{t.schedule}</span>
            <a href="mailto:aestheticpro2018@gmail.com" className="hover:text-[#BDA06A] transition-colors text-slate-100">
              aestheticpro2018@gmail.com
            </a>

            {/* ЯЗЫКОВОЙ ПЕРЕКЛЮЧАТЕЛЬ */}
            <div className="flex items-center gap-1 bg-[#00102b]/60 border border-[#BDA06A]/40 rounded p-0.5 ml-2">
              <button 
                onClick={() => setLang('ru')} 
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${lang === 'ru' ? 'bg-[#BDA06A] text-black shadow-md' : 'hover:bg-black/30 text-slate-200'}`}
              >
                🇷🇺 RU
              </button>
              <button 
                onClick={() => setLang('uz')} 
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${lang === 'uz' ? 'bg-[#BDA06A] text-black shadow-md' : 'hover:bg-black/30 text-slate-200'}`}
              >
                🇺🇿 UZ
              </button>
              <button 
                onClick={() => setLang('en')} 
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${lang === 'en' ? 'bg-[#BDA06A] text-black shadow-md' : 'hover:bg-black/30 text-slate-200'}`}
              >
                🇬🇧 EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-50/90 dark:bg-[#00102b]/90 border-b border-slate-200 dark:border-[#BDA06A]/30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          
          {/* ЛОГОТИП (Используем прямую ссылку из public/logo.jpg) */}
          <a href="#" className="flex items-center gap-4 group">
            <img 
              src="/logo.jpg" 
              alt="Aesthetic Pro Logo" 
              className="w-16 h-16 rounded-full border-2 border-[#BDA06A]/40 group-hover:border-[#BDA06A] transition-all duration-300 shadow-md object-cover"
            />
            <div>
              <div className="text-xl sm:text-2xl font-black font-sans tracking-tight uppercase text-[#002157] dark:text-white transition-colors">
                AESTHETIC <span className="text-[#BDA06A]">PRO</span>
              </div>
              <div className="text-[9px] uppercase tracking-widest text-slate-500 dark:text-slate-400 font-medium">Production & Expo Group</div>
            </div>
          </a>

          {/* МЕНЮ НАВИГАЦИИ */}
          <nav className="hidden lg:flex space-x-7 text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300">
            <a href="#services" className="hover:text-[#BDA06A] transition-colors py-1">{t.nav.services}</a>
            <a href="#advantages" className="hover:text-[#BDA06A] transition-colors py-1">{t.nav.advantages}</a>
            <a href="#portfolio" className="hover:text-[#BDA06A] transition-colors py-1">{t.nav.portfolio}</a>
            <a href="#steps" className="hover:text-[#BDA06A] transition-colors py-1">{t.nav.steps}</a>
            <a href="#contacts" className="hover:text-[#BDA06A] transition-colors py-1">{t.nav.contacts}</a>
          </nav>

          <div className="hidden sm:flex items-center gap-5">
            <div className="text-right">
              <a href="tel:+998952247585" className="block text-base font-bold text-[#002157] dark:text-white transition-colors font-mono">
                +998 (95) 224 75 85
              </a>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">{t.dept}</span>
            </div>

            <a href="#contact-form" className="px-5 py-3 text-xs font-bold uppercase tracking-wider bg-[#BDA06A] hover:bg-[#a28a5a] text-black rounded transition-all shadow-md">
              {t.btnOrder}
            </a>

            {/* ПЕРЕКЛЮЧАТЕЛЬ СВЕТЛОЙ / ТЕМНОЙ ТЕМЫ */}
            <button 
              onClick={() => setDarkMode(!darkMode)} 
              className="p-2.5 rounded-full border border-slate-300 dark:border-[#BDA06A]/40 text-slate-600 dark:text-[#BDA06A] hover:bg-slate-100 dark:hover:bg-[#BDA06A]/10 transition-colors"
              title={darkMode ? "Включить светлую тему" : "Включить темную тему"}
            >
              {darkMode ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
            </button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-[#002157] dark:text-[#BDA06A]">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-100 dark:bg-[#12151b] border-b border-slate-200 dark:border-[#BDA06A]/30 px-6 py-6 space-y-4">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold uppercase text-slate-700 dark:text-slate-300 hover:text-[#BDA06A]">{t.nav.services}</a>
            <a href="#advantages" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold uppercase text-slate-700 dark:text-slate-300 hover:text-[#BDA06A]">{t.nav.advantages}</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold uppercase text-slate-700 dark:text-slate-300 hover:text-[#BDA06A]">{t.nav.portfolio}</a>
            <a href="#steps" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold uppercase text-slate-700 dark:text-slate-300 hover:text-[#BDA06A]">{t.nav.steps}</a>
            <a href="#contacts" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold uppercase text-slate-700 dark:text-slate-300 hover:text-[#BDA06A]">{t.nav.contacts}</a>
            <a href="#contact-form" onClick={() => setMobileMenuOpen(false)} className="block text-center py-3 text-xs font-bold uppercase bg-[#BDA06A] text-black rounded">
              {t.btnOrder}
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative py-20 lg:py-28 px-4 max-w-7xl mx-auto overflow-hidden">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#002157]/5 dark:bg-[#BDA06A]/5 rounded-full blur-3xl -z-10"></div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-8 border border-[#002157]/20 dark:border-[#BDA06A]/30 bg-slate-100 dark:bg-[#BDA06A]/10 text-[#002157] dark:text-[#BDA06A] rounded text-xs font-bold uppercase tracking-widest">
          <span className="w-2.5 h-2.5 rounded-full bg-[#BDA06A] animate-pulse"></span>
          {t.badgeHero}
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#002157] dark:text-white max-w-5xl leading-tight mb-8">
          {t.heroTitle1}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#AA7C11] via-[#BDA06A] to-[#F3E5AB]">{t.heroTitle2}</span>
          {t.heroTitle3}
        </h1>

        <p className="text-slate-700 dark:text-slate-300 text-base sm:text-xl max-w-3xl leading-relaxed mb-10">
          {t.heroDesc}
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#contact-form" className="px-8 py-4 bg-[#BDA06A] hover:bg-[#a28a5a] text-black font-extrabold rounded text-xs sm:text-sm uppercase tracking-widest transition-all text-center">
            {t.btnOrderHero}
          </a>
          <a href="#portfolio" className="px-8 py-4 border border-slate-300 dark:border-[#BDA06A]/40 text-slate-700 dark:text-slate-200 hover:border-[#BDA06A] hover:text-[#BDA06A] font-bold rounded text-xs sm:text-sm uppercase tracking-widest transition-all text-center">
            {t.btnProjects}
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-slate-200 dark:border-[#BDA06A]/20">
          {t.stats.map((s, idx) => (
            <div key={idx}>
              <div className="text-3xl sm:text-4xl font-black font-mono text-[#002157] dark:text-[#BDA06A] mb-1">{s.val}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 px-4 max-w-7xl mx-auto border-t border-slate-200 dark:border-[#BDA06A]/20 scroll-mt-20">
        <div className="mb-14">
          <div className="text-xs font-bold text-[#BDA06A] uppercase tracking-widest mb-2">{t.servicesSub}</div>
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#002157] dark:text-white">{t.servicesTitle}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {fullServices.map((service, idx) => (
            <div key={idx} className="p-8 rounded-lg bg-slate-100 dark:bg-[#12151b] border border-slate-200 dark:border-[#BDA06A]/30 hover:border-[#BDA06A]/70 transition-all flex flex-col justify-between group shadow-sm hover:shadow-lg dark:hover:shadow-[#BDA06A]/5">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="text-4xl p-3 bg-white dark:bg-[#00102b] border border-slate-200 dark:border-[#BDA06A]/30 rounded">{service.icon}</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase bg-[#BDA06A]/10 text-[#BDA06A] border border-[#BDA06A]/30 rounded">
                    {service.badge}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#002157] dark:text-white uppercase mb-3 group-hover:text-[#BDA06A] transition-colors">{service.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">{service.desc}</p>
                <div className="border-t border-slate-200 dark:border-[#BDA06A]/20 pt-4 mb-6">
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#BDA06A] font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <a href="#contact-form" className="inline-flex items-center gap-2 text-xs font-bold uppercase text-[#BDA06A] hover:text-[#a28a5a] transition-colors pt-2">
                {t.btnOrder} <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ADVANTAGES */}
      <section id="advantages" className="py-20 px-4 max-w-7xl mx-auto border-t border-slate-200 dark:border-[#BDA06A]/20 scroll-mt-20">
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="text-xs font-bold text-[#BDA06A] uppercase tracking-widest mb-2">{t.advSub}</div>
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#002157] dark:text-white">{t.advTitle}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((adv) => (
            <div key={adv.num} className="p-6 bg-slate-100 dark:bg-[#12151b] border border-slate-200 dark:border-[#BDA06A]/30 rounded hover:border-[#BDA06A]/50 transition-all shadow-sm">
              <div className="text-4xl font-black font-mono text-[#002157]/20 dark:text-[#BDA06A]/30 mb-4">{adv.num}</div>
              <h3 className="text-lg font-bold text-[#002157] dark:text-white mb-3 uppercase">{adv.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">{adv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-20 px-4 max-w-7xl mx-auto border-t border-slate-200 dark:border-[#BDA06A]/20 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-xs font-bold text-[#BDA06A] uppercase tracking-widest mb-2">{t.portSub}</div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#002157] dark:text-white">{t.portTitle}</h2>
          </div>
          
          <div className="flex gap-2.5 flex-wrap justify-start">
            {['Все', 'ЭКСПО', 'Шоурумы', 'Мебель', 'Архитектура'].map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded text-xs font-bold uppercase transition-all border ${
                  activeFilter === cat 
                    ? 'bg-[#BDA06A] text-black border-[#BDA06A] font-extrabold shadow' 
                    : 'bg-white dark:bg-[#0a0c0f] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-[#BDA06A]/30 hover:border-[#BDA06A]/50 hover:text-[#BDA06A]'
                }`}
              >
                {t.catsMap[cat]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="group bg-slate-100 dark:bg-[#12151b] border border-slate-200 dark:border-[#BDA06A]/30 hover:border-[#BDA06A]/60 transition-all rounded overflow-hidden shadow-sm hover:shadow-lg">
              <div className="h-64 overflow-hidden relative">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute top-4 right-4 px-3 py-1 text-[10px] font-bold uppercase bg-[#BDA06A] text-black border border-[#BDA06A] rounded shadow-md">
                  {t.catsMap[project.category] || project.category}
                </span>
              </div>
              <div className="p-6">
                <div className="text-xs font-mono font-semibold text-[#BDA06A] mb-2">{project.stats}</div>
                <h3 className="text-xl font-bold text-[#002157] dark:text-white uppercase mb-3 group-hover:text-[#BDA06A] transition-colors leading-tight">{project.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STEPS */}
      <section id="steps" className="py-20 px-4 max-w-7xl mx-auto border-t border-slate-200 dark:border-[#BDA06A]/20 scroll-mt-20">
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="text-xs font-bold text-[#BDA06A] uppercase tracking-widest mb-2">{t.stepsSub}</div>
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#002157] dark:text-white">{t.stepsTitle}</h2>
        </div>

        <div className="space-y-4 max-w-5xl mx-auto">
          {stepsData.map((step) => (
            <div key={step.num} className="p-6 rounded bg-slate-100 dark:bg-[#12151b] border border-slate-200 dark:border-[#BDA06A]/30 flex flex-col md:flex-row md:items-center gap-6 shadow-sm hover:border-[#BDA06A]/40 transition-all duration-300">
              <div className="text-3xl font-black font-mono text-[#002157] dark:text-[#BDA06A] bg-white dark:bg-[#0a0c0f] border border-slate-200 dark:border-[#BDA06A]/30 w-16 h-16 rounded flex items-center justify-center flex-shrink-0 shadow-inner">
                {step.num}
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#002157] dark:text-white uppercase mb-1">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-normal leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact-form" className="py-20 px-4 max-w-4xl mx-auto scroll-mt-20">
        <div className="p-8 sm:p-12 rounded-xl border-2 border-[#BDA06A] bg-white dark:bg-[#12151b] shadow-2xl shadow-[#BDA06A]/10">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold text-[#BDA06A] uppercase tracking-widest">{t.formSub}</span>
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#002157] dark:text-white mt-2 leading-tight">{t.formTitle}</h2>
            <p className="text-xs sm:text-base text-slate-600 dark:text-slate-400 mt-3 font-normal">{t.formDesc}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-300 mb-2.5">{t.nameLabel}</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                  className="w-full px-4 py-3.5 rounded bg-white dark:bg-[#00102b] border border-slate-200 dark:border-[#BDA06A]/30 focus:border-[#BDA06A] transition-colors text-slate-800 dark:text-white text-sm focus:ring-1 focus:ring-[#BDA06A]" 
                  placeholder="Константин" 
                />
              </div>
              <div>
                <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-300 mb-2.5">{t.phoneLabel}</label>
                <input 
                  type="tel" 
                  required 
                  value={formData.phone} 
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
                  className="w-full px-4 py-3.5 rounded bg-white dark:bg-[#00102b] border border-slate-200 dark:border-[#BDA06A]/30 focus:border-[#BDA06A] transition-colors text-slate-800 dark:text-white text-sm font-mono focus:ring-1 focus:ring-[#BDA06A]" 
                  placeholder="+998 (90) 123-45-67" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-300 mb-2.5">{t.companyLabel}</label>
                <input 
                  type="text" 
                  value={formData.company} 
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })} 
                  className="w-full px-4 py-3.5 rounded bg-white dark:bg-[#00102b] border border-slate-200 dark:border-[#BDA06A]/30 focus:border-[#BDA06A] transition-colors text-slate-800 dark:text-white text-sm focus:ring-1 focus:ring-[#BDA06A]" 
                  placeholder="ООО «Компания»" 
                />
              </div>
              <div>
                <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-300 mb-2.5">{t.taskLabel}</label>
                <input 
                  type="text" 
                  value={formData.task} 
                  onChange={(e) => setFormData({ ...formData, task: e.target.value })} 
                  className="w-full px-4 py-3.5 rounded bg-white dark:bg-[#00102b] border border-slate-200 dark:border-[#BDA06A]/30 focus:border-[#BDA06A] transition-colors text-slate-800 dark:text-white text-sm focus:ring-1 focus:ring-[#BDA06A]" 
                  placeholder="Стенд 150 м², вывеска..." 
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full py-4.5 bg-[#BDA06A] hover:bg-[#a28a5a] text-black font-extrabold uppercase rounded transition-all text-xs sm:text-sm shadow-xl shadow-[#BDA06A]/15 font-sans"
            >
              {t.btnSubmit}
            </button>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 text-center mt-4">{t.formNotice}</p>
          </form>
        </div>
      </section>

      {/* FOOTER & MAP (ТОЧНЫЙ АДРЕС ТАШКЕНТ) */}
      <footer id="contacts" className="border-t border-slate-200 dark:border-[#BDA06A]/30 bg-[#00102b] py-16 px-4 text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
               <img src="/logo.jpg" alt="Aesthetic Pro Logo" className="w-14 h-14 rounded-full border-2 border-[#BDA06A]/60 object-cover" />
               <div className="text-xl font-black font-sans uppercase text-white">AESTHETIC <span className="text-[#BDA06A]">PRO</span></div>
            </div>
            <p className="text-slate-200 leading-relaxed font-normal">
              ООО "AESTHETIC PRO". Производственное агентство полного цикла в Ташкенте.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase text-white mb-4 border-b border-[#BDA06A]/40 pb-2.5">Контакты</h4>
            <div className="space-y-2 font-mono">
              <a href="tel:+998952247585" className="block text-slate-100 hover:text-[#BDA06A] text-sm">+998 (95) 224 75 85</a>
              <a href="tel:+998952167585" className="block text-slate-100 hover:text-[#BDA06A] text-sm">+998 (95) 216 75 85</a>
              <a href="mailto:aestheticpro2018@gmail.com" className="block text-slate-100 hover:text-[#BDA06A] pt-2 text-xs font-sans">aestheticpro2018@gmail.com</a>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase text-white mb-4 border-b border-[#BDA06A]/40 pb-2.5">Локация</h4>
            <p className="text-slate-100 mb-3.5 leading-relaxed">
              📍 Узбекистан, г. Ташкент, Чиланзарский район, массив Чиланзар, 2-й квартал, д. 15
            </p>
            <a href="https://yandex.uz/maps/10335/tashkent/?ll=69.2133%2C41.2827&z=16" target="_blank" rel="noreferrer" className="text-[#BDA06A] hover:underline font-semibold flex items-center gap-1.5">
              Открыть на Яндекс Картах (Ташкент) →
            </a>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase text-white mb-4 border-b border-[#BDA06A]/40 pb-2.5">Реквизиты</h4>
            <ul className="space-y-2 text-slate-100 font-normal">
              <li>Плательщик НДС 12%</li>
              <li>Собственное производство</li>
              <li>Лицензированный монтаж</li>
            </ul>
          </div>
        </div>

        {/* ИНТЕРАКТИВНАЯ КАРТА ЯНДЕКС (ТАШКЕНТ) */}
        <div className="max-w-7xl mx-auto mb-12 rounded-xl overflow-hidden border border-[#BDA06A]/30 shadow-lg">
          <iframe 
            title="Яндекс Карта Ташкент Чиланзар"
            src="https://yandex.ru/map-widget/v1/?ll=69.2133%2C41.2827&z=15&pt=69.2133,41.2827,pm2rdm" 
            width="100%" 
            height="300" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy"
          ></iframe>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-[#BDA06A]/30 flex justify-between items-center text-slate-300 font-normal">
          <p>© 2018–2026 ООО «Aesthetic Pro»</p>
          <p className="font-mono text-[10px]">TASHKENT • UZBEKISTAN</p>
        </div>
      </footer>

    </div>
  );
}