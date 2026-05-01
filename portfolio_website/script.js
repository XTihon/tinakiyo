/* ═══════════════════════════════════════════════════════
   KRISTINA KIYO — PORTFOLIO SCRIPT
═══════════════════════════════════════════════════════ */

const translations = {
    ru: {
        nav_about:           'about me',
        nav_focus:           'focus',
        nav_dev:             'development',
        nav_contacts:        'contacts',

        about_eyebrow:       'маркетолог · пленочный фотограф',
        about_greeting:      'Привет, я',
        about_name_em:       'Кристина',
        about_tagline:       'Добро пожаловать в моё цифровое пространство',
        about_desc:          'Я интернет-маркетолог, занимающаяся созданием и развитием брендов в интернете. Меня вдохновляет digital-маркетинг, креативные стратегии и помощь идеям в поиске своей аудитории.',
        about_desc2:         'В свободное время изучаю тренды, осваиваю новые инструменты и нахожу вдохновение в повседневных вещах. Люблю читать и иногда писать — всегда стремлюсь становиться лучше в том, что делаю.',
        about_cta:           'смотреть работы',
        about_photo_caption: '© analog, 2024',

        focus_title:         'focus.',
        focus_desc:          'Я использую маркетинг как объектив — фокусирую внимание аудитории на том, что важно именно вашему бизнесу.',

        // Услуги с метафорой фотооптики
        service_1_aperture:  'f / 1.4',
        service_1_title:     'Точная настройка',
        service_1_sub:       'Реклама',
        service_1_desc:      'Запуск и ведение эффективных рекламных кампаний — от точного попадания в аудиторию до измеримого результата. Настраиваю так, чтобы каждый рубль работал чётко.',

        service_2_aperture:  '18 мм',
        service_2_title:     'Широкий угол',
        service_2_sub:       'Комплексные проекты',
        service_2_desc:      'Ведение маркетинговых проектов под ключ: стратегия, контент, запуск и аналитика. Смотрю на бизнес с самого широкого угла, чтобы не упустить ни одной детали.',

        focus_projects_head: 'избранные проекты',
        project_see:         'смотреть →',

        dev_headline:        'Открою новый взгляд<br>на ваш бизнес',
        dev_sub:             'Как пленочный кадр проявляется в тёмной комнате — так и потенциал бизнеса становится виден, когда смотришь правильным взглядом.',

        contacts_title:      'contacts',
        contacts_ig_label:   'Instagram',
        contacts_email_label:'Email',

        footer_copy:         '© 2024 Kristina Kiyo'
    },

    en: {
        nav_about:           'about me',
        nav_focus:           'focus',
        nav_dev:             'development',
        nav_contacts:        'contacts',

        about_eyebrow:       'marketer · film photographer',
        about_greeting:      'Hey there, I\'m',
        about_name_em:       'Kristina',
        about_tagline:       'Welcome to my digital space',
        about_desc:          'I\'m an internet marketer who enjoys building and growing brands online. I\'m passionate about digital marketing, creative strategies, and helping ideas find their audience.',
        about_desc2:         'In my free time, I like exploring trends, learning new tools, and finding inspiration in everyday things. I also enjoy reading and occasionally writing, always working on becoming better at what I do.',
        about_cta:           'view work',
        about_photo_caption: '© analog, 2024',

        focus_title:         'focus.',
        focus_desc:          'I use marketing like a lens — focusing your audience\'s attention on what matters most to your business.',

        service_1_aperture:  'f / 1.4',
        service_1_title:     'Precise Focus',
        service_1_sub:       'Advertising',
        service_1_desc:      'Launching and managing effective ad campaigns — from pinpoint audience targeting to measurable results. Set up so that every penny works with precision.',

        service_2_aperture:  '18mm',
        service_2_title:     'Wide Angle',
        service_2_sub:       'Full-Cycle Projects',
        service_2_desc:      'End-to-end marketing project management: strategy, content, launch, and analytics. I look at your business from the widest angle, so nothing slips through.',

        focus_projects_head: 'selected projects',
        project_see:         'view →',

        dev_headline:        'A fresh perspective<br>for your business',
        dev_sub:             'Like a film frame developing in a darkroom — your business potential becomes visible when viewed through the right lens.',

        contacts_title:      'contacts',
        contacts_ig_label:   'Instagram',
        contacts_email_label:'Email',

        footer_copy:         '© 2024 Kristina Kiyo'
    }
};

let lang = 'ru';

/* ── Переводы ──────────────────────────────────────── */
function applyTranslations() {
    const t = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (t[key] != null) el.innerHTML = t[key];
    });
    document.documentElement.lang = lang;
}

/* ── Переключатель RU / EN ─────────────────────────── */
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.lang;
        if (target === lang) return;
        lang = target;
        document.querySelectorAll('.lang-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.lang === lang);
        });
        applyTranslations();
        renderProjects();
    });
});

/* ── Проекты из data.js ────────────────────────────── */
function renderProjects() {
    const list = document.getElementById('projects-list');
    if (!list || !window.projectsData) return;

    const t = translations[lang];

    list.innerHTML = projectsData.map(p => {
        const title = p.title?.[lang]       || p.title?.ru       || '';
        const desc  = p.description?.[lang] || p.description?.ru || '';
        const img   = p.image  || '';
        const link  = p.link   || '';

        const arrow = link
            ? `<a href="${link}" target="_blank" rel="noopener"
                  class="project-entry-arrow">↗</a>`
            : `<span class="project-entry-arrow" style="opacity:0" aria-hidden="true">↗</span>`;

        return `
        <div class="project-entry">
            <div class="project-entry-header">
                <span class="project-entry-label">focus · ${title}</span>
                ${arrow}
            </div>
            <div class="project-entry-image">
                <img src="${img}" alt="${title}" loading="lazy">
            </div>
            <div class="project-entry-body">
                <p class="project-entry-text">${desc}</p>
            </div>
        </div>`;
    }).join('');
}

/* ── Эффект проявки (двунаправленный) ─────────────── */
const devSection = document.querySelector('.section-development');

if (devSection) {
    const filmObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            devSection.classList.toggle('revealed', entry.isIntersecting);
        });
    }, { threshold: 0.28 });

    filmObserver.observe(devSection);
}

/* ── Активный пункт навигации ──────────────────────── */
const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
}, { threshold: 0.4 });

['about', 'focus', 'development', 'contacts'].forEach(id => {
    const el = document.getElementById(id);
    if (el) navObserver.observe(el);
});

/* ── Плавный скролл + учёт высоты шапки ───────────────
   scroll-margin-top задан в CSS (var(--nav-h)),
   поэтому стандартный scrollIntoView работает корректно  */
document.querySelectorAll('.nav-link[href^="#"], .scroll-cue[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

/* ── Затемнение nav при скролле ────────────────────── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Интерактивный тёплый градиент (адаптация MeshGradient):
   при движении мыши по секции About свечение следует за курсором ── */
const aboutSection = document.getElementById('about');
const meshBg = aboutSection?.querySelector('.mesh-bg');

if (aboutSection && meshBg) {
    aboutSection.addEventListener('mousemove', e => {
        const r = aboutSection.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width  * 100).toFixed(1);
        const y = ((e.clientY - r.top)  / r.height * 100).toFixed(1);
        meshBg.style.setProperty('--mx', `${x}%`);
        meshBg.style.setProperty('--my', `${y}%`);
    });
    aboutSection.addEventListener('mouseleave', () => {
        meshBg.style.removeProperty('--mx');
        meshBg.style.removeProperty('--my');
    });
}

/* ── Инициализация ─────────────────────────────────── */
applyTranslations();
renderProjects();
