import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// ИМПОРТ ИЗОБРАЖЕНИЙ
import uzbekistanImg from './assets/uzbekistan_airports.jpg';
import paynetImg from './assets/paynet_expo.jpg';
import bigFamilyImg from './assets/big_family_group.jpg';
import luxuryShowroomImg from './assets/luxury_showroom.jpg';
import villaExteriorImg from './assets/villa_exterior.jpg';
import diningInteriorImg from './assets/dining_interior.jpg';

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
    services: [
      { title: "Наружная реклама и навигация", badge: "Тяжелые конструкции", icon: "🏗️", desc: "Капитальные рекламные конструкции с устойчивостью к ветровым нагрузкам и УФ-защитой.", items: ["Крышные установки (до 30 м)", "Световые буквы из жидкого акрила", "Композитные световые короба с инкрустацией", "Навигационные пилоны для аэропортов и городов"] },
      { title: "Музеи, ЭКСПО и сценография", badge: "Застройка под ключ", icon: "🏛️", desc: "Строительство выставочных стендов любой сложности с гарантийным сопровождением.", items: ["Двухэтажные и эксклюзивные экспо-стенды", "Музейные витрины и герметичные боксы", "Оформление флагманских шоурумов", "Театральные и сценические декорации"] },
      { title: "Музейные Digital & LED системы", badge: "Высокие технологии", icon: "🖥️", desc: "Интеграция мультимедийных технологий в архитектурные пространства.", items: ["Интерактивные столы TES (Tangible Engine)", "Антивандальные сенсорные киоски", "Интерьерные и уличные светодиодные экраны", "3D Projection mapping и голографические кубы"] },
      { title: "Корпоративная мебель и POSM", badge: "Индивидуальный заказ", icon: "🛋️", desc: "Индивидуальное и серийное производство коммерческой и офисной мебели.", items: ["Мебель для представительских переговорных", "Ресепшн-стойки из композита и металла", "Торговые островки и брендированные POS-стенды", "Акустические перегородки и стеновые панели"] }
    ],
    advSub: "Почему нас выбирают институциональные клиенты",
    advTitle: "Бескомпромиссный подход к качеству и праву",
    advantages: [
      { title: "Собственный цех 1500 м²", desc: "ЧПУ станки, лазерная резка металла, сварочные и порошково-покрасочные станции.", num: "01" },
      { title: "Работа по договору с НДС (12%)", desc: "Полный пакет юридической документации со строгими штрафными санкциями за просрочку.", num: "02" },
      { title: "Гарантия 24 месяца", desc: "Использование топовых европейских и корейских диодов (Baltled, Samsung) и блоков IP67.", num: "03" },
      { title: "Монтаж 24/7 по всему РУз", desc: "Собственный автопарк и сертифицированные бригады высотного монтажа.", num: "04" }
    ],
    portSub: "Портфолио выполненных объектов",
    portTitle: "Реализованные проекты",
    catsMap: { 'Все': 'Все', 'ЭКСПО': 'ЭКСПО', 'Шоурумы': 'Шоурумы', 'Мебель': 'Мебель', 'Пространства': 'Оформление пространств' },
    projects: [
      { id: 1, title: "Экспо-комплекс Uzbekistan Airports", category: "ЭКСПО", image: uzbekistanImg, stats: "320 м² • 12 дней", desc: "Строительство выставочного стенда под ключ с мультимедийными зонами и интерактивными навигационными панелями." },
      { id: 2, title: "Интерактивный стенд PAYNET", category: "ЭКСПО", image: paynetImg, stats: "180 м² • 9 дней", desc: "Футуристичное пространство с интегрированными сенсорными столами Tangible Engine и подсвечиваемыми акриловыми элементами." },
      { id: 3, title: "Экспозиция Big Family Group", category: "ЭКСПО", image: bigFamilyImg, stats: "210 м² • 10 дней", desc: "Шпон натурального дерева, мощные системы направленного освещения и дизайнерская мебель собственного производства." },
      { id: 4, title: "Флагманский премиум шоурум", category: "Шоурумы", image: luxuryShowroomImg, stats: "450 м² • 22 дня", desc: "Полная реконструкция пространства, полки с ЧПУ фрезеровкой, закаленное стекло триплекс и встроенная LED подсветка." },
      { id: 5, title: "Декорирование и оформление открытых пространств", category: "Пространства", image: villaExteriorImg, stats: "850 м² • 35 дней", desc: "Комплексное визуальное зонирование, композитные фасадные конструкции, акцентное освещение и интеграция брендинга в архитектуру." },
      { id: 6, title: "Интерьер VIP обеденной зоны", category: "Мебель", image: diningInteriorImg, stats: "120 м² • 15 дней", desc: "Мебель из массива дерева и стали премиум-класса, акустические стеновые панели и индивидуальный дизайн." }
    ],
    stepsSub: "Прозрачный регламент",
    stepsTitle: "Как строится работа по объекту",
    steps: [
      { num: "01", title: "Технический аудит и замеры", desc: "Выезд инженера на объект, проверка несущих конструкций, аудит точек подключения и составление ТЗ." },
      { num: "02", title: "3D-визуализация и инжиниринг", desc: "Создание фотореалистичных 3D-рендеров, разработка КД и сметный расчет с фиксированной ценой." },
      { num: "03", title: "Собственное производство", desc: "ЧПУ раскрой, гибка, сварка каркаса, порошковая покраска и сборка светодиодных модулей." },
      { num: "04", title: "Логистика и ночной монтаж", desc: "Доставка спецтранспортом, безопасный монтаж в ночную смену без остановки работы вашей локации." },
      { num: "05", title: "Сдача объекта и гарантия", desc: "Подписание актов приемки, передача исполнительной документации и постановка на 24/7 гарантию." }
    ],
    trustTitle: "Нам доверяют",
    trustSub: "Государственные ведомства, международные бренды и лидеры рынка Узбекистана",
    formSub: "Прямой контакт с инжинирингом",
    formTitle: "Оформить заказ",
    formDesc: "Заполните форму — наш главный инженер свяжется с вами, уточнит детали и оформит ваш проект.",
    nameLabel: "Ваше имя *",
    phoneLabel: "Номер телефона *",
    companyLabel: "Название компании",
    taskLabel: "Суть задачи",
    btnSubmit: "Отправить заказ",
    formNotice: "Нажимая кнопку, вы подтверждаете согласие на обработку персональных данных."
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
    services: [
      { title: "Tashqi reklama va navigatsiya", badge: "Og'ir konstruksiyalar", icon: "🏗️", desc: "Shamol va UV nurlariga chidamli kapital reklama konstruksiyalari.", items: ["Tom qurilmalari (30 m gacha)", "Suyuq akrildan yoritilgan harflar", "Inkrustatsiyali kompozit yorug'lik qutilari", "Aeroport va shahar navigatsiya pilonlari"] },
      { title: "Muzeylar, EXPO va ssenografiya", badge: "Tayyor holda qurish", icon: "🏛️", desc: "Kafolatli xizmat ko'rsatish bilan har qanday murakkablikdagi stendlarni qurish.", items: ["Ikki qavatli va eksklyuziv ekspozitsiya stendlari", "Muzey vitrinalari va germetik bokslar", "Flagman shorumlarni bezash", "Teatr va sahna dekoratsiyalari"] },
      { title: "Muzey Digital & LED tizimlari", badge: "Yuqori texnologiyalar", icon: "🖥️", desc: "Me'moriy muhitga multimedia texnologiyalarini integratsiya qilish.", items: ["TES (Tangible Engine) interaktiv stollari", "Vandallardan himoyalangan sensorli kiosklar", "Ichki va tashqi svetodiod ekranlar", "3D Projection mapping va golografik kublar"] },
      { title: "Korporativ mebel va POSM", badge: "Alohida buyurtma", icon: "🛋️", desc: "Tijorat va ofis mebellarining individual va seriyali ishlab chiqarilishi.", items: ["Muzokaralar xonasi uchun premium mebellar", "Kompozit va metalldan resepshn stollari", "Savdo orolchalari va POS-stendlar", "Akustik to'siqlar va devor panellari"] }
    ],
    advSub: "Nima uchun bizni tanlashadi",
    advTitle: "Sifat va qonunchilikka murosasiz yondashuv",
    advantages: [
      { title: "1500 m² Shaxsiy sex", desc: "CNC dastgohlar, metallni lazer bilan kesish, payvandlash va kukunli boyash stansiyalari.", num: "01" },
      { title: "QQS (12%) Shartnoma asosida", desc: "Kechiktirilgan har bir kun uchun moliyaviy javobgarlik bilan to'liq hujjatlar toplami.", num: "02" },
      { title: "24 Oy Kafolat", desc: "Yevropa va Koreya LED modullari (Baltled, Samsung) va IP67 quvvat manbalari.", num: "03" },
      { title: "O'zbekiston bo'ylab 24/7 montaj", desc: "Xususiy avtopark va sertifikatlangan balandlikda montaj qilish brigadaralari.", num: "04" }
    ],
    portSub: "Bajarilgan ob'ektlar portfoliosi",
    portTitle: "Amalga oshirilgan loyihalar",
    catsMap: { 'Все': 'Barchasi', 'ЭКСПО': 'EXPO', 'Шоурумы': 'Shorumlar', 'Мебель': 'Mebel', 'Пространства': 'Hududlarni bezash' },
    projects: [
      { id: 1, title: "Uzbekistan Airports Expo majmuasi", category: "ЭКСПО", image: uzbekistanImg, stats: "320 м² • 12 kun", desc: "Multimedia zonalari va interaktiv navigatsiya panellariga ega ko'rgazma stendini tayyor holda qurish." },
      { id: 2, title: "PAYNET interaktiv stendi", category: "ЭКСПО", image: paynetImg, stats: "180 м² • 9 kun", desc: "Tangible Engine sensorli stollari va yoritilgan akril elementlari bo'lgan kelajak uslubidagi hudud." },
      { id: 3, title: "Big Family Group ekspozitsiyasi", category: "ЭКСПО", image: bigFamilyImg, stats: "210 м² • 10 kun", desc: "Tabiiy yog'och shpon, kuchli yo'naltirilgan yorug'lik tizimlari va o'zimizda ishlab chiqarilgan dizaynerlik mebellari." },
      { id: 4, title: "Flagman lyuks shorum", category: "Шоурумы", image: luxuryShowroomImg, stats: "450 м² • 22 kun", desc: "Maydonni to'liq rekonstruksiya qilish, CNC frezerlangan tokchalar, tripleks shisha va o'rnatilgan LED yoritgichlar." },
      { id: 5, title: "Ochiq va bo'sh hududlarni bezash hamda dizaynlash", category: "Пространства", image: villaExteriorImg, stats: "850 м² • 35 kun", desc: "Majmuaviy vizual zonallashtirish, fasad va hududiy elementlar, aksent yoritish va brending integratsiyasi." },
      { id: 6, title: "VIP ovqatlanish zonasi interyeri", category: "Мебель", image: diningInteriorImg, stats: "120 м² • 15 kun", desc: "Premium yog'och va po'latdan yasalgan mebellar, akustik devor panellari va eksklyuziv dizayn." }
    ],
    stepsSub: "Shaffof reglament",
    stepsTitle: "Ish jarayoni qanday quriladi",
    steps: [
      { num: "01", title: "Texnik audit va o'lchovlar", desc: "Muhandisning ob'ektga borishi, yuklama sinovlari va texnik topshiriqni tuzish." },
      { num: "02", title: "3D-vizualizatsiya va muhandislik", desc: "Fotorealistik 3D-renderlar yaratish va aniq belgilangan smeta hisobi." },
      { num: "03", title: "Shaxsiy ishlab chiqarish", desc: "CNC kesish, bükme, payvandlash, kukunli boyash va LED modullarni yig'ish." },
      { num: "04", title: "Logistika va tungi montaj", desc: "Maxsus transportda yetkazib berish va ob'ektingiz ishini to'xtatmasdan tungi montaj." },
      { num: "05", title: "Topshirish va kafolat", desc: "Hujjatlarni topshirish va 24 oylik kafolat xizmatiga qo'yish." }
    ],
    trustTitle: "Bizga ishonishadi",
    trustSub: "Davlat tashkilotlari, xalqaro brendlar va bozor yetakchilari",
    formSub: "Muhandislik bo'limi bilan aloqa",
    formTitle: "Buyurtma berish",
    formDesc: "Formani to'ldiring — bosh muhandisimiz siz bilan bog'lanadi va loyihangizni rasmiylashtiradi.",
    nameLabel: "Ismingiz *",
    phoneLabel: "Telefon raqamingiz *",
    companyLabel: "Kompaniya nomi",
    taskLabel: "Vazifa mazmuni",
    btnSubmit: "Buyurtmani yuborish",
    formNotice: "Tugmani bosish orqali siz shaxsiy ma'lumotlarni qayta ishlashga rozilik bildirasiz."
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
    services: [
      { title: "Outdoor Advertising & Navigation", badge: "Heavy Duty", icon: "🏗️", desc: "Capital advertising structures with high wind resistance and UV protection.", items: ["Rooftop installations (up to 30m)", "Liquid acrylic illuminated letters", "Inlaid composite lightboxes", "Airport & city navigation pylons"] },
      { title: "Museums, EXPO & Scenography", badge: "Turnkey Expo", icon: "🏛️", desc: "Exhibition stand construction of any complexity with warranty support.", items: ["Two-story & exclusive expo stands", "Museum displays & sealed showcases", "Flagship showroom decoration", "Theater scenery & stage sets"] },
      { title: "Museum Digital & LED Systems", badge: "High-Tech", icon: "🖥️", desc: "Integration of multimedia tech into architectural environments.", items: ["TES (Tangible Engine) interactive tables", "Vandal-proof touch kiosks", "Interior & outdoor LED screens", "3D Projection mapping & holo-cubes"] },
      { title: "Corporate Furniture & POSM", badge: "Custom Order", icon: "🛋️", desc: "Custom and batch production of commercial & office furniture.", items: ["Executive meeting room furniture", "Composite stone & metal reception desks", "Retail islands & branded POS stands", "Acoustic partitions & wall panels"] }
    ],
    advSub: "Why Institutional Clients Choose Us",
    advTitle: "Uncompromising Approach to Quality & Law",
    advantages: [
      { title: "1500 m² Production Facility", desc: "CNC machines, metal laser cutting, welding & powder coating stations.", num: "01" },
      { title: "VAT (12%) Contract Compliance", desc: "Full legal documentation package with strict delay penalty terms.", num: "02" },
      { title: "24-Month Warranty", desc: "Using high-grade European and Korean LEDs (Baltled, Samsung) and IP67 power units.", num: "03" },
      { title: "24/7 Installation Across UZ", desc: "In-house fleet and certified high-altitude mounting team.", num: "04" }
    ],
    portSub: "Portfolio of Completed Projects",
    portTitle: "Realized Projects",
    catsMap: { 'Все': 'All', 'ЭКСПО': 'EXPO', 'Шоурумы': 'Showrooms', 'Мебель': 'Furniture', 'Пространства': 'Open Space Branding' },
    projects: [
      { id: 1, title: "Uzbekistan Airports Expo Complex", category: "ЭКСПО", image: uzbekistanImg, stats: "320 m² • 12 days", desc: "Turnkey construction of a large-scale exhibition booth with multimedia zones and interactive navigation panels." },
      { id: 2, title: "PAYNET Interactive Stand", category: "ЭКСПО", image: paynetImg, stats: "180 m² • 9 days", desc: "Futuristic space with integrated Tangible Engine touch tables and custom illuminated acrylic elements." },
      { id: 3, title: "Big Family Group Exposition", category: "ЭКСПО", image: bigFamilyImg, stats: "210 m² • 10 days", desc: "Natural wood veneer, heavy lighting systems, and custom manufactured designer furniture." },
      { id: 4, title: "Flagship Luxury Showroom", category: "Шоурумы", image: luxuryShowroomImg, stats: "450 m² • 22 days", desc: "Complete space reconstruction, CNC milling shelves, triplex tempered glass, and built-in LED lighting." },
      { id: 5, title: "Design & Decoration of Open Spaces", category: "Пространства", image: villaExteriorImg, stats: "850 m² • 35 days", desc: "Comprehensive visual zoning, composite facade structures, accent lighting, and brand architecture integration." },
      { id: 6, title: "Executive Dining Area Interior", category: "Мебель", image: diningInteriorImg, stats: "120 m² • 15 days", desc: "Premium solid wood and steel furniture, acoustic wall panels, and bespoke interior design." }
    ],
    stepsSub: "Transparent Process",
    stepsTitle: "How We Build Your Project",
    steps: [
      { num: "01", title: "Technical Audit & Survey", desc: "On-site engineering inspection, load check, electrical hookup audit, and technical task creation." },
      { num: "02", title: "3D Visuals & Engineering", desc: "Photorealistic 3D rendering, blueprint creation, and fixed-price calculation." },
      { num: "03", title: "In-House Manufacturing", desc: "CNC milling, bending, frame welding, powder coating, and LED module assembly." },
      { num: "04", title: "Logistics & Night Assembly", desc: "Special transport delivery, safe overnight installation without stopping your workflow." },
      { num: "05", title: "Handover & Warranty Support", desc: "Act signing, documentation transfer, and 24-month maintenance warranty setup." }
    ],
    trustTitle: "Trusted By",
    trustSub: "Government entities, international brands, and market leaders in Uzbekistan",
    formSub: "Direct Contact with Engineering",
    formTitle: "Place an Order",
    formDesc: "Fill out the form — our chief engineer will contact you to discuss details and finalize your order.",
    nameLabel: "Your Name *",
    phoneLabel: "Phone Number *",
    companyLabel: "Company Name",
    taskLabel: "Project Overview",
    btnSubmit: "Submit Order",
    formNotice: "By clicking the button you agree to the processing of personal data."
  }
};

// ВЕКТОРНЫЕ ЛОГОТИПЫ
const clientLogos = [
  {
    name: "SPORT VAZIRLIGI",
    subtitle: "O'ZBEKISTON RESPUBLIKASI",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#008037" strokeWidth="2" />
        <path d="M12 3a9 9 0 0 0 0 18M3 12h18" stroke="#BDA06A" strokeWidth="2" />
      </svg>
    )
  },
  {
    name: "MILLIY OLIMPIYA QO'MITASI",
    subtitle: "O'ZBEKISTON RESPUBLIKASI",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L15 8L21 9L16.5 14L18 20L12 17L6 20L7.5 14L3 9L9 8L12 2Z" fill="#BDA06A" />
      </svg>
    )
  },
  {
    name: "SAVDO-SANOAT PALATASI",
    subtitle: "УЗБЕКИСТАН",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#004B87" strokeWidth="2">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M9 9h6v6H9z" fill="#004B87" />
      </svg>
    )
  },
  {
    name: "OLIMPIYA MUZEYI",
    subtitle: "TASHKENT",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
        <path d="M3 21h18M4 18h16M6 18V10M10 18V10M14 18V10M18 18V10M12 3l9 5H3l9-5z" />
      </svg>
    )
  },
  {
    name: "GEOLOGIYA VAZIRLIGI",
    subtitle: "O'ZBEKISTON",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" strokeWidth="2">
        <path d="M12 2L2 22h20L12 2z" />
        <path d="M12 6l5 10H7l5-10z" fill="#2E7D32" opacity="0.3" />
      </svg>
    )
  },
  {
    name: "UZBEKNEFTEGAZ",
    subtitle: "AO UZBEKNEFTEGAZ",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C8 7 4 11 4 15a8 8 0 0016 0c0-4-4-8-8-13z" fill="#00A3E0" />
        <path d="M12 7c-2.5 3-5 5.5-5 8a5 5 0 0010 0c0-2.5-2.5-5-5-8z" fill="#4CAF50" />
      </svg>
    )
  },
  {
    name: "DISCOVER INVEST",
    subtitle: "DEVELOPMENT",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#E67E22" strokeWidth="2">
        <rect x="3" y="7" width="10" height="14" />
        <rect x="11" y="3" width="10" height="14" />
      </svg>
    )
  },
  {
    name: "JAHON SCHOOL",
    subtitle: "INTERNATIONAL ACADEMY",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#16A085" strokeWidth="2">
        <path d="M22 10L12 5 2 10l10 5 10-5z" />
        <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" />
      </svg>
    )
  },
  {
    name: "DODO PIZZA",
    subtitle: "RESTAURANTS",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="#FF6900">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 12c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2zm8 0c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2zM12 18c3 0 4-2 4-2H8s1 2 4 2z" fill="#FFF" />
      </svg>
    )
  },
  {
    name: "KOC CONSTRUCTION",
    subtitle: "BUILDING GROUP",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#FFB300" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    name: "ibis Hotels",
    subtitle: "ACCOR HOTELS",
    icon: (
      <div className="w-10 h-8 bg-[#D32F2F] rounded flex items-center justify-center text-white font-black text-xs tracking-tighter shadow-sm">
        ibis
      </div>
    )
  },
  {
    name: "MANANA",
    subtitle: "RESTAURANT & LOUNGE",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#C5A059" strokeWidth="1.5">
        <path d="M12 3v18M3 12h18M6 6l12 12M6 18L18 6" />
      </svg>
    )
  },
  {
    name: "ÖZWELL",
    subtitle: "HEALTH & WELLNESS",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" strokeWidth="2">
        <path d="M12 22C6.5 22 2 17.5 2 12S6.5 2 12 2s10 4.5 10 10-4.5 10-10 10z" />
        <path d="M12 6v12M8 10l4-4 4 4" />
      </svg>
    )
  },
  {
    name: "JETOUR",
    subtitle: "AUTO MOTORS",
    icon: (
      <div className="text-lg font-black font-mono tracking-widest text-[#002157] dark:text-white border-b-2 border-[#BDA06A]">
        JETOUR
      </div>
    )
  },
  {
    name: "EUROSNAB",
    subtitle: "LOGISTICS & SUPPLY",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#1976D2" strokeWidth="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    )
  }
];

export default function App() {
  const [formData, setFormData] = useState({ name: '', phone: '', company: '', task: '' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Все');
  const [lang, setLang] = useState('ru');
  const [darkMode, setDarkMode] = useState(false);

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

    // 1. Вставь сюда токен ТВОЕГО НОВОГО БОТА (из @BotFather)
    const TELEGRAM_TOKEN = '8632228896:AAGT4JA7qBKtlBShuqdKoI6VJPpu6GgQJ6o'; 

    // 2. ID твоей группы
    const CHAT_ID = '-1004454242208'; 

    const text = `💼 *НОВАЯ ЗАЯВКА С САЙТА [${lang.toUpperCase()}]*\n\n👤 *Имя:* ${formData.name}\n📞 *Телефон:* ${formData.phone}\n🏢 *Компания:* ${formData.company || '-'}\n📝 *Задача:* ${formData.task || '-'}`;
    
    try {
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          chat_id: CHAT_ID, 
          text: text, 
          parse_mode: 'Markdown' 
        })
      });

      if (response.ok) {
        alert('Заявка принята! / Buyurtma qabul qilindi!');
        setFormData({ name: '', phone: '', company: '', task: '' });
      } else {
        const errorData = await response.json();
        console.error('Ошибка Telegram API:', errorData);
        alert('Ошибка при отправке. Проверьте, добавлен ли бот в группу и есть ли у него права на отправку.');
      }
    } catch (error) {
      console.error('Ошибка сети:', error);
      alert('Ошибка соединения с сервером.');
    }
  };

  const filteredProjects = activeFilter === 'Все'
    ? t.projects
    : t.projects.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#00102b] text-slate-800 dark:text-slate-100 font-sans antialiased transition-colors duration-300">
      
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

          <nav className="hidden lg:flex space-x-7 text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300">
            <a href="#services" className="hover:text-[#BDA06A] transition-colors py-1">{t.nav.services}</a>
            <a href="#advantages" className="hover:text-[#BDA06A] transition-colors py-1">{t.nav.advantages}</a>
            <a href="#portfolio" className="hover:text-[#BDA06A] transition-colors py-1">{t.nav.portfolio}</a>
            <a href="#steps" className="hover:text-[#BDA06A] transition-colors py-1">{t.nav.steps}</a>
            <a href="#contacts" className="hover:text-[#BDA06A] transition-colors py-1">{t.nav.contacts}</a>
          </nav>

          <div className="hidden sm:flex items-center gap-5">
            <div className="text-right">
              <a href="tel:+998 93 245 20 78" className="block text-base font-bold text-[#002157] dark:text-white transition-colors font-mono">
                +998  (95) 216 75 85
              </a>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">{t.dept}</span>
            </div>

            <a href="#contact-form" className="px-5 py-3 text-xs font-bold uppercase tracking-wider bg-[#BDA06A] hover:bg-[#a28a5a] text-black rounded transition-all shadow-md">
              {t.btnOrder}
            </a>

            {/* ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ */}
            <button 
              onClick={() => setDarkMode(!darkMode)} 
              type="button"
              className="p-2.5 rounded-full border border-slate-300 dark:border-[#BDA06A]/40 text-slate-700 dark:text-[#BDA06A] hover:bg-slate-200 dark:hover:bg-[#BDA06A]/20 transition-colors cursor-pointer"
              title="Переключить тему"
            >
              {darkMode ? '☀️' : '🌙'}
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
          {t.services.map((service, idx) => (
            <div key={idx} className="p-8 rounded-lg bg-slate-100 dark:bg-[#12151b] border border-slate-200 dark:border-[#BDA06A]/30 hover:border-[#BDA06A]/70 transition-all flex flex-col justify-between group shadow-sm">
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
          {t.advantages.map((adv) => (
            <div key={adv.num} className="p-6 bg-slate-100 dark:bg-[#12151b] border border-slate-200 dark:border-[#BDA06A]/30 rounded hover:border-[#BDA06A]/50 transition-all shadow-sm">
              <div className="text-4xl font-black font-mono text-[#002157]/20 dark:text-[#BDA06A]/30 mb-4">{adv.num}</div>
              <h3 className="text-lg font-bold text-[#002157] dark:text-white mb-3 uppercase">{adv.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">{adv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO (ПЛАВНАЯ АНИМАЦИЯ ПРИ СКРОЛЛЕ ВНИЗ) */}
      <section id="portfolio" className="py-20 px-4 max-w-7xl mx-auto border-t border-slate-200 dark:border-[#BDA06A]/20 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-xs font-bold text-[#BDA06A] uppercase tracking-widest mb-2">{t.portSub}</div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#002157] dark:text-white">{t.portTitle}</h2>
          </div>
          
          <div className="flex gap-2.5 flex-wrap justify-start">
            {['Все', 'ЭКСПО', 'Шоурумы', 'Мебель', 'Пространства'].map(cat => (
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
            <motion.div 
              key={project.id || project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-slate-100 dark:bg-[#12151b] border border-slate-200 dark:border-[#BDA06A]/30 hover:border-[#BDA06A]/60 transition-all rounded overflow-hidden shadow-sm"
            >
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
            </motion.div>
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
          {t.steps.map((step) => (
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

      {/* ЛОГОТИПЫ КЛИЕНТОВ */}
      <section className="py-20 px-4 max-w-7xl mx-auto border-t border-slate-200 dark:border-[#BDA06A]/20">
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#002157] dark:text-white mb-3 tracking-wide">{t.trustTitle}</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">{t.trustSub}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {clientLogos.map((client, idx) => (
            <div 
              key={idx} 
              className="p-5 bg-white dark:bg-[#0a1628] border border-slate-200 dark:border-[#BDA06A]/25 rounded-xl flex flex-col items-center justify-center text-center hover:border-[#BDA06A] hover:shadow-lg transition-all duration-300 group hover:-translate-y-1 min-h-[120px]"
            >
              <div className="mb-3 transform group-hover:scale-110 transition-transform duration-300 flex items-center justify-center h-10">
                {client.icon}
              </div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#002157] dark:text-slate-100 group-hover:text-[#BDA06A] transition-colors leading-snug">
                {client.name}
              </div>
              {client.subtitle && (
                <div className="text-[9px] font-semibold tracking-tighter text-slate-400 dark:text-slate-400 uppercase mt-0.5">
                  {client.subtitle}
                </div>
              )}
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
              className="w-full py-4.5 bg-[#BDA06A] hover:bg-[#a28a5a] text-black font-extrabold uppercase rounded transition-all text-xs sm:text-sm shadow-xl shadow-[#BDA06A]/15 font-sans cursor-pointer"
            >
              {t.btnSubmit}
            </button>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 text-center mt-4">{t.formNotice}</p>
          </form>
        </div>
      </section>

      {/* FOOTER & MAP */}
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