/* ===== LUMINA ESTATE — Main JS ===== */

// Language data
const translations = {
  ua: {
    // Nav
    nav_home: "Головна",
    nav_catalog: "Каталог",
    nav_services: "Послуги",
    nav_about: "Про нас",
    nav_contacts: "Контакти",
    // Hero
    hero_title: "Знайдіть свій ідеальний дім у Києві",
    hero_subtitle: "Сучасна нерухомість — квартири, будинки, комерційні об'єкти та земельні ділянки. Професійний підхід та прозорі умови.",
    hero_btn_catalog: "Переглянути каталог",
    hero_btn_contact: "Зв'язатися з нами",
    // Sections
    featured_title: "Рекомендовані об'єкти",
    featured_subtitle: "Найкращі пропозиції цього місяця",
    view_all: "Дивитися всі",
    // Catalog
    catalog_title: "Каталог нерухомості",
    catalog_subtitle: "Знайдіть об'єкт, який підходить саме вам",
    filter_search: "Пошук за назвою або адресою...",
    filter_type: "Тип",
    filter_type_all: "Усі типи",
    filter_type_apartment: "Квартири",
    filter_type_house: "Будинки",
    filter_type_commercial: "Комерційна",
    filter_type_land: "Земельні ділянки",
    filter_price: "Ціна до",
    filter_rooms: "Кімнати",
    filter_rooms_all: "Будь-яка",
    filter_district: "Район",
    filter_district_all: "Усі райони",
    filter_reset: "Скинути",
    results: "Знайдено об'єктів:",
    no_results: "Нічого не знайдено. Спробуйте змінити фільтри.",
    // Property
    back_to_catalog: "← Назад до каталогу",
    rooms: "кімнат",
    area: "м²",
    floor: "поверх",
    description: "Опис",
    features: "Особливості",
    contact_agent: "Зв'язатися з агентом",
    your_name: "Ваше ім'я",
    your_phone: "Телефон",
    your_message: "Повідомлення",
    send: "Надіслати",
    // About
    about_title: "Про Lumina Estate",
    about_text1: "Lumina Estate — сучасне агентство нерухомості, яке допомагає клієнтам знаходити ідеальні об'єкти в Києві та області з 2019 року.",
    about_text2: "Ми поєднуємо глибоке знання ринку, прозорість угод та індивідуальний підхід до кожного клієнта. Наша команда супроводжує вас на всіх етапах — від першого перегляду до підписання документів.",
    stat_objects: "Об'єктів у каталозі",
    stat_clients: "Задоволених клієнтів",
    stat_years: "Років на ринку",
    // Services
    services_title: "Наші послуги",
    services_subtitle: "Повний спектр послуг з нерухомості",
    service1_title: "Купівля та продаж",
    service1_text: "Професійний супровід угод купівлі-продажу квартир, будинків та комерційної нерухомості.",
    service2_title: "Оренда",
    service2_text: "Підбір об'єктів для довгострокової та короткострокової оренди. Юридична перевірка договорів.",
    service3_title: "Оцінка нерухомості",
    service3_text: "Незалежна ринкова оцінка вартості об'єктів для продажу, іпотеки або страхування.",
    service4_title: "Юридичний супровід",
    service4_text: "Перевірка документів, підготовка договорів та повний супровід угоди до кінця.",
    service5_title: "Інвестиції",
    service5_text: "Консультації щодо інвестицій у нерухомість Києва. Аналіз дохідності та ризиків.",
    service6_title: "Управління об'єктами",
    service6_text: "Повний менеджмент орендованої нерухомості: пошук орендарів, обслуговування, звітність.",
    // Contacts
    contacts_title: "Зв'яжіться з нами",
    contacts_subtitle: "Ми завжди раді відповісти на ваші запитання",
    address_label: "Адреса",
    address_value: "вул. Хрещатик, 22, Київ, 01001",
    phone_label: "Телефон",
    email_label: "Email",
    hours_label: "Години роботи",
    hours_value: "Пн–Пт: 9:00–19:00, Сб: 10:00–16:00",
    form_title: "Напишіть нам",
    form_success: "Дякуємо! Ми зв'яжемося з вами найближчим часом.",
    // Footer
    footer_desc: "Сучасне агентство нерухомості в Києві. Допомагаємо знайти дім вашої мрії.",
    footer_nav: "Навігація",
    footer_contact: "Контакти",
    copyright: "© 2026 Valeria Kovalenko. Усі права захищено.",
    developed: "Сайт розроблено",
    // Common
    sale: "Продаж",
    rent: "Оренда",
    from: "від",
    uah: "грн",
    month: "/міс"
  },
  en: {
    nav_home: "Home",
    nav_catalog: "Catalog",
    nav_services: "Services",
    nav_about: "About",
    nav_contacts: "Contacts",
    hero_title: "Find your perfect home in Kyiv",
    hero_subtitle: "Modern real estate — apartments, houses, commercial properties and land plots. Professional approach and transparent terms.",
    hero_btn_catalog: "Browse catalog",
    hero_btn_contact: "Contact us",
    featured_title: "Featured properties",
    featured_subtitle: "Best offers this month",
    view_all: "View all",
    catalog_title: "Property catalog",
    catalog_subtitle: "Find the object that suits you best",
    filter_search: "Search by name or address...",
    filter_type: "Type",
    filter_type_all: "All types",
    filter_type_apartment: "Apartments",
    filter_type_house: "Houses",
    filter_type_commercial: "Commercial",
    filter_type_land: "Land plots",
    filter_price: "Price up to",
    filter_rooms: "Rooms",
    filter_rooms_all: "Any",
    filter_district: "District",
    filter_district_all: "All districts",
    filter_reset: "Reset",
    results: "Found properties:",
    no_results: "Nothing found. Try changing the filters.",
    back_to_catalog: "← Back to catalog",
    rooms: "rooms",
    area: "m²",
    floor: "floor",
    description: "Description",
    features: "Features",
    contact_agent: "Contact agent",
    your_name: "Your name",
    your_phone: "Phone",
    your_message: "Message",
    send: "Send",
    about_title: "About Lumina Estate",
    about_text1: "Lumina Estate is a modern real estate agency helping clients find perfect properties in Kyiv and the region since 2019.",
    about_text2: "We combine deep market knowledge, deal transparency and an individual approach to every client. Our team supports you at every stage — from the first viewing to signing the documents.",
    stat_objects: "Properties in catalog",
    stat_clients: "Happy clients",
    stat_years: "Years on the market",
    services_title: "Our services",
    services_subtitle: "Full range of real estate services",
    service1_title: "Buy & Sell",
    service1_text: "Professional support for purchase and sale of apartments, houses and commercial real estate.",
    service2_title: "Rentals",
    service2_text: "Selection of objects for long-term and short-term rent. Legal review of contracts.",
    service3_title: "Property valuation",
    service3_text: "Independent market valuation for sale, mortgage or insurance purposes.",
    service4_title: "Legal support",
    service4_text: "Document verification, contract preparation and full deal support until completion.",
    service5_title: "Investments",
    service5_text: "Consulting on real estate investments in Kyiv. Yield and risk analysis.",
    service6_title: "Property management",
    service6_text: "Full management of rental properties: finding tenants, maintenance, reporting.",
    contacts_title: "Contact us",
    contacts_subtitle: "We are always happy to answer your questions",
    address_label: "Address",
    address_value: "22 Khreshchatyk St, Kyiv, 01001",
    phone_label: "Phone",
    email_label: "Email",
    hours_label: "Working hours",
    hours_value: "Mon–Fri: 9:00–19:00, Sat: 10:00–16:00",
    form_title: "Write to us",
    form_success: "Thank you! We will contact you shortly.",
    footer_desc: "Modern real estate agency in Kyiv. Helping you find the home of your dreams.",
    footer_nav: "Navigation",
    footer_contact: "Contacts",
    copyright: "© 2026 Valeria Kovalenko. All rights reserved.",
    developed: "Website developed by",
    sale: "Sale",
    rent: "Rent",
    from: "from",
    uah: "UAH",
    month: "/mo"
  }
};

// Current language
let currentLang = localStorage.getItem('lumina_lang') || 'ua';

// Properties data
const properties = [
  {
    id: 1,
    type: "apartment",
    status: "sale",
    price: 185000,
    priceUAH: 7600000,
    rooms: 2,
    area: 68,
    floor: "7/16",
    district: "Pechersk",
    districtUA: "Печерськ",
    titleUA: "Сучасна 2-кімнатна квартира з видом на парк",
    titleEN: "Modern 2-room apartment with park view",
    addressUA: "вул. Басейна, 12, Печерськ",
    addressEN: "12 Baseina St, Pechersk",
    descUA: "Світла квартира з панорамними вікнами та сучасним ремонтом. Кухня-вітальня, спальня, гардеробна. Закритий двір, паркінг, охорона. Ідеально для молодої сім'ї або як інвестиція.",
    descEN: "Bright apartment with panoramic windows and modern renovation. Open-plan kitchen-living room, bedroom, walk-in closet. Gated courtyard, parking, security. Perfect for a young family or as an investment.",
    featuresUA: ["Панорамні вікна", "Сучасний ремонт", "Паркінг", "Охорона", "Закритий двір", "Кондиціонер"],
    featuresEN: ["Panoramic windows", "Modern renovation", "Parking", "Security", "Gated courtyard", "Air conditioning"],
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"
    ]
  },
  {
    id: 2,
    type: "apartment",
    status: "sale",
    price: 320000,
    priceUAH: 13100000,
    rooms: 3,
    area: 112,
    floor: "12/25",
    district: "Pechersk",
    districtUA: "Печерськ",
    titleUA: "Простора 3-кімнатна квартира в новобудові",
    titleEN: "Spacious 3-room apartment in a new building",
    addressUA: "вул. Іоанна Павла II, 5, Печерськ",
    addressEN: "5 John Paul II St, Pechersk",
    descUA: "Елітна квартира з дизайнерським ремонтом. Три спальні, дві ванні кімнати, великий балкон з видом на місто. Підземний паркінг, консьєрж, фітнес-зал у будинку.",
    descEN: "Elite apartment with designer renovation. Three bedrooms, two bathrooms, large balcony with city view. Underground parking, concierge, fitness center in the building.",
    featuresUA: ["Дизайнерський ремонт", "Підземний паркінг", "Консьєрж", "Фітнес-зал", "Дві ванні", "Панорамний вид"],
    featuresEN: ["Designer renovation", "Underground parking", "Concierge", "Fitness center", "Two bathrooms", "Panoramic view"],
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&q=80"
    ]
  },
  {
    id: 3,
    type: "house",
    status: "sale",
    price: 450000,
    priceUAH: 18450000,
    rooms: 5,
    area: 280,
    floor: "2",
    district: "Obolon",
    districtUA: "Оболонь",
    titleUA: "Затишний будинок з ділянкою біля Дніпра",
    titleEN: "Cozy house with plot near the Dnipro",
    addressUA: "вул. Прирічна, 18, Оболонь",
    addressEN: "18 Pryrichna St, Obolon",
    descUA: "Двоповерховий будинок на ділянці 8 соток. 5 кімнат, камін, тераса, гараж на 2 авто. Власна свердловина, сучасна система опалення. Тихий район з розвиненою інфраструктурою.",
    descEN: "Two-storey house on an 8-are plot. 5 rooms, fireplace, terrace, garage for 2 cars. Own well, modern heating system. Quiet area with developed infrastructure.",
    featuresUA: ["Ділянка 8 соток", "Гараж", "Камін", "Тераса", "Свердловина", "Біля Дніпра"],
    featuresEN: ["8-are plot", "Garage", "Fireplace", "Terrace", "Own well", "Near Dnipro"],
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
    ]
  },
  {
    id: 4,
    type: "apartment",
    status: "rent",
    price: 850,
    priceUAH: 35000,
    rooms: 1,
    area: 42,
    floor: "4/9",
    district: "Podil",
    districtUA: "Поділ",
    titleUA: "Студія в історичному центрі Подолу",
    titleEN: "Studio in the historic center of Podil",
    addressUA: "вул. Сагайдачного, 25, Поділ",
    addressEN: "25 Sahaidachnoho St, Podil",
    descUA: "Затишна студія з сучасним дизайном. Повністю мебльована, техніка, швидкий інтернет. 5 хвилин до метро Контрактова площа. Ідеально для одного або пари.",
    descEN: "Cozy studio with modern design. Fully furnished, appliances, high-speed internet. 5 minutes to Kontraktova Square metro. Ideal for one person or a couple.",
    featuresUA: ["Мебльована", "Техніка", "Інтернет", "Біля метро", "Історичний центр"],
    featuresEN: ["Furnished", "Appliances", "Internet", "Near metro", "Historic center"],
    images: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80",
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80"
    ]
  },
  {
    id: 5,
    type: "commercial",
    status: "sale",
    price: 280000,
    priceUAH: 11480000,
    rooms: 0,
    area: 145,
    floor: "1",
    district: "Shevchenkivskyi",
    districtUA: "Шевченківський",
    titleUA: "Комерційне приміщення на першій лінії",
    titleEN: "Commercial premises on the first line",
    addressUA: "вул. Велика Васильківська, 72",
    addressEN: "72 Velyka Vasylkivska St",
    descUA: "Приміщення під магазин, офіс або кафе. Висока прохідність, вітринні вікна, окремий вхід. Готове до використання, можна з орендарями.",
    descEN: "Premises for a shop, office or cafe. High foot traffic, display windows, separate entrance. Ready to use, can be sold with tenants.",
    featuresUA: ["Перша лінія", "Вітринні вікна", "Окремий вхід", "Висока прохідність", "З орендарями"],
    featuresEN: ["First line", "Display windows", "Separate entrance", "High traffic", "With tenants"],
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80"
    ]
  },
  {
    id: 6,
    type: "land",
    status: "sale",
    price: 95000,
    priceUAH: 3895000,
    rooms: 0,
    area: 1200,
    floor: "—",
    district: "Kyiv region",
    districtUA: "Київська область",
    titleUA: "Земельна ділянка під будівництво",
    titleEN: "Land plot for construction",
    addressUA: "с. Хотів, Києво-Святошинський р-н",
    addressEN: "Khotiv village, Kyiv-Sviatoshynskyi district",
    descUA: "Ділянка 12 соток під індивідуальне будівництво. Рівна, комунікації по межі (газ, електрика, вода). Тиха локація, 20 хвилин до Києва.",
    descEN: "12-are plot for individual construction. Flat, utilities on the border (gas, electricity, water). Quiet location, 20 minutes to Kyiv.",
    featuresUA: ["12 соток", "Під будівництво", "Комунікації", "Рівна ділянка", "20 хв до Києва"],
    featuresEN: ["12 ares", "For construction", "Utilities", "Flat plot", "20 min to Kyiv"],
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80"
    ]
  },
  {
    id: 7,
    type: "apartment",
    status: "sale",
    price: 142000,
    priceUAH: 5820000,
    rooms: 2,
    area: 58,
    floor: "5/9",
    district: "Obolon",
    districtUA: "Оболонь",
    titleUA: "Квартира з ремонтом біля метро",
    titleEN: "Renovated apartment near the metro",
    addressUA: "пр. Оболонський, 16",
    addressEN: "16 Obolonskyi Ave",
    descUA: "Двокімнатна квартира з якісним ремонтом. Кухня 12 м², балкон засклений. 7 хвилин пішки до метро Оболонь. Розвинена інфраструктура.",
    descEN: "Two-room apartment with quality renovation. 12 m² kitchen, glazed balcony. 7 minutes walk to Obolon metro. Developed infrastructure.",
    featuresUA: ["Якісний ремонт", "Біля метро", "Засклений балкон", "Кухня 12 м²"],
    featuresEN: ["Quality renovation", "Near metro", "Glazed balcony", "12 m² kitchen"],
    images: [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-61dc36dc4382?w=800&q=80",
      "https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=800&q=80"
    ]
  },
  {
    id: 8,
    type: "house",
    status: "rent",
    price: 2200,
    priceUAH: 90000,
    rooms: 4,
    area: 180,
    floor: "2",
    district: "Pechersk",
    districtUA: "Печерськ",
    titleUA: "Таунхаус у закритому комплексі",
    titleEN: "Townhouse in a gated complex",
    addressUA: "вул. Кіквідзе, 41, Печерськ",
    addressEN: "41 Kikvidze St, Pechersk",
    descUA: "Сучасний таунхаус на 2 поверхи. 4 спальні, 3 санвузли, тераса, місце для авто. Закрита територія з охороною та дитячим майданчиком.",
    descEN: "Modern two-storey townhouse. 4 bedrooms, 3 bathrooms, terrace, parking space. Gated territory with security and playground.",
    featuresUA: ["4 спальні", "Тераса", "Охорона", "Дитячий майданчик", "Паркомісце"],
    featuresEN: ["4 bedrooms", "Terrace", "Security", "Playground", "Parking space"],
    images: [
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80"
    ]
  },
  {
    id: 9,
    type: "apartment",
    status: "sale",
    price: 98000,
    priceUAH: 4018000,
    rooms: 1,
    area: 38,
    floor: "3/5",
    district: "Solomyanskyi",
    districtUA: "Солом'янський",
    titleUA: "Компактна квартира після ремонту",
    titleEN: "Compact renovated apartment",
    addressUA: "вул. Урицького, 8",
    addressEN: "8 Urytskoho St",
    descUA: "Однокімнатна квартира з новим ремонтом. Меблі та техніка залишаються. Тихий двір, поруч школа та магазини. Відмінний варіант для першої квартири.",
    descEN: "One-room apartment with new renovation. Furniture and appliances stay. Quiet courtyard, school and shops nearby. Excellent option for a first apartment.",
    featuresUA: ["Новий ремонт", "Меблі", "Техніка", "Тихий двір"],
    featuresEN: ["New renovation", "Furniture", "Appliances", "Quiet courtyard"],
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"
    ]
  },
  {
    id: 10,
    type: "commercial",
    status: "rent",
    price: 1800,
    priceUAH: 74000,
    rooms: 0,
    area: 95,
    floor: "2",
    district: "Shevchenkivskyi",
    districtUA: "Шевченківський",
    titleUA: "Офісне приміщення в бізнес-центрі",
    titleEN: "Office space in a business center",
    addressUA: "вул. Жилянська, 48",
    addressEN: "48 Zhylianska St",
    descUA: "Сучасний офіс open-space + 2 кабінети. Кондиціонер, інтернет, охорона 24/7. Паркінг для співробітників. Готовий до в'їзду.",
    descEN: "Modern open-space office + 2 rooms. Air conditioning, internet, 24/7 security. Parking for employees. Ready to move in.",
    featuresUA: ["Open-space", "2 кабінети", "Кондиціонер", "Охорона 24/7", "Паркінг"],
    featuresEN: ["Open-space", "2 rooms", "Air conditioning", "24/7 security", "Parking"],
    images: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80"
    ]
  },
  {
    id: 11,
    type: "house",
    status: "sale",
    price: 620000,
    priceUAH: 25420000,
    rooms: 6,
    area: 350,
    floor: "2",
    district: "Kyiv region",
    districtUA: "Київська область",
    titleUA: "Елітний котедж з басейном",
    titleEN: "Elite cottage with swimming pool",
    addressUA: "с. Козин, Обухівський р-н",
    addressEN: "Kozyn village, Obukhivskyi district",
    descUA: "Розкішний котедж на ділянці 25 соток. Басейн, сауна, гараж на 3 авто, ландшафтний дизайн. Повна автономність: генератор, свердловина, септик.",
    descEN: "Luxury cottage on a 25-are plot. Swimming pool, sauna, garage for 3 cars, landscape design. Full autonomy: generator, well, septic system.",
    featuresUA: ["Басейн", "Сауна", "25 соток", "Гараж на 3 авто", "Генератор", "Ландшафтний дизайн"],
    featuresEN: ["Swimming pool", "Sauna", "25 ares", "Garage for 3 cars", "Generator", "Landscape design"],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80"
    ]
  },
  {
    id: 12,
    type: "apartment",
    status: "rent",
    price: 1200,
    priceUAH: 49000,
    rooms: 3,
    area: 85,
    floor: "9/16",
    district: "Dniprovskyi",
    districtUA: "Дніпровський",
    titleUA: "Трикімнатна квартира з видом на Дніпро",
    titleEN: "Three-room apartment with Dnipro view",
    addressUA: "вул. Раїси Окіпної, 4",
    addressEN: "4 Raisa Okipna St",
    descUA: "Простора квартира з чудовим видом на річку. Дві спальні + вітальня, балкон. Мебльована, техніка. Поруч парк та ТРЦ.",
    descEN: "Spacious apartment with a beautiful river view. Two bedrooms + living room, balcony. Furnished, appliances. Park and shopping mall nearby.",
    featuresUA: ["Вид на Дніпро", "Мебльована", "Балкон", "Поруч парк", "ТРЦ"],
    featuresEN: ["Dnipro view", "Furnished", "Balcony", "Near park", "Shopping mall"],
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&q=80"
    ]
  }
];

// Apply translations
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lumina_lang', lang);
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  // Update lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Re-render dynamic content if needed
  if (typeof renderCatalog === 'function') renderCatalog();
  if (typeof renderFeatured === 'function') renderFeatured();
  if (typeof renderPropertyDetail === 'function') renderPropertyDetail();
}

// Format price
function formatPrice(prop) {
  const t = translations[currentLang];
  if (prop.status === 'rent') {
    if (currentLang === 'ua') {
      return `${prop.priceUAH.toLocaleString('uk-UA')} ${t.uah}${t.month}`;
    }
    return `$${prop.price.toLocaleString('en-US')}${t.month}`;
  }
  if (currentLang === 'ua') {
    return `${prop.priceUAH.toLocaleString('uk-UA')} ${t.uah}`;
  }
  return `$${prop.price.toLocaleString('en-US')}`;
}

// Create property card HTML
function createPropertyCard(prop) {
  const t = translations[currentLang];
  const title = currentLang === 'ua' ? prop.titleUA : prop.titleEN;
  const address = currentLang === 'ua' ? prop.addressUA : prop.addressEN;
  const badgeClass = prop.status === 'sale' ? 'sale' : 'rent';
  const badgeText = prop.status === 'sale' ? t.sale : t.rent;
  const roomsText = prop.rooms > 0 ? `${prop.rooms} ${t.rooms}` : '—';

  return `
    <a href="properties/property-${prop.id}.html" class="property-card" data-id="${prop.id}" data-type="${prop.type}" data-price="${prop.price}" data-rooms="${prop.rooms}" data-district="${prop.district}">
      <div class="img-wrap">
        <img src="${prop.images[0]}" alt="${title}" loading="lazy">
        <span class="badge ${badgeClass}">${badgeText}</span>
      </div>
      <div class="content">
        <div class="price">${formatPrice(prop)}</div>
        <div class="title">${title}</div>
        <div class="location">📍 ${address}</div>
        <div class="property-meta">
          <span>${roomsText}</span>
          <span>${prop.area} ${t.area}</span>
          <span>${prop.floor} ${prop.type !== 'land' ? t.floor : ''}</span>
        </div>
      </div>
    </a>
  `;
}

// Featured on homepage
function renderFeatured() {
  const container = document.getElementById('featured-grid');
  if (!container) return;
  const featured = properties.slice(0, 6);
  container.innerHTML = featured.map(createPropertyCard).join('');
}

// Catalog filters
function renderCatalog() {
  const container = document.getElementById('catalog-grid');
  const countEl = document.getElementById('results-count');
  const noResults = document.getElementById('no-results');
  if (!container) return;

  const search = (document.getElementById('filter-search')?.value || '').toLowerCase();
  const type = document.getElementById('filter-type')?.value || '';
  const priceMax = parseInt(document.getElementById('filter-price')?.value) || Infinity;
  const rooms = document.getElementById('filter-rooms')?.value || '';
  const district = document.getElementById('filter-district')?.value || '';

  const filtered = properties.filter(p => {
    const title = (currentLang === 'ua' ? p.titleUA : p.titleEN).toLowerCase();
    const address = (currentLang === 'ua' ? p.addressUA : p.addressEN).toLowerCase();
    const matchSearch = !search || title.includes(search) || address.includes(search);
    const matchType = !type || p.type === type;
    const matchPrice = p.price <= priceMax;
    const matchRooms = !rooms || p.rooms === parseInt(rooms);
    const matchDistrict = !district || p.district === district;
    return matchSearch && matchType && matchPrice && matchRooms && matchDistrict;
  });

  container.innerHTML = filtered.map(createPropertyCard).join('');
  
  if (countEl) {
    countEl.textContent = `${translations[currentLang].results} ${filtered.length}`;
  }
  if (noResults) {
    noResults.classList.toggle('hidden', filtered.length > 0);
  }
}

function resetFilters() {
  const search = document.getElementById('filter-search');
  const type = document.getElementById('filter-type');
  const price = document.getElementById('filter-price');
  const rooms = document.getElementById('filter-rooms');
  const district = document.getElementById('filter-district');
  if (search) search.value = '';
  if (type) type.value = '';
  if (price) price.value = '';
  if (rooms) rooms.value = '';
  if (district) district.value = '';
  renderCatalog();
}

// Property detail page
function renderPropertyDetail() {
  const container = document.getElementById('property-detail');
  if (!container) return;

  const id = parseInt(container.dataset.id);
  const prop = properties.find(p => p.id === id);
  if (!prop) {
    container.innerHTML = '<p>Property not found</p>';
    return;
  }

  const t = translations[currentLang];
  const title = currentLang === 'ua' ? prop.titleUA : prop.titleEN;
  const address = currentLang === 'ua' ? prop.addressUA : prop.addressEN;
  const desc = currentLang === 'ua' ? prop.descUA : prop.descEN;
  const features = currentLang === 'ua' ? prop.featuresUA : prop.featuresEN;
  const badgeClass = prop.status === 'sale' ? 'sale' : 'rent';
  const badgeText = prop.status === 'sale' ? t.sale : t.rent;

  container.innerHTML = `
    <a href="../catalog.html" class="back-link" data-i18n="back_to_catalog">${t.back_to_catalog}</a>
    
    <div class="gallery">
      <div class="gallery-main" onclick="openLightbox('${prop.images[0]}')">
        <img src="${prop.images[0]}" alt="${title}">
      </div>
      <div class="gallery-side">
        <div class="thumb" onclick="openLightbox('${prop.images[1]}')">
          <img src="${prop.images[1]}" alt="">
        </div>
        <div class="thumb" onclick="openLightbox('${prop.images[2]}')">
          <img src="${prop.images[2]}" alt="">
        </div>
      </div>
    </div>

    <div class="detail-header">
      <div>
        <span class="badge ${badgeClass}" style="position:static;display:inline-block;margin-bottom:8px;">${badgeText}</span>
        <h1>${title}</h1>
        <div class="location" style="color:var(--text-muted);">📍 ${address}</div>
      </div>
      <div class="detail-price">${formatPrice(prop)}</div>
    </div>

    <div class="detail-meta">
      ${prop.rooms > 0 ? `<div class="detail-meta-item"><div class="value">${prop.rooms}</div><div class="label">${t.rooms}</div></div>` : ''}
      <div class="detail-meta-item"><div class="value">${prop.area}</div><div class="label">${t.area}</div></div>
      ${prop.type !== 'land' ? `<div class="detail-meta-item"><div class="value">${prop.floor}</div><div class="label">${t.floor}</div></div>` : ''}
      <div class="detail-meta-item"><div class="value">${currentLang === 'ua' ? prop.districtUA : prop.district}</div><div class="label">${t.filter_district}</div></div>
    </div>

    <div class="detail-content">
      <div class="detail-desc">
        <h3 data-i18n="description">${t.description}</h3>
        <p>${desc}</p>
        <h3 data-i18n="features" style="margin-top:28px;">${t.features}</h3>
        <ul class="features-list">
          ${features.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </div>

      <div class="contact-card">
        <h3 data-i18n="contact_agent">${t.contact_agent}</h3>
        <div class="agent">
          <div class="agent-avatar">VK</div>
          <div class="agent-info">
            <div class="name">Valeria Kovalenko</div>
            <div class="role">Senior Agent</div>
          </div>
        </div>
        <form onsubmit="handleFormSubmit(event)">
          <div class="form-group">
            <label data-i18n="your_name">${t.your_name}</label>
            <input type="text" required name="name">
          </div>
          <div class="form-group">
            <label data-i18n="your_phone">${t.your_phone}</label>
            <input type="tel" required name="phone">
          </div>
          <div class="form-group">
            <label data-i18n="your_message">${t.your_message}</label>
            <textarea name="message" rows="3"></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;" data-i18n="send">${t.send}</button>
        </form>
      </div>
    </div>
  `;
}

// Lightbox
function openLightbox(src) {
  let lb = document.getElementById('lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.className = 'lightbox';
    lb.innerHTML = `<button class="lightbox-close" onclick="closeLightbox()">×</button><img src="" alt="">`;
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
    document.body.appendChild(lb);
  }
  lb.querySelector('img').src = src;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) {
    lb.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Form handler
function handleFormSubmit(e) {
  e.preventDefault();
  alert(translations[currentLang].form_success);
  e.target.reset();
}

// Mobile menu
function toggleMenu() {
  document.querySelector('.nav')?.classList.toggle('open');
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);

  // Lang switchers
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Filters
  ['filter-search', 'filter-type', 'filter-price', 'filter-rooms', 'filter-district'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', renderCatalog);
      el.addEventListener('change', renderCatalog);
    }
  });

  const resetBtn = document.getElementById('filter-reset');
  if (resetBtn) resetBtn.addEventListener('click', resetFilters);

  renderFeatured();
  renderCatalog();
  renderPropertyDetail();
});