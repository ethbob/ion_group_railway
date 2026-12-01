export type Language = "en" | "ru"

export type Copy = {
  nav: {
    services: string
    cases: string
    process: string
    faq: string
    contact: string
  }
  cta: { book: string }
  hero: { line1: string; line2: string; lead: string }
  stats: { projects: string; raised: string; community: string }
  services: {
    line1: string
    line2: string
    sub: string
    items: { title: string; desc: string }[]
  }
  cases: {
    title: string
    items: { name: string; meta: string; result: string; caption: string; href: string }[]
  }
  band: { line1: string; line2: string }
  process: {
    line1: string
    line2: string
    items: { title: string; desc: string }[]
  }
  faq: { title: string; items: { q: string; a: string }[] }
  pricing: { title: string; body: string; telegram: string; audit: string }
  contact: { title: string; body: string; manager: string; channel: string }
  footer: { copy: string; terms: string }
  a11y: {
    stats: string
    slogan: string
    language: string
    menu: string
    close: string
    navPrimary: string
    navMenu: string
  }
}

export const CALENDLY = "https://calendly.com/limonprog/30min"
export const TELEGRAM_MANAGER = "https://t.me/ion_contact"
export const TELEGRAM_CHANNEL = "https://t.me/iongroup_agency"

const caseLinks = {
  patoshi: "https://t.me/patoshi_community",
  jamfi: "https://x.com/JamiiFinance",
  moviton: "https://x.com/MovitOn_P2P",
  ton: "https://t.me/tonloading",
  avan: "https://t.me/avanchange",
}

export const translations: Record<Language, Copy> = {
  en: {
    nav: {
      services: "Services",
      cases: "Cases",
      process: "Process",
      faq: "FAQ",
      contact: "Contact",
    },
    cta: { book: "Book a call" },
    hero: {
      line1: "We don't make noise.",
      line2: "We build socials.",
      lead: "ION GROUP works with Web3 projects that need professional content, live community and real results.",
    },
    stats: { projects: "Projects", raised: "Raised", community: "Community" },
    services: {
      line1: "Three services.",
      line2: "One goal.",
      sub: "With proper analysis you get exactly what your project needs to grow.",
      items: [
        {
          title: "SMM Strategy",
          desc: "Content-plan, Tone of voice, Narrative, Positioning in X, TG, Instagram, Discord",
        },
        {
          title: "Content",
          desc: "Copy, visuals, threads, articles — everything a project needs",
        },
        {
          title: "Community",
          desc: "Building and moderation of a living and loyal community",
        },
      ],
    },
    cases: {
      title: "Results speak.",
      items: [
        {
          name: "Patoshi",
          meta: "Mini-app · 2024",
          result: "+60K",
          caption: "followers in 60 days",
          href: caseLinks.patoshi,
        },
        {
          name: "JamFi",
          meta: "DeFi · 2025",
          result: "$600,000",
          caption: "raised during presale",
          href: caseLinks.jamfi,
        },
        {
          name: "MovitOn",
          meta: "DeFi · 2025",
          result: "Invite to Token2049",
          caption: "Starting from 0 followers",
          href: caseLinks.moviton,
        },
        {
          name: "Ton Loading",
          meta: "Influencer · 2026",
          result: "Top-3 Telegram channel",
          caption: "about TON ecosystem and gifts",
          href: caseLinks.ton,
        },
        {
          name: "AvanChange",
          meta: "Crypto exchanger",
          result: "50K+",
          caption: "subscribers",
          href: caseLinks.avan,
        },
      ],
    },
    band: { line1: "We don't make noise.", line2: "We build socials." },
    process: {
      line1: "Thoughtful planning.",
      line2: "Clear delivery.",
      items: [
        { title: "Audit", desc: "We analyze the project, market and competitors. Just cold facts." },
        {
          title: "Strategy",
          desc: "We build the narrative, tone of voice and content plan around the project's goals.",
        },
        {
          title: "Execute",
          desc: "We create and publish content, grow the following, engage with the community and other projects.",
        },
        {
          title: "Report",
          desc: "Reports as in your package. Numbers and analysis, no slide theatre.",
        },
      ],
    },
    faq: {
      title: "Common questions.",
      items: [
        {
          q: "Who do we work with?",
          a: "Crypto, Web3 and iGaming teams, and crypto exchangers that already have a product. If the fit is wrong, we say so on the first pass.",
        },
        {
          q: "How long does it take to see results?",
          a: "First report in the first month, as in your package. We don't promise a follower count. We ship consistent, on-brand content and honest numbers.",
        },
        {
          q: "What's the minimum engagement?",
          a: "One month, unless the order form says otherwise.",
        },
        {
          q: "How do we start?",
          a: "Message the manager. We send a free written audit in 2–3 days. A 30-minute call is optional after that. Once we start, the first content plan arrives within 5 business days.",
        },
      ],
    },
    pricing: {
      title: "Packages from $500/month.",
      body: "For detailed pricing, message us on Telegram.",
      telegram: "Message us on Telegram",
      audit:
        "Free audit. We review your accounts and a few competitors in your segment, then send written findings in 2–3 days. You'll get the gaps, the first fixes, and a clear next step. No call, no obligation. Message the manager to start.",
    },
    contact: {
      title: "Start here.",
      body: "For a conversation, message the manager. For updates and who we are, follow the channel. We reply within 24 hours.",
      manager: "Message the manager",
      channel: "ION GROUP on Telegram",
    },
    footer: { copy: "© 2026 ION GROUP", terms: "Terms of Service" },
    a11y: {
      stats: "Stats",
      slogan: "Slogan",
      language: "Language",
      menu: "Menu",
      close: "Close",
      navPrimary: "Primary",
      navMenu: "Sections",
    },
  },
  ru: {
    nav: {
      services: "Услуги",
      cases: "Кейсы",
      process: "Процесс",
      faq: "FAQ",
      contact: "Контакт",
    },
    cta: { book: "Забронировать звонок" },
    hero: {
      line1: "Мы не создаём шум.",
      line2: "Мы строим соцсети.",
      lead: "ION GROUP работает с Web3 проектами, которым нужен профессиональный контент, живое комьюнити и реальные результаты.",
    },
    stats: { projects: "Проекты", raised: "Привлечено", community: "Комьюнити" },
    services: {
      line1: "Три услуги.",
      line2: "Одна цель.",
      sub: "При грамотном анализе вы получаете именно то, что нужно вашему проекту для роста.",
      items: [
        {
          title: "SMM Стратегия",
          desc: "Контент-план, Tone of voice, Нарратив, Позиционирование в X, TG, Instagram, Discord",
        },
        {
          title: "Контент",
          desc: "Копирайт, визуалы, треды, статьи — всё, что нужно проекту",
        },
        {
          title: "Комьюнити",
          desc: "Построение и модерация живого и лояльного комьюнити",
        },
      ],
    },
    cases: {
      title: "Результаты говорят сами.",
      items: [
        {
          name: "Patoshi",
          meta: "Mini-app · 2024",
          result: "+60K",
          caption: "подписчиков за 60 дней",
          href: caseLinks.patoshi,
        },
        {
          name: "JamFi",
          meta: "DeFi · 2025",
          result: "$600,000",
          caption: "привлечено при presale",
          href: caseLinks.jamfi,
        },
        {
          name: "MovitOn",
          meta: "DeFi · 2025",
          result: "Приглашение на Token2049",
          caption: "Начиная с 0 подписчиков",
          href: caseLinks.moviton,
        },
        {
          name: "Ton Loading",
          meta: "Инфлюенсер · 2026",
          result: "Топ-3 Telegram-канал",
          caption: "про экосистему TON и подарки",
          href: caseLinks.ton,
        },
        {
          name: "AvanChange",
          // No approved Russian label for "Crypto exchanger", and no year. Omit the meta line.
          meta: "",
          result: "50K+",
          caption: "более 50 тыс. подписчиков",
          href: caseLinks.avan,
        },
      ],
    },
    band: { line1: "Мы не создаём шум.", line2: "Мы строим соцсети." },
    process: {
      line1: "Продуманное планирование.",
      line2: "Даёт результат.",
      items: [
        { title: "Аудит", desc: "Анализируем проект, рынок и конкурентов. Только холодные факты." },
        {
          title: "Стратегия",
          desc: "Строим нарратив, tone of voice и контент-план под цели проекта.",
        },
        {
          title: "Исполнение",
          desc: "Создаём и публикуем контент, растим аудиторию, взаимодействуем с комьюнити и другими проектами.",
        },
        {
          title: "Отчёт",
          desc: "Отчёты — как в пакете. Цифры и разбор, без презентаций.",
        },
      ],
    },
    faq: {
      title: "Частые вопросы.",
      items: [
        {
          q: "С кем вы работаете?",
          a: "С Crypto, Web3 и iGaming-командами и с криптообменниками, у которых уже есть продукт. Если мы не подходим, скажем это на первом разборе.",
        },
        {
          q: "Сколько времени нужно для результатов?",
          a: "Первый отчёт в первый месяц, как в пакете. Число подписчиков не обещаем. Даём регулярный контент в тоне проекта и честные цифры.",
        },
        {
          q: "Какой минимальный контракт?",
          a: "Один месяц, если в заявке не указано иное.",
        },
        {
          q: "Как начать?",
          a: "Напишите менеджеру. За 2–3 дня пришлём бесплатный письменный разбор. Созвон на 30 минут по желанию, после разбора. После старта первый контент-план пришлём в течение 5 рабочих дней.",
        },
      ],
    },
    pricing: {
      title: "Пакеты от $500 в месяц.",
      body: "Подробную цену расскажем в Telegram.",
      telegram: "Написать в Telegram",
      audit:
        "Бесплатный разбор. Смотрим ваши аккаунты и нескольких конкурентов в сегменте и за 2–3 дня присылаем выводы письменно: пробелы, первые правки, следующий шаг. Без созвона и без обязательств. Чтобы начать, напишите менеджеру.",
    },
    contact: {
      title: "С чего начать.",
      body: "Чтобы обсудить задачу, напишите менеджеру. Канал — описание агентства и новости. Отвечаем в течение 24 часов.",
      manager: "Написать менеджеру",
      channel: "Канал ION GROUP",
    },
    footer: { copy: "© 2026 ION GROUP", terms: "Terms of Service" },
    a11y: {
      stats: "Статистика",
      slogan: "Слоган",
      language: "Язык",
      menu: "Меню",
      close: "Закрыть",
      navPrimary: "Основная навигация",
      navMenu: "Разделы",
    },
  },
}
