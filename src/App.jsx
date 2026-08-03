import React, { useState } from 'react';

// Импорт изображений проектов из src/assets/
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
    <div className="min-h-screen bg-[#0a0c0f] text-slate-100 font-sans antialiased selection:bg-[#D4AF37] selection:text-black">
      
      {/* TOP INFOBAR */}
      <div className="bg-[#050608] border-b border-[#1e232d] text-[11px] font-semibold text-slate-400 py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
            <span>{t.topBarProd}</span>
            <span className="hidden md:inline">{t.topBarNds}</span>
            <span className="hidden md:inline">{t.topBarWarranty}</span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <span className="hidden sm:inline">{t.schedule}</span>
            <a href="mailto:aestheticpro2018@gmail.com" className="hover:text-[#D4AF37] transition-colors text-slate-300">
              aestheticpro2018@gmail.com
            </a>

            {/* ЯЗЫКОВОЙ ПЕРЕКЛЮЧАТЕЛЬ */}
            <div className="flex items-center gap-1 bg-[#12151b] border border-[#232936] rounded p-0.5 ml-2">
              <button 
                onClick={() => setLang('ru')} 
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${lang === 'ru' ? 'bg-[#D4AF37] text-black shadow' : 'hover:bg-[#1a1f29] text-slate-300'}`}
              >
                🇷🇺 RU
              </button>
              <button 
                onClick={() => setLang('uz')} 
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${lang === 'uz' ? 'bg-[#D4AF37] text-black shadow' : 'hover:bg-[#1a1f29] text-slate-300'}`}
              >
                🇺🇿 UZ
              </button>
              <button 
                onClick={() => setLang('en')} 
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${lang === 'en' ? 'bg-[#D4AF37] text-black shadow' : 'hover:bg-[#1a1f29] text-slate-300'}`}
              >
                🇬🇧 EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0a0c0f]/90 border-b border-[#1e232d] shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          
          {/* БОЛЬШОЕ КРУГЛОЕ ЛОГО */}
          <a href="#" className="flex items-center gap-4 group">
            <img 
              src="/logo.jpg" 
              alt="Aesthetic Pro Logo" 
              className="w-16 h-16 rounded-full border-2 border-[#D4AF37]/60 object-cover group-hover:border-[#D4AF37] transition-all duration-300 shadow-xl shadow-[#D4AF37]/10"
            />
            <div>
              <div className="text-xl sm:text-2xl font-black font-mono tracking-wider uppercase text-white group-hover:text-[#D4AF37] transition-colors">
                AESTHETIC<span className="text-[#D4AF37]">PRO</span>
              </div>
              <div className="text-[9px] uppercase tracking-widest text-slate-400 font-medium">Production & Expo Group</div>
            </div>
          </a>

          {/* МЕНЮ НАВИГАЦИИ */}
          <nav className="hidden lg:flex space-x-8 text-xs font-bold uppercase tracking-widest text-slate-300">
            <a href="#services" className="hover:text-[#D4AF37] transition-colors py-1 border-b-2 border-transparent hover:border-[#D4AF37]">{t.nav.services}</a>
            <a href="#advantages" className="hover:text-[#D4AF37] transition-colors py-1 border-b-2 border-transparent hover:border-[#D4AF37]">{t.nav.advantages}</a>
            <a href="#portfolio" className="hover:text-[#D4AF37] transition-colors py-1 border-b-2 border-transparent hover:border-[#D4AF37]">{t.nav.portfolio}</a>
            <a href="#steps" className="hover:text-[#D4AF37] transition-colors py-1 border-b-2 border-transparent hover:border-[#D4AF37]">{t.nav.steps}</a>
            <a href="#contacts" className="hover:text-[#D4AF37] transition-colors py-1 border-b-2 border-transparent hover:border-[#D4AF37]">{t.nav.contacts}</a>
          </nav>

          <div className="hidden sm:flex items-center gap-5">
            <div className="text-right">
              <a href="tel:+998952247585" className="block text-base font-bold text-white hover:text-[#D4AF37] transition-colors font-mono">
                +998 (95) 224 75 85
              </a>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">{t.dept}</span>
            </div>
            <a href="#contact-form" className="px-5 py-3 text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] hover:from-[#c2a032] hover:to-[#e3d59b] text-black rounded font-bold transition-all shadow-lg shadow-[#D4AF37]/20">
              {t.btnOrder}
            </a>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-slate-300 hover:text-[#D4AF37]">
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
          <div className="lg:hidden bg-[#12151b] border-b border-[#1e232d] px-6 py-6 space-y-4">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold uppercase text-slate-300 hover:text-[#D4AF37]">{t.nav.services}</a>
            <a href="#advantages" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold uppercase text-slate-300 hover:text-[#D4AF37]">{t.nav.advantages}</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold uppercase text-slate-300 hover:text-[#D4AF37]">{t.nav.portfolio}</a>
            <a href="#steps" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold uppercase text-slate-300 hover:text-[#D4AF37]">{t.nav.steps}</a>
            <a href="#contacts" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold uppercase text-slate-300 hover:text-[#D4AF37]">{t.nav.contacts}</a>
            <a href="#contact-form" onClick={() => setMobileMenuOpen(false)} className="block text-center py-3 text-xs font-bold uppercase bg-[#D4AF37] text-black rounded">
              {t.btnOrder}
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative py-20 lg:py-28 px-4 max-w-7xl mx-auto overflow-hidden">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-8 border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37] rounded text-xs font-bold uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
          {t.badgeHero}
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white max-w-5xl leading-tight mb-8">
          {t.heroTitle1}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA7C11]">{t.heroTitle2}</span>
          {t.heroTitle3}
        </h1>

        <p className="text-slate-300 text-base sm:text-xl max-w-3xl leading-relaxed mb-10 font-normal">
          {t.heroDesc}
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#contact-form" className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] hover:from-[#c2a032] hover:to-[#e3d59b] text-black font-extrabold rounded text-xs sm:text-sm uppercase tracking-widest transition-all shadow-xl shadow-[#D4AF37]/15 text-center">
            {t.btnOrderHero}
          </a>
          <a href="#portfolio" className="px-8 py-4 bg-[#12151b] border border-[#2a303d] hover:border-[#D4AF37] text-slate-200 hover:text-white font-bold rounded text-xs sm:text-sm uppercase tracking-widest transition-all text-center">
            {t.btnProjects}
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-[#1e232d]">
          {t.stats.map((s, idx) => (
            <div key={idx}>
              <div className="text-3xl sm:text-4xl font-black font-mono text-[#D4AF37] mb-1">{s.val}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 px-4 max-w-7xl mx-auto border-t border-[#1e232d] scroll-mt-20">
        <div className="mb-14">
          <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest mb-2">{t.servicesSub}</div>
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-white">{t.servicesTitle}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {fullServices.map((service, idx) => (
            <div key={idx} className="p-8 rounded-lg bg-[#12151b] border border-[#1e232d] hover:border-[#D4AF37]/70 transition-all flex flex-col justify-between group hover:shadow-xl hover:shadow-[#D4AF37]/5">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="text-4xl p-3 bg-[#0a0c0f] border border-[#1e232d] rounded group-hover:border-[#D4AF37]/40 transition-colors">{service.icon}</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 rounded">
                    {service.badge}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white uppercase mb-3 group-hover:text-[#D4AF37] transition-colors">{service.title}</h3>
                <p className="text-sm text-slate-400 mb-6">{service.desc}</p>
                <div className="border-t border-[#1e232d] pt-4 mb-6">
                  <ul className="space-y-2 text-xs text-slate-300">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#D4AF37] font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <a href="#contact-form" className="inline-flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] hover:text-[#f3e5ab] transition-colors">
                {t.btnOrder} <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ADVANTAGES */}
      <section id="advantages" className="py-20 px-4 max-w-7xl mx-auto border-t border-[#1e232d] scroll-mt-20">
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest mb-2">{t.advSub}</div>
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-white">{t.advTitle}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((adv) => (
            <div key={adv.num} className="p-6 bg-[#12151b] border border-[#1e232d] rounded hover:border-[#D4AF37]/40 transition-all">
              <div className="text-4xl font-black font-mono text-[#D4AF37]/40 mb-4">{adv.num}</div>
              <h3 className="text-lg font-bold text-white mb-3 uppercase">{adv.title}</h3>
              <p className="text-xs text-slate-400">{adv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-20 px-4 max-w-7xl mx-auto border-t border-[#1e232d] scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest mb-2">{t.portSub}</div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-white">{t.portTitle}</h2>
          </div>
          
          <div className="flex gap-2 flex-wrap">
            {['Все', 'ЭКСПО', 'Шоурумы', 'Мебель', 'Архитектура'].map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded text-xs font-bold uppercase transition-all border ${
                  activeFilter === cat 
                    ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-extrabold' 
                    : 'bg-[#0a0c0f] text-slate-400 border-[#1e232d] hover:border-[#D4AF37]/40 hover:text-white'
                }`}
              >
                {t.catsMap[cat]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="group bg-[#12151b] border border-[#1e232d] hover:border-[#D4AF37]/50 transition-all rounded overflow-hidden shadow-lg">
              <div className="h-64 overflow-hidden relative">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute top-4 right-4 px-3 py-1 text-[10px] font-bold uppercase bg-black/80 text-[#D4AF37] border border-[#D4AF37]/40 rounded backdrop-blur-md">
                  {t.catsMap[project.category] || project.category}
                </span>
              </div>
              <div className="p-6">
                <div className="text-xs font-mono font-semibold text-[#D4AF37] mb-2">{project.stats}</div>
                <h3 className="text-xl font-bold text-white uppercase mb-3 group-hover:text-[#D4AF37] transition-colors">{project.title}</h3>
                <p className="text-xs text-slate-400">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STEPS */}
      <section id="steps" className="py-20 px-4 max-w-7xl mx-auto border-t border-[#1e232d] scroll-mt-20">
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest mb-2">{t.stepsSub}</div>
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-white">{t.stepsTitle}</h2>
        </div>

        <div className="space-y-4">
          {stepsData.map((step) => (
            <div key={step.num} className="p-6 rounded bg-[#12151b] border border-[#1e232d] hover:border-[#D4AF37]/40 transition-all flex flex-col md:flex-row md:items-center gap-6">
              <div className="text-3xl font-black font-mono text-[#D4AF37] bg-[#0a0c0f] border border-[#1e232d] w-16 h-16 rounded flex items-center justify-center flex-shrink-0">
                {step.num}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white uppercase mb-1">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact-form" className="py-20 px-4 max-w-4xl mx-auto scroll-mt-20">
        <div className="p-8 sm:p-12 rounded-lg border border-[#D4AF37]/50 bg-[#12151b] shadow-2xl shadow-[#D4AF37]/5">
          <div className="mb-8">
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest">{t.formSub}</span>
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-white mt-1">{t.formTitle}</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">{t.formDesc}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs uppercase font-bold text-slate-300 mb-2">{t.nameLabel}</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                  className="w-full px-4 py-3.5 rounded bg-[#090b0e] border border-[#1e232d] text-white focus:outline-none focus:border-[#D4AF37] text-sm" 
                  placeholder="Константин" 
                />
              </div>
              <div>
                <label className="block text-xs uppercase font-bold text-slate-300 mb-2">{t.phoneLabel}</label>
                <input 
                  type="tel" 
                  required 
                  value={formData.phone} 
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
                  className="w-full px-4 py-3.5 rounded bg-[#090b0e] border border-[#1e232d] text-white focus:outline-none focus:border-[#D4AF37] text-sm font-mono" 
                  placeholder="+998 (90) 123-45-67" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs uppercase font-bold text-slate-300 mb-2">{t.companyLabel}</label>
                <input 
                  type="text" 
                  value={formData.company} 
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })} 
                  className="w-full px-4 py-3.5 rounded bg-[#090b0e] border border-[#1e232d] text-white focus:outline-none focus:border-[#D4AF37] text-sm" 
                  placeholder="ООО «Компания»" 
                />
              </div>
              <div>
                <label className="block text-xs uppercase font-bold text-slate-300 mb-2">{t.taskLabel}</label>
                <input 
                  type="text" 
                  value={formData.task} 
                  onChange={(e) => setFormData({ ...formData, task: e.target.value })} 
                  className="w-full px-4 py-3.5 rounded bg-[#090b0e] border border-[#1e232d] text-white focus:outline-none focus:border-[#D4AF37] text-sm" 
                  placeholder="Стенд 150 м², вывеска..." 
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] hover:from-[#c2a032] hover:to-[#e3d59b] text-black font-extrabold uppercase rounded transition-all text-xs sm:text-sm shadow-lg shadow-[#D4AF37]/20"
            >
              {t.btnSubmit}
            </button>
            <p className="text-[10px] text-slate-500 text-center">{t.formNotice}</p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contacts" className="border-t border-[#1e232d] bg-[#050608] py-16 px-4 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
               <img src="/logo.jpg" alt="Aesthetic Pro Logo" className="w-14 h-14 rounded-full border-2 border-[#D4AF37]/40 object-cover" />
               <div className="text-lg font-black font-mono text-white">AESTHETIC<span className="text-[#D4AF37]">PRO</span></div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              ООО "AESTHETIC PRO". Производственное агентство полного цикла в Ташкенте.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase text-white mb-4 border-b border-[#1e232d] pb-2">Контакты</h4>
            <div className="space-y-2 font-mono">
              <a href="tel:+998952247585" className="block text-slate-300 hover:text-[#D4AF37] text-sm">+998 (95) 224 75 85</a>
              <a href="tel:+998952167585" className="block text-slate-300 hover:text-[#D4AF37] text-sm">+998 (95) 216 75 85</a>
              <a href="mailto:aestheticpro2018@gmail.com" className="block text-slate-500 hover:text-slate-300 pt-2 text-xs">aestheticpro2018@gmail.com</a>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase text-white mb-4 border-b border-[#1e232d] pb-2">Локация</h4>
            <p className="text-slate-300 mb-3">г. Ташкент, Чиланзарский район, массив Чиланзар, 2-й квартал, д. 15</p>
            <a href="https://yandex.uz/maps/-/CDuXuM2C" target="_blank" rel="noreferrer" className="text-[#D4AF37] hover:underline">
              Открыть на Яндекс Картах →
            </a>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase text-white mb-4 border-b border-[#1e232d] pb-2">Реквизиты</h4>
            <ul className="space-y-1.5 text-slate-500">
              <li>Плательщик НДС 12%</li>
              <li>Собственное производство</li>
              <li>Лицензированный монтаж</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-[#12151b] flex justify-between items-center text-slate-600">
          <p>© 2018–2026 ООО «Aesthetic Pro»</p>
          <p className="font-mono text-[10px]">TASHKENT • UZBEKISTAN</p>
        </div>
      </footer>

    </div>
  );
}