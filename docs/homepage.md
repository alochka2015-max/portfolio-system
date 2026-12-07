# Головна сторінка: остаточний опис (ДЗ4)

Макет: [Figma](https://www.figma.com/design/kSgkd0V2G25iTcmoXi2HdR/Alla-Kulykova-%E2%80%94-Portfolio), сторінки «Hero — Notebook» (десктоп 1440) і «Home — Mobile» (390). Там, де цей опис і макет розходяться, діє опис.

## Блоки

| № | Блок | Якір | Задача |
|---|---|---|---|
| 1 | nav | | перехід між блоками |
| 2 | hero | `#home` | хто я і що проєктую |
| 3 | about | `#about` | чому мені вірити |
| 4 | skills | | навички й інструменти |
| 5 | contact | `#contact` | форма |
| 6 | footer | | LinkedIn, Behance |

Блоку робіт поки немає. Якоря `#projects` і порожньої секції під нього немає, інших зайвих якорів теж.

## Посилання

- Behance: `https://www.behance.net/alla-kulykova`
- LinkedIn: `https://www.linkedin.com/in/alla-kulykova-designer/`
- PROJECTS у навігації, кнопка «Projects» у hero і Behance у футері ведуть на Behance.
- Зовнішнє посилання відкривається в новій вкладці з `rel="noopener noreferrer"`.
- PROJECTS не позначається активним.

## Nav

- Від 1024: бічні вкладки HOME, PROJECTS, ABOUT, CONTACT.
- Нижче 1024: ім'я і кнопка меню, меню відкривається поверх сторінки.
- Навігація закріплена на всіх ширинах.
- Активний пункт змінюється під час прокручування.

## Hero

- Від 1280 (`xl`): текст ліворуч, фото по центру, ім'я над фото.
- Нижче 1280 (зокрема 1024, 768, 375): стовпчик.
- Порядок на мобільному: ім'я, фото, текст. Під текстом «Based in», «Languages» і перемикач мови.
- Кнопки: на 768 в один ряд, на 375 одна під одною на всю ширину.
- Від 1024: печатка «Open to junior roles».
- Нижче 1024: замість печатки `Pill` «Open to junior roles». Це виняток із правила «один `Pill` на екран», бо поруч є «UX/UI Designer».

## About

Тексти з Figma:

- Підпис: `02 My path`
- Заголовок: `It all started with a notebook` (слово notebook кольором `accent`)
- Абзац: `I got into design after moving to Spain. While learning Spanish, I wanted to create a workbook for myself — and designing it turned out to be the part I loved most. That's why this portfolio is a notebook too.`
- Позначка: `All projects here are study and concept work.`

Картки-нотатки:

1. Зошит: `Cuaderno de Español`, `Vol. 1 · My own workbook`, рядки `hola — hello`, `libro — book`, `cuaderno — notebook`, `diseño — design`.
2. Нотатка: `Today`, `I design interfaces for web and mobile — from user scenarios to adaptive layouts.`

Від 1024 текст ліворуч, картки праворуч. Нижче 1024 текст, під ним картки одна під одною, наліпки сховано.

## Skills & tools

Тексти з Figma:

- Підпис: `04 Skills & tools`
- Заголовок: `What I bring`
- Група `Skills`: UX/UI Design, User scenarios, Interface structure, Visual hierarchy, Composition, Typography, Adaptive design.
- Група `Tools`: наліпки `Figma` (`Design & prototyping`) і `AI tools` (`Ideas & speed`).
- Нотатка (є лише в десктопному макеті): `Always learning`, `Every project in this portfolio is a step in learning UX/UI — from structure to final screens.`

Груп дві. Нижче 1280 одна колонка. Розкладка від 1280: див. «Відкриті питання».

## Contact

Від 1024 заголовок ліворуч, форма праворуч. Нижче 1024 одна колонка, на 768 і 375 поля й кнопка на всю ширину.

### Тексти

| Місце | Текст |
|---|---|
| Заголовок секції | Write to me |
| Мітки | Name / Your email / Message |
| Підказка під повідомленням | Up to 1000 characters |
| Кнопка | Send message |
| Під кнопкою | I reply within one business day |
| Ім'я порожнє | Enter your name |
| Пошта порожня | Enter your email |
| Пошта неправильна | Enter your email in the format name@example.com |
| Повідомлення порожнє | Write what you'd like to discuss |
| Повідомлення задовге | Message must be 1000 characters or fewer |
| Заголовок зведення | Check the form |
| Під час надсилання | Sending… |
| Успіх | Thank you, I got your message. I'll reply to your email within one business day. |
| Збій | Message not sent. Try again or write to me at alochka2015@gmail.com |

### Поведінка

- Поле лише з пробілів вважається порожнім.
- Зведення помилок містить ті самі тексти помилок як посилання на поля.
- Поле повідомлення не обрізає текст на 1000 символах (без `maxLength`).
- Під час надсилання кнопка неактивна.
- Після успіху форма замінюється подякою.
- Після збою введений текст зберігається. Пошта в тексті збою є посиланням `mailto:`.

### Надсилання

- Лист надсилається через Resend на alochka2015@gmail.com, тільки з серверного коду.
- Ключ: `RESEND_API_KEY` у `.env.local` (файл не потрапляє в Git). Алла вставляє його сама. Для живого сайту ту саму змінну треба додати у Vercel.

## Footer

LinkedIn і Behance. На 375 усе одне під одним, від 768 в один рядок.

## Відстані між секціями

Токен `--spacing-section`, використовується тільки на рівні сторінки. Значення виміряні в макеті як відстань між аркушами сусідніх секцій:

- десктоп: 140px (по 70px зверху і знизу кадру секції);
- мобільний: 32px (по 16px).

## Нові елементи

- У дизайн-системі, з історіями й документацією: поле, багаторядкове поле, зведення помилок.
- У `components/sections/`: картка-нотатка, наліпки, футер.
- Нових кольорів, тіней і значень у квадратних дужках немає.

## Зміни в наявних компонентах

- `Navigation`: вкладки з 1024 замість 768, ім'я поруч із кнопкою меню, зовнішнє посилання в новій вкладці.
- `Button`: з `href` має передавати `target` і `rel`.

## Відкриті питання

- **Тіні.** У Figma тіні мають зошит, нотатка «Today» і наліпки `Figma` та `AI tools`. Поки робимо без тіней.
- **Skills від 1280.** Груп дві, а правило було задане для трьох. У макеті дві колонки: `Skills` ліворуч, `Tools` праворуч.
