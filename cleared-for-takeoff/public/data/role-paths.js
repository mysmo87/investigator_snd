/* =====================================================================
   CLEARED FOR TAKEOFF — AI LEARNING PATHS BY ROLE (content layer)

   The AI Learning Paths page follows SAS's "Explore SAS training tailored to your role":
   six roles, each with its description, three US labour-market figures (Lightcast, 2023, as
   published by SAS) and the learning paths, courses or tutorials SAS recommends for it.

   Source: https://www.sas.com/en_us/training/overview.html, checked on `reviewedOn`. The role
   descriptions, figures, titles and descriptions are SAS's own wording (Arabic is a translation).
   Every link was opened that day: the learning paths are SAS learning subscriptions with a free
   trial ("START FREE TRIAL", "Purchase this digital subscription" on each page). Re-check before
   an event: SAS changes its catalogue and prices.
   ===================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CFT_ROLE_PATHS = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SUB = 'subscription';
  const L = 'https://learn.sas.com/totara/program/view.php?id=';

  const UI = {
    kicker: { en: 'Explore AI Destinations', ar: 'استكشف وجهات الذكاء الاصطناعي' },
    title: { en: 'AI Learning Paths', ar: 'مسارات تعلّم الذكاء الاصطناعي' },
    text: { en: 'Explore training tailored to your role. Choose a role to see what the job involves and where to start.', ar: 'استكشف التدريب المصمم لدورك. اختر دوراً لتتعرف على طبيعة العمل ومن أين تبدأ.' },
    roles: { en: 'Roles', ar: 'الأدوار' },
    salary: { en: 'average salary', ar: 'متوسط الراتب' },
    growth: { en: 'projected job growth', ar: 'النمو المتوقع في الوظائف' },
    jobs: { en: 'jobs in 2022', ar: 'وظيفة في 2022' },
    statsNote: { en: 'Data from Lightcast, 2023, as published by SAS. Represents the US only.', ar: 'البيانات من Lightcast لعام 2023 كما نشرتها SAS، وتمثل الولايات المتحدة فقط.' },
    getStarted: { en: 'Is this you? Let’s get started.', ar: 'هل هذا أنت؟ لنبدأ.' },
    types: {
      path: { en: 'Learning path', ar: 'مسار تعليمي' },
      course: { en: 'Course', ar: 'دورة' },
      video: { en: 'Video tutorial', ar: 'فيديو تعليمي' }
    },
    costs: {
      subscription: { en: 'Learning subscription · free trial', ar: 'اشتراك تعليمي · تجربة مجانية' },
      inSubscription: { en: 'Part of the SAS Administration subscription', ar: 'ضمن اشتراك SAS Administration' },
      free: { en: 'Free video', ar: 'فيديو مجاني' },
      unknown: { en: 'See the course page for access', ar: 'راجع صفحة الدورة لمعرفة طريقة الوصول' }
    },
    provider: { en: 'SAS Learning', ar: 'SAS Learning' },
    open: { en: 'Open on your phone', ar: 'افتحه على هاتفك' },
    scan: { en: 'Scan to open it on your phone', ar: 'امسح الرمز لفتحه على هاتفك' },
    openPage: { en: 'Open the page', ar: 'فتح الصفحة' },
    external: { en: 'External training by SAS. Content, prices and certificates are set by SAS and may change; GDRFA does not operate this training.', ar: 'تدريب خارجي من SAS، والمحتوى والأسعار والشهادات تحددها SAS وقد تتغير، ولا تقدّم الإدارة العامة للإقامة وشؤون الأجانب هذا التدريب.' },
    source: { en: 'Source: SAS Training', ar: 'المصدر: تدريب SAS' },
    notSure: { en: 'Not sure where to start?', ar: 'لست متأكداً من أين تبدأ؟' },
    notSureText: { en: 'Answer three quick questions and get a personalised learning journey with your AI Access Card.', ar: 'أجب عن ثلاثة أسئلة سريعة واحصل على رحلة تعلّم مخصصة مع بطاقة دخول الذكاء الاصطناعي.' },
    startJourney: { en: 'Start My AI Journey', ar: 'ابدأ رحلتي في الذكاء الاصطناعي' },
    curated: { en: 'Also on this kiosk: curated AI tracks', ar: 'أيضاً على هذا الجهاز: مسارات ذكاء اصطناعي منتقاة' },
    curatedText: { en: 'Courses from SAS and other providers, grouped by topic.', ar: 'دورات من SAS ومزوّدين آخرين، مجمّعة حسب الموضوع.' }
  };

  const ROLES = [
    {
      id: 'programmer', icon: 'code', accent: '#46d2ff',
      title: { en: 'Programmer / Clinical Trials Programmer', ar: 'مبرمج / مبرمج التجارب السريرية' },
      lead: { en: 'If you’re a tech-savvy problem solver, a career in programming is for you.', ar: 'إذا كنت بارعاً في التقنية وتحب حل المشكلات، فإن مسيرة البرمجة تناسبك.' },
      text: { en: 'Write code to access, explore, prepare and analyze data. Take the first step toward learning programming for clinical trials, data science, machine learning and artificial intelligence with SAS training.', ar: 'اكتب الشيفرات للوصول إلى البيانات واستكشافها وتجهيزها وتحليلها، واتخذ خطوتك الأولى نحو تعلّم البرمجة للتجارب السريرية وعلوم البيانات وتعلّم الآلة والذكاء الاصطناعي مع تدريب SAS.' },
      stats: { salary: 127400, growth: 60.4, jobs: 6904 },
      items: [
        { type: 'path', cost: SUB, url: L + '28', title: 'SAS® Programming',
          text: { en: 'For programmers, statistical programmers and data analysts who want to build a strong SAS programming foundation to manipulate data, perform complex queries and simple analyses, and create reports.', ar: 'للمبرمجين والمبرمجين الإحصائيين ومحللي البيانات الراغبين في بناء أساس متين في برمجة SAS لمعالجة البيانات وتنفيذ الاستعلامات المعقدة والتحليلات البسيطة وإعداد التقارير.' } },
        { type: 'path', cost: SUB, url: L + '19', title: 'SAS® Advanced Programming',
          text: { en: 'For programmers, statistical programmers and data analysts who want to learn advanced programming techniques, how to process data using Structured Query Language (SQL) and use the SAS macro facility.', ar: 'للمبرمجين والمبرمجين الإحصائيين ومحللي البيانات الراغبين في تعلّم تقنيات البرمجة المتقدمة، ومعالجة البيانات بلغة الاستعلام البنيوية (SQL)، واستخدام وحدات الماكرو في SAS.' } },
        { type: 'path', cost: SUB, url: L + '67', title: 'SAS® Studio',
          text: { en: 'For SAS programmers, statistical programmers and novice users who want to use SAS Studio to develop SAS code, build visual flows to process data or perform basic statistical analysis.', ar: 'لمبرمجي SAS والمبرمجين الإحصائيين والمستخدمين الجدد الراغبين في استخدام SAS Studio لكتابة شيفرات SAS أو بناء مسارات مرئية لمعالجة البيانات أو إجراء تحليلات إحصائية أساسية.' } },
        { type: 'path', cost: SUB, url: L + '201', title: 'SAS® Clinical Trials',
          text: { en: 'Designed for professionals in clinical trials, data management, or biostatistics, this course uses synthetic data, demos, and exercises to teach effective SAS use for managing and analyzing trial data.', ar: 'مصمم للعاملين في التجارب السريرية أو إدارة البيانات أو الإحصاء الحيوي، ويستخدم بيانات اصطناعية وعروضاً وتمارين لتعليم الاستخدام الفعّال لـ SAS في إدارة بيانات التجارب وتحليلها.' } }
      ],
      more: { url: 'https://learn.sas.com/programming', label: { en: 'More for programmers', ar: 'المزيد للمبرمجين' } }
    },
    {
      id: 'data-scientist', icon: 'insight', accent: '#7fb2ff',
      title: { en: 'Data Scientist', ar: 'عالم بيانات' },
      lead: { en: 'If your superpower is turning data into insights, a career in data science is for you.', ar: 'إذا كانت قوتك الخارقة تحويل البيانات إلى رؤى، فإن مسيرة علوم البيانات تناسبك.' },
      text: { en: 'Data scientists work with structured and unstructured data, build and test models with AI from SAS, and share their work with technical and nontechnical audiences. SAS courses give you the skills you need to succeed.', ar: 'يعمل علماء البيانات مع البيانات المنظمة وغير المنظمة، ويبنون النماذج ويختبرونها بالذكاء الاصطناعي من SAS، ويشاركون نتائجهم مع الجمهور التقني وغير التقني. وتمنحك دورات SAS المهارات التي تحتاجها للنجاح.' },
      stats: { salary: 127900, growth: 78.8, jobs: 76523 },
      items: [
        { type: 'path', cost: SUB, url: L + '19', title: 'Advanced Programming Professional',
          text: { en: 'Includes everything that you need to master advanced SAS programming and data analytics techniques while working towards your SAS Advanced Programming Professional certification.', ar: 'يتضمن كل ما تحتاجه لإتقان تقنيات برمجة SAS المتقدمة وتحليل البيانات أثناء سعيك للحصول على شهادة SAS Advanced Programming Professional.' } },
        { type: 'path', cost: SUB, url: L + '167', title: 'AI for Machine Learning Engineers',
          text: { en: 'For data scientists, statisticians, modelers, machine learning engineers, and others who use large data and complex analytics to drive mission-critical decisions. The subscription provides the learning and tools you need to effectively manage all aspects of the analytics lifecycle, from data to modeling to deployment.', ar: 'لعلماء البيانات والإحصائيين ومطوري النماذج ومهندسي تعلّم الآلة وغيرهم ممن يستخدمون البيانات الضخمة والتحليلات المعقدة لاتخاذ قرارات حاسمة. ويوفر الاشتراك التعلّم والأدوات اللازمة لإدارة جميع مراحل دورة حياة التحليلات بفعالية، من البيانات إلى النمذجة إلى النشر.' } },
        { type: 'path', cost: SUB, url: L + '76', title: 'AI and Machine Learning Professional',
          text: { en: 'Designed for data scientists who want to learn to apply AI and machine learning to business problems and understand each step of the analytical life cycle.', ar: 'مصمم لعلماء البيانات الراغبين في تعلّم تطبيق الذكاء الاصطناعي وتعلّم الآلة على مشكلات الأعمال، وفهم كل خطوة من دورة حياة التحليلات.' } }
      ],
      more: null
    },
    {
      id: 'ml-engineer', icon: 'neural', accent: '#b9a6ff',
      title: { en: 'Machine Learning Engineer', ar: 'مهندس تعلّم الآلة' },
      lead: { en: 'If you’re an analytical thinker looking to enter the high-demand field of AI and automation, a career as a machine learning engineer is for you.', ar: 'إذا كنت صاحب تفكير تحليلي وتتطلع إلى دخول مجال الذكاء الاصطناعي والأتمتة الذي يشهد طلباً كبيراً، فإن مسيرة مهندس تعلّم الآلة تناسبك.' },
      text: { en: 'Build and deploy models while ensuring strong governance. Develop analytics-driven approaches to business problems and gain an in-depth understanding of the analytical life cycle with SAS courses for machine learning engineers.', ar: 'ابنِ النماذج وانشرها مع ضمان حوكمة قوية، وطوّر مناهج قائمة على التحليلات لمعالجة مشكلات الأعمال، واكتسب فهماً عميقاً لدورة حياة التحليلات مع دورات SAS لمهندسي تعلّم الآلة.' },
      stats: { salary: 140200, growth: 71.1, jobs: 21794 },
      items: [
        { type: 'path', cost: SUB, url: L + '167', title: 'AI for Machine Learning Engineers',
          text: { en: 'For data scientists, statisticians, modelers, machine learning engineers, and others who use large data and complex analytics to drive mission-critical decisions. The subscription provides the learning and tools you need to effectively manage all aspects of the analytics lifecycle, from data to modeling to deployment.', ar: 'لعلماء البيانات والإحصائيين ومطوري النماذج ومهندسي تعلّم الآلة وغيرهم ممن يستخدمون البيانات الضخمة والتحليلات المعقدة لاتخاذ قرارات حاسمة. ويوفر الاشتراك التعلّم والأدوات اللازمة لإدارة جميع مراحل دورة حياة التحليلات بفعالية، من البيانات إلى النمذجة إلى النشر.' } },
        { type: 'path', cost: SUB, url: L + '164', title: 'Machine Learning for Business Leaders',
          text: { en: 'The ultimate AI primer for executives, managers, directors, and other leaders who are responsible for making decisions that are informed by AI systems.', ar: 'المدخل الأمثل إلى الذكاء الاصطناعي للتنفيذيين والمديرين وغيرهم من القادة المسؤولين عن اتخاذ قرارات تستند إلى أنظمة الذكاء الاصطناعي.' } },
        { type: 'path', cost: SUB, url: L + '76', title: 'AI and Machine Learning Professional',
          text: { en: 'Designed for data scientists who want to learn to apply AI and machine learning to business problems and understand each step of the analytical life cycle.', ar: 'مصمم لعلماء البيانات الراغبين في تعلّم تطبيق الذكاء الاصطناعي وتعلّم الآلة على مشكلات الأعمال، وفهم كل خطوة من دورة حياة التحليلات.' } }
      ],
      more: { url: 'https://learn.sas.com/machine_learning', label: { en: 'More for machine learning engineers', ar: 'المزيد لمهندسي تعلّم الآلة' } }
    },
    {
      id: 'administrator', icon: 'server', accent: '#3be3a1',
      title: { en: 'Administrator', ar: 'مسؤول الأنظمة' },
      lead: { en: 'If you’re the go-to person for tech troubleshooting, a career as a SAS administrator is for you.', ar: 'إذا كنت المرجع الأول لحل المشكلات التقنية، فإن مسيرة مسؤول أنظمة SAS تناسبك.' },
      text: { en: 'Install and configure SAS software, monitor system performance and stay up to date on the latest SAS developments. Support users by managing access and finding solutions with SAS courses for administrators.', ar: 'ثبّت برمجيات SAS وهيّئها، وراقب أداء الأنظمة، وابقَ على اطلاع بأحدث تطورات SAS، وادعم المستخدمين بإدارة صلاحيات الوصول وإيجاد الحلول مع دورات SAS للمسؤولين.' },
      stats: { salary: 87500, growth: 7.2, jobs: 23768 },
      items: [
        { type: 'course', cost: 'unknown', url: 'https://learn.sas.com/course/view.php?id=526', title: 'SAS® Viya® Administration',
          text: { en: 'This course is an introduction to the SAS Viya environment. This course provides essential topics for SAS Viya administration and demonstrates how to perform administration tasks using SAS Environment Manager and the command-line interface.', ar: 'مقدمة إلى بيئة SAS Viya، تتناول الموضوعات الأساسية لإدارتها وتوضح كيفية تنفيذ مهام الإدارة باستخدام SAS Environment Manager وواجهة سطر الأوامر.' } },
        { type: 'course', cost: 'inSubscription', url: 'https://learn.sas.com/course/view.php?id=511', title: 'SAS® 9 Administration: Getting Started',
          text: { en: 'This course provides an overview of administering SAS® 9. You’ll learn to identify the components of the SAS® 9 environment, explain how it integrates with SAS Viya, manage users, groups and more.', ar: 'نظرة عامة على إدارة SAS 9: ستتعلم التعرف على مكونات بيئة SAS 9، وشرح تكاملها مع SAS Viya، وإدارة المستخدمين والمجموعات وغير ذلك.' } },
        { type: 'path', cost: SUB, url: L + '73', title: 'SAS® Administration',
          text: { en: 'Learn everything you need to know to install and configure SAS software, monitor system performance and troubleshoot issues.', ar: 'تعلّم كل ما تحتاج معرفته لتثبيت برمجيات SAS وتهيئتها، ومراقبة أداء الأنظمة، وحل المشكلات.' } }
      ],
      more: { url: 'https://learn.sas.com/administration', label: { en: 'More for administrators', ar: 'المزيد للمسؤولين' } }
    },
    {
      id: 'business-analyst', icon: 'dashboard', accent: '#f4d88f',
      title: { en: 'Business Analyst', ar: 'محلل أعمال' },
      lead: { en: 'If you’re passionate about uncovering opportunities hidden deep in data, a career as a business analyst is for you.', ar: 'إذا كنت شغوفاً باكتشاف الفرص الكامنة في أعماق البيانات، فإن مسيرة محلل الأعمال تناسبك.' },
      text: { en: 'Build UI-based advanced analytics and machine learning and create dashboards to deliver better business intelligence to everyone in your org.', ar: 'أنشئ تحليلات متقدمة ونماذج تعلّم آلة عبر واجهات مرئية، وصمّم لوحات معلومات تقدّم ذكاء أعمال أفضل لكل من في مؤسستك.' },
      stats: { salary: 92600, growth: 27.6, jobs: 242051 },
      items: [
        { type: 'path', cost: SUB, url: L + '70', title: 'SAS® Enterprise Guide® and SAS Office Analytics',
          text: { en: 'For programmers, statistical programmers and novice users who want to use SAS Enterprise Guide to write and run SAS code and SAS Office Analytics to enable SAS in Microsoft Office products.', ar: 'للمبرمجين والمبرمجين الإحصائيين والمستخدمين الجدد الراغبين في استخدام SAS Enterprise Guide لكتابة شيفرات SAS وتشغيلها، وSAS Office Analytics لتفعيل SAS داخل منتجات Microsoft Office.' } },
        { type: 'path', cost: SUB, url: L + '31', title: 'SAS® Visual Analytics',
          text: { en: 'For business analysts, predictive modelers and data scientists who want to use SAS Visual Analytics for data visualization, data exploration and analytics, and SAS Visual Statistics for model fitting.', ar: 'لمحللي الأعمال ومطوري النماذج التنبؤية وعلماء البيانات الراغبين في استخدام SAS Visual Analytics لتصوير البيانات واستكشافها وتحليلها، وSAS Visual Statistics لبناء النماذج.' } },
        { type: 'path', cost: SUB, url: L + '58', title: 'SAS® Statistics Foundations',
          text: { en: 'Designed for professionals, data analysts, statisticians and scientists who want to be able to communicate about data more confidently and perform common statistical analysis.', ar: 'مصمم للمهنيين ومحللي البيانات والإحصائيين والعلماء الراغبين في التحدث عن البيانات بثقة أكبر وإجراء التحليلات الإحصائية الشائعة.' } }
      ],
      more: { url: 'https://learn.sas.com/business_analyst_training', label: { en: 'More for business analysts', ar: 'المزيد لمحللي الأعمال' } }
    },
    {
      id: 'data-engineer', icon: 'pipeline', accent: '#2e8bff',
      title: { en: 'Data Engineer', ar: 'مهندس بيانات' },
      lead: { en: 'You’re the foundation of successful analytics, ensuring data is highly usable when it reaches data scientists.', ar: 'أنت أساس نجاح التحليلات، إذ تضمن أن تصل البيانات إلى علماء البيانات جاهزة تماماً للاستخدام.' },
      text: { en: 'SAS courses teach you to build scalable data pipelines to deliver trusted, high-quality insights while ensuring compliance and governance of analytic assets.', ar: 'تعلّمك دورات SAS بناء مسارات بيانات قابلة للتوسع تقدّم رؤى موثوقة وعالية الجودة، مع ضمان الامتثال وحوكمة الأصول التحليلية.' },
      stats: { salary: 100300, growth: 50.5, jobs: 82371 },
      items: [
        { type: 'path', cost: SUB, url: L + '22', title: 'SAS® Data Engineering',
          text: { en: 'These data engineering courses are designed for programmers, data engineers, data integration developers and data quality stewards using SAS for their data engineering solution.', ar: 'دورات هندسة بيانات مصممة للمبرمجين ومهندسي البيانات ومطوري تكامل البيانات ومسؤولي جودة البيانات الذين يستخدمون SAS في حلول هندسة البيانات.' } },
        { type: 'path', cost: SUB, url: L + '13', title: 'SAS® 9 Data Management',
          text: { en: 'Improve, integrate, manage and govern your data in SAS® 9. Learn to create rules, collaborate with other teams and manage metadata to run analytics for better decision making.', ar: 'حسّن بياناتك وادمجها وأدرها وحوكمها في SAS 9، وتعلّم إنشاء القواعد والتعاون مع الفرق الأخرى وإدارة البيانات الوصفية لتشغيل التحليلات واتخاذ قرارات أفضل.' } },
        { type: 'video', cost: 'free', url: 'https://www.youtube.com/watch?v=LZJrmw85rd4', title: 'SAS® Studio Engineer, DataOps',
          text: { en: 'We’ll show you what’s new, including API and SDK abilities for natural language explanation of your data in SAS Visual Analytics and Microsoft Teams integration for added collaboration with SAS Model Manager.', ar: 'نعرض لك الجديد، ومنه قدرات واجهات البرمجة وأدوات التطوير لشرح بياناتك باللغة الطبيعية في SAS Visual Analytics، والتكامل مع Microsoft Teams لتعاون أكبر مع SAS Model Manager.' } }
      ],
      more: { url: 'https://learn.sas.com/data_management', label: { en: 'More for data engineers', ar: 'المزيد لمهندسي البيانات' } }
    }
  ];

  return {
    version: 'ROLE_PATHS_V1', reviewedOn: '2026-12-03',
    source: { title: 'SAS Training: Explore SAS training tailored to your role', url: 'https://www.sas.com/en_us/training/overview.html' },
    ui: UI, roles: ROLES
  };
});
