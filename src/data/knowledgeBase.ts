import type { Article, LearningPath, Topic } from '../types/shubuhat';

export const GENERATED_IMAGES = {
  heroClarity: '/src/assets/images/hero_clarity_light_1797292442623.jpg',
  libraryStudy: '/src/assets/images/library_archival_study_1797292443179.jpg',
  philosophyPrism: '/src/assets/images/philosophy_prism_reason_1797292442954.jpg',
  comparativeManuscripts: '/src/assets/images/comparative_manuscripts_1797292443176.jpg',
};

export const TOPICS: Topic[] = [
  {
    id: 'existence-of-god',
    order: 1,
    titleAr: 'وجود الله والإلحاد',
    titleEn: 'Existence of God & Atheism',
    titleFr: 'Existence de Dieu & Athéisme',
    descriptionAr: 'فحص البراهين العقلية والكونية والوجودية على وجود الخالق ومناقشة الأسس الفلسفية للإلحاد واللاأدرية.',
    descriptionEn: 'Examining cosmological, contingency, and rational arguments for God alongside philosophical atheism.',
    descriptionFr: 'Examen des arguments cosmologiques et rationnels de l’existence de Dieu face à l’athéisme.',
    keyQuestions: ['هل يمكن إثبات وجود الخالق بالعقل؟', 'من خلق الخالق؟'],
    recommendedPathId: 'proofs-of-god',
  },
  {
    id: 'quran-source',
    order: 2,
    titleAr: 'القرآن الكريم ومصدره',
    titleEn: 'The Quran & Its Source',
    titleFr: 'Le Coran et son origine',
    descriptionAr: 'دراسة تاريخ النص القرآني، المخطوطات المبكرة، البنية البلاغية، وفحص فرضيات المصدر البشري مقابل الوحي.',
    descriptionEn: 'Textual history of the Quran, early manuscripts, literary structure, and hypotheses regarding its source.',
    descriptionFr: 'Histoire textuelle du Coran, manuscrits anciens et examen des hypothèses sur son origine.',
    keyQuestions: ['هل القرآن من تأليف محمد؟', 'كيف نتحقق من حفظ النص القرآني؟'],
    recommendedPathId: 'understanding-quran',
  },
  {
    id: 'prophethood-seerah',
    order: 3,
    titleAr: 'النبوة والسيرة',
    titleEn: 'Prophethood & Seerah',
    titleFr: 'Prophétie & Sîra',
    descriptionAr: 'دلائل النبوة في السيرة النبوية، السياق التاريخي للبعثة، وتحليل الاعتراضات التاريخية على الوقائع النبوية.',
    descriptionEn: 'Evidences of prophethood, historical context of seventh-century Arabia, and Seerah methodology.',
    descriptionFr: 'Preuves de la prophétie, contexte historique et méthodologie d’étude de la biographie prophétique.',
    keyQuestions: ['ما معايير التمييز بين مدعي النبوة والنبي الصادق؟'],
    recommendedPathId: 'truth-seeker',
  },
  {
    id: 'sunnah-hadith',
    order: 4,
    titleAr: 'السنة النبوية والحديث',
    titleEn: 'Sunnah & Hadith Sciences',
    titleFr: 'Sunna & Sciences du Hadith',
    descriptionAr: 'منهجية المحدثين في نقد الإسناد والمتن، وتاريخ تدوين السنة، ومعالجة الإشكالات المتعلقة بالروايات.',
    descriptionEn: 'Hadith criticism methodology (isnad and matn), early compilation history, and textual scrutiny.',
    descriptionFr: 'Critique de l’isnâd et du matn, histoire de la compilation et analyse des récits prophétiques.',
    keyQuestions: ['كيف جُمعت الأحاديث بعد وفاة النبي ﷺ وكيف نتحقق من صحتها؟'],
    recommendedPathId: 'critical-thinking',
  },
  {
    id: 'islam-christianity',
    order: 5,
    titleAr: 'الإسلام والمسيحية',
    titleEn: 'Islam & Christianity',
    titleFr: 'Islam & Christianisme',
    descriptionAr: 'دراسة مقارنة في التوحيد والتثليث، شخصية المسيح عيسى عليه السلام، وتاريخ نصوص العهد الجديد.',
    descriptionEn: 'Comparative theology on monotheism, Trinity, Christology, and New Testament textual transmission.',
    descriptionFr: 'Théologie comparée sur le monothéisme, la Trinité, la christologie et l’histoire des Évangiles.',
    keyQuestions: ['ما أوجه الاتفاق والاختلاف الجوهرية حول شخصية المسيح عليه السلام؟'],
    recommendedPathId: 'christianity-islam',
  },
  {
    id: 'islam-judaism',
    order: 6,
    titleAr: 'الإسلام واليهودية',
    titleEn: 'Islam & Judaism',
    titleFr: 'Islam & Judaïsme',
    descriptionAr: 'العلاقة التاريخية واللاهوتية مع التراث العبري، مفهوم النبوة والشريعة، ومراجعة النصوص المقارنة.',
    descriptionEn: 'Theological and historical dialogue with Jewish scripture, law, and prophetic tradition.',
    descriptionFr: 'Dialogue théologique et historique avec la tradition hébraïque, la Loi et les prophètes.',
    keyQuestions: ['كيف يفسّر الإسلام العلاقة مع أنبياء بني إسرائيل والتوراة؟'],
    recommendedPathId: 'christianity-islam',
  },
  {
    id: 'science-religion',
    order: 7,
    titleAr: 'العلم والدين',
    titleEn: 'Science & Religion',
    titleFr: 'Science & Religion',
    descriptionAr: 'العلاقة المنهجية بين البحث التجريبي والوحي، حدود التفسير المادي، التطور، والضبط الدقيق للكون.',
    descriptionEn: 'Methodological boundaries between empirical science and theology, fine-tuning, and biological evolution.',
    descriptionFr: 'Frontières méthodologiques entre science empirique et théologie, ajustement fin et évolution.',
    keyQuestions: ['هل يتعارض التطور البيولوجي مع التصور الإسلامي للخلق؟'],
    recommendedPathId: 'atheism-to-faith',
  },
  {
    id: 'women-family',
    order: 8,
    titleAr: 'المرأة والأسرة في الإسلام',
    titleEn: 'Women & Family in Islam',
    titleFr: 'Femmes & Famille en Islam',
    descriptionAr: 'تحليل منظومة الحقوق والواجبات الأسرية، الميراث، الشهادة، والقوامة ضمن البنية التشريعية والاجتماعية.',
    descriptionEn: 'Examining inheritance, legal agency, family structure, and normative text versus historical custom.',
    descriptionFr: 'Analyse des droits, de l’héritage et du statut juridique entre textes fondateurs et coutumes.',
    keyQuestions: ['ما الحكمة التشريعية والبنيوية وراء نظام المواريث وتكاليف الأسرة؟'],
    recommendedPathId: 'truth-seeker',
  },
  {
    id: 'sharia-rights',
    order: 9,
    titleAr: 'الشريعة والحقوق والحريات',
    titleEn: 'Sharia, Rights & Freedoms',
    titleFr: 'Charia, Droits & Libertés',
    descriptionAr: 'مقاصد الشريعة، حرية المعتقد، التعددية الدينية، وفهم الحدود والعقوبات في سياقها الفقهي والقضائي.',
    descriptionEn: 'Objectives of Sharia (Maqasid), freedom of conscience, pluralism, and judicial principles.',
    descriptionFr: 'Finalités de la Charia, liberté de conscience, pluralisme et principes judiciaires.',
    keyQuestions: ['كيف توازن الشريعة بين حرية المعتقد والنظام العام؟'],
    recommendedPathId: 'critical-thinking',
  },
  {
    id: 'predestination-evil',
    order: 10,
    titleAr: 'القضاء والقدر ومشكلة الشر',
    titleEn: 'Predestination & Problem of Evil',
    titleFr: 'Prédestination & Problème du Mal',
    descriptionAr: 'معالجة إشكالية الألم والشر في العالم، ومعنى العلم الإلهي المسبق وعلاقته بحرية الاختيار الإنساني.',
    descriptionEn: 'Addressing suffering, divine omnipotence, foreknowledge, and human moral responsibility.',
    descriptionFr: 'Analyse de la souffrance, de la toute-puissance divine et de la responsabilité morale humaine.',
    keyQuestions: ['هل وجود الشر يتعارض مع وجود الله؟', 'كيف نفهم مسألة القضاء والقدر؟'],
    recommendedPathId: 'proofs-of-god',
  },
  {
    id: 'islamic-history',
    order: 11,
    titleAr: 'التاريخ الإسلامي',
    titleEn: 'Islamic History',
    titleFr: 'Histoire Islamique',
    descriptionAr: 'قراءة نقدية موثقة لانتشار الإسلام، الفتوحات، التعايش الحضاري، والتمييز بين النص والتجربة السياسية.',
    descriptionEn: 'Critical historical assessment of Islamic expansion, civilizational coexistence, and political realities.',
    descriptionFr: 'Lecture historique critique de l’expansion, de la coexistence et du politique en terre d’Islam.',
    keyQuestions: ['هل الإسلام انتشر بالسيف؟'],
    recommendedPathId: 'truth-seeker',
  },
  {
    id: 'philosophy-reason',
    order: 12,
    titleAr: 'الفلسفة والعقل',
    titleEn: 'Philosophy & Reason',
    titleFr: 'Philosophie & Raison',
    descriptionAr: 'مناهج المعرفة، العلاقة بين العقل والنقل في التراث الإسلامي، المنطق، ومحدودية النزعة التجريبية الصرفة.',
    descriptionEn: 'Epistemology, harmony of reason and revelation in Islamic thought, and critique of pure scientism.',
    descriptionFr: 'Épistémologie, rapport entre raison et révélation, logique et limites du scientisme.',
    keyQuestions: ['ما مكانة العقل في الإسلام وهل يتعارض مع الإيمان؟'],
    recommendedPathId: 'critical-thinking',
  },
  {
    id: 'ethics-values',
    order: 13,
    titleAr: 'الأخلاق والقيم',
    titleEn: 'Ethics & Values',
    titleFr: 'Éthique & Valeurs',
    descriptionAr: 'أساس الأخلاق الموضوعية، هل توجد قيم أخلاقية ملزمة دون مرجعية متعالية، ومقارنة المنظومات الأخلاقية.',
    descriptionEn: 'Foundations of objective moral values, secular metaethics, and Islamic moral philosophy.',
    descriptionFr: 'Fondements des valeurs morales objectives et philosophie morale comparée.',
    keyQuestions: ['هل يمكن تأسيس أخلاق موضوعية ملزمة في غياب مرجعية إلهية؟'],
    recommendedPathId: 'atheism-to-faith',
  },
  {
    id: 'contemporary-secularism',
    order: 14,
    titleAr: 'الشبهات المعاصرة والعلمانية',
    titleEn: 'Contemporary Doubts & Secularism',
    titleFr: 'Questions Contemporaines & Laïcité',
    descriptionAr: 'تفكيك الإشكالات المرتبطة بالحداثة، النسبية المعرفية، العلمانية، وأزمة المعنى في العالم المعاصر.',
    descriptionEn: 'Deconstructing modernity critiques, epistemic relativism, secularism, and existential meaning.',
    descriptionFr: 'Déconstruction des enjeux de modernité, relativisme, sécularisme et quête de sens.',
    keyQuestions: ['لماذا توجد اختلافات في الأديان؟', 'ما الفرق بين العلمانية المحايدة والعلمانية الإقصائية؟'],
    recommendedPathId: 'atheism-to-faith',
  },
];

export const SEARCH_EXAMPLES: string[] = [
  'هل وجود الشر يتعارض مع وجود الله؟',
  'هل القرآن من تأليف محمد؟',
  'لماذا توجد اختلافات في الأديان؟',
  'هل يمكن إثبات وجود الخالق بالعقل؟',
  'كيف نفهم مسألة القضاء والقدر؟',
  'هل الإسلام انتشر بالسيف؟',
];

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'truth-seeker',
    title: 'رحلة الباحث عن الحقيقة',
    audience: 'للمتشككين والباحثين من خلفيات متنوعة',
    description: 'مسار تأسيسي هادئ ينتقل من سؤال المعنى ومنهجية التحقق المعرفي إلى فحص أدلة الإيمان والنبوة.',
    estimatedHours: 4,
    steps: [
      {
        id: 'ts-1',
        title: 'ضبط بوصلة السؤال والمنهج المعرفي',
        summary: 'لماذا لا يكفي الشك المجرد، وكيف نميّز بين الدليل العقلي والنزعة الانفعالية؟',
        articleId: 'rational-proof-of-creator',
        reflectionPrompt: 'ما المعيار الذي تعتمده حالياً لقبول أي فكرة وجودية أو رفضها؟',
      },
      {
        id: 'ts-2',
        title: 'الرسالة الخاتمة وتوثيق النص القرآني',
        summary: 'فحص تاريخ النص القرآني وفرضيات مصدره بموضوعية تاريخية وأدبية.',
        articleId: 'quran-source-authorship',
        reflectionPrompt: 'ما التفسير الأكثر اتساقاً مع السياق التاريخي والبنية النصية للقرآن؟',
      },
      {
        id: 'ts-3',
        title: 'تفسير التعدد الديني واختلاف الشرائع',
        summary: 'لماذا توجد اختلافات بين الأديان وكيف يعالج الإسلام قضية التنوع الديني؟',
        articleId: 'religious-diversity-differences',
        reflectionPrompt: 'هل يعني وجود اختلافات بين الأديان عدم وجود حقيقة دينية موضوعية؟',
      },
      {
        id: 'ts-4',
        title: 'الاختبار التاريخي: انتشار الإسلام والحرية الدينية',
        summary: 'تفكيك دعوى انتشار الإسلام بالسيف عبر المصادر التاريخية المحايدة.',
        articleId: 'islam-spread-by-sword',
        reflectionPrompt: 'ما الفارق بين التوسع السياسي للإمبراطوريات واعتناق الشعوب للعقيدة؟',
      },
    ],
  },
  {
    id: 'atheism-to-faith',
    title: 'من الإلحاد إلى دراسة الإيمان',
    audience: 'للملحدين واللاأدريين والمفكرين العلمانيين',
    description: 'دراسة نقدية لحدود التفسير المادي والعلموي، وفحص الضبط الدقيق والأخلاق الموضوعية والمعنى.',
    estimatedHours: 5,
    steps: [
      {
        id: 'af-1',
        title: 'حدود المنهج التجريبي والمادية الفلسفية',
        summary: 'الفرق الجوهري بين العلم كمنهج رصد تجريبي والمذهب المادي كفلسفة شاملة.',
        articleId: 'rational-proof-of-creator',
        reflectionPrompt: 'هل كل حقيقة وجودية أو منطقية قابلة للقياس في المختبر؟',
      },
      {
        id: 'af-2',
        title: 'إشكالية الشر والمعاناة في العالم',
        summary: 'هل يتناقض وجود الألم منطقياً أو احتمالياً مع وجود خالق حكيم ورحيم؟',
        articleId: 'problem-of-evil',
        reflectionPrompt: 'هل نفترض ضمنياً أننا نحيط بكل الحكمة الممكنة من وراء وقوع الابتلاءات؟',
      },
      {
        id: 'af-3',
        title: 'العلم الحديث والتطور والتصور الإيماني',
        summary: 'تفكيك صراع العلم والدين المزعوم وفصل المعطى العلمي عن التوظيف الأيديولوجي.',
        articleId: 'evolution-and-islamic-creation',
        reflectionPrompt: 'أين ينتهي الوصف البيولوجي للآليات وأين يبدأ التفسير الفلسفي للغائية؟',
      },
    ],
  },
  {
    id: 'proofs-of-god',
    title: 'مدخل إلى براهين وجود الله',
    audience: 'للمهتمين بالفلسفة وعلم الكلام والمنطق',
    description: 'قراءة معمقة في برهان الإمكان والحدوث والضبط الدقيق والوعي في التراث الكلامي والفلسفة التحليلية.',
    estimatedHours: 4,
    steps: [
      {
        id: 'pg-1',
        title: 'برهان الإمكان والحدوث الكوني',
        summary: 'استدلال ابن سينا والغزالي على استحالة التسلسل اللانهائي للممكنات ووجوب واجب الوجود.',
        articleId: 'rational-proof-of-creator',
        reflectionPrompt: 'لماذا يقتضي الممكن الذي يقبل الوجود والعدم مرجحاً خارجاً عن سلسلة الممكنات؟',
      },
      {
        id: 'pg-2',
        title: 'القدر والحكمة ومسألة الشر',
        summary: 'التوفيق بين كمال القدرة والحكمة الإلهية وحرية الاختيار الإنساني.',
        articleId: 'problem-of-evil',
        reflectionPrompt: 'كيف يغيّر إدراك معنى الدار الآخرة والاختبار ميزان تقييم الألم المؤقت؟',
      },
      {
        id: 'pg-3',
        title: 'القضاء والقدر ومسؤولية الإنسان الأخلاقية',
        summary: 'حل إشكال الجبر والاختيار عبر التمييز بين العلم الكاشف والإرادة الخالقة وكسب العبد.',
        articleId: 'predestination-free-will',
        reflectionPrompt: 'هل علم الله المسبق باختيارك يسلبك القدرة على الاختيار وقت الفعل؟',
      },
    ],
  },
  {
    id: 'understanding-quran',
    title: 'فهم القرآن ومصدره',
    audience: 'للباحثين في النص القرآني والاستشراق',
    description: 'دراسة تاريخ الجمع، القراءات، المخطوطات المبكرة، وتحليل الفرضيات البديلة حول مصدر القرآن.',
    estimatedHours: 3,
    steps: [
      {
        id: 'uq-1',
        title: 'فحص فرضيات مصدر القرآن الكريم',
        summary: 'اختبار فرضيات التأليف الذاتي أو الاقتباس التاريخي مقارنة بفرضية الوحي.',
        articleId: 'quran-source-authorship',
        reflectionPrompt: 'كيف أمكن لنص نزل منجّماً عبر ٢٣ عاماً أن يحافظ على هذا الاتساق البنيوي؟',
      },
      {
        id: 'uq-2',
        title: 'القرآن والكتاب المقدس: دراسة نصية مقارنة',
        summary: 'مقارنة تاريخ التدوين والانتقال النصي بين الوحي القرآني والنصوص الكتابية.',
        articleId: 'jesus-and-revelation-comparative',
        reflectionPrompt: 'ما الفارق المنهجي بين التواتر الجماعي الشفهي والكتابي وبين انتقال النسخ الفردية؟',
      },
    ],
  },
  {
    id: 'christianity-islam',
    title: 'المسيحية والإسلام: دراسة مقارنة',
    audience: 'للمسيحيين والباحثين في مقارنة الأديان',
    description: 'حوار معرفي هادئ حول التوحيد والمسيح والوحي وتاريخ المجامع الكنسية بمصادر أولية موثقة.',
    estimatedHours: 4,
    steps: [
      {
        id: 'ci-1',
        title: 'شخصية عيسى عليه السلام ومفهوم الوحي',
        summary: 'قراءة مقارنة دقيقة بين الكرستولوجيا النيقية والتصور القرآني للمسيح.',
        articleId: 'jesus-and-revelation-comparative',
        reflectionPrompt: 'كيف تتعامل الأناجيل الإزائية مع علاقة المسيح بالآب مقارنة بالتطورات اللاحقة؟',
      },
      {
        id: 'ci-2',
        title: 'لماذا توجد اختلافات في الأديان؟',
        summary: 'رؤية فلسفية وتاريخية لتعدد الأديان ومفهوم الدين الفطري الواحد.',
        articleId: 'religious-diversity-differences',
        reflectionPrompt: 'ما العوامل التاريخية التي تسهم في تباين الشرائع مع بقاء أصل التوحيد؟',
      },
    ],
  },
  {
    id: 'critical-thinking',
    title: 'أساسيات التفكير النقدي',
    audience: 'للطلاب والشباب والمثقفين',
    description: 'أدوات منطقية لكشف المغالطات الشائعة في الشبهات المعاصرة والتفريق بين الحقيقة والتأويل.',
    estimatedHours: 3,
    steps: [
      {
        id: 'ct-1',
        title: 'التمييز بين النص وتطبيقات التاريخ',
        summary: 'نموذج تطبيقي على قضية المرأة والأسرة في الإسلام لفصل التشريع عن العرف الاجتماعي.',
        articleId: 'women-rights-sharia-context',
        reflectionPrompt: 'متى نُنسب ممارسة تاريخية إلى أصل التشريع ومتى نردها إلى السياق الاجتماعي؟',
      },
      {
        id: 'ct-2',
        title: 'تحرير محل النزاع قبل المحاججة',
        summary: 'تطبيق منهجي عبر تحليل فرضية انتشار الإسلام ومناهج المؤرخين.',
        articleId: 'islam-spread-by-sword',
        reflectionPrompt: 'كيف يؤدي تعميم لفظ أو واقعة جزئية إلى تشويه الصورة التاريخية الكاملة؟',
      },
    ],
  },
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'problem-of-evil',
    slug: 'problem-of-evil',
    title: 'هل وجود الشر يتعارض مع وجود الله؟',
    subtitle: 'تفكيك معضلة الشر بصيغتيها المنطقية والقرينية في الفلسفة التحليلية والفكر الإسلامي',
    topicId: 'predestination-evil',
    difficulty: 'متوسط',
    readingTimeMinutes: 14,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الفلسفة والعقيدة',
    summary:
      'تحليل معمّق لواحدة من أقدم الإشكالات الفلسفية، يميّز بين الصيغة المنطقية الصارمة (التي يقر كثير من الفلاسفة المعاصرين بتراجعها) والصيغة القرينية، ويعرض المنظور الإسلامي للحكمة والاختبار والعدل الأخروي.',
    isEvidenceOfWeek: true,
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'حقيقة فلسفية تاريخية',
        category: 'established_fact',
        statement: 'نسبة كبيرة من فلاسفة الدين المعاصرين (ومنهم نقاد ملحدون مثل ويليام رو وبول دريبر) انتقلوا من الصيغة المنطقية الصارمة إلى الصيغة القرينية بعد دفاع الإرادة الحرة لألفين بلانتينجا.',
      },
      {
        label: 'استدلال عقلي',
        category: 'philosophical_argument',
        statement: 'الانتقال من «لا أرى حكمة من هذا الشر» إلى «لا توجد حكمة ممكنة منه» يتضمن مصادرة معرفية تفترض إحاطة العقل البشري المحدود بكل شبكة العلل والغايات.',
      },
      {
        label: 'تأصيل شرعي معتبر',
        category: 'scholarly_interpretation',
        statement: 'الإسلام لا ينفي وجود الألم في الدنيا، بل يقرّر أن الحياة الدنيا دار ابتلاء وتمحيص، وأن تمام العدل لا يُحكم عليه قبل إدراج الآخرة في المعادلة.',
      },
    ],
    sections: {
      introduction:
        'يُعد سؤال الشر والألم من أكثر التساؤلات الإنسانية التصاقاً بالتجربة الوجودية، لأنه لا ينشأ في غرف الدرس الفلسفية فحسب، بل يواجه الإنسان عند فقدان الأحبة أو الكوارث الطبيعية أو ظلم الطغاة. ومن ثمّ، فإن التعامل الرصين مع هذا السؤال يقتضي احتراماً كاملاً لثقله النفسي والأخلاقي قبل تفكيكه المنطقي.',
      disputePoint:
        'لا يدور النزاع حول وجود الألم والمعاناة في العالم؛ فهذا أمر مشاهد يتفق عليه المؤمن والملحد. بل يدور النزاع تحديداً حول السؤال التالي: هل يشكّل وجود الشر والمعاناة دليلاً منطقياً أو احتمالياً ينفي وجود إله متصف بالقدرة المطلقة والعلم الكامل والرحمة والحكمة؟',
      strongestObjection:
        'تُصاغ أقوى صور الاعتراض اليوم في نسختين: الأولى (المنطقية) تدعي تناقضاً داخلياً بين ثلاث قضايا: الله قادر على كل شيء، الله خير ورحيم تماماً، والشر موجود. أما النسخة الثانية (القرينية - Evidential) — وهي الأكثر رواجاً في الفلسفة المعاصرة — فلا تزعم الاستحالة المنطقية، بل تقول: إن وجود آلام تبدو «بلا معنى» أو «فائضة عن الحاجة» (مثل معاناة الأطفال أو الكوارث البيولوجية قبل ظهور الإنسان) يجعل فرضية الإله غير محتملة مقارنة بفرضية الكون غير الموجه.',
      historicalBackground:
        'صيغ الإشكال أولاً في الفلسفة اليونانية (يُنسب عادةً إلى أبيقور ثم نقله لاكتانتيوس وهيوم)، وناقشه علماء الكلام والفلاسفة المسلمون بدقة مبكرة تحت مباحث «التعديل والتجوير» و«أفعال العباد» و«الحكمة والتعليل»، كما عند القاضي عبد الجبار والغزالي وابن سينا وابن القيم، قبل أن يدخل في صلب الفلسفة التحليلية الحديثة مع جون ماكي وألفين بلانتينجا وويليام رو.',
      assumptionsAnalysis:
        'يكشف تفكيك الاعتراض عن ثلاث مقدمات ضمنية غير مبرهنة:\n١. افتراض أن الإله الخير يجب عليه بالضرورة منع كل ألم يمكن منعه دون اعتبار لأي غاية أخلاقية أو وجودية أعلى.\n٢. افتراض «التطابق المعرفي»: أي أن ما يبدو للإنسان المحدود شراً بلا حكمة، هو كذلك في واقع الأمر وحقيقة الوجود الكلي.\n٣. افتراض أن العالم الدنيوي هو المسرح الكامل والنهائي للعدل الإلهي، مع إسقاط دار الجزاء والآخرة من حساب المعادلة.',
      logicalAnalysis:
        'أولاً — تفكيك الصيغة المنطقية: بيّن الفيلسوف ألفين بلانتينجا أن التناقض المنطقي لا يثبت إلا إذا استحال منطقياً وجود أي سبب كافٍ يسمح الإله معه بوقوع الشر. وبمجرد أن يكون ممكناً منطقياً أن خلق كائنات ذات إرادة حرة حقيقية — قادرة على الاختيار الأخلاقي — يقتضي السماح بإمكانية الخطأ والألم، يسقط التناقض المنطقي الصارم.\nثانياً — تفكيك الصيغة القرينية (الشك الموضعي - Skeptical Theism): إن عجزنا عن رصد الحكمة من حدث جزئي لا يساوي دليلاً على انعدامها؛ لأن إدراك العقل البشري لروابط المآلات في شبكة زمنية ووجودية ممتدة محدود جداً. كما أن القول بوجود «شر موضوعي» يفترض أساساً وجود معيار أخلاقي موضوعي أعلى من المادة العمياء؛ وهو ما يُشكّل إشكالاً على التفسير المادي الصرف الذي يختزل الألم في تفاعلات عصبية لا قيمة أخلاقية ذاتية لها.',
      quranHadithEvidence:
        'يعالج القرآن الكريم المسألة من زاوية «الحكمة» و«الابتلاء» و«البعد الأخروي»، لا من زاوية التبسيط العاطفي. يقول الله تعالى: ﴿الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا﴾ [الملك: ٢]، ويقول سبحانه: ﴿وَنَبْلُوكُم بِالشَّرِّ وَالْخَيْرِ فِتْنَةً وَإِلَيْنَا تُرْجَعُونَ﴾ [الأنبياء: ٣٥]. كما يؤكد القرآن قاعدة السعي والسنن والعدل الأخروي التام: ﴿فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ۝ وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ﴾ [الزلزلة: ٧-٨]. وهكذا فالإله في الإسلام ليس مجرد «قوة» معزولة عن الحكمة، بل هو «الحكيم» الذي يضع الأشياء في مواضعها ضمن منظومة غائية متكاملة.',
      scientificHistoricalEvidence:
        'تُظهر الدراسات الفلسفية المقارنة أن البعد الدنيوي للألم يرتبط أحياناً ببنية القوانين الفيزيائية المستقرة اللازمة لوجود حياة واعية (كقوانين الحرارة والجاذبية التي تتيح الحياة وقد تسبب الحوادث إذا أسيء التعامل معها). ولولا اطّراد القوانين الطبيعية لما أمكن العلم ولا المسؤولية الأخلاقية.',
      counterObjections:
        'قد يعترض معترض: «ما ذنب الكوارث الطبيعية التي لا دخل لإرادة الإنسان فيها؟».\nوالجواب من مستويين: الأول أن استقرار القوانين الكونية والبيولوجية شرط لإمكان الكون المنظّم والعلم والاختيار؛ فإلغاء كل خطر فيزيائي يعني إلغاء انتظام القوانين الكونية. والثاني أن الإسلام يقرر أن الآلام غير المكسوبة لا تضيع عند الله، بل ترفع درجات وتُعوّض بالعدل والرحمة في الآخرة، فضلاً عن كونها تحرّك في البشر فضائل التراحم والتضامن والتضحية التي لا تظهر في عالم خالٍ من التحديات.',
      conclusion:
        'وجود الشر والألم لا ينفي وجود الله عقلاً ولا يشكل تناقضاً منطقياً مع صفاته، بل يتسق مع رؤية كونية ترى في الدنيا مرحلة ابتلاء وتكوين أخلاقي، وتستكمل مشهد العدل المطلق في الدار الآخرة. ومع ذلك، يظل هذا الجواب دعوةً للتواضع المعرفي والعمل على تخفيف معاناة البشر لا تبرير الظلم البشري.',
    },
    references: [
      {
        id: 'ref-pe-1',
        title: 'شفاء العليل في مسائل القضاء والقدر والحكمة والتعليل',
        author: 'ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'التراث الإسلامي الكلاسيكي',
        details: 'مبحث الحكمة في أفعال الله وتفريق الشر النسبي عن الشر المحض.',
        kind: 'primary',
      },
      {
        id: 'ref-pe-2',
        title: 'God, Freedom, and Evil',
        author: 'Alvin Plantinga',
        work: 'Eerdmans Publishing (1974)',
        details: 'تحليل دفاع الإرادة الحرة وتفكيك التناقض المنطقي في معضلة الشر.',
        kind: 'secondary',
      },
      {
        id: 'ref-pe-3',
        title: 'الشفاء — الإلهيات (المقالة التاسعة، الفصل السادس)',
        author: 'ابن سينا (ت ٤٢٨هـ)',
        work: 'الفلسفة الإسلامية الكلاسيكية',
        details: 'بحث في العناية الإلهية وكيفية دخول الشر العرضي في نظام الخير الكلي.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['rational-proof-of-creator', 'predestination-free-will'],
    argumentTree: {
      id: 'pe-root',
      label: 'معضلة الشر ووجود الله',
      role: 'claim',
      summary: 'الادعاء بأن وجود المعاناة والشر يتعارض مع وجود إله كامل القدرة والعلم والرحمة.',
      epistemicTag: 'philosophical_argument',
      details: 'نقطة الانطلاق المشتركة هي الإقرار بواقعية الألم في التجربة الإنسانية والبحث في دلالته الميتافيزيقية.',
      children: [
        {
          id: 'pe-assump',
          label: 'الافتراضات الضمنية في الاعتراض',
          role: 'assumption',
          summary: 'ثلاث فرضيات مضمرة تقوم عليها المعضلة: غياب الحكمة الممكنة، وإحاطة العقل البشري، وحصر العدل في الدنيا.',
          epistemicTag: 'philosophical_argument',
          details: 'تفترض المعضلة أن ما لا ندرك حكمته المباشرة لا حكمة له في الواقع، وأن الدنيا هي نهاية الحساب.',
        },
        {
          id: 'pe-logical',
          label: 'الصيغة المنطقية الصارمة',
          role: 'version',
          summary: 'تزعم استحالة اجتماع (القدرة المطلقة + الخير المحض + وجود الشر) منطقياً.',
          epistemicTag: 'established_fact',
          details: 'تراجعت هذه الصيغة في الفلسفة التحليلية بعد بيان بلانتينجا إمكان اقتران الإرادة الحرة والغاية العليا بإذن وقوع الشر.',
          children: [
            {
              id: 'pe-resp-1',
              label: 'دفاع الإرادة الحرة والغاية الأخلاقية',
              role: 'response',
              summary: 'خلق كائنات حرة ذات قيمة أخلاقية يقتضي إمكان اختيارها للخير أو الشر.',
              epistemicTag: 'philosophical_argument',
              details: 'الأفعال القسرية المبرمجة لا تملك قيمة أخلاقية؛ والحرية الحقيقية تستلزم إمكان الإساءة.',
            },
          ],
        },
        {
          id: 'pe-evidential',
          label: 'الصيغة القرينية (الشر الفائض)',
          role: 'version',
          summary: 'تقول إن كثرة الآلام غير المفهومة تقلل احتمال وجود إله رحيم.',
          epistemicTag: 'philosophical_argument',
          details: 'تستند إلى مظهر عدم الجدوى الظاهر في بعض المآسي الطبيعية والأمراض.',
          children: [
            {
              id: 'pe-resp-2',
              label: 'نقد التعميم المعرفي (Skeptical Theism) والبعد الأخروي',
              role: 'response',
              summary: 'محدودية الإدراك البشري للغايات الكلية مع ضرورة إدراج الدار الآخرة في معادلة العدل.',
              epistemicTag: 'scholarly_interpretation',
              details: 'لا يجوز الحكم على مسرحية كاملة من مشهد واحد، والآخرة جزء جوهري من التصور الإسلامي للعدل.',
            },
          ],
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-pe-1',
        claim: 'التناقض المنطقي الصارم بين صفات الله ووجود الشر',
        supportingEvidence: ['ملاحظة وجود آلام قاسية وظلم واضح في التجربة اليومية'],
        counterArguments: ['دفاع الإرادة الحرة', 'عدم وجود قاعدة منطقية تمنع اقتران القدرة والحكمة بغايات أسمى'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'إجماع شبه عام في فلسفة الدين المعاصرة على أن الصيغة المنطقية الصارمة لم تنجح في إثبات التناقض.',
      },
      {
        id: 'ev-pe-2',
        claim: 'اتساق الابتلاء المؤقت مع العدل الإلهي عبر استكمال الحساب الأخروي',
        supportingEvidence: ['النصوص القرآنية الصريحة في الابتلاء والجزاء', 'ضرورة البعد المعنوي للمسؤولية الأخلاقية'],
        counterArguments: ['رفض الماديين لفرضية الآخرة ابتداءً'],
        sourceQuality: 'موثق مع تعدد القراءات',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'يقوم الاختلاف هنا على قبول الإطار الميتافيزيقي الشامل أو رفضه، لا على تناقض داخلي في التصور الإسلامي.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'n1', label: 'معضلة الشر', type: 'doubt', summary: 'الاعتراض القائل بتعارض الألم مع وجود الخالق.', x: 50, y: 18 },
        { id: 'n2', label: 'الصيغة القرينية', type: 'argument', summary: 'الاستدلال بكثرة الآلام غير المفهومة.', x: 20, y: 46 },
        { id: 'n3', label: 'دفاع الإرادة الحرة', type: 'response', summary: 'ارتباط القيمة الأخلاقية بحرية الاختيار.', x: 80, y: 46 },
        { id: 'n4', label: 'ابن القيم', type: 'scholar', summary: 'تأصيل الحكمة في شفاء العليل.', x: 32, y: 78 },
        { id: 'n5', label: 'الدار الآخرة', type: 'response', summary: 'استكمال معادلة العدل والتعويض التام.', x: 68, y: 78 },
      ],
      edges: [
        { from: 'n1', to: 'n2', relation: 'يتفرع إلى' },
        { from: 'n1', to: 'n3', relation: 'يُفكّك عبر' },
        { from: 'n2', to: 'n4', relation: 'يعالجه' },
        { from: 'n3', to: 'n5', relation: 'يكتمل بـ' },
      ],
    },
    version: 3,
    updatedAtLabel: '١٤ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'rational-proof-of-creator',
    slug: 'rational-proof-of-creator',
    title: 'هل يمكن إثبات وجود الخالق بالعقل؟',
    subtitle: 'فحص برهان الإمكان والحدوث الكوني ومبادئ السببية في مقابل التسلسل اللانهائي والصدفة',
    topicId: 'existence-of-god',
    difficulty: 'متوسط',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الفلسفة والعقيدة',
    summary:
      'دراسة منهجية لطرق الاستدلال العقلي على وجود واجب الوجود، تبحث في الفرق بين البرهان الفلسفي والرصد التجريبي، وتجيب عن سؤال: «من خلق الخالق؟».',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'استدلال عقلي',
        category: 'philosophical_argument',
        statement: 'السببية مبدأ عقلي وأنطولوجي يخص «الحوادث والممكنات» لا كل موجود، ولذا لا يصح تطبيق سؤال «من خلقه؟» على واجب الوجود غير المحدث.',
      },
      {
        label: 'حقيقة علمية ومنهجية',
        category: 'established_fact',
        statement: 'المنهج العلمي التجريبي يصف سلوك المادة والطاقة داخل الكون، ولا يملك بآلاته المخبرية إثبات أو نفي ما يقع خارج الإطار الفيزيائي.',
      },
    ],
    sections: {
      introduction:
        'يُطرح في النقاشات المعاصرة سؤال جوهري: إذا كان الإيمان بالله لا يقع تحت المجهر المخبري، فهل يستطيع العقل الإنساني إثبات وجود الخالق بصورة برهانية محترمة أم أن الإيمان محض قناعة وجدانية لا صلة لها بالبرهان؟',
      disputePoint:
        'يتمركز النقاش حول مشروعية الاستدلال العقلي على ما وراء الطبيعة (الميتافيزيقا)، وما إذا كان الكون المادي مكتفياً بذاته ومفسِّراً لوجوده، أم أنه يفتقر بالضرورة العقلية إلى علّة مفارقة واجبة الوجود.',
      strongestObjection:
        'يرى النقاد الطبيعيون (مثل برتراند راسل وديفيد هيوم في بعض قراءاته): أولاً أن تطبيق مبدأ السببية داخل الكون لا يبرر تعميمه على الكون ككل (مغالطة التركيب)، وثانياً أن القول بأن لكل شيء سبباً يقودنا للسؤال: «فمن خلق الله؟»، وثالثاً أن الفيزياء الكونية تتحدث عن نشأة الزمكان من فراغ كمّي لا يقتضي فاعلاً واعياً.',
      historicalBackground:
        'طوّر الكندي والغزالي برهان «الحدوث» الذي انتقل حديثاً باسم «برهان الكلام الكوني» (Kalam Cosmological Argument)، بينما صاغ الفارابي وابن سينا برهان «الإمكان والوجوب» ليتجاوز حتى افتراض قدم العالم أو حدوثه، ثم أعادهما فلاسفة التحليل المعاصرون للنقاش الأكاديمي.',
      assumptionsAnalysis:
        'يعتمد الاعتراض الطبيعي على ثلاثة افتراضات: حصر المعرفة الحقيقية في القياس الحسي (العلموية)، والخلط بين «العدم الفلسفي المحض» و«الفراغ الكمّي الفيزيائي» الذي هو نظام محكوم بقوانين رياضية دقيقة، والخلط بين «كل موجود له سبب» و«كل حادث أو ممكن له سبب».',
      logicalAnalysis:
        'يقوم برهان الإمكان على مقدمات واضحة:\n١. الكون (وكل ما فيه من ذرات ومجرات وقوانين) متصف بالإمكان؛ أي أنه يقبل التغير والاختلاف ولا ينطوي في ذاته على ضرورة وجوده على هذه الهيئة دون غيرها.\n٢. ما كان ممكناً غير واجب بذاته لا يترجح وجوده على عدمه من تلقاء نفسه، وإلا لزم ترجح بلا مرجح.\n٣. سلسلة الممكنات لا يمكن أن تمتد إلى ما لا نهاية دون استناد إلى موجود واجب بذاته يمدها بالوجود؛ لأن مجموع الممكنات يظل ممكناً مفتقراً مهما طال عدده.\n٤. إذن، لا بد من انتهاء السلسلة إلى واجب وجود غير مسبوق بعدم ولا مفتقر لغيره، وهو الخالق.',
      quranHadithEvidence:
        'يلفت القرآن العقل مباشرة إلى استحالة الخلق من العدم أو خلق الكون لنفسه في آية محكمة الصياغة المنطقية: ﴿أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ۝ أَمْ خَلَقُوا السَّمَاوَاتِ وَالْأَرْضَ بَل لَّا يُوقِنُونَ﴾ [الطور: ٣٥-٣٦]. وقد ذُكر في الصحيحين أثر سماع جبير بن مطعم لهذه الآيات وكيف تحرك قلبه لبرهانها العقلي الفطري.',
      scientificHistoricalEvidence:
        'تشير نماذج علم الكونيات المعاصر (وفق نظرية الانفجار العظيم ومعادلات بورث-غوث-فيلينكن BGV Theorem) إلى أن الكون الفيزيائي الذي يشهد تمدداً وسطياً له بداية زمنية ماضية، وأن «الفراغ الكمّي» في الفيزياء النظرية ليس عدماً محضاً بل فضاءً تحكمه حقول وطاقة وقوانين لم تفسّر هي ذاتها سبب وجودها.',
      counterObjections:
        'السؤال الشائع: «من خلق الله؟» ينهار بمجرد فهم معنى «واجب الوجود». المخلوق والمحدث هو الذي يحتاج إلى موجد، أما من ثبت بالعقل أنه غير محدث وأنه الأول الذي به وجود كل شيء، فسؤاله «من أوجده؟» كالسؤال عن «طول الدائرة المربعة» — جمع بين النقيضين لغوياً ومنطقياً.',
      conclusion:
        'العقل السليم لا يقتصر على تبرير الإيمان فحسب، بل يجد في بنية الكون الممكنة وقوانينه المضبوطة دلالات متظافرة على وجود خالق واجب الوجود، مع الإقرار بأن البرهان العقلي يُفضي إلى المبدأ الأعلى، ثم تتكامل معه دلائل النبوة والوحي لمعرفة تفاصيل الرسالة الإلهية.',
    },
    references: [
      {
        id: 'ref-rc-1',
        title: 'النجاة في الحكمة المنطقية والطبيعية والإلهية',
        author: 'ابن سينا (ت ٤٢٨هـ)',
        work: 'الفلسفة الإسلامية',
        details: 'تقرير برهان الإمكان وواجب الوجود واستحالة التسلسل.',
        kind: 'primary',
      },
      {
        id: 'ref-rc-2',
        title: 'الاقتصاد في الاعتقاد',
        author: 'أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'علم الكلام',
        details: 'تأصيل برهان الحدوث والترجيح العقلي.',
        kind: 'primary',
      },
      {
        id: 'ref-rc-3',
        title: 'The Kalam Cosmological Argument',
        author: 'William Lane Craig',
        work: 'Macmillan (1979)',
        details: 'عرض تحليلي معاصر لبرهان الحدوث الكلامي واستحالة اللانهاية الفعلية.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['problem-of-evil', 'evolution-and-islamic-creation'],
    argumentTree: {
      id: 'rc-root',
      label: 'إمكان إثبات وجود الخالق بالعقل',
      role: 'claim',
      summary: 'الكون الممكن المتغير يستلزم بالضرورة العقلية علةً أولى واجبة الوجود.',
      epistemicTag: 'philosophical_argument',
      details: 'ينطلق الاستدلال من بديهيات العقل وملاحظة صفة الإمكان والتغير في الوجود المادي.',
      children: [
        {
          id: 'rc-v1',
          label: 'برهان الإمكان والوجوب (ابن سينا)',
          role: 'version',
          summary: 'كل موجود إما واجب بذاته أو ممكن بذاته؛ والممكن يفتقر إلى مرجّح.',
          epistemicTag: 'philosophical_argument',
          details: 'لا يتوقف هذا البرهان على إثبات بداية زمنية للكون، بل يثبت الافتقار الوجودي في كل لحظة.',
        },
        {
          id: 'rc-v2',
          label: 'برهان الحدوث الكوني (الكلام)',
          role: 'version',
          summary: 'كل ما له بداية وجودية له سبب، وللكون بداية في الزمكان، إذن للكون سبب مفارق.',
          epistemicTag: 'philosophical_argument',
          details: 'يتعزز بنماذج بداية التمدد الكوني واستحالة تحقّق ما لا نهاية من الحوادث الزمنية المتعاقبة.',
          children: [
            {
              id: 'rc-obj',
              label: 'الرد على سؤال: من خلق الخالق؟',
              role: 'response',
              summary: 'السبب الأول غير محدث ولا ممكن، فلا يرد عليه قانون الحوادث.',
              epistemicTag: 'philosophical_argument',
              details: 'تفريق جوهري بين «كل موجود له علة» (مقدمة خاطئة) و«كل حادث/ممكن له علة» (مقدمة عقلية صحيحة).',
            },
          ],
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-rc-1',
        claim: 'افتقار العالم المادي إلى علة واجبة الوجود خارجة عنه',
        supportingEvidence: ['مبدأ السببية الكافية', 'استحالة التسلسل اللانهائي للمفتقرات', 'معطيات بداية التمدد الكوني'],
        counterArguments: ['دعوى أزلية الفراغ الكمّي', 'رفض تطبيق السببية خارج التجربة الحسية'],
        sourceQuality: 'استدلال فلسفي مرجّح',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'برهان الإمكان يعتمد على مبادئ العقل الأولية وليس مجرد نظرية فيزيائية متغيرة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'kn1', label: 'وجود الخالق', type: 'response', summary: 'واجب الوجود الغني بذاته.', x: 50, y: 18 },
        { id: 'kn2', label: 'برهان الإمكان', type: 'argument', summary: 'الافتقار الدائم للممكنات.', x: 22, y: 48 },
        { id: 'kn3', label: 'برهان الحدوث', type: 'argument', summary: 'البداية الزمنية للكون.', x: 78, y: 48 },
        { id: 'kn4', label: 'ابن سينا', type: 'scholar', summary: 'صاحب تقرير واجب الوجود.', x: 22, y: 80 },
        { id: 'kn5', label: 'الغزالي', type: 'scholar', summary: 'مطور برهان الحدوث في الكلام.', x: 78, y: 80 },
      ],
      edges: [
        { from: 'kn2', to: 'kn1', relation: 'يُثبت' },
        { from: 'kn3', to: 'kn1', relation: 'يُثبت' },
        { from: 'kn4', to: 'kn2', relation: 'صاغ' },
        { from: 'kn5', to: 'kn3', relation: 'حرّر' },
      ],
    },
    version: 2,
    updatedAtLabel: '١٠ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'quran-source-authorship',
    slug: 'quran-source-authorship',
    title: 'هل القرآن من تأليف محمد ﷺ؟',
    subtitle: 'اختبار الفرضيات التاريخية والنصية حول مصدر القرآن الكريم في ضوء المخطوطات والسياق الحجازي',
    topicId: 'quran-source',
    difficulty: 'متوسط',
    readingTimeMinutes: 15,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الدراسات القرآنية',
    summary:
      'فحص مقارن للفرضيات الثلاث المفسّرة لمصدر القرآن (التأليف الذاتي، الاقتباس من ثقافات مجاورة، الوحي الإلهي) وفق الأدلة المخطوطية واللغوية والتاريخية.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'حقيقة تاريخية موثقة',
        category: 'established_fact',
        statement: 'تؤكد الفحوصات الكربونية لمخطوطتي برمنغهام وصنعاء أن نصوصاً قرآنية مكتوبة تعود إلى النصف الأول من القرن الهجري الأول (قرابة زمن الصحابة).',
      },
      {
        label: 'تحليل تاريخي ونصي',
        category: 'philosophical_argument',
        statement: 'فرضية الاقتباس تفشل في تفسير تصحيح القرآن الدقيق لمفاهيم تاريخية وتوراتية، أو غياب أي ترجمة عربية مدونة للكتاب المقدس في الحجاز آنذاك.',
      },
    ],
    sections: {
      introduction:
        'منذ نزول القرآن الكريم في مكة المكرمة في القرن السابع الميلادي، طرح معارضو الدعوة تفسيرات بديلة لظاهرة الوحي: فتارةً قيل إنه شعر أو سحر، وتارةً في الدراسات الحديثة قيل إنه من تأليف النبي ﷺ أو اقتباس من التراث اليهودي والمسيحي. فكيف نقيس هذه الفرضيات بميزان النقد التاريخي والموضوعي؟',
      disputePoint:
        'محل البحث هنا ليس كون القرآن نصاً عربياً بليغاً — فهذا موضع اتفاق تاريخي — بل: ما التفسير الأفضل والأكثر اتساقاً لوجود هذا النص بخصائصه اللغوية والتاريخية والبنائية وظروف نزوله على رجل أمي في بيئة الحجاز؟',
      strongestObjection:
        'تذهب بعض أطروحات الاستشراق والنقد التاريخي إلى أن محمداً ﷺ كان رجلاً ذا ذكاء استثنائي واطلاع تجاري في رحلات الشام واليمن، استوعب قصص أهل الكتاب وتقاليد الحنفاء، ثم صاغها في نص عربي مؤثر لإصلاح مجتمعه وتوحيده.',
      historicalBackground:
        'البيئة المكية لم تكن بيئة معاهد لاهوتية، ولم يكن فيها ترجمات عربية معتمدة للتوراة أو الأناجيل في مطلع القرن السابع (أقدم ترجمات عربية معروفة للكتاب المقدس تعود لقرون لاحقة في الشام وفلسطين). كما أن سجل قريش في الخصومة لم يسجل اتهاماً موثقاً بأن معلماً سرياً لقّن النبي تفاصيل التشريع والسيرة عبر ٢٣ عاماً.',
      assumptionsAnalysis:
        'تفترض فرضية التأليف البشري أو الاقتباس أمرين متعارضين: الأول أن النبي ﷺ أتقن أسرار اللغات السامية والتواريخ القديمة سراً بحيث لم يلحظه أشد أعدائه في مجتمع شفهي صغير، والثاني أنه استطاع ارتجال نص نثري-نظيمي فريد عبر مواقف متفرقة طوال ٢٣ عاماً دون تناقض أو تفاوت في المستوى البلاغي، مع فصل واضح بين أسلوبه في الحديث النبوي وأسلوب القرآن.',
      logicalAnalysis:
        'باستخدام منهج «الاستدلال إلى التفسير الأفضل» (Inference to the Best Explanation):\n١. لو كان القرآن تقليداً لقصص التوراة والأناجيل، لما جاء بنقد لاهوتي جذري لمفاهيمها المركزية، ولا تصحيح لتسميات تاريخية مثل التفريق بين لقب «الملك» في عهد يوسف عليه السلام ولقب «فرعون» في عهد موسى، وهو تمييز تدعمه المعطيات التاريخية المصرية القديمة.\n٢. لو كان النص من إنشاء النفس البشرية طلباً للسلطة أو الصيت، لما تضمن آيات تعاتب النبي ﷺ نفسه علناً (مثل سورة عبس، وعتاب أسرى بدر، وقضية زيد) وتتلى في الصلوات إلى الأبد.\n٣. التباين الأسلوبي القاطع بين «القرآن» و«الحديث النبوي» الذي يرويه أصحابه يثبت من الناحية الأسلوبية وجود مصدرين متمايزين.',
      quranHadithEvidence:
        'يتحدى القرآن المعارضين مراراً أن يأتوا بمثله أو بسورة منه، ويحتج على أمّية النبي ﷺ المعروفة في قومه: ﴿وَمَا كُنتَ تَتْلُو مِن قَبْلِهِ مِن كِتَابٍ وَلَا تَخُطُّهُ بِيَمِينِكَ ۖ إِذًا لَّارْتَابَ الْمُبْطِلُونَ﴾ [العنكبوت: ٤٨].',
      scientificHistoricalEvidence:
        'أكد الفحص الإشعاعي بالكربون-١٤ لرقوق «مخطوطة برمنغهام القرآنية» (عام ٢٠١٥) أن الرق الذي كُتب عليه يعود بنسبة ثقة ٩٥.٤٪ إلى الفترة بين ٥٦٨ و٦٤٥ ميلادية، مما يقرب زمن تدوين النص من جيل الوحي مباشرة، ويؤكد استقرار النص عبر القرون.',
      counterObjections:
        'قد يقال: «ماذا عن وجود تشابه مع قصص التوراة؟».\nوالجواب أن الإسلام لا ينكر الاشتراك في الأصل الإلهي؛ فالقرآن يقرر أن الوحي ينزل من مشكاة واحدة ﴿مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ﴾، لكنه في الوقت ذاته يصحح التحريفات والتفاصيل غير التاريخية، مما يدحض مجرد النقل الحرفي.',
      conclusion:
        'عند مقارنة فرضيات التأليف الذاتي والاقتباس بفرضية الوحي في ضوء الشواهد التاريخية والأسلوبية والمخطوطية، تتفوق فرضية الوحي في تفسير مجمل الظاهرة القرآنية دون تكلف أو تناقض مع المعطيات التاريخية المؤكدة.',
    },
    references: [
      {
        id: 'ref-qs-1',
        title: 'النبأ العظيم: نظرات جديدة في القرآن الكريم',
        author: 'د. محمد عبد الله دراز',
        work: 'دار القلم',
        details: 'دراسة تحليلية في الخصائص البنائية والبلاغية للقرآن ومصدره.',
        kind: 'secondary',
      },
      {
        id: 'ref-qs-2',
        title: 'Birmingham Quran Manuscript (Mingana Islamic Arabic 1572a)',
        author: 'University of Birmingham Cadbury Research Library',
        work: 'الأرشيف المخطوطي والتاريخي',
        details: 'نتائج التأريخ بالكربون المشع للرق القرآني المبكر.',
        kind: 'primary',
      },
      {
        id: 'ref-qs-3',
        title: 'إتقان البرهان في علوم القرآن / الإتقان في علوم القرآن',
        author: 'جلال الدين السيوطي (ت ٩١١هـ)',
        work: 'التراث القرآني الكلاسيكي',
        details: 'توثيق جمع القرآن وطبقات القراءة والتدوين.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['jesus-and-revelation-comparative', 'islam-spread-by-sword'],
    argumentTree: {
      id: 'qs-root',
      label: 'فحص مصدر القرآن الكريم',
      role: 'claim',
      summary: 'هل يمكن تفسير النص القرآني كنتاج بشري ذاتي أو مقتبس، أم أنه وحي إلهي؟',
      epistemicTag: 'philosophical_argument',
      details: 'مقارنة ثلاث فرضيات متنافسة أمام الشواهد الأسلوبية والمخطوطية والتاريخية.',
      children: [
        {
          id: 'qs-h1',
          label: 'فرضية الاقتباس من أهل الكتاب',
          role: 'version',
          summary: 'دعوى أن النبي نقل مضامين التوراة والأناجيل.',
          epistemicTag: 'established_fact',
          details: 'تواجهها حقائق غياب الترجمات العربية آنذاك والتصحيحات التاريخية الدقيقة في القرآن.',
        },
        {
          id: 'qs-h2',
          label: 'فرضية التأليف الذاتي والعبقرية',
          role: 'version',
          summary: 'دعوى صياغة النص بقدرة أدبية فائقة عبر ٢٣ عاماً.',
          epistemicTag: 'philosophical_argument',
          details: 'يعارضها التباين القاطع مع أسلوب الحديث النبوي، وآيات العتاب العلني، والأمّية التاريخية.',
        },
        {
          id: 'qs-h3',
          label: 'توثيق المخطوطات المبكرة',
          role: 'source',
          summary: 'تأكيد استقرار النص المكتوب في القرن الأول الهجري.',
          epistemicTag: 'established_fact',
          details: 'مخطوطات برمنغهام وصنعاء تثبت حفظ النص في فترة قريبة جداً من البعثة.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-qs-1',
        claim: 'استقرار النص القرآني المبكر منذ القرن الهجري الأول',
        supportingEvidence: ['مخطوطة برمنغهام', 'التواتر الصوتي والمقروء'],
        counterArguments: ['اختلافات رسم المصحف الإملائية المبكرة دون مساس ببنية المعاني'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'التاريخ المخبري لمخطوطة برمنغهام معطى علمي مادي مستقل.',
      },
    ],
    version: 2,
    updatedAtLabel: '٠٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'islam-spread-by-sword',
    slug: 'islam-spread-by-sword',
    title: 'هل الإسلام انتشر بالسيف؟',
    subtitle: 'تفريق منهجي بين التوسع السياسي للإمبراطوريات واعتناق الشعوب للإسلام في ضوء التاريخ المقارن',
    topicId: 'islamic-history',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم التاريخ والحضارة',
    summary:
      'تحليل تاريخي موثّق يميّز بين الفتوحات كظاهرة سياسية-عسكرية في سياقها الدولي القديم وبين الإكراه الديني، مستشهداً بالنصوص القرآنية وبأبحاث مؤرخين غربيين ومسلمين.',
    epistemicHighlights: [
      {
        label: 'حقيقة تاريخية ثابتة',
        category: 'established_fact',
        statement: 'أكبر تجمع سكاني مسلم اليوم (إندونيسيا وماليزيا وشرق أفريقيا) دخل الإسلام عبر التجار والدعاة دون حملة عسكرية واحدة.',
      },
      {
        label: 'حقيقة نصية',
        category: 'established_fact',
        statement: 'القرآن الكريم يقرر قاعدة حرية الاعتقاد صراحة: ﴿لَا إِكْرَاهَ فِي الدِّينِ﴾ [البقرة: ٢٥٦].',
      },
    ],
    sections: {
      introduction:
        'تتكرر في الإعلام والكتابات الجدلية مقولة إن الإسلام «دين سيف» انتشر بالإكراه العسكري. وتقتضي الأمانة العلمية التمييز الدقيق بين تاريخ السياسة والحروب في العصور الوسطى وبين عقيدة الإسلام وشهادات التاريخ الاجتماعي لدخول الشعوب في الإسلام.',
      disputePoint:
        'المطلوب تحريره بدقة: هل اعتمدت السياسة الإسلامية المبدئية والتطبيق التاريخي الغالب على إجبار غير المسلمين على اعتناق الإسلام تحت تهديد السلاح؟',
      strongestObjection:
        'يستشهد المنتقدون بسرعة اتساع الدولة الإسلامية خلال القرن الأول الهجري من الأندلس إلى حدود الصين، وبوجود معارك عسكرية كبرى، وبأحكام الجهاد والجزية في الفقه الكلاسيكي.',
      historicalBackground:
        'في القرن السابع الميلادي كانت الإمبراطوريتان البيزنطية والساسانية في صراع عسكري طويل وتنازع حدودي مع القبائل العربية. ولم تكن أي دولة كبرى في تلك الحقبة تنشأ دون صدامات حدودية. لكن بقاء الكنائس الشرقية والمعابد في الشام ومصر والعراق قروناً تحت الحكم الإسلامي يقدم دليلاً اجتماعياً ملموساً على عدم وجود إكراه جماعي.',
      assumptionsAnalysis:
        'يقوم الاعتراض على خلط منهجي بين «الفتح السياسي» (إزالة هيمنة إمبراطورية منافسة وإقامة نظام حكم) و«التحويل الديني القسري». ولو كان الفتح يعني الإكراه الديني لما بقيت أقليات مسيحية ويهودية ومجوسية كبيرة في قلب العواصم الإسلامية حتى اليوم.',
      logicalAnalysis:
        'تثبت ثلاث حقائق منطقية وتاريخية بطلان التعميم:\n١. التواجد الديموغرافي التاريخي: ظلت مصر والشام بأغلبية مسيحية لعدة قرون بعد الفتح، وتحوّلت أغلبية السكان إلى الإسلام تدريجياً عبر التفاعل الثقافي والاجتماعي.\n٢. الانتشار دون جيش: دخلت إندونيسيا (أكبر بلد مسلم اليوم) وماليزيا وأجزاء واسعة من الهند وشرق أفريقيا في الإسلام عبر التجار والصلات الأخلاقية.\n٣. مبدأ الجزية نفسه في الفقه الإسلامي هو إقرار رسمي ببقاء غير المسلم على دينه مقابل الحماية وإعفائه من الخدمة العسكرية الإلزامية، ولو كان المطلوب إكراهه لما وُجد هذا النظام.',
      quranHadithEvidence:
        'القاعدة القرآنية الحاكمة واضحة: ﴿لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ﴾ [البقرة: ٢٥٦]، وقوله سبحانه: ﴿وَلَوْ شَاءَ رَبُّكَ لَآمَنَ مَن فِي الْأَرْضِ كُلُّهُمْ جَمِيعًا ۚ أَفَأَنتَ تُكْرِهُ النَّاسَ حَتَّىٰ يَكُونُوا مُؤْمِنِينَ﴾ [يونس: ٩٩].',
      scientificHistoricalEvidence:
        'كتب المؤرخ البريطاني توماس أرنولد كتابه المرجعي «الدعوة إلى الإسلام» (The Preaching of Islam) مفنداً فيه أسطورة الانتشار بالسيف، كما صرّح المؤرخ دي لاسي أوليري بأن القول بانتشار الإسلام على يد محاربين متعصبين بالسيف «من أسخف الأساطير الخرافية التي رددها المؤرخون».',
      counterObjections:
        'قد يُسأل: «هل وقعت تجاوزات أو حوادث إكراه فردية في التاريخ الإسلامي؟».\nنعم، لا يخلو تاريخ البشرية على امتداد ١٤ قرناً من تجاوزات بعض الحكام أو الأفراد لقاعدة الشرع، لكنّ المنهج العلمي يحكم بالقاعدة التشريعية والسياق التاريخي العام لا بالاستثناءات المنكرة شرعاً.',
      conclusion:
        'التاريخ الموثق ينقض مقولة انتشار الإسلام بالسيف؛ فالفتوحات أوجدت فضاءً سياسياً، بينما كان الانتشار الديني الفعلي عملية حضارية طويلة الأمد، وحُفظت حقوق غير المسلمين في العيش على دينهم بشهادة بقاء مجتمعاتهم في الشرق الأوسط.',
    },
    references: [
      {
        id: 'ref-is-1',
        title: 'The Preaching of Islam: A History of the Propagation of the Muslim Faith',
        author: 'Thomas W. Arnold',
        work: 'Constable & Co. (1896)',
        details: 'دراسة تاريخية موثقة لطرق انتشار الإسلام السلمية والاجتماعية.',
        kind: 'secondary',
      },
      {
        id: 'ref-is-2',
        title: 'Islam at the Crossroads',
        author: 'De Lacy O’Leary',
        work: 'Kegan Paul (1923)',
        details: 'تفنيد أطروحة فرض الإسلام بالسيف في التاريخ.',
        kind: 'secondary',
      },
      {
        id: 'ref-is-3',
        title: 'تفسير الطبري (جامع البيان عن تأويل آي القرآن) — البقرة: ٢٥٦',
        author: 'محمد بن جرير الطبري (ت ٣١٠هـ)',
        work: 'أصول التفسير',
        details: 'سبب نزول آية لا إكراه في الدين ودلالتها.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['quran-source-authorship', 'women-rights-sharia-context'],
    version: 1,
    updatedAtLabel: '٠٥ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'predestination-free-will',
    slug: 'predestination-free-will',
    title: 'كيف نفهم مسألة القضاء والقدر وحرية الإنسان؟',
    subtitle: 'التفريق بين العلم الإلهي الكاشف والإرادة الخالقة والمسؤولية الأخلاقية للفرد',
    topicId: 'predestination-evil',
    difficulty: 'متقدم',
    readingTimeMinutes: 14,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العقيدة والفلسفة',
    summary:
      'تحليل فلسفي وكلامي دقيق يحل الالتباس الشائع بين القضاء والقدر والجبرية، مع عرض المقاربات الإسلامية المعتبرة دون تهميش حرية الاختيار الإنساني.',
    epistemicHighlights: [
      {
        label: 'تفريق مفهومي جوهري',
        category: 'philosophical_argument',
        statement: 'العلم المسبق صفة انكشاف وإحاطة لا صفة إجبار؛ فعلم المراقب بما ستختاره بحريتك لا يعني أنه أجبرك على الاختيار.',
      },
      {
        label: 'موطن بحث كلامي',
        category: 'area_of_disagreement',
        statement: 'تنوعت صياغات المدارس السنية (أثرية، أشعرية، ماتريدية) في توصيف آلية اقتران فعل العبد بالخلق الإلهي، مع اتفاقها جميعاً على ثبوت اختيار الإنسان ومسؤوليته.',
      },
    ],
    sections: {
      introduction:
        'يشعر كثير من الباحثين بحيرة منطقية أمام هذا السؤال: إذا كان الله يعلم كل ما سيفعله الإنسان قبل خلقه، وكتب ذلك في اللوح المحفوظ، فكيف يكون الإنسان حراً في اختياره ومحاسباً على أفعاله؟',
      disputePoint:
        'ينحصر الإشكال في مدى توافق صفة «العلم الإلهي الشامل» و«الخلق العام» مع وجود «إرادة إنسانية حقيقية» تبرر الثواب والعقاب الأخلاقي.',
      strongestObjection:
        'يقول المعترض: «إذا كان ما سأفعله غداً معلوماً ومكتوباً بصورة لا يمكن أن تتبدل، فأنا مجبر على تنفيذه؛ لأن تغييره يعني أن العلم الإلهي كان خاطئاً، وهذا محال» — وهي حجة «الحتمية اللاهوتية».',
      historicalBackground:
        'نشأت في التاريخ الإسلامي المبكر مدرستان متطرفان: الجبرية (الذين ألغوا إرادة الإنسان) والقدرية الغلاة (الذين نفوا علم الله المسبق بأفعال العباد). ووقف جمهور علماء الإسلام وسطاً بين الطرفين مثبتين العلم الإلهي التام وحرية الاختيار الإنساني معاً.',
      assumptionsAnalysis:
        'الخلط الرئيسي في الاعتراض هو تصور «العلم» كـ«علّة فاعلة مُجبرة». في الحقيقة، العلم تابع للمعلوم في تعلّقه الكاشف، بمعنى أن الله علم بعلمه المحيط الذي لا يحدّه الزمن ما سيختاره الإنسان بمحض إرادته، لا أنه سلبه الإرادة.',
      logicalAnalysis:
        '١. التمييز بين «الإرادة الكونية» و«الإرادة الشرعية»: فالإرادة الكونية تعني أن لا شيء يخرج عن إذن الله ومشيئته في وجوده، بينما الإرادة الشرعية تعني ما يحبه الله ويرضاه. والإنسان يُمنح القدرة على الاختيار ضمن حدود السنن.\n٢. التمييز بين الضرورة الزمنية والضرورة المنطقية: إذا علم الله أزلاً أن زيداً سيختار (أ) بحريته، فالمعلوم هنا هو (اختيار زيد الحر لـ أ)، وليس (إجبار زيد على أ).\n٣. الإدراك الضروري للفارق: يفرق كل إنسان عقلاً وفطرة بين حركة يده المرتعشة مرضاً وحركة يده المختارة للكتابة، مما يثبت أن الإرادة الذاتية حقيقة وجدانية لا تنكر.',
      quranHadithEvidence:
        'يجمع القرآن بين إثبات المشيئة الإلهية المطلقة وإثبات مشيئة الإنسان واختياره في آية واحدة: ﴿لِمَن شَاءَ مِنكُمْ أَن يَسْتَقِيمَ ۝ وَمَا تَشَاءُونَ إِلَّا أَن يَشَاءَ اللَّهُ رَبُّ الْعَالَمِينَ﴾ [التكوير: ٢٨-٢٩]، وقوله: ﴿فَمَن شَاءَ فَلْيُؤْمِن وَمَن شَاءَ فَلْيَكْفُرْ﴾ [الكهف: ٢٩].',
      scientificHistoricalEvidence:
        'في الفلسفة المعاصرة، تشهد المسألة نقاشاً موازياً بين «الحتمية الفيزيائية» و«التوافقية» (Compatibilism) و«الليبرتارية». والموقف الإسلامي يحفظ للمرء كونه فاعلاً مسؤولاً دون الوقوع في الفوضى العدمية ولا الجبر المادي.',
      counterObjections:
        'قد يقال: «لماذا يخلق الله من يعلم أنه سيعصيه؟». والجواب أن الامتناع عن خلق الحرية لا يحقق حكمة الابتلاء والكمال الأخلاقي الاختياري، وأن الله أقام الحجة والهداية والقدرة لكل مكلف، ولم يظلم أحداً مثقال ذرة.',
      conclusion:
        'القضاء والقدر في الإسلام ليس دعوة للتواكل أو إبطال الإرادة، بل هو منظومة تجمع بين طمأنينة القلب بعلم الله وحكمته وبين شرف المسؤولية الأخلاقية للإنسان عن خياراته.',
    },
    references: [
      {
        id: 'ref-pf-1',
        title: 'درء تعارض العقل والنقل',
        author: 'ابن تيمية (ت ٧٢٨هـ)',
        work: 'مكتبة العقيدة والفلسفة',
        details: 'مباحث الإرادة الكونية والشرعية ومشروعية الاختيار الإنساني.',
        kind: 'primary',
      },
      {
        id: 'ref-pf-2',
        title: 'التمهيد في بيان التوحيد',
        author: 'أبو شكور السالمي (الماتريدي)',
        work: 'علم الكلام الماتريدي',
        details: 'تحرير معنى الاختيار والكسب ومسؤولية المكلف.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['problem-of-evil', 'rational-proof-of-creator'],
    version: 2,
    updatedAtLabel: '٠٢ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'religious-diversity-differences',
    slug: 'religious-diversity-differences',
    title: 'لماذا توجد اختلافات في الأديان؟',
    subtitle: 'قراءة قرآنية وتاريخية في وحدة الأصل التوحيدي وتاريخ التباين العقدي والتشريعي',
    topicId: 'contemporary-secularism',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 10,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم مقارنة الأديان',
    summary:
      'تفكيك الاعتراض القائل بأن تعدد الأديان يعني عدم وجود حقيقة دينية واحدة، عبر شرح نظرية الوحي المتعاقب وعوامل التحول التاريخي للنصوص.',
    epistemicHighlights: [
      {
        label: 'مبدأ فلسفي',
        category: 'philosophical_argument',
        statement: 'تعدد الآراء أو المدارس في مجال ما (كالأديان أو الفلسفات أو النظريات) لا يدل على انعدام الحقيقة الموضوعية فيه، بل يستدعي فحص المعايير.',
      },
    ],
    sections: {
      introduction:
        'يسأل كثير من الباحثين المتأملين في تاريخ البشرية: لو كان هناك إله واحد يريد هداية الناس، فلماذا تنقسم البشرية إلى آلاف الطوائف والأديان المتعارضة؟ وهل تبطل الكثرة صدق أي دين بعينه؟',
      disputePoint:
        'الاختلاف الظاهر بين الأديان واقع تاريخي واجتماعي. السؤال الجوهري هو: هل التعددية الدينية حجة ضد وجود دين حق، أم أن لها تفسيراً متسقاً مع الفلسفة الإسلامية للوحي؟',
      strongestObjection:
        'تذهب بعض مقاربات النسبية الدينية والإلحاد الجديد إلى القول بأن انتماء كل شخص غالباً لدين بيئته الجغرافية، وتناقض العقائد الكبرى حول الخلاص والإله، دليل على أن الأديان كلها نتاج ثقافي محلي.',
      historicalBackground:
        'تكشف الدراسات الأنثروبولوجية وتاريخ الأديان أن الفكرة المركزية عن إله أعلى خالق وتقوى أخلاقية تظهر في حضارات متباعدة، بينما تتكاثر الطقوس والأساطير والانقسامات عبر التراكم التاريخي والتأويلات السياسية والاجتماعية.',
      assumptionsAnalysis:
        'يفترض الاعتراض أن التنوع يعني تساوي كل الدعاوى في الضعف، ويتجاهل أن في كل علم بشري — كالفلسفة والتاريخ والسياسة — مدارس متصارعة دون أن يعني ذلك انعدام الصواب.',
      logicalAnalysis:
        'يقدّم الإسلام تفسيراً ثلاثي الأبعاد لاختلاف الأديان:\n١. وحدة الأصل: أرسل الله رسلاً في كل أمة تدعو إلى توحيد الله والعدل، فالأصل واحد.\n٢. التدرج التشريعي: اختلفت بعض الأحكام العملية بين شريعة موسى وعيسى ومحمد عليهم السلام بما يناسب الأزمنة والأمم.\n٣. العامل البشري عبر الزمن: أدت عوامل الانقطاع التاريخي، والترجمة، والتدخلات الكهنوتية أو السياسية إلى تحول المفاهيم وظهور الفرق، وهو ما جاءت الرسالة الخاتمة المحفوظة لتصحيحه.',
      quranHadithEvidence:
        'يصف القرآن الكريم تفرق الأمم بعد وضوح البينات لا لغموض الوحي الأصلي، بل لأهواء البغي والفرقة: ﴿كَانَ النَّاسُ أُمَّةً وَاحِدَةً فَبَعَثَ اللَّهُ النَّبِيِّينَ مُبَشِّرِينَ وَمُنذِرِينَ﴾ [البقرة: ٢١٣]، ويؤكد اختلاف الشرائع العملية مع وحدة الدين: ﴿لِكُلٍّ جَعَلْنَا مِنكُمْ شِرْعَةً وَمِنْهَاجًا﴾ [المائدة: ٤٨].',
      scientificHistoricalEvidence:
        'يوثق علم نقد النصوص الكتابية والتاريخ الكنسي أن عقائد رئيسية تشكلت أو حُسمت في مجامع متأخرة بعد قرون من تأسيسها الأول، وهو ما يتسق مع التشخيص التاريخي الإسلامي.',
      counterObjections:
        'ماذا عن الشخص الذي لم تصله الرسالة بصورة صحيحة؟ يقرر الفكر الإسلامي في باب «أهل الفترة» والعدل الإلهي أن الله لا يعذب أحداً دون بلوغ الحجة المفهومة، وأن العذر قائم لمن لم تبلغه الدعوة ببيان سليم.',
      conclusion:
        'التعدد الديني لا يسقط الحقيقة، بل يحفز العقل الحر على التمحيص عبر ثلاثة معايير موضوعية: نقاء مفهوم الألوهية، وثبات النص الأصلي وتواتره، واتساق الرسالة مع الفطرة والعقل.',
    },
    references: [
      {
        id: 'ref-rd-1',
        title: 'الملل والنحل',
        author: 'أبو الفتح الشهرستاني (ت ٥٤٨هـ)',
        work: 'تاريخ الأديان والمذاهب الكلاسيكي',
        details: 'تصنيف موضوعي لتاريخ الفرق والديانات وأسباب تفرعها.',
        kind: 'primary',
      },
      {
        id: 'ref-rd-2',
        title: 'فيصل التفرقة بين الإسلام والزندقة',
        author: 'أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'علم الكلام وأصول الاعتقاد',
        details: 'مبحث بلوغ الدعوة وحكم أهل الفترة والباحثين الصادقين.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['jesus-and-revelation-comparative', 'quran-source-authorship'],
    version: 1,
    updatedAtLabel: '٢٩ جمادى الأولى ١٤٤٨',
  },
  {
    id: 'evolution-and-islamic-creation',
    slug: 'evolution-and-islamic-creation',
    title: 'هل يتعارض التطور البيولوجي مع التصور الإسلامي للخلق؟',
    subtitle: 'التمييز الدقيق بين الرصد العلمي التجريبي للتنوع الحيوي والتأويل المادي الفلسفي (الداروينية)',
    topicId: 'science-religion',
    difficulty: 'متقدم',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العلم والفلسفة',
    summary:
      'معالجة متوازنة تفصل بين المعطيات البيولوجية المقاسة في التكيف والتغير الجيني، وبين التعميم الفلسفي الذي ينفي الغائية أو يقيس الخلق البشري بمجرد المصادفة العمياء.',
    epistemicHighlights: [
      {
        label: 'تمييز علمي وفلسفي',
        category: 'established_fact',
        statement: 'العلم التجريبي يرصد التغيرات الجينية والانتخاب الطبيعي داخل الكائنات، لكنه لا يستطيع إثبات «انعدام الغائية الإلهية»؛ لأن نفي القصد قضية فلسفية لا مخبرية.',
      },
      {
        label: 'مساحة نقاش علمي معتبر',
        category: 'area_of_disagreement',
        statement: 'تتراوح مواقف الباحثين المسلمين المعاصرين بين من يرى إمكان التكيّف والاصطفاء داخل الكائنات دون الإنسان، ومن يناقش حدود الدليل الأحفوري والانفجار الكامبري ونشأة الوعي.',
      },
    ],
    sections: {
      introduction:
        'غالباً ما يُقدَّم ملف التطور البيولوجي بوصفه المعركة الفاصلة بين العلم والدين. إلا أن القراءة المنهجية الرصينة تكشف أن كثيراً من الصراع لا يدور حول المعطيات البيولوجية ذاتها، بل حول توظيفها أيديولوجياً في إطار المادية الفلسفية.',
      disputePoint:
        'لا خلاف علمي أو ديني حول وقوع «التكيف الجزئي» وتنوع السلالات عبر الطفرات والانتخاب البيئي؛ بل النزاع في مسألتين: (١) هل تفسر الطفرات العشوائية غير الموجهة أصل الحياة وتعقيد المعلومات الوراثية والوعي البشري كاملاً؟ و(٢) أين موقع خلق آدم عليه السلام في التصور القرآني؟',
      strongestObjection:
        'يستدل أنصار الداروينية المادية بالتشابه الجيني الكبير بين الأنواع، والسجل الأحفوري المتدرج نسبياً، والطفرات المرصودة مختبرياً، ليجعلوا من التطور بديلاً شاملاً يغني عن فكرة الخالق المباشر.',
      historicalBackground:
        'لم تشهد الحضارة الإسلامية معركة كنسية مشابهة لصراع جاليليو أو ردود الفعل الدينية الغربية على داروين في القرن التاسع عشر؛ لأن اللاهوت الإسلامي لم يربط نفسه بتاريخ زمني كوني قصير (ستة آلاف سنة) ولا بقراءة حرفية جامدة لنشأة كل تفصيل بيولوجي غير منصوص.',
      assumptionsAnalysis:
        'الخلل المنهجي الشائع هو الخلط بين ثلاثة مفاهيم مستقلة: (أ) التغير عبر الزمن والتكيف، (ب) الأصل المشترك الشامل، (ج) التفسير المادي العشوائي المحض (الذي ينفي أي توجيه أو غاية). رفض النقطة الثالثة الفلسفية لا يعني بالضرورة إنكار الرصد التجريبي في النقطة الأولى.',
      logicalAnalysis:
        '١. التشابه الجيني يمكن تفسيره منطقياً بوحدة التصميم وبنية الشفرة الحيوية المشتركة الصادرة عن خالق واحد لا بالانحدار الأعمى وحده.\n٢. إشكالية نشأة الحياة الأولى (Abiogenesis) ونشأة المعلومات الرقمية المعقدة في الحمض النووي والوعي الذاتي تظل حتى اليوم أسئلة مفتوحة لم تحسمها المختبرات.\n٣. لا يقرر الوحي القرآني آلية تفصيلية واحدة لظهور سائر الكائنات غير البشرية، لكنه يثبت بوضوح خصوصية خلق آدم عليه السلام وتكريمه بالعقل والروح.',
      quranHadithEvidence:
        'يشير القرآن إلى التدرج والتدبير في خلق الكائنات والأطوار: ﴿وَاللَّهُ خَلَقَ كُلَّ دَابَّةٍ مِّن مَّاءٍ﴾ [النور: ٤٥]، وقوله: ﴿وَقَدْ خَلَقَكُمْ أَطْوَارًا﴾ [نوح: ١٤]، مع التأكيد على الاصطفاء الخاص لبني آدم والنفخ من الروح.',
      scientificHistoricalEvidence:
        'توثق الأبحاث البيولوجية المعاصرة — بما في ذلك أبحاث «التطور الممتد» (Extended Evolutionary Synthesis) — أن النماذج الاختزالية الكلاسيكية للطفرة العشوائية البسيطة تواجه تحديات حقيقية في تفسير التعقيد التنظيمي والتعبير الجيني والانفجار الكامبري.',
      counterObjections:
        'هل قبول التطور البيولوجي كله مع استثناء الإنسان متسق؟ يناقش عدد من الفلاسفة والباحثين المسلمين المعاصرين (مثل شعیب أحمد مالك ومالك بدري وآخرين) هذه النماذج بموضوعية، مع الاتفاق المنهجي على عدم ليّ أعناق النصوص القطعية ولا مصادرة البحث العلمي الحر.',
      conclusion:
        'العلم يبحث في الآليات والعلل القريبة، والإيمان يفسر المصدر والغاية والروح. ولا تعارض بين الرصد البيولوجي الرصين وبين الإيمان بخالق حكيم يدبّر قوانين الحياة، مع بقاء أسئلة أصل المعلومات والوعي شواهد دالة على ما وراء المادة.',
    },
    references: [
      {
        id: 'ref-ev-1',
        title: 'Islam and Evolution: Al-Ghazali and the Modern Evolutionary Paradigm',
        author: 'Shoaib Ahmed Malik',
        work: 'Routledge (2021)',
        details: 'دراسة أكاديمية معمقة للنماذج الكلامية الإسلامية المعاصرة تجاه نظرية التطور.',
        kind: 'secondary',
      },
      {
        id: 'ref-ev-2',
        title: 'Mind and Cosmos',
        author: 'Thomas Nagel',
        work: 'Oxford University Press (2012)',
        details: 'نقد فلسفي رصين (من فيلسوف غير مؤمن) لعدم كفاية التفسير المادي الدارويني لتفسير الوعي والعقل والقيمة.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['rational-proof-of-creator', 'problem-of-evil'],
    version: 1,
    updatedAtLabel: '٢٥ جمادى الأولى ١٤٤٨',
  },
  {
    id: 'jesus-and-revelation-comparative',
    slug: 'jesus-and-revelation-comparative',
    title: 'شخصية عيسى عليه السلام ومفهوم الوحي بين الإسلام والمسيحية',
    subtitle: 'دراسة مقارنة في التوحيد والكرستولوجيا ونصوص الأناجيل الأربعة والقرآن الكريم',
    topicId: 'islam-christianity',
    difficulty: 'متوسط',
    readingTimeMinutes: 14,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — مركز مقارنة الأديان',
    summary:
      'مقارنة رصينة ومحترمة بين التصور المسيحي الكنسي لشخصية المسيح ومفهوم التجسد، والتصور الإسلامي لعيسى عليه السلام بوصفه نبياً كريماً وكلمةً من الله دون ألوهية.',
    epistemicHighlights: [
      {
        label: 'حقيقة تاريخية موثقة',
        category: 'established_fact',
        statement: 'تعريف عقيدة «مساواة الابن للآب في الجوهر» (Homoousios) صيغ رسمياً في مجمع نيقية عام ٣٢٥م بعد جدالات كرستولوجية واسعة.',
      },
      {
        label: 'تنويه احترامي ومنهجي',
        category: 'scholarly_interpretation',
        statement: 'يحترم الإسلام المسيح عيسى بن مريم وأمه الصديقة مريم عليهما السلام أعظم احترام، ويعد الإيمان بنبوته ركناً لا يصح إسلام المسلم بدونه.',
      },
    ],
    sections: {
      introduction:
        'يحتل عيسى عليه السلام مكانة مركزية ومقدّرة في كل من المسيحية والإسلام، غير أن الفارق الجوهري يكمن في طبيعته ووظيفته الرسالية: هل هو الإله المتجسد والمخلّص الكفاري كما في العقيدة المسيحية السائدة، أم رسول الله المصطفى والمؤيّد بالمعجزات الداعية لتوحيد الله كما في الإسلام؟',
      disputePoint:
        'الاختلاف لا يتعلق بصدق المسيح ولا بطهارة مريم ولا بمكانة تعاليمه الأخلاقية؛ بل يتمحور حول سؤالين: (١) هل ادّعى يسوع الناصري في المصادر التاريخية الأقدم أنه هو الله المتجسد؟ و(٢) ما مفهوم الوحي وحفظ النص بين العهد الجديد والقرآن؟',
      strongestObjection:
        'يستند اللاهوت المسيحي الكلاسيكي إلى افتتاحية إنجيل يوحنا («في البدء كان الكلمة... والكلمة صار جسداً»)، وبعض العبارات في الأناجيل مثل «أنا والآب واحد»، وإلى عقيدة الفداء التي ترى أن خطيئة الإنسان الكبرى لا يكفرها إلا ذبيحة لا محدودة.',
      historicalBackground:
        'تُجمع الدراسات الكتابية النقدية الحديثة على أن الأناجيل الإزائية الثلاثة (مرقس ومتى ولوقا) كُتبت قبل إنجيل يوحنا بعقود، وأن لغة الكرستولوجيا الصريحة في يوحنا تختلف في طابعها عن التركيز الإزائي على «ابن الإنسان» وطاعة يسوع لإرادة الله وصلاته له. كما استمرت تيارات مسيحية موحدة قديمة (كالإبيونيين والآريوسيين) حتى بعد القرن الثالث.',
      assumptionsAnalysis:
        'تقوم عقيدة التثليث والتجسد على قراءة لاهوتية متأخرة لنصوص مجازية؛ فعبارة «أنا والآب واحد» تُفسر في سياق يوحنا ١٧ نفسه بمعنى وحدة الغاية والمحبة لا وحدة الذات (بدليل قوله عن تلاميذه: «ليكونوا هم أيضاً واحداً فينا»).',
      logicalAnalysis:
        'من الناحية العقلية والنصية:\n١. التوحيد الخالص يأبى التركيب والانقسام في الذات الإلهية المطلقة أو احتياج الكامل المطلق إلى الأكل والنوم والجهل بوقت الساعة (مرقس ١٣: ٣٢).\n٢. مفهوم الغفران في الإسلام يقوم على رحمة الله وتوبة العبد، دون حاجة لصلب بريء لتكفير ذنب غيره.\n٣. نصوص النقد النصي للعهد الجديد تبرز تعدد النسخ والقراءات في المخطوطات اليونانية المبكرة، على خلاف التواتر الجماعي المتصل للقرآن منذ الجيل الأول.',
      quranHadithEvidence:
        'يخاطب القرآن أهل الكتاب بلغة الحوار العقلاني اللطيف: ﴿يَا أَهْلَ الْكِتَابِ لَا تَغْلُوا فِي دِينِكُمْ وَلَا تَقُولُوا عَلَى اللَّهِ إِلَّا الْحَقَّ ۚ إِنَّمَا الْمَسِيحُ عِيسَى ابْنُ مَرْيَمَ رَسُولُ اللَّهِ وَكَلِمَتُهُ أَلْقَاهَا إِلَىٰ مَرْيَمَ وَرُوحٌ مِّنْهُ﴾ [النساء: ١٧١].',
      scientificHistoricalEvidence:
        'تُوثّق أعمال مؤرخين وباحثين في النقد النصي للعهد الجديد (مثل بروس ميتزجر وبارت إيرمان) تاريخ تطور المخطوطات اليونانية وإضافات النساخ المتأخرة، مثل نهاية إنجيل مرقس الطويلة (١٦: ٩-٢٠) وقصة المرأة الزانية في يوحنا (٧: ٥٣ - ٨: ١١) الغائبتين عن أقدم المخطوطات السينائية والفاتيكانية.',
      counterObjections:
        'قد يقول باحث مسيحي: «كيف يصف القرآن المسيح بأنه كلمة الله وروح منه؟».\nالجواب أن الكلمة هنا تعني أنه خُلق بكلمة التكوين الإلهية («كن» من غير أب)، والروح منه هي نسبة تشريف وتكريم لخلق الله له، كما يُضاف البيت إلى الله («بيت الله») تشريفاً دون حلول أو ألوهية.',
      conclusion:
        'يمثل التصور الإسلامي للمسيح عيسى عليه السلام عودةً صافية إلى التوحيد الإبراهيمي الذي بشّر به جميع الأنبياء، مع حفظ أسمى مكانة للمسيح وأمه في قلوب المسلمين وعقيدتهم.',
    },
    references: [
      {
        id: 'ref-jc-1',
        title: 'الجواب الصحيح لمن بدّل دين المسيح',
        author: 'ابن تيمية (ت ٧٢٨هـ)',
        work: 'مقارنة الأديان الكلاسيكية',
        details: 'مناقشة مفصلة لنصوص العهدين والمجامع من منظور علمي وتاريخي.',
        kind: 'primary',
      },
      {
        id: 'ref-jc-2',
        title: 'A Textual Commentary on the Greek New Testament',
        author: 'Bruce M. Metzger',
        work: 'United Bible Societies (1994)',
        details: 'مرجع أكاديمي معتمد في الفروق النصية لمخطوطات العهد الجديد.',
        kind: 'secondary',
      },
      {
        id: 'ref-jc-3',
        title: 'How Jesus Became God',
        author: 'Bart D. Ehrman',
        work: 'HarperOne (2014)',
        details: 'تتبع تاريخي لتطور العقيدة الكرستولوجية من القرن الأول إلى المجامع.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['religious-diversity-differences', 'quran-source-authorship'],
    version: 1,
    updatedAtLabel: '٢٠ جمادى الأولى ١٤٤٨',
  },
  {
    id: 'women-rights-sharia-context',
    slug: 'women-rights-sharia-context',
    title: 'مكانة المرأة وحقوقها في التشريع الإسلامي بين النص والتطبيق التاريخي',
    subtitle: 'دراسة منظومية في الذمة المالية المستقلة، والمواريث، والتمييز بين الشرع والعادات الاجتماعية',
    topicId: 'women-family',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم التشريع والمجتمع',
    summary:
      'تفكيك لأشهر الإشكالات المعاصرة حول الميراث والشهادة والقوامة، بإبراز البنية المالية المتكاملة في الفقه الإسلامي والفصل الصريح بين أحكام الوحي وتقاليد بعض المجتمعات.',
    epistemicHighlights: [
      {
        label: 'حقيقة تشريعية',
        category: 'established_fact',
        statement: 'أقرّت الشريعة الإسلامية للمرأة ذمةً ماليةً مستقلةً كاملة وحق التملك والتعاقد والتقاضي منذ القرن السابع الميلادي دون وصاية مالية من الأب أو الزوج.',
      },
      {
        label: 'توضيح فقهي مهم',
        category: 'scholarly_interpretation',
        statement: 'القاعدة القرآنية «للذكر مثل حظ الأنثيين» ليست قاعدة عامة لجميع حالات الميراث؛ فهناك أكثر من ثلاثين حالة ترث فيها المرأة مثل الرجل أو أكثر منه أو ترث بينما لا يرث الذكر.',
      },
    ],
    sections: {
      introduction:
        'تُعد قضايا المرأة من أكثر المحاور حضوراً في الجدل المعاصر، وكثيراً ما تُختزل المنظومة الإسلامية في لقطات مبتورة عن سياقها أو تُحمَّل الشريعة تبعات عادات اجتماعية وأعراف قبلية تحاربها النصوص الشرعية نفسها.',
      disputePoint:
        'يتمركز التساؤل حول مفهوم العدالة في الفقه الإسلامي: هل تعني العدالة التطابق الحسابي الأعمى في كل وظيفة وحق مع تجاهل الأعباء المالية الموزعة، أم تقوم على التكامل وتناسب الحقوق مع الواجبات؟',
      strongestObjection:
        'يشير المنتقدون إلى نصوص بعينها — مثل نصيب البنت في الميراث مع أخيها، واشتراط شاهدتين في توثيق الدَّين التجاري في آية المداينة، ومفهوم القوامة الزوجية — معتبرين إياها علامات على دونية قانونية مقارنة بمفهوم المساواة المطلقة.',
      historicalBackground:
        'جاء الإسلام في عالم كانت المرأة فيه تُوأد في بعض قبائل العرب أو تُورَث كمتاع ولا تملك حق الإرث أو إدارة أموالها في العديد من القوانين القديمة والوسيطة. فأثبت لها حق الحياة، والميراث، والرضا في الزواج، والذمة المالية المنفصلة التي لم تحصل عليها المرأة الأوروبية في بعض التشريعات المدنية إلا في أواخر القرن التاسع عشر.',
      assumptionsAnalysis:
        'يقع الاعتراض في مغالطة «انتزاع الجزء من المنظومة». فالنظر إلى نصف حصة الإرث دون النظر إلى أن الرجل مكلّف شرعاً بالمهر والنفقة الكاملة على زوجته وأبنائه وربما والديه، بينما المرأة غير مكلفة بإنفاق قرش واحد من مالها الخاص، يحوّل القراءة إلى حساب غير متوازن.',
      logicalAnalysis:
        '١. في الميراث: توزيع التركة يرتبط بدرجة القرابة ومسؤولية الإنفاق المالي لا بالجنس؛ ولذلك ترث الأم مثل الأب (السدس لكل منهما) عند وجود الفرع الوارث، بل قد ترث البنت النصف والجد السدس.\n٢. في الشهادة: شهادة المرأة الواحدة مقبولة ونافذة وحدها في مسائل عظيمة كالرواية والفتوى وأحوال النساء واللّعان المساوي لشهادة الرجل، أما آية البقرة: ٢٨٢ فتتعلق بتوثيق الديون التجارية في مجتمع لم تكن النساء يمارسن فيه غالباً عقود الدين، ولذلك نصت الآية على «أن تضل إحداهما فتذكر إحداهما الأخرى» تعليلاً بالخبرة والاعتياد.\n٣. في القوامة: القوامة تكليف بالرعاية والإنفاق والالتزام الأسري، لا تفويضاً بالاستبداد؛ وقد نهى النبي ﷺ عن إهانة النساء وأكد أن خير الرجال خيرهم لأهله.',
      quranHadithEvidence:
        'الأصل القرآني الحاكم في الكرامة الإنسانية والمسؤولية هو التساوي التام: ﴿فَاسْتَجَابَ لَهُمْ رَبُّهُمْ أَنِّي لَا أُضِيعُ عَمَلَ عَامِلٍ مِّنكُم مِّن ذَكَرٍ أَوْ أُنثَىٰ ۖ بَعْضُكُم مِّن بَعْضٍ﴾ [آل عمران: ١٩٥]، وقوله: ﴿وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ﴾ [البقرة: ٢٢٨].',
      scientificHistoricalEvidence:
        'تُظهر سجلات المحاكم الشرعية العثمانية والمملوكية المحفوظة في الأرشيفات التاريخية (كما وثقته دراسات جوديث تاكر ومايا شاتزميلر) حضوراً قوياً للمرأة المسلمة في تملك العقارات والوقف والتقاضي وإدارة الأوقاف والذمم المالية قبل قرون من الحداثة.',
      counterObjections:
        'قد يقال: «ماذا لو كانت المرأة اليوم هي التي تنفق على الأسرة فعلياً في مجتمع معاصر؟». ويبقى الفقه الإسلامي متيحاً للشروط الاتفاقية في عقد الزواج والهبة والوصية، مع التنبيه على أن القصور التطبيقي في حرمان النساء من ميراثهن في بعض الأرياف والبيئات هو مخالفة صريحة للشرع لا يقرّها الفقه.',
      conclusion:
        'العدل الإسلامي يجمع بين التساوي التام في الكرامة والجزاء، والتكامل المتوازن في الحقوق والواجبات الأسرية، مع ذمة مالية مستقلة تماماً للمرأة وتجريم صريح لكل ظلم أسري أو عرف اجتماعي يهدر حقوقها.',
    },
    references: [
      {
        id: 'ref-wr-1',
        title: 'تحرير المرأة في عصر الرسالة',
        author: 'عبد الحليم أبو شقة',
        work: 'دار القلم (١٩٩٠)',
        details: 'موسوعة موثقة من القرآن والصحيحين في مشاركة المرأة وحقوقها.',
        kind: 'secondary',
      },
      {
        id: 'ref-wr-2',
        title: 'In the House of the Law: Gender and Islamic Law in Ottoman Syria and Palestine',
        author: 'Judith E. Tucker',
        work: 'University of California Press (1998)',
        details: 'توثيق أرشيفي لممارسة النساء لحقوقهن القضائية والمالية في المحاكم الشرعية.',
        kind: 'secondary',
      },
      {
        id: 'ref-wr-3',
        title: 'الموافقات في أصول الشريعة',
        author: 'أبو إسحاق الشاطبي (ت ٧٩٠هـ)',
        work: 'مقاصد الشريعة',
        details: 'التمييز بين المقاصد الكلية الثابتة والعوائد المتغيرة.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['islam-spread-by-sword', 'religious-diversity-differences'],
    version: 1,
    updatedAtLabel: '١٥ جمادى الأولى ١٤٤٨',
  },
];
