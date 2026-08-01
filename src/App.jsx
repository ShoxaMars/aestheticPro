import React, { useState } from 'react';

// === ОБНОВЛЕННЫЕ ДАННЫЕ ПОРТФОЛИО С ВАШИМИ ИЗОБРАЖЕНИЯМИ ===
// Мы используем относительные пути. Предполагается, что вы положите картинки в папку `public/projects/`
// Если вы используете внешние хостинги изображений, замените пути на полные ссылки.
const portfolioProjects = [
  {
    title: "Выставочный стенд Uzbekistan Airports",
    category: "ЭКСПО",
    image: "/projects/uzbekistan_airports.jpg", // Ссылка на картинку image_5.png
    desc: "Креативный дизайн и реализация эксклюзивного стенда для Uzbekistan Airports. Использование фирменных бирюзовых тонов, подвесных конструкций и интеграция макета самолета."
  },
  {
    title: "Интерактивный стенд PAYNET",
    category: "ЭКСПО",
    image: "/projects/paynet_expo.jpg", // Ссылка на картинку image_6.png
    desc: "Футуристичный стенд для PAYNET с яркой зеленой неоновой подсветкой, встроенными LED-экранами и выделенной зоной для презентации мобильного приложения."
  },
  {
    title: "Экспозиция Big Family Group",
    category: "ЭКСПО",
    image: "/projects/big_family_group.png", // Ссылка на картинку image_9.png
    desc: "Комплексное оформление выставочного пространства для Big Family Group. Деревянные текстуры, манекены и интеграция зоны ресепшн в единый стиль."
  },
  {
    title: "Премиум Шоурум с LED-подсветкой",
    category: "Шоурум",
    image: "/projects/luxury_showroom.jpg", // Ссылка на картинку image_4.png
    desc: "Проектирование и монтаж освещения для элитного шоурума. Использование линейной LED-подсветки, специальных стеллажей и оформление зон отдыха."
  },
  {
    title: "Экстерьер Частного Особняка",
    category: "Мебель",
    image: "/projects/villa_exterior.png", // Ссылка на картинку image_7.png
    desc: "Визуализация и реализация фасадного оформления и ландшафтного дизайна премиальной виллы. Интеграция зоны парковки и озеленения."
  },
  {
    title: "Интерьер Обеденной Зоны Премиум-класса",
    category: "Мебель",
    image: "/projects/dining_interior.png", // Ссылка на картинку image_8.png
    desc: "Проектирование элитного интерьера столовой зоны. Подбор эксклюзивной мебели, стеновых панелей и декоративного освещения с национальными мотивами."
  }
];

// === ПОЛНЫЕ ДАННЫЕ ОБ УСЛУГАХ (ТОЧЬ-В-ТОЧЬ КОПИЯ СПИСКОВ С AESTE.UZ) ===
const fullServices = [
  {
    title: "Реклама",
    icon: "⚡",
    items: [
      "Вывески", "Рекламные стеллы", "Пилоны", "Лайтбоксы", 
      "Указатели", "Таблички", "Стенды"
    ]
  },
  {
    title: "Музеи и ЭКСПО",
    icon: "🏛️",
    items: [
      "Музеи", "Выставочные стенды", "Шоурум", 
      "Комплексные оформления", "Сценография", "Спец эффекты"
    ]
  },
  {
    title: "Музейное оборудование",
    icon: "🖥️",
    items: [
      "Специальные проекторы", "Музейное оборудование", "ТАЧ панели", 
      "Интерактивные панели", "Сенсорные столы", 
      "TES (Tangible Engine System)", "ЛЭД экраны", "3D Маппинг"
    ]
  },
  {
    title: "Мебель и ПОСМ",
    icon: "🛋️",
    items: [
      "Индивидуальные", "Офисные", "ПОС материалы", "Торговое оборудование"
    ]
  }
];

// === СТРАТЕГИЯ / ЭТАПЫ РАБОТЫ ===
const stepsData = [
  { num: "01", title: "Уточняем задачу", desc: "Собираем вводные: цели, аудитория, площадки, сроки. Фиксируем ожидаемый результат и формат работ." },
  { num: "02", title: "Предлагаем концепцию", desc: "Готовим креативное направление и сценарий продвижения. Согласовываем смету, этапы и план запуска." },
  { num: "03", title: "Делаем дизайн и макеты", desc: "Разрабатываем визуальные материалы и тексты под выбранные каналы. Вносим правки и готовим финальные файлы." },
  { num: "04", title: "Запускаем и производим", desc: "Настраиваем рекламу, готовим печать/изготовление при необходимости, организуем монтаж и размещение." },
  { num: "05", title: "Контролируем результат", desc: "Следим за качеством и показателями, оптимизируем по ходу. Передаём отчёт и рекомендации." }
];

const strengths = ["Широкий спектр услуг", "Индивидуальный подход", "Постоянная поддержка", "Современные технологии"];

export default function App() {
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Все');

  // Функция отправки заявки в Telegram
  const handleSubmit = async (e) => {
    e.preventDefault();

    const TELEGRAM_TOKEN = '8789762188:AAHHoTVVVkkZokBywcgFRApomADMZzD9IRQ';
    const CHAT_ID = '5836081232';

    const text = `🚀 *Новая заявка с сайта Aesthetic Pro!*\n\n👤 *Имя:* ${formData.name}\n📞 *Телефон:* ${formData.phone}`;

    try {
      await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: text,
          parse_mode: 'Markdown'
        })
      });

      alert('Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.');
      setFormData({ name: '', phone: '' });
    } catch (error) {
      alert('Ошибка при отправке. Попробуйте еще раз или позвоните нам.');
    }
  };

  const navLinks = [
    { name: "Услуги", href: "#services" },
    { name: "Проекты", href: "#portfolio" },
    { name: "Этапы", href: "#steps" },
    { name: "Контакты", href: "#contacts" },
  ];

  // Фильтрация проектов
  const filteredProjects = activeFilter === 'Все'
    ? portfolioProjects
    : portfolioProjects.filter(p => p.category === activeFilter);

  const categories = ['Все', 'ЭКСПО', 'Шоурум', 'Мебель'];

  return (
    <div className="min-h-screen text-slate-200 selection:bg-neon-pink selection:text-white">
      
      {/* 1. НАВИГАЦИЯ (HEADER) */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-cyber-dark/80 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center relative">
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-blue to-transparent shadow-neon-blue"></div>
          
          <a href="#" className="text-2xl sm:text-3xl font-black font-display tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink">
            AESTHETIC<span className="text-white">PRO</span>
          </a>

          {/* Десктопное меню */}
          <nav className="hidden md:flex space-x-8 text-xs font-bold uppercase tracking-wider text-slate-300">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="hover:text-neon-blue transition-colors duration-300">
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+998952247585" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">
              +998 (95) 224 75 85
            </a>
            <a href="#contact-form" className="px-5 py-2 text-xs font-bold uppercase tracking-wider border border-neon-pink text-neon-pink rounded-lg shadow-neon-pink hover:bg-neon-pink hover:text-white transition-all duration-300">
              Заявка
            </a>
          </div>

          {/* Кнопка Мобильного Меню (Гамбургер) */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-neon-blue focus:outline-none"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Мобильное выпадающее меню */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-cyber-dark/95 border-b border-slate-800 px-6 py-6 space-y-4">
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-bold uppercase tracking-wider text-slate-300 hover:text-neon-blue"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
              <a href="tel:+998952247585" className="text-sm font-semibold text-slate-300">
                📞 +998 (95) 224 75 85
              </a>
              <a 
                href="#contact-form" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-3 text-xs font-bold uppercase border border-neon-pink text-neon-pink rounded-lg shadow-neon-pink"
              >
                Оставить Заявку
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 2. ГЛАВНЫЙ ЭКРАН (HERO) */}
      <section className="relative py-20 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto text-center overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-neon-blue/15 rounded-full blur-[100px] sm:blur-[120px] -z-10"></div>
        <div className="absolute bottom-0 right-1/4 w-60 sm:w-[400px] h-60 sm:h-[400px] bg-neon-pink/15 rounded-full blur-[80px] sm:blur-[100px] -z-10"></div>

        <span className="inline-block px-3 sm:px-4 py-1.5 mb-6 text-[10px] sm:text-xs font-bold tracking-widest uppercase border border-neon-pink text-neon-pink rounded-full bg-neon-pink/10 shadow-neon-pink">
          Ташкент • Рекламное агентство полного цикла
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold uppercase tracking-tight max-w-5xl mx-auto leading-tight font-display mb-6 sm:mb-8">
          Высокотехнологичное <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-teal-200 to-neon-pink">производство рекламы</span>
        </h1>
        <p className="mt-4 sm:mt-8 text-slate-400 text-sm sm:text-xl max-w-3xl mx-auto font-light leading-relaxed">
          Создаем креативный дизайн, наружную рекламу, музейные экспозиции, LED-экраны и 3D-маппинг в Узбекистане. Собственное производство 100%.
        </p>
        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#contact-form" className="w-full sm:w-auto px-8 py-4 bg-neon-blue text-black font-extrabold rounded-xl shadow-neon-blue hover:opacity-90 transition-all uppercase tracking-widest text-xs sm:text-sm font-display text-center">
            Начать проект
          </a>
          <a href="#services" className="w-full sm:w-auto px-8 py-4 bg-slate-950/80 border border-slate-700 text-slate-300 font-bold rounded-xl hover:border-neon-pink hover:text-neon-pink hover:shadow-neon-pink transition-all uppercase tracking-widest text-xs sm:text-sm font-display text-center">
            Наши Услуги
          </a>
        </div>
      </section>

      {/* 3. ПОЛНЫЙ БЛОК УСЛУГ */}
      <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-800/50 bg-cyber-dark/40 scroll-mt-20">
        <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-wider mb-4 text-center font-display">
          Наши <span className="text-neon-blue">Направления</span>
        </h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto text-sm sm:text-base font-light">
          Подключаемся на любом этапе: от идеи и дизайна до производства, размещения и сопровождения.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {fullServices.map((service, idx) => (
            <div key={idx} className="p-6 sm:p-8 rounded-2xl border border-slate-800 bg-cyber-card backdrop-blur-xl group hover:border-neon-blue/60 transition-all duration-500 hover:-translate-y-1 relative overflow-hidden">
              <div className="text-4xl sm:text-5xl mb-6 text-neon-blue group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-white font-display border-b border-slate-800 pb-3 sm:pb-4 group-hover:border-neon-blue/40">{service.title}</h3>
              
              <ul className="space-y-2.5 sm:space-y-3.5 text-xs sm:text-sm text-slate-300 font-light relative z-10">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-pink shadow-neon-pink flex-shrink-0"></span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ОБНОВЛЕННЫЙ БЛОК ПОРТФОЛИО (ВАШИ ПРОЕКТЫ) */}
      <section id="portfolio" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-800/50 scroll-mt-20">
        <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-wider mb-4 text-center font-display">
          Галерея <span className="text-neon-pink">Проектов</span>
        </h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto text-sm sm:text-base font-light">
          Реализованные нами эксклюзивные выставочные стенды, интерьеры и рекламные решения в Ташкенте.
        </p>

        {/* Фильтры портфолио */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
                activeFilter === cat 
                  ? 'bg-neon-pink text-white border-neon-pink shadow-neon-pink' 
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-neon-pink hover:text-neon-pink hover:shadow-neon-pink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Сетка проектов (Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="group rounded-2xl overflow-hidden border border-slate-800 bg-cyber-card backdrop-blur-xl hover:border-neon-blue/60 transition-all duration-300 hover:shadow-neon-blue">
              <div className="h-60 sm:h-64 overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <span className="absolute top-4 right-4 px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-neon-pink/10 border border-neon-pink text-neon-pink rounded-full shadow-neon-pink z-10">
                  {project.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white font-display mb-3 group-hover:text-neon-blue transition-colors">{project.title}</h3>
                <p className="text-sm text-slate-400 font-light leading-relaxed">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. СИЛЬНЫЕ СТОРОНЫ И ЭТАПЫ РАБОТЫ */}
      <section id="steps" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-800/50 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <div className="lg:col-span-1 space-y-6 sm:space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-wider font-display leading-tight">
              Как мы <span className="text-neon-pink">ведём проект</span> — по шагам
            </h2>
            <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed">
              Мы обеспечиваем прозрачность на каждом этапе, гарантируя соблюдение сроков и высокое качество исполнения.
            </p>
            <div className="pt-6 border-t border-slate-800 space-y-3">
              <h4 className="text-xs font-bold uppercase text-slate-300 tracking-widest mb-3">Наши сильные стороны:</h4>
              {strengths.map(s => (
                <div key={s} className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                  <span className="text-neon-blue text-base">✓</span>
                  <span className="text-xs sm:text-sm text-slate-200">{s}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4 sm:space-y-6 relative">
            <div className="hidden sm:block absolute left-[31px] top-8 bottom-8 w-[1px] bg-slate-800"></div>

            {stepsData.map((step) => (
              <div key={step.num} className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start relative group">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex-shrink-0 bg-cyber-dark border-2 border-slate-800 group-hover:border-neon-pink flex items-center justify-center text-lg sm:text-2xl font-black font-display text-slate-500 group-hover:text-neon-pink shadow-inner transition-all duration-300 z-10">
                  {step.num}
                </div>
                <div className="p-5 sm:p-6 rounded-xl border border-slate-800 bg-cyber-card backdrop-blur-lg flex-grow w-full group-hover:border-slate-700 transition-all">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 font-display">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ФОРМА ЗАЯВКИ */}
      <section id="contact-form" className="py-16 sm:py-24 px-4 sm:px-6 max-w-3xl mx-auto scroll-mt-20">
        <div className="p-6 sm:p-14 rounded-3xl border border-neon-pink/50 bg-cyber-card backdrop-blur-2xl relative overflow-hidden shadow-neon-pink">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-neon-pink/15 rounded-full blur-[100px] pointer-events-none"></div>
          
          <h2 className="text-2xl sm:text-4xl font-bold uppercase text-center mb-3 font-display relative z-10">
            Запустить <span className="text-neon-pink">Рекламу</span>
          </h2>
          <p className="text-slate-300 text-center mb-8 sm:mb-12 max-w-lg mx-auto text-xs sm:text-base font-light relative z-10">
            Оставьте заявку — мы быстро сориентируем по решениям и согласуем план.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-[10px] sm:text-xs uppercase tracking-widest font-semibold text-slate-400 mb-2">Ваше Имя</label>
                <input 
                  type="text" 
                  required
                  placeholder="Имя"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-white text-sm focus:outline-none focus:border-neon-pink transition-all placeholder:text-slate-600"
                />
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs uppercase tracking-widest font-semibold text-slate-400 mb-2">Номер телефона</label>
                <input 
                  type="tel" 
                  required
                  placeholder="+998 (90) 123-45-67"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-white text-sm focus:outline-none focus:border-neon-pink transition-all placeholder:text-slate-600"
                />
              </div>
            </div>
            <button 
              type="submit"
              className="w-full py-4 sm:py-5 bg-gradient-to-r from-neon-blue to-neon-pink text-black font-extrabold uppercase tracking-widest rounded-xl hover:opacity-90 shadow-neon-blue transition-all font-display text-sm sm:text-base"
            >
              Отправить заявку
            </button>
          </form>
        </div>
      </section>

      {/* 7. КОНТАКТЫ И ФУТЕР */}
      <footer id="contacts" className="border-t border-slate-800/50 py-12 sm:py-16 px-4 sm:px-6 bg-cyber-dark/80 backdrop-blur-md text-slate-400 text-sm scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12">
          <div>
            <div className="text-2xl font-black font-display text-neon-blue mb-3">AESTHETIC PRO</div>
            <p className="text-xs text-slate-500 leading-relaxed font-light mb-2">ООО "AESTHETIC PRO"</p>
            <p className="text-xs text-slate-600 font-light leading-relaxed">Дизайн и рекламно-производственное агентство полного цикла в Ташкенте.</p>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase text-slate-200 tracking-wider mb-3">Связаться</h4>
            <a href="tel:+998952247585" className="block text-slate-300 hover:text-neon-pink transition-colors">+998 (95) 224 75 85</a>
            <a href="tel:+998952167585" className="block text-slate-300 hover:text-neon-pink transition-colors">+998 (95) 216 75 85</a>
            <a href="mailto:aestheticpro2018@gmail.com" className="block text-xs text-slate-500 hover:text-white transition-colors">aestheticpro2018@gmail.com</a>
          </div>

          <div className="sm:col-span-2 space-y-2">
            <h4 className="text-xs font-bold uppercase text-slate-200 tracking-wider mb-3">Наш офис</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              Ташкент, Чиланзарский район, массив Чиланзар, 2-й квартал, 15 (м. Мирзо Улугбек)
            </p>
            <a href="https://yandex.uz/maps/-/CDuXuM2C" target="_blank" rel="noreferrer" className="inline-block mt-2 text-xs text-neon-blue hover:text-white transition-colors border-b border-neon-blue/30 pb-0.5">Показать на Яндекс Карте</a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-900 text-center text-xs text-slate-600 font-light flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© 2026 Aesthetic Pro. Все права защищены.</p>
          <p className="text-[10px]">Сайт носит информационный характер и не является публичной офертой.</p>
        </div>
      </footer>
    </div>
  );
}