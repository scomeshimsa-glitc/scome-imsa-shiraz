(() => {
  'use strict';

  const config = window.SCOME_CONFIG || {};
  const STORAGE_KEY = 'scome-shiraz-experience-v2';
  const stageCount = 6;
  const faDigits = '۰۱۲۳۴۵۶۷۸۹';

  const fields = [
    { id: 'peer', title: 'آموزش همتا به همتا', en: 'Peer Teaching & Learning', icon: '↗', description: 'آموزش همیشه فقط از استاد به دانشجو منتقل نمی‌شود. دانشجویان نیز می‌توانند در یک محیط ساختاریافته، بخشی از فرایند آموزش یکدیگر باشند.', why: 'یادگیری مشارکتی به دانشجو فرصت می‌دهد هم مفاهیم را عمیق‌تر بفهمد و هم مهارت توضیح دادن و بازخورد دادن را تمرین کند.', examples: ['Peer Teaching', 'Study Groups', 'Collaborative Learning', 'Student-led Tutorials', 'Educational Content Development'], prompt: 'اگر قرار بود یک مفهوم سخت را برای هم‌کلاسی‌هایت ساده کنی، از کجا شروع می‌کردی؟' },
    { id: 'clinical', title: 'مهارت‌های بالینی و عملی', en: 'Clinical & Practical Skills', icon: '⌁', description: 'دانش پزشکی زمانی به توانمندی حرفه‌ای تبدیل می‌شود که فرصت تمرین، بازخورد و ارزیابی مهارت‌های عملی فراهم باشد.', why: 'تمرین ساختاریافته، فاصله بین دانستن و انجام دادن را کم می‌کند و به یادگیرنده اجازه می‌دهد پیش از مواجهه واقعی، ایمن‌تر تمرین کند.', examples: ['Clinical Examination', 'History Taking', 'ECG Interpretation', 'Laboratory Interpretation', 'Clinical Simulation', 'Patient Communication'], prompt: 'کدام مهارت بالینی اگر فرصت تمرین بیشتری داشت، اعتمادبه‌نفست را بالا می‌برد؟' },
    { id: 'systems', title: 'نظام آموزش پزشکی', en: 'Medical Education Systems', icon: '⌘', description: 'چگونه می‌توان نظام آموزش پزشکی را بهتر شناخت، نقاط ضعف آن را شناسایی کرد و برای ارتقای کیفیت آن پیشنهادهای عملی ارائه داد؟', why: 'وقتی ساختار را می‌شناسیم، تجربه‌های پراکنده را به مسئله‌های قابل بررسی و پیشنهادهای قابل پیگیری تبدیل می‌کنیم.', examples: ['Curriculum Development', 'Curriculum Evaluation', 'Student Representation', 'Educational Quality Improvement', 'Feedback Systems', 'Medical Education Policy'], prompt: 'در دانشکده تو کدام فرایند آموزشی بیشتر به شنیده شدن صدای دانشجو نیاز دارد؟' },
    { id: 'research', title: 'پژوهش در آموزش پزشکی', en: 'Research in Medical Education', icon: '⌕', description: 'برای بهبود آموزش، باید بتوانیم مشکلات را به سؤال‌های پژوهشی تبدیل کنیم و اثربخشی راه‌حل‌ها را بسنجیم.', why: 'پژوهش کمک می‌کند از «فکر می‌کنیم این کار بهتر است» به «شواهدی داریم که این مداخله چه اثری داشته است» برسیم.', examples: ['Educational Needs Assessment', 'Survey Design', 'Educational Research', 'Learning Outcomes Evaluation', 'Assessment Methods', 'Evidence-Based Educational Interventions'], prompt: 'برای سنجش یک مشکل آموزشی، چه چیزی را باید اندازه بگیریم؟' },
    { id: 'professional', title: 'مهارت‌های ارتباطی و حرفه‌ای', en: 'Communication & Professional Development', icon: '◌', description: 'پزشک شدن فقط به معنای کسب دانش علمی نیست؛ مهارت ارتباط، کار تیمی و رفتار حرفه‌ای نیز بخش جدایی‌ناپذیر آموزش پزشکی هستند.', why: 'اعتماد بیمار و کیفیت کار تیمی به رفتارهایی بستگی دارد که باید مانند هر مهارت دیگری، آگاهانه تمرین و بازخورد داده شوند.', examples: ['Doctor–Patient Communication', 'Teamwork', 'Professionalism', 'Clinical Communication', 'Breaking Bad News', 'Leadership Skills'], prompt: 'کدام گفت‌وگوی حرفه‌ای را دوست داری با راهنمایی و بازخورد تمرین کنی؟' },
    { id: 'capacity', title: 'توانمندسازی و مطالبه‌گری آموزشی', en: 'Capacity Building & Advocacy', icon: '✦', description: 'دانشجویان برای مشارکت مؤثر در بهبود آموزش، به دانش، مهارت، فرصت و توانایی پیگیری مسائل نیاز دارند.', why: 'توانمندسازی یعنی ساختن ظرفیت فردی و جمعی برای اینکه یک دغدغه به گفت‌وگوی سازنده و اقدام مستند تبدیل شود.', examples: ['Training Student Educators', 'Leadership Development', 'Educational Advocacy', 'Student Empowerment', 'Stakeholder Engagement', 'Educational Initiatives'], prompt: 'چه دانشی به تو کمک می‌کند یک دغدغه آموزشی را بهتر پیگیری کنی؟' },
    { id: 'future', title: 'پاسخگویی اجتماعی و آینده آموزش پزشکی', en: 'Social Accountability & Future of Medicine', icon: '◎', description: 'آموزش پزشکی باید با نیازهای جامعه، تحولات علم پزشکی و تغییرات فناوری همگام باشد.', why: 'پزشک آینده باید بتواند نیاز جامعه، همکاری بین‌رشته‌ای، منابع باز و فناوری‌های نوظهور را در یادگیری و عمل ببیند.', examples: ['Community-Based Education', 'Social Accountability', 'Interprofessional Education', 'Open Educational Resources', 'Artificial Intelligence in Medical Education', 'Digital Learning'], prompt: 'کدام تغییر اجتماعی یا فناوری باید زودتر وارد گفت‌وگوی آموزش پزشکی شود؟' }
  ];

  const missions = [
    { id: 'bedside', title: 'از علوم پایه تا بالین', en: 'From Basic Sciences to Bedside', problem: 'فاصله میان آموخته‌های علوم پایه و کاربرد بالینی آن‌ها یکی از چالش‌های تجربه آموزشی دانشجویان پزشکی است.', solution: ['Clinical Reasoning Sessions', 'Case-Based Learning', 'Integration of Basic and Clinical Sciences', 'Clinical Experience Sessions', 'Faculty Collaboration', 'Clinical Transition Preparation'], implementation: 'با یک نیازسنجی کوتاه شروع می‌شود؛ سپس چند جلسه مبتنی بر سناریو با همراهی دانشجویان و اعضای هیئت علمی طراحی و بعد از اجرا ارزیابی می‌شود.', collaborators: ['گروه‌های علوم پایه', 'گروه‌های بالینی', 'مرکز مطالعات و توسعه آموزش پزشکی'], indicators: ['رضایت و ادراک ارتباط علوم پایه و بالین', 'تغییر در عملکرد سؤال‌های بالینی', 'تعداد جلسات و مشارکت‌کنندگان'], outcome: 'دانشجویی که می‌تواند ارتباط میان دانش پایه و مسائل بالینی را بهتر درک کند.' },
    { id: 'skills', title: 'مهارت‌های بالینی', en: 'Clinical Skills', problem: 'محدودیت فرصت تمرین مهارت‌های عملی در طول دوره پزشکی.', solution: ['ECG Workshops', 'Physical Examination', 'History Taking', 'Laboratory Interpretation', 'Medical Imaging Education', 'Doctor–Patient Communication'], implementation: 'اولویت مهارت‌ها با نظر دانشجویان و مربیان مشخص می‌شود؛ سپس ایستگاه‌های تمرین کم‌هزینه، شبیه‌سازی یا جلسات مهارت با چک‌لیست بازخورد ساخته می‌شود.', collaborators: ['مرکز مهارت‌های بالینی', 'دستیاران و رزیدنت‌ها', 'گروه‌های بالینی'], indicators: ['تعداد فرصت‌های تمرین', 'تکمیل چک‌لیست مهارت', 'کیفیت بازخورد و ارزیابی یادگیرنده'], outcome: 'فراهم کردن فرصت یادگیری و تمرین ساختاریافته مهارت‌های مورد نیاز پزشک.' },
    { id: 'modern', title: 'روش‌های نوین یادگیری', en: 'Modern Learning Methods', problem: 'دانش پزشکی به سرعت تغییر می‌کند و دانشجویان به مهارت یادگیری مستقل و ابزارهای نوین نیاز دارند.', solution: ['AI Literacy in Medicine', 'Problem-Based Learning', 'Case-Based Learning', 'Journal Clubs', 'Scientific Search Skills', 'Digital Learning Tools'], implementation: 'یک موضوع واقعی انتخاب می‌شود و در قالب جلسه کوتاه، باشگاه ژورنال یا منبع دیجیتال آزمایشی ارائه می‌گردد؛ تمرکز بر سواد استفاده و ارزیابی ابزارهاست، نه تبلیغ فناوری.', collaborators: ['کتابخانه و مرکز منابع علمی', 'گروه آموزش پزشکی', 'دانشجویان علاقه‌مند به فناوری'], indicators: ['توانایی جست‌وجوی علمی', 'کیفیت ارزیابی منابع و ابزارها', 'میزان استفاده از منبع پس از جلسه'], outcome: 'دانشجویانی که توانایی یادگیری مستقل و به‌روز ماندن را توسعه می‌دهند.' },
    { id: 'voice', title: 'مشارکت دانشجویان در آموزش', en: 'Student Participation in Medical Education', problem: 'فاصله میان تجربه واقعی دانشجویان و تصمیم‌گیری‌های آموزشی.', solution: ['Structured Student Feedback', 'Educational Surveys', 'Course Evaluation', 'Identification of Educational Problems', 'Evidence-Based Recommendations', 'Student Representation'], implementation: 'کانال‌های بازخورد ساختاریافته تعریف می‌شوند؛ داده‌ها دسته‌بندی و با رعایت محرمانگی به پیشنهادهای مشخص و قابل پیگیری تبدیل می‌شوند.', collaborators: ['شورای آموزشی دانشکده', 'کمیته‌های دانشجویی', 'مرکز مطالعات و توسعه آموزش پزشکی'], indicators: ['نرخ مشارکت در بازخورد', 'تعداد پیشنهادهای بررسی‌شده', 'اقدام‌های پیگیری‌شده و بازخورد به دانشجویان'], outcome: 'تبدیل صدای دانشجویان به پیشنهادهای قابل بررسی و پیگیری.' },
    { id: 'research', title: 'پژوهش و توسعه آموزش پزشکی', en: 'Research & Educational Development', problem: 'بسیاری از مشکلات آموزشی بدون ارزیابی علمی باقی می‌مانند.', solution: ['Medical Education Research', 'Educational Assessment', 'Learning Environment Evaluation', 'Workshop Effectiveness Evaluation', 'Quality Improvement Projects', 'Educational Research Collaboration'], implementation: 'یک مسئله محدود و قابل اندازه‌گیری انتخاب می‌شود؛ سؤال، روش، شاخص نتیجه و مسیر انتشار یا ارائه پیش از اجرا روشن می‌گردد.', collaborators: ['اعضای هیئت علمی آموزش پزشکی', 'کمیته تحقیقات دانشجویی', 'واحد آمار و روش تحقیق'], indicators: ['پروتکل یا سؤال پژوهش ثبت‌شده', 'کیفیت داده و تحلیل', 'گزارش نتیجه و تصمیم برای چرخه بعدی'], outcome: 'فعالیت‌هایی که اثربخشی آن‌ها قابل اندازه‌گیری و ارزیابی باشد.' }
  ];

  const interests = [
    { id: 'peer', icon: '↗', title: 'Peer Educator', faTitle: 'آموزشگر همتا', description: 'علاقه‌مند به آموزش و انتقال دانش به دیگران', contributions: ['Peer Teaching', 'Educational Content Development', 'Learning Sessions', 'Teaching Facilitation'] },
    { id: 'clinical', icon: '⌁', title: 'Clinical Skills Enthusiast', faTitle: 'علاقه‌مند مهارت‌های بالینی', description: 'علاقه‌مند به مهارت‌های عملی و بالینی', contributions: ['Clinical Skills Projects', 'Clinical Workshops', 'Simulation-Based Learning', 'Practical Educational Sessions'] },
    { id: 'research', icon: '⌕', title: 'Medical Education Researcher', faTitle: 'پژوهشگر آموزش پزشکی', description: 'علاقه‌مند به پژوهش و تحلیل داده‌ها', contributions: ['Needs Assessment', 'Survey Design', 'Data Analysis', 'Educational Research', 'Program Evaluation'] },
    { id: 'design', icon: '◈', title: 'Project Designer', faTitle: 'طراح پروژه', description: 'علاقه‌مند به طراحی و مدیریت پروژه', contributions: ['Project Planning', 'Team Coordination', 'Event Organization', 'Educational Program Development'] },
    { id: 'advocacy', icon: '✦', title: 'Education Advocate', faTitle: 'مطالبه‌گر آموزش', description: 'علاقه‌مند به بهبود ساختار آموزش پزشکی', contributions: ['Educational Problem Identification', 'Student Representation', 'Advocacy', 'Evidence-Based Recommendations'] },
    { id: 'digital', icon: '◎', title: 'Digital Education Innovator', faTitle: 'نوآور آموزش دیجیتال', description: 'علاقه‌مند به فناوری و هوش مصنوعی', contributions: ['Digital Learning', 'AI in Medical Education', 'Educational Technology', 'Interactive Learning Resources'] }
  ];

  const badgeDefinitions = [
    { id: 'کنجکاو آموزشی', icon: '◌', title: 'کنجکاو آموزشی', hint: 'با پاسخ به مسئله شروع کن' },
    { id: 'SCOME Explorer', icon: '◎', title: 'SCOME Explorer', hint: 'ساختار SCOME را بشناس' },
    { id: 'دو مسیر SCOME', icon: '⇄', title: 'کاشف دو مسیر', hint: 'TMS و MES را مقایسه کن' },
    { id: 'Medical Education Explorer', icon: '⌁', title: 'کاوشگر آموزش پزشکی', hint: 'هر هفت حوزه را ببین' },
    { id: 'طراح تغییر آموزشی', icon: '✦', title: 'طراح تغییر آموزشی', hint: 'پرونده‌های محلی را مرور کن' },
    { id: 'همکار آموزش پزشکی', icon: '↗', title: 'همکار آموزش پزشکی', hint: 'مأموریت خودت را بساز' }
  ];

  const defaultState = () => ({
    currentStage: 0,
    entered: false,
    completed: Array(stageCount).fill(false),
    xp: 0,
    awarded: {},
    exploredFields: [],
    exploredMissions: [],
    selectedInterests: [],
    badges: [],
    scenarioAnswer: null,
    branchAnswers: {},
    missionSummary: false,
    openField: null,
    openMission: null
  });

  let state = loadState();
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const digits = (value) => String(value).replace(/\d/g, d => faDigits[d]);
  const safe = (value) => String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved) return defaultState();
      return { ...defaultState(), ...saved, completed: Array.isArray(saved.completed) ? saved.completed.slice(0, stageCount).concat(Array(stageCount).fill(false)).slice(0, stageCount) : Array(stageCount).fill(false) };
    } catch (error) { return defaultState(); }
  }

  function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

  function award(key, amount, badge) {
    if (state.awarded[key]) return false;
    state.awarded[key] = true;
    if (badge && !state.badges.includes(badge)) state.badges.push(badge);
    return true;
  }

  function completeStage(index, amount, awardKey, badge) {
    const newlyCompleted = !state.completed[index];
    if (newlyCompleted) state.completed[index] = true;
    if (awardKey) award(awardKey, amount, badge);
    saveState();
    renderAll();
    if (newlyCompleted) showToast(`مرحله ${digits(index + 1)} تکمیل شد.`);
  }

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('is-visible'), 3400);
  }

  function goToStage(index) {
    state.currentStage = Math.max(0, Math.min(stageCount - 1, Number(index)));
    saveState();
    renderAll();
    document.querySelector('.stage-shell').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderProgress() {
    const completedCount = state.completed.filter(Boolean).length;
    const progress = (completedCount / stageCount) * 100;
    $('#progress-fill').style.width = `${progress}%`;
    $('#progress-label').textContent = `پیشرفت دفترچه: ${digits(completedCount)} از ${digits(stageCount)} مرحله`;
    const bar = $('.progress-track');
    bar.setAttribute('aria-valuenow', completedCount);
    bar.setAttribute('aria-valuetext', `${digits(completedCount)} مرحله از ${digits(stageCount)} تکمیل شده`);
    $$('.stage-nav-btn').forEach((button, index) => {
      button.classList.toggle('is-active', index === state.currentStage);
      button.classList.toggle('is-complete', Boolean(state.completed[index]));
      button.setAttribute('aria-current', index === state.currentStage ? 'step' : 'false');
    });
  }

  function renderStages() {
    $$('.stage').forEach((stage, index) => {
      const active = index === state.currentStage;
      stage.hidden = !active;
      stage.classList.toggle('is-active', active);
    });
  }

  function renderGate() {
    const gate = $('#booklet-gate');
    gate.hidden = Boolean(state.entered);
    document.body.classList.toggle('gate-open', !state.entered);
    const logoSlots = [
      { image: $('#imsa-logo'), fallback: $('#imsa-logo-slot .logo-fallback'), path: config.imsaLogoPath },
      { image: $('#scome-logo'), fallback: $('#scome-logo-slot .logo-fallback'), path: config.scomeLogoPath }
    ];
    logoSlots.forEach(({ image, fallback, path }) => {
      if (!image && !fallback) return;
      if (path) {
        image.src = path;
        image.hidden = false;
        fallback.hidden = true;
      } else {
        image.hidden = true;
        fallback.hidden = false;
      }
    });
  }

  function renderScenario() {
    $$('.answer-option').forEach(button => {
      const selected = button.dataset.answer === state.scenarioAnswer;
      button.classList.toggle('is-selected', selected);
      button.classList.remove('is-correct', 'is-other');
      button.setAttribute('aria-pressed', selected);
    });
    const feedback = $('#scenario-feedback');
    if (!state.scenarioAnswer) { feedback.hidden = true; return; }
    feedback.hidden = false;
    const feedbackByAnswer = {
      A: 'سریع به نیاز فوری پاسخ می‌دهد؛ اما بدون شناخت ریشهٔ مشکل ممکن است فقط ساعت کلاس اضافه شود.',
      B: 'تصویر دقیق‌تری از مسئله می‌دهد؛ اما اگر به اقدام نرسد، در حد یک پرسشنامه می‌ماند.',
      C: 'ایده را در عمل می‌آزماید؛ اما باید از قبل معلوم باشد چه چیزی و چگونه ارزیابی می‌شود.'
    };
    feedback.className = 'feedback-box';
    feedback.textContent = feedbackByAnswer[state.scenarioAnswer] || '';
  }

  function renderFields() {
    if (!$('#fields-grid')) return;
    const viewed = state.exploredFields.length;
    $('#fields-progress-text').textContent = `${digits(viewed)} از ${digits(fields.length)} دیده شده`;
    $('#fields-progress-fill').style.width = `${(viewed / fields.length) * 100}%`;
    $('#fields-grid').innerHTML = fields.map((field, index) => {
      const open = state.openField === field.id;
      const explored = state.exploredFields.includes(field.id);
      return `<article class="field-card ${open ? 'is-open' : ''} ${explored ? 'is-explored' : ''}">
        <button class="field-toggle" type="button" data-field-id="${field.id}" aria-expanded="${open}">
          <span class="field-index">${digits(index + 1)}</span><span><strong>${safe(field.title)}</strong><small class="latin-term">${safe(field.en)}</small></span><i aria-hidden="true">+</i>
        </button>
        <div class="field-body" ${open ? '' : 'hidden'}>
          <p>${safe(field.description)}</p><p class="field-why">چرا مهم است؟ ${safe(field.why)}</p>
          <div class="example-list">${field.examples.map(example => `<span>${safe(example)}</span>`).join('')}</div>
          <div class="field-prompt">برای فکر کردن: ${safe(field.prompt)}</div>
        </div>
      </article>`;
    }).join('');
  }

  function renderBranches() {
    const answers = state.branchAnswers || {};
    const answered = Object.keys(answers).length;
    $('#branches-progress-text').textContent = `${digits(answered)} از ۲ سناریو`;
    $('#branches-progress-fill').style.width = `${(answered / 2) * 100}%`;
    $$('.branch-answer').forEach(button => {
      const selected = answers[button.dataset.branch] === button.dataset.branchAnswer;
      button.classList.toggle('is-selected', selected);
      button.classList.toggle('is-correct', selected && button.dataset.branchAnswer === '2');
      button.classList.toggle('is-other', Boolean(answers[button.dataset.branch]) && !selected);
      button.setAttribute('aria-pressed', selected);
    });
    ['tms', 'mes'].forEach(branch => {
      const feedback = $(`#${branch}-feedback`);
      if (!feedback) return;
      const answer = answers[branch];
      feedback.hidden = !answer;
      if (answer === '2') {
        feedback.className = 'branch-feedback is-correct-feedback';
        feedback.textContent = branch === 'tms' ? 'دقیقاً! در آموزش مهارت‌های پزشکی، صرفاً دانستن کافی نیست؛ فرصت تمرین، دریافت بازخورد و ارزیابی عملکرد نیز اهمیت دارد.' : 'مشارکت مؤثر در بهبود نظام آموزش پزشکی با شناخت مسئله، جمع‌آوری شواهد و ارائه راه‌حل‌های قابل بررسی آغاز می‌شود.';
      } else if (answer) {
        feedback.className = 'branch-feedback is-reflective-feedback';
        feedback.textContent = branch === 'tms' ? 'این انتخاب به‌تنهایی شکاف مهارتی را پر نمی‌کند؛ مهارت به تمرین، بازخورد و ارزیابی نیاز دارد.' : 'انتقاد یا نادیده گرفتن مسئله، بدون جمع‌آوری شواهد و پیشنهاد قابل بررسی، مسیر بهبود را روشن نمی‌کند.';
      }
    });
  }

  function renderMissions() {
    const status = config.missionStatus || 'پیشنهادی';
    const statusClass = status === 'اجراشده' ? 'status-done' : status === 'در حال اجرا' ? 'status-progress' : 'status-proposed';
    $('#faculty-name-banner').textContent = config.facultyName || 'دانشکده پزشکی شما';
    $('#committee-name-banner').textContent = config.committeeName || 'تیم محلی SCOME';
    $('#missions-grid').innerHTML = missions.map((mission, index) => {
      const open = state.openMission === mission.id;
      const explored = state.exploredMissions.includes(mission.id);
      return `<article class="mission-card ${open ? 'is-open' : ''} ${explored ? 'is-explored' : ''}">
        <button class="mission-toggle" type="button" data-mission-id="${mission.id}" aria-expanded="${open}">
          <span class="mission-num">${digits(index + 1)}</span><span><strong>${safe(mission.title)}</strong><small>${safe(mission.en)}</small></span><span class="status-badge"><i class="status-dot ${statusClass}"></i> ${safe(status)}</span><i aria-hidden="true">+</i>
        </button>
        <div class="mission-body" ${open ? '' : 'hidden'}>
          <div class="mission-columns"><div><p class="mission-label">مسئله</p><p class="mission-problem">${safe(mission.problem)}</p></div><div><p class="mission-label">راه‌حل پیشنهادی</p><div class="example-list">${mission.solution.map(item => `<span>${safe(item)}</span>`).join('')}</div><p class="mission-label">اجرای عملی</p><p>${safe(mission.implementation)}</p></div></div>
          <div class="dossier-lists"><div><p class="mission-label">همکاران احتمالی</p><ul>${mission.collaborators.map(item => `<li>${safe(item)}</li>`).join('')}</ul></div><div><p class="mission-label">شاخص‌های ارزیابی</p><ul>${mission.indicators.map(item => `<li>${safe(item)}</li>`).join('')}</ul></div></div>
          <div class="mission-outcome"><b>نتیجه مورد انتظار:</b> ${safe(mission.outcome)}</div>
        </div>
      </article>`;
    }).join('');
  }

  function renderInterests() {
    const selected = state.selectedInterests;
    $('#selection-counter').textContent = `${digits(selected.length)} انتخاب`;
    $('#interests-grid').innerHTML = interests.map(item => {
      const active = selected.includes(item.id);
      return `<button class="interest-card ${active ? 'is-selected' : ''}" type="button" data-interest-id="${item.id}" aria-pressed="${active}"><span class="interest-check" aria-hidden="true">✓</span><span class="interest-icon" aria-hidden="true">${item.icon}</span><strong>${safe(item.faTitle)}</strong><p>${safe(item.description)}</p><small>${safe(item.title)}</small></button>`;
    }).join('');
    $('#build-mission').disabled = selected.length === 0;
    renderSummary();
  }

  function renderSummary() {
    const summary = $('#mission-summary');
    if (!state.missionSummary || state.selectedInterests.length === 0) { summary.hidden = true; summary.innerHTML = ''; return; }
    const chosen = interests.filter(item => state.selectedInterests.includes(item.id));
    const contributions = [...new Set(chosen.flatMap(item => item.contributions))];
    summary.hidden = false;
    summary.innerHTML = `<p class="eyebrow" style="color:#8ed5bb">YOUR MISSION</p><h3>مسیرهای مشارکت احتمالی تو</h3><p>بر اساس علاقه‌هایی که انتخاب کردی، این‌ها چند مسیر عملی برای شروع گفت‌وگو با تیم محلی هستند:</p><div class="summary-role-list">${chosen.map(item => `<span class="summary-role">${safe(item.faTitle)}</span>`).join('')}</div><ul class="summary-contributions">${contributions.map(item => `<li>${safe(item)}</li>`).join('')}</ul><p class="summary-disclaimer">این انتخاب‌ها صرفاً برای کشف علایق هستند و نقش‌ها و مسیرهای مشارکت قطعی نیستند.</p>`;
  }

  function renderFinal() {
    const contact = config.contactEmail ? `ایمیل: ${config.contactEmail}` : config.contactText;
    $('#footer-config-note').textContent = `${config.organizationName || 'IMSA Shiraz'} · ${contact || 'SCOME | Learn. Teach. Improve.'}`;
    const socialLinks = [
      { id: 'x-link', url: config.xUrl, label: 'شبکه X ↗' },
      { id: 'instagram-link', url: config.instagramUrl, label: 'Instagram ↗' },
      { id: 'telegram-link', url: config.telegramUrl, label: 'Telegram ↗' }
    ];
    socialLinks.forEach(({ id, url, label }) => {
      const link = $(`#${id}`);
      link.hidden = !url;
      if (url) { link.href = url; link.textContent = label; }
    });
    $('#social-placeholder').hidden = socialLinks.some(item => Boolean(item.url));
    const completion = $('#completion-box');
    completion.classList.toggle('is-done', state.completed[5]);
    $('#finish-journey').textContent = state.completed[5] ? 'تجربه ثبت شده است' : 'ثبت تکمیل تجربه';
    $('#finish-journey').disabled = state.completed[5];
    const registration = $('#join-invitation');
    if (registration && config.registrationUrl) {
      registration.href = config.registrationUrl;
      registration.target = '_blank';
      registration.rel = 'noreferrer noopener';
    }
  }

  function renderBadges() {
    const unlocked = state.badges;
    $('#badge-count').textContent = `${digits(unlocked.length)} نشان باز شده`;
    $('#badges-list').innerHTML = badgeDefinitions.map(badge => {
      const earned = unlocked.includes(badge.id);
      return `<div class="badge-item ${earned ? 'is-earned' : 'is-locked'}"><span class="badge-icon">${earned ? badge.icon : '·'}</span><span><b>${safe(badge.title)}</b><small>${earned ? 'باز شده' : safe(badge.hint)}</small></span></div>`;
    }).join('');
  }

  function renderAll() {
    renderGate(); renderProgress(); renderStages(); renderScenario(); renderBranches(); renderFields(); renderMissions(); renderInterests(); renderFinal(); renderBadges();
  }

  document.addEventListener('click', (event) => {
    const nav = event.target.closest('[data-stage-nav]');
    if (nav) { goToStage(nav.dataset.stageNav); return; }

    const answer = event.target.closest('[data-answer]');
    if (answer) {
      state.scenarioAnswer = answer.dataset.answer;
      if (award('scenario', 100, 'کنجکاو آموزشی')) state.completed[0] = true;
      saveState(); renderAll(); return;
    }

    const branchAnswer = event.target.closest('[data-branch-answer]');
    if (branchAnswer) {
      const branch = branchAnswer.dataset.branch;
      state.branchAnswers[branch] = branchAnswer.dataset.branchAnswer;
      award(`branch-${branch}`, 50);
      if (Object.keys(state.branchAnswers).length === 2) {
        state.completed[2] = true;
        award('branches-badge', 0, 'دو مسیر SCOME');
      }
      saveState(); renderAll(); return;
    }

    const next = event.target.closest('[data-next-stage]');
    if (next) {
      const stageComplete = next.dataset.stageComplete;
      if (stageComplete === '1') completeStage(1, 50, 'intro', 'SCOME Explorer');
      goToStage(next.dataset.nextStage); return;
    }

    const fieldToggle = event.target.closest('[data-field-id]');
    if (fieldToggle) {
      const id = fieldToggle.dataset.fieldId;
      state.openField = state.openField === id ? null : id;
      if (!state.exploredFields.includes(id)) {
        state.exploredFields.push(id);
        award(`field-${id}`, 20);
        if (state.exploredFields.length === fields.length) {
          state.completed[2] = true;
          award('fields-badge', 0, 'Medical Education Explorer');
          saveState(); renderAll();
          showToast('هر هفت حوزه را دیدی؛ نشان کاوشگر آموزش پزشکی باز شد.');
        }
      }
      saveState(); renderAll(); return;
    }

    const missionToggle = event.target.closest('[data-mission-id]');
    if (missionToggle) {
      const id = missionToggle.dataset.missionId;
      state.openMission = state.openMission === id ? null : id;
      if (!state.exploredMissions.includes(id)) state.exploredMissions.push(id);
      if (state.exploredMissions.length === missions.length) completeStage(3, 100, 'missions', 'طراح تغییر آموزشی');
      saveState(); renderAll(); return;
    }

    const interest = event.target.closest('[data-interest-id]');
    if (interest) {
      const id = interest.dataset.interestId;
      state.selectedInterests = state.selectedInterests.includes(id) ? state.selectedInterests.filter(item => item !== id) : [...state.selectedInterests, id];
      state.missionSummary = false;
      saveState(); renderAll(); return;
    }

    if (event.target.closest('#build-mission')) {
      if (!state.selectedInterests.length) return;
      state.missionSummary = true;
      completeStage(4, 50, 'mission-summary', 'همکار آموزش پزشکی');
      return;
    }

    if (event.target.closest('#finish-journey')) {
      completeStage(5, 0, 'finish', 'SCOME Explorer');
      return;
    }

    if (event.target.closest('#start-experience')) {
      const gate = $('#booklet-gate');
      gate.classList.add('is-opening');
      window.setTimeout(() => {
        state.entered = true;
        saveState(); renderAll();
        document.querySelector('.stage-shell').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 900);
      return;
    }

    if (event.target.closest('#join-invitation')) return;

    if (event.target.closest('#registration-cta') && event.target.closest('#registration-cta').getAttribute('aria-disabled') === 'true') {
      event.preventDefault(); showToast('لینک ثبت‌نام هنوز تنظیم نشده است؛ آن را در فایل config.js وارد کنید.'); return;
    }

    if (event.target.closest('#reset-progress')) {
      const shouldReset = window.confirm('پیشرفت و انتخاب‌های این تجربه پاک شود؟');
      if (!shouldReset) return;
      state = defaultState(); saveState(); renderAll(); goToStage(0); showToast('تجربه از ابتدا آماده شد.');
    }
  });

  renderAll();
})();
