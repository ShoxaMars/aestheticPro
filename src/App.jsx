import React, { useState } from 'react';

// === ОБНОВЛЕННЫЕ ДАННЫЕ ПОРТФОЛИО С ВАШИМИ ИЗОБРАЖЕНИЯМИ ===
const portfolioProjects = [
  {
    title: "Выставочный стенд Uzbekistan Airports",
    category: "ЭКСПО",
    image: "/projects/uzbekistan_airports.jpg", // Ссылка на картинку image_5.png
    desc: "Креативный дизайн и реализация эксклюзивного стенда для Uzbekistan Airports. Фирменные бирюзовые тона и макет самолета."
  },
  {
    title: "Интерактивный стенд PAYNET",
    category: "ЭКСПО",
    image: "/projects/paynet_expo.jpg", // Ссылка на картинку image_6.png
    desc: "Футуристичный стенд для PAYNET с зеленой неоновой подсветкой и LED-экранами."
  },
  {
    title: "Экспозиция Big Family Group",
    category: "ЭКСПО",
    image: "/projects/big_family_group.jpg", // Ссылка на картинку image_9.png
    desc: "Комплексное оформление выставочного пространства с деревянными текстурами и манекенами."
  },
  {
    title: "Премиум Шоурум с LED-подсветкой",
    category: "Шоурум",
    image: "/projects/luxury_showroom.jpg", // Ссылка на картинку image_4.png
    desc: "Проектирование элитного шоурума с линейной LED-подсветкой и стеллажами."
  },
  {
    title: "Экстерьер Частного Особняка",
    category: "Мебель",
    image: "/projects/villa_exterior.jpg", // Ссылка на картинку image_7.png
    desc: "Визуализация и реализация фасадного оформления и ландшафтного дизайна виллы."
  },
  {
    title: "Интерьер Обеденной Зоны Премиум-класса",
    category: "Мебель",
    image: "/projects/dining_interior.jpg", // Ссылка на картинку image_8.png
    desc: "Проектирование элитного интерьера столовой зоны с декоративным освещением."
  }
];

// === ПОЛНЫЕ ДАННЫЕ ОБ УСЛУГАХ ===
const fullServices = [
  {
    title: "Реклама",
    icon: "⚡",
    items: ["Вывески", "Рекламные стеллы", "Пилоны", "Лайтбоксы", "Указатели", "Таблички"]
  },
  {
    title: "Музеи и ЭКСПО",
    icon: "🏛️",
    items: ["Музеи", "Выставочные стенды", "Шоурум", "Комплексные оформления", "Сценография"]
  },
  {
    title: "Музейное оборудование",
    icon: "🖥️",
    items: ["ТАЧ панели", "Интерактивные панели", "Сенсорные столы", "TES (Tangible Engine System)", "ЛЭД экраны"]
  },
  {
    title: "Мебель и ПОСМ",
    icon: "🛋️",
    items: ["Индивидуальные", "Офисные", "ПОС материалы", "Торговое оборудование"]
  }
];

// === ЭТАПЫ РАБОТЫ ===
const stepsData = [
  { num: "01", title: "Уточняем задачу", desc: "Сбор вводных: цели, аудитория, площадки, сроки." },
  { num: "02", title: "Предлагаем концепцию", desc: "Креативное направление, сценарий продвижения, смета." },
  { num: "03", title: "Делаем дизайн и макеты", desc: "Разработка визуальных материалов и текстов." },
  { num: "04", title: "Запускаем и производим", desc: "Настройка рекламы, печать/изготовление, монтаж." },
  { num: "05", title: "Контролируем результат", desc: "Оптимизация, отчёт и рекомендации." }
];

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
        body: JSON.stringify({ chat_id: CHAT_ID, text: text, parse_mode: 'Markdown' })
      });
      alert('Заявка успешно отправлена!');
      setFormData({ name: '', phone: '' });
    } catch (error) {
      alert('Ошибка при отправке.');
    }
  };

  const navLinks = [
    { name: "Услуги", href: "#services" },
    { name: "Проекты", href: "#portfolio" },
    { name: "Этапы", href: "#steps" },
    { name: "Контакты", href: "#contacts" },
  ];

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
          
          {/* ОБНОВЛЕННЫЙ БЛОК ЛОГОТИПА */}
          <a href="#" className="flex items-center gap-3">
            <img 
              src="/logo.png
              " // Ссылка на картинку image_10.png
              alt="Aesthetic Pro Logo" 
              className="w-10 h-10 rounded-full border border-slate-700 shadow-neon-blue" // Иконка круглая
            />
            <div className="text-xl sm:text-2xl font-black font-display tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink">
              AESTHETIC<span className="text-white">PRO</span>
            </div>
          </a>

          {/* Десктопное меню */}
          <nav className="hidden md:flex space-x-8 text-xs font-bold uppercase tracking-wider text-slate-300">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="hover:text-neon-blue transition-colors">
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+998952247585" className="text-sm font-semibold text-slate-300 hover:text-white">
              +998 (95) 224 75 85
            </a>
            <a href="#contact-form" className="px-5 py-2 text-xs font-bold uppercase border border-neon-pink text-neon-pink rounded-lg shadow-neon-pink hover:bg-neon-pink hover:text-white">
              Заявка
            </a>
          </div>

          {/* Кнопка Мобильного Меню */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-slate-300 hover:text-neon-blue focus:outline-none">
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
              <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold uppercase text-slate-300 hover:text-neon-blue">
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
              <a href="tel:+998952247585" className="text-sm font-semibold text-slate-300">📞 +998 (95) 224 75 85</a>
              <a href="#contact-form" onClick={() => setMobileMenuOpen(false)} className="text-center py-3 text-xs font-bold uppercase border border-neon-pink text-neon-pink rounded-lg shadow-neon-pink">
                Оставить Заявку
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 2. ГЛАВНЫЙ ЭКРАН (HERO) */}
      <section className="relative py-20 px-4 max-w-7xl mx-auto text-center overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-neon-blue/15 rounded-full blur-[100px] -z-10"></div>
        <span className="inline-block px-4 py-1.5 mb-6 text-[10px] sm:text-xs font-bold uppercase border border-neon-pink text-neon-pink rounded-full bg-neon-pink/10 shadow-neon-pink">
          Ташкент • Рекламное агентство полного цикла
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold uppercase tracking-tight max-w-5xl mx-auto leading-tight font-display mb-6">
          Высокотехнологичное <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-teal-200 to-neon-pink">производство рекламы</span>
        </h1>
        <p className="mt-4 text-slate-400 text-sm sm:text-xl max-w-3xl mx-auto font-light leading-relaxed">
          Создаем креативный дизайн, наружную рекламу, музейные экспозиции, LED-экраны и 3D-маппинг в Узбекистане.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#contact-form" className="w-full sm:w-auto px-8 py-4 bg-neon-blue text-black font-extrabold rounded-xl shadow-neon-blue hover:opacity-90 transition-all uppercase tracking-widest text-xs sm:text-sm font-display text-center">
            Начать проект
          </a>
          <a href="#services" className="w-full sm:w-auto px-8 py-4 bg-slate-950/80 border border-slate-700 text-slate-300 font-bold rounded-xl hover:border-neon-pink hover:text-neon-pink hover:shadow-neon-pink transition-all uppercase tracking-widest text-xs sm:text-sm font-display text-center">
            Наши Услуги
          </a>
        </div>
      </section>

      {/* 3. ПОЛНЫЙ БЛОК УСЛУГ */}
      <section id="services" className="py-16 px-4 max-w-7xl mx-auto border-t border-slate-800/50 bg-cyber-dark/40 scroll-mt-20">
        <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-wider mb-4 text-center font-display">
          Наши <span className="text-neon-blue">Направления</span>
        </h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto text-sm sm:text-base font-light">
          Подключаемся на любом этапе: от идеи до производства, размещения и сопровождения.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {fullServices.map((service, idx) => (
            <div key={idx} className="p-8 rounded-2xl border border-slate-800 bg-cyber-card backdrop-blur-xl group hover:border-neon-blue/60 transition-all hover:-translate-y-1 relative overflow-hidden">
              <div className="text-5xl mb-6 text-neon-blue group-hover:scale-110 transition-transform">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-6 text-white font-display border-b border-slate-800 pb-4 group-hover:border-neon-blue/40">{service.title}</h3>
              <ul className="space-y-3 text-sm text-slate-300 font-light z-10 relative">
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

      {/* 4. ОБНОВЛЕННЫЙ БЛОК ПОРТФОЛИО */}
      <section id="portfolio" className="py-16 px-4 max-w-7xl mx-auto border-t border-slate-800/50 scroll-mt-20">
        <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-wider mb-4 text-center font-display">
          Галерея <span className="text-neon-pink">Проектов</span>
        </h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto text-sm sm:text-base font-light">
          Реализованные нами эксклюзивные выставочные стенды и рекламные решения в Ташкенте.
        </p>
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                activeFilter === cat 
                  ? 'bg-neon-pink text-white border-neon-pink shadow-neon-pink' 
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-neon-pink hover:text-neon-pink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="group rounded-2xl overflow-hidden border border-slate-800 bg-cyber-card backdrop-blur-xl hover:border-neon-blue/60 transition-all hover:shadow-neon-blue">
              <div className="h-64 overflow-hidden relative">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <span className="absolute top-4 right-4 px-3 py-1 text-[10px] font-bold uppercase bg-neon-pink/10 border border-neon-pink text-neon-pink rounded-full shadow-neon-pink z-10">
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

      {/* 5. ЭТАПЫ РАБОТЫ */}
      <section id="steps" className="py-16 px-4 max-w-7xl mx-auto border-t border-slate-800/50 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-wider font-display leading-tight">Как мы <span className="text-neon-pink">ведём проект</span> — по шагам</h2>
            <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed">
              Обеспечиваем прозрачность на каждом этапе, гарантируя соблюдение сроков и высокое качество.
            </p>
          </div>
          <div className="lg:col-span-2 space-y-6 relative">
            <div className="absolute left-[31px] top-8 bottom-8 w-[1px] bg-slate-800 hidden sm:block"></div>
            {stepsData.map((step) => (
              <div key={step.num} className="flex flex-col sm:flex-row gap-6 items-start group">
                <div className="w-16 h-16 rounded-full bg-cyber-dark border-2 border-slate-800 group-hover:border-neon-pink flex items-center justify-center text-2xl font-black font-display text-slate-500 group-hover:text-neon-pink shadow-inner transition-all z-10 relative">
                  {step.num}
                </div>
                <div className="p-6 rounded-xl border border-slate-800 bg-cyber-card backdrop-blur-lg flex-grow group-hover:border-slate-700 transition-all">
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
        <div className="p-6 sm:p-14 rounded-3xl border border-neon-pink/50 bg-cyber-card backdrop-blur-2xl shadow-neon-pink relative overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-neon-pink/15 rounded-full blur-[100px] pointer-events-none"></div>
          <h2 className="text-2xl sm:text-4xl font-bold uppercase text-center mb-3 font-display relative z-10">Запустить <span className="text-neon-pink">Рекламу</span></h2>
          <p className="text-slate-300 text-center mb-12 max-w-lg mx-auto text-xs sm:text-base font-light relative z-10">Оставьте заявку — мы быстро сориентируем по решениям и согласуем план.</p>
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] sm:text-xs uppercase tracking-widest font-semibold text-slate-400 mb-2">Ваше Имя</label>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-white focus:outline-none focus:border-neon-pink transition-all placeholder:text-slate-600" placeholder="Имя" />
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs uppercase tracking-widest font-semibold text-slate-400 mb-2">Номер телефона</label>
                <input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-white focus:outline-none focus:border-neon-pink transition-all placeholder:text-slate-600" placeholder="+998 (90) 123-45-67" />
              </div>
            </div>
            <button type="submit" className="w-full py-5 bg-gradient-to-r from-neon-blue to-neon-pink text-black font-extrabold uppercase tracking-widest rounded-xl hover:opacity-90 shadow-neon-blue transition-all font-display text-base">
              Отправить заявку
            </button>
          </form>
        </div>
      </section>

      {/* 7. КОНТАКТЫ И ФУТЕР */}
      <footer id="contacts" className="border-t border-slate-800/50 py-12 px-4 bg-cyber-dark/80 backdrop-blur-md scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-12 text-slate-400">
          
          {/* ОБНОВЛЕННЫЙ БЛОК ЛОГОТИПА В ФУТЕРЕ */}
          <div>
            <div className="flex items-center gap-3 mb-3">
               <img src="/logo.jpg" alt="Aesthetic Pro Logo" className="w-8 h-8 rounded-full border border-slate-700 shadow-neon-blue" />
               <div className="text-xl font-black font-display text-neon-blue">AESTHETIC PRO</div>
            </div>
            <p className="text-xs text-slate-500 font-light mb-2">ООО "AESTHETIC PRO"</p>
            <p className="text-xs text-slate-600 font-light">Дизайн и рекламно-производственное агентство полного цикла в Ташкенте.</p>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase text-slate-200 mb-3">Связаться</h4>
            <a href="tel:+998952247585" className="block text-slate-300 hover:text-neon-pink transition-colors">+998 (95) 224 75 85</a>
            <a href="tel:+998952167585" className="block text-slate-300 hover:text-neon-pink transition-colors">+998 (95) 216 75 85</a>
            <a href="mailto:aestheticpro2018@gmail.com" className="block text-xs text-slate-500 hover:text-white">aestheticpro2018@gmail.com</a>
          </div>
          <div className="sm:col-span-2 space-y-2">
            <h4 className="text-xs font-bold uppercase text-slate-200 mb-3">Наш офис</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">Ташкент, массив Чиланзар, 2-й квартал, 15 (м. Мирзо Улугбек)</p>
            <a href="https://yandex.uz/maps/-/CDuXuM2C" target="_blank" rel="noreferrer" className="inline-block mt-2 text-xs text-neon-blue border-b border-neon-blue/30 pb-0.5">На Яндекс Карте</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-900 text-center text-xs text-slate-600 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© 2026 Aesthetic Pro. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
}