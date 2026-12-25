const portfolio = [
  {
    id: 'route',
    name: 'GeoRouteAI',
    tools: ['React', 'Vite', 'Tailwind CSS'],
    url: 'https://geo-route-2.vercel.app/',
    ka: {
      category: 'მოგზაურობის დაგეგმვა',
      role: 'იდეის ავტორი და დეველოპერი · გუნდური პროექტი',
      intro:
        'მოგზაური აღწერს, სად და როგორ სურს დასვენება, GeoRouteAI კი საქართველოში მოგზაურობის გეგმას დღეების მიხედვით ადგენს.',
      detail:
        'ჩატში გეგმის შეცვლაც შეიძლება. მარშრუტს სპეციალური ალგორითმი ადგენს, რომელიც ითვალისწინებს სამუშაო საათებს, მგზავრობის დროს, ტრანსპორტს, სეზონსა და ბიუჯეტს. ენობრივი მოდელი მომხმარებელთან კომუნიკაციას უზრუნველყოფს. იდეის შესამოწმებლად გუნდმა 150-ზე მეტი ინტერვიუ ჩაატარა.',
      facts: ['64 მიმართულება', '118 წყარო', '6 ენა'],
      slides: [
        'მთავარი გვერდი',
        'მოგზაურობის დაგეგმვა ჩატში',
        'მარშრუტი და ბიუჯეტი',
        'დღის გეგმა და ფასების წყაროები',
      ],
    },
    en: {
      category: 'Travel planning',
      role: 'Initiator and developer · Team project',
      intro:
        'Travelers describe their ideal trip in their own words. GeoRouteAI turns it into a day-by-day itinerary for Georgia.',
      detail:
        'Travelers can adjust the plan in chat. A dedicated planning engine checks opening hours, travel times, transport, season and budget. The language model handles the conversation. Our team conducted over 150 interviews to validate the idea.',
      facts: ['64 destinations', '118 sources', '6 languages'],
      slides: [
        'Home page',
        'Planning a trip in chat',
        'Itinerary and budget',
        'Daily plan and price sources',
      ],
    },
    ru: {
      category: 'Планирование путешествий',
      role: 'Инициатор и разработчик · Командный проект',
      intro:
        'Путешественник описывает желаемую поездку своими словами, а GeoRouteAI составляет маршрут по Грузии на каждый день.',
      detail:
        'План можно менять в чате. Алгоритм учитывает часы работы, время в пути, транспорт, сезон и бюджет. Языковая модель отвечает за диалог с пользователем. Чтобы проверить идею, наша команда провела более 150 интервью.',
      facts: ['64 направления', '118 источников', '6 языков'],
      slides: [
        'Главная страница',
        'Планирование в чате',
        'Маршрут и бюджет',
        'План на день и источники цен',
      ],
    },
  },
  {
    id: 'classroom',
    name: 'Future Classroom',
    tools: ['TypeScript', 'WebAssembly', 'Python', 'C++'],
    url: 'https://future-classroom-y8f2.vercel.app/',
    repo: 'https://github.com/lukabarbaqadze545-debug/Future-Classroom',
    ka: {
      category: 'საგანმანათლებლო პლატფორმა',
      role: 'ინიციატორი და პროექტის ხელმძღვანელი',
      intro:
        'მასწავლებელი იწყებს გაკვეთილს, მოსწავლეები კი კოდით ერთვებიან, ასრულებენ დავალებებს და ეტაპობრივად იღებენ მინიშნებებს.',
      detail:
        'შევქმენი ორენოვანი პლატფორმა მასწავლებლისა და მოსწავლის სამუშაო სივრცეებით. პროგრამირების ლაბორატორიაში სირთულის ოთხ დონეზე განაწილებული 30 ამოცანაა. მოსწავლეებს Python-ის კოდის გაშვება პირდაპირ ბრაუზერში შეუძლიათ. პროექტში ოთხკაციან გუნდს ვხელმძღვანელობ.',
      facts: ['48 გაკვეთილი', '18 საგანი', '6 ლაბორატორია'],
      slides: ['მთავარი გვერდი', 'მასწავლებლის სამუშაო სივრცე', 'პროგრამირების ლაბორატორია'],
    },
    en: {
      category: 'Learning platform',
      role: 'Initiator, technical and organizational lead',
      intro:
        'Teachers start a live lesson. Students join with a code, work through assignments and receive step-by-step hints.',
      detail:
        'I built the bilingual platform with separate teacher and student workspaces. Its programming lab features 30 challenges across four difficulty levels. Students can run Python directly in a sandbox in their browser. I lead the four-person project team.',
      facts: ['48 lessons', '18 subjects', '6 labs'],
      slides: ['Home page', 'Teacher dashboard', 'Programming lab'],
    },
    ru: {
      category: 'Образовательная платформа',
      role: 'Инициатор и руководитель проекта',
      intro:
        'Учитель начинает урок, а ученики подключаются по коду, выполняют задания и получают пошаговые подсказки.',
      detail:
        'Я создал двуязычную платформу с отдельными кабинетами для учителей и учеников. В лаборатории программирования есть 30 задач четырёх уровней сложности. Код на Python можно запускать в изолированной среде прямо в браузере. Я руковожу командой из четырёх человек.',
      facts: ['48 уроков', '18 предметов', '6 лабораторий'],
      slides: ['Главная страница', 'Кабинет учителя', 'Лаборатория программирования'],
    },
  },
  {
    id: 'partisano',
    name: 'Partisano',
    tools: ['Python', 'Ubuntu', 'Git'],
    ka: {
      category: 'ლოკალური AI სისტემა',
      role: 'ავტორი და დეველოპერი · მუშაობა გრძელდება',
      intro:
        'პერსონალური AI ასისტენტი, რომელიც ლეპტოპზე მუშაობს და მონაცემების დასამუშავებლად ღრუბლოვან სერვისებს არ იყენებს.',
      detail:
        'ერთ სივრცეში ვაერთიანებ ჩატს, ჩანაწერებსა და კოდზე მუშაობის რეჟიმს. ვავითარებ ვებსაიტების შექმნის მოდულს და ტესტებით ვამოწმებ, როგორ იცვლება პასუხების ხარისხი და სისტემის წარმადობა შეზღუდული მეხსიერების პირობებში.',
      facts: ['RTX 3060', '6 GB VRAM', '16 GB RAM'],
      slides: ['მოდელის არჩევა', 'პროექტის ფაილები და კოდი', 'ორენოვანი ჩანაწერები'],
    },
    en: {
      category: 'Local AI system',
      role: 'Author and developer · In development',
      intro:
        'A personal AI assistant that runs entirely on a laptop and processes data locally, without cloud services.',
      detail:
        'I’m bringing chat, structured notes and a coding workspace together. I’m building a website creation module and using tests and benchmarks to track response quality and performance within the laptop’s memory limits.',
      facts: ['RTX 3060', '6 GB VRAM', '16 GB RAM'],
      slides: ['Local model selection', 'Project files and code', 'Bilingual notes'],
    },
    ru: {
      category: 'Локальная система ИИ',
      role: 'Автор и разработчик · В разработке',
      intro:
        'Персональный ИИ-ассистент, который работает на ноутбуке и обрабатывает данные локально, без облачных сервисов.',
      detail:
        'Я объединяю чат, структурированные заметки и инструменты для работы с кодом. Разрабатываю модуль создания сайтов и с помощью тестов отслеживаю качество ответов и производительность при ограниченном объёме памяти.',
      facts: ['RTX 3060', '6 GB VRAM', '16 GB RAM'],
      slides: ['Выбор локальной модели', 'Файлы проекта и код', 'Двуязычные заметки'],
    },
  },
  {
    id: 'algorithmic',
    name: 'Algorithmic',
    tools: ['C++', 'Python'],
    ka: {
      category: 'საგამომცემლო ბრენდი',
      role: 'დამფუძნებელი',
      intro:
        'ქართულენოვანი სახელმძღვანელოები და ამოცანების კრებული მათთვის, ვინც პროგრამირებას სწავლობს და ოლიმპიადებისთვის ემზადება.',
      detail:
        'შევქმენი C++-ისა და ალგორითმების სახელმძღვანელო „ნულიდან ოლიმპიადებამდე“, Python-ის სახელმძღვანელო და ამოცანების კრებული. მასალის მომზადებისას AI ინსტრუმენტებსაც ვიყენებ. თავად ვგეგმავ წიგნების სტრუქტურას, ვარედაქტირებ ტექსტებს და ვქმნი გარეკანებსა და სარეკლამო მასალებს.',
      facts: ['2 სახელმძღვანელო', 'ამოცანების კრებული'],
    },
    en: {
      category: 'Publishing brand',
      role: 'Founder',
      intro:
        'Georgian-language textbooks and exercises for students learning to code and preparing for programming competitions.',
      detail:
        'I created “From Zero to Olympiads” on C++ and algorithms, a Python textbook and a problem collection. I use AI tools to help prepare the material and take responsibility for structure, editing, cover design and promotional graphics.',
      facts: ['2 textbooks', 'Problem collection'],
    },
    ru: {
      category: 'Издательский бренд',
      role: 'Основатель',
      intro:
        'Учебники и сборник задач на грузинском языке для тех, кто изучает программирование и готовится к олимпиадам.',
      detail:
        'Я создал учебник по C++ и алгоритмам «От нуля до олимпиад», учебник по Python и сборник задач. При подготовке материалов использую инструменты ИИ. Сам продумываю структуру, редактирую тексты, оформляю обложки и рекламные материалы.',
      facts: ['2 учебника', 'Сборник задач'],
    },
  },
];

const workLabels = {
  ka: {
    view: 'პროექტის ნახვა',
    close: 'დახურვა',
    prev: 'წინა სურათი',
    next: 'შემდეგი სურათი',
    open: 'საიტზე გადასვლა',
    zoom: 'სრული ზომით ნახვა',
    art: 'თემატური ილუსტრაცია',
  },
  en: {
    view: 'View project',
    close: 'Close',
    prev: 'Previous image',
    next: 'Next image',
    open: 'Visit website',
    zoom: 'View full size',
    art: 'Editorial illustration',
  },
  ru: {
    view: 'О проекте',
    close: 'Закрыть',
    prev: 'Предыдущее изображение',
    next: 'Следующее изображение',
    open: 'Открыть сайт',
    zoom: 'Открыть в полном размере',
    art: 'Тематическая иллюстрация',
  },
};
const projectDialog = document.querySelector('#project');
const projectMedia = document.querySelector('#project-media');
const diagonal = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const bookArt = `<span class="books" aria-hidden="true">
    <span class="book">Algorithmic<b>Py</b></span>
    <span class="book">Algorithmic<b>C++</b></span>
  </span>`;

function renderProjects(locale) {
  const grid = document.querySelector('#work-grid');
  const labels = workLabels[locale];
  grid.innerHTML = portfolio
    .map((project, index) => {
      const info = project[locale];
      const preview = info.slides
        ? `<img loading="lazy" decoding="async" src="assets/projects/${project.id}.webp" alt="" />`
        : bookArt;
      return `<article>
      <button class="work-card" aria-haspopup="dialog" aria-controls="project" aria-label="${labels.view} — ${project.name}">
        <span class="work-preview ${project.id}">${preview}</span>
        <span class="work-name">${project.name}<span>${diagonal}</span></span>
      </button>
      <div class="work-category">0${index + 1} &nbsp;/&nbsp; ${info.category}</div>
      <p>${info.intro}</p>
    </article>`;
    })
    .join('');
  grid.querySelectorAll('button').forEach((button, index) => {
    button.onclick = () => openProject(portfolio[index], locale);
  });
}

function openProject(project, locale) {
  const labels = workLabels[locale];
  const info = project[locale];
  document.querySelector('#project-name').textContent = project.name;
  document.querySelector('#close-project').setAttribute('aria-label', labels.close);
  const link = (url, title) =>
    `<a href="${url}" target="_blank" rel="noopener noreferrer">${title}${diagonal}</a>`;
  document.querySelector('#project-info').innerHTML = `
    <div class="work-category">${info.role}</div>
    <div class="work-facts">${info.facts.map((fact) => `<span>${fact}</span>`).join('')}</div>
    <p>${info.intro}</p><p>${info.detail}</p>
    <div class="work-tools">${project.tools.join(' &nbsp; · &nbsp; ')}</div>
    ${project.url ? `<div class="work-links">${link(project.url, labels.open)} ${project.repo ? link(project.repo, 'GitHub') : ''}</div>` : ''}`;
  if (info.slides) {
    showGallery(project.id, info.slides, labels);
  } else {
    projectMedia.innerHTML = `<div class="work-preview algorithmic" role="img" aria-label="${labels.art}">${bookArt}</div>`;
  }
  projectDialog.showModal();
  projectDialog.scrollTop = 0;
}

function showGallery(id, slides, labels) {
  projectMedia.innerHTML = `
    <a class="gallery-frame ${id}" target="_blank" rel="noopener noreferrer">
      <img alt=""/><span>${diagonal}</span>
    </a>
    <div class="gallery-controls">
      <button aria-label="${labels.prev}">←</button>
      <span aria-live="polite" aria-atomic="true"></span>
      <button aria-label="${labels.next}">→</button>
    </div>`;
  const image = projectMedia.querySelector('img');
  const frame = image.parentElement;
  const [prev, next] = projectMedia.querySelectorAll('button');
  let index = 0;
  function navigate(step) {
    index = (index + step + slides.length) % slides.length;
    image.src = frame.href = `assets/projects/${id}-${index + 1}.webp`;
    image.alt = slides[index];
    frame.setAttribute('aria-label', labels.zoom + ' — ' + slides[index]);
    projectMedia.querySelector('.gallery-controls span').textContent =
      `${index + 1} / ${slides.length} · ${slides[index]}`;
  }
  prev.onclick = () => navigate(-1);
  next.onclick = () => navigate(1);
  projectDialog.onkeydown = (event) => {
    if (event.key === 'ArrowLeft') navigate(-1);
    if (event.key === 'ArrowRight') navigate(1);
  };
  let start;
  frame.ontouchstart = (e) => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  };
  frame.ontouchend = (e) => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (e.cancelable) e.preventDefault();
      navigate(dx < 0 ? 1 : -1);
    }
  };
  navigate(0);
}
document.querySelector('#close-project').onclick = () => projectDialog.close();
projectDialog.onclick = (event) => {
  if (event.target === projectDialog) projectDialog.close();
};
projectDialog.onclose = () => {
  projectDialog.onkeydown = null;
};
