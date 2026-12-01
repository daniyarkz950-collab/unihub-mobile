// =========================================
// UniHub — Main JavaScript (Clean & Complete)
// =========================================

const translations = {
    kk: {
        home: "Басты бет",
        materials: "Материалдар",
        food: "Тамақтану",
        events: "Іс-шаралар",
        contact: "Байланыс",
        heroTitle: "UniHub",
        heroText: "Студенттік өмірге қажетті ақпараттың барлығы бір жерде.",
        heroButton: "Материалдарды қарау",
        aboutTitle: "UniHub туралы",
        aboutText: "UniHub — студенттерге оқу материалдарын, университет іс-шараларын және басқа да пайдалы ақпараттарды бір жерден табуға мүмкіндік беретін заманауи веб-жүйе.",
        sectionsTitle: "Негізгі бөлімдер",
        materialsTitle: "📚 Материалдар",
        materialsText: "Оқу материалдарын қарап, іздеп және сүзгіден өткізіңіз.",
        materialsButton: "Бөлімге өту",
        foodTitle: "🍔 Тамақтану",
        foodText: "Тамақтану орындары туралы пайдалы ақпаратты қараңыз.",
        foodButton: "Бөлімге өту",
        eventsTitle: "📅 Іс-шаралар",
        eventsText: "Университеттегі қызықты іс-шараларды бақылаңыз.",
        eventsButton: "Бөлімге өту",
        materialsPageTitle: "Оқу материалдары",
        materialsPageText: "Студенттерге қажетті оқу материалдарын бір жерден табыңыз.",
        searchPlaceholder: "Материалды іздеу...",
        allCategories: "Барлық санат",
        lecture: "Дәріс",
        laboratory: "Зертханалық жұмыс",
        practice: "Практикалық жұмыс",
        courseWork: "Курстық жұмыс",
        allSubjects: "Барлық пән",
        allCourses: "Барлық курс",
        clearFilters: "Тазарту",
        availableMaterials: "Қолжетімді материалдар",
        materialsCount: "Оқу материалдары",
        openMaterial: "Материалды ашу",
        noResultsTitle: "Материал табылмады",
        noResultsText: "Іздеу параметрлерін өзгертіп көріңіз.",
        foodPageTitle: "Студенттерге арналған тамақтану орындары",
        foodPageText: "Кампус маңындағы дәмді әрі қолжетімді орындарды табыңыз.",
        foodOneTitle: "Кофе және жеңіл тағамдар",
        foodOneText: "Сабақ арасындағы үзіліске арналған кофе, шай және жеңіл тағамдар.",
        foodTwoTitle: "Студенттік асхана",
        foodTwoText: "Күнделікті түскі асқа арналған ыңғайлы әрі қолжетімді таңдау.",
        foodThreeTitle: "Достармен кездесу",
        foodThreeText: "Достарыңызбен демалып, әңгімелесуге қолайлы орындар.",
        eventsPageTitle: "Университет іс-шаралары",
        eventsPageText: "Кампус өміріне белсенді қатысып, жаңа мүмкіндіктерді ашыңыз.",
        eventOneTitle: "IT Fest 2026",
        eventOneText: "Технологиялар, стартаптар және цифрлық идеялар фестивалі.",
        eventTwoTitle: "Мансап күні",
        eventTwoText: "Жұмыс берушілермен кездесіп, тәжірибе мен жұмыс мүмкіндіктерін біліңіз.",
        eventThreeTitle: "Студенттер кездесуі",
        eventThreeText: "Жаңа достар тауып, студенттік қауымдастықпен танысыңыз.",
        contactPageTitle: "Бізбен байланыс",
        contactPageText: "Сұрағыңыз немесе ұсынысыңыз бар ма? Бізге жазыңыз.",
        contactEmailTitle: "Электрондық пошта",
        contactEmailText: "Сұрақтар мен ұсыныстар үшін",
        contactLocationTitle: "Орналасқан жері",
        contactLocationText: "Қазақстан · Университет кампусы",
        contactFormTitle: "Хабарлама жіберу",
        nameLabel: "Атыңыз",
        emailLabel: "Электрондық пошта",
        messageLabel: "Хабарлама",
        sendButton: "Жіберу",
        formNote: "Бұл демо-форма: хабарлама серверге жіберілмейді.",
        exploreLabel: "Зерттеңіз",
        footerTagline: "Студенттік өмір бір жерде.",
        footer: "© 2026 UniHub. Барлық құқықтар қорғалған.",
        themeNight: "Түн",
        themeDay: "Күн"
    },
    ru: {
        home: "Главная",
        materials: "Материалы",
        food: "Питание",
        events: "Мероприятия",
        contact: "Контакты",
        heroTitle: "UniHub",
        heroText: "Вся необходимая информация о студенческой жизни в одном месте.",
        heroButton: "Посмотреть материалы",
        aboutTitle: "О UniHub",
        aboutText: "UniHub — современная веб-система, которая позволяет студентам находить учебные материалы, университетские мероприятия и другую полезную информацию в одном месте.",
        sectionsTitle: "Основные разделы",
        materialsTitle: "📚 Материалы",
        materialsText: "Просматривайте, ищите и фильтруйте учебные материалы.",
        materialsButton: "Перейти в раздел",
        foodTitle: "🍔 Питание",
        foodText: "Посмотрите полезную информацию о местах питания.",
        foodButton: "Перейти в раздел",
        eventsTitle: "📅 Мероприятия",
        eventsText: "Следите за интересными мероприятиями университета.",
        eventsButton: "Перейти в раздел",
        materialsPageTitle: "Учебные материалы",
        materialsPageText: "Находите необходимые учебные материалы в одном месте.",
        searchPlaceholder: "Поиск материала...",
        allCategories: "Все категории",
        lecture: "Лекция",
        laboratory: "Лабораторная работа",
        practice: "Практическая работа",
        courseWork: "Курсовая работа",
        allSubjects: "Все предметы",
        allCourses: "Все курсы",
        clearFilters: "Очистить",
        availableMaterials: "Доступные материалы",
        materialsCount: "Учебные материалы",
        openMaterial: "Открыть материал",
        noResultsTitle: "Материал не найден",
        noResultsText: "Попробуйте изменить параметры поиска.",
        foodPageTitle: "Места питания для студентов",
        foodPageText: "Находите вкусные и доступные места рядом с кампусом.",
        foodOneTitle: "Кофе и перекус",
        foodOneText: "Кофе, чай и лёгкие закуски между занятиями.",
        foodTwoTitle: "Студенческая столовая",
        foodTwoText: "Удобный и доступный вариант для ежедневного обеда.",
        foodThreeTitle: "Встреча с друзьями",
        foodThreeText: "Места, где можно отдохнуть и пообщаться с друзьями.",
        eventsPageTitle: "Университетские мероприятия",
        eventsPageText: "Участвуйте в жизни кампуса и открывайте новые возможности.",
        eventOneTitle: "IT Fest 2026",
        eventOneText: "Фестиваль технологий, стартапов и цифровых идей.",
        eventTwoTitle: "День карьеры",
        eventTwoText: "Встречайтесь с работодателями и узнавайте о стажировках и вакансиях.",
        eventThreeTitle: "Встреча студентов",
        eventThreeText: "Знакомьтесь с новыми людьми и студенческим сообществом.",
        contactPageTitle: "Связаться с нами",
        contactPageText: "Есть вопрос или предложение? Напишите нам.",
        contactEmailTitle: "Электронная почта",
        contactEmailText: "Для вопросов и предложений",
        contactLocationTitle: "Местоположение",
        contactLocationText: "Казахстан · Университетский кампус",
        contactFormTitle: "Отправить сообщение",
        nameLabel: "Ваше имя",
        emailLabel: "Электронная почта",
        messageLabel: "Сообщение",
        sendButton: "Отправить",
        formNote: "Это демо-форма: сообщение не отправляется на сервер.",
        exploreLabel: "Откройте для себя",
        footerTagline: "Студенческая жизнь в одном месте.",
        footer: "© 2026 UniHub. Все права защищены.",
        themeNight: "Ночь",
        themeDay: "День"
    },
    en: {
        home: "Home",
        materials: "Materials",
        food: "Food",
        events: "Events",
        contact: "Contact",
        heroTitle: "UniHub",
        heroText: "All the information students need in one place.",
        heroButton: "View materials",
        aboutTitle: "About UniHub",
        aboutText: "UniHub is a modern web system that allows students to find study materials, university events and other useful information in one place.",
        sectionsTitle: "Main Sections",
        materialsTitle: "📚 Materials",
        materialsText: "Browse, search and filter study materials.",
        materialsButton: "Go to section",
        foodTitle: "🍔 Food",
        foodText: "Find useful information about food places.",
        foodButton: "Go to section",
        eventsTitle: "📅 Events",
        eventsText: "Keep track of interesting university events.",
        eventsButton: "Go to section",
        materialsPageTitle: "Study Materials",
        materialsPageText: "Find all the study materials you need in one place.",
        searchPlaceholder: "Search materials...",
        allCategories: "All categories",
        lecture: "Lecture",
        laboratory: "Laboratory",
        practice: "Practical work",
        courseWork: "Course work",
        allSubjects: "All subjects",
        allCourses: "All courses",
        clearFilters: "Clear",
        availableMaterials: "Available Materials",
        materialsCount: "Study materials",
        openMaterial: "Open material",
        noResultsTitle: "No materials found",
        noResultsText: "Try changing your search parameters.",
        foodPageTitle: "Student-friendly places to eat",
        foodPageText: "Discover tasty and affordable places around campus.",
        foodOneTitle: "Coffee & snacks",
        foodOneText: "Coffee, tea and light bites between classes.",
        foodTwoTitle: "Student cafeteria",
        foodTwoText: "A convenient, budget-friendly choice for everyday lunch.",
        foodThreeTitle: "Meet up with friends",
        foodThreeText: "Relax and catch up with friends in welcoming places.",
        eventsPageTitle: "University events",
        eventsPageText: "Get involved in campus life and discover new opportunities.",
        eventOneTitle: "IT Fest 2026",
        eventOneText: "A festival of technology, startups and digital ideas.",
        eventTwoTitle: "Career day",
        eventTwoText: "Meet employers and explore internships and job opportunities.",
        eventThreeTitle: "Student meetup",
        eventThreeText: "Meet new people and connect with the student community.",
        contactPageTitle: "Get in touch",
        contactPageText: "Have a question or suggestion? Send us a message.",
        contactEmailTitle: "Email",
        contactEmailText: "For questions and suggestions",
        contactLocationTitle: "Location",
        contactLocationText: "Kazakhstan · University campus",
        contactFormTitle: "Send a message",
        nameLabel: "Your name",
        emailLabel: "Email address",
        messageLabel: "Message",
        sendButton: "Send message",
        formNote: "Demo form: messages are not sent to a server.",
        exploreLabel: "Explore",
        footerTagline: "Student life, all in one place.",
        footer: "© 2026 UniHub. All rights reserved.",
        themeNight: "Dark",
        themeDay: "Light"
    }
};

function setLanguage(language) {
    const lang = translations[language] ? language : "kk";
    localStorage.setItem("language", lang);
    document.documentElement.lang = lang;
    const t = translations[lang];

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (t[key]) {
            el.textContent = t[key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (t[key]) {
            el.placeholder = t[key];
        }
    });

    document.querySelectorAll(".lang-btn, .language-switcher button").forEach(btn => {
        btn.classList.remove("active");
    });

    const activeUpper = document.getElementById(`lang${lang.toUpperCase()}`);
    if (activeUpper) {
        activeUpper.classList.add("active");
    }

    document.querySelectorAll(`.language-switcher button[data-lang="${lang}"]`).forEach(btn => {
        btn.classList.add("active");
    });

    syncThemeLabel();
}

const changeLanguage = setLanguage;

function filterMaterials() {
    const searchInput = document.getElementById("materialSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const subjectFilter = document.getElementById("subjectFilter");
    const courseFilter = document.getElementById("courseFilter");
    const noResults = document.getElementById("noResults");

    if (!searchInput || !categoryFilter || !subjectFilter || !courseFilter) {
        return;
    }

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const selectedSubject = subjectFilter.value;
    const selectedCourse = courseFilter.value;

    const materialCards = document.querySelectorAll(".material-card");
    let visibleCount = 0;

    materialCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const category = card.dataset.category || "all";
        const subject = card.dataset.subject || "all";
        const course = card.dataset.course || "all";

        const matchesSearch = text.includes(searchText);
        const matchesCategory = selectedCategory === "all" || category === selectedCategory;
        const matchesSubject = selectedSubject === "all" || subject === selectedSubject;
        const matchesCourse = selectedCourse === "all" || course === selectedCourse;

        const isVisible = matchesSearch && matchesCategory && matchesSubject && matchesCourse;
        card.style.display = isVisible ? "flex" : "none";
        if (isVisible) {
            visibleCount++;
        }
    });

    if (noResults) {
        noResults.style.display = visibleCount === 0 ? "block" : "none";
    }
}

function clearFilters() {
    const searchInput = document.getElementById("materialSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const subjectFilter = document.getElementById("subjectFilter");
    const courseFilter = document.getElementById("courseFilter");

    if (searchInput) searchInput.value = "";
    if (categoryFilter) categoryFilter.value = "all";
    if (subjectFilter) subjectFilter.value = "all";
    if (courseFilter) courseFilter.value = "all";

    filterMaterials();
}

function syncThemeLabel() {
    const isDark = document.body.classList.contains("dark-mode");
    const lang = localStorage.getItem("language") || "kk";
    const t = translations[lang] || translations.kk;
    const labelEl = document.getElementById("themeLabel");
    if (labelEl) {
        labelEl.textContent = isDark ? t.themeDay : t.themeNight;
    }
}

function initDarkMode() {
    const themeToggleBtn = document.getElementById("themeToggle");
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
    syncThemeLabel();

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");
            localStorage.setItem("theme", isDark ? "dark" : "light");
            syncThemeLabel();
        });
    }
}

function initCampusWidget() {
    const clockEl = document.getElementById("liveClock");
    if (!clockEl) {
        return;
    }
    const updateClock = () => {
        clockEl.textContent = new Date().toLocaleTimeString();
    };
    updateClock();
    setInterval(updateClock, 1000);
}

function votePoll(option) {
    const pollResult = document.getElementById("pollResult");
    if (!pollResult) {
        return;
    }
    const messages = {
        1: "Сіз «Өте жақсы! 👍» таңдадыңыз. Жауабыңыз үшін рахмет!",
        2: "Сіз «Орташа 😐» таңдадыңыз. Пікіріңізді ескереміз!",
        3: "Сіз «Дайындық керек! 📚» таңдадыңыз. Іске сәт!"
    };
    if (messages[option]) {
        pollResult.textContent = messages[option];
        pollResult.style.color = "#6C63FF";
        pollResult.style.marginTop = "10px";
        pollResult.style.fontWeight = "700";
    }
}

function calculateGPA() {
    const g1 = parseFloat(document.getElementById("gpaGrade1")?.value || 0);
    const c1 = parseFloat(document.getElementById("gpaCredit1")?.value || 0);
    const g2 = parseFloat(document.getElementById("gpaGrade2")?.value || 0);
    const c2 = parseFloat(document.getElementById("gpaCredit2")?.value || 0);

    const totalCredits = c1 + c2;
    const resultDiv = document.getElementById("gpaResult");
    if (!resultDiv) {
        return;
    }

    if (totalCredits <= 0) {
        resultDiv.textContent = "Кредит санын дұрыс енгізіңіз!";
        resultDiv.style.color = "#EF4444";
        return;
    }

    const gpa = (((g1 * c1) + (g2 * c2)) / totalCredits).toFixed(2);
    resultDiv.textContent = `Сіздің болжамды GPA: ${gpa}`;
    resultDiv.style.color = "#10B981";
    resultDiv.style.fontSize = "18px";
    resultDiv.style.fontWeight = "800";
}

let timerInterval;
let timeLeft = 25 * 60;

function startPomodoro() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            const display = document.getElementById("timerDisplay");
            if (display) {
                display.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
            }
        } else {
            clearInterval(timerInterval);
            resetPomodoro();
        }
    }, 1000);
}

function resetPomodoro() {
    clearInterval(timerInterval);
    timeLeft = 25 * 60;
    const display = document.getElementById("timerDisplay");
    if (display) {
        display.textContent = "25:00";
    }
}

const quotes = [
    "«Білім – инемен құдық қазғандай.» — Халық мақалы",
    "«Ең жақсы инвестиция – бұл өз біліміңе құйылған инвестиция.»",
    "«Қиындықтар бізді күштірек етеді.»",
    "«Бүгінгі еңбегің – ертеңгі жетістігің.»"
];

function showRandomQuote() {
    const quoteEl = document.getElementById("dailyQuote");
    if (quoteEl) {
        quoteEl.textContent = quotes[Math.floor(Math.random() * quotes.length)];
    }
}

const slangDict = {
    "автомат": "Емтихан тапсырмай-ақ жоғары баға алу.",
    "дедлайн": "Тапсырманы тапсырудың соңғы мерзімі.",
    "куратор": "Топ жетекшісі, ұстаз көмекшісі.",
    "стипендия": "Оқудағы жетістіктер үшін берілетін ай сайынғы қаржылай қолдау."
};

function searchSlang() {
    const inputEl = document.getElementById("slangInput");
    const resultEl = document.getElementById("slangResult");
    if (!inputEl || !resultEl) {
        return;
    }

    const word = inputEl.value.toLowerCase().trim();
    if (slangDict[word]) {
        resultEl.textContent = slangDict[word];
        resultEl.style.color = "inherit";
    } else {
        resultEl.textContent = "Мұндай сөз табылмады немесе әлі қосылмаған.";
        resultEl.style.color = "#EF4444";
    }
}

function addBulletinPost() {
    const input = document.getElementById("bulletinInput");
    if (!input) {
        return;
    }
    const text = input.value.trim();
    if (!text) {
        return;
    }

    const posts = JSON.parse(localStorage.getItem("bulletinPosts") || "[]");
    posts.unshift(text);
    localStorage.setItem("bulletinPosts", JSON.stringify(posts));

    input.value = "";
    loadBulletinPosts();
}

function loadBulletinPosts() {
    const listEl = document.getElementById("bulletinList");
    if (!listEl) {
        return;
    }

    const posts = JSON.parse(localStorage.getItem("bulletinPosts") || "[]");
    listEl.innerHTML = "";
    posts.forEach(post => {
        const li = document.createElement("li");
        li.textContent = post;
        li.style.padding = "6px 0";
        li.style.borderBottom = "1px solid rgba(148, 163, 184, 0.25)";
        listEl.appendChild(li);
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const savedLanguage = localStorage.getItem("language") || "kk";
    setLanguage(savedLanguage);

    initDarkMode();
    initCampusWidget();
    showRandomQuote();
    loadBulletinPosts();

    const searchInput = document.getElementById("materialSearch");
    const searchButton = document.getElementById("searchButton");
    if (searchInput) searchInput.addEventListener("input", filterMaterials);
    if (searchButton) searchButton.addEventListener("click", filterMaterials);

    ["categoryFilter", "subjectFilter", "courseFilter"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("change", filterMaterials);
    });

    const clearButton = document.getElementById("clearFilters");
    if (clearButton) clearButton.addEventListener("click", clearFilters);

    filterMaterials();
});
