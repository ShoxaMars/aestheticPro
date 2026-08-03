import React, { useState } from 'react';

// Импорт изображений проектов из src/assets/
import uzbekistanImg from './assets/uzbekistan_airports.jpg';
import paynetImg from './assets/paynet_expo.jpg';
import bigFamilyImg from './assets/big_family_group.jpg';
import luxuryShowroomImg from './assets/luxury_showroom.jpg';
import villaImg from './assets/villa_exterior.jpg';
import diningImg from './assets/dining_interior.jpg';

const portfolioProjects = [
  {
    title: "Выставочный комплекс Uzbekistan Airports",
    category: "ЭКСПО",
    image: uzbekistanImg,
    stats: "320 м² • Срок: 12 дней",
    desc: "Проектирование и застройка масштабного стенда под ключ. Сложные несущие металлические консоли, LED-экраны P2.5 высокого разрешения, отдельная закрытая VIP-зона для переговоров."
  },
  {
    title: "Интерактивный стенд PAYNET",
    category: "ЭКСПО",
    image: paynetImg,
    stats: "180 м² • Срок: 9 дней",
    desc: "Футуристическая бизнес-локация с интегрированными сенсорными столами Tangible Engine, архитектурной контурной подсветкой и стойкой ресепшн из композита."
  },
  {
    title: "Экспозиция Big Family Group",
    category: "ЭКСПО",
    image: bigFamilyImg,
    stats: "210 м² • Срок: 10 дней",
    desc: "Комплексное оформление выставочного пространства: натуральный шпон, усиленные подвесные световые системы и кастомная меблировка."
  },
  {
    title: "Флагманский Шоурум Премиум-класса",
    category: "Шоурумы",
    image: luxuryShowroomImg,
    stats: "450 м² • Срок: 22 дня",
    desc: "Полная реконструкция торгового пространства: встроенные стеллажные системы с ЧПУ-фрезеровкой, скрытая линейная подсветка и витрины с защищенным триплекс-стеклом."
  },
  {
    title: "Фасадный Комплекс и Ландшафт Особняка",
    category: "Архитектура",
    image: villaImg,
    stats: "850 м² • Срок: 35 дней",
    desc: "Инженерное проектирование и монтаж фасадных композитных панелей, архитектурная подсветка зданий и уличные малые архитектурные формы."
  },
  {
    title: "Интерьер Обеденной Зоны Executive",
    category: "Мебель",
    image: diningImg,
    stats: "120 м² • Срок: 15 дней",
    desc: "Элитная меблировка из массива дерева и премиальной стали. Индивидуальные световые решения и акустические стеновые панели."
  }
];

const fullServices = [
  {
    title: "Наружная реклама & Навигация",
    badge: "Heavy Duty",
    icon: "🏗️",
    desc: "Капитальные рекламные конструкции с повышенной ветроустойчивостью и защитой от выгорания.",
    items: [
      "Крышные установки и рекламные стелы (до 30м)",
      "Световые объемные буквы из жидкокристаллического акрила",
      "Лайтбоксы из композита с инкрустацией",
      "Аэродромная и городская навигация (пилоны, указатели)"
    ]
  },
  {
    title: "Музеи, ЭКСПО & Сценография",
    badge: "Turnkey Expo",
    icon: "🏛️",
    desc: "Застройка выставочных пространств любого уровня сложности с гарантийным сопровождением на выставке.",
    items: [
      "Выставочные стенды (двухэтажные и эксклюзивные)",
      "Музейные экспозиции и герметичные витрины",
      "Оформление флагманских шоурумов и автосалонов",
      "Сценография и театральные декорации"
    ]
  },
  {
    title: "Музейный Digital & LED",
    badge: "High-Tech",
    icon: "🖥️",
    desc: "Интеграция мультимедиа-технологий в архитектурную среду без видимых коммуникаций.",
    items: [
      "Интерактивный софт и столы TES (Tangible Engine)",
      "ТАЧ-панели и сенсорные киоски повышенной прочности",
      "Интерьерные и уличные LED-экраны (шаг от P1.2 до P4)",
      "Проекционный 3D-маппинг и голографические кубы"
    ]
  },
  {
    title: "Корпоративная Мебель & POSM",
    badge: "Custom Order",
    icon: "🛋️",
    desc: "Собственное серийное и штучное производство торговой и офисной мебели по чертежам.",
    items: [
      "Мебель для переговорных и кабинетов руководителей",
      "Стойки ресепшн из искусственного камня и металла",
      "Торговые островы, дисплеи и брендированные POS-стойки",
      "Акустические перегородки и стеновые панели"
    ]
  }
];

const advantages = [
  { title: "Собственный цех 1500 м²", desc: "Парк ЧПУ-станков, лазерная резка металлов, сварочный пост и порошковая покраска. Никаких посредников.", num: "01" },
  { title: "Работа по Договору с НДС (12%)", desc: "Полный комплект закрывающих документов (ЭСФ, акты). Строгое соблюдение сроков с фиксированными штрафами за просрочку.", num: "02" },
  { title: "Гарантия 24 месяца", desc: "Используем только проверенные европейские и корейские светодиоды (Baltled, Samsung) и блоки питания с защитой IP67.", num: "03" },
  { title: "Монтаж 24/7 по всему Узбекистану", desc: "Собственный автопарк и профессиональные монтажные бригады с допусками к высотным и электромонтажным работам.", num: "04" }
];

const stepsData = [
  { num: "01", title: "Технический Аудит и Замеры", desc: "Выезд инженера на объект, проверка несущих конструкций, точек подключения электричества и составление точного ТЗ." },
  { num: "02", title: "3D-Визуализация и Инжиниринг", desc: "Разработка фотореалистичного 3D-макета, чертежей КМ/КМД и детальный просчет проекта с фиксированной ценой." },
  { num: "03", title: "Производство в Собственном Цеху", desc: "Раскрой материалов на ЧПУ, гибка, сварка каркасов, порошковая покраска и сборка светодиодных модулей." },
  { num: "04", title: "Логистика и Ночной Монтаж", desc: "Доставка спецтранспортом, безопасный монтаж на объекте без остановки работы вашего бизнеса и финальная юстировка." },
  { num: "05", title: "Сдача Объекта и Сервис", desc: "Подписание актов выполненных работ, передача исполнительной документации и постановка на гарантийное обслуживание." }
];

const languages = [
  { code: 'ru', name: 'RU', flag: '🇷🇺' },
  { code: 'uz', name: 'UZ', flag: '🇺🇿' },
  { code: 'en', name: 'EN', flag: '🇬🇧' },
];

export default function App() {
  const [formData, setFormData] = useState({ name: '', phone: '', company: '', task: '' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Все');
  const [currentLang, setCurrentLang] = useState(languages[0]);

  const navLinks = [
    { name: "Услуги", href: "#services" },
    { name: "Преимущества", href: "#advantages" },
    { name: "Проекты", href: "#portfolio" },
    { name: "Этапы", href: "#steps" },
    { name: "Контакты", href: "#contacts" }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const TELEGRAM_TOKEN = '8789762188:AAHHoTVVVkkZokBywcgFRApomADMZzD9IRQ';
    const CHAT_ID = '5836081232';
    const text = `💼 *НОВАЯ ЗАЯВКА / ЗАКАЗ С САЙТА*\n\n👤 *Имя:* ${formData.name}\n📞 *Телефон:* ${formData.phone}\n🏢 *Компания:* ${formData.company || 'Не указана'}\n📝 *Задача:* ${formData.task || 'Не описана'}`;
    
    try {
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: text, parse_mode: 'Markdown' })
      });

      if (response.ok) {
        alert('Заказ успешно отправлен! Наш инженер свяжется с вами в течение 15 минут.');
        setFormData({ name: '', phone: '', company: '', task: '' });
      } else {
        alert('Ошибка при отправке. Пожалуйста, позвоните нам напрямую.');
      }
    } catch (error) {
      alert('Ошибка соединения с сервером.');
    }
  };

  const filteredProjects = activeFilter === 'Все'
    ? portfolioProjects
    : portfolioProjects.filter(p => p.category === activeFilter);

  const categories = ['Все', 'ЭКСПО', 'Шоурумы', 'Мебель', 'Архитектура'];

  return (
    <div className="min-h-screen bg-[#0d0f12] text-slate-200 font-sans antialiased selection:bg-amber-500 selection:text-black">
      
      {/* TOP INFOBAR */}
      <div className="bg-[#050608] border-b border-slate-800 text-[11px] font-semibold text-slate-400 py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <span>🏭 Собственное производство в Ташкенте</span>
            <span className="hidden md:inline">🏛️ Работаем с НДС (12%)</span>
            <span className="hidden md:inline">⚡ Гарантия от 24 месяцев</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <span>Пн-Сб: 09:00 — 19:00</span>
            <a href="mailto:aestheticpro2018@gmail.com" className="hover:text-amber-400 transition-colors">aestheticpro2018@gmail.com</a>
          </div>
        </div>
      </div>

      {/* 1. HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0d0f12]/90 border-b border-slate-800/80 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          
          {/* ЛОГОТИП (КРУГЛЫЙ И БОЛЬШОЙ) */}
          <a href="#" className="flex items-center gap-4 group">
            <img 
              src="/logo.jpg" 
              alt="Aesthetic Pro Logo" 
              className="w-16 h-16 rounded-full border-2 border-amber-500/40 object-cover group-hover:border-amber-500 transition-all duration-300 shadow-xl"
            />
            <div>
              <div className="text-xl sm:text-2xl font-black font-mono tracking-wider uppercase text-white group-hover:text-amber-400 transition-colors">
                AESTHETIC<span className="text-amber-500">PRO</span>
              </div>
              <div className="text-[9px] uppercase tracking-widest text-slate-400 font-medium">Production & Expo Group</div>
            </div>
          </a>

          {/* НАВИГАЦИЯ */}
          <nav className="hidden lg:flex space-x-8 text-xs font-bold uppercase tracking-widest text-slate-300">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="hover:text-amber-400 transition-colors py-1 border-b-2 border-transparent hover:border-amber-500">
                {link.name}
              </a>
            ))}
          </nav>

          {/* ПРАВАЯ ЧАСТЬ: ВЫБОР ЯЗЫКА + ТЕЛЕФОН + КНОПКА ЗАКАЗА */}
          <div className="hidden sm:flex items-center gap-5">
            
            {/* БЛОК ПЕРЕКЛЮЧЕНИЯ ЯЗЫКОВ */}
            <div className="flex items-center gap-1 bg-[#13161c] border border-slate-800 rounded-lg p-1">
              {languages.map(lang => (
                <button 
                  key={lang.code} 
                  onClick={() => setCurrentLang(lang)}
                  className={`px-2 py-1 rounded text-xs font-bold transition-all flex items-center gap-1 ${
                    currentLang.code === lang.code 
                      ? 'bg-amber-500 text-black shadow-md' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span className="text-[10px] uppercase">{lang.name}</span>
                </button>
              ))}
            </div>

            <div className="text-right">
              <a href="tel:+998952247585" className="block text-base font-bold text-white hover:text-amber-400 transition-colors font-mono">
                +998 (95) 224 75 85
              </a>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Отдел проектов</span>
            </div>

            {/* ЗАМЕНЕНО НА "СДЕЛАТЬ ЗАКАЗ" */}
            <a href="#contact-form" className="px-5 py-3 text-xs font-bold uppercase tracking-wider bg-amber-500 hover:bg-amber-400 text-black rounded transition-all shadow-lg hover:shadow-amber-500/20">
              Сделать заказ
            </a>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-slate-300 hover:text-amber-400 focus:outline-none">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* МОБИЛЬНОЕ МЕНЮ */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#13161c] border-b border-slate-800 px-6 py-6 space-y-4">
            
            {/* ЯЗЫКИ В МОБИЛЬНОМ МЕНЮ */}
            <div className="flex items-center gap-2 pb-4 border-b border-slate-800">
              <span className="text-xs text-slate-400">Язык:</span>
              <div className="flex items-center gap-2">
                {languages.map(lang => (
                  <button 
                    key={lang.code} 
                    onClick={() => setCurrentLang(lang)}
                    className={`px-3 py-1 rounded text-xs font-bold border ${
                      currentLang.code === lang.code 
                        ? 'bg-amber-500 text-black border-amber-500' 
                        : 'bg-slate-900 border-slate-800 text-slate-300'
                    }`}
                  >
                    {lang.flag} {lang.name}
                  </button>
                ))}
              </div>
            </div>

            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold uppercase tracking-wider text-slate-300 hover:text-amber-400">
                {link.name}
              </a>
            ))}

            <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
              <a href="tel:+998952247585" className="text-base font-bold text-amber-400 font-mono">📞 +998 (95) 224 75 85</a>
              <a href="#contact-form" onClick={() => setMobileMenuOpen(false)} className="text-center py-3 text-xs font-bold uppercase tracking-wider bg-amber-500 text-black rounded">
                Сделать заказ
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO */}
      <section className="relative py-20 lg:py-28 px-4 max-w-7xl mx-auto overflow-hidden">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 border border-amber-500/30 bg-amber-500/10 text-amber-400 rounded text-xs font-bold uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
          Производственная компания полного цикла
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white max-w-5xl leading-tight mb-8">
          Проектирование и застройка <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">рекламных объектов и ЭКСПО</span> в Узбекистане
        </h1>

        <p className="text-slate-300 text-base sm:text-xl max-w-3xl font-normal leading-relaxed mb-10">
          Собственный цех 1500 м², ЧПУ оборудование и инжиниринговый отдел. Изготавливаем крышные установки, выставочные стенды, музейные мультимедиа и премиальную мебель. С соблюдением ГОСТ и гарантией по договору.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* ЗАМЕНЕНО НА "СДЕЛАТЬ ЗАКАЗ" */}
          <a href="#contact-form" className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded text-xs sm:text-sm uppercase tracking-widest transition-all shadow-xl hover:shadow-amber-500/20 text-center">
            Сделать заказ напрямую
          </a>
          <a href="#portfolio" className="px-8 py-4 bg-slate-900 border border-slate-700 hover:border-amber-500 text-slate-200 hover:text-white font-bold rounded text-xs sm:text-sm uppercase tracking-widest transition-all text-center">
            Смотреть выполненные объекты
          </a>
        </div>

        {/* HERO FACTS */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-slate-800/80">
          <div>
            <div className="text-3xl sm:text-4xl font-black font-mono text-amber-400 mb-1">8+ ЛЕТ</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider font-medium">Опыта на рынке РУз</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black font-mono text-white mb-1">1500 М²</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider font-medium">Площадь производственного цеха</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black font-mono text-amber-400 mb-1">450+</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider font-medium">Сданных объектов под ключ</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black font-mono text-white mb-1">100%</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider font-medium">Соблюдение сроков по SLA</div>
          </div>
        </div>
      </section>

      {/* 3. НАПРВАЛЕНИЯ РАБОТЫ */}
      <section id="services" className="py-20 px-4 max-w-7xl mx-auto border-t border-slate-800/80 scroll-mt-20">
        <div className="mb-14">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">Наши ключевые компетенции</div>
          <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-wide text-white">
            Полный спектр производственных услуг
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {fullServices.map((service, idx) => (
            <div 
              key={idx} 
              className="p-8 rounded-lg bg-[#13161c] border border-slate-800 hover:border-amber-500/60 transition-all duration-300 group hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/5 relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="text-4xl p-3 bg-slate-900 border border-slate-800 rounded group-hover:border-amber-500/40 transition-colors">{service.icon}</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded">
                    {service.badge}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white uppercase tracking-wide mb-3 group-hover:text-amber-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-400 mb-6 leading-relaxed font-normal">
                  {service.desc}
                </p>
                <div className="border-t border-slate-800/80 pt-4 mb-6">
                  <ul className="space-y-2.5 text-xs text-slate-300 font-medium">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-amber-500 font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <a href="#contact-form" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors pt-2">
                Сделать заказ <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ПРЕИМУЩЕСТВА */}
      <section id="advantages" className="py-20 px-4 max-w-7xl mx-auto border-t border-slate-800/80 scroll-mt-20">
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">Почему нас выбирают институциональные клиенты</div>
          <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-wide text-white">
            Бескомпромиссный подход к качеству и праву
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((adv) => (
            <div key={adv.num} className="p-6 bg-[#13161c] border border-slate-800 rounded hover:border-slate-700 transition-all relative">
              <div className="text-4xl font-black font-mono text-slate-700 mb-4">{adv.num}</div>
              <h3 className="text-lg font-bold text-white mb-3 uppercase tracking-wide">{adv.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{adv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ПОРТФОЛИО */}
      <section id="portfolio" className="py-20 px-4 max-w-7xl mx-auto border-t border-slate-800/80 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">Портфолио выполненных объектов</div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-wide text-white">
              Реализованные проекты
            </h2>
          </div>
          
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all border ${
                  activeFilter === cat 
                    ? 'bg-amber-500 text-black border-amber-500 font-extrabold' 
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="group bg-[#13161c] border border-slate-800 rounded overflow-hidden hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13161c] via-transparent to-transparent"></div>
                <span className="absolute top-4 right-4 px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-black/80 text-amber-400 border border-slate-700 rounded backdrop-blur-md">
                  {project.category}
                </span>
              </div>
              <div className="p-6">
                <div className="text-xs font-mono font-semibold text-amber-500/90 mb-2">{project.stats}</div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3 group-hover:text-amber-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. ЭТАПЫ РАБОТЫ */}
      <section id="steps" className="py-20 px-4 max-w-7xl mx-auto border-t border-slate-800/80 scroll-mt-20">
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">Прозрачный регламент</div>
          <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-wide text-white">
            Как строится работа по объекту
          </h2>
        </div>

        <div className="space-y-4">
          {stepsData.map((step) => (
            <div key={step.num} className="p-6 rounded bg-[#13161c] border border-slate-800 hover:border-slate-700 transition-all flex flex-col md:flex-row md:items-center gap-6">
              <div className="text-3xl font-black font-mono text-amber-500 bg-slate-900 border border-slate-800 w-16 h-16 rounded flex items-center justify-center flex-shrink-0">
                {step.num}
              </div>
              <div className="flex-grow">
                <h3 className="text-lg font-bold text-white uppercase tracking-wide mb-1">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 font-normal leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. ФОРМА ЗАЯВКИ */}
      <section id="contact-form" className="py-20 px-4 max-w-4xl mx-auto scroll-mt-20">
        <div className="p-8 sm:p-12 rounded-lg border border-amber-500/40 bg-[#13161c] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="mb-8">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Прямой контакт с инжинирингом</span>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-wide text-white mt-1">
              Оформить заказ
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Заполните форму — наш главный инженер свяжется с вами, уточнит детали и оформит ваш проект.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-slate-300 mb-2">Ваше имя *</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                  className="w-full px-4 py-3.5 rounded bg-[#090b0e] border border-slate-800 text-white focus:outline-none focus:border-amber-500 transition-colors text-sm" 
                  placeholder="Константин" 
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-slate-300 mb-2">Номер телефона *</label>
                <input 
                  type="tel" 
                  required 
                  value={formData.phone} 
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
                  className="w-full px-4 py-3.5 rounded bg-[#090b0e] border border-slate-800 text-white focus:outline-none focus:border-amber-500 transition-colors text-sm font-mono" 
                  placeholder="+998 (90) 123-45-67" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-slate-300 mb-2">Название компании</label>
                <input 
                  type="text" 
                  value={formData.company} 
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })} 
                  className="w-full px-4 py-3.5 rounded bg-[#090b0e] border border-slate-800 text-white focus:outline-none focus:border-amber-500 transition-colors text-sm" 
                  placeholder="ООО «Компания»" 
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-slate-300 mb-2">Суть задачи</label>
                <input 
                  type="text" 
                  value={formData.task} 
                  onChange={(e) => setFormData({ ...formData, task: e.target.value })} 
                  className="w-full px-4 py-3.5 rounded bg-[#090b0e] border border-slate-800 text-white focus:outline-none focus:border-amber-500 transition-colors text-sm" 
                  placeholder="Стенд 150 м², вывеска, шоурум..." 
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-black font-extrabold uppercase tracking-widest rounded transition-all shadow-lg hover:shadow-amber-500/20 text-xs sm:text-sm"
            >
              Отправить заказ
            </button>
            <p className="text-[10px] text-slate-500 text-center">Нажимая кнопку, вы подтверждаете согласие на обработку персональных данных. Работаем по NDA по запросу.</p>
          </form>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer id="contacts" className="border-t border-slate-800/80 bg-[#07080a] py-16 px-4 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
               <img src="/logo.jpg" alt="Aesthetic Pro Logo" className="w-14 h-14 rounded-full border-2 border-slate-700 object-cover" />
               <div className="text-lg font-black font-mono text-white">AESTHETIC PRO</div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              ООО "AESTHETIC PRO". Производственное агентство полного цикла в Ташкенте. Вывески, выставочные стенды, музейное оборудование и корпоративная мебель.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 border-b border-slate-800 pb-2">Контакты</h4>
            <div className="space-y-2 font-mono">
              <a href="tel:+998952247585" className="block text-slate-300 hover:text-amber-400 transition-colors text-sm">+998 (95) 224 75 85</a>
              <a href="tel:+998952167585" className="block text-slate-300 hover:text-amber-400 transition-colors text-sm">+998 (95) 216 75 85</a>
              <a href="mailto:aestheticpro2018@gmail.com" className="block text-slate-500 hover:text-slate-300 transition-colors pt-2 text-xs font-sans">aestheticpro2018@gmail.com</a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 border-b border-slate-800 pb-2">Локация</h4>
            <p className="text-slate-300 leading-relaxed mb-3">
              г. Ташкент, Чиланзарский район, массив Чиланзар, 2-й квартал, д. 15 (ориентир: станция метро «Мирзо Улугбек»)
            </p>
            <a href="https://yandex.uz/maps/-/CDuXuM2C" target="_blank" rel="noreferrer" className="text-amber-500 hover:underline">
              Открыть на Яндекс Картах →
            </a>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 border-b border-slate-800 pb-2">Реквизиты и Стандарты</h4>
            <ul className="space-y-1.5 text-slate-500">
              <li>Плательщик НДС 12%</li>
              <li>Собственные производственные мощности</li>
              <li>Лицензированный монтаж металлоконструкций</li>
              <li>Соблюдение правил ПУЭ и ГОСТ</li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-600">
          <p>© 2018–2026 ООО «Aesthetic Pro». Все права защищены.</p>
          <p className="font-mono text-[10px]">TASHKENT • UZBEKISTAN</p>
        </div>
      </footer>

    </div>
  );
}