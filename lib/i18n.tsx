"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "ua" | "es";
const IDX: Record<Lang, number> = { en: 0, ua: 1, es: 2 };

/** [English, Ukrainian, Spanish]; "\n" is a line break, "{n}" is a number. */
const D: Record<string, [string, string, string]> = {
  // navigation + hero
  'tab.home': ['HOME', 'ГОЛОВНА', 'INICIO'],
  'tab.projects': ['PROJECTS', 'ПРОЄКТИ', 'PROYECTOS'],
  'tab.about': ['ABOUT', 'ПРО МЕНЕ', 'SOBRE MÍ'],
  'tab.contact': ['CONTACT', 'КОНТАКТИ', 'CONTACTO'],
  'name.1': ['ALLA', 'АЛЛА', 'ALLA'],
  'name.2': ['KULYKOVA', 'КУЛИКОВА', 'KULYKOVA'],
  'footer.copy': ['© 2026 Alla Kulykova', '© 2026 Алла Куликова', '© 2026 Alla Kulykova'],
  'hero.role': ['UX/UI DESIGNER', 'UX/UI ДИЗАЙНЕРКА', 'DISEÑADORA UX/UI'],
  'hero.lead': [
    'I design user-friendly and visually distinctive interfaces for businesses and product teams — easy to use and easy to recognise.',
    'Проєктую зручні та візуально виразні інтерфейси для бізнесу й продуктових команд — щоб ними було легко користуватися і легко впізнати серед інших.',
    'Diseño interfaces fáciles de usar y visualmente distintivas para empresas y equipos de producto: sencillas de usar y fáciles de reconocer.',
  ],
  'hero.email': ['Email me', 'Написати мені', 'Escríbeme'],
  'hero.projects': ['Projects', 'Проєкти', 'Proyectos'],
  'hero.basedIn': ['BASED IN', 'ПРОЖИВАЮ В', 'VIVO EN'],
  'hero.spain': ['Spain', 'Іспанії', 'España'],
  'hero.languages': ['LANGUAGES', 'МОВИ', 'IDIOMAS'],
  'hero.badge': ['OPEN TO\nJUNIOR ROLES', 'ГОТОВА ДО\nJUNIOR-РОЛЕЙ', 'ABIERTA A\nPUESTOS JUNIOR'],
  // my path
  'path.eyebrow': ['MY PATH', 'МІЙ ШЛЯХ', 'MI CAMINO'],
  'path.l1': ['HOW I GOT', 'ЯК Я ПРИЙШЛА', 'ASÍ LLEGUÉ'],
  'path.l2a': ['INTO ', 'В ', 'AL '],
  'path.l2b': ['DESIGN', 'ДИЗАЙН', 'DISEÑO'],
  'path.text': [
    'I got into design after moving to Spain. In April 2026 I completed the UX/UI Design course at GoIT: 292 hours of web design, mobile app design and service design. I also finished the AI Web Designer mini-course on AI tools for web development.',
    'Я прийшла в дизайн після переїзду до Іспанії. У квітні 2026 року я закінчила курс UX/UI Design у GoIT: 292 години веб-дизайну, дизайну мобільних застосунків і сервіс-дизайну. Також пройшла міні-курс AI Web Designer про AI-інструменти для веб-розробки.',
    'Llegué al diseño después de mudarme a España. En abril de 2026 terminé el curso UX/UI Design de GoIT: 292 horas de diseño web, de apps móviles y de servicios. También hice el minicurso AI Web Designer sobre herramientas de IA para el desarrollo web.',
  ],
  'path.cert': ['GoIT · UX/UI Design · 15.04.2026', 'GoIT · UX/UI Design · 15.04.2026', 'GoIT · UX/UI Design · 15.04.2026'],
  'path.cert2': ['AI Web Designer · mini-course', 'AI Web Designer · міні-курс', 'AI Web Designer · minicurso'],
  'path.cert2Alt': ['Certificate: AI Web Designer mini-course, Alla Kulykova', 'Сертифікат: міні-курс AI Web Designer, Алла Куликова', 'Certificado: minicurso AI Web Designer, Alla Kulykova'],
  'path.certLink': ['View certificate ↗', 'Переглянути сертифікат ↗', 'Ver certificado ↗'],
  'path.certAlt': ['GoIT certificate: UX/UI Design course, Alla Kulykova', 'Сертифікат GoIT: курс UX/UI Design, Алла Куликова', 'Certificado de GoIT: curso UX/UI Design, Alla Kulykova'],
  'path.note': [
    'All projects here are study\nand concept work.',
    'Усі проєкти тут — навчальні\nта концептуальні.',
    'Todos los proyectos son\ntrabajos de estudio y conceptuales.',
  ],
  'path.noteM': [
    'All projects here are study and concept work.',
    'Усі проєкти тут — навчальні та концептуальні.',
    'Todos los proyectos son de estudio y conceptuales.',
  ],
  // projects
  'proj.eyebrow': ['SELECTED PROJECTS', 'ОБРАНІ ПРОЄКТИ', 'PROYECTOS DESTACADOS'],
  'proj.title': ['SELECTED PROJECTS', 'ОБРАНІ ПРОЄКТИ', 'PROYECTOS'],
  'proj.titleM': ['SELECTED\nPROJECTS', 'ОБРАНІ\nПРОЄКТИ', 'PROYECTOS\nDESTACADOS'],
  'proj.lead': [
    'Five projects — two mobile apps and three websites. Each opens a short case: concept, research or goal, key decisions and final screens.',
    'П’ять проєктів — два мобільні застосунки та три вебсайти. Кожен відкриває короткий кейс: концепція, дослідження або мета, ключові рішення та фінальні екрани.',
    'Cinco proyectos: dos apps móviles y tres sitios web. Cada uno abre un caso breve: concepto, investigación u objetivo, decisiones clave y pantallas finales.',
  ],
  'proj.leadM': [
    'Five projects — two mobile apps and three websites. Each opens a short case.',
    'П’ять проєктів — два мобільні застосунки та три вебсайти. Кожен відкриває короткий кейс.',
    'Cinco proyectos: dos apps móviles y tres sitios web. Cada uno abre un caso breve.',
  ],
  'filter.all': ['ALL · 5', 'УСІ · 5', 'TODOS · 5'],
  'filter.web': ['WEB · 3', 'ВЕБ · 3', 'WEB · 3'],
  'filter.mobile': ['MOBILE · 2', 'МОБІЛЬНІ · 2', 'MÓVIL · 2'],
  'filter.ux': ['UX RESEARCH · 1', 'UX-РЕСЕРЧ · 1', 'UX · 1'],
  'kind.app': ['Mobile app', 'Мобільний застосунок', 'App móvil'],
  'kind.web': ['Website', 'Вебсайт', 'Sitio web'],
  'badge.concept': ['CONCEPT', 'КОНЦЕПТ', 'CONCEPTO'],
  'badge.study': ['STUDY PROJECT', 'НАВЧАЛЬНИЙ ПРОЄКТ', 'PROYECTO DE ESTUDIO'],
  'badge.research': ['UX RESEARCH + UI', 'UX-ДОСЛІДЖЕННЯ + UI', 'INVESTIGACIÓN UX + UI'],
  'p1.text': [
    'A mobile assistant that keeps receipts in one place, tracks return and warranty terms, and reminds you before they expire.',
    'Мобільний помічник, що зберігає чеки в одному місці, відстежує терміни повернення та гарантії й нагадує, поки вони не закінчилися.',
    'Un asistente móvil que guarda los recibos en un solo lugar, controla los plazos de devolución y garantía y te avisa antes de que caduquen.',
  ],
  'p2.text': [
    'A gastrobar website with expressive visual storytelling — typography, page composition and a strong visual hierarchy.',
    'Вебсайт гастробару з виразним візуальним сторітелінгом — типографіка, композиція сторінок і чітка візуальна ієрархія.',
    'Un sitio web para un gastrobar con una narrativa visual expresiva: tipografía, composición de página y una fuerte jerarquía visual.',
  ],
  'p3.text': [
    'A website built on one visual concept across every page, with a consistent UI system and adaptive layouts.',
    'Вебсайт на одній візуальній концепції для всіх сторінок, з послідовною UI-системою та адаптивними макетами.',
    'Un sitio web construido sobre un único concepto visual en todas las páginas, con un sistema de UI coherente y layouts adaptables.',
  ],
  'p4.text': [
    'A premium website and brand identity for a dental implant clinic — a clear page structure and a calm, trustworthy visual system.',
    'Преміальний вебсайт і айдентика для клініки зубної імплантації — чітка структура сторінок і спокійна візуальна система, якій довіряєш.',
    'Un sitio web premium e identidad de marca para una clínica de implantes dentales: estructura de página clara y un sistema visual sereno y confiable.',
  ],
  'p5.text': [
    'A social reading app with book clubs, shared deadlines and gentle motivation — from persona and competitor analysis to user flow and UI.',
    'Соціальний застосунок для читання з книжковими клубами, спільними дедлайнами та м’якою мотивацією — від персони й аналізу конкурентів до юзер-флоу та UI.',
    'Una app social de lectura con clubes de libros, plazos compartidos y motivación suave: desde la persona y el análisis de competidores hasta el user flow y la UI.',
  ],
  'proj.viewCase': ['View case →', 'Дивитися кейс →', 'Ver caso →'],
  'proj.stickyLabel': ['FULL UX PROCESS', 'ПОВНИЙ UX-ПРОЦЕС', 'PROCESO UX COMPLETO'],
  'proj.stickyText': [
    'PERSONA → COMPETITORS → USER FLOW → UI',
    'ПЕРСОНА → КОНКУРЕНТИ → ЮЗЕР-ФЛОУ → UI',
    'PERSONA → COMPETIDORES → USER FLOW → UI',
  ],
  'proj.swipe': ['swipe →', 'гортайте →', 'desliza →'],
  'proj.all': ['ALL PROJECTS →', 'УСІ ПРОЄКТИ →', 'TODOS LOS PROYECTOS →'],
  // skills
  'skills.eyebrow': ['SKILLS & TOOLS', 'НАВИЧКИ Й ІНСТРУМЕНТИ', 'HABILIDADES Y HERRAMIENTAS'],
  'skills.title': ['WHAT I BRING', 'ЩО Я ПРИНОШУ', 'LO QUE APORTO'],
  'skills.skills': ['SKILLS', 'НАВИЧКИ', 'HABILIDADES'],
  'skills.tools': ['TOOLS', 'ІНСТРУМЕНТИ', 'HERRAMIENTAS'],
  'skill.1': ['UX/UI DESIGN', 'UX/UI ДИЗАЙН', 'DISEÑO UX/UI'],
  'skill.2': ['USER SCENARIOS', 'СЦЕНАРІЇ КОРИСТУВАЧІВ', 'ESCENARIOS DE USUARIO'],
  'skill.3': ['INTERFACE STRUCTURE', 'СТРУКТУРА ІНТЕРФЕЙСУ', 'ESTRUCTURA DE INTERFAZ'],
  'skill.4': ['VISUAL HIERARCHY', 'ВІЗУАЛЬНА ІЄРАРХІЯ', 'JERARQUÍA VISUAL'],
  'skill.5': ['COMPOSITION', 'КОМПОЗИЦІЯ', 'COMPOSICIÓN'],
  'skill.6': ['TYPOGRAPHY', 'ТИПОГРАФІКА', 'TIPOGRAFÍA'],
  'skill.7': ['ADAPTIVE DESIGN', 'АДАПТИВНИЙ ДИЗАЙН', 'DISEÑO ADAPTABLE'],
  'skills.figmaSub': ['DESIGN & PROTOTYPING', 'ДИЗАЙН І ПРОТОТИПИ', 'DISEÑO Y PROTOTIPOS'],
  'skills.aiSub': ['IDEAS & SPEED', 'ІДЕЇ ТА ШВИДКІСТЬ', 'IDEAS Y VELOCIDAD'],
  'skills.noteLabel': ['ALWAYS LEARNING', 'ЗАВЖДИ ВЧУСЬ', 'SIEMPRE APRENDIENDO'],
  'skills.noteText': [
    'Every project in this portfolio is a step in learning UX/UI — from structure to final screens.',
    'Кожен проєкт у цьому портфоліо — крок у вивченні UX/UI: від структури до фінальних екранів.',
    'Cada proyecto de este portfolio es un paso en mi aprendizaje de UX/UI: de la estructura a las pantallas finales.',
  ],
  // contact
  'contact.eyebrow': ['CONTACT', 'КОНТАКТИ', 'CONTACTO'],
  'contact.title': [
    'LET’S TALK\nABOUT YOUR\nPRODUCT\nOR ROLE',
    'ПОГОВОРИМО\nПРО ВАШ\nПРОДУКТ\nАБО РОЛЬ',
    'HABLEMOS\nDE TU\nPRODUCTO\nO PUESTO',
  ],
  'contact.text': [
    'Open to UX/UI roles and freelance projects. Email is the fastest way to reach me.',
    'Відкрита до UX/UI-ролей і фріланс-проєктів. Найшвидше — написати на пошту.',
    'Abierta a puestos UX/UI y proyectos freelance. El email es la forma más rápida de contactarme.',
  ],
  'contact.cvEn': ['Download CV · EN', 'Завантажити CV · EN', 'Descargar CV · EN'],
  'contact.cvEs': ['CV · ES', 'CV · ES', 'CV · ES'],
  'card.to': ['TO: ALLA KULYKOVA', 'ДО: АЛЛА КУЛИКОВА', 'PARA: ALLA KULYKOVA'],
  'card.hello': ['SAY HELLO', 'ПРИВІТ', 'SALUDA'],
  'card.postmark': ['SPAIN\n2026', 'ІСПАНІЯ\n2026', 'ESPAÑA\n2026'],
  'footer.top': ['Back to top ↑', 'Нагору ↑', 'Volver arriba ↑'],
  // added for the design-system site
  'nav.menu': ['Menu', 'Меню', 'Menú'],
  'lang.group': ['Language', 'Мова', 'Idioma'],
  'hero.portraitAlt': ['Portrait of Alla Kulykova', 'Портрет Алли Куликової', 'Retrato de Alla Kulykova'],
  'hero.stamp': ['Open to junior roles', 'Готова до junior-ролей', 'Abierta a puestos junior'],
  'cert.view': ['View certificate', 'Переглянути сертифікат', 'Ver certificado'],
  'filter.all2': ['All', 'Усі', 'Todos'],
  'filter.web2': ['Web', 'Веб', 'Web'],
  'filter.mobile2': ['Mobile', 'Мобільні', 'Móvil'],
  'filter.ux2': ['UX research', 'UX-ресерч', 'UX'],
  'proj.prev': ['Previous project', 'Попередній проєкт', 'Proyecto anterior'],
  'proj.next': ['Next project', 'Наступний проєкт', 'Proyecto siguiente'],
  'filter.group': ['Filter projects', 'Фільтр проєктів', 'Filtrar proyectos'],
  'contact.write': ['Write to me', 'Напишіть мені', 'Escríbeme'],
  'f.name': ['Name', 'Ім’я', 'Nombre'],
  'f.email': ['Your email', 'Ваш email', 'Tu email'],
  'f.message': ['Message', 'Повідомлення', 'Mensaje'],
  'f.hint': ['Up to {n} characters', 'Не більше {n} символів', 'Hasta {n} caracteres'],
  'f.send': ['Send message', 'Надіслати повідомлення', 'Enviar mensaje'],
  'f.sending': ['Sending…', 'Надсилання…', 'Enviando…'],
  'f.reply': ['I reply within one business day', 'Відповідаю протягом одного робочого дня', 'Respondo en un día hábil'],
  'f.ok': [
    'Thank you, I got your message. I’ll reply to your email within one business day.',
    'Дякую, я отримала ваше повідомлення. Відповім на вашу пошту протягом одного робочого дня.',
    'Gracias, he recibido tu mensaje. Responderé a tu email en un día hábil.',
  ],
  'f.fail': [
    'Message not sent. Try again or write to me at',
    'Повідомлення не надіслано. Спробуйте ще раз або напишіть мені на',
    'Mensaje no enviado. Inténtalo de nuevo o escríbeme a',
  ],
  'f.check': ['Check the form', 'Перевірте форму', 'Revisa el formulario'],
  'f.errPrefix': ['Error:', 'Помилка:', 'Error:'],
  'err.nameEmpty': ['Enter your name', 'Введіть ваше ім’я', 'Escribe tu nombre'],
  'err.emailEmpty': ['Enter your email', 'Введіть ваш email', 'Escribe tu email'],
  'err.emailFormat': [
    'Enter your email in the format name@example.com',
    'Введіть email у форматі name@example.com',
    'Escribe tu email con el formato name@example.com',
  ],
  'err.messageEmpty': [
    'Write what you’d like to discuss',
    'Напишіть, що ви хотіли б обговорити',
    'Escribe de qué te gustaría hablar',
  ],
  'err.messageLong': [
    'Message must be {n} characters or fewer',
    'Повідомлення має містити не більше {n} символів',
    'El mensaje debe tener {n} caracteres o menos',
  ],
};

type Ctx = { lang: Lang; setLang: (lang: Lang) => void; t: (key: string, n?: number) => string };
const LangCtx = createContext<Ctx>({ lang: "en", setLang: () => {}, t: (key) => key });

function detect(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "ua" || saved === "es") return saved;
  } catch {
    /* storage may be unavailable */
  }
  const code = (navigator.language || "en").toLowerCase();
  if (code.startsWith("uk")) return "ua";
  if (code.startsWith("es")) return "es";
  return "en";
}

/** Keeps the chosen language. The first render is English, so the server and the client match. */
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState<Lang>("en");
  useEffect(() => {
    set(detect());
    // Cyrillic fonts load on demand. Fetch them now, so the first switch to UA does not flash a fallback font.
    const root = getComputedStyle(document.documentElement);
    for (const name of ["--font-oswald", "--font-manrope-cyrillic"]) {
      const family = root.getPropertyValue(name).trim();
      if (family) void document.fonts.load(`400 1em ${family}`, "Аа").catch(() => {});
    }
  }, []);
  const setLang = useCallback((next: Lang) => {
    set(next);
    try {
      localStorage.setItem("lang", next);
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "ua" ? "uk" : lang;
  }, [lang]);
  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (key, n) => {
        const raw = D[key] ? D[key][IDX[lang]] : key;
        const text = n === undefined ? raw : raw.replace("{n}", String(n));
        // A non-breaking space joins the last two words, so the last line is never one lonely word.
        return text.length > 30 ? text.replace(/ (\S+)$/, "\u00A0$1") : text;
      },
    }),
    [lang, setLang],
  );
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
