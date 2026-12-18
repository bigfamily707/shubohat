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
    keyQuestions: [
      'هل يمكن إثبات وجود الخالق بالعقل؟',
      'من خلق الخالق؟',
      'هل الإلحاد مجرد عدم إيمان ولا يحتاج إلى دليل؟',
      'هل العلم التجريبي أغنانا عن وجود الإله؟',
      'لماذا لا يظهر الله لنا بوضوح (شبهة الخفاء الإلهي)؟',
      'لماذا خلقنا الله للعبادة وهل هو محتاج إلينا؟',
    ],
    recommendedPathId: 'atheism-to-faith',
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
    keyQuestions: [
      'هل القرآن من تأليف محمد ﷺ؟',
      'هل حُرِّف القرآن حين جُمِع وأُحرِقت المصاحف زمن عثمان؟',
      'هل اختلاف القراءات القرآنية يعني وجود عدة نسخ من القرآن؟',
      'هل توجد تناقضات داخلية أو أخطاء علمية في القرآن؟',
      'هل اقتبس القرآن من الأناجيل المنحولة والتوراة وأساطير الأولين؟',
      'هل يثبت النسخ تغيّر رأي الله؟ وهل التحدي البلاغي موضوعي؟',
    ],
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
    keyQuestions: [
      'هل كان محمد ﷺ صادقاً في دعواه أم طالباً للملك أو واهماً؟',
      'كيف نرد على شبهة زواجه ﷺ من عائشة رضي الله عنها بمنهجية تاريخية؟',
      'لماذا تعدّدت زوجات النبي ﷺ وما حقيقة زواجه بزينب بنت جحش؟',
      'هل حادثة بني قريظة وغزوات السيرة تنافي الرحمة والعدالة؟',
      'هل أتى النبي ﷺ بمعجزات حسية؟ وهل توجد بشارات به في الكتب السابقة؟',
      'ما حقيقة قصة «الغرانيق» ودعوى تفسير الوحي بالصرع أو الهلوسة؟',
    ],
    recommendedPathId: 'evidences-of-prophethood',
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
    keyQuestions: [
      'هل كُتب الحديث النبوي لأول مرة بعد ٢٠٠ عام من وفاة النبي ﷺ؟',
      'هل اعتمد المحدثون على الإسناد وحده وأهملوا نقد المتن والعقل؟',
      'لماذا روى أبو هريرة رضي الله عنه آلاف الأحاديث رغم قصر صحبته؟',
      'هل يكفينا القرآن وحده دون السنة النبوية؟',
      'كيف نفهم أحاديث الذبابة، و«ناقصات عقل ودين»، وحدّ الردة؟',
      'هل تتعارض الأحاديث الصحيحة مع بعضها أو مع العلم الحديث؟',
    ],
    recommendedPathId: 'understanding-sunnah',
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
    keyQuestions: [
      'هل عقيدة التثليث معقولة منطقياً؟ وكيف يقرّر الإسلام التوحيد الخالص؟',
      'هل قال المسيح عيسى عليه السلام في الأناجيل «أنا الله فاعبدوني»؟',
      'ما حقيقة «وَلَٰكِن شُبِّهَ لَهُمْ» وقضية صلب المسيح بين الإسلام والمسيحية؟',
      'هل يقبل العدل الإلهي عقيدة الخطيئة الأصلية والفداء بالصلب؟',
      'ما الرد على «المعضلة الإسلامية» وهل يشهد القرآن بصحة الكتاب المقدس الحالي؟',
      'هل أخطأ القرآن حين أنكر اتخاذ مريم معبوداً من دون الله في المائدة: ١١٦؟',
    ],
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
    keyQuestions: [
      'هل يُجيز العقل والتوراة نسخ الشرائع وتجديد الرسالات بعد موسى عليه السلام؟',
      'ما الرد التاريخي واللغوي على شبهة «عزير ابن الله» في سورة التوبة: ٣٠؟',
      'من هو الذبيح في سورة الصافات والتكوين: إسماعيل أم إسحاق عليهما السلام؟',
      'هل تُحصر النبوة في بني إسرائيل، وكيف نتحقق من بشارة التثنية ١٨: ١٨؟',
      'هل حُفظت التوراة حرفياً دون تغيير أم تشهد المخطوطات العبرية بوقوع التحريف؟',
      'هل يعادي الإسلام اليهود كعرق ودين، وكيف نفهم آيات أهل الكتاب وغزوة خيبر؟',
    ],
    recommendedPathId: 'judaism-islam',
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
    keyQuestions: [
      'هل يتعارض التطور البيولوجي مع التصور الإسلامي للخلق؟',
      'ما الفرق بين العلم التجريبي و«العلموية» التي تزعم احتكار الحقيقة؟',
      'هل يُغني الانفجار العظيم أو فرضية تعدد الأكوان عن الحاجة إلى الخالق؟',
      'كيف نفسّر الضبط الدقيق للثوابت الفيزيائية وأصل المعلومات في الحمض النووي؟',
      'هل يمكن اختزال الوعي والعقل والروح البشرية في مجرد تفاعلات عصبية؟',
      'هل تتعارض المعجزات مع قوانين الطبيعة، وهل عارض الإسلام العلم التجريبي تاريخياً؟',
    ],
    recommendedPathId: 'science-and-faith',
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
    keyQuestions: [
      'ما الحكمة التشريعية والبنيوية وراء نظام المواريث وتكاليف الأسرة؟',
      'هل ترث المرأة نصف الرجل دائماً في الفرائض الإسلامية أم هناك حالات تتساوى أو تزيد فيها؟',
      'ما معنى «شهادة امرأتين» في البقرة: ٢٨٢ وهل تعني نقصان عقل المرأة أو أهليتها؟',
      'كيف نفهم آية القوامة و«واضربوهن» في النساء: ٣٤ مع هدي النبي ﷺ الرافض للعنف؟',
      'لماذا أباح الإسلام تعدد الزوجات للرجل وقصره بضوابط العدل الصارمة؟',
      'ما حقوق المرأة في إنهاء الزواج (الخلع والفسخ) وما حكمة الحجاب والستر في الإسلام؟',
    ],
    recommendedPathId: 'women-and-family-islam',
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
    keyQuestions: [
      'كيف نوفّق بين «لا إكراه في الدين» وبين نصوص حدّ الردّة؟',
      'هل الحدود الشرعية قاسية أم محاطة بشروط إثبات ودرء بالشبهات؟',
      'لماذا لم يُلغِ الإسلام الرقّ دفعة واحدة وكيف جفّف منابعه؟',
      'ما سياق آية السيف ومفهوم الجهاد وضوابط الحرب في الإسلام؟',
      'هل يضطهد نظام الذمة والجزية غير المسلمين أم ينظّم المواطنة؟',
      'كيف تتكامل مقاصد الشريعة مع منظومة حقوق الإنسان والحريات المعاصرة؟',
    ],
    recommendedPathId: 'sharia-rights-and-freedoms',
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
    keyQuestions: [
      'لماذا خلق الله الزلازل والأمراض والكوارث الطبيعية؟',
      'كيف يلتقي العدل الإلهي بألم الأطفال والأبرياء؟',
      'كيف نفهم خلود النار مع رحمة الله الواسعة وعدله؟',
      'ماذا تعني آيات «يُضلّ من يشاء ويهدي من يشاء»؟',
      'لماذا لا يظهر الله عياناً ليزول الشك وتنتهي الحيرة؟',
      'هل يستطيع الإلحاد نفسه تعريف «الشر» أو إعطاء الألم معنى؟',
    ],
    recommendedPathId: 'predestination-and-problem-of-evil',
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
    keyQuestions: [
      'كيف نقرأ الفتنة الكبرى وصراع الصحابة بميزان علمي منصف؟',
      'هل أحرق المسلمون مكتبة الإسكندرية حقاً؟',
      'ما حقيقة التعايش الديني والحضاري في الأندلس والمشرق؟',
      'هل يصحّ محاكمة نصوص الإسلام بأخطاء الملوك والدول التاريخية؟',
      'كيف تقارَن رحمة صلاح الدين عند فتح القدس بمجزرة ١٠٩٩م؟',
      'كم استغرق تحوّل شعوب الشرق الأوسط إلى الإسلام تاريخياً وإحصائياً؟',
    ],
    recommendedPathId: 'islamic-history-and-civilization',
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
    keyQuestions: [
      'هل يتعارض العقل الصريح مع النقل الصحيح في الإسلام؟',
      'لماذا سقطت الوضعية المنطقية والتجريبية الصرفة فلسفياً؟',
      'هل يهدم الإلحاد الطبيعي الثقة في العقل البشري والمنطق؟',
      'ما الموقف العقلاني من اللاأدرية المطلقة ومغالطة عبء الإثبات؟',
      'لماذا تُعدّ النسبية المعرفية وما بعد الحداثة تناقضاً ذاتياً؟',
      'هل قتل الإمام الغزالي العقل والعلم في الحضارة الإسلامية حقاً؟',
    ],
    recommendedPathId: 'philosophy-reason-and-revelation',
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
    keyQuestions: [
      'هل يمكن تأسيس أخلاق موضوعية ملزمة في غياب مرجعية إلهية؟',
      'كيف يُجيب الإسلام عن «معضلة يوثيفرو»: هل الخير اعتباطي أم معيار مستقل فوق الله؟',
      'هل تكفي الأخلاق التطورية لتفسير الإيثار والتضحية وتجاوز مغالطة هيوم؟',
      'ما الفرق بين النفعية العلمانية («أعظم سعادة لأكبر عدد») وأخلاق المقاصد الإسلامية؟',
      'هل يتحوّل الحق والظلم إلى مجرد تصويت اجتماعي أو رضا متبادل في النسبية الأخلاقية؟',
      'هل يُفسد الثواب والعقاب في الجنة والنار إخلاص النية في الأخلاق الإسلامية؟',
    ],
    recommendedPathId: 'ethics-and-moral-objectivity',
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
    keyQuestions: [
      'لماذا توجد اختلافات في الأديان؟',
      'ما الفرق بين العلمانية المحايدة والعلمانية الإقصائية؟',
      'لماذا يتصاعد القلق والعدمية وأزمة المعنى رغم الوفرة المادية الحديثة؟',
      'ما موقف الإسلام من الخلاص والتعددية الدينية ومصير أهل الفترة؟',
      'هل الإيمان مجرّد «أفيون للشعوب» أو وهم نفسي للتعزية كما زعم ماركس وفرويد؟',
      'هل يُقيّد الدين الحرية الإنسانية أم يحرّرها من عبودية الشهوات والهوى؟',
      'هل صار الإسلام «تراثاً قديماً» لا يصلح لعصر الحداثة السائلة والقرن الحادي والعشرين؟',
    ],
    recommendedPathId: 'contemporary-doubts-and-secularism',
  },
];

export const SEARCH_EXAMPLES: string[] = [
  'من خلق الله؟ وهل يلزم التسلسل اللانهائي؟',
  'هل وجود الشر يتعارض مع وجود الله؟',
  'هل العلم التجريبي أغنانا عن الإله؟',
  'لماذا لا يظهر الله لنا بوضوح؟',
  'لماذا خلقنا الله للعبادة وهل هو محتاج إلينا؟',
  'هل يمكن تأسيس أخلاق موضوعية بلا دين؟',
  'هل الإلحاد مجرد عدم إيمان؟',
  'هل القرآن من تأليف محمد؟',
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
        title: 'عبء الإثبات وموقف الفطرة من الإلحاد',
        summary: 'تفكيك دعوى أن الإلحاد «مجرد عدم إيمان» لا يحتاج دليلاً، وعرض تأصيل الفطرة والبداهة العقلية.',
        articleId: 'atheist-burden-of-proof',
        reflectionPrompt: 'هل غياب القناعة الذاتية يساوي دليلاً معرفياً على عدم وجود الخالق؟',
      },
      {
        id: 'af-2',
        title: 'تفكيك سؤال: من خلق الله؟',
        summary: 'الفرق الحاسم بين واجب الوجود والممكن الحادث، واستحالة التسلسل اللانهائي للعلل.',
        articleId: 'who-created-the-creator',
        reflectionPrompt: 'لماذا لا ينطبق قانون «لكل حادث سبب» على ما لا بداية له؟',
      },
      {
        id: 'af-3',
        title: 'العلم التجريبي ووهم الاستغناء عن الخالق',
        summary: 'الفرق بين اكتشاف قوانين الطبيعة وتفسير مصدر وجودها وإحكامها الغائي.',
        articleId: 'science-replaces-god',
        reflectionPrompt: 'هل شرح آلية عمل المحرك ينفي وجود صانع المحرك؟',
      },
      {
        id: 'af-4',
        title: 'شبهة الخفاء الإلهي والغاية من الخلق',
        summary: 'لماذا يُختبر الإنسان بالغيب؟ وما معنى العبادة في ضوء الغنى الإلهي المطلق؟',
        articleId: 'divine-hiddenness-objection',
        reflectionPrompt: 'كيف يغيّر الإكراه الحسي المباشر حقيقة الحرية والاختبار الأخلاقي؟',
      },
      {
        id: 'af-5',
        title: 'إشكالية الشر والأخلاق الموضوعية بلا دين',
        summary: 'كيف يجتمع وجود الألم مع حكمة الخالق، ولماذا يصعب تأسيس إلزام أخلاقي مطلق مادياً؟',
        articleId: 'morality-without-god',
        reflectionPrompt: 'على أي معيار ملزم يعتمد الملحد لإدانة الظلم إذا كانت القيم محض تفضيلات بيولوجية؟',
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
        title: 'جمع القرآن وتوحيد المصاحف وتعدد القراءات',
        summary: 'التحقيق التاريخي في جمع أبي بكر وعثمان رضي الله عنهما وحقيقة الأحرف السبعة والقراءات العشر.',
        articleId: 'quran-preservation-collection-uthman',
        reflectionPrompt: 'ما الفارق المنهجي بين توحيد المصاحف على العرضة الأخيرة وبين التحريف النصي؟',
      },
      {
        id: 'uq-3',
        title: 'تفكيك دعوى التناقضات والأخطاء العلمية المزعومة',
        summary: 'التمييز بين لسان البيان العربي والافتراضات العلمية المتغيرة وتأويل مشكل القرآن.',
        articleId: 'quran-alleged-contradictions',
        reflectionPrompt: 'كيف يكشف السياق واللغة العربية أن كثيراً من «التناقضات» هي مجرد قراءة مبتورة؟',
      },
      {
        id: 'uq-4',
        title: 'الاقتباس من أهل الكتاب والناسخ والمنسوخ',
        summary: 'رد شبهات الأناجيل المنحولة و«يا أخت هارون» وتوضيح حكمة التدرج التشريعي والإعجاز البياني.',
        articleId: 'quran-christian-jewish-borrowing',
        reflectionPrompt: 'لماذا ينقض التصحيح اللاهوتي والتاريخي في القرآن دعوى النقل الأعمى؟',
      },
    ],
  },
  {
    id: 'evidences-of-prophethood',
    title: 'دلائل النبوة وتحقيق السيرة',
    audience: 'للباحثين والمتشككين والمهتمين بالسيرة النبوية',
    description: 'مسار تحقيقي يفحص صدق النبي ﷺ ودلائل نبوته، ويرد على أبرز شبهات الملحدين والنصارى والمستشرقين حول السيرة بأسانيد موثقة.',
    estimatedHours: 5,
    steps: [
      {
        id: 'ep-1',
        title: 'اختبار الصدق ودلائل النبوة',
        summary: 'تفكيك فرضيتي الكذب والوهم النفسي بأحداث السيرة الصحيحة وبرهان الثلاثية العقلية.',
        articleId: 'prophet-sincerity-proofs-of-prophethood',
        reflectionPrompt: 'كيف تفسّر رفض النبي ﷺ للملك والمال والجاه مع قدرته على نيلها دون حرب؟',
      },
      {
        id: 'ep-2',
        title: 'المعجزات الحسية وبشارات الكتب السابقة',
        summary: 'فحص تواتر المعجزات النبوية ودلالة النبوءات التاريخية والبشارات في التوراة والإنجيل.',
        articleId: 'prophetic-miracles-and-biblical-prophecies',
        reflectionPrompt: 'ما الفارق المنهجي بين المعجزة العقلية الخالدة والمعجزات المقترحة تعنتاً؟',
      },
      {
        id: 'ep-3',
        title: 'فقه السياق في زواج عائشة وتعدد الزوجات',
        summary: 'تحرير القواعد التاريخية والأخلاقية بعيداً عن الإسقاط الحاضري وحكايات القصاصين.',
        articleId: 'prophet-marriage-aisha-historical-analysis',
        reflectionPrompt: 'لماذا لم يعترض أحد من خصوم النبي ﷺ المعاصرين على زواجه من عائشة طوال اثني عشر قرناً؟',
      },
      {
        id: 'ep-4',
        title: 'حادثة بني قريظة وأخلاقيات الحرب في السيرة',
        summary: 'دراسة قانون الخيانة العظمى، وتحكيم سعد بن معاذ، وضوابط القتال في السنة الصحيحة.',
        articleId: 'banu-qurayza-and-ghazawat-ethics',
        reflectionPrompt: 'ما الفارق بين عقوبة الخيانة العسكرية المسلحة أثناء الحصار وبين الاعتداء على المدنيين؟',
      },
      {
        id: 'ep-5',
        title: 'نقد قصة الغرانيق ودعوى الصرع طبياً وحديثياً',
        summary: 'البرهان السندي والمتني على بطلان قصة الغرانيق، واستحالة تفسير الوحي باضطراب عصبي.',
        articleId: 'satanic-verses-and-epilepsy-claims',
        reflectionPrompt: 'كيف يمكن التحقق من صحة الروايات المنسوبة للتاريخ قبل بناء حكم عقدي عليها؟',
      },
    ],
  },
  {
    id: 'understanding-sunnah',
    title: 'توثيق السنة ومنهج المحدثين',
    audience: 'للباحثين والمتشككين والمهتمين بعلوم الحديث',
    description: 'مسار منهجي يعالج تاريخ تدوين السنة، وضوابط نقد الإسناد والمتن، وحجية السنة، وأبرز الأحاديث المثيرة للجدل بمصادر موثقة.',
    estimatedHours: 5,
    steps: [
      {
        id: 'us-1',
        title: 'حقيقة تدوين السنة ونقض أسطورة الـ٢٠٠ عام',
        summary: 'التمييز بين التدوين المبكر في عهد الصحابة وبين التصنيف المجرّد في صحيح البخاري.',
        articleId: 'hadith-compilation-200-years-myth',
        reflectionPrompt: 'ما الفارق بين «أول كتابة للحديث» وبين «أول كتاب يفرز الصحيح المجرّد»؟',
      },
      {
        id: 'us-2',
        title: 'نقد الإسناد والمتن معاً عند المحدثين',
        summary: 'كيف طبّق أئمة الحديث شروط الشذوذ والعلة والعقل لردّ الروايات المنكرة.',
        articleId: 'isnad-and-matn-criticism-methodology',
        reflectionPrompt: 'كيف يجمع شرطا «انتفاء الشذوذ والعلة» بين النقد الخارجي والداخلي للنص؟',
      },
      {
        id: 'us-3',
        title: 'حجية السنة وشبهة الاكتفاء بالقرآن',
        summary: 'البرهان القرآني والعملي على استحالة فهم وتطبيق الشريعة دون السنة النبوية.',
        articleId: 'quranism-authority-of-sunnah',
        reflectionPrompt: 'كيف يعرف من يزعم الاكتفاء بالقرآن عدد الركعات ونِصاب الزكاة؟',
      },
      {
        id: 'us-4',
        title: 'مرويات أبي هريرة رضي الله عنه بالأرقام',
        summary: 'الفرق بين الروايات بالمكرّر والمتون المستقلة وتفرّغ أهل الصفة للحفظ والتعليم.',
        articleId: 'abu-hurayrah-narration-objection',
        reflectionPrompt: 'لماذا ينبغي فحص عدد المتون دون تكرار الأسانيد قبل إطلاق الأحكام؟',
      },
      {
        id: 'us-5',
        title: 'فهم الأحاديث المشكلة ومختلف الحديث',
        summary: 'تحرير أحاديث الذبابة والمرأة والردة ودفع التعارض المزعوم مع العلم والنقل.',
        articleId: 'controversial-hadiths-fly-woman-dog-apostasy',
        reflectionPrompt: 'كيف يزول الإشكال بمجرد قراءة الحديث كاملاً ضمن سياقه اللغوي والتشريعي؟',
      },
    ],
  },
  {
    id: 'christianity-islam',
    title: 'المسيحية والإسلام: دراسة مقارنة',
    audience: 'للمسيحيين والباحثين في مقارنة الأديان',
    description: 'حوار معرفي هادئ حول التوحيد والمسيح والوحي وتاريخ المجامع الكنسية بمصادر أولية موثقة.',
    estimatedHours: 5,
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
        title: 'التوحيد الخالص وفحص عقيدة التثليث',
        summary: 'تحليل منطقي وتاريخي لعقيدة الثالوث ومراجعة نصوص الألوهية المنسوبة للمسيح.',
        articleId: 'trinity-rational-and-quranic-critique',
        reflectionPrompt: 'كيف يميّز العقل بين «الغيب الذي يفوق الإدراك» وبين «التناقض المنطقي»؟',
      },
      {
        id: 'ci-3',
        title: 'الصلب والفداء والخطيئة الأصلية',
        summary: 'فحص «شُبِّه لهم» ومعضلة معاقبة البريء عن المذنب مقابل التوبة المباشرة في الإسلام.',
        articleId: 'original-sin-and-vicarious-atonement',
        reflectionPrompt: 'هل يتحقق العدل الإلهي بتحميل إنسان بريء خطيئة مليارات البشر؟',
      },
      {
        id: 'ci-4',
        title: 'تفكيك «المعضلة الإسلامية» وتاريخ النص الإنجيلي',
        summary: 'الفرق بين الوحي الأصلي وما كُتب لاحقاً، ومعنى «مهيمناً عليه» في سورة المائدة.',
        articleId: 'bible-textual-preservation-and-tahrif',
        reflectionPrompt: 'كيف يجمع القرآن بين الإقرار ببقايا الحق في الكتب السابقة وكشف التحريف؟',
      },
      {
        id: 'ci-5',
        title: 'شبهة تأليه مريم والرد النصي والتاريخي',
        summary: 'تحرير سياق المائدة: ١١٦ والتمييز بينها وبين آية التثليث في المائدة: ٧٣.',
        articleId: 'quran-mary-trinity-objection',
        reflectionPrompt: 'ما الفارق بين معنى «اتخاذ إله/معبود» وبين تركيب الثالوث النيقي؟',
      },
    ],
  },
  {
    id: 'judaism-islam',
    title: 'اليهودية والإسلام: دراسة مقارنة',
    audience: 'للباحثين في مقارنة الأديان والتراث الإبراهيمي',
    description: 'حوار معرفي موثّق حول نسخ الشريعة الموسوية، وعزير، والذبيح، وعالمية النبوة، وتاريخ حفظ التوراة، والتعايش الإسلامي اليهودي.',
    estimatedHours: 5,
    steps: [
      {
        id: 'ji-1',
        title: 'حكمة نسخ الشرائع وتجديد العهد الإلهي',
        summary: 'التمييز بين البداء المستحيل والنسخ المشروع، وأدلة تغيّر الأحكام داخل العهد القديم نفسه.',
        articleId: 'torah-abrogation-naskh-objection',
        reflectionPrompt: 'ما الفارق بين ثبات العقيدة الأخلاقية والتوحيدية وبين تغيّر الشرائع العملية باختلاف الأمم؟',
      },
      {
        id: 'ji-2',
        title: 'شبهة «عزير ابن الله» والتحقيق النصي والتاريخي',
        summary: 'تحرير أسلوب تغليب البعض في القرآن، وقراءة التراث الأبوكريفي والألقاب الإسرائيلية.',
        articleId: 'quran-uzayr-son-of-god-objection',
        reflectionPrompt: 'كيف نميّز بين نسبة قول لفرقة خاصة وبين تعميمه على كل اليهود في جميع العصور؟',
      },
      {
        id: 'ji-3',
        title: 'الذبيح والعهد الإبراهيمي: إسماعيل وإسحاق',
        summary: 'فحص سياق الصافات ومواضع التوتر في التكوين ٢٢ والوعود الإلهية لذرية إسماعيل.',
        articleId: 'ishmael-vs-isaac-sacrifice-and-covenant',
        reflectionPrompt: 'لماذا ينفرد إسماعيل تاريخياً بوصف «الابن الوحيد» خلال الأربع عشرة سنة الأولى؟',
      },
      {
        id: 'ji-4',
        title: 'بشارة التثنية ١٨ وتاريخ المخطوطات العبرية',
        summary: 'إثبات عالمية النبوة ومقارنة النص الماسوري بالسبعينية والسامرية ومخطوطات قمران.',
        articleId: 'jewish-prophethood-deuteronomy-18-and-ishmael',
        reflectionPrompt: 'لماذا تشترط التثنية نبياً «مثل موسى من بين إخوتهم» بعد شهادة التكوين وموت موسى؟',
      },
      {
        id: 'ji-5',
        title: 'صورة اليهود في القرآن والسيرة والتاريخ',
        summary: 'التفرقة بين نقد الموقف السياسي وعموم أهل الكتاب، وتاريخ الأمان الإسلامي لليهود.',
        articleId: 'prophet-attitude-to-jews-khaybar-and-antisemitism',
        reflectionPrompt: 'كيف تكشف صحيفة المدينة وحماية الذمي الفارق بين الخلاف العسكري والعنصرية الدينية؟',
      },
    ],
  },
  {
    id: 'science-and-faith',
    title: 'العلم التجريبي والإيمان: التكامل والحدود',
    audience: 'للطلاب والباحثين والمهتمين بفلسفة العلم والكونيات',
    description: 'مسار منهجي يفصل بين العلم والعلموية، ويفحص بداية الكون والضبط الدقيق وأصل الحياة والوعي ومكانة المعجزات وتاريخ العلوم الإسلامية.',
    estimatedHours: 5,
    steps: [
      {
        id: 'sf-1',
        title: 'العلم التجريبي وحدود «العلموية»',
        summary: 'لماذا يناقض ادعاء «لا حقيقة إلا بالعلم التجريبي» نفسه منطقياً؟',
        articleId: 'scientism-vs-science-limits',
        reflectionPrompt: 'هل يمكن إثبات القوانين المنطقية أو القيم الأخلاقية داخل المختبر الكيميائي؟',
      },
      {
        id: 'sf-2',
        title: 'بداية الكون وتعدد الأكوان والضبط الدقيق',
        summary: 'قراءة فلسفية محرّرة للانفجار العظيم والفراغ الكمّي وثوابت الكون الحساسة.',
        articleId: 'big-bang-multiverse-and-universe-beginning',
        reflectionPrompt: 'ما الفارق بين «الفراغ الفيزيائي المحكوم بالقوانين» وبين «العدم المحض»؟',
      },
      {
        id: 'sf-3',
        title: 'نشأة الحياة وأصل الشفرة الجينية',
        summary: 'التمييز بين تكون الجزيئات العضوية وبين نشوء المعلومات الوظيفية في الخلية الأولى.',
        articleId: 'origin-of-life-dna-information',
        reflectionPrompt: 'لماذا لا تستطيع آلية الانتقاء الطبيعي تفسير نشوء أول خلية قادرة على التكاثر؟',
      },
      {
        id: 'sf-4',
        title: 'الوعي والعقل وإشكالية المادية الاختزالية',
        summary: 'استعراض برهان الإنسان المعلّق لابن سينا ومعضلة الوعي الصعبة وحدود الأعصاب.',
        articleId: 'consciousness-mind-and-soul-reductionism',
        reflectionPrompt: 'إذا كانت أفكارنا محض تفاعلات كيميائية عمياء، فما ضمان صدقها العقلي؟',
      },
      {
        id: 'sf-5',
        title: 'المعجزات وقوانين الطبيعة وتاريخ العلم الإسلامي',
        summary: 'كيف أرست الرؤية القرآنية المنهج التجريبي عند ابن الهيثم والبيروني دون صراع كنسي؟',
        articleId: 'miracles-and-laws-of-nature-golden-age',
        reflectionPrompt: 'هل خرق العادة من واضع القانون ينقض انتظام الكون أم يثبت هيمنته عليه؟',
      },
    ],
  },
  {
    id: 'women-and-family-islam',
    title: 'المرأة والأسرة في ميزان العدل الإسلامي',
    audience: 'للباحثين والمتشككين والمهتمين بقضايا المرأة والأسرة',
    description: 'قراءة فقهية ومقاصدية وتاريخية لمنظومة الميراث والشهادة والقوامة والتعدد والطلاق والحجاب بعيداً عن التعميم والأعراف المختلة.',
    estimatedHours: 5,
    steps: [
      {
        id: 'wf-1',
        title: 'حقيقة أنصبة الميراث وتكاليف النفقة',
        summary: 'استعراض أكثر من ٣٠ حالة في الفرائض ترث فيها المرأة مثل الرجل أو أكثر منه أو بدونه.',
        articleId: 'women-inheritance-half-share-myth',
        reflectionPrompt: 'هل تقاس العدالة المالية بتطابق الأرقام أم بالتوازن بين الحقوق والالتزامات الإلزامية؟',
      },
      {
        id: 'wf-2',
        title: 'شهادة المرأة بين الرواية والقضاء',
        summary: 'الفرق الحاسم بين الرواية الفردية المتساوية وبين توثيق الديون التجارية في البقرة: ٢٨٢.',
        articleId: 'women-testimony-half-man-analysis',
        reflectionPrompt: 'لماذا قُبلت رواية عائشة رضي الله عنها وحدها في أكثر من ألفي حديث شرعي؟',
      },
      {
        id: 'wf-3',
        title: 'القوامة وآية النساء: ٣٤ ونبذ العنف الأسري',
        summary: 'تفكيك سياق النشوز ومراحل العلاج المتدرّجة ورفض النبي ﷺ التام لضرب النساء.',
        articleId: 'qiwamah-and-nisa-34-wadribuhunna',
        reflectionPrompt: 'كيف يجمع فهم الآية بين شرط الإنفاق والمسؤولية وبين الهدي النبوي الثابت بعدم الضرب؟',
      },
      {
        id: 'wf-4',
        title: 'تعدد الزوجات وحقوق المرأة في الطلاق والخلع',
        summary: 'القيود التاريخية والعدل المشترط، ومسارات الخلع والفسخ والاشتراط في عقد الزواج.',
        articleId: 'divorce-and-khul-rights-in-islam',
        reflectionPrompt: 'كيف يحقق حق الخلع والاشتراط في العقد توازناً عملياً لصون كرامة الزوجة؟',
      },
      {
        id: 'wf-5',
        title: 'الحجاب وحضور المرأة في التاريخ الإسلامي',
        summary: 'أولوية غضّ البصر للرجال، وتحرير المرأة من التشييء، ونماذج العالمات والرائدات.',
        articleId: 'hijab-modesty-and-female-dignity',
        reflectionPrompt: 'كيف يثبت دور أم المؤمنين عائشة وفاطمة الفهرية أن الحجاب لم يمنع الإسهام الحضاري؟',
      },
    ],
  },
  {
    id: 'sharia-rights-and-freedoms',
    title: 'الشريعة والحقوق والحريات في ميزان المقاصد',
    audience: 'للباحثين والمتشككين والمهتمين بالفقه المقاصدي وحقوق الإنسان',
    description: 'قراءة أصولية وتاريخية ومقاصدية لقضايا حرية المعتقد، والحدود، والرق، والجهاد، وأهل الذمة، ومقاصد الشريعة مقارنة بالمواثيق الحقوقية الحديثة.',
    estimatedHours: 5,
    steps: [
      {
        id: 'sr-1',
        title: 'حرية المعتقد ونصوص حدّ الردّة',
        summary: 'التمييز بين تبديل الاعتقاد السلمي والخيانة السياسية المحارِبة في ضوء القرآن والسيرة.',
        articleId: 'apostasy-and-freedom-of-belief',
        reflectionPrompt: 'كيف تعامل النبي ﷺ مع الأعرابي الذي طلب إقالته من البيعة وترك الإسلام في المدينة؟',
      },
      {
        id: 'sr-2',
        title: 'فلسفة الحدود وقاعدة درء العقوبة بالشبهات',
        summary: 'شروط الإثبات البالغة الصرامة وسوابق القضاء الشرعي في تفعيل الرحمة والوقاية.',
        articleId: 'hudud-penalties-and-mercy-of-sharia',
        reflectionPrompt: 'لماذا أوقف عمر بن الخطاب رضي الله عنه تنفيذ حدّ السرقة عام المجاعة؟',
      },
      {
        id: 'sr-3',
        title: 'تدرّج الإسلام في تجفيف منابع الرقّ',
        summary: 'مقارنة السياسة الإسلامية بالواقع العالمي القديم وتحرير العبيد عبر الكفارات والمكاتبة.',
        articleId: 'slavery-and-gradual-abolition-in-islam',
        reflectionPrompt: 'ما الفرق بين فتح أبواب العتق الإلزامي والتشريعي وبين إلغاء فوري بلا بنية اجتماعية؟',
      },
      {
        id: 'sr-4',
        title: 'الجهاد وآية السيف وحقوق غير المسلمين',
        summary: 'إعادة آيات القتال والجزية إلى سياقها النصي وأخلاقيات الحرب والمواطنة التاريخية.',
        articleId: 'jihad-warfare-and-sword-verse-context',
        reflectionPrompt: 'كيف تغيّر الآية السادسة من سورة التوبة فهم كثير من الناس للآية الخامسة؟',
      },
      {
        id: 'sr-5',
        title: 'مقاصد الشريعة ومنظومة حقوق الإنسان المعاصرة',
        summary: 'التمييز بين ثوابت الوحي واجتهادات الفقه، ودور الضروريات الخمس في حماية الكرامة.',
        articleId: 'sharia-maqasid-vs-modern-human-rights',
        reflectionPrompt: 'كيف تلتقي مقاصد حفظ الدين والنفس والعقل والنسل والمال مع أسس الدولة العادلة؟',
      },
    ],
  },
  {
    id: 'predestination-and-problem-of-evil',
    title: 'القضاء والقدر وحكمة البلاء ومشكلة الشر',
    audience: 'للباحثين والمتشككين ومن يبحثون عن معنى الألم والعدل الإلهي',
    description: 'رحلة فلسفية وإيمانية عميقة تفكك معضلة الشر الطبيعي وألم الأبرياء وخلود النار والهداية والضلال وحكمة الاحتجاب الإلهي.',
    estimatedHours: 5,
    steps: [
      {
        id: 'qd-1',
        title: 'مدخل إلى معضلة الشر والشر الطبيعي',
        summary: 'الفرق بين الصيغة المنطقية والقرينية، وحكمة انتظام قوانين الطبيعة والألم الوقائي.',
        articleId: 'natural-evil-earthquakes-and-diseases',
        reflectionPrompt: 'هل يمكن أن توجد بيئة صالحة للحياة وللاختبار الأخلاقي دون قوانين طبيعية ثابتة؟',
      },
      {
        id: 'qd-2',
        title: 'ألم الأطفال والأبرياء والعدل الأخروي',
        summary: 'لماذا لا تكتمل معادلة العدل إلا بالآخرة، ومصير الأطفال في الجنة وكفالة العوض التام.',
        articleId: 'innocent-children-suffering-and-afterlife-justice',
        reflectionPrompt: 'ما الذي يضيفه الإيمان بالآخرة أمام غمسة واحدة في الجنة تُنسي كل بؤس الدنيا؟',
      },
      {
        id: 'qd-3',
        title: 'القضاء والقدر ومفهوم الهداية والضلال',
        summary: 'التمييز بين العلم الكاشف والإجبار، وأن الإضلال جزاء لزيغ الإرادة الحرة ابتداءً.',
        articleId: 'guidance-misguidance-and-divine-fairness',
        reflectionPrompt: 'كيف تفسر آية «فلما زاغوا أزاغ الله قلوبهم» العلاقة بين الاختيار الإنساني والتقدير؟',
      },
      {
        id: 'qd-4',
        title: 'حكمة الاحتجاب الإلهي وشبهة خلود النار',
        summary: 'لماذا يصون الاختبار حرية المحبة والإيمان، وكيف يُفهم خلود النار في ميزان العدل الإلهي.',
        articleId: 'hell-eternity-and-divine-mercy-justice',
        reflectionPrompt: 'كيف تفرّق بين العقوبة على مدة الذنب وبين عقوبة الإصرار الأبدي للقلب المستكبر؟',
      },
      {
        id: 'qd-5',
        title: 'المأزق الإلحادي أمام مشكلة الشر',
        summary: 'الإيمان المتواضع (Skeptical Theism) ومحدودية نظر الإنسان في قصة موسى والخضر.',
        articleId: 'skeptical-theism-and-limits-of-atheist-evil-argument',
        reflectionPrompt: 'كيف يمكن لمنظور مادي صرف لا يعترف بالمعيار المطلق أن يسمي أي ألم «شراً»؟',
      },
    ],
  },
  {
    id: 'islamic-history-and-civilization',
    title: 'التاريخ الإسلامي بين الحقيقة والأسطورة',
    audience: 'للباحثين والمتشككين والمهتمين بالتاريخ المقارن والنقد المصدري',
    description: 'قراءة نقدية موثّقة تفصل بين نصّ الوحي والتجربة السياسية، وتفنّد أساطير مكتبة الإسكندرية والتحوّل القسري وتوثّق نماذج الأندلس والقدس.',
    estimatedHours: 5,
    steps: [
      {
        id: 'ih-1',
        title: 'التمييز بين النص الإسلامي والتاريخ السياسي',
        summary: 'قراءة ابن خلدون واستقلالية العلماء وبطلان محاكمة المبدأ بأخطاء الملوك.',
        articleId: 'sultanate-politics-vs-quranic-ideals',
        reflectionPrompt: 'لماذا لا نرفض الديمقراطية وحقوق الإنسان بسبب ممارسات الاستعمار الغربي؟',
      },
      {
        id: 'ih-2',
        title: 'كيف تحوّل الشرق الأوسط إلى الإسلام إحصائياً؟',
        summary: 'دراسة ريتشارد بولييت ومقارنة بقاء الأغلبية المسيحية قروناً بعد الفتح.',
        articleId: 'conversion-rates-and-cultural-continuity-history',
        reflectionPrompt: 'كيف تُسقط نسب اعتناق الإسلام البطيئة أسطورة «الإكراه الفوري بالسيف»؟',
      },
      {
        id: 'ih-3',
        title: 'تفكيك أسطورة إحراق مكتبة الإسكندرية',
        summary: 'صمت خمسة قرون من المصادر وتوثيق التدمير الروماني السابق للإسلام.',
        articleId: 'library-of-alexandria-burning-myth',
        reflectionPrompt: 'ما معيار المؤرخين في نقد قصة لم تظهر إلا بعد ستة قرون من الحدث؟',
      },
      {
        id: 'ih-4',
        title: 'الفتنة الكبرى وصراع الصحابة في الميزان النقدي',
        summary: 'بشرية الصحابة ونقد المرويات التاريخية الضعيفة وفق ابن العربي والذهبي.',
        articleId: 'fitna-companion-conflicts-and-historical-balance',
        reflectionPrompt: 'كيف يحمينا التفريق بين عصمة النبوة واجتهاد البشر من الصدمة التاريخية؟',
      },
      {
        id: 'ih-5',
        title: 'الأندلس وتحرير القدس كنماذج حضارية مقارنة',
        summary: 'قرطبة وطليطلة ومقارنة سقوط القدس ١٠٩٩م بتحرير صلاح الدين ١١٨٧م.',
        articleId: 'crusades-salah-al-din-and-jerusalem-mercy',
        reflectionPrompt: 'ماذا تكشف المقارنة الأخلاقية في القدس عن أثر التربية الإيمانية في الحروب؟',
      },
    ],
  },
  {
    id: 'philosophy-reason-and-revelation',
    title: 'العقل والنقل ونظرية المعرفة في الإسلام',
    audience: 'للباحثين والمتشككين والمهتمين بالفلسفة والمنطق ومناهج البرهان',
    description: 'تأسيس أصولي وفلسفي يحرر علاقة العقل بالوحي، ويفكك الوضعية المنطقية والنسبية واللاأدرية، ويفنّد أسطورة عداء الغزالي للعلم.',
    estimatedHours: 5,
    steps: [
      {
        id: 'pr-1',
        title: 'تلاقي العقل الصريح مع النقل الصحيح',
        summary: 'قاعدة «الحق لا يضاد الحق» عند ابن رشد و«درء التعارض» عند ابن تيمية.',
        articleId: 'reason-vs-revelation-harmony-islam',
        reflectionPrompt: 'كيف يميز الإسلام بين «ما فوق طور العقل» وبين «المستحيل العقلي»؟',
      },
      {
        id: 'pr-2',
        title: 'سقوط التجريبية الصرفة والوضعية المنطقية',
        summary: 'التناقض الذاتي لمعيار التحقق الحسي وتعدّد مصادر المعرفة الإنسانية.',
        articleId: 'logical-positivism-and-self-refuting-empiricism',
        reflectionPrompt: 'هل يمكن إثبات قوانين المنطق أو القيم الأخلاقية أو صدق التجربة داخل المختبر؟',
      },
      {
        id: 'pr-3',
        title: 'مفارقة العقل المادي في الإلحاد الطبيعي',
        summary: 'حجة بلانتينغا وناجل ضد اختزال العقل البشري في طفرات البقاء العمياء.',
        articleId: 'evolutionary-argument-against-naturalism',
        reflectionPrompt: 'لماذا يثق الملحد المادي بعقله في إثبات الإلحاد إذا كان عقله مبرمجاً للبقاء لا للحقيقة؟',
      },
      {
        id: 'pr-4',
        title: 'نقد النسبية المعرفية واللاأدرية المطلقة',
        summary: 'بطلان إنكار الحقيقة الموضوعية ومناقشة عبء الإثبات وموازنة الغزالي.',
        articleId: 'relativism-and-truth-absolutism-critique',
        reflectionPrompt: 'ما التناقض المنطقي الكامن في قول أحدهم: «لا توجد حقيقة مطلقة»؟',
      },
      {
        id: 'pr-5',
        title: 'تفنيد أسطورة «الغزالي قتل العقل والعلم»',
        summary: 'إدخال الغزالي المنطق في الفقه واستمرار الاكتشافات العلمية الكبرى بعده بقرون.',
        articleId: 'ghazali-philosophy-critique-and-islamic-fallacy',
        reflectionPrompt: 'كيف ينقض عمل ابن النفيس والطوسي وابن الشاطر أسطورة موت العلم بعد ١١١١م؟',
      },
    ],
  },
  {
    id: 'ethics-and-moral-objectivity',
    title: 'فلسفة الأخلاق وتأسيس القيم في الإسلام',
    audience: 'للباحثين والمتشككين والمهتمين بالأخلاق المقارنة ونقد المادية والإنسانية العلمانية',
    description: 'رحلة فلسفية وشرعية متكاملة تبدأ من سؤال الأخلاق بلا إله، وتحرير معضلة يوثيفرو، ونقد الأخلاق التطورية والنفعية والنسبية، وتختم بسمو التكريم الإلهي وإخلاص النية.',
    estimatedHours: 5,
    steps: [
      {
        id: 'et-1',
        title: 'تأسيس الأخلاق الموضوعية ومعضلة يوثيفرو',
        summary: 'الفرق بين معرفة الخير وإلزامه، والحل الكلامي الإسلامي المستند إلى صفات الكمال الإلهي.',
        articleId: 'euthyphro-dilemma-and-islamic-kalam-solution',
        reflectionPrompt: 'لماذا يكسر الإيمان بصفات الله الكاملة (العدل والرحمة والحكمة) الثنائية الزائفة في معضلة يوثيفرو؟',
      },
      {
        id: 'et-2',
        title: 'نقد الأخلاق التطورية ومغالطة هيوم',
        summary: 'الفجوة بين الوصف البيولوجي والواجب الأخلاقي، وحدود تفسير الإيثار الحقيقي.',
        articleId: 'evolutionary-ethics-and-is-ought-fallacy',
        reflectionPrompt: 'هل يملك الانتخاب الطبيعي اعتراضاً أخلاقياً إذا كان القضاء على الضعيف مفيداً للبقاء؟',
      },
      {
        id: 'et-3',
        title: 'النفعية العلمانية مقابل أخلاق المقاصد',
        summary: 'مخاطر التضحية بالبريء لإسعاد الأكثرية مقابل حفظ الكرامة والمقاصد الخمسة.',
        articleId: 'utilitarianism-vs-islamic-maqasid-ethics',
        reflectionPrompt: 'لماذا تحمي القيم المقاصدية الفرد الضعيف حتى ضد رغبة الأغلبية الساحقة؟',
      },
      {
        id: 'et-4',
        title: 'النسبية الأخلاقية ومصدر كرامة الإنسان',
        summary: 'تفكيك مبدأ الرضا المجرد، ومقارنة الأنسنة العلمانية بالتكريم الإلهي الثابت.',
        articleId: 'secular-humanism-vs-islamic-human-dignity',
        reflectionPrompt: 'على أي أساس فلسفي متماسك يساوي الإنسان بين بني جنسه إن كان مجرد مادة عشوائية؟',
      },
      {
        id: 'et-5',
        title: 'الإخلاص الأخلاقي وشبهة «العصا والجزرة»',
        summary: 'مراتب الدوافع في الإسلام من الخوف والرجاء إلى الإحسان والمحبة الخالصة.',
        articleId: 'sincerity-reward-and-moral-motivation-in-islam',
        reflectionPrompt: 'كيف يجمع المؤمن بين ابتغاء وجه الله والرحمة بالخلق دون أن يناقض ذلك رجاء الجنة؟',
      },
    ],
  },
  {
    id: 'contemporary-doubts-and-secularism',
    title: 'قضايا العصر والعلمانية وأزمة المعنى',
    audience: 'للشباب والباحثين والمواجهين لأسئلة الحداثة والعلمانية والتعددية والهوية',
    description: 'تفكيك نقدي هادئ لأبرز تحديات العصر: التمييز بين العلمانية المحايدة والإقصائية، وأزمة العدمية والمعنى، والتعددية الدينية وأهل الفترة، وشبهة الأفيون النفسي، ومفهوم الحرية المسؤولة، وصلاحية الإسلام في عالم الحداثة السائلة.',
    estimatedHours: 5,
    steps: [
      {
        id: 'cs-1',
        title: 'العلمانية المحايدة مقابل العلمانية الإقصائية',
        summary: 'قراءة المسيري وتشارلز تايلور في الفرق بين تنظيم المجال العام وإقصاء الدين قسراً.',
        articleId: 'neutral-vs-exclusionary-secularism-islam',
        reflectionPrompt: 'كيف يتحول شعار «الحياد الديني» إلى أيديولوجية إقصائية حين يمنع شعائر المؤمنين في الفضاء العام؟',
      },
      {
        id: 'cs-2',
        title: 'التعددية الدينية والعدل الإلهي مع أهل الفترة',
        summary: 'الفرق بين وحدة الحق وبين مصير من لم تبلغهم الرسالة على وجهها الصحيح.',
        articleId: 'salvation-exclusivism-and-religious-pluralism',
        reflectionPrompt: 'كيف يوفّق مبدأ «أهل الفترة» وتصنيف الغزالي بين صدق الإسلام ورحمة الله وعدله؟',
      },
      {
        id: 'cs-3',
        title: 'أزمة المعنى والعدمية في العالم المعاصر',
        summary: 'تشخيص القلق الوجودي الحديث عبر فيكتور فرانكل والسكينة القرآنية.',
        articleId: 'crisis-of-meaning-nihilism-and-modern-anxiety',
        reflectionPrompt: 'لماذا لا ينجح الترف المادي وحده في إزالة الفراغ الروحي والعبثية؟',
      },
      {
        id: 'cs-4',
        title: 'الرد على شبهة «الدين أفيون الشعوب» ووهم فرويد',
        summary: 'كشف المغالطة الجينية وإبراز الأثر النفسي والاجتماعي التحرري للإيمان.',
        articleId: 'is-religion-merely-psychological-opiate',
        reflectionPrompt: 'هل يصح استخدام الراحة النفسية الناتجة عن الإيمان دليلاً على كذبه منطقياً؟',
      },
      {
        id: 'cs-5',
        title: 'الحرية المسؤولة وصلاحية الإسلام في عصر الحداثة السائلة',
        summary: 'الفرق بين عبودية الهوى وحرية الفطرة، ونقد «التعصب للزمن الحاضر».',
        articleId: 'absolute-freedom-vs-responsible-liberty-islam',
        reflectionPrompt: 'متى تتحول «الحرية المطلقة» إلى عبودية جديدة للغرائز والإعلانات التجارية؟',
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
  {
    id: 'who-created-the-creator',
    slug: 'who-created-the-creator',
    title: '«من خلق الله؟» — تفكيك شبهة التسلسل اللانهائي',
    subtitle: 'التمييز الكلامي والفلسفي بين واجب الوجود والممكن الحادث وفق القرآن وابن سينا والغزالي وابن تيمية',
    topicId: 'existence-of-god',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العقيدة والفلسفة',
    summary:
      'جواب عقلي وإسلامي محكم على أشهر اعتراض يطرحه الملحدون، يبيّن خطأ تعميم قانون الحوادث على الخالق الأزلي، ويكشف الاستحالة المنطقية للتسلسل اللانهائي للعلل.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'مبدأ منطقي وبرهاني',
        category: 'philosophical_argument',
        statement: 'السببية تنص على أن «كل حادث أو ممكن يفتقر إلى سبب»، وليس «كل موجود له خالق»؛ وإسقاط وصف الحوادث على الأزلي مغالطة تصنيفيّة.',
      },
      {
        label: 'أصل نقلي صحيح',
        category: 'established_fact',
        statement: 'القرآن الكريم والسنة الصحيحة قطعا هذا السؤال بتقرير أزلية الله («الأول») وعدم سبقه بعدم أو والد، وبيّنا أنه وسواس منطقي لا مستند له.',
      },
    ],
    sections: {
      introduction:
        'يُعد سؤال «من خلق الله؟» المدخل الأكثر شيوعاً في خطاب الإلحاد المعاصر، لأنه يبدو في ظاهره امتداداً ذكياً لقاعدة السببية نفسها التي يستدل بها المؤمنون على وجود الخالق. والحقيقة أن فحص بنية السؤال يكشف أنه يقوم على خلطٍ مفاهيميٍّ دقيق بين «المخلوق المحدود» و«الخالق الأزلي».',
      disputePoint:
        'لا ينازع المؤمن في أن الكون المادي — بوصفه حادثاً وممكناً ومتغيراً — يحتاج إلى سبب، وإنما ينازع في صحة توجيه سؤال «من خلق؟» إلى الكائن الذي عُرِّف ابتداءً بأنه غير مخلوق وأزلي وواجب الوجود.',
      strongestObjection:
        'يصوغ الملحدون الاعتراض على النحو الآتي: «أنتم تستدلون بأن كل شيء لا بد له من خالق، فإن قبلتم بوجود كائن غير مخلوق هو الله، فلماذا لا تقبلون بأن الكون نفسه غير مخلوق ومستغنٍ عن سبب؟»',
      historicalBackground:
        'لم يغفل التراث الإسلامي هذا التساؤل قط؛ فقد ورد نصّاً في الصحيحين كأحد الأسئلة العارضة في الذهن، ثم بناه علماء الكلام والفلاسفة المسلمون — أمثال الباقلاني وابن سينا والغزالي والرازي وابن تيمية — ضمن أدق مباحث الفلسفة الإسلامية: «برهان التناهي واستحالة التسلسل اللانهائي للممكنات».',
      assumptionsAnalysis:
        'يقوم السؤال على مغالطتين رئيسيتين:\n١. مغالطة التحريف: تحويل مقدمة المؤمنين من «كل حادث له محدِث» إلى «كل موجود له خالق»، ثم إلزامهم بتطبيقها على الله!\n٢. مغالطة التصنيف (Category Mistake): سؤال «من خلق غير المخلوق؟» يعادل لغوياً ومنطقياً سؤال «ما طول اللون الأحمر؟» أو «من هو زوج الرجل الأعزب؟»، فهو يُحمّل المفهوم ضدَّه.',
      logicalAnalysis:
        'يتضح بطلان التسلسل اللانهائي بأسلوب عقلي بسيط أورده المتكلمون المسلمون:\n١. لو احتاج كل فاعل إلى فاعل يخلقه إلى ما لا نهاية، لما وُجد أي مخلوق أصلاً؛ كجندي ينتظر إذن إطلاق النار من جندي قبله إلى ما لا نهاية، فلن تنطلق الرصاصة أبداً!\n٢. ومن جهة أخرى، يقال للمعترض: لماذا لا يكون «الكون» هو الأزلي؟ الجواب: لأن الكون المادي متصف بالحدوث والتغير والتعدد والافتقار (قوانينه وحجمه وطاقته قابلة لأن تكون على خلاف ما هي عليه). وما يتصف بالإمكان والتركيب والتغير لا يمكن أن يكون «واجب الوجود» بذاته، بخلاف الخالق الواحد الصمد المنزه عن الزمان والمكان والتركيب.',
      quranHadithEvidence:
        'أرسى القرآن الكريم هذه القاعدة في أوجز عبارة وأبلغها:\n- قوله تعالى: ﴿هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ﴾ [الحديد: ٣]، وقد فسّره النبي ﷺ في صحيح مسلم بقوله: «اللَّهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ».\n- وقوله سبحانه: ﴿لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾ [الإخلاص: ٣-٤]، فنفى أن يكون مسبوقاً بأصل أو خالق.\n- وقوله عز وجل: ﴿أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ۝ أَمْ خَلَقُوا السَّمَاوَاتِ وَالْأَرْضَ ۚ بَل لَّا يُوقِنُونَ﴾ [الطور: ٣٥-٣٦].\nوفي الصحيحين قال ﷺ: «يَأْتِي الشَّيْطَانُ أَحَدَكُمْ فَيَقُولُ: مَنْ خَلَقَ كَذَا؟ مَنْ خَلَقَ كَذَا؟ حَتَّى يَقُولَ: مَنْ خَلَقَ رَبَّكَ؟ فَإِذَا بَلَغَهُ فَلْيَسْتَعِذْ بِاللَّهِ وَلْيَنْتَهِ»؛ والنهي النبوي هنا لا لمصادرة العقل، بل لأن السؤال ينتهي إلى تناقض وتسلسل باطل لا يُعقل وراءه إلا الوقوف عند الحق الثابت.',
      scientificHistoricalEvidence:
        'في الفيزياء الكونية الحديثة، أشارت نماذج التمدد الكوني (ونظرية BGV) وقوانين الديناميكا الحرارية (الانتروبيا) إلى أن الكون المادي لا يتصف بالأزلية المطلقة بل له بداية في الزمان والمكان نفسيهما، مما يضعف فرضية «أزلية المادة» التي يطرحها الملاحدة بديلاً عن الخالق.',
      counterObjections:
        'قد يعترض معترض: «إذا توقفنا عند خالق أزلي، ألا يكون ذلك تحكماً (Special Pleading)؟»\nوالجواب: التحكم هو استثناء شيء «مماثل» من حكم نظائره بلا دليل. أما الخالق فليس مماثلاً للكون المادي: الكون محدود ومتغير وزمني ومفتقر، والخالق محيط وأزلي وغير مادي ومستغنٍ؛ ولذلك فإن استثناء «واجب الوجود» من قانون «الممكنات» ضرورة منطقية يوجبها العقل نفسه لإخراجنا من التسلسل الممتنع، لا تحكم ولا هروب.',
      conclusion:
        'سؤال «من خلق الله؟» ينهار بمجرد تحرير المقدمات: فالخالق بالضرورة العقلية والنقلية هو السبب الأول غير المخلوق، والزمن نفسه مخلوق من مخلوقاته، وإلا لاستحال وجود أي شيء في هذا الكون. وهذا عين ما قررته آية الحديد وسورة الإخلاص وبراهين ابن سينا والغزالي وابن تيمية.',
    },
    references: [
      {
        id: 'ref-wc-1',
        title: 'النجاة في الحكمة المنطقية والطبيعية والإلهية',
        author: 'ابن سينا (ت ٤٢٨هـ)',
        work: 'الفلسفة الإسلامية الكلاسيكية',
        details: 'تقسيم الوجود إلى واجب بذاته وممكن بذاته وإثبات تناهي سلسلة العلل.',
        kind: 'primary',
      },
      {
        id: 'ref-wc-2',
        title: 'درء تعارض العقل والنقل',
        author: 'ابن تيمية (ت ٧٢٨هـ)',
        work: 'العقيدة والمنطق الإسلامي',
        details: 'مناقشة التسلسل اللانهائي وإثبات افتقار الحوادث والممكنات إلى فاعل أزلي واجب الوجود.',
        kind: 'primary',
      },
      {
        id: 'ref-wc-3',
        title: 'الاقتصاد في الاعتقاد',
        author: 'أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'علم الكلام الإسلامي',
        details: 'القطب الأول في إثبات وجود الصانع وأزليته ونفي التسلسل والدور.',
        kind: 'primary',
      },
      {
        id: 'ref-wc-4',
        title: 'الجامع الصحيح (صحيح البخاري وصحيح مسلم)',
        author: 'الإمام البخاري والإمام مسلم',
        work: 'نصوص السنة النبوية الصحيحة',
        details: 'حديث الاستعاذة عند سؤال «من خلق ربك؟» وتفسير اسم الله «الأول».',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['rational-proof-of-creator', 'atheist-burden-of-proof', 'science-replaces-god'],
    argumentTree: {
      id: 'wc-root',
      label: 'شبهة: من خلق الله؟',
      role: 'claim',
      summary: 'دعوى أنه إذا كان لكل موجود سبب، فلا بد لله من خالق.',
      epistemicTag: 'philosophical_argument',
      details: 'يستخدمه الملحدون لمحاولة إظهار تناقض داخلي في برهان السببية.',
      children: [
        {
          id: 'wc-a1',
          label: 'تصحيح المقدمة المنطقية',
          role: 'assumption',
          summary: 'القانون الصحيح هو «كل حادث أو ممكن يحتاج سبباً» لا «كل موجود».',
          epistemicTag: 'established_fact',
          details: 'إسقاط حكم المخلوق المحدود على واجب الوجود الأزلي مغالطة تصنيف.',
        },
        {
          id: 'wc-r1',
          label: 'استحالة التسلسل اللانهائي (الممكنات)',
          role: 'response',
          summary: 'لو افتقرت كل علة لعلة قبلها إلى ما لا نهاية، لما وُجد الكون أصلاً.',
          epistemicTag: 'philosophical_argument',
          details: 'لا بد من الانتهاء إلى واجب الوجود الأزلي الذي لا بداية له (الأول).',
        },
        {
          id: 'wc-r2',
          label: 'لماذا ليس الكون هو الأزلي؟',
          role: 'response',
          summary: 'الكون متغير ومركب ومحدود ومفتقر، وقد أثبت العلم بدايته الفيزيائية.',
          epistemicTag: 'scholarly_interpretation',
          details: 'صفات الكون تنافي الوجوب الذاتي وتؤكد حاجته إلى خالق مفارق له.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-wc-1',
        claim: 'صحة سؤال «من خلق غير المخلوق؟» عقلاً ومنطقاً',
        supportingEvidence: ['تعميم قانون السببية ظاهرياً دون تمييز بين الممكن والواجب'],
        counterArguments: ['مغالطة التصنيف', 'بطلان التسلسل اللانهائي في العلل الفاعلة', 'الحديث الصحيح والآيات الصريحة في الأولية'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'التفريق بين الممكن الحادث وواجب الوجود متفق عليه بين عقلاء الفلاسفة وعلماء الكلام.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'wc-n1', label: 'من خلق الله؟', type: 'doubt', summary: 'اعتراض التسلسل اللانهائي على السببية.', x: 50, y: 18 },
        { id: 'wc-n2', label: 'مغالطة التصنيف', type: 'argument', summary: 'إسقاط قانون الحوادث على الأزلي.', x: 22, y: 48 },
        { id: 'wc-n3', label: 'واجب الوجود', type: 'response', summary: 'موجود لا يفتقر لغيره ولا بداية له.', x: 78, y: 48 },
        { id: 'wc-n4', label: 'ابن سينا والغزالي', type: 'scholar', summary: 'تحرير برهان الإمكان واستحالة التسلسل.', x: 34, y: 78 },
        { id: 'wc-n5', label: 'سورة الإخلاص والحديد', type: 'source', summary: 'تقرير الأزلية ونفي الولادة والند.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'wc-n1', to: 'wc-n2', relation: 'ينطوي على' },
        { from: 'wc-n1', to: 'wc-n3', relation: 'يُحسم بـ' },
        { from: 'wc-n3', to: 'wc-n4', relation: 'برهن عليه' },
        { from: 'wc-n3', to: 'wc-n5', relation: 'أصّله نصّاً' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'atheist-burden-of-proof',
    slug: 'atheist-burden-of-proof',
    title: '«الإلحاد مجرد عدم إيمان ولا يحتاج إلى دليل!»',
    subtitle: 'فحص دعوى الإلحاد السلبي وعبء الإثبات في ضوء الفطرة والبداهة العقلية ومنهج الاستدلال الإسلامي',
    topicId: 'existence-of-god',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الفلسفة والعقيدة',
    summary:
      'مناقشة معمّقة لمحاولة الملحدين التنصل من تقديم الدليل عبر تعريف الإلحاد كحالة «عدم قناعة»، وإثبات أن أصل الفطرة والعقل يتطلبان تفسيراً مقنعاً للكون لا مجرد الهروب إلى خانة اللاأدرية.',
    epistemicHighlights: [
      {
        label: 'تحرير اصطلاحي',
        category: 'established_fact',
        statement: 'في الفلسفة الأكاديمية، يُميَّز بين الإلحاد الصريح (نفي وجود الإله — وهو دعوى تحتاج برهاناً) واللاأدرية (التوقف في الحكم).',
      },
      {
        label: 'تأصيل إسلامي',
        category: 'scholarly_interpretation',
        statement: 'معرفة الخالق في الإسلام أصل فطري وبديهي، ولذلك يصف القرآن دعوى الصدفة والعبث بأنها الخروج عن الجادة الذي يحتاج إلى بيّنة.',
      },
    ],
    sections: {
      introduction:
        'في كثير من الحوارات المعاصرة، عندما يُسأل الملحد: «ما دليلك على أن هذا الكون المتقن نشأ بلا خالق؟»، يلجأ إلى إعادة تعريف الإلحاد قائلاً: «أنا لا أدّعي عدم وجود الله؛ الإلحاد مجرد عدم اقتناع بدعواكم، وبالتالي فعبء الإثبات يقع عليكم وحدكم». فهل يصمد هذا الدفاع أمام المنطق الفلسفي والتأصيل الإسلامي؟',
      disputePoint:
        'يدور النزاع حول تعريف «الوضع الافتراضي» (Default Position) للعقل البشري: هل الأصل العقلي أن يُفترض أن الكون المتناهي في الإتقان والقوانين والوعي نشأ بلا خالق حتى يثبت العكس، أم أن الفطرة والعقل يدركان الصنعة دالةً على الصانع فيُطالب النافي أو المتوقف بتفسير؟',
      strongestObjection:
        'يرى أصحاب «الإلحاد السلبي» (Weak Atheism) أن القاعدة القانونية والمنطقية تقضي بأن «البينة على من ادعى»، وأن المؤمن هو من يدّعي وجود كائن غيبي، ولذلك لا يُطالب غير المقتنع بإثبات عدم وجوده، قياساً على عدم مطالبتنا بإثبات عدم وجود «إبريق شاي يسبح حول الشمس» (تشبيه برتراند راسل).',
      historicalBackground:
        'استعار الملاحدة الجدد هذا التعريف لتخفيف وطأة الدفاع عن المادية الطبيعية، مع أن كبار فلاسفة الإلحاد أنفسهم — مثل أنتوني فلو قديماً (قبل تحوله للإيمان بوجود خالق) وغراهام أوبي وألكسندر روزنبرغ — يناقشون القضية بصفتها فرضيتين متنافستين (المذهب الإيماني مقابل المذهب الطبيعي) لكل منهما أدلتها وقدرتها التفسيرية.',
      assumptionsAnalysis:
        'يخفي تشبيه «الإبريق الفضائي» مغالطة واضحة تُسمى «المقارنة الزائفة»:\n- فالإبريق الفضائي ادعاء لا أثر له في قوانين الكون ولا يفسّر وجودنا ولا وعينا.\n- أما الخالق سبحانه، فهو التفسير العقلي لمجيء الكون نفسه من العدم، وللثوابت الفيزيائية المضبوطة، ولظهور الوعي والأخلاق والغائية. فالمقارنة بين أصل الوجود الكوني وإبريق خيالي هي مقارنة سطحية تُخلي العقل من مسؤولية التفسير.',
      logicalAnalysis:
        '١. الفرق بين الحالة النفسية والحكم الفلسفي: القول «أنا لست مقتنعاً» يصف حالة شعورية داخل الشخص، وليس موقفاً فلسفياً يجيب عن سؤال: «كيف وُجد الكون؟». وحين يعيش الملحد على أن الكون مكتفٍ بذاته وأنه لا حساب ولا بعث، فهو في الواقع يتبنّى دعوى وجودية كبرى (المادية الطبيعية) تقع عليها مسؤولية البرهان.\n٢. معيار الأفضلية التفسيرية (Inference to the Best Explanation): في الفلسفة والعلوم، لا نختار الفرضية بإعلان البراءة، بل نقارن بين فرضيتين: أيهما أقدر على تفسير بداية الكون وضبط قوانينه ونشأة الوعي والأخلاق؟ وحين توضع الفرضية الإيمانية مقابل «لا شيء/الصدفة العمياء»، لا يصح للملحد أن يقف في الظل محتجاً بـ«عدم القناعة» بينما لا يملك تفسيراً بديلاً متماسكاً.',
      quranHadithEvidence:
        'ينطلق الإسلام من مبدأ أن الإيمان بالخالق هو الفطرة السليمة التي جُبل عليها العقل الإنساني لا العكس؛ يقول الله تعالى: ﴿فَأَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفًا ۚ فِطْرَتَ اللَّهِ الَّتِي فَطَرَ النَّاسَ عَلَيْهَا ۚ لَا تَبْدِيلَ لِخَلْقِ اللَّهِ﴾ [الروم: ٣٠]، ويقول سبحانه في محاججة من أنكروا الخلق أو البعث بغير دليل: ﴿وَمَا لَهُم بِذَٰلِكَ مِنْ عِلْمٍ ۖ إِنْ هُمْ إِلَّا يَظُنُّونَ﴾ [الجاثية: ٢٤]، ويقرّر النبي ﷺ في الصحيحين: «كُلُّ مَوْلُودٍ يُولَدُ عَلَى الْفِطْرَةِ...».\nولهذا يبيّن الإمام ابن تيمية في «درء تعارض العقل والنقل» أن الإقرار بالخالق مركوز في أصل الفطرة وأن البراهين العقلية تنبّه العقل وتكشف له هذا الأصل، بينما يحتاج «الإلحاد» إلى كلفة ومغالطة لمقاومة هذه البداهة.',
      scientificHistoricalEvidence:
        'تؤكد دراسات علم النفس المعرفي للأديان (Cognitive Science of Religion) — مثل أبحاث جاستن باريت في أكسفورد — أن العقل الإنساني يميل فطرياً منذ الطفولة المبكرة إلى إدراك الغائية والصنعة والقصد في العالم (Hypersensitive/Intuitive Theism)، وهو ما يوافق مفهوم «الفطرة» في النصوص الإسلامية.',
      counterObjections:
        'قد يقول الملحد: «لست ملزماً بتقديم تفسير لنشأة الكون حتى أرفض تفسيرك، يكفي أن أجد في حجتك ثغرة».\nوالجواب: إن نقد الحجة مشروع، لكنه لا يثبت الإلحاد ولا يمنحه مصداقية علمية؛ لأن عدم وصولك لتفسير مادي يعني التوقف والبحث الجاد لا القفز إلى إنكار الخالق أو الاطمئنان إلى عدمية الوجود.',
      conclusion:
        'الإسلام لا يتهرب من عبء الإثبات — بل يقدّم براهين كونية وفطرية وعقلية وتاريخية متكاملة — لكنه في المقابل يرفض الحيلة الخطابية التي تحوّل الإلحاد إلى «مقعد خالٍ» لا يُسأل صاحبه عن تفسير الكون والوعي والقيم. فالموضوعية تقتضي عرض كلتا الرؤيتين على ميزان الدليل بإنصاف.',
    },
    references: [
      {
        id: 'ref-bp-1',
        title: 'درء تعارض العقل والنقل',
        author: 'ابن تيمية (ت ٧٢٨هـ)',
        work: 'العقيدة والفلسفة الإسلامية',
        details: 'مبحث الفطرة ومعرفة الخالق بالضرورة العقلية والنظر الصحيح.',
        kind: 'primary',
      },
      {
        id: 'ref-bp-2',
        title: 'المنقذ من الضلال',
        author: 'أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'الفكر والمعرفة الإسلامية',
        details: 'بيان التمييز بين الشك المنهجي الباحث عن اليقين والجحود بلا برهان.',
        kind: 'primary',
      },
      {
        id: 'ref-bp-3',
        title: 'Born Believers: The Science of Children’s Religious Belief',
        author: 'Justin L. Barrett',
        work: 'Free Press (2012)',
        details: 'أدلة من علم النفس المعرفي على فطرية إدراك الغائية والقصد الإلهي في الإنسان.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['who-created-the-creator', 'rational-proof-of-creator', 'science-replaces-god'],
    argumentTree: {
      id: 'bp-root',
      label: 'دعوى الإلحاد السلبي وعبء الإثبات',
      role: 'claim',
      summary: 'الزعم بأن الإلحاد مجرد «عدم إيمان» فلا يُطلب من الملحد أي دليل.',
      epistemicTag: 'philosophical_argument',
      details: 'محاولة حصر المسؤولية الاستدلالية في طرف واحد مع إعفاء الموقف المادي من المساءلة.',
      children: [
        {
          id: 'bp-v1',
          label: 'تفكيك تشبيه «إبريق راسل»',
          role: 'assumption',
          summary: 'الخالق تفسير كوني للوجود والوعي، وليس ادعاءً عرضياً معزولاً بلا أثر.',
          epistemicTag: 'philosophical_argument',
          details: 'لا يجوز مساواة سؤال أصل الكون بفرضية خيالية لا أثر لها في الواقع.',
        },
        {
          id: 'bp-r1',
          label: 'الأصل الفطري في الإسلام (الروم: ٣٠)',
          role: 'response',
          summary: 'إدراك الصنعة دالة على الصانع أصل فطري وبداهة عقلية.',
          epistemicTag: 'scholarly_interpretation',
          details: 'القرآن يحاجج النافين للخالق بأنه «ما لهم بذلك من علم» ويطالبهم بالبرهان.',
        },
        {
          id: 'bp-r2',
          label: 'المقارنة التفسيرية بين الإيمان والمادية',
          role: 'evaluation',
          summary: 'يُحسم الجدل بمقارنة أي النموذجين أقدر على تفسير بداية الكون ونظامه والوعي والأخلاق.',
          epistemicTag: 'philosophical_argument',
          details: 'منصفو الفلاسفة يتفقون على أن المذهب الطبيعي دعوى ميتافيزيقية تحتاج دليلاً كالإيمان.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-bp-1',
        claim: 'إعفاء الموقف الإلحادي الصريح من أي عبء برهاني',
        supportingEvidence: ['قاعدة «البينة على من ادعى» عند حصر الإلحاد في الشعور الذاتي'],
        counterArguments: ['النفي وجودياً دعوى كبرى', 'التشبيه الزائف بإبريق راسل', 'الأصل الفطري وإلزامية التفسير الأفضل للكون'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'التحول من «أنا متوقف» إلى «لا يوجد إله أو الكون مكتفٍ بذاته» يفرض عبء إثبات صريحاً.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'bp-n1', label: 'عبء الإثبات', type: 'doubt', summary: 'الادعاء بأن الملحد لا يحتاج دليلاً.', x: 50, y: 18 },
        { id: 'bp-n2', label: 'إبريق راسل', type: 'argument', summary: 'مقارنة الخالق بكائن خيالي بلا أثر.', x: 20, y: 48 },
        { id: 'bp-n3', label: 'الفطرة السوية', type: 'response', summary: 'الأصل النفسي والعقلي لإدراك الخالق.', x: 80, y: 48 },
        { id: 'bp-n4', label: 'ابن تيمية', type: 'scholar', summary: 'الاستدلال بالفطرة في درء التعارض.', x: 34, y: 78 },
        { id: 'bp-n5', label: 'التفسير الأفضل', type: 'response', summary: 'مقارنة الإيمان والمادية في تفسير الكون.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'bp-n1', to: 'bp-n2', relation: 'يستشهد بـ' },
        { from: 'bp-n1', to: 'bp-n3', relation: 'ينقضه' },
        { from: 'bp-n3', to: 'bp-n4', relation: 'يؤصّله' },
        { from: 'bp-n3', to: 'bp-n5', relation: 'يُحسم عبر' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'science-replaces-god',
    slug: 'science-replaces-god',
    title: '«العلم أغنانا عن الإله والصدفة تصنع النظام!»',
    subtitle: 'تفكيك دعوى «إله الفجوات» ونزعة العلموية من خلال الفكر الإسلامي ومبدأ التقدير والغائية',
    topicId: 'existence-of-god',
    difficulty: 'متوسط',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العلم والفلسفة',
    summary:
      'يفصل هذا البحث بدقة بين العلم التجريبي (الذي يدرس كيف تعمل السنن الإلهية) وبين الفلسفة المادية (التي تحوّل العلم إلى بديل عن الخالق)، مستنداً إلى القرآن والغزالي وابن القيم ومصطفى صبري.',
    epistemicHighlights: [
      {
        label: 'حقيقة منهجية',
        category: 'established_fact',
        statement: 'فهم الآلية الميكانيكية أو الفيزيائية للظاهرة لا يلغي وجود صانعها؛ فمعرفة قوانين عمل الحاسوب لا تغني عن وجود مهندسه.',
      },
      {
        label: 'تناقض داخلي في العلموية',
        category: 'philosophical_argument',
        statement: 'عبارة «العلم التجريبي هو الطريق الوحيد للمعرفة» هي عبارة فلسفية غير قابلة للاختبار المخبري، فهي تنقض نفسها بنفسها.',
      },
    ],
    sections: {
      introduction:
        'من أكثر الشبهات تأثيراً في نفوس الشباب المعاصرين مقولة: «كلما تقدم العلم وتفسيره للبرق والزلازل والأمراض والنجوم، تراجعت مساحة الإله؛ فالله مجرد فرضية استُخدمت لملء فجوات الجهل البشري، واليوم أغنانا العلم عن الإيمان».',
      disputePoint:
        'هل تفسير الآليات الطبيعية للظواهر الكونية (السبب القريب/السنة) ينفي الفاعل الإلهي الذي أوجد تلك القوانين وأودعها ذلك النظام (السبب الأول/الفاطر)، أم أن الخلق بالقوانين أعظم دلالةً على الحكمة من الجهل بها؟',
      strongestObjection:
        'يقول المعترضون الماديون: «تاريخياً، نسب البشر الرعد والكسوف والأوبئة إلى قوى غيبية، ثم فسرها العلم بالفيزياء والجراثيم دون الحاجة لافتراض إله. وهذا يدفعنا لتوقع أن الفجوات الباقية — مثل أصل الكون والوعي — ستُفسَّر طبيعياً بالمثل، وأن الطفرات العشوائية والانتخاب الطبيعي والصدفة الزمنية كافية لصنع التعقيد».',
      historicalBackground:
        'تسلّلت هذه الصورة إلى الفكر الحديث نتيجة صراع تاريخي أوروبي خاص بين بعض المؤسسات الكنسية والعلماء التجريبيين، خلافاً للتجربة الحضارية الإسلامية التي أبدع فيها أمثال ابن الهيثم والبيروني وابن النفيس وهم يرون أن اكتشاف سنن الكون عبادة عقلية وزيادة في تعظيم الخالق.',
      assumptionsAnalysis:
        'يكشف التحليل عن خلط خطير بين مستويين من التفسير (المغالطة الاختزالية):\n- المستوى الآلي (كيف يعمل الشيء؟): وهو اختصاص العلم التجريبي.\n- المستوى الوجودي والغائي (لماذا وُجد الشيء أصلاً ولماذا يعمل بهذه القوانين الدقيقة؟): وهو ما يتجاوز المختبر.\nفالادعاء بأن الإله هو «إله الفجوات» يصدق على من يقصر الإيمان على ما نجهله فقط، أما الإسلام فيرى دلائل الإيمان في «ما نعلمه» من إتقان وسنن منتظمة لا فيما نجهله!',
      logicalAnalysis:
        '١. مثال المصنع والمهندس (تفكيك الاستغناء): لو اكتشف إنسان قوانين الفيزياء التي تجعل ماء الغلاية يغلي على النار، فهل يصح أن يستنتج: «اكتشفت سبب الغليان، إذن لم يعد هناك شخص وضع الغلاية لصنع الشاي»؟! بالتأكيد لا؛ بل هناك تفسيران متكاملان: التفسير الفيزيائي، والتفسير القصدي.\n٢. استحالة «العلموية» منطقياً: من يدعي أن العلم هو مصدر المعرفة الوحيد لا يستطيع إثبات صحة عبارته هذه في مختبر كيميائي، كما لا يمكن للمختبر إثبات صحة الرياضيات نفسها أو بداهة الصدق الأخلاقي.\n٣. عجز الصدفة أمام المعلومات والتعقيد: القوانين الفيزيائية لا تخترع شيئاً من عدم، والصدفة العمياء لا تفسر وجود شفرة رقمية بالغة التعقيد كالحمض النووي (DNA) ولا الضبط الدقيق لثوابت الكون، بل إن احتمال تشكل البروتينات الوظيفية الأولى بالصدفة الصرفة يتضاءل إلى حدود مستحيلة عملياً.',
      quranHadithEvidence:
        'يربط القرآن الكريم الإيمان صراحةً بالسنن المنتظمة والآيات المشهودة والعلم، لا بالخرافة والجهل:\n- قال تعالى: ﴿سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ﴾ [فصلت: ٥٣].\n- وقال سبحانه: ﴿إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ﴾ [القمر: ٤٩].\n- وقال عز وجل: ﴿قُلْ سِيرُوا فِي الْأَرْضِ فَانظُرُوا كَيْفَ بَدَأَ الْخَلْقَ﴾ [العنكبوت: ٢٠].\nوقد حرر الإمام الغزالي في «تهافت الفلاسفة» و«المنقذ من الضلال» أن الحقائق الرياضية والطبيعية الثابتة لا تصادم الدين أصلاً، بل إن من يزعم أن الدين يرفض العلم البرهاني يجني على الدين. كما فصّل الإمام ابن القيم في «مفتاح دار السعادة» مئات الأدلة من إتقان أعضاء الكائنات الحية وتوافقها مع بيئتها دليلاً على الإرادة الحكيمة للخالق.',
      scientificHistoricalEvidence:
        'اعترف كثير من كبار الفيزيائيين — من أمثال بول ديفيز ولوك بارنز وفريد هويل سابقاً — بأن دقة ثوابت الكون (مثل ثابت البنية الدقيقة والثابت الكوني) تذهل العقل وتبدو وكأن الكون «مهيأ ومضبوط» لحضانة الحياة والوعي، وهو ما يجعل التفسير العلمي المعاصر أشد انسجاماً مع فكرة «التقدير» الإلهي مما كان عليه التصور المادي الميكانيكي في القرن التاسع عشر.',
      counterObjections:
        'قد يعترض معترض: «إذا كان كل شيء يعمل بسنن ثابتة، فأين دور الله؟»\nوالجواب الإسلامي الباهر: إن السنن الكونية ليست آلهة مستقلة تحكم الكون بذاتها، بل هي «أفعال الله المطردة وحكمته الجارية» في خلقه؛ فالله هو من أبدع القانون، وأبقى فاعليته مستمرة كل لحظة في الإمداد والقيومية (﴿الْحَيُّ الْقَيُّومُ﴾)، ولولا قيوميته لانفرط عقد القوانين والوجود.',
      conclusion:
        'لم يُغْنِ العلم التجريبي الإنسان يوماً عن الخالق؛ بل على العكس تماماً، كلما ازداد علمنا بأسرار الذرة والمجرة والشفرة الوراثية، ازداد وضوح الإتقان والغائية والتقدير الذي لا يفسره إلا خالق عليم حكيم. فالعلم يقرأ «السطور» في كتاب الكون، والإيمان يعرف «المؤلف».',
    },
    references: [
      {
        id: 'ref-sg-1',
        title: 'مفتاح دار السعادة ومنشور ولاية العلم والإرادة',
        author: 'ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'التراث الإسلامي الكلاسيكي',
        details: 'موسوعة بديعة في دلائل الإتقان والغائية والعناية في الآفاق والأنفس.',
        kind: 'primary',
      },
      {
        id: 'ref-sg-2',
        title: 'موقف العقل والعلم والعالم من رب العالمين',
        author: 'مصطفى صبري التوقادي (ت ١٩٥٤م)',
        work: 'الفكر الإسلامي المعاصر',
        details: 'نقد فلسفي رصين لنزعة العلموية والمادية الطبيعية وتأصيل العلاقة بين السبب والمسبب.',
        kind: 'secondary',
      },
      {
        id: 'ref-sg-3',
        title: 'المنقذ من الضلال',
        author: 'أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'الفكر والمعرفة الإسلامية',
        details: 'تحديد العلاقة المنهجية بين العلوم الرياضية والطبيعية والإيمان.',
        kind: 'primary',
      },
      {
        id: 'ref-sg-4',
        title: 'A Fortunate Universe: Life in a Finely Tuned Cosmos',
        author: 'Geraint F. Lewis & Luke A. Barnes',
        work: 'Cambridge University Press (2016)',
        details: 'دراسة أكاديمية فيزياء فلكية حول دقة الثوابت الكونية.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['evolution-and-islamic-creation', 'rational-proof-of-creator', 'who-created-the-creator'],
    argumentTree: {
      id: 'sg-root',
      label: 'شبهة: العلم أغنانا عن الإله',
      role: 'claim',
      summary: 'كلما فسرنا الظواهر علمياً تلاشت الحاجة لافتراض خالق.',
      epistemicTag: 'philosophical_argument',
      details: 'تعتمد على خلط «تفسير الآلية» بـ«تفسير المصدر والغاية».',
      children: [
        {
          id: 'sg-a1',
          label: 'مغالطة العلموية (Scientism)',
          role: 'assumption',
          summary: 'حصر الحقيقة في المختبر عبارة فلسفية غير مخبرية تنقض نفسها.',
          epistemicTag: 'established_fact',
          details: 'العلم يفترض مسلمات المنطق والرياضيات وأمانة الباحث وهي ليست تجريبية.',
        },
        {
          id: 'sg-r1',
          label: 'الآلية لا تلغي الصانع',
          role: 'response',
          summary: 'فهم كيف يعمل المحرك أو تغلي الغلاية لا ينفي وجود الصانع والغاية.',
          epistemicTag: 'philosophical_argument',
          details: 'السنن الطبيعية في الإسلام هي أداة الخلق وإتقانه وليست بديلاً عنه.',
        },
        {
          id: 'sg-r2',
          label: 'الضبط الدقيق والشفرة الجينية',
          role: 'evaluation',
          summary: 'تزايد العلم يكشف دقة أعمق تزيد من رجحان الإرادة والتقدير (القمر: ٤٩).',
          epistemicTag: 'scholarly_interpretation',
          details: 'ابن القيم يستدل بالإتقان المعلوم لا بالفجوات المجهولة.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-sg-1',
        claim: 'القول بأن التفسير العلمي المادي يلغي وجود الخالق',
        supportingEvidence: ['تقدم العلم في تفسير بعض الظواهر التي كانت تُجهل قديماً'],
        counterArguments: ['الخلط بين التفسير الآلي والتفسير الغائي', 'تناقض العلموية', 'اتساق دقة الثوابت الكونية مع التقدير الإلهي'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'لا يتعارض الإيمان بالخالق مع أي حقيقة علمية ثابتة، بل يفسر سبب وجود النظام العلمي نفسه.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'sg-n1', label: 'العلم أغنانا عن الله', type: 'doubt', summary: 'اعتراض إله الفجوات والعلموية.', x: 50, y: 18 },
        { id: 'sg-n2', label: 'اختزال التفسير', type: 'argument', summary: 'الخلط بين «كيف» و«لماذا ومن».', x: 20, y: 48 },
        { id: 'sg-n3', label: 'السنن والتقدير', type: 'response', summary: 'القوانين دلائل حكمة لا بدائل عن الله.', x: 80, y: 48 },
        { id: 'sg-n4', label: 'ابن القيم والغزالي', type: 'scholar', summary: 'إثبات الإتقان والتمييز المنهجي.', x: 34, y: 78 },
        { id: 'sg-n5', label: 'الضبط الدقيق', type: 'source', summary: 'حساسية الثوابت الفيزيائية للكون.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'sg-n1', to: 'sg-n2', relation: 'يقوم على' },
        { from: 'sg-n1', to: 'sg-n3', relation: 'يفنده' },
        { from: 'sg-n3', to: 'sg-n4', relation: 'حرره' },
        { from: 'sg-n3', to: 'sg-n5', relation: 'يدعمه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'divine-hiddenness-objection',
    slug: 'divine-hiddenness-objection',
    title: '«لماذا لا يظهر الله لنا بوضوح؟» — شبهة الخفاء الإلهي',
    subtitle: 'معالجة اعتراض عدم الظهور الحسي المباشر في ضوء القرآن وتفسير الرازي وابن القيم وحكمة الابتلاء',
    topicId: 'existence-of-god',
    difficulty: 'متوسط',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العقيدة والفلسفة',
    summary:
      'جواب متوازن يفرّق بين «الغياب التام» و«الظهور بالآيات والدلائل»، ويشرح لماذا لا يتوافق الإظهار الحسي القهري للذات الإلهية مع حكمة الابتلاء وحرية الاختيار الإنساني.',
    epistemicHighlights: [
      {
        label: 'تفريق قرآني دقيق',
        category: 'scholarly_interpretation',
        statement: 'الإسلام لا يصف الخالق بأنه «خفي بلا أثر»، بل يقرر أنه غائب عن البصر المادي في الدنيا، ظاهر بآياته العقلية والكونية والفطرية.',
      },
      {
        label: 'حكمة فلسفية وتربوية',
        category: 'philosophical_argument',
        statement: 'الإكراه الحسي المباشر يلغي قيمة الاختيار الحر والمحبة الصادقة والتمحيص الأخلاقي؛ إذ يساوي بين الصادق الباحث والمعاند المذعور.',
      },
    ],
    sections: {
      introduction:
        'يقول كثير من المتشككين والملحدين بصدق وحيرة: «لو كان الله يريد منا أن نؤمن به، فلماذا لا يظهر في السماء بصورة جلية لا تدع مجالاً للشك، أو يخاطب كل إنسان مباشرةً حتى ينتهي كل خلاف ديني على الأرض؟».',
      disputePoint:
        'يتعلق الخلاف بطبيعة «الوضوح المطلوب» لتحقيق الإيمان الصادق: هل يقتضي عدل الله وحكمته قهْر الناس بإدراك حسي مبهر لا يبقى معه خيار، أم توفير دلائل عقلية وفطرية كافية مع إبقاء هامش الحرية والاختيار؟',
      strongestObjection:
        'صاغ الفيلسوف جون شيلينبرغ هذه الشبهة حديثاً قائلاً: «إذا كان الله محباً وكاملاً ويريد علاقة واعية مع البشر، لماذا يوجد أناس غير مؤمنين لا عن عناد أو كبر، بل رغم بحثهم؟ إن مجرد وجود عدم إيمان غير عِنادي يبدو منافياً لوجود إله يسعى لهدايتنا».',
      historicalBackground:
        'ليست هذه الشبهة وليدة العصر الحديث؛ فقد سجل القرآن الكريم عين هذا المطلب لدى الأمم السابقة ومشركي قريش عندما اشترطوا نزول الملائكة أو رؤية الله جهرةً كشرط للإيمان، وناقشها المفسرون والمتكلمون كالطبري والفخر الرازي وابن كثير وابن القيم باستفاضة.',
      assumptionsAnalysis:
        'تستند الشبهة إلى ثلاث فرضيات:\n١. أن «المعرفة القهرية» تساوي «المحبة والطاعة الاختيارية».\n٢. أن الدليل الموجود في الكون والعقل والرسالة غير كافٍ للوصول إلى الحقيقة.\n٣. أن من يظهر له البرهان الحسي سيؤمن ويطيع بالضرورة — وهو ما أثبت القرآن والواقع النفسي للبشر عدم صحته أحياناً عند غلبة الكبر والأهواء.',
      logicalAnalysis:
        '١. الإيمان الحر يستلزم «مسافة معرفية» (Epistemic Distance): لو رأى الإنسان الله جهرةً في السماء وأُحِيط بقهره المرئي، لما بقي للاختبار معنى ولا للنية ولا للمجاهدة الأخلاقية وزن؛ ولصار الإيمان كالاعتراف القسري بجاذبية الأرض أو حرارة النار، يستوي فيه البر والفاجر.\n٢. التفريق بين «عدم الرؤية» و«عدم الدليل»: نحن نؤمن بأمور غير مرئية (كالجاذبية، والعقل الواعي لدى الآخرين، وقوانين المنطق) لأن آثارها واضحة؛ فكذلك الخالق جل جلاله غير مرئي بالعين في الدنيا لكن آثاره في النظام والحياة والفطرة ظاهرة لكل متأمل.\n٣. العلاقة بالعدل الإلهي مع الباحث الصادق: من أهم قواعد الإسلام أن «لا يكلف الله نفساً إلا وسعها»، وأن من لم تبلغه الحجة أو عجز عنها حقاً يُعامل بالعدل والرحمة التامة؛ فالله يحاسب على الكبر والجحود وإهمال النظر الصادق، لا على صدق الطلب وعجز الوسيلة.',
      quranHadithEvidence:
        'أجاب القرآن عن هذا المطلب بجلاء بديع:\n- ﴿وَلَوْ أَنَّنَا نَزَّلْنَا إِلَيْهِمُ الْمَلَائِكَةَ وَكَلَّمَهُمُ الْمَوْتَىٰ وَحَشَرْنَا عَلَيْهِمْ كُلَّ شَيْءٍ قُبُلًا مَّا كَانُوا لِيُؤْمِنُوا إِلَّا أَن يَشَاءَ اللَّهُ﴾ [الأنعام: ١١١]، وقوله سبحانه: ﴿وَلَوْ شَاءَ رَبُّكَ لَآمَنَ مَن فِي الْأَرْضِ كُلُّهُمْ جَمِيعًا ۚ أَفَأَنتَ تُكْرِهُ النَّاسَ حَتَّىٰ يَكُونُوا مُؤْمِنِينَ﴾ [يونس: ٩٩].\n- ﴿هَلْ يَنظُرُونَ إِلَّا أَن تَأْتِيَهُمُ الْمَلَائِكَةُ أَوْ يَأْتِيَ رَبُّكَ أَوْ يَأْتِيَ بَعْضُ آيَاتِ رَبِّكَ ۗ يَوْمَ يَأْتِي بَعْضُ آيَاتِ رَبِّكَ لَا يَنفَعُ نَفْسًا إِيمَانُهَا﴾ [الأنعام: ١٥٨] — إذ ينتهي الامتحان حين يقع الاضطرار الحسي!\n- وقرر الله سبحانه قاعدة العدل المطلق: ﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾ [الإسراء: ١٥].\nويشرح الإمام الفخر الرازي في «مفاتيح الغيب» أن مقصود التكليف أن يُعرَف الحق بالاستدلال والاختيار ليتحقق الثواب والاصطفاء الأخلاقي، ولو كُشف الغيب اضطراراً لبطلت حكمة التكليف.',
      scientificHistoricalEvidence:
        'يشير علم النفس الاجتماعي إلى أن البشر قد يرفضون حقائق ثابتة ومكشوفة أمام أعينهم إذا تعارضت مع مصالحهم وهويتهم ومكانتهم (الانحياز التأكيدي والمكابرة المعرفية)، مما يؤكد أن الأزمة غالباً أعمق من مجرد نقص الإشارات الحسية.',
      counterObjections:
        'قد يقول سائل: «لكن رؤية الله واضحة لا تلغي حريتي في عصيانه، كما يعصي الإنسان أباه وهو يراه!»\nوالجواب: فارق شاسع بين أب محدود القوة يمكنك معارضته وإغضابه، وبين خالق مطلق القدرة يملك السماوات والأرض؛ فلو تجلى سبحانه للبشر في الدنيا لما أطاقت الأبصار المحدودة ولا استقرت الإرادة على اختيار حقيقي بل لزال التكليف نفسه. ولذلك جُعلت رؤية الله عز وجل أعظم نعيم وجزاء للمؤمنين في الدار الآخرة لا أداة قسر في الدنيا.',
      conclusion:
        'الله سبحانه ليس «مختفياً» عن العقول المتجردة، بل أظهر آياته في الآفاق والأنفس والفطرة والوحي بقدر يكفي لليقين، وأبقى حجاب الغيب عن البصر المادي في الدنيا صوناً لحرية الإنسان، وتحقيقاً لحكمة الابتلاء، وإعلاءً لمقام الإيمان الصادق، وجعل الرؤية الكاملة جزاءً في دار القرار.',
    },
    references: [
      {
        id: 'ref-dh-1',
        title: 'مفاتيح الغيب (التفسير الكبير)',
        author: 'فخر الدين الرازي (ت ٦٠٦هـ)',
        work: 'التفسير والكلام الإسلامي',
        details: 'تفسير آيات سورة الأنعام ويونس في حكمة عدم إظهار الآيات القاهرة للتكليف.',
        kind: 'primary',
      },
      {
        id: 'ref-dh-2',
        title: 'شفاء العليل في مسائل القضاء والقدر والحكمة والتعليل',
        author: 'ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'التراث الإسلامي الكلاسيكي',
        details: 'حكمة الإيمان بالغيب ومقارنة الإيمان الاختياري بإيمان الاضطرار.',
        kind: 'primary',
      },
      {
        id: 'ref-dh-3',
        title: 'تفسير القرآن العظيم',
        author: 'ابن كثير الدمشقي (ت ٧٧٤هـ)',
        work: 'التفسير بالمأثور',
        details: 'شرح قاعدة «وما كنا معذبين حتى نبعث رسولاً» وتفسير آيات الامتحان والغيب.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['problem-of-evil', 'purpose-of-creation-worship', 'atheist-burden-of-proof'],
    argumentTree: {
      id: 'dh-root',
      label: 'شبهة الخفاء الإلهي',
      role: 'claim',
      summary: 'لماذا لا يظهر الله بشكل حسي مباشر ينهي كل جدل؟',
      epistemicTag: 'philosophical_argument',
      details: 'اعتراض يفترض أن الظهور الحسي المباشر يتفق مع العدل والحكمة الإلهية.',
      children: [
        {
          id: 'dh-r1',
          label: 'الفرق بين الغياب وعدم الرؤية الحسية',
          role: 'response',
          summary: 'عدم الرؤية المادية لا يعني انعدام الدليل؛ فالآيات الكونية والفطرية قائمة.',
          epistemicTag: 'scholarly_interpretation',
          details: 'مثل إدراك قوانين الكون وعقول الآخرين من خلال آثارها لا معاينتها.',
        },
        {
          id: 'dh-r2',
          label: 'حكمة الاختبار وحرية الاختيار',
          role: 'response',
          summary: 'الآيات القاهرة تبطل التكليف والاختيار الحر وتساوي الباحث بالمعاند.',
          epistemicTag: 'established_fact',
          details: 'النص القرآني (الأنعام: ١٥٨، يونس: ٩٩) يوضح تعارض القسر مع الإيمان الاختياري.',
        },
        {
          id: 'dh-r3',
          label: 'العدل مع غير المبلّغ والباحث الصادق',
          role: 'evaluation',
          summary: 'الحساب على الجحود وإهمال الحق لا على العجز الصادق (الإسراء: ١٥).',
          epistemicTag: 'scholarly_interpretation',
          details: 'يُحسم قلق «عدم الإيمان غير العِنادي» بقاعدة العدل والرحمة الإلهية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-dh-1',
        claim: 'القول بأن عدم الظهور الحسي المباشر ينفي وجود الله',
        supportingEvidence: ['تمنّي دليل مرئي قاطع ينهي الجدل البشري'],
        counterArguments: ['الخلط بين الدليل العقلي والقهر الحسي', 'تعارض القهر الحسي مع معنى الابتلاء والحرية', 'ثبوت العدل الإلهي لمن لم تقم عليه الحجة'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'التكليف الإسلامي مبني على كفاية الدليل لا على الإكراه البصري الذي يمحو حرية الإرادة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'dh-n1', label: 'الخفاء الإلهي', type: 'doubt', summary: 'لماذا لا نرى الله جهرةً؟', x: 50, y: 18 },
        { id: 'dh-n2', label: 'إكراه حسي', type: 'argument', summary: 'الإيمان الاضطراري يبطل الحرية.', x: 20, y: 48 },
        { id: 'dh-n3', label: 'حكمة الابتلاء', type: 'response', summary: 'التمحيص الأخلاقي يحتاج مسافة معرفية.', x: 80, y: 48 },
        { id: 'dh-n4', label: 'الرازي وابن القيم', type: 'scholar', summary: 'تفسير غاية الغيب والتكليف.', x: 34, y: 78 },
        { id: 'dh-n5', label: 'الإسراء ١٥ / الأنعام ١٥٨', type: 'source', summary: 'أصل العدل وإقامة الحجة.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'dh-n1', to: 'dh-n2', relation: 'يؤول إلى' },
        { from: 'dh-n1', to: 'dh-n3', relation: 'يجيب عنه' },
        { from: 'dh-n3', to: 'dh-n4', relation: 'أصّله' },
        { from: 'dh-n3', to: 'dh-n5', relation: 'تؤكده' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'purpose-of-creation-worship',
    slug: 'purpose-of-creation-worship',
    title: '«لماذا خلقنا الله للعبادة؟ وهل هو محتاج إلينا؟»',
    subtitle: 'تصحيح مفهوم العبادة في الإسلام وإزالة التناقض المزعوم مع الغنى الإلهي المطلق',
    topicId: 'existence-of-god',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 10,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العقيدة والفلسفة',
    summary:
      'تفكيك لشبهة استغناء الله عن العبادة ومعنى «وما خلقت الجن والإنس إلا ليعبدون»، وبيان أن العبادة في التصور الإسلامي هي كمال الإنسان وغايته وحريته، وليست حاجةً أو نفعاً يعود إلى الخالق.',
    epistemicHighlights: [
      {
        label: 'تقرير قرآني حاسم',
        category: 'established_fact',
        statement: 'السياق المباشر لآية الذاريات ٥٦ ينفي حاجة الله بأوضح عبارة في الآية التي تليها مباشرةً: «ما أريد منهم من رزق وما أريد أن يطعمون».',
      },
      {
        label: 'مفهوم فلسفي وروحي',
        category: 'scholarly_interpretation',
        statement: 'العبادة في الإسلام ليست طقوساً جامدة لإرضاء نقص إلهي، بل هي اتصال الإنسان بمصدر الكمال والمعنى والحق — كحاجة المريض للطبيب أو العين للنور.',
      },
    ],
    sections: {
      introduction:
        'يتساءل بعض غير المؤمنين أو المتشككين: «إذا كان الله غنياً كاملاً لا تضره معصية ولا تنفعه طاعة، فلماذا خلق بشراً ليعبدوه ويمجدوه؟ أليس طلب العبادة علامةً على الاحتياج أو التسلط؟»',
      disputePoint:
        'يدور النقاش حول معنى «العبادة» وحقيقة المستفيد منها: هل هي منفعة تعود على الخالق لسدّ نقصٍ حاشاه، أم هي كمالٌ وحياةٌ ومعنىً يعود نفعه على المخلوق نفسه؟',
      strongestObjection:
        'يصوغ الملحدون الشبهة بعاطفة إنسانية مفهومة: «نحن كبشر نرى أن من يطلب من غيره التمجيد الدائم والشكر والثناء يعاني من نرجسية أو نقص، فلماذا ينسب المؤمنون هذا الأمر إلى كائن مطلق الكمال؟»',
      historicalBackground:
        'ظهر هذا الاعتراض نتيجة إسقاط صفات الملوك البشريين المحدودين على الخالق سبحانه، وهو ما يُعرف في الفلسفة بـ«التشبيه الأنثروبومورفي»، وقد عالجه العلماء المسلمون — كابن تيمية في رسالته الجامعة «العبودية»، والغزالي في «إحياء علوم الدين»، وابن القيم في «مدارج السالكين» — بتجلية معنى الغنى المطلق والكمال الذاتي.',
      assumptionsAnalysis:
        'تقع الشبهة في مغالطتين:\n١. قياس الخالق على المخلوق (القياس الفاسد): الإنسان الذي يطلب الثناء يفتقر إلى التقدير النفسي أو تقوية سلطته؛ أما الخالق المطلق فكل كمال وحق هو منه أصلاً ولا يزيده ثناء الخلق شيئاً.\n٢. بتر الآية عن سياقها المباشر وتضييق لفظ «العبادة» في حركات جسدية فقط، مع إغفال كونها في الإسلام اسمٌ جامع لكل ما يحبه الله ويرضاه من الصدق والعدل والرحمة والمعرفة وإعمار الأرض.',
      logicalAnalysis:
        '١. قاعدة «تصدير الكمال» لا «استيراده»: الشمس حين تشرق بالنور لا تحتاج أن ينتفع بها البصر حتى تزداد ضياءً، بل العين الإنسانية هي التي تتكامل وتبصر بالنور! وكذلك الخالق الغني خلق الإنسان على فطرة لا تسكن ولا تستقر ولا تبلغ كمالها إلا بمعرفة الحق المطلق وممارسة العدل والخير، فإذا عبد الله استقام وجوده وإذا أعرض اضطرب وتنازعته الآلهة الزائفة (الشهوة، المال، السلطة، الرأي العام).\n٢. لا يوجد وسط بين عبادة الحق وعبادة الوهم: كما حرّر ابن تيمية في «العبودية»، الإنسان كائن مفتقر بطبعه يطلب غايةً يتعلّق بها قلبه؛ فإن لم يعبد الله الواحد، انصرف قلبه مستعبَداً للمخلوقات والأهواء. فالعبادة لله تحرّرٌ من عبودية ما سواه.\n٣. العطاء الجودي من الخالق: إيجادك في الحياة ومنحك العقل والوعي والقدرة على تذوّق الجمال والمحبة والمعنى، ودعوتك لأن تكون عبداً للحق لا عبداً للطغاة، ثم إثابتك على ذلك بنعيم أبدي، هو محض جود وكرم لا طلب حاجة.',
      quranHadithEvidence:
        'اقرأ الآية مع تاليتها مباشرةً لتتبين الردّ القرآني الحاسم:\n﴿وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ ۝ مَا أُرِيدُ مِنْهُم مِّن رِّزْقٍ وَمَا أُرِيدُ أَن يُطْعِمُونِ ۝ إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ﴾ [الذاريات: ٥٦-٥٨].\nوقال تعالى: ﴿يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ﴾ [فاطر: ١٥].\nوقال سبحانه: ﴿إِنْ أَحْسَنتُمْ أَحْسَنتُمْ لِأَنفُسِكُمْ ۖ وَإِنْ أَسَأْتُمْ فَلَهَا﴾ [الإسراء: ٧].\nوقال عز وجل: ﴿إِن تَكْفُرُوا فَإِنَّ اللَّهَ غَنِيٌّ عَنكُمْ ۖ وَلَا يَرْضَىٰ لِعِبَادِهِ الْكُفْرَ﴾ [الزمر: ٧].\nوفي الحديث القدسي الجليل الذي رواه مسلم: «يَا عِبَادِي! لَوْ أَنَّ أَوَّلَكُمْ وَآخِرَكُمْ وَإِنْسَكُمْ وَجِنَّكُمْ كَانُوا عَلَى أَتْقَى قَلْبِ رَجُلٍ وَاحِدٍ مِنْكُمْ مَا زَادَ ذَلِكَ فِي مُلْكِي شَيْئًا، وَلَوْ أَنَّ أَوَّلَكُمْ وَآخِرَكُمْ وَإِنْسَكُمْ وَجِنَّكُمْ كَانُوا عَلَى أَفْجَرِ قَلْبِ رَجُلٍ وَاحِدٍ مَا نَقَصَ ذَلِكَ مِنْ مُلْكِي شَيْئًا... إِنَّمَا هِيَ أَعْمَالُكُمْ أُحْصِيهَا لَكُمْ ثُمَّ أُوَفِّيكُمْ إِيَّاهَا».',
      scientificHistoricalEvidence:
        'تؤكد أبحاث علم النفس الوجودي والسريري (مثل أعمال فيكتور فرانكل في العلاج بالمعنى) أن الإنسان لا يعيش بالغذاء المادي وحده، بل يفتقر فطرياً إلى «معنى أعلى متعالٍ» يرتبط به، وأن غياب الغاية الكبرى يورث القلق الوجودي والفراغ النفسي؛ وهو ما يعزز الفهم الإسلامي للعبادة كغذاء للروح وطمأنينة للقلب.',
      counterObjections:
        'قد يعترض معترض: «ولكن لماذا خُلِق من يعلم الله أنه سيكفر ويُعذَّب؟»\nوالجواب: الله خلق الجميع بأهلية الفطرة والعقل والإرادة الحرة وسخّر لهم الكون وأقام لهم البينات، وأراد منهم الخير والرحمة، كما قال تعالى «ولا يرضى لعباده الكفر»؛ فمن اختار الجحود بإرادته بعد تبيّن الحق هو من أساء لنفسه لا لأن الله احتاج لوجود عذابه أو كفره.',
      conclusion:
        'في الإسلام، لا يطلب الله العبادة ليكمل بها ذاته، بل يأمر بها ليكمل بها الإنسان ويحقق حريته وكرامته وطمأنينته ونجاته الأبدية. فمن فهم حقيقة «الغنى المطلق» زالت عنه هذه الشبهة من جذورها.',
    },
    references: [
      {
        id: 'ref-pc-1',
        title: 'العبودية',
        author: 'أحمد بن عبد الحليم بن تيمية (ت ٧٢٨هـ)',
        work: 'التراث الإسلامي الكلاسيكي',
        details: 'تحرير أن العبادة اسم جامع لما يحبه الله وأنها حرية القلب لا استعباد له.',
        kind: 'primary',
      },
      {
        id: 'ref-pc-2',
        title: 'صحيح مسلم (كتاب البر والصلة والآداب)',
        author: 'الإمام مسلم بن الحجاج',
        work: 'نصوص السنة الصحيحة',
        details: 'الحديث القدسي: «يا عبادي إني حرمت الظلم على نفسي... ما زاد ذلك في ملكي شيئاً».',
        kind: 'primary',
      },
      {
        id: 'ref-pc-3',
        title: 'مدارج السالكين بين منازل إياك نعبد وإياك نستعين',
        author: 'ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'التراث الإسلامي الكلاسيكي',
        details: 'شرح غاية الخلق ومعنى المحبة والإنابة ككمال للمخلوق.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['divine-hiddenness-objection', 'problem-of-evil', 'morality-without-god'],
    argumentTree: {
      id: 'pc-root',
      label: 'شبهة: لماذا خلقنا الله للعبادة؟',
      role: 'claim',
      summary: 'هل أمر العبادة دليل حاجة أو نرجسية؟',
      epistemicTag: 'philosophical_argument',
      details: 'اعتراض مبني على تشبيه الخالق بالإنسان المحدود.',
      children: [
        {
          id: 'pc-a1',
          label: 'مغالطة قياس الخالق على المخلوق',
          role: 'assumption',
          summary: 'طلب البشر للثناء ينبع من النقص؛ أما الله فهو الغني المطلق.',
          epistemicTag: 'philosophical_argument',
          details: 'الحديث القدسي في صحيح مسلم ينفي زيادة الملك أو نقصه بالطاعة والمعصية.',
        },
        {
          id: 'pc-r1',
          label: 'العبادة كمال للمخلوق لا منفعة للخالق',
          role: 'response',
          summary: 'مثل حاجة العين للنور؛ النفع كله يعود على استقامة الإنسان وطمأنينته.',
          epistemicTag: 'established_fact',
          details: 'الذاريات ٥٦-٥٨ وفاطر ١٥ والإسراء ٧ تقرر ذلك صراحةً.',
        },
        {
          id: 'pc-r2',
          label: 'العبودية لله حرية من عبودية الأهواء',
          role: 'evaluation',
          summary: 'ترك عبادة الخالق يوقع القلب في استعباد المخلوقات والشهوات (ابن تيمية).',
          epistemicTag: 'scholarly_interpretation',
          details: 'الإنسان مفطور على التعلق بغاية عليا تحقق معنى حياته.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-pc-1',
        claim: 'القول بأن الأمر بالعبادة يناقض الغنى الإلهي المطلق',
        supportingEvidence: ['إسقاط دوافع المخلوق البشري على الخالق'],
        counterArguments: ['النفي الصريح في الذاريات ٥٧ والحديث القدسي', 'العبادة تشمل العدل والخير والمعرفة لا الطقوس وحدها', 'تحقيق كمال الإنسان ومعناه'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'التراث الإسلامي والقرآن صريحان تماماً في أن غاية الخلق نفع الإنسان وتكريمه بالمعرفة والرحمة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'pc-n1', label: 'لماذا العبادة؟', type: 'doubt', summary: 'هل الله محتاج لطاعتنا؟', x: 50, y: 18 },
        { id: 'pc-n2', label: 'تشبيه بشري', type: 'argument', summary: 'قياس الخالق على نقص الملوك.', x: 20, y: 48 },
        { id: 'pc-n3', label: 'الغنى المطلق', type: 'response', summary: 'العبادة كمال وحرية للمخلوق.', x: 80, y: 48 },
        { id: 'pc-n4', label: 'ابن تيمية', type: 'scholar', summary: 'تحرير معنى الحرية في رسالة العبودية.', x: 34, y: 78 },
        { id: 'pc-n5', label: 'الذاريات وصحيح مسلم', type: 'source', summary: '«ما زاد ذلك في ملكي شيئاً».', x: 66, y: 78 },
      ],
      edges: [
        { from: 'pc-n1', to: 'pc-n2', relation: 'يقع في' },
        { from: 'pc-n1', to: 'pc-n3', relation: 'يصححه' },
        { from: 'pc-n3', to: 'pc-n4', relation: 'فصّله' },
        { from: 'pc-n3', to: 'pc-n5', relation: 'وثّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'morality-without-god',
    slug: 'morality-without-god',
    title: '«يمكن أن نكون أخلاقيين بلا دين!» — أصل الأخلاق الموضوعية',
    subtitle: 'الفرق الحاسم بين «معرفة الأخلاق وممارستها» وبين «تأسيس إلزامها الموضوعي» في الفلسفة والإسلام',
    topicId: 'ethics-values',
    difficulty: 'متوسط',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الأخلاق والفلسفة',
    summary:
      'ينصف البحث حقيقة وجود ملحدين يتمسكون بأخلاق إنسانية طيبة، لكنه يبرهن عقلياً ومن المصادر الإسلامية أن «المادية الإلحادية» تعجز عن تأسيس قيمة أخلاقية موضوعية مطلقة ومُلزِمة فوق المصلحة والهوى والقوة.',
    epistemicHighlights: [
      {
        label: 'تفريق منهجي جوهري',
        category: 'established_fact',
        statement: 'نحن لا نسأل: «هل يستطيع الملحد أن يكون لطيفاً أو صادقاً؟» (نعم يستطيع)، بل نسأل: «ما السند الموضوعي في النظرة المادية الذي يجعل الصدق خيراً مطلقاً والظلم شراً مطلقاً حتى لو لم يُكتشف أمر الفاعل؟»',
      },
      {
        label: 'تأصيل إسلامي متكامل',
        category: 'scholarly_interpretation',
        statement: 'يجمع الإسلام بين معرفة الفطرة لحسن العدل وقبح الظلم (علم الأخلاق)، وبين تثبيت الإلزام الأخلاقي المطلق بالمرجعية الإلهية والجزاء الأخروي (العدل الكامل).',
      },
    ],
    sections: {
      introduction:
        'من أقوى الاعتراضات الأخلاقية التي يطرحها الملاحدة اليوم: «أنا لا أحتاج إلى خوف من النار أو طمع في الجنة حتى أساعد الفقير ولا أسرق! بل قد تكون الأخلاق النابعة من التعاطف الإنساني أنقى من أخلاق الطاعة». فكيف يجيب الفكر الإسلامي على هذا القول بإنصاف وعمق؟',
      disputePoint:
        'لا يدور النزاع حول إمكانية «الممارسة الأخلاقية» لدى غير المؤمن — فالإسلام يقرّ بالفطرة الموجودة في جميع البشر — وإنما يدور حول «التأسيس الفلسفي والميتافيزيقي» (Ontology of Morality): هل توجد حقائق أخلاقية موضوعية ملزمة فعلاً في عالم لا يحوي سوى ذرات وقوانين فيزيائية عمياء؟',
      strongestObjection:
        'يجادل الملحدون بأن الأخلاق تنبع طبيعياً من التطور البيولوجي (التعاطف والتعاون لبقاء النوع)، ومن العقد الاجتماعي (مبادلة المصالح لضمان سلامة المجتمع)، ومن العقل العملي (تجنب إيذاء الآخرين كي لا يؤذوك). كما يستعيدون «معضلة يوثيفرو» زاعمين: إما أن يكون الخير خيراً لأن الله أمر به فيكون عشوائياً، أو يأمر الله به لأنه خير في ذاته فلا حاجة لله في تأسيسه.',
      historicalBackground:
        'ناقش علماء الإسلام هذه المعضلة بدقة متناهية قبل القرون الحديثة؛ فقد درسوا «الحسن والقبح العقلي والشرعي» بين المعتزلة والأشاعرة والماتريدية وتوسط ابن تيمية وابن القيم، وفي العصر الحديث خصّص الدكتور محمد عبد الله دراز كتابه العالمي «دستور الأخلاق في القرآن» لتحليل مفهوم «الإلزام الأخلاقي» ومقارنته بفلسفة كانط الأخلاقية.',
      assumptionsAnalysis:
        'يخلط الاعتراض بين مستويين:\n١. مستوى الإدراك (Epistemology): كيف يعرف الإنسان أن الظلم قبيح؟ — عبر الفطرة والعقل.\n٢. مستوى الوجود والإلزام (Ontology): لماذا يوجد «قبح حقيقي» و«واجب ملزم» خارج رأي الإنسان وبيولوجيته؟\nفالتطور البيولوجي يصف «ما نميل إليه» للبقاء (الوصف)، ولا يثبت «ما يجب أن نفعله» أخلاقياً (المعيار — مغالطة هيوم). ولو اقتضى البقاء في ظرف ما القضاء على الضعيف أو الكذب والغش في السر، فلا يملك التطور اعتراضاً أخلاقياً عليها!',
      logicalAnalysis:
        '١. مأزق «المصلحة والنسبية» في الإلحاد: لو اختفَت الكاميرات والقانون وعلم أحدهم أنه لن يُعاقَب أبداً إذا استولى على مال يتيم أو قتل خصمه، فبأي برهان «مادي» تقنعه أن لا يفعل؟ إن المادة الصماء لا تقول «الظلم قبيح»، بل هي صامتة أخلاقياً! ولهذا أقرّ فلاسفة ملاحدة صريحون (مثل جون ماكي في «الأخلاق: اختراع الصواب والخطأ» وفريدريك نيتشه) بأنه لا توجد أخلاق موضوعية حقيقية في عالم بلا إله.\n٢. حل معضلة يوثيفرو في العقيدة الإسلامية: المعترض يحصر الأمر في خيارين زائفين، بينما الإسلام يقدّم الخيار الثالث الحاسم: الخير ليس قراراً اعتباطياً عشوائياً من الله، ولا معياراً خارجياً أعلى يحكم الله، بل هو صادر عن ذات الله وصفاته الكاملة الأزلية (العدل، الرحمة، الحكمة، الصدق). فالله عليم حكيم عادل رحيم بذاته، ولذلك يأمر بما يوافق كماله وحكمته.\n٣. كمال الدافع في الإسلام: لا ينحصر الدافع الأخلاقي في الإسلام بالخوف والطمع فحسب؛ بل أسمى مراتبه هي الإخلاص ومحبة الله وإرادة وجهه الكريم وفعل الخير رحمةً بالخلق وقياماً بالحق ولو على النفس أو الأقربين.',
      quranHadithEvidence:
        'قرّر الإسلام بداهة الفطرة الأخلاقية ثم ثبتها بميزان الوحي والعدل الأخروي:\n- يقول تعالى: ﴿وَنَفْسٍ وَمَا سَوَّاهَا ۝ فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا﴾ [الشمس: ٧-٨] — فالنفس البشرية مؤهلة فطرياً لتمييز الخير والشر، ولذلك تجد ملحدين أوثقوا صلتهم ببقية فطرتهم الأخلاقية!\n- ويقول سبحانه: ﴿إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ وَيَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ وَالْبَغْيِ﴾ [النحل: ٩٠].\n- ويقول عز وجل في جعل القيمة فوق الهوى والمصلحة: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ وَلَوْ عَلَىٰ أَنفُسِكُمْ أَوِ الْوَالِدَيْنِ وَالْأَقْرَبِينَ﴾ [النساء: ١٣٥].\n- وفي صحيح مسلم قال ﷺ: «الْبِرُّ حُسْنُ الْخُلُقِ، وَالْإِثْمُ مَا حَاكَ فِي صَدْرِكَ وَكَرِهْتَ أَنْ يَطَّلِعَ عَلَيْهِ النَّاسُ».\nويُظهر الدكتور محمد عبد الله دراز في «دستور الأخلاق في القرآن» أن القرآن يقدم منظومة فريدة توازن بين «الواجب الفطري» و«الرقابة الضميرية» و«العدل الأخروي» الذي يمنح الفضيلة انتصارها النهائي ضد عبثية الظالمين.',
      scientificHistoricalEvidence:
        'عندما تخلّت أنظمة شمولية كبرى في القرن العشرين عن المرجعية الأخلاقية المتعالية واستبدلتها بالمنفعة المادية أو «البقاء للأصلح» أو «مصلحة الطبقة»، شهد التاريخ أبشع الإبادات والمجازر المبرَّرة نظرياً بأنها تقدم علمي أو تاريخي، مما كشف هشاشة «العقد الاجتماعي» وحده إذا امتلك الأقوياء سلطة تغييره.',
      counterObjections:
        'قد يعترض معترض: «ولكن هناك مؤمنون يرتكبون الشرور باسم الدين!»\nوالجواب: وجود أشخاص يخالفون دينهم أو يستغلونه لا يبطل موضوعية المرجعية الأخلاقية؛ فلو قاد سائق متهور سيارةً بسرعة جنونية فدهس الناس، لا يُتهم قانون المرور بل يُحاسب السائق بموجب القانون نفسه. بل العكس: قدرتك على إدانة الظلم باسم أي معتقد إنما تستلزم إقرارك بقيمة العدل المطلقة التي يؤسسها الإيمان وتنسفها المادية الصرفة.',
      conclusion:
        'الإنسان غير المؤمن قد يعمل بالخير لأنه «وُلد على الفطرة» التي أودعها الله فيه، لكن الفلسفة الإلحادية ذاتها تعجز عن تقديم سبب منطقي ملزم يجعل الفضيلة خيراً مطلقاً يعلو على القوة والمصلحة. أما الإسلام فيؤسس الأخلاق على كمال الخالق العدل، ويغرسها في الفطرة، ويصونها بالرقابة الذاتية، ويضمن انتصارها النهائي يوم القيامة.',
    },
    references: [
      {
        id: 'ref-mw-1',
        title: 'دستور الأخلاق في القرآن',
        author: 'د. محمد عبد الله دراز',
        work: 'مؤسسة الرسالة / دار القلم',
        details: 'أطروحة دكتوراه عالمية من السوربون في تحليل الإلزام والمسؤولية والجزاء الأخلاقي في القرآن.',
        kind: 'secondary',
      },
      {
        id: 'ref-mw-2',
        title: 'ميزان العمل',
        author: 'أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'الفلسفة الأخلاقية الإسلامية',
        details: 'تأسيس الفضائل الأخلاقية وارتباط السعادة الإنسانية بالعدل والمعرفة.',
        kind: 'primary',
      },
      {
        id: 'ref-mw-3',
        title: 'Ethics: Inventing Right and Wrong',
        author: 'J. L. Mackie',
        work: 'Penguin Books (1977)',
        details: 'إقرار فيلسوف ملحد بارز بأنه لا توجد قيم أخلاقية موضوعية في عالم مادي صرف.',
        kind: 'secondary',
      },
      {
        id: 'ref-mw-4',
        title: 'إعلام الموقعين عن رب العالمين / مدارج السالكين',
        author: 'ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'التراث الإسلامي الكلاسيكي',
        details: 'حول توافق الفطرة والعقل مع العدل والرحمة في التشريع الإسلامي.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['problem-of-evil', 'purpose-of-creation-worship', 'atheist-burden-of-proof'],
    argumentTree: {
      id: 'mw-root',
      label: 'شبهة: الأخلاق لا تحتاج إلى دين',
      role: 'claim',
      summary: 'وجود ملحدين ذوي أخلاق طيبة يثبت أن الدين غير ضروري لتأسيس الأخلاق.',
      epistemicTag: 'philosophical_argument',
      details: 'اعتراض يخلط بين ممارسة الفطرة وبين التأسيس الفلسفي للإلزام الموضوعي.',
      children: [
        {
          id: 'mw-a1',
          label: 'التمييز بين الممارسة والتأسيس',
          role: 'assumption',
          summary: 'الملحد يمارس الأخلاق بفطرته، لكن المادية لا تبرر موضوعية «الواجب».',
          epistemicTag: 'established_fact',
          details: 'البيولوجيا تصف «ما هو كائن» ولا تثبت «ما يجب أن يكون» أخلاقياً.',
        },
        {
          id: 'mw-r1',
          label: 'تفكيك معضلة يوثيفرو',
          role: 'response',
          summary: 'الخير صادر عن صفات الله الذاتية الكاملة (العدل والحكمة والرحمة)، لا تحكم ولا قيد خارجي.',
          epistemicTag: 'scholarly_interpretation',
          details: 'الصفات الإلهية الكاملة تتجاوز الثنائية الزائفة في الاعتراض.',
        },
        {
          id: 'mw-r2',
          label: 'منظومة الإلزام والجزاء الأخروي',
          role: 'evaluation',
          summary: 'الأخلاق في الإسلام تلزم الفرد حتى في السر وتكفل انتصار العدل ولو على النفس.',
          epistemicTag: 'philosophical_argument',
          details: 'كما أبرز د. دراز في مقارنة دستور الأخلاق القرآني بالفلسفة الغربية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-mw-1',
        claim: 'قدرة الفلسفة المادية الإلحادية على تأسيس أخلاق موضوعية مطلقة',
        supportingEvidence: ['التعاطف التطوري', 'العقد الاجتماعي والمنفعة المشتركة'],
        counterArguments: ['مغالطة الوصف والمعيار', 'انهيار الإلزام في السر وعند امتلاك القوة المطلقة', 'إقرار فلاسفة ملاحدة مثل ماكي بنسبية القيم بلا إله'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'التعاطف والتعاون يفسران «ميلنا» الاجتماعي، أما الإلزام الأخلاقي المطلق فيتطلب مرجعية عُليا.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'mw-n1', label: 'أخلاق بلا دين', type: 'doubt', summary: 'الاكتفاء بالتطور والعقد الاجتماعي.', x: 50, y: 18 },
        { id: 'mw-n2', label: 'مغالطة هيوم', type: 'argument', summary: 'العجز عن استخراج «يجب» من «كائن».', x: 20, y: 48 },
        { id: 'mw-n3', label: 'الكمال الإلهي والفطرة', type: 'response', summary: 'الخير مرتبط بصفات الله وفطرة النفس.', x: 80, y: 48 },
        { id: 'mw-n4', label: 'محمد عبد الله دراز', type: 'scholar', summary: 'دستور الأخلاق في القرآن والإلزام.', x: 34, y: 78 },
        { id: 'mw-n5', label: 'الشمس ٧-٨ / النحل ٩٠', type: 'source', summary: 'إلهام التقوى والأمر بالعدل.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'mw-n1', to: 'mw-n2', relation: 'تتعثر في' },
        { from: 'mw-n1', to: 'mw-n3', relation: 'يحلها' },
        { from: 'mw-n3', to: 'mw-n4', relation: 'حرره' },
        { from: 'mw-n3', to: 'mw-n5', relation: 'يؤصله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'quran-preservation-collection-uthman',
    slug: 'quran-preservation-collection-uthman',
    title: 'هل حُرِّف القرآن حين جُمِع وأُحرِقت المصاحف زمن عثمان؟',
    subtitle: 'التحقيق التاريخي والمخطوطي في جمع القرآن على عهد النبي ﷺ وأبي بكر وعثمان رضي الله عنهما',
    topicId: 'quran-source',
    difficulty: 'متوسط',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الدراسات القرآنية',
    summary:
      'يفكك البحث إحدى أشهر شبهات النصارى والمستشرقين حول حرق المصاحف في خلافة عثمان رضي الله عنه، ويُثبت بالأسانيد الصحيحة والمخطوطات أن ما تمّ هو «حماية للنص وتوحيد للرسم» لا إتلاف لوحي مفقود.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'حقيقة تاريخية موثقة',
        category: 'established_fact',
        statement: 'القرآن لم يُجمع من «ذاكرة شخص واحد» بعد وفاة النبي ﷺ؛ بل كان محفوظاً في صدور مئات الصحابة ومكتوباً كله على العسب والرقاع واللخاف بإشراف النبي ﷺ قبل وفاته.',
      },
      {
        label: 'تصحيح مغالطة شائعة',
        category: 'scholarly_interpretation',
        statement: 'ما أُحرِق زمن عثمان رضي الله عنه هو نسخ فردية كُتبت لأغراض شخصية وخلطت بين الآيات وبعض التفسيرات الهامشية أو اللهجات المختلفة، بعد توحيد الأمة على المصحف الإمام المجمع عليه.',
      },
    ],
    sections: {
      introduction:
        'يتساءل كثير من النصارى والمشككين: «إذا كان القرآن محفوظاً حقاً، فلماذا جُمِع بعد وفاة النبي محمد؟ ولماذا أمر الخليفة الثالث عثمان بن عفان بإحراق المصاحف الأخرى؟ أليس هذا دليلاً على وجود اختلافات وحذف وتعديل في النص القرآني؟»',
      disputePoint:
        'محل البحث هو التمييز المنهجي بين «تدوين نص مفقود وإعادة تحريره» (وهو ما لم يقع في تاريخ القرآن)، وبين «نقل النص المتواتر المحفوظ سلفاً من الصحف المفرّقة إلى مصحف موحّد الرسم بإجماع الشهود والحفاظ».',
      strongestObjection:
        'يشير المنتقدون إلى روايات صحيح البخاري عن خوف عمر بن الخطاب رضي الله عنه من ذهاب القرآن بمقتل القراء في معركة اليمامة، ثم إرسال عثمان مصاحف إلى الأمصار وأمره بحرق ما سواها، وإلى ذكر مصاحف فردية منسوبة لبعض الصحابة كابن مسعود وأُبي بن كعب فيها فروق قرائية أو إضافات تفسيرية (كإضافة دعاء القنوت في مصحف أُبي، أو ما يُنسب لروايات ابن مسعود في المعوذتين مع اتفاق الأمة والعلماء على تواترهما).',
      historicalBackground:
        'مرّ حفظ القرآن بثلاث مراحل مترابطة:\n١. العهد النبوي: الحفظ الجماعي في الصدور مع الكتابة الفورية على يد كتّاب الوحي (كزيد بن ثابت ومعاوية وأبيّ)، ومراجعة جبريل للقرآن مع النبي ﷺ كل رمضان، ثم «العرضة الأخيرة» مرتين في العام الأخير.\n٢. عهد أبي بكر الصديق: بعد اليمامة، لم يكتفِ زيد بن ثابت بحفظه وحده، بل اشترط في كل آية: أن تكون محفوظة في الصدور ومكتوبة بين يدي النبي ﷺ وبشاهدين، فجُمعت في «الصحف البكرية».\n٣. عهد عثمان بن عفان: حين دخلت شعوب أعجمية في الإسلام وبدأ النزاع في أذربيجان وأرمينيا حول وجوه اللهجات والقراءة، نسخ عثمان من «الصحف البكرية» نفسها مصاحف رسمية موحّدة الرسم، وبعث مع كل مصحف قارئاً متقناً يعلم الناس بالسند المتصل.',
      assumptionsAnalysis:
        'يفترض الاعتراض ثلاث فرضيات باطلة:\n١. أن عثمان «اخترع» نصاً جديداً من نفسه وأجبر آلاف الصحابة المتقاتلين والمختلفين سياسياً لاحقاً على قبوله بصمت!\n٢. تجاهل أن «المصحف» الذي أُحرِق لم يكن وسيلةً لنشر «نسخ منافية»، بل صحفاً شخصية قد يكتب فيها صاحبها تفسيراً بجانب الآية أو قراءة بلهجة قبلية شاذة منسوخة في العرضة الأخيرة.\n٣. تجاهل حقيقة أن مقتل القراء لم يعنِ ضياع الآيات بالكلية (فقد كان الحفاظ بالآلاف)، بل خشي عمر ذهاب «الشهود الأعيان» الذين كُتبت الآيات بحضرتهم في عهد النبوة.',
      logicalAnalysis:
        'برهان «الاستحالة التاريخية والاجتماعية للتحريف»:\nلو فرضنا جدلاً أن عثمان رضي الله عنه حذف شيئاً أو بدّل آية من القرآن، فماذا كان سيحدث في دولة شاسعة تضم عشرات الآلاف من حفظة القرآن من الصحابة؟ والأهم: بعد سنوات قليلة اندلعت الفتنة الكبرى وقُتِل عثمان رضي الله عنه، وتفرقت الأمة سياسياً إلى فرق متناحرة (خوارج، شيعة، أمويون). ومع ذلك أجمع كل هؤلاء الخصوم — الذين كفّر بعضهم بعضاً — على «نفس المصحف العثماني» حرفاً بحرف! فهل يُعقل أن يتفق أشد الخصوم على كتمان تحريف وقع في كتابهم المقدس لو كان حدث؟! هذا دليل تاريخي مستقل يصعب نقضه.',
      quranHadithEvidence:
        'أرسى القرآن مبدأ الجمع والحفظ الإلهي:\n- ﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾ [الحجر: ٩].\n- ﴿إِنَّا عَلَيْنَا جَمْعَهُ وَقُرْآنَهُ ۝ فَإِذَا قَرَأْنَاهُ فَاتَّبِعْ قُرْآنَهُ﴾ [القيامة: ١٧-١٨].\n- ﴿لَّا يَأْتِيهِ الْبَاطِلُ مِن بَيْنِ يَدَيْهِ وَلَا مِنْ خَلْفِهِ ۖ تَنزِيلٌ مِّنْ حَكِيمٍ حَمِيدٍ﴾ [فصلت: ٤٢].\nوروى البخاري في صحيحه شهادة زيد بن ثابت رضي الله عنه في منهجه الصارم: أنه كان يجمع القرآن من الرقاع والأكتاف وصدور الرجال ولا يقبل شيئاً إلا بشاهدين عدلين يشهدان أنه كُتب بين يدي رسول الله ﷺ. كما روى ابن أبي داود في «كتاب المصاحف» عن سويد بن غفلة قول علي بن أبي طالب رضي الله عنه (حين طعن البعض في صنيع عثمان): «والله ما فعل الذي فعل في المصاحف إلا عن ملأ منّا» أي بإجماع الصحابة ومشاورتهم!',
      scientificHistoricalEvidence:
        'أثبتت الفحوصات المخطوطية الحديثة — كمخطوطة برمنغهام (MS 1572a المؤرخة بالكربون المشع بين ٥٦٨ و٦٤٥م)، ومخطوطات صنعاء وتوبنغن (المؤرخة بين ٦٤٩ و٦٧٥م)، ومخطوطات طشقند وباريس — تطابقاً مذهلاً في البنية والنص والترتيب مع المصحف العثماني الذي نقرؤه اليوم. وهذه وثائق مادية ملموسة في متاحف أوروبية محايدة تقطع دابر دعوى التلاعب المتأخر بالنص.',
      counterObjections:
        'قد يعترض معترض: «لكن ابن مسعود اعترض أولاً على تكليف زيد بن ثابت بالنسخ!»\nوالجواب الموثق تاريخياً: لم يكن اعتراض ابن مسعود على «مضمون القرآن»، بل لأنه كان أقدم إسلاماً وأراد أن يشاركه الشرف أو يُعتمد مصحفه، وقد استقرّ الأمر في نهاية المطاف على اتفاق الجميع، بل إن القراءة المتواترة التي قرأ بها عاصم وحفص — وهي الأشهر في العالم الإسلامي اليوم! — تنتهي بالسند الصحيح إلى عبد الله بن مسعود نفسه رضي الله عنه وإلى علي وزيد وأبيّ معاً!',
      conclusion:
        'جمع القرآن زمن أبي بكر وتوحيد رسمه زمن عثمان كانا أعظم عملية توثيق نصي جماعي عرفته البشرية قبل عصر الطباعة. فبفضل الجمعين — الحفظ الشفهي المتواتر والرسم الكتابي الموحّد بإجماع الصحابة — بقي النص القرآني محفوظاً دون تحريف أو زيادة أو نقصان.',
    },
    references: [
      {
        id: 'ref-qu-1',
        title: 'الجامع الصحيح (صحيح البخاري — كتاب فضائل القرآن)',
        author: 'الإمام محمد بن إسماعيل البخاري',
        work: 'نصوص السنة النبوية الصحيحة',
        details: 'باب جمع القرآن وتفاصيل عمل زيد بن ثابت في خلافة أبي بكر وعثمان.',
        kind: 'primary',
      },
      {
        id: 'ref-qu-2',
        title: 'تاريخ النص القرآني منذ نزوله حتى الوقت الحاضر',
        author: 'د. محمد مصطفى الأعظمي',
        work: 'دراسة مقارنة مع نصوص العهدين',
        details: 'تفنيد أكاديمي موثق لفرضيات الاستشراق حول جمع عثمان ومخطوطات القرآن.',
        kind: 'secondary',
      },
      {
        id: 'ref-qu-3',
        title: 'الإتقان في علوم القرآن',
        author: 'جلال الدين السيوطي (ت ٩١١هـ)',
        work: 'التراث القرآني الكلاسيكي',
        details: 'النوع الثامن عشر في جمع القرآن وترتيبه وموافقة الصحابة لعثمان.',
        kind: 'primary',
      },
      {
        id: 'ref-qu-4',
        title: 'Birmingham Quran Manuscript (MS 1572a)',
        author: 'University of Birmingham',
        work: 'وثائق مخطوطية ومخبرية',
        details: 'تأريخ كربوني مبكر للرق القرآني يؤكد استقرار النص.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['quran-source-authorship', 'quran-qiraat-ahruf', 'jesus-and-revelation-comparative'],
    argumentTree: {
      id: 'qu-root',
      label: 'شبهة حرق المصاحف وتحريف القرآن',
      role: 'claim',
      summary: 'الزعم بأن توحيد عثمان للمصاحف أخفى نسخاً متناقضة وحرّف النص.',
      epistemicTag: 'philosophical_argument',
      details: 'اعتراض شائع في الجدل المسيحي والاستشراقي يتجاهل آلية التواتر والجمع.',
      children: [
        {
          id: 'qu-r1',
          label: 'الفرق بين الجمع والحفظ المسبق',
          role: 'response',
          summary: 'القرآن كان محفوظاً في صدور المئات ومكتوباً في حياة النبي ﷺ قبل جمع أبي بكر.',
          epistemicTag: 'established_fact',
          details: 'لجنة زيد بن ثابت اشترطت الكتابة والحفظ وشاهدين عدلين لكل آية.',
        },
        {
          id: 'qu-r2',
          label: 'إجماع الصحابة والفرق المتنازعة لاحقاً',
          role: 'evaluation',
          summary: 'رغم الفتنة الكبرى والانقسام السياسي، اتفقت الأمة كلها على المصحف العثماني ذاته.',
          epistemicTag: 'established_fact',
          details: 'يستحيل اجتماع الخصوم السياسيين والعقائديين على السكوت عن تحريف كتابهم.',
        },
        {
          id: 'qu-s1',
          label: 'شهادة المخطوطات المبكرة',
          role: 'source',
          summary: 'مخطوطات برمنغهام وتوبنغن وصنعاء تطابق النص العثماني المحفوظ اليوم.',
          epistemicTag: 'established_fact',
          details: 'تأريخ الكربون المشع يرجعها إلى النصف الأول من القرن الأول الهجري.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-qu-1',
        claim: 'وقوع تحريف أو حذف في القرآن خلال الجمع العثماني',
        supportingEvidence: ['أمر عثمان بإحراق الصحف الشخصية غير الرسمية'],
        counterArguments: ['إجماع الصحابة وشهادة علي بن أبي طالب', 'عدم استغلال أي فرقة متنازعة لدعوى التحريف', 'مطابقة المخطوطات الكربونية المبكرة'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الحرق كان لإلغاء الفروق الفردية والهوامش التفسيرية وصون المصحف الإمام المجمع عليه.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'qu-n1', label: 'شبهة جمع عثمان', type: 'doubt', summary: 'لماذا أُحرِقت المصاحف الشخصية؟', x: 50, y: 18 },
        { id: 'qu-n2', label: 'المصحف الإمام', type: 'response', summary: 'توحيد الرسم من الصحف البكرية.', x: 22, y: 48 },
        { id: 'qu-n3', label: 'التواتر والإجماع', type: 'response', summary: 'شهادة الآلاف واتفاق الفرق المتنازعة.', x: 78, y: 48 },
        { id: 'qu-n4', label: 'السيوطي والأعظمي', type: 'scholar', summary: 'توثيق مراحل الجمع والتدوين.', x: 34, y: 78 },
        { id: 'qu-n5', label: 'مخطوطة برمنغهام', type: 'source', summary: 'شاهد مادي من القرن الأول الهجري.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'qu-n1', to: 'qu-n2', relation: 'تفسيره' },
        { from: 'qu-n1', to: 'qu-n3', relation: 'ينقضه' },
        { from: 'qu-n2', to: 'qu-n4', relation: 'وثّقه' },
        { from: 'qu-n3', to: 'qu-n5', relation: 'تؤيده' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'quran-qiraat-ahruf',
    slug: 'quran-qiraat-ahruf',
    title: 'هل اختلاف القراءات القرآنية يعني وجود عدة نسخ قرآنية متناقضة؟',
    subtitle: 'بيان حقيقة الأحرف السبعة والقراءات العشر المتواترة وأنها تنوع في البيان لا تناقض في النص',
    topicId: 'quran-source',
    difficulty: 'متقدم',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الدراسات القرآنية',
    summary:
      'ردّ علمي موثّق على الجدل المثار حول وجود قراءات مختلفة مثل «حفص» و«ورش» و«قالون»، يوضح الفرق الجوهري بين «القراءة المتواترة المأذون بها من الوحي» وبين «التحريف النصي في المخطوطات».',
    epistemicHighlights: [
      {
        label: 'حقيقة علمية ولغوية',
        category: 'established_fact',
        statement: 'نحو ٩٥٪ من الفروق بين القراءات العشر المتواترة تتعلق بكيفية النطق (الإمالة، المد، التفخيم، الإدغام) ولا تغيّر حرفاً أو معنى.',
      },
      {
        label: 'قاعدة أصولية حاسمة',
        category: 'scholarly_interpretation',
        statement: 'القراءات التي تتضمن فروقاً لفظية (مثل «ملك يوم الدين» و«مالك يوم الدين») كلها متواترة عن النبي ﷺ وتُعدّ «اختلاف تنوّع وتكامل» يثري المعنى ولا يناقضه.',
      },
    ],
    sections: {
      introduction:
        'يُطرح في القنوات التبشيرية والملحدة سؤال يربك غير المتخصصين: «تقولون إن هناك قرآناً واحداً لم يتغير فيه حرف، ثم نقرأ في كتبكم أن هناك حفصاً وورشاً وقالون والدوري وقراءات عشر أو أربع عشرة، فهل لديكم أكثر من قرآن؟»',
      disputePoint:
        'الفارق الدقيق بين «التعدد التحريفي» (الذي ينشأ من أخطاء النسّاخ وتغيير العقيدة عبر القرون) وبين «التعدد الإلهي الموحى به» (الذي أذن الله به تيسيراً على قبائل العرب وإثراءً للمعاني القرآنية، ونُقل إلينا بالسند المتصل إلى النبي ﷺ).',
      strongestObjection:
        'يعرض المنتقدون أمثلة مثل: «ملك يوم الدين / مالك يوم الدين»، «يكذبون / يُكذِّبون»، «نُنشزها / نُنشرها»، «وامسحوا برؤوسكم وأرجلَكم / وأرجلِكم»، زاعمين أن هذا دليل على تطور النص وارتباك القرّاء بسبب خلو المصاحف الأولى من النقط والتشكيل.',
      historicalBackground:
        'من المقطوع به تاريخياً عند المحدثين والفقهاء أن القراءات لم تنشأ عن «تصحيف» بسبب غياب النقط؛ لأن العرب والمسلمين اعتمدوا على **التلقي الشفهي المباشر بالمشافهة** من أستاذ لشيخه إلى الصحابي إلى النبي ﷺ قبل وجود المصحف المنقط أصلاً! وقد ورد في الصحيحين أن النبي ﷺ أقرّ عمر بن الخطاب وهشام بن حكيم عندما اختلفا في كيفية قراءة سورة الفرقان، وقال: «هكذا أُنزِلت، وهكذا أُنزِلت، إن هذا القرآن أُنزل على سبعة أحرف فاقرءوا ما تيسر منه».',
      assumptionsAnalysis:
        'يفترض المعترض أن كل اختلاف في الرواية هو «خطأ»، متجاهلاً:\n١. أن التلقي السماعي كان هو الأصل لا القراءة من الكتاب.\n٢. أن شرط قبول أي قراءة متواترة عند علماء الأمة (كما حرر ابن الجزري) هو ثلاثة أركان صارمة: صحة السند بالتواتر إلى النبي ﷺ، وموافقة رسم المصحف العثماني ولو احتمالاً، وموافقة وجه من وجوه العربية.',
      logicalAnalysis:
        '١. مبدأ التكامل لا التناقض: لو تأملت أي فرق متواتر، ستجده **يضيف معنى صحيحاً مكافئاً ومكملاً للآخر** كأنه آيتان في آية واحدة! ففي «ملك يوم الدين» و«مالك يوم الدين»، الله تعالى هو «الملك» صاحب السلطان والسيادة، وهو «المالك» المتصرف في يوم الحساب. وفي «يكذِبون» و«يُكذِّبون»، المنافقون يجمعون بين الكذب في ألسنتهم والتكذيب للحق في قلوبهم! فلا يوجد أي تعارض عقائدي أو تشريعي أو تاريخي واحد بين القراءات العشر.\n٢. مقارنة بين القراءات وتحريف النسّاخ: القراءات القرآنية محفوظة بأسماء رواتها وأسانيدها ومُجمَع عليها من قِبل كل علماء الإسلام، وليست فجوات أو فقرات مقحمة لاحقاً لا يُعرف كاتبها.',
      quranHadithEvidence:
        'يؤصل هذا المعنى حديث الصحيحين: «إِنَّ هَذَا الْقُرْآنَ أُنْزِلَ عَلَى سَبْعَةِ أَحْرُفٍ، فَاقْرَءُوا مَا تَيَسَّرَ مِنْهُ»، وقوله تعالى: ﴿إِنَّا أَنزَلْنَاهُ قُرْآنًا عَرَبِيًّا لَّعَلَّكُمْ تَعْقِلُونَ﴾ [يوسف: ٢].\nوقد أوضح الإمام أبو بكر بن مجاهد والإمام ابن الجزري في «النشر في القراءات العشر» أن هذه القراءات هي «اختلاف تنوع وتغاير لا اختلاف تضاد وتناقض»، وأن تيسير القراءة بلهجات العرب كان رحمةً لأمة أمية ذات ألسنة متعددة.',
      scientificHistoricalEvidence:
        'تُبيّن اللسانيات التاريخية أن اللهجات العربية القديمة (قريش، تميم، هذيل، طيئ) كانت متباينة في الإمالة والهمز والإدغام والتثقيل، مما يجعل ظاهرة القراءات منسجمة تماماً مع التاريخ اللغوي للجزيرة العربية في القرن السابع الميلادي، ومع بقاء الرسم العثماني الواحد محتملاً لتلك الأوجه المتواترة.',
      counterObjections:
        'قد يعترض معترض: «ولكن ماذا عن مثال (وأرجلَكم / وأرجلِكم)؟ ألا يغيّر حكماً فقهياً بين الغسل والمسح؟»\nوالجواب: هذا المثال نفسه يبرز إعجاز القراءتين في الفقه الإسلامي! فقراءة النصب («وأرجلَكم») عطفاً على «وجوهكم وأيديكم» تدل على غسل الرجلين في الوضوء المكشوف، وقراءة الجر («وأرجلِكم») تدل عند جمهور الفقهاء على مسح الخفّين أو الجوارب، فلا تناقض بينهما بل هما تشريعان متكاملان ثابتان في السنة الصحيحة!',
      conclusion:
        'القراءات القرآنية العشر المتواترة ليست «نسخاً متعارضة للقرآن»، بل هي «قرآن واحد» متعدد الأوجه البيانية نُقل بالتواتر الشفهي المتصل، يكشف كل وجهٍ فيه بُعداً لغوياً أو فقهياً يزيد النص ثراءً وإعجازاً فوق إعجاز.',
    },
    references: [
      {
        id: 'ref-qr-1',
        title: 'النشر في القراءات العشر',
        author: 'شمس الدين ابن الجزري (ت ٨٣٣هـ)',
        work: 'علم القراءات والتجويد',
        details: 'تأسيس أركان القراءة الصحيحة المتواترة وتوثيق أسانيد القراء العشرة.',
        kind: 'primary',
      },
      {
        id: 'ref-qr-2',
        title: 'الجامع الصحيح (صحيح البخاري وصحيح مسلم)',
        author: 'الإمام البخاري والإمام مسلم',
        work: 'نصوص السنة الصحيحة',
        details: 'حديث إنزال القرآن على سبعة أحرف وقصة عمر مع هشام بن حكيم.',
        kind: 'primary',
      },
      {
        id: 'ref-qr-3',
        title: 'البرهان في علوم القرآن',
        author: 'بدر الدين الزركشي (ت ٧٩٤هـ)',
        work: 'علوم القرآن الكلاسيكية',
        details: 'تحرير معنى اختلاف التنوع مقابل اختلاف التضاد في القراءات.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['quran-preservation-collection-uthman', 'quran-source-authorship', 'quran-alleged-contradictions'],
    argumentTree: {
      id: 'qr-root',
      label: 'شبهة تعدد القراءات والأحرف السبعة',
      role: 'claim',
      summary: 'هل اختلاف حفص وورش يعني وجود عدة نسخ متناقضة من القرآن؟',
      epistemicTag: 'philosophical_argument',
      details: 'محاولة خلط القراءة الشفهية الموحاة بأخطاء النسّاخ البشريين.',
      children: [
        {
          id: 'qr-r1',
          label: 'أصل التلقي الشفهي المتواتر',
          role: 'response',
          summary: 'القراءات مأخوذة بالسند المتصل من النبي ﷺ لا من خطأ في قراءة مصحف بلا نقط.',
          epistemicTag: 'established_fact',
          details: 'حديث «أُنزل على سبعة أحرف» ثابت في الصحيحين.',
        },
        {
          id: 'qr-r2',
          label: 'اختلاف تنوع وتكامل لا تناقض',
          role: 'response',
          summary: '«ملك/مالك» و«يكذبون/يُكذِّبون» يضيفان معنيين صحيحين متكاملين.',
          epistemicTag: 'scholarly_interpretation',
          details: 'ابن الجزري والزركشي أثبتا خلو القراءات المتواترة من أي تضاد عقائدي.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-qr-1',
        claim: 'القول بأن القراءات المتواترة تمثل تحريفاً أو تناقضاً في القرآن',
        supportingEvidence: ['وجود فروق لفظية محدودة بين روايات مثل حفص وورش'],
        counterArguments: ['الأسانيد المتواترة المتصلة للنبي ﷺ', 'غالبية الفروق صوتية/لهجية', 'تكامل المعاني في الفروق اللفظية دون تناقض'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'القراءات العشر المتواترة من أدق ما حفظه علم الأسانيد الشفهي في التاريخ الإنساني.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'qr-n1', label: 'تعدد القراءات', type: 'doubt', summary: 'هل توجد عدة نسخ من القرآن؟', x: 50, y: 18 },
        { id: 'qr-n2', label: 'الأحرف السبعة', type: 'response', summary: 'رخصة إلهية وتيسير نبوي.', x: 20, y: 48 },
        { id: 'qr-n3', label: 'اختلاف تنوع', type: 'response', summary: 'تكامل المعاني لا تناقضها.', x: 80, y: 48 },
        { id: 'qr-n4', label: 'ابن الجزري', type: 'scholar', summary: 'تحرير أركان القراءة الصحيحة.', x: 34, y: 78 },
        { id: 'qr-n5', label: 'الصحيحان', type: 'source', summary: 'حديث عمر وهشام بن حكيم.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'qr-n1', to: 'qr-n2', relation: 'يُفهم بـ' },
        { from: 'qr-n1', to: 'qr-n3', relation: 'حقيقته' },
        { from: 'qr-n2', to: 'qr-n5', relation: 'وثّقه' },
        { from: 'qr-n3', to: 'qr-n4', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'quran-alleged-contradictions',
    slug: 'quran-alleged-contradictions',
    title: 'هل توجد تناقضات داخلية في القرآن الكريم؟',
    subtitle: 'منهجية «دفع إيهام الاضطراب» وتفكيك أشهر التناقضات المزعومة وفق ابن قتيبة والشنقيطي والطبري',
    topicId: 'quran-source',
    difficulty: 'متوسط',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الدراسات القرآنية',
    summary:
      'يفحص هذا البحث أشهر الشبهات التي يسوقها الملحدون والنصارى كأمثلة على التناقض القرآني (أيام الخلق الستة أم الثمانية، من أول المسلمين، الشفاعة يوم القيامة، الإكراه في الدين) ويحسمها بقواعد اللغة والسياق.',
    epistemicHighlights: [
      {
        label: 'قاعدة منطقية صارمة',
        category: 'established_fact',
        statement: 'لا يتحقق «التناقض المنطقي» إلا إذا اتحد الموضوع والزمان والحال والجهة؛ فإن اختلفت الجهة أو المرحلة الزمنية ارتفع التناقض تماماً.',
      },
      {
        label: 'إرث علمي عريق',
        category: 'scholarly_interpretation',
        statement: 'ألّف علماء الإسلام منذ القرن الثالث الهجري كتباً متخصصة في «مشكل القرآن» و«دفع إيهام الاضطراب»، وفكّكوا كل شبهة لفظية أو سياقية بأدلة العربية والسياق.',
      },
    ],
    sections: {
      introduction:
        'أطلق القرآن الكريم نفسه معياراً منطقياً جريئاً لاختبار صدقه: ﴿أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا﴾ [النساء: ٨٢]. ومن ثمّ، دأب الملحدون والنصارى والمشككون على تجميع قوائم لآيات يبدو عند قراءتها السريعة والمجتزأة أنها متعارضة.',
      disputePoint:
        'هل ما يُعرض على أنه «تناقض» هو تناقض حقيقي لا يمكن الجمع فيه بين الآيتين (بأن تنفي إحداهما ما تثبته الأخرى من نفس الجهة والزمان)، أم هو سوء فهم لاختلاف السياق الزمني أو الدلالة المجازية أو تعدد المراحل؟',
      strongestObjection:
        'أشهر أربعة أمثلة يرددها المشككون:\n١. مدة الخلق: في عدة آيات خُلقت السماوات والأرض في «ستة أيام»، بينما في سورة فصلت (٩-١٢) يجمع البعض (٢ + ٤ + ٢ = ٨ أيام)!\n٢. «أول المسلمين»: يقول القرآن على لسان موسى «وأنا أول المؤمنين»، وعلى لسان محمد ﷺ «وأُمرت لأن أكون أول المسلمين»، بينما ذُكر أن إبراهيم كان مسلماً قبلهما!\n٣. الشفاعة يوم القيامة: آية تقول «لا شفاعة»، وآيات أخرى تثبت الشفاعة!\n٤. حرية الدين: «لا إكراه في الدين» مقابل آيات القتال في سورة التوبة!',
      historicalBackground:
        'لم يتجاهل العلماء المسلمون هذه الإشكالات، بل كانت موضع درس مبكر جداً؛ فقد ألّف ابن قتيبة الدينوري (ت ٢٧٦هـ) كتابه «تأويل مشكل القرآن»، وألّف الخطيب الإسكافي «درة التنزيل وغرة التأويل»، وصولاً إلى العلامة محمد الأمين الشنقيطي (ت ١٣٩٣هـ) في موسوعته الفريدة «دفع إيهام الاضطراب عن آيات الكتاب».',
      assumptionsAnalysis:
        'تنبع أغلب قوائم التناقض المزعوم من ثلاثة أخطاء:\n١. اقتطاع الآية الواحدة من جملتها أو سياق السورة (الانتقاء المبتور).\n٢. التعامل مع الألفاظ العربية دون علم بفروق الاستعمال (مثل معنى «أول» في كل أمة وزمان، ومعنى «في» بمعنى «مع» أو التداخل الحسابي في العربية).\n٣. تجاهل شروط المنطق الكلاسيكي للتناقض (اتحاد الزمان والمكان والجهة والمحل).',
      logicalAnalysis:
        'تفكيك الأمثلة الأربعة بأدق بيان:\n١. **أيام الخلق (فصلت ٩-١٢):** لو قرأت النص العربي بدقة لوجدت أنه لم يجمع ٤ أيام فوق يومين! قال تعالى: خلق الأرض في **يومين**، ثم «جعل فيها رواسي من فوقها وبارك فيها وقدّر فيها أقواتها **في أربعة أيام سواءً للسائلين**» — أي المجموع **مع اليومين الأولين** أربعة أيام (مثل قولك: سافرت من القاهرة للإسكندرية في ساعتين، وللأسكندرية ومطروح في أربع ساعات = المجموع ٤ لا ٦!). ثم السماوات في **يومين**. المجموع: ٤ + ٢ = **٦ أيام** متطابقة تماماً!\n٢. **أول المسلمين:** كل نبي هو «أول المسلمين» **في زمانه وأمته**؛ فإبراهيم أول في عصره، وموسى أول من آمن بالتجديد التوراتي، ومحمد ﷺ أول من امتثل لهذه الشريعة الخاتمة بين قومه.\n٣. **نفي الشفاعة وإثباتها:** لا تناقض لأن القرآن ينفي **الشفاعة الشركية** التي يظن فيها المشركون أن الأصنام أو الوسطاء يشفعون قسراً بغير إذن الله، ويثبت **الشفاعة التوحيدية** المقيّدة بشرطين: إذن الله للشافع، ورضاه عن المشفوع له (﴿مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ﴾).\n٤. **«لا إكراه في الدين» وآيات القتال:** آية البقرة: ٢٥٦ قاعدة حاكمة في **حرية الاعتقاد** (لا يُكره إنسان على دخول الإسلام)، بينما آيات القتال في سورة التوبة نزلت في سياق **حرب عسكرية ونقض عهود سياسية** مع قبائل محاربة، بدليل أن الآية الرابعة مباشرة تستثني المعاهدين، والآية السادسة تأمر بإجارة المشرك المستجير وتأمينه!',
      quranHadithEvidence:
        'يضع القرآن القاعدة المنهجية الجامعة في ردّ المتشابه إلى المحكم:\n﴿هُوَ الَّذِي أَنزَلَ عَلَيْكَ الْكِتَابَ مِنْهُ آيَاتٌ مُّحْكَمَاتٌ هُنَّ أُمُّ الْكِتَابِ وَأُخَرُ مُتَشَابِهَاتٌ﴾ [آل عمران: ٧].\nوقوله سبحانه: ﴿أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا﴾ [النساء: ٨٢].\nويشرح الإمام ابن قتيبة في «تأويل مشكل القرآن» أن من يتقن لسان العرب وطرائقها في التعبير والاختصار والتخصيص والتقييد تتلاشى أمامه كل إيهامات التعارض وتنقلب إلى دلائل إحكام وبلاغة.',
      scientificHistoricalEvidence:
        'لو نظرنا بأمانة تاريخية إلى نص نزل مفرّقاً ومرتبطاً بوقائع متفرقة على مدار **٢٣ عاماً** في بيئة شفاهية ثم جُمع بين دفتي كتاب، فإن بقاءه خالياً من التناقض المنهجي في عقيدته وأصوله وأحكامه — بخلاف التطور والتحوّل المألوف في كتابات البشر عبر ربع قرن — يمثل قرينة قوية لصالح وحدانية مصدره الإلهي.',
      counterObjections:
        'قد يقول مشكك: «ولماذا لا يكون التعبير مباشراً بحيث لا يحتاج لأي تأويل أصلاً؟»\nوالجواب: القرآن نزل بلغة عربية حية بالغة الإيجاز والجمال، وكل لغة بشرية رفيعة (حتى في القانون والأدب والتاريخ) تستخدم التقييد والتخصيص والسياق. فطلب إلغاء قواعد اللغة والسياق عند قراءة القرآن وحده هو ازدواجية معايير غير منهجية!',
      conclusion:
        'عند تطبيق قواعد المنطق وأساليب اللغة العربية ومراجعة السياق الكامل لكل آية، تتلاشى التناقضات المزعومة في القرآن الكريم تماماً، ويتأكد صمود التحدي القرآني المعلن في سورة النساء (٨٢) عبر أربعة عشر قرناً.',
    },
    references: [
      {
        id: 'ref-ac-1',
        title: 'دفع إيهام الاضطراب عن آيات الكتاب',
        author: 'محمد الأمين الشنقيطي (ت ١٣٩٣هـ)',
        work: 'التفسير وأصول الفهم القرآني',
        details: 'موسوعة تطبيقية تعالج مئات الآيات التي يُتوهم فيها التعارض وتجمع بينها بدقة.',
        kind: 'secondary',
      },
      {
        id: 'ref-ac-2',
        title: 'تأويل مشكل القرآن',
        author: 'ابن قتيبة الدينوري (ت ٢٧٦هـ)',
        work: 'التراث الإسلامي الكلاسيكي',
        details: 'أقدم كتاب متخصص في تفنيد الطعون في نظم القرآن ومشكله.',
        kind: 'primary',
      },
      {
        id: 'ref-ac-3',
        title: 'درء تعارض العقل والنقل',
        author: 'ابن تيمية (ت ٧٢٨هـ)',
        work: 'العقيدة والمنطق الإسلامي',
        details: 'ضبط قواعد التعارض المنهجي بين النصوص والأدلة العقلية.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['quran-qiraat-ahruf', 'quran-abrogation-and-challenge', 'quran-scientific-errors-claims'],
    argumentTree: {
      id: 'ac-root',
      label: 'شبهة التناقضات الداخلية في القرآن',
      role: 'claim',
      summary: 'الزعم بوجود تعارضات مثل ٦/٨ أيام، الشفاعة، أول المسلمين، الإكراه والقتال.',
      epistemicTag: 'philosophical_argument',
      details: 'يستند الاعتراض غالباً إلى قراءة مبتورة تخلو من اعتبار اللغة والسياق.',
      children: [
        {
          id: 'ac-r1',
          label: 'تفكيك حساب أيام الخلق (فصلت ٩-١٢)',
          role: 'response',
          summary: 'أربعة أيام «بما فيها» اليومان الأولان + يومان للسماوات = ٦ أيام.',
          epistemicTag: 'established_fact',
          details: 'تفسير الطبري وابن كثير والشنقيطي يؤكد عدم الجمع المكرر.',
        },
        {
          id: 'ac-r2',
          label: 'التقييد والجهة في الشفاعة وأول المسلمين',
          role: 'response',
          summary: 'الشفاعة المنفية شركية والمثبتة بإذن الله؛ والأولية نسبية لكل أمة وعصر.',
          epistemicTag: 'scholarly_interpretation',
          details: 'اختلاف الجهة والحال يرفع التناقض المنطقي تماماً.',
        },
        {
          id: 'ac-r3',
          label: 'السياق العسكري مقابل حرية الاعتقاد',
          role: 'evaluation',
          summary: 'لا إكراه في الدين قاعدة اعتقادية؛ وآيات السيف خاصة بالمحاربين الناقضين للعهود.',
          epistemicTag: 'established_fact',
          details: 'سياق سورة التوبة (الآيات ٤ و٦) يستثني المعاهدين ويأمر بإجارة المستجير.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ac-1',
        claim: 'وجود تناقض منطقي حقيقي لا يقبل الجمع في القرآن',
        supportingEvidence: ['ظاهر القراءة السطحية لبعض الآيات المنتزعة من سياقها'],
        counterArguments: ['دلالات اللسان العربي والتضمين الحسابي', 'قاعدة اتحاد الجهة والمحل في المنطق', 'السياق التاريخي والتشريعي الصريح'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'أمثلة التناقض الشائعة تجاب بأدق قواعد اللغة والسياق دون تكلف أو ليّ لأعناق النصوص.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ac-n1', label: 'تناقضات مزعومة', type: 'doubt', summary: 'أيام الخلق، الشفاعة، أول المسلمين.', x: 50, y: 18 },
        { id: 'ac-n2', label: 'قراءة مبتورة', type: 'argument', summary: 'إهمال السياق ولسان العرب.', x: 20, y: 48 },
        { id: 'ac-n3', label: 'الجمع والتدبر', type: 'response', summary: 'اتحاد الجهة وبيان التقييد والتخصيص.', x: 80, y: 48 },
        { id: 'ac-n4', label: 'ابن قتيبة والشنقيطي', type: 'scholar', summary: 'تأويل مشكل القرآن ودفع الإيهام.', x: 34, y: 78 },
        { id: 'ac-n5', label: 'النساء ٨٢', type: 'source', summary: 'التحدي القرآني بعدم الاختلاف.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ac-n1', to: 'ac-n2', relation: 'تنشأ من' },
        { from: 'ac-n1', to: 'ac-n3', relation: 'يفندها' },
        { from: 'ac-n3', to: 'ac-n4', relation: 'فصّله' },
        { from: 'ac-n3', to: 'ac-n5', relation: 'يقرره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'quran-scientific-errors-claims',
    slug: 'quran-scientific-errors-claims',
    title: 'هل يحتوي القرآن على أخطاء علمية في الكون والأرض والأجنة؟',
    subtitle: 'ضوابط التفسير اللغوي والعلمي في التعامل مع «عين حمئة» و«سطح الأرض» و«الصلب والترائب» والأجنة',
    topicId: 'quran-source',
    difficulty: 'متقدم',
    readingTimeMinutes: 14,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العلم والدراسات القرآنية',
    summary:
      'تحليل منهجي رصين للتمييز بين «التعبير المشهدي البليغ في لغة العرب» وبين «الدعاوى الفلكية أو البيولوجية»، مع ردّ مقنع وموثق على أشهر ما يُوصف بالأخطاء العلمية في القرآن.',
    epistemicHighlights: [
      {
        label: 'ضابط منهجي إسلامي',
        category: 'scholarly_interpretation',
        statement: 'القرآن كتاب هداية وبلاغة وليس معجماً في الفيزياء النظرية؛ ولذلك يخاطب الإنسان بلغة المشاهدة الحسية المألوفة دون أن يناقض أي حقيقة علمية قطعية.',
      },
      {
        label: 'حقيقة بلاغية ولغوية',
        category: 'established_fact',
        statement: 'لا يزال العلماء ووكالات الفضاء اليوم يقولون: «شروق الشمس» و«غروب الشمس» مع علمهم بدوران الأرض! فالوصف البصري لا يُعدّ خطأً علمياً إلا عند التعسف في التأويل.',
      },
    ],
    sections: {
      introduction:
        'يُكثر الملحدون والمشككون من طرح قائمة مكررة يصفونها بـ«الأخطاء العلمية في القرآن» — رداً على تيار المبالغة في الإعجاز العلمي — ومن أبرزها: غروب الشمس في عين حمئة، وصف الأرض بأنها «سُطحت» أو «فراش»، خروج الماء من بين الصلب والترائب، ومراحل تكوين الجنين.',
      disputePoint:
        'هل يقرر القرآن فعلاً نظريات علمية خاطئة عن شكل الأرض ومسار الشمس وتشريح الإنسان، أم أن الناقد يقتطع تعبيرات أدبية ولغوية مألوفة (تُصفّ المشهد كما يراه الناظر) ويُحمّلها ما لا تحتمله اللغة ولا قصد القرآن؟',
      strongestObjection:
        'يحتج المشككون بالآيات التالية:\n١. سورة الكهف: ٨٦: ﴿حَتَّىٰ إِذَا بَلَغَ مَغْرِبَ الشَّمْسِ وَجَدَهَا تَغْرُبُ فِي عَيْنٍ حَمِئَةٍ﴾ زاعمين أنها تقول إن الشمس تسقط في بركة طين!\n٢. سورة الغاشية: ٢٠: ﴿وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ﴾ بدعوى أنها تصف الأرض بالمسطّحة لا الكروية!\n٣. سورة الطارق: ٦-٧: ﴿خُلِقَ مِن مَّاءٍ دَافِقٍ ۝ يَخْرُجُ مِن بَيْنِ الصُّلْبِ وَالتَّرَائِبِ﴾ بدعوى أن المني لا يُفرز من الصدر والظهر!\n٤. سورة المؤمنون: ١٤: ذكر العظام قبل كسوتها لحماً بدعوى أن الغضروف والعضلات يتكونان بالتوازي.',
      historicalBackground:
        'الطريف تاريخياً أن كبار المفسرين والعلماء المسلمين القدامى — أمثال الإمام الفخر الرازي وابن تيمية وابن حزم والبيروني — **أثبتوا كروية الأرض** بنص القرآن وإجماع الفلكيين قبل أن تُكتشف في أوروبا بمئات السنين، ولم يفهم أحدٌ منهم آية «عين حمئة» بمعنى سقوط نجم الشمس حرفياً داخل بركة ماء! مما يبرهن أن هذه «الأخطاء المزعومة» هي فهم سطحي متأخر لا يتوافق مع تراث التفسير نفسه.',
      assumptionsAnalysis:
        'يقوم اعتراض المشككين على فرضية «الحرفية الميكانيكية»:\nأي التعامل مع كل تشبيه أو وصف مشهدي للراوي («وَجَدَها» أي في رأي عينه!) كما لو كان تقريراً مخبرياً في مجلة فيزياء! مع أن الإنسان المعاصر نفسه يستعمل عبارات «تغيب الشمس في البحر» و«سطح الأرض» دون أن يخطر ببال عاقل أنه يجهل كروية الأرض.',
      logicalAnalysis:
        'الردّ المحكم على كل آية من مصادر اللغة والتفسير:\n١. **«وجدها تغرب في عين حمئة» (الكهف: ٨٦):** نصت الآية على لفظ **«وَجَدَهَا»** أي **في رأي عينه ومشهده البصري**! وقد نص على ذلك الإمام الطبري والفخر الرازي وابن كثير قبل قرون (قال الرازي: إنه وصل إلى آخر العمارة فرأى في ظاهر النظر كأن الشمس تغرب في عين ماء داكنة، كما يرى راكب البحر الشمس تغوص في البحر).\n٢. **«سُطِحَت» وكروية الأرض:** الأرض رغم كرويتها الكلية، فإنها ضخمة جداً لدرجة أن ظاهرها **مُبسوط ومسطّح لناظري البشر وساكنيها** ليتيسر العيش والمشي والبناء عليها (قال الفخر الرازي في تفسيره: الكرة الكبيرة جداً يكون كل جزء منها مسطحاً للعين!). بل جمع القرآن ذلك مع لفظ «يُكَوِّرُ الليل على النهار» (والتكوير هو لفُّ الشيء على جسم كروي!) و«دحاها» (ومعناها البسط والمد والتهيئة).\n٣. **«يخرج من بين الصلب والترائب» (الطارق: ٧):** ينبغي التنبه أولاً إلى احتمالات التفسير اللغوي والعلمي عند المحققين: (أ) أن المقصود **الإنسان المخلوق** نفسه لا الماء وحده (أي: «يخرج هو من بين صلب أبيه وترائب أمه» كما في قول الطبري وغيره من السلف)، (ب) أو منطقة نشوء وتكوّن **الخصيتين والمبيضين** جنينياً! ففي علم الأجنة الحديث، تتكون الغدد التناسلية الأولية للذكر والأنثى فعلاً في المنطقة الواقعة بين العمود الفقري (الصلب) والضلوع السفلية/الصدر (الترائب)، وتستمر ترويتها الدموية وعصبها (الشريان الخصوي والمبيضي) من تلك المنطقة العلوية تحديداً!\n٤. **مراحل الجنين (المؤمنون: ١٤):** تصف الآية التمايز الظاهري لنشوء «الهيكل العظمي/الغضروفي الصلب» أولاً، ثم إحاطته وتغطيته بالأنسجة العضلية («اللحم»)، وهو ما يتوافق مع ترتيب التمايز والتخلق المبكر للخلايا العظمية والغضروفية في محور الجنين قبل اكتمال الكسوة العضلية الظاهرة.',
      quranHadithEvidence:
        'يجمع القرآن بين الإعجاز البياني وعدم مصادمة الحقائق الكونية:\n- ﴿حَتَّىٰ إِذَا بَلَغَ مَغْرِبَ الشَّمْسِ وَجَدَهَا تَغْرُبُ فِي عَيْنٍ حَمِئَةٍ﴾ [الكهف: ٨٦].\n- ﴿وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ﴾ [الغاشية: ٢٠].\n- ﴿يَخْلُقُكُمْ فِي بُطُونِ أُمَّهَاتِكُمْ خَلْقًا مِّن بَعْدِ خَلْقٍ فِي ظُلُمَاتٍ ثَلَاثٍ﴾ [الزمر: ٦].\n- ويقول الإمام الطاهر بن عاشور في «التحرير والتنوير»: إن القرآن يعبر بالألفاظ التي تلتقي عندها أفهام العرب الأوائل والمثقفين المتأخرين، دون مصادمة ما يكشفه العلم اليقيني.',
      scientificHistoricalEvidence:
        'ثبت في علم الأجنة التطوري الحديث أن الخصية والمبيض ينشآن أولاً من «النتوء التناسلي» (Gonadal Ridge) المحاذي للمنطقة القطنية والظهرية بين الصلب والترائب قبل نزولهما، ولا يزال الشريان الخصوي ينبع مباشرة من الشريان الأبهر أسفل الصدر لا من الحوض، مما يجعل الإشارة القرآنية دقيقة حتى عند القراءة التشريحية الجنينية.',
      counterObjections:
        'قد يعترض معترض: «ألا يعني ذلك أنكم تؤولون القرآن ليتوافق مع العلم الحديث؟»\nوالجواب بأمانة علمية: لا! لأن تفسير «وجدها» بمعنى «في رأي العين» وتفسير «سطحت» مع «إثبات كروية الأرض» ذكرهما **المفسرون القدامى** (كالرازي وابن تيمية وابن حزم) قبل الفلك الحديث بقرون، ولم نحتج لإعادة اختراع اللغة! كما نؤكد في المقابل عدم التسرع في تحميل الآيات نظريات علمية ظنية قد تتغير لاحقاً.',
      conclusion:
        'ليس في القرآن الكريم خطأ علمي واحد ثابت؛ فالأمثلة المتداولة إما أوصاف مشهدية بليغة من صميم لسان العرب (يفهمها كل من يقرأ بموضوعية) أو إشارات دقيقة تتوافق مع المشاهدة العلمية عند تحرير دلالة الألفاظ بعيداً عن التكلّف في الإثبات أو التجنّي في النقد.',
    },
    references: [
      {
        id: 'ref-se-1',
        title: 'مفاتيح الغيب (التفسير الكبير)',
        author: 'فخر الدين الرازي (ت ٦٠٦هـ)',
        work: 'التفسير الكلاسيكي',
        details: 'تقرير معنى «وجدها» في آية الكهف، والتوفيق الصريح بين كروية الأرض وتسطيحها للناظرين.',
        kind: 'primary',
      },
      {
        id: 'ref-se-2',
        title: 'مجموع الفتاوى (المجلد ٢٥)',
        author: 'ابن تيمية (ت ٧٢٨هـ)',
        work: 'العقيدة والفقه',
        details: 'نقل إجماع علماء المسلمين على كروية السماوات والأرض.',
        kind: 'primary',
      },
      {
        id: 'ref-se-3',
        title: 'التحرير والتنوير',
        author: 'محمد الطاهر بن عاشور (ت ١٩٧٣م)',
        work: 'التفسير المقاصدي والبياني',
        details: 'قواعد التعامل مع الإشارات الكونية في القرآن بعيداً عن التكلف.',
        kind: 'secondary',
      },
      {
        id: 'ref-se-4',
        title: 'جامع البيان عن تأويل آي القرآن',
        author: 'محمد بن جرير الطبري (ت ٣١٠هـ)',
        work: 'أمهات التفسير',
        details: 'أقوال السلف في «عين حمئة» و«الصلب والترائب».',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['evolution-and-islamic-creation', 'quran-alleged-contradictions', 'science-replaces-god'],
    argumentTree: {
      id: 'se-root',
      label: 'شبهة الأخطاء العلمية في القرآن',
      role: 'claim',
      summary: 'ادعاء وجود مخالفات فلكية وتشريحية في «عين حمئة» و«سطحت» و«الصلب والترائب».',
      epistemicTag: 'philosophical_argument',
      details: 'يستند إلى قراءة حرفية تتجاهل البلاغة العربية والتفاسير الكلاسيكية.',
      children: [
        {
          id: 'se-r1',
          label: '«وجدها تغرب في عين حمئة»',
          role: 'response',
          summary: 'صريح لفظ «وجدها» يصف الرؤية البصرية للناظر لا سقوط النجم حرفياً.',
          epistemicTag: 'established_fact',
          details: 'ذكر الرازي والطبري وابن كثير ذلك قبل قرون.',
        },
        {
          id: 'se-r2',
          label: 'كروية الأرض ومعنى «سطحت»',
          role: 'response',
          summary: 'أجمع علماء الإسلام القدامى على كرويتها، والتسطيح ظاهر للناظرين لرحابتها.',
          epistemicTag: 'established_fact',
          details: 'نقل ابن تيمية وابن حزم إجماع العلماء على كروية الأرض.',
        },
        {
          id: 'se-r3',
          label: 'الصلب والترائب ومراحل الجنين',
          role: 'evaluation',
          summary: 'يوافق المنشأ الجنيني للغدد التناسلية أو خروج الإنسان من بين الأبوين دون تناقض.',
          epistemicTag: 'scholarly_interpretation',
          details: 'تفسير السلف والطبري وتوافق الشريان الخصوي/المبيضي مع المنطقة العلوية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-se-1',
        claim: 'القول بوجود خطأ علمي قطعي في نصوص القرآن الكريم',
        supportingEvidence: ['حمل الألفاظ المشهدية والبلاغية على المعنى المخبري الحرفي'],
        counterArguments: ['دلالة «وجدها» الصريحة في لغة العرب', 'إجماع العلماء القدامى على كروية الأرض', 'قواعد البيان القرآني عند ابن عاشور والرازي'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'مع عدم التكلف في تحميل الآيات نظريات ظنية، لا يثبت فيها أي تعارض مع الحقائق اليقينية.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'se-n1', label: 'أخطاء علمية مزعومة', type: 'doubt', summary: 'عين حمئة، سطح الأرض، الأجنة.', x: 50, y: 18 },
        { id: 'se-n2', label: 'حرفية قاصرة', type: 'argument', summary: 'إهمال لغة المشاهد الحسية.', x: 20, y: 48 },
        { id: 'se-n3', label: 'البيان العربي والسلف', type: 'response', summary: 'إقرار الكروية وتفسير «وجدها».', x: 80, y: 48 },
        { id: 'se-n4', label: 'الرازي وابن تيمية', type: 'scholar', summary: 'إجماع المسلمين على كروية الأرض.', x: 34, y: 78 },
        { id: 'se-n5', label: 'ابن عاشور والطبري', type: 'source', summary: 'قواعد التفسير الكوني واللغوي.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'se-n1', to: 'se-n2', relation: 'تعتمد على' },
        { from: 'se-n1', to: 'se-n3', relation: 'يردها' },
        { from: 'se-n3', to: 'se-n4', relation: 'أثبته' },
        { from: 'se-n3', to: 'se-n5', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'quran-christian-jewish-borrowing',
    slug: 'quran-christian-jewish-borrowing',
    title: 'هل اقتبس القرآن من الأناجيل المنحولة والتوراة وأساطير الأولين؟',
    subtitle: 'تفكيك شبهات «يا أخت هارون» و«كلام عيسى في المهد» و«أهل الكهف» و«معلم النبي المزعوم»',
    topicId: 'quran-source',
    difficulty: 'متوسط',
    readingTimeMinutes: 14,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم مقارنة الأديان والدراسات القرآنية',
    summary:
      'ردّ تاريخي ونصي محكم على أبرز شبهات المنصرين والمستشرقين بأن القرآن نقل من التلمود والأناجيل المنحولة وخلط بين مريم العذراء ومريم أخت موسى، مدعماً بالسنة الصحيحة وابن تيمية ودراز.',
    epistemicHighlights: [
      {
        label: 'مبدأ تفسيري جوهري',
        category: 'scholarly_interpretation',
        statement: 'الاشتراك في أصل قصة ما بين القرآن وبعض التراث القديم لا يثبت الاقتباس؛ بل يقرّر القرآن أنه مهيمنٌ ومصحّح للوحي السابق، كما أن وجود حقائق قديمة في أناجيل غير كنسية لا يلزم منه بطلانها.',
      },
      {
        label: 'شاهد نبوي صحيح',
        category: 'established_fact',
        statement: 'شبهة «يا أخت هارون» أجاب عنها النبي ﷺ نفسه في صحيح مسلم لما طرحها نصارى نجران عليه، فبيّن أن العرب وبني إسرائيل كانوا يُسمّون ويُكنّون الصالحين بأسماء أنبيائهم.',
      },
    ],
    sections: {
      introduction:
        'من أكثر الشبهات تداولاً في الأوساط المسيحية والاستشراقية الدعوى بأن القرآن الكريم ما هو إلا «تجميع» لروايات سمعها النبي ﷺ من رهبان وقساوسة ويهود المدينة ومكة، فخلط بين مريم أم عيسى ومريم أخت موسى وهارون، ونقل قصص طفولة المسيح من أناجيل منحولة كإنجيل الطفولة العربي أو إنجيل توما!',
      disputePoint:
        'هل التشابه الجزئي في بعض القصص (مثل أهل الكهف وخلق الطير من طين) يثبت الاقتباس البشري العشوائي، أم أن وحدة المصدر الإلهي وتصحيح القرآن للانحرافات التاريخية والعقدية ينفيان تهمة النقل؟',
      strongestObjection:
        'يعرض النصارى والمشككون ثلاث نقاط رئيسية:\n١. آية مريم: ٢٨: ﴿يَا أُخْتَ هَارُونَ﴾، زاعمين أن القرآن أخطأ تاريخياً فجعل مريم أم عيسى أختاً لهارون وموسى اللذين سبقاها بألف عام!\n٢. قصة نفخ عيسى في الطين وكلامه في المهد، زاعمين وجودها في «إنجيل الطفولة السرياني/توما».\n٣. اتهام بحيرى الراهب أو ورقة بن نوفل أو «حدّاد رومي بمكة» بتعليم النبي ﷺ قصص الكتاب المقدس.',
      historicalBackground:
        'أُثيرت هذه الشبهات نفسها في زمن النبوة! فسجل القرآن تهمة قريش بوجود «معلّم أعجمي» (النحل: ١٠٣)، وسجل صحيح مسلم اعتراض وفد نجران النصراني على آية «يا أخت هارون» مباشرةً أمام المغيرة بن شعبة ثم النبي ﷺ! وقد فنّد الإمام ابن تيمية في «الجواب الصحيح لمن بدّل دين المسيح» والدكتور محمد عبد الله دراز في «النبأ العظيم» هذه المزاعم تاريخياً ونصياً.',
      assumptionsAnalysis:
        'تقوم فرضية الاقتباس على ثلاث مغالطات تاريخية ومنهجية:\n١. **مغالطة «التزامن = النقل» (Post hoc / Common Source):** مجرد ورود خبر في نصين لا يثبت أن المتأخر نقله عن المتقدم، فقد يشتركان في أصل تاريخي أو وحي سماوي واحد (مع فارق أن النص القرآني خالٍ من الأساطير الساذجة والخرافات التي امتلأت بها الأناجيل المنحولة!).\n٢. **جهل بتواريخ الترجمات:** لم تكن توجد ترجمة عربية واحدة مدونة للكتاب المقدس أو الأناجيل السريانية في مكة مطلع القرن السابع الميلادي.\n٣. **جهل بأسلوب النسبة العربية والسامية:** في العبرية والعربية تقول لشخص من نسل فلان أو مقتدٍ بصلاحه «يا أخا تميم» أو «يا ابنة داود»، وهذا عين ما قاله الإنجيل نفسه عن يوسف ومريم («يا يوسف بن داود» متى ١: ٢٠ مع أنه يفصل بينهما نحو ألف عام!).',
      logicalAnalysis:
        'تفنيد النقاط الثلاث بالحجة الدامغة:\n١. **شبهة «يا أخت هارون»:** كيف يُتهم القرآن بالخلط وهو نفسه يفرّق تماماً بين **موسى وهارون وعصر فرعون** وبين **عيسى ومريم وعصر زكريا ويحيى** (ويذكر مريم بنت عمران بالمدح والتفصيل في سورتين مستقلتين ويشير لمجيء عيسى بعد أنبياء بني إسرائيل)؟ والجواب الصريح في صحيح مسلم: قولهم «يا أخت هارون» إما نسبةٌ إلى رجل صالح من قومها يُدعى هارون، أو نسبةٌ شرفية إلى هارون أخي موسى (كما سُمي يوسف في إنجيل متى «بن داود»، وسُميت أليصابات «من بنات هارون» في لوقا ١: ٥!).\n٢. **قصة الطير وكلام المهد والأناجيل المنحولة:** الأناجيل المنحولة مليئة بالخرافات والسذاجة (مثل طفل يموت لأن عيسى ضربه أو غضب منه!). أما القرآن فيختار فقط ما يتفق مع **الوقار النبوي والوحي الحق** ويصفي القصة تماماً من الخرافات. بل إن بعض الروايات السريانية لـ«إنجيل الطفولة العربي» لم تُدوَّن بصيغتها المعروفة إلا بعد الإسلام! ومن جهة أخرى، يقرّ علماء الكتاب المقدس أنفسهم بأن هناك أقوالاً ومواقف للمسيح لم تُسجّل في الأناجيل الأربعة (كما خُتم إنجيل يوحنا ٢١: ٢٥ بأن ما لم يُكتب كثير جداً).\n٣. **شبهة بحيرى وورقة والحدّاد الأعجمي:** بحيرى التقاه النبي ﷺ وهو طفل صغير في رحلة عابرة لساعات برفقة عمه أبي طالب؛ وورقة توفي في بدايات البعثة الأولى قبل نزول معظم السور والقصص والتشريع! أما الحداد الأعجمي الذي اتهمه المشركون فحسمه القرآن بآية قاطعة لا تقبل المراء: ﴿لِّسَانُ الَّذِي يُلْحِدُونَ إِلَيْهِ أَعْجَمِيٌّ وَهَٰذَا لِسَانٌ عَرَبِيٌّ مُّبِينٌ﴾ [النحل: ١٠٣] — كيف يعلّم أعجمي لا يجيد العربية كتاباً تحدّى فصحاء العرب أن يأتوا بسورة من مثله؟!',
      quranHadithEvidence:
        '- قوله تعالى: ﴿وَأَنزَلْنَا إِلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ مِنَ الْكِتَابِ وَمُهَيْمِنًا عَلَيْهِ﴾ [المائدة: ٤٨].\n- قوله سبحانه: ﴿وَقَالُوا أَسَاطِيرُ الْأَوَّلِينَ اكْتَتَبَهَا فَهِيَ تُمْلَىٰ عَلَيْهِ بُكْرَةً وَأَصِيلًا ۝ قُلْ أَنزَلَهُ الَّذِي يَعْلَمُ السِّرَّ فِي السَّمَاوَاتِ وَالْأَرْضِ﴾ [الفرقان: ٥-٦].\n- قوله عز وجل: ﴿لِّسَانُ الَّذِي يُلْحِدُونَ إِلَيْهِ أَعْجَمِيٌّ وَهَٰذَا لِسَانٌ عَرَبِيٌّ مُّبِينٌ﴾ [النحل: ١٠٣].\n- وفي صحيح مسلم عن المغيرة بن شعبة رضي الله عنه: «بَعَثَنِي رَسُولُ اللهِ ﷺ إِلَى أَهْلِ نَجْرَانَ، فَقَالُوا: أَرَأَيْتَ مَا تَقْرَءُونَ ﴿يَا أُخْتَ هَارُونَ﴾ وَمُوسَى قَبْلَ عِيسَى بِكَذَا وَكَذَا! فَلَمَّا قَدِمْتُ عَلَى رَسُولِ اللهِ ﷺ سَأَلْتُهُ عَنْ ذَلِكَ، فَقَالَ: **إِنَّهُمْ كَانُوا يُسَمُّونَ بِأَنْبِيَائِهِمْ وَالصَّالِحِينَ قَبْلَهُمْ**».',
      scientificHistoricalEvidence:
        'في قضية قصة يوسف عليه السلام وموسى عليه السلام، صحح القرآن خطأً شائعاً في التوراة التي أطلقت لقب «فرعون» على حاكم مصر زمن يوسف؛ فاستعمل القرآن بدقة أثرية وتاريخية مذهلة لقب **«الملك»** في قصة يوسف (عصر الهكسوس)، ولقب **«فرعون»** في قصة موسى (الدولة الحديثة)، وهو تفريق لم يكتشفه علم المصريات وفك رموز حجر رشيد إلا في القرن التاسع عشر! ولو كان القرآن ناسخاً من التوراة لنقل لفظ «فرعون» كما فعلت.',
      counterObjections:
        'قد يعترض معترض: «ولكن ماذا عن ذكر (هامان) مع فرعون في القرآن، بينما هو في سفر إستير وزير ملك فارس؟»\nوالجواب: تشترك اللغات السامية في أسماء كثيرة، وليس في التاريخ ما يمنع وجود شخصيتين بنفس الاسم أو اللقب يفصل بينهما قرون، بل أشار بعض الباحثين في اللغة الهيروغليفية إلى وجود لقب مصري قديم مقارب لمعنى «المشرف على البناء والمحاجر» يطابق تماماً طلب فرعون من هامان في القرآن أن يبني له صرحاً من الطين!',
      conclusion:
        'شبهة الاقتباس تتهاوى أمام الوقائع التاريخية واللغوية: فالقرآن لم يخلط بين مريمين (بل هذا أسلوب نسبة عربي وسامي معروف في الإنجيل نفسه!)، ولم ينسخ من التوراة أو الأناجيل المنحولة (بدليل تصحيحاته التاريخية والعقدية الجذرية)، وقدّم نصاً عربياً معجزاً لم يستطع أحد أن ينسبه إلى معلم بشري في مكة أو المدينة.',
    },
    references: [
      {
        id: 'ref-cb-1',
        title: 'صحيح مسلم (كتاب الآداب — حديث المغيرة بن شعبة)',
        author: 'الإمام مسلم بن الحجاج',
        work: 'نصوص السنة النبوية الصحيحة',
        details: 'الرد النبوي المباشر على سؤال نصارى نجران حول «يا أخت هارون».',
        kind: 'primary',
      },
      {
        id: 'ref-cb-2',
        title: 'الجواب الصحيح لمن بدّل دين المسيح',
        author: 'ابن تيمية (ت ٧٢٨هـ)',
        work: 'مقارنة الأديان الكلاسيكية',
        details: 'بيان هيمنة القرآن على الكتب السابقة وتصحيحه للتبديل والتحريف.',
        kind: 'primary',
      },
      {
        id: 'ref-cb-3',
        title: 'النبأ العظيم: نظرات جديدة في القرآن الكريم',
        author: 'د. محمد عبد الله دراز',
        work: 'الدراسات القرآنية المعاصرة',
        details: 'تفنيد فرضيات الاقتباس من أهل الكتاب وبيان استقلال الوحي القرآني.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['quran-source-authorship', 'jesus-and-revelation-comparative', 'quran-preservation-collection-uthman'],
    argumentTree: {
      id: 'cb-root',
      label: 'شبهة الاقتباس من أهل الكتاب والأناجيل المنحولة',
      role: 'claim',
      summary: 'ادعاء نقل القرآن لقصصه من التوراة وإنجيل الطفولة والخلط في «يا أخت هارون».',
      epistemicTag: 'philosophical_argument',
      details: 'من أبرز الشبهات التي يرددها المنصرون والمستشرقون.',
      children: [
        {
          id: 'cb-r1',
          label: 'جواب «يا أخت هارون» (صحيح مسلم)',
          role: 'response',
          summary: 'نسبة شرفية وتسمية بالأنبياء والصالحين، وهي مستعملة في الإنجيل نفسه (ابن داود).',
          epistemicTag: 'established_fact',
          details: 'حسمها النبي ﷺ بنفسه في جواب نصارى نجران.',
        },
        {
          id: 'cb-r2',
          label: 'التصحيحات التاريخية (الملك وفرعون)',
          role: 'evaluation',
          summary: 'لو كان القرآن ناسخاً من التوراة لما صحح لقب حاكم مصر في زمن يوسف.',
          epistemicTag: 'established_fact',
          details: 'يتوافق مع كشوف المصريات الحديثة في القرن التاسع عشر.',
        },
        {
          id: 'cb-r3',
          label: 'دحض فرضية المعلم البشري',
          role: 'response',
          summary: 'غياب الترجمات العربية، وقِصر عهد ورقة، وعجمة الحدّاد المتهم (النحل: ١٠٣).',
          epistemicTag: 'scholarly_interpretation',
          details: 'مستحيل تاريخياً وأسلوبياً صدور البيان القرآني من معلم أعجمي سري.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-cb-1',
        claim: 'ادعاء اقتباس القرآن لقصصه وأخطائه من أهل الكتاب والأناجيل المنحولة',
        supportingEvidence: ['تشابهات قصصية محدودة بين القرآن والتراث الإبراهيمي والقديم'],
        counterArguments: ['الرد النبوي في صحيح مسلم على «أخت هارون»', 'تصحيح لقب «الملك/فرعون» خلافاً للتوراة', 'بطلان فرضية المعلم السري الأعجمي'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'النقد اللاهوتي والتاريخي المستقل الذي يقدمه القرآن ينفي كلياً فرضية النسخ الأعمى.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'cb-n1', label: 'شبهة الاقتباس', type: 'doubt', summary: 'نقل من التوراة والأناجيل المنحولة.', x: 50, y: 18 },
        { id: 'cb-n2', label: 'أخت هارون', type: 'argument', summary: 'دعوى الخلط بين مريمين.', x: 20, y: 48 },
        { id: 'cb-n3', label: 'المهيمن والمصحح', type: 'response', summary: 'الملك/فرعون وتصحيح اللاهوت.', x: 80, y: 48 },
        { id: 'cb-n4', label: 'صحيح مسلم', type: 'source', summary: 'حديث المغيرة ونصارى نجران.', x: 34, y: 78 },
        { id: 'cb-n5', label: 'ابن تيمية ودراز', type: 'scholar', summary: 'استقلالية الوحي القرآني.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'cb-n1', to: 'cb-n2', relation: 'يحتج بـ' },
        { from: 'cb-n1', to: 'cb-n3', relation: 'يدحضه' },
        { from: 'cb-n2', to: 'cb-n4', relation: 'أجاب عنه' },
        { from: 'cb-n3', to: 'cb-n5', relation: 'برهن عليه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'quran-abrogation-and-challenge',
    slug: 'quran-abrogation-and-challenge',
    title: 'هل يثبت «النسخ» تغيّر رأي الله؟ وهل تحدي الإعجاز غير موضوعي؟',
    subtitle: 'بيان حكمة التدرج التشريعي (البقرة: ١٠٦) وموضوعية التحدي البياني القرآني في ميزان الشافعي والشاطبي والجرجاني',
    topicId: 'quran-source',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الأصول والبلاغة القرآنية',
    summary:
      'يعالج البحث شبهتين متلازمتين يثيرهما الملحدون والنصارى: الزعم بأن النسخ في القرآن يدل على «البَداء» أو التراجع، والزعم بأن التحدي بالإتيان بسورة مثله تحدٍّ ذاتي لا يمكن قياسه.',
    epistemicHighlights: [
      {
        label: 'تفريق أصولي حاسم',
        category: 'established_fact',
        statement: 'النسخ في الإسلام ليس «تبديل رأي بسبب جهل سابق» (البداء)، بل هو انتهاء أمد حكم مؤقت وحلول حكم آخر معلوم في علم الله الأزلي من البداية، كالطبيب الذي يغيّر الدواء بحسب مرحلة شفاء المريض.',
      },
      {
        label: 'حقيقة بلاغية تاريخية',
        category: 'philosophical_argument',
        statement: 'تحدي الإتيان بسورة من مثله وُجّه إلى فحول البلاغة العربية الذين كانوا في أوج عبقريتهم اللغوية وحاربوا الإسلام بكل وسيلة؛ فعجزهم عن معارضته بكلام من جنس لغتهم شهادة تاريخية موضوعية.',
      },
    ],
    sections: {
      introduction:
        'يطرح الملحدون والنصارى اعتراضين بارزين على البنية التشريعية والبيانية للقرآن:\nالأول: «وجود الناسخ والمنسوخ يعني أن الله غيّر رأيه بعد نزول الحكم الأول!».\nالثاني: «تحدي (فأتوا بسورة من مثله) ليس علمياً ولا موضوعياً، لأنه ذوقي بلا مقياس؛ فأي محاولة ستُرفض بحجة أنها ليست كالقرآن!»',
      disputePoint:
        'الأول يتعلق بحقيقة «التدرج التشريعي» والفرق بين الجهل السابق وبين رعاية مصالح الناس المتجددة. والثاني يتعلق بمعيار «الإعجاز البياني» وهل هو مجرد ذوق شخصي أم نظام لغوي وصوتي ونفسي وموضوعي متكامل.',
      strongestObjection:
        'يزعم المنتقدون أن نسخ أحكام مثل التدرج في تحريم الخمر أو تغيير القبلة أو العدة يطعن في «علم الله المطلق»، بينما يزعمون أن التحدي البلاغي لا يختلف عن تحدي شاعر كبير لغيره أن يأتي بقصيدة بمثل أسلوبه الشخصي الفريد.',
      historicalBackground:
        'أرسى الإمام الشافعي في «الرسالة» أصول فهم النسخ، وأوضح الإمام الشاطبي في «الموافقات» أن الشريعة رعت «التدرج التربوي والتشريعي» لبناء أمة ناهضة من بيئة جاهلية. أما التحدي البياني ففصّل معاييره الموضوعية الباقلاني في «إعجاز القرآن» وعبد القاهر الجرجاني في «دلائل الإعجاز» والخطابي والرافعي ودراز.',
      assumptionsAnalysis:
        'يقع الاعتراض في خلطين:\n١. افتراض أن **ثبات المشرّع** يعني **جمود الدواء** رغم تغيّر حال المريض! إن الله عليم من الأزل بأن تحريم الخمر فجأة في مجتمع أدمنها قد يورث نفوراً وهلاكاً، فشرّعها على مراحل متتابعة مقصودة منذ الأزل.\n٢. حصر إعجاز القرآن في «الجمال الذاتي فقط»، وإهمال أن القرآن تحدى العرب في **أعظم ما يملكون ويحكمون عليه بدقة بالغة**: لسانهم وبلاغتهم وشعرهم وخطابتهم!',
      logicalAnalysis:
        'أولاً — **النسخ ليس «بداءً» ولا تراجعاً:**\nتخيل طبيباً حكيماً كتب خطة علاجية كاملة من أول يوم: الأسبوع الأول دواء مسكّن خفيف، الأسبوع الثاني مضاد قوي، ثم إيقاف الدواء بعد الشفاء. هل يقول عاقل إن الطبيب «غيّر رأيه واكتشف خطأه»؟ بل ذلك عين العلم والحكمة! والأهم أن **العقيدة والأخلاق الكبرى والقصص التاريخية لا يقع فيها نسخ أبداً**، وإنما يقتصر النسخ في الأحكام العملية الفقهية القابلة للتدرج. بل إن كثيراً من العلماء المحققين (كالشاطبي وابن تيمية وأبي مسلم الأصفهاني ومحمد رشيد رضا) قلّصوا عدد المنسوخات المزعومة إلى عدد ضئيل جداً لأن أغلب ما قيل فيه نسخ هو في الحقيقة «تخصيص أو تقييد»!\n\nثانياً — **موضوعية التحدي القرآني:**\n١. لو كان التحدي سهلاً أو مجرد ذوق، فلماذا أنفقت قريش الأموال والأرواح وخاضت حروباً طاحنة في بدر وأحد والأحزاب ولم تجتمع نخبة شعرائها العباقرة — كامرئ القيس ومن بعده من أصحاب المعلقات وشعراء عصر النبوة — لتصوغ **ثلاث آيات قصيرة** فقط كسورة الكوثر تبطل بها دعوى محمد ﷺ بلا قتال ولا سفك دماء؟!\n٢. القرآن أضاف أبعاداً **موضوعية** للتحدي غير الذوق فقط: خلوه من الاختلاف والتناقض عبر ٢٣ عاماً (النساء: ٨٢)، وترابطه البنائي، وخرقه القالبين المعروفين (لا هو شعر موزون مقفّى، ولا هو نثر مرسل ولا سجع كهّان)، وشمول تشريعه وحكمته مع أمّية المتلقي، وتقريعه للأعداء في قلب المواجهة دون تبدّل نبرته.',
      quranHadithEvidence:
        '- قوله تعالى في تقرير الحكمة والقدرة في النسخ: ﴿مَا نَنسَخْ مِنْ آيَةٍ أَوْ نُنسِهَا نَأْتِ بِخَيْرٍ مِّنْهَا أَوْ مِثْلِهَا ۗ أَلَمْ تَعْلَمْ أَنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ﴾ [البقرة: ١٠٦].\n- قوله سبحانه: ﴿وَإِن كُنتُمْ فِي رَيْبٍ مِّمَّا نَزَّلْنَا عَلَىٰ عَبْدِنَا فَأْتُوا بِسُورَةٍ مِّن مِّثْلِهِ وَادْعُوا شُهَدَاءَكُم مِّن دُونِ اللَّهِ إِن كُنتُمْ صَادِقِينَ﴾ [البقرة: ٢٣].\n- قوله عز وجل: ﴿قُل لَّئِنِ اجْتَمَعَتِ الْإِنسُ وَالْجِنُّ عَلَىٰ أَن يَأْتُوا بِمِثْلِ هَٰذَا الْقُرْآنِ لَا يَأْتُونَ بِمِثْلِهِ وَلَوْ كَانَ بَعْضُهُمْ لِبَعْضٍ ظَهِيرًا﴾ [الإسراء: ٨٨].',
      scientificHistoricalEvidence:
        'سجل التاريخ الأدبي للعرب فشل محاولات المعارضة المباشرة (كمسيلمة الكذاب الذي أضحك العرب نفسه بسجعه الركيك)، وسجل إقرار ألدّ خصوم النبي ﷺ في ذروة العداء (كالوليد بن المغيرة وعتبة بن ربيعة) بأن القرآن يعلو على كل كلام البشر ولا يشبه الشعر ولا السجع ولا الكهانة.',
      counterObjections:
        'قد يعترض غير العربي: «أنا لا أفهم البلاغة العربية، فكيف أختبر الإعجاز؟»\nوالجواب: هذا عذر مفهوم، لكن لا ينفي صحة البرهان! فأنت قد لا تتقن قراءة معادلات النسبية الفيزيائية، ومع ذلك تعتمد على شهادة المتخصصين المعاصرين للظاهرة — وأعظم من ذلك هنا أن **الخصوم أنفسهم** من فحول العربية في مكة (وليس الأتباع وحدهم!) هم الذين عجزوا عن المعارضة! فضلاً عن أن البراهين الأخرى غير اللغوية (حفظ النص، خلوه من التناقض، تصحيحاته التاريخية، سمو تشريعه وأخلاقه، وأثره الحضاري) متاحة للعقل البشري بكل اللغات.',
      conclusion:
        'النسخ في القرآن مظهرٌ للعلم الأزلي والرحمة والتدرج التربوي في الأحكام العملية، لا تغيّر في الرأي ولا وقوع في خطأ. والتحدي القرآني حجة تاريخية وموضوعية دامغة أثبتها عجز فحول العرب الخصوم قبل إعجاب المؤمنين.',
    },
    references: [
      {
        id: 'ref-ab-1',
        title: 'الرسالة',
        author: 'الإمام محمد بن إدريس الشافعي (ت ٢٠٤هـ)',
        work: 'أصول الفقه الإسلامي',
        details: 'التأسيس الأصولي لمفهوم النسخ وشروطه وحكمته في التشريع.',
        kind: 'primary',
      },
      {
        id: 'ref-ab-2',
        title: 'الموافقات في أصول الشريعة',
        author: 'أبو إسحاق الشاطبي (ت ٧٩٠هـ)',
        work: 'مقاصد الشريعة',
        details: 'تحرير التدرج التشريعي ومراعاة أحوال المكلفين.',
        kind: 'primary',
      },
      {
        id: 'ref-ab-3',
        title: 'إعجاز القرآن / دلائل الإعجاز',
        author: 'أبو بكر الباقلاني / عبد القاهر الجرجاني',
        work: 'النقد والبلاغة القرآنية',
        details: 'إثبات نظم القرآن الفريد وخروجه عن أجناس كلام العرب.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['quran-source-authorship', 'quran-alleged-contradictions', 'quran-preservation-collection-uthman'],
    argumentTree: {
      id: 'ab-root',
      label: 'شبهتا النسخ وتحدي الإعجاز البلاغي',
      role: 'claim',
      summary: 'هل النسخ دليل تراجع؟ وهل التحدي بالسورة غير موضوعي؟',
      epistemicTag: 'philosophical_argument',
      details: 'اعتراضان شائعان في نقد البنية التشريعية والبيانية للقرآن.',
      children: [
        {
          id: 'ab-r1',
          label: 'النسخ تدرج تشريعي معلوم أزلاً',
          role: 'response',
          summary: 'كالطبيب الذي يغير الدواء حسب مرحلة الشفاء؛ لا يقع في العقيدة بل في الفروع.',
          epistemicTag: 'scholarly_interpretation',
          details: 'حرر الشافعي والشاطبي حكمة التدرج والفرق بينه وبين البَداء.',
        },
        {
          id: 'ab-r2',
          label: 'شهادة الخصوم الفحول وعجز المعارضة',
          role: 'evaluation',
          summary: 'لو كان التحدي سهلاً لأتت قريش بسورة قصيرة وأنهت الدعوة دون حروب.',
          epistemicTag: 'established_fact',
          details: 'إقرار أعداء مكة البلاغي وفشل محاولات المعارضة التاريخية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ab-1',
        claim: 'اعتبار النسخ تناقضاً أو تغييراً في علم الله الأزلي',
        supportingEvidence: ['انتقال الحكم في الخمر والقبلة وبعض الفروع'],
        counterArguments: ['النسخ لا يقع في العقائد والأخبار', 'مثال الخطة الطبية المتدرجة', 'كثير مما عُدّ نسخاً هو تخصيص وتقييد'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الحكمة التربوية تقتضي مراعاة المراحل، وهو عين العلم المطلق لا نقضه.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ab-n1', label: 'النسخ والتحدي', type: 'doubt', summary: 'هل يغيّر الله رأيه؟ وهل الإعجاز ذوقي؟', x: 50, y: 18 },
        { id: 'ab-n2', label: 'التدرج التشريعي', type: 'response', summary: 'خطة علاجية حكيمة في الفروع.', x: 20, y: 48 },
        { id: 'ab-n3', label: 'عجز قريش', type: 'response', summary: 'شهادة الخصوم أبلغ من الأتباع.', x: 80, y: 48 },
        { id: 'ab-n4', label: 'الشافعي والشاطبي', type: 'scholar', summary: 'أصول النسخ ومقاصد الشريعة.', x: 34, y: 78 },
        { id: 'ab-n5', label: 'الباقلاني والجرجاني', type: 'scholar', summary: 'علم النظم وإعجاز القرآن.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ab-n1', to: 'ab-n2', relation: 'توضيحه' },
        { from: 'ab-n1', to: 'ab-n3', relation: 'يحسمه' },
        { from: 'ab-n2', to: 'ab-n4', relation: 'أصّله' },
        { from: 'ab-n3', to: 'ab-n5', relation: 'برهنه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'prophet-sincerity-proofs-of-prophethood',
    slug: 'prophet-sincerity-proofs-of-prophethood',
    title: 'هل كان محمد ﷺ صادقاً في دعواه أم طالباً للملك أو واهماً؟',
    subtitle: 'اختبار الفرضيات العقلية الثلاث في السيرة النبوية عبر المصادر الإسلامية الأصيلة',
    topicId: 'prophethood-seerah',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم النبوة والسيرة',
    summary:
      'يناقش المقال الفرضيات التي يطرحها الملحدون والنصارى والمشككون حول شخصية النبي محمد ﷺ (الكذب من أجل السلطة والمال، أو الوهم والاضطراب النفسي، أو الصدق والنبوة)، ويُثبت بالوقائع المتواترة استحالة الفرضيتين الأوليين عقلاً وتاريخاً.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'برهان الحصر العقلي',
        category: 'philosophical_argument',
        statement: 'لا يخرج تفسير دعوى النبوة عقلاً عن احتمالات ثلاثة: الكذب العمد، أو الوهم النفسي، أو الصدق الموحى به؛ وبإبطال الأول والثاني يتعين الثالث.',
      },
      {
        label: 'معيار السيرة الموثقة',
        category: 'established_fact',
        statement: 'عُرف النبي ﷺ في قريش قبل البعثة أربعين عاماً بلقب «الصادق الأمين»، ولم يُحفظ عنه شعر ولا خطابة ولا تطلع لحكم، ثم عاش ومات فقيراً زاهداً مع تمكّنه من الجزيرة العربية.',
      },
    ],
    sections: {
      introduction:
        'حين يقرأ الباحث المحايد سيرة النبي محمد ﷺ وأثره الهائل في تاريخ البشرية، يواجه سؤالاً لا مفرّ منه: من أين جاء هذا الرجل بالقرآن وبهذه الدعوة التي قلبت موازين العالم خلال ٢٣ عاماً؟ يطرح الملحدون والنصارى والمشككون فرضيتين بديلتين عن النبوة: إما أنه اختلق الوحي طلباً للمال أو الملك أو الشهرة، وإما أنه رجل مخلص لكنه عاش وهماً نفسياً.',
      disputePoint:
        'محل البحث هو اختبار كل فرضية من الفرضيات الثلاث أمام الحقائق التاريخية القطعية المنقولة بالتواتر في السيرة الصحيحة والقرآن الكريم: أيُّ تفسير يفسّر كل الأدلة بأقل قدر من التناقضات والمفترضات المتكلفة؟',
      strongestObjection:
        'يقول المشكك: «التاريخ مليء برجال ادّعوا النبوة أو القيادة الدينية وحققوا نفوذاً واسعاً وتبعهم الملايين؛ فنجاح الدعوة أو زهد الداعية لا يثبت وحده أنه تلقى وحياً من السماء، فقد يكون مصلحاً عبقرياً أو موهوماً صادقاً في وهمه.»',
      historicalBackground:
        'من أهم ملامح البعثة المحمدية أنها لم تبدأ فجأة في فراغ، بل سبقها أربعون عاماً من السيرة النظيفة في مكة. لم يجرّب خلالها الكذب قط، ولا نظم الشعر، ولا شارك في المجالس السياسية. وحين جهر بالتوحيد عُرضت عليه الزعامة والمال والملك مباشرة فرفضها، وواجه الحصار في شعب أبي طالب، ومحاولة الاغتيال، والهجرة، ثم حين دانت له الجزيرة العربية لم يبنِ قصراً ولم يورّث أهله ديناراً.',
      assumptionsAnalysis:
        'تنهار فرضيتا «الكذب» و«الوهم» عند فحص تفاصيل السيرة:\n١. **الكاذب الباحث عن الدنيا** لا يرفض عروض قريش السخية (المال والملك وأجمل النساء) ليختار التعذيب والجوع، ولا يموت ودرعه مرهونة عند يهودي في طعام لأهله!\n٢. **الكاذب المخادع** لا يعاتب نفسه بأقسى العبارات أمام الناس ويتلوها في صلاته (مثل سورة عبس، وسورة التحريم، وسورة التوبة: ٤٣)، ولا يعجز عن استغلال ظاهرة كونية لتثبيت ملكه كما حدث عند كسوف الشمس يوم وفاة ابنه إبراهيم!\n٣. **الواهم أو المريض النفسي** لا ينتج خلال ٢٣ عاماً تشريعاً محكماً ودولة متماسكة وقرآناً يُعجز فصحاء العرب ويناقش أهل الكتاب بدقة تاريخية وعلمية، ولا تتصاعد قدرته القيادية والعقلية حتى آخر لحظات حياته.',
      logicalAnalysis:
        'صاغ الإمام الغزالي وابن تيمية والقاضي عياض منهجاً برهانياً دقيقاً يُسمى «القرائن والأحوال المتواترة» في إثبات صدق النبوة: إن تضافر عشرات القرائن المستقلة (السيرة السابقة على البعثة، الزهد في ذروة القدرة، الإخبار بالغيب الواقع، التضحية بكل مصلحة شخصية، العفو عند المقدرة، التواضع الشديد حتى منع الإطراء، وصيانة الوحي من أي توظيف أسري أو مادي) ينشئ «يقيناً برهانياً» يستحيل معه صدور هذا المجموع من كاذب أو مضطرب.\nولو قارنّا النبي ﷺ بمدّعي النبوة كـمسيلمة الكذاب، ظهر الفرق كالليل والنهار: ركاكة الألفاظ، والتكلف، والتعجل لطلب الملك، والتهافت الأخلاقي.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿وَمَا كُنتَ تَتْلُو مِن قَبْلِهِ مِن كِتَابٍ وَلَا تَخُطُّهُ بِيَمِينِكَ ۖ إِذًا لَّارْتَابَ الْمُبْطِلُونَ﴾ [العنكبوت: ٤٨].\n- قوله سبحانه: ﴿قُل لَّوْ شَاءَ اللَّهُ مَا تَلَوْتُهُ عَلَيْكُمْ وَلَا أَدْرَاكُم بِهِ ۖ فَقَدْ لَبِثْتُ فِيكُمْ عُمُرًا مِّن قَبْلِهِ ۚ أَفَلَا تَعْقِلُونَ﴾ [يونس: ١٦].\n- قوله تعالى معاتباً نبيه ﷺ: ﴿عَبَسَ وَتَوَلَّىٰ ۝ أَن جَاءَهُ الْأَعْمَىٰ﴾ [عبس: ١-٢]، وقوله: ﴿عَفَا اللَّهُ عَنكَ لِمَ أَذِنتَ لَهُمْ﴾ [التوبة: ٤٣].\n- في الصحيحين: لما كُسفت الشمس يوم موت ابنه إبراهيم فقال الناس: كُسفت لموت إبراهيم، صعد المنبر وقال: «إِنَّ الشَّمْسَ وَالْقَمَرَ آيَتَانِ مِنْ آيَاتِ اللَّهِ، لَا يَنْخَسِفَانِ لِمَوْتِ أَحَدٍ وَلَا لِحَيَاتِهِ».\n- وفي صحيح البخاري: «تُوُفِّيَ رَسُولُ اللَّهِ ﷺ وَدِرْعُهُ مَرْهُونَةٌ عِنْدَ يَهُودِيٍّ بِثَلَاثِينَ صَاعًا مِنْ شَعِيرٍ».\n- وفي صحيح مسلم عن أنس رضي الله عنه: «لَقَدْ أُخِفْتُ فِي اللَّهِ وَمَا يُخَافُ أَحَدٌ، وَلَقَدْ أُوذِيتُ فِي اللَّهِ وَمَا يُؤْذَى أَحَدٌ».',
      scientificHistoricalEvidence:
        'تُؤيد كتب التاريخ المحايدة والسير الغربية الجادة (مثل شهادات مايكل هارت ومارشال هودجسون وكارين أرمسترونغ على تفاوت مناهجهم) أن محمداً ﷺ كان متميزاً بتواضعه الشخصي وصدقه العملي وتوحيده لقبائل متناحرة في زمن قياسي، وهو ما يعجز نموذج «الانتهازي السياسي» أو «المضطرب نفسياً» عن تفسيره تاريخياً.',
      counterObjections:
        'قد يعترض معترض: «ولكنه قاد الجيوش وحكم دولة وصارت له مكانة عظيمة، أليس هذا شكلاً من أشكال السلطة؟»\nوالجواب: فرقٌ شاسع بين «طلب السلطة لذاتها» و«السلطة وسيلةً لحماية الدعوة وإقامة العدل». لو كان يطلب السلطة لذاتها لقبلها على طبق من ذهب حين عرضت قريش عليه أن تملّكه عليها دون قتال مقابل الكف عن نقد الأصنام، ولأورث الحكم أبناءه أو قرابته، ولعاش في قصور كسرى وقيصر، بل منع المسلمين حتى من الوقوف تعظيماً له ومن الغلو في مدحه كما في صحيح البخاري: «لَا تُطْرُونِي كَمَا أَطْرَتِ النَّصَارَى ابْنَ مَرْيَمَ».',
      conclusion:
        'حين تُختبر الفرضيات الثلاث أمام الحقائق المتواترة في القرآن والسيرة الصحيحة، تنهار فرضية الكذب بدافع المصلحة وفرضية الوهم النفسي، ويبقى «صدق النبوة» التفسير الأرجح والأكثر اتساقاً مع كل قرينة تاريخية وعقلية وأخلاقية.',
    },
    references: [
      {
        id: 'ref-ps-1',
        title: 'الشفا بتعريف حقوق المصطفى',
        author: 'القاضي عياض بن موسى اليحصبي (ت ٥٤٤هـ)',
        work: 'علم دلائل النبوة والسيرة',
        details: 'تحرير القرائن العقلية والخلقية والتاريخية الدالة على صدق النبي ﷺ وعصمته.',
        kind: 'primary',
      },
      {
        id: 'ref-ps-2',
        title: 'الجواب الصحيح لمن بدّل دين المسيح',
        author: 'شيخ الإسلام أحمد بن تيمية (ت ٧٢٨هـ)',
        work: 'علم الكلام ومقارنة الأديان',
        details: 'تقرير أدلة النبوة والفرق الجذري بين أحوال الأنبياء وأحوال الكذابين والموهومين.',
        kind: 'primary',
      },
      {
        id: 'ref-ps-3',
        title: 'دلائل النبوة ومعرفة أحوال صاحب الشريعة',
        author: 'الإمام أبو بكر البيهقي (ت ٤٥٨هـ)',
        work: 'الموسوعة المسندة في دلائل النبوة',
        details: 'جمع الأخبار الصحيحة والحسان في معجزات النبي ﷺ وشمائله ومواقف صدقه.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['prophetic-miracles-and-biblical-prophecies', 'satanic-verses-and-epilepsy-claims', 'quran-source-authorship'],
    argumentTree: {
      id: 'ps-root',
      label: 'اختبار صدق النبي محمد ﷺ',
      role: 'claim',
      summary: 'هل كان محمد ﷺ كاذباً أم واهماً أم نبياً صادقاً؟',
      epistemicTag: 'philosophical_argument',
      details: 'تطبيق برهان الحصر العقلي على الوقائع المتواترة في السيرة النبوية.',
      children: [
        {
          id: 'ps-r1',
          label: 'سقوط فرضية الكذب والمصلحة',
          role: 'response',
          summary: 'رفض عروض قريش، العتاب القرآني للنفس، كسوف الشمس يوم موت إبراهيم، ومات ودرعه مرهونة.',
          epistemicTag: 'established_fact',
          details: 'كل قرينة وحدها تضعف فرضية الكذب، واجتماعها يسقطها تماماً.',
        },
        {
          id: 'ps-r2',
          label: 'سقوط فرضية الوهم والاضطراب',
          role: 'response',
          summary: 'تماسك البناء التشريعي والبياني والسياسي طوال ٢٣ عاماً مع تصاعد الكفاءة والاتزان.',
          epistemicTag: 'philosophical_argument',
          details: 'الاضطراب النفسي ينتج تفككاً لا رسالة عالمية محكمة.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ps-1',
        claim: 'القول إن محمداً ﷺ ادّعى النبوة لمكاسب دنيوية أو سياسية',
        supportingEvidence: ['قيام دولة إسلامية كبرى في المدينة في أواخر حياته'],
        counterArguments: ['رفضه عرض قريش بالملك والمال قبل الهجرة', 'وفاته فقيراً ودرعه مرهونة', 'منعه توريث المال لأهله والنهي عن إطرائه', 'حادثة كسوف الشمس يوم موت ابنه إبراهيم'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'تميّز القرائن التاريخية بدقة بين «طلب السلطة غايةً» وبين «حمل أمانة الرسالة وإقامة العدل».',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ps-n1', label: 'ثلاثية الصدق', type: 'doubt', summary: 'كاذب أم واهم أم نبي؟', x: 50, y: 18 },
        { id: 'ps-n2', label: 'قرائن الزهد', type: 'response', summary: 'رفض الملك والموت فقيراً.', x: 20, y: 48 },
        { id: 'ps-n3', label: 'اتزان القيادة', type: 'response', summary: 'رسالة محكمة طوال ٢٣ عاماً.', x: 80, y: 48 },
        { id: 'ps-n4', label: 'القاضي عياض', type: 'scholar', summary: 'توثيق الشمائل في الشفا.', x: 34, y: 78 },
        { id: 'ps-n5', label: 'ابن تيمية', type: 'scholar', summary: 'برهان أحوال الأنبياء في الجواب الصحيح.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ps-n1', to: 'ps-n2', relation: 'تفنيد الكذب' },
        { from: 'ps-n1', to: 'ps-n3', relation: 'تفنيد الوهم' },
        { from: 'ps-n2', to: 'ps-n4', relation: 'وثّقه' },
        { from: 'ps-n3', to: 'ps-n5', relation: 'برهنه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'prophet-marriage-aisha-historical-analysis',
    slug: 'prophet-marriage-aisha-historical-analysis',
    title: 'زواج النبي ﷺ من عائشة رضي الله عنها: قراءة تاريخية ومنهجية',
    subtitle: 'تفكيك مغالطة الإسقاط الحاضري (Presentism) وتحرير الضابط الفقهي والتاريخي للزواج',
    topicId: 'prophethood-seerah',
    difficulty: 'متقدم',
    readingTimeMinutes: 14,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم النبوة والسيرة',
    summary:
      'يعالج هذا المقال واحدةً من أكثر الشبهات العاطفية شيوعاً بين الملحدين والنصارى والمشككين، عبر التمييز بين «المعيار الأخلاقي الثابت» (البلوغ والأهلية وانتفاء الضرر والقبول) وبين «الأعراف الصناعية الحديثة لسن الزواج»، مع توثيق الشواهد التاريخية وموقف الأعداء المعاصرين.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'مغالطة الإسقاط الحاضري',
        category: 'philosophical_argument',
        statement: 'محاكمة مجتمعات ما قبل الثورة الصناعية بمتوسط عمر الزواج في القرن الحادي والعشرين مغالطة تاريخية ومنطقية يعترف بها مؤرخو الأخلاق والتاريخ الاجتماعي.',
      },
      {
        label: 'شهادة الأعداء والزمن',
        category: 'established_fact',
        statement: 'لم يُنقل عن أحد من خصوم النبي ﷺ الألدّاء (قريش، اليهود، نصارى بيزنطة ونجران، أو المستشرقين الأوائل) أي اعتراض أخلاقي على هذا الزواج لأكثر من اثني عشر قرناً.',
      },
    ],
    sections: {
      introduction:
        'تُعدّ شبهة زواج النبي ﷺ من أم المؤمنين عائشة بنت أبي بكر رضي الله عنهما من أكثر الاعتراضات تداولاً في الخطاب الإلحادي والتبشيري المعاصر. ويستمد هذا الاعتراض قوته من «الصدمة العاطفية» التي يشعر بها إنسان القرن الحادي والعشرين حين يسمع رقماً غير مألوف في بيئته الحديثة، لكن البحث العلمي الرصين يقتضي فصل العاطفة الزمنية عن الفحص التاريخي والأخلاقي المحايد.',
      disputePoint:
        'السؤال العلمي الدقيق هو: هل يخالف هذا الزواج «معياراً أخلاقياً كونياً موضوعياً» (مثل وقوع ضرر أو إكراه أو عدم أهلية)، أم يخالف «عرفاً اجتماعياً متغيّراً» نشأ حديثاً في العصر الصناعي نتيجة إطالة سنوات الدراسة وتغير البنية الاقتصادية؟',
      strongestObjection:
        'يعترض المنتقد قائلاً: «الأخلاق لا ينبغي أن تكون نسبية؛ فإذا كان زواج الصغيرة غير مقبول اليوم لما قد يسببه من ضرر نفسي وجسدي، ألا يجب أن يكون غير مقبول في كل زمان ولا سيما في حق نبي يُعدّ قدوة للبشرية؟»',
      historicalBackground:
        'قبل القرن العشرين لم يكن مفهوم «المراهقة الممتدة» موجوداً لا في الشرق ولا في الغرب. كانت الفتاة بعد بلوغها البيولوجي تُعدّ امرأةً كاملة تتحمل مسؤولية بيت وأسرة، وكان متوسط عمر الإنسان نفسه أقصر بكثير (حوالي ٣٥–٤٠ عاماً). وقد ساد الزواج المبكر في كل الحضارات القديمة: عند الرومان واليونان واليهود (التلمود) والمسيحيين في أوروبا الوسيطة وملوك إنجلترا وفرنسا. بل حتى في الولايات المتحدة الأمريكية عام ١٨٨٠م كان سن الرشد القانوني في ولايات عدة يتراوح بين ١٠ و١٢ عاماً، وفي ولاية ديلاوير كان ٧ سنوات! وقد خطب جبير بن مطعم عائشةَ قبل النبي ﷺ أصلاً، مما يثبت أنه كان أمراً مألوفاً ومقبولاً تماماً في مجتمعها.',
      assumptionsAnalysis:
        'يقع الاعتراض في مغالطتين:\n١. **مغالطة الإسقاط الحاضري (Presentism):** تقييم تصرف وقع في القرن السابع الميلادي بمعايير قانونية مستحدثة في القرن الحادي والعشرين مرتبطة بالاقتصاد الصناعي والتعليم الجامعي.\n٢. **الخلط بين «السن الرقمي» و«الأهلية والبلوغ وانتفاء الضرر»:** الشريعة الإسلامية لم تحدد سناً رقمياً واحداً جامداً يُفرض على كل عصر وبيئة، بل جعلت المدار على **البلوغ، والإطاقة الجسدية والنفسية، وانتفاء الضرر** (قاعدة: لا ضرر ولا ضرار)، وحق الفتاة في القبول والرفض، وتركت للسلطة التنظيمية في كل عصر تحديد الحد الأدنى الأنسب لبيئتها ومصلحة المجتمع.',
      logicalAnalysis:
        'الاختبار الأخلاقي الحقيقي للوقائع التاريخية يتمثل في ثلاثة أسئلة:\n١. **هل وقع إكراه؟** لا؛ فقد فرحت أسرة أبي بكر الصديق بهذا النسب، وحين خيّرها النبي ﷺ لاحقاً في سورة الأحزاب اختارته على الدنيا وزينتها، وظلت تحبه وتفخر به نصف قرن بعد وفاته.\n٢. **هل وقع ضرر نفسي أو جسدي؟** الواقع التاريخي يصرخ بالعكس تماماً! فإنه لم يَبنِ بها إلا بعد بلوغها واستعدادها، وكانت عائشة رضي الله عنها واحدة من أعظم الشخصيات العلمية والفكرية والقيادية في التاريخ الإسلامي: روت أكثر من ٢٢٠٠ حديث، واستفتاها كبار الصحابة، وكانت مرجعاً في الفقه والطب والشعر والأنساب!\n٣. **هل اعترض خصوم ذلك الزمان؟** قريش والمنافقون واليهود في المدينة كانوا يترصدون أي هفوة للنبي ﷺ لتشويهه (وقد أثاروا ضجة كبرى في قضية زواجه بزينب بنت جحش لأنها تخالف عرف التبني السائد)، لكنهم **لم ينبسوا ببنت شفة** حول زواجه من عائشة — وهذا دليل قطعي على أن المعيار الأخلاقي السائد لم يرَ في ذلك أي مخالفة!',
      quranHadithEvidence:
        '- قوله تعالى: ﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً﴾ [الروم: ٢١].\n- القاعدة الفقهية النبوية الثابتة في الموطأ وسنن ابن ماجه: «لَا ضَرَرَ وَلَا ضِرَارَ».\n- وفي صحيح مسلم عن عائشة رضي الله عنها: أن النبي ﷺ خيّرها لما نزلت آية التخيير: ﴿يَا أَيُّهَا النَّبِيُّ قُل لِّأَزْوَاجِكَ إِن كُنتُنَّ تُرِدْنَ الْحَيَاةَ الدُّنْيَا وَزِينَتَهَا﴾ [الأحزاب: ٢٨]، فقالت دون تردد: «فَإِنِّي أُرِيدُ اللَّهَ وَرَسُولَهُ وَالدَّارَ الْآخِرَةَ».\n- وفي صحيح البخاري: أنها كانت تروي أدقّ تفاصيل الحياة الأسرية والفقهية بعده، فكانت سبباً في نقل قرابة ربع الأحكام الفقهية الخاصة بالأسرة والعبادات إلى الأمة.',
      scientificHistoricalEvidence:
        'يُجمع المؤرخون المتخصصون في تاريخ الطفولة والأسرة (مثل فيليب أرييس وجوزيف جيس) على أن مفهوم سن الرشد القانوني الثابت عند ١٨ عاماً هو «نتاج اجتماعي حديث» ظهر مع انتشار المدارس الإلزامية والمجتمعات الصناعية في القرنين التاسع عشر والعشرين. كما يؤكد فقهاء المذاهب الأربعة (كابن حجر والنووي وابن تيمية) أن اشتراط البلوغ والقدرة وانتفاء الضرر قاعدة حاكمة في الزواج؛ فلا يثبت في الشرع إباحة الإضرار بصغيرة قط.',
      counterObjections:
        'قد يعترض معترض: «لكن بعض الباحثين المعاصرين شكّكوا في رواية السن (٦ و٩ سنوات) وقالوا إنها كانت أكبر سناً (١٧–١٩ سنة)!»\nوالجواب المنهجي المنصف: نعم، توجد اجتهادات تاريخية معاصرة تراجع تسلسل أعمار أسماء بنت أبي بكر وتصل إلى سن أكبر، لكن **القوة الحقيقية للموقف الإسلامي العلمي** أنه لا يحتاج للهروب من الرواية الصحيحة في البخاري ومسلم! فحتى على الرواية المعتمدة عند جمهور المحدثين، فإن الواقعة مفهومة تماماً ومقبولة أخلاقياً وتاريخياً في ضوء أعراف العالم كله قبل العصر الحديث، وانتفاء الضرر، والحكم المقطوع به في نضجها وعظمتها العلمية لاحقاً.',
      conclusion:
        'قضية زواج النبي ﷺ من عائشة رضي الله عنها تكشف بوضوح الفارق بين «نقد عقلي موضوعي» وبين «إسقاط عاطفي زمني». فحين نحتكم إلى معيار عدم الضرر والقبول والسياق التاريخي الموحّد لكل الحضارات، لا يتبقى في الاعتراض أي دليل يطعن في أخلاقية النبي ﷺ أو صدق رسالته، بل يظهر أثر هذا الزواج المبارك في حفظ نصف الدين العلمي والبيتي للأمة.',
    },
    references: [
      {
        id: 'ref-ma-1',
        title: 'فتح الباري بشرح صحيح البخاري',
        author: 'الحافظ ابن حجر العسقلاني (ت ٨٥٢هـ)',
        work: 'شروح السنة النبوية الصحيحة',
        details: 'كتاب النكاح — بيان ضابط البلوغ والإطاقة وعدم الضرر في الفقه الإسلامي.',
        kind: 'primary',
      },
      {
        id: 'ref-ma-2',
        title: 'سير أعلام النبلاء (ترجمة السيدة عائشة)',
        author: 'الإمام شمس الدين الذهبي (ت ٧٤٨هـ)',
        work: 'التراجم والتاريخ الإسلامي',
        details: 'توثيق المكانة العلمية والفقهية الفريدة لأم المؤمنين عائشة رضي الله عنها.',
        kind: 'primary',
      },
      {
        id: 'ref-ma-3',
        title: 'المنهاج شرح صحيح مسلم بن الحجاج',
        author: 'الإمام محيي الدين النووي (ت ٦٧٦هـ)',
        work: 'شروح الحديث والفقه',
        details: 'شرح باب تزوج النبي ﷺ عائشة وتحرير المسائل الفقهية المرتبطة بالأهلية.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['prophet-polygamy-and-zaynab-marriage', 'women-rights-sharia-context', 'prophet-sincerity-proofs-of-prophethood'],
    argumentTree: {
      id: 'ma-root',
      label: 'شبهة زواج النبي ﷺ من عائشة',
      role: 'claim',
      summary: 'الاعتراض القائم على فارق السن بمعايير القانون الحديث.',
      epistemicTag: 'philosophical_argument',
      details: 'تمييز دقيق بين الضابط الأخلاقي الثابت والأعراف الزمنية المتغيرة.',
      children: [
        {
          id: 'ma-r1',
          label: 'مغالطة الإسقاط الحاضري',
          role: 'response',
          summary: 'سن ١٨ ظاهرة صناعية حديثة؛ العالم كله قبل القرن ٢٠ اعتمد البلوغ.',
          epistemicTag: 'established_fact',
          details: 'توثيق القوانين الأوروبية والأمريكية حتى أواخر القرن ١٩.',
        },
        {
          id: 'ma-r2',
          label: 'انتفاء الضرر وعظمة الأثر',
          role: 'response',
          summary: 'لا إكراه، ولا ضرر، ولا اعتراض من أعدائه، وريادة علمية فذة لعائشة.',
          epistemicTag: 'established_fact',
          details: 'تخييرها في سورة الأحزاب وروايتها أكثر من ٢٢٠٠ حديث.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ma-1',
        claim: 'القول إن زواج النبي ﷺ بعائشة كان شذوذاً أخلاقياً في عصره',
        supportingEvidence: ['مخالفة الرقم لمتوسط عمر الزواج في القانون المعاصر'],
        counterArguments: ['خطبتها قبل النبي ﷺ لجبير بن مطعم', 'غياب أي اعتراض من خصومه لأكثر من ١٢ قرناً', 'شيوع الزواج المبكر عالمياً قبل العصر الصناعي', 'قواعد البلوغ والإطاقة وعدم الضرر'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الحكم على التاريخ يوجب توحيد المعيار وعدم الكيل بمكيالين مع شخصيات التراث الغربي والديني القديم.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ma-n1', label: 'زواج عائشة', type: 'doubt', summary: 'اعتراض السن بمقياس القرن ٢١.', x: 50, y: 18 },
        { id: 'ma-n2', label: 'السياق العالمي', type: 'response', summary: 'العرف السائد قبل العصر الصناعي.', x: 20, y: 48 },
        { id: 'ma-n3', label: 'لا ضرر ولا ضرار', type: 'response', summary: 'البلوغ والقبول والأثر العلمي.', x: 80, y: 48 },
        { id: 'ma-n4', label: 'ابن حجر والنووي', type: 'scholar', summary: 'تحرير ضوابط الأهلية الفقهية.', x: 34, y: 78 },
        { id: 'ma-n5', label: 'صمت الخصوم', type: 'argument', summary: 'عدم إنكار قريش ولا اليهود ١٢ قرناً.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ma-n1', to: 'ma-n2', relation: 'يفككه' },
        { from: 'ma-n1', to: 'ma-n3', relation: 'يضبطه' },
        { from: 'ma-n3', to: 'ma-n4', relation: 'فصّله' },
        { from: 'ma-n2', to: 'ma-n5', relation: 'يؤيده' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'prophet-polygamy-and-zaynab-marriage',
    slug: 'prophet-polygamy-and-zaynab-marriage',
    title: 'لماذا تعدّدت زوجات النبي ﷺ؟ وما حقيقة زواجه بزينب بنت جحش؟',
    subtitle: 'تفنيد روايات القصاصين الواهية وبيان المقاصد التشريعية والاجتماعية للبيوت النبوية',
    topicId: 'prophethood-seerah',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم النبوة والسيرة',
    summary:
      'يُجيب المقال على اعتراض النصارى والمستشرقين حول تعدد زوجات النبي ﷺ وزواجه بزينب بنت جحش رضي الله عنها، مستعرضاً الحقائق الزمنية للزواج الأحادي الطويل مع خديجة، والمقاصد السياسية والتشريعية للزيجات اللاحقة، ومُبطلاً القصة الموضوعة حول سبب زواجه بزينب.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'حقيقة زمنية حاسمة',
        category: 'established_fact',
        statement: 'قضى النبي ﷺ زهرة شبابه (٢٥ سنة إلى ٥٠ سنة) متزوجاً بامرأة واحدة فقط هي خديجة رضي الله عنها وكانت تكبره سناً وثيّباً ذات أولاد، ولم يعدد إلا في العقد الأخير من عمره.',
      },
      {
        label: 'نقد الرواية الموضوعة',
        category: 'scholarly_interpretation',
        statement: 'القصة المتداولة حول «رؤية زينب صدفةً والانجذاب لها» مرفوضة سنداً ومتناً بإجماع المحققين؛ فزينب بنت عمته أميمة رضي الله عنها وكان يعرفها منذ طفولتها.',
      },
    ],
    sections: {
      introduction:
        'يُكرّر بعض النصارى والمشككين أن تعدد زوجات النبي محمد ﷺ — وخصوصاً زواجه من زينب بنت جحش التي كانت متزوجةً بزيد بن حارثة (ابنه بالتبني سابقاً) — ينمّ عن نزعة شهوانية تتنافى مع قداسة النبوة. ويعتمد هذا الاعتراض غالباً على اجتزاء الأرقام وتداول قصص غير صحيحة من كتب التاريخ المرسلة.',
      disputePoint:
        'المطلوب بحثه بموضوعية هو: هل يساند «الجدول الزمني الكامل» و«نوعية الزوجات» و«نصوص القرآن الصريحة» فرضية الشهوة الشخصية، أم يكشفها بوصفها قراءة سطحية مغالِطة للوقائع؟',
      strongestObjection:
        'يقول المعترض: «في الوقت الذي حُدّد فيه التعدد للأمة بأربع زوجات، كان للنبي أكثر من ذلك، كما أن آية الأحزاب تتحدث عن إخفاء أمر في نفسه خشية كلام الناس؛ فكيف لا يُستثار التساؤل؟»',
      historicalBackground:
        'تُبيّن السيرة النبوية أن النبي ﷺ تزوّج خديجة رضي الله عنها في الخامسة والعشرين من عمره، ولم يتزوج عليها غيرها طوال ٢٥ عاماً حتى ماتت وهو في الخمسين! ولو كان مدفوعاً بالشهوة لعدد في سن الشباب في بيئة عربية لا تنكر التعدد أصلاً. ثم لما تزوّج بعد الخمسين، لم تكن في زوجاته بكرٌ سوى عائشة رضي الله عنها؛ أما الباقيات فكُنّ أرامل ومطلقات مسنّات أو ذوات أولاد (كسودة بنت زمعة التي تزوجها بعد موت خديجة لتأوي بيته، وأم سلمة الأرملة ذات الأيتام، وجويرية وصفية وأم حبيبة بنت أبي سفيان التي كان لزواجها أثر كبير في تأليف قلوب قبائل كاملة وحقن الدماء).',
      assumptionsAnalysis:
        'تكشف قراءة قصة **زينب بنت جحش** رضي الله عنها بطلان الفرضية التبشيرية من جذورها:\n١. **زينب بنت عمته** أميمة بنت عبد المطلب، نشأت تحت عينيه في مكة، فلو كان يريدها لنفسه لتزوجها قبل أن يخطبها هو بنفسه لمولاه زيد بن حارثة!\n٢. حين أراد زيد تطليقها بعد عدم التوافق الاجتماعي بينهما، قال له النبي ﷺ: «أمسِك عليك زوجك واتقِ الله».\n٣. أما قوله تعالى: ﴿وَتُخْفِي فِي نَفْسِكَ مَا اللَّهُ مُبْدِيهِ وَتَخْشَى النَّاسَ﴾ فقد فسّره المحققون كابن كثير والشنقيطي وابن حجر بأنه كان يعلم بوحي الله أنه سيتزوجها لإبطال عادة «التبني» الجاهلية المتجذّرة في العرب، لكنه تهيّب تشنيع المنافقين عليه بأن «محمداً تزوج طليقة ابنه»!',
      logicalAnalysis:
        'أما لماذا استُثني النبي ﷺ من حصر الأربع (مع النهي الصارم عن طلاق زوجاته للتبديل بهن: ﴿لَا يَحِلُّ لَكَ النِّسَاءُ مِن بَعْدُ وَلَا أَن تَبَدَّلَ بِهِنَّ مِنْ أَزْوَاجٍ﴾ [الأحزاب: ٥٢])؟\nالسبب واضح في المقصد التشريعي والاجتماعي: كُنّ «أمهات المؤمنين» لا يحل لأحد نكاحهن من بعده، وشكّلت بيوته المتعددة من قبائل مختلفة **مدرسةً لنقل فقه الأسرة والعبادة** إلى أقاليم العرب، وتجسيداً للمصاهرة السياسية الهادفة للسلام الاجتماعي لا الهوى الشخصي. وحين خُيّرن في آية الأحزاب: إن كُنّ يردن الدنيا ومتاعها يطلقهن بجميل، أو يبقين معه في حياة الشظف والتواضع، اخترنه جميعاً بلا استثناء.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿فَلَمَّا قَضَىٰ زَيْدٌ مِّنْهَا وَطَرًا زَوَّجْنَاكَهَا لِكَيْ لَا يَكُونَ عَلَى الْمُؤْمِنِينَ حَرَجٌ فِي أَزْوَاجِ أَدْعِيَائِهِمْ إِذَا قَضَوْا مِنْهُنَّ وَطَرًا﴾ [الأحزاب: ٣٧].\n- قوله سبحانه: ﴿مَّا كَانَ مُحَمَّدٌ أَبَا أَحَدٍ مِّن رِّجَالِكُمْ وَلَٰكِن رَّسُولَ اللَّهِ وَخَاتَمَ النَّبِيِّينَ﴾ [الأحزاب: ٤٠].\n- وفي صحيح البخاري عن أنس رضي الله عنه قال: «تَزَوَّجَ النَّبِيُّ ﷺ زَيْنَبَ بِوَحْيٍ مِنَ اللَّهِ» (وكانت تفخر فتقول: زوّجكنّ أهاليكنّ وزوّجني الله من فوق سبع سماوات!).\n- وفي صحيح مسلم عن عائشة رضي الله عنها: «لَوْ كَانَ مُحَمَّدٌ ﷺ كَاتِمًا شَيْئًا مِمَّا أُنْزِلَ عَلَيْهِ لَكَتَمَ هَذِهِ الْآيَةَ: ﴿وَتُخْفِي فِي نَفْسِكَ مَا اللَّهُ مُبْدِيهِ﴾».',
      scientificHistoricalEvidence:
        'تُؤكد كتب التراث المقارن أن تعدد الزوجات كان معروفاً ومألوفاً لدى أنبياء العهد القديم نفسه (كإبراهيم ويعقوب وموسى وداود وسليمان)، إذ لم تكن هناك شريعة سماوية قبله تمنع التعدد منعاً مطلقاً؛ بل إن الإسلام هو الذي **قيّد التعدد** المفتوح بأربع مع اشتراط العدل الدقيق، في حين كان شائعاً في الجاهلية بلا حد.',
      counterObjections:
        'قد يعترض معترض: «لكن ألم يذكر الطبري أو بعض كتب التفسير قصة نظرة النبي ﷺ إلى زينب؟»\nوالجواب: الإمام الطبري نفسه جمع الروايات بإسنادها لينظر فيها أهل العلم؛ وقد حكم أئمة الحديث والتفسير (كابن كثير، والقاضي عياض، وابن حجر، والذهبي) على تلك القصة بـ**الضعف والبطلان** لأنها من طريق مقاتل أو الواقدي أو مرسلات منقطعة تخالف الحقائق الثابتة؛ فقد كانت زينب بنت عمته وكان يراها قبل نزول الحجاب، بل هو الذي خطبها وأمهرها بنفسه لزيد!',
      conclusion:
        'لو أُنصِف تاريخ السيرة لكان التعدد في حياة النبي ﷺ برهاناً على **عفته وحكمته** لا نقيضهما: زواج أحادي كامل طوال الشباب، ثم بيوت متعددة في الكهولة لأرامل ومطلقات لحماية المجتمع وتأليف القبائل وإلغاء جاهلية التبني وتبليغ فقه الأسرة؛ بينما سقطت قصص القصاصين تحت مطرقة الإسناد والمنطق.',
    },
    references: [
      {
        id: 'ref-zm-1',
        title: 'تفسير القرآن العظيم (سورة الأحزاب: ٣٧)',
        author: 'الحافظ إسماعيل بن كثير (ت ٧٧٤هـ)',
        work: 'التفسير بالمأثور',
        details: 'تفنيد الروايات الواهية حول زواج زينب وتحقيق الحكمة التشريعية في إبطال التبني.',
        kind: 'primary',
      },
      {
        id: 'ref-zm-2',
        title: 'زاد المعاد في هدي خير العباد',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'السيرة النبوية والفقه',
        details: 'تحرير أخبار زوجات النبي ﷺ والحكم الاجتماعية والتشريعية لكل زواج.',
        kind: 'primary',
      },
      {
        id: 'ref-zm-3',
        title: 'الشفا بتعريف حقوق المصطفى',
        author: 'القاضي عياض اليحصبي (ت ٥٤٤هـ)',
        work: 'دلائل النبوة',
        details: 'دفع المطاعن الموجهة إلى بيوت النبوة وتنزيهها عن أخبار القصاصين.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['prophet-marriage-aisha-historical-analysis', 'women-rights-sharia-context', 'prophet-sincerity-proofs-of-prophethood'],
    argumentTree: {
      id: 'zm-root',
      label: 'تعدد الزوجات وقصة زينب بنت جحش',
      role: 'claim',
      summary: 'هل كان التعدد وزواج زينب دليلاً على الشهوة؟',
      epistemicTag: 'scholarly_interpretation',
      details: 'اختبار زمني وحديثي لحقيقة البيوت النبوية.',
      children: [
        {
          id: 'zm-r1',
          label: 'زواج أحادي ٢٥ عاماً ثم أرامل',
          role: 'response',
          summary: 'خديجة وحدها حتى الخمسين، ثم زيجات تشريعية واجتماعية وسياسية.',
          epistemicTag: 'established_fact',
          details: 'تناقض صارخ مع فرضية الهوى الشخصي.',
        },
        {
          id: 'zm-r2',
          label: 'إبطال عادة التبني في زينب',
          role: 'response',
          summary: 'كانت ابنة عمته؛ تزوجها بوحي لهدم عرف جاهلي، وسقطت القصة الواهية سنداً.',
          epistemicTag: 'established_fact',
          details: 'توثيق ابن كثير والقاضي عياض وشهادة عائشة في مسلم.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-zm-1',
        claim: 'القول إن قصة «النظرة الفجائية» لزينب تثبت هوى شخصياً',
        supportingEvidence: ['روايات تاريخية غير محققة منقولة في بعض كتب التفسير'],
        counterArguments: ['ضعف السند والانقطاع بإجماع المحققين', 'زينب ابنة عمته وكان يعرفها منذ صغرها', 'هو من خطبها لزيد بنفسه', 'صريح النص القرآني بتعليل إبطال التبني'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'لا يُحتجّ في نقد السيرة برواية مرسلة ضعيفة تخالف القرآن والصحيحين والمنطق التاريخي.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'zm-n1', label: 'تعدد الزوجات وزينب', type: 'doubt', summary: 'اتهام الشهوة وتجاوز الحد.', x: 50, y: 18 },
        { id: 'zm-n2', label: 'زواج خديجة', type: 'response', summary: '٢٥ سنة أحادياً في عز الشباب.', x: 20, y: 48 },
        { id: 'zm-n3', label: 'إبطال التبني', type: 'response', summary: 'حكمة تشريعية صريحة (الأحزاب: ٣٧).', x: 80, y: 48 },
        { id: 'zm-n4', label: 'ابن كثير', type: 'scholar', summary: 'إسقاط الروايات الموضوعة.', x: 34, y: 78 },
        { id: 'zm-n5', label: 'ابن القيم', type: 'scholar', summary: 'مقاصد الزيجات في زاد المعاد.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'zm-n1', to: 'zm-n2', relation: 'ينقضه' },
        { from: 'zm-n1', to: 'zm-n3', relation: 'يفسّره' },
        { from: 'zm-n3', to: 'zm-n4', relation: 'حقّقه' },
        { from: 'zm-n2', to: 'zm-n5', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'banu-qurayza-and-ghazawat-ethics',
    slug: 'banu-qurayza-and-ghazawat-ethics',
    title: 'غزوات النبي ﷺ وحادثة بني قريظة: بين عدالة الحرب واتهامات العنف',
    subtitle: 'دراسة قانونية وتاريخية لمواثيق المدينة، الخيانة العظمى زمن الخندق، وضوابط القتال النبوية',
    topicId: 'prophethood-seerah',
    difficulty: 'متقدم',
    readingTimeMinutes: 14,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم النبوة والسيرة',
    summary:
      'تفنّد الدراسة شبهة العنف والإبادة الجماعية المثارة حول غزوات السيرة النبوية وحادثة بني قريظة، مبرزةً السياق الدفاعي، وتحكيم سعد بن معاذ برضا اليهود أنفسهم، وتطبيق عقوبة الخيانة العظمى على المقاتلين البالغين فقط بما يوافق شريعة التوراة ذاتها.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'توصيف الواقعة قانونياً',
        category: 'established_fact',
        statement: 'حادثة بني قريظة لم تكن اعتداءً دينياً على أقلية مسالمة، بل عقوبة عسكرية على «خيانة عظمى» ومحاولة طعن المدينة من الخلف أثناء حصار الأحزاب.',
      },
      {
        label: 'المعيار القانوني للقتل',
        category: 'established_fact',
        statement: 'من أصدر الحكم هو «سعد بن معاذ» حليفهم الذي رضوه هم حَكَماً، واقتصر على المقاتلين البالغين دون النساء والأطفال، وطابق نص سفر التثنية (٢٠: ١٠-١٤) في شريعتهم.',
      },
    ],
    sections: {
      introduction:
        'يُصوّر بعض الملاحدة والمنصّرين السيرة النبوية في المدينة المنورة وكأنها سلسلة من الغزوات الدموية غير المبرّرة، ويضربون بحادثة «بني قريظة» المثل الأبرز لاتهام النبي ﷺ بالقسوة أو «الإبادة الجماعية». لكن قراءة الحادثة ضمن قوانين الحرب القديمة والحديثة، ومقارنتها بحقائق الأعداد والسياق الدفاعي، تُظهر صورةً معاكسة تماماً.',
      disputePoint:
        'الفصل الجوهري هو بين «القتل العنصري أو الإكراه الديني» (وهو محرّم قطعاً في الإسلام) وبين «ردّ العدوان ومعاقبة الخيانة العسكرية العظمى» أثناء حرب إبادة كانت تهدد المدينة بأكملها.',
      strongestObjection:
        'يقول المعترض: «حتى لو خانت قبيلةٌ عهداً سياسياً، ألم يكن إعدام مئات الرجال قسوةً مفرطة لا تليق برحمة نبيٍّ بُعث رحمةً للعالمين؟»',
      historicalBackground:
        'أمضى النبي ﷺ والمسلمون **١٣ عاماً في مكة** صابرين على التعذيب والحصار ومصادرة الأموال دون قتال. وحين هاجروا إلى المدينة أرسى النبي ﷺ **«صحيفة المدينة»** — وهي أقدم وثيقة تعايش دستورية معروفة — نصّت على أن اليهود والمسلمين «أمة واحدة» يدفعون العدوان معاً ولهم حرية دينهم. ولكن في العام الخامس للهجرة، حشدت قريش والقبائل العربية **عشرة آلاف مقاتل** لاقتلاع المدينة من جذورها (غزوة الخندق/الأحزاب)، وفي أشد لحظات الخطر نقض بنو قريظة العهد وتآمروا مع المحاصرين لاقتحام بيوت النساء والأطفال من الخلف! وقد وصف القرآن هول تلك اللحظة: ﴿إِذْ جَاءُوكُم مِّن فَوْقِكُمْ وَمِنْ أَسْفَلَ مِنكُمْ وَإِذْ زَاغَتِ الْأَبْصَارُ وَبَلَغَتِ الْقُلُوبُ الْحَنَاجِرَ﴾.',
      assumptionsAnalysis:
        'تنهار تهمة «الإبادة» عند فحص أربع حقائق:\n١. **من أصدر الحكم؟** حين استسلم بنو قريظة لم يصدر النبي ﷺ حكماً انفرادياً، بل نزلوا على حُكم **سعد بن معاذ** سيد الأوس (حليفهم القديم)، وهو الذي حكم بقتل المقاتلين وسبي الذرية كعقوبة خيانة عسكرية.\n٢. **أين طُبّقت العقوبة؟** لم يُقتل طفل ولا امرأة ولا شيخ عاجز! بل استُثني حتى البالغون الذين لم يشاركوا في الخيانة (مثل عطية القرظي ومن اعتزلهم).\n٣. **ما شريعتهم هم أنفسهم؟** حكم سعد طابق بدقة قانون الحرب في **التوراة نفسها** (سفر التثنية ٢٠: ١٠-١٤) التي تقضي بقتل ذكور المدينة المحاربة الممتنعة بعد الحصار واستحياء النساء والأطفال!\n٤. **قانون الخيانة العظمى:** تعاقب أعرق الديمقراطيات المعاصرة على «الخيانة العظمى والتآمر مع العدو زمن الحرب» بأقصى العقوبات (الإعدام أو المؤبد)، وقد وقعت أحداث أشد قسوة في الحروب العالمية والغربية الحديثة.',
      logicalAnalysis:
        'على مستوى «السيرة كلها»، تكفي الإحصائية التاريخية لإسقاط دعوى الدموية:\nخلال عشر سنوات كاملة من الصراع في الجزيرة العربية (نحو ٢٧ غزوة وعشرات السرايا)، كم بلغ مجموع القتلى من المسلمين وأعدائهم معاً في كل تلك المعارك؟ أشارت الدراسات المحصية لأرقام السيرة الموثقة إلى أن مجموع قتلى الطرفين طوال العقد بأكمله لم يتجاوز بضع مئات إلى قرابة ألف شخص تقريباً! وهو رقم ضئيل جداً مقارنةً بحروب الإمبراطوريات في عصرها أو الحروب الدينية الأوروبية، ما يثبت أن الغاية كانت **الردع وحماية الدعوة وحقن الدماء** (وقد عفا عن أهل مكة يوم الفتح الأعظم وقال: «اذهبوا فأنتم الطلقاء» وفق ما أورده أهل السيرة).',
      quranHadithEvidence:
        '- قوله تعالى: ﴿وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ﴾ [الأنبياء: ١٠٧].\n- قوله سبحانه في الخندق: ﴿وَأَنزَلَ الَّذِينَ ظَاهَرُوهُم مِّنْ أَهْلِ الْكِتَابِ مِن صَيَاصِيهِمْ وَقَذَفَ فِي قُلُوبِهِمُ الرُّعْبَ فَرِيقًا تَقْتُلُونَ وَتَأْسِرُونَ فَرِيقًا﴾ [الأحزاب: ٢٦].\n- وفي صحيح البخاري ومسلم: قصة تحكيم سعد بن معاذ رضي الله عنه في بني قريظة برضاهم.\n- وفي صحيح مسلم (وصايا الحرب النبوية): «اغْزُوا وَلَا تَغُلُّوا وَلَا تَغْدِرُوا وَلَا تُمَثِّلُوا وَلَا تَقْتُلُوا وَلِيدًا»، وفي الصحيحين نهيه الصارم عن قتل النساء والصبيان في الحرب.',
      scientificHistoricalEvidence:
        'ينبّه المؤرخون المعاصرون (مثل مونتغمري وات وكارين أرمسترونغ، وكذلك باحثون مسلمون كبركات أحمد ومحمد حميد الله) إلى أن معاملة بني قريظة يجب أن تُفهم حصراً كـ«قضية سياسية-عسكرية في حرب وجودية» لا كـ«موقف ديني معادٍ لليهود»؛ والدليل القاطع بقاء يهود المدينة الذين أوفوا بعهودهم آمنين، بل إن النبي ﷺ مات ودرعه مرهونة عند يهودي في المدينة نفسه!',
      counterObjections:
        'قد يعترض معترض: «لكن ألم تكن هناك أعداد مبالَغ فيها في بعض كتب السيرة (٦٠٠–٩٠٠ رجل)؟»\nوالجواب: حقّق بعض الباحثين المعاصرين (بناءً على نصوص ابن إسحاق والقرآن) أن الرقم الوارد (٤٠٠–٧٠٠ أو أكثر قليلاً) يُراجع أحياناً من جهة طاقة الحصن، غير أن الرد الأصولي الأمتن لا يحتاج للإنكار؛ لأن **مسؤولية المقاتلين البالغين عن الخيانة العظمى** لا تتغير بمجرد التقدير العددي طالما التُزم بإنزال العقوبة على المحاربين فقط دون المدنيين، وبالتحكيم الذي رضوا به أنفسهم.',
      conclusion:
        'الجمع بين «الرحمة» و«العدل الرادع» هو كمال الأخلاق النبوية؛ فالرحمة التي تتساهل مع خيانة مسلحة تكاد تبيد النساء والأطفال ليست فضيلة، بل تفريط. وحين نضع حادثة بني قريظة وغزوات السيرة في سياقها العسكري والقانوني ونقارنها بعفو فتح مكة ووصايا منع قتل المدنيين، يظهر بجلاء علوّ الأخلاق الحربية في الإسلام.',
    },
    references: [
      {
        id: 'ref-bq-1',
        title: 'الجامع الصحيح (كتاب المغازي)',
        author: 'الإمام محمد بن إسماعيل البخاري / مسلم بن الحجاج',
        work: 'الصحيحان',
        details: 'رواية تحكيم سعد بن معاذ في بني قريظة ووصايا النهي عن قتل النساء والصبيان.',
        kind: 'primary',
      },
      {
        id: 'ref-bq-2',
        title: 'زاد المعاد في هدي خير العباد (المجلد الثالث: المغازي)',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'فقه السيرة والمغازي',
        details: 'استنباط الفقه القانوني والحربي من غزوة الأحزاب وحصار بني قريظة.',
        kind: 'primary',
      },
      {
        id: 'ref-bq-3',
        title: 'الرحيق المختوم',
        author: 'صفي الرحمن المباركفوري',
        work: 'السيرة النبوية المعاصرة',
        details: 'سرد موثق لتسلسل الغزوات وصحيفة المدينة والعفو العام يوم فتح مكة.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['islam-spread-by-sword', 'prophet-sincerity-proofs-of-prophethood', 'prophet-polygamy-and-zaynab-marriage'],
    argumentTree: {
      id: 'bq-root',
      label: 'حادثة بني قريظة وغزوات السيرة',
      role: 'claim',
      summary: 'هل كانت عقوبة بني قريظة عنفاً دينياً أم عدالة حربية؟',
      epistemicTag: 'established_fact',
      details: 'تحليل قانوني لسياق الخيانة العظمى زمن حصار الخندق.',
      children: [
        {
          id: 'bq-r1',
          label: 'خيانة عظمى لا اضطهاد ديني',
          role: 'response',
          summary: 'نقض صحيفة المدينة أثناء حصار ١٠ آلاف مقاتل لإبادة المدينة.',
          epistemicTag: 'established_fact',
          details: 'بقي اليهود المسالمون آمنين ومات النبي ﷺ ودرعه مرهونة عند يهودي.',
        },
        {
          id: 'bq-r2',
          label: 'تحكيم سعد وقانون التوراة',
          role: 'response',
          summary: 'حكم بها حليفهم الذي رضوه، وطُبّقت على المحاربين فقط دون المدنيين.',
          epistemicTag: 'established_fact',
          details: 'مطابقة تامة لنص سفر التثنية ٢٠: ١٠-١٤ وأخلاقيات الحرب النبوية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-bq-1',
        claim: 'القول إن حادثة بني قريظة كانت إبادة جماعية دينية',
        supportingEvidence: ['تنفيذ حكم القتل في ذكور مقاتلين من القبيلة'],
        counterArguments: ['نقضهم لميثاق المدينة أثناء حصار الأحزاب', 'تحكيم سعد بن معاذ برضاهم هم', 'استثناء النساء والأطفال وغير المحاربين', 'مطابقة الحكم لشريعة التوراة ذاتها', 'ضآلة عدد القتلى عبر عشر سنوات وعفو فتح مكة'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الحرب الدفاعية وعقاب الخيانة المسلحة لا يُخلط بينهما وبين الإكراه الديني.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'bq-n1', label: 'بني قريظة', type: 'doubt', summary: 'اتهام العنف والإبادة الدينية.', x: 50, y: 18 },
        { id: 'bq-n2', label: 'خيانة الخندق', type: 'response', summary: 'نقض الميثاق وقت الحصار.', x: 20, y: 48 },
        { id: 'bq-n3', label: 'تحكيم سعد', type: 'response', summary: 'حكم حليفهم وفق قانون التوراة.', x: 80, y: 48 },
        { id: 'bq-n4', label: 'ابن القيم', type: 'scholar', summary: 'فقه المغازي في زاد المعاد.', x: 34, y: 78 },
        { id: 'bq-n5', label: 'فتح مكة', type: 'argument', summary: 'عفو عام ينفي دعوى الدموية.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'bq-n1', to: 'bq-n2', relation: 'سببه الحقيقي' },
        { from: 'bq-n1', to: 'bq-n3', relation: 'شرعيته' },
        { from: 'bq-n2', to: 'bq-n4', relation: 'وثّقه' },
        { from: 'bq-n3', to: 'bq-n5', relation: 'يكمله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'prophetic-miracles-and-biblical-prophecies',
    slug: 'prophetic-miracles-and-biblical-prophecies',
    title: 'معجزات النبي ﷺ وبشارات الكتب السابقة: كيف نثبت النبوة عقلاً ونقلاً؟',
    subtitle: 'بيان تواتر المعجزات الحسية، حكمة المعجزة القرآنية الباقية، والنبوءات في التوراة والإنجيل',
    topicId: 'prophethood-seerah',
    difficulty: 'متقدم',
    readingTimeMinutes: 14,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم النبوة والسيرة',
    summary:
      'يفنّد المقال شبهة النصارى والمشككين القائلة إن محمداً ﷺ لم يأتِ بمعجزة وإن الكتب السابقة لم تبشر به، ويوضح بالأسانيد الصحيحة الفرق بين المعجزة الباقية والآيات المقترحة تعنّتاً، ويفحص المعجزات الحسية المتواترة المعنى وأبرز البشارات الكتابية بموضوعية.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'تفريق قرآني دقيق',
        category: 'scholarly_interpretation',
        statement: 'القرآن لم ينفِ وقوع معجزات للنبي ﷺ، وإنما ردّ «الآيات المقترحة تعنّتاً» (كطلب بيت من ذهب أو شق الأرض أنهاراً) لأن سنة الله في الأمم السابقة استئصال المكذبين بعدها.',
      },
      {
        label: 'تواتر المعنى في المعجزات',
        category: 'established_fact',
        statement: 'تواترت المعجزات الحسية للنبي ﷺ معنوياً عبر مئات الصحابة في الصحيحين (انشقاق القمر، نبع الماء من بين أصابعه، تكثير الطعام، الإخبار بالغيوب المتحققة) إضافةً إلى معجزته الخالدة: القرآن الكريم.',
      },
    ],
    sections: {
      introduction:
        'يُثير النصارى وبعض الملاحدة شبهتين متكاملتين لنفي نبوة محمد ﷺ: الأولى تقول «إن القرآن نفسه يعترف أن محمداً لم يقم بمعجزات حسية كما فعل موسى وعيسى»، والثانية تنفي «وجود أي بشارة واضحة به في التوراة والإنجيل رغم دعوى القرآن أنه مكتوب عندهم».',
      disputePoint:
        'المطلوب تحريره هو: ماذا يعني القرآن برفض بعض طلبات قريش؟ وهل تواترت المعجزات الحسية والنبوءات المستقبلية عن النبي ﷺ؟ وما المنهج الصحيح في قراءة نصوص البشارات في الكتاب المقدس؟',
      strongestObjection:
        'يقول المعترض: «في سورة الإسراء يطلب المشركون آيات مادية فيُردّ عليهم بأنه مجرد بشر رسول، كما أن النبوءات التي يستشهد بها المسلمون في العهدين القديم والجديد لها تفسيرات مسيحية ويهودية مختلفة تماماً.»',
      historicalBackground:
        'لم يغفل علماء الإسلام هذه الأسئلة منذ القرون الأولى، فصنّف الإمام البيهقي «دلائل النبوة» وألّف شيخ الإسلام ابن تيمية «الجواب الصحيح»، وصولاً إلى الشيخ رحمت الله الكيرنوي في «إظهار الحق». وقد فرّقوا جميعاً بين المعجزة الموقوتة التي يراها جيل واحد ثم تصبح خبراً تاريخياً، وبين المعجزة العقلية الخالدة (القرآن) التي تتحدى كل جيل إلى قيام الساعة.',
      assumptionsAnalysis:
        'تكمن مغالطة الشبهة الأولى في **قراءة آيات التعنّت معزولةً عن غيرها**:\nقريش لم تطلب آية لتؤمن، بل طلبت آيات استهزاء وتعجيز (أن يرقى في السماء وينزل كتاباً يلمسونه بأيديهم، أو يجعل لهم جنة من نخيل وعنب أو بيتاً من زخرف). وسنة الله التاريخية أن الأمم التي طُلبت فيها آية اقتراحية ثم كذّبت أُهلكت بعذاب الاستئصال (مثل ثمود في ناقة صالح)، فأراد الله برحمته لهذه الأمة الخاتمة ألا تُهلك، وأيّد نبيها ﷺ بمعجزات حسية كثيرة واقعية شهدها المئات والآلاف!',
      logicalAnalysis:
        'أما البشارات الكتابية فينبغي قراءتها بمنطق «اجتماع الصفات الفارقة» لا التأويل المتكلف:\n١. **سفر التثنية (١٨: ١٨):** «أُقيم لهم نبياً من وسط إخوتهم مثلك...»؛ فإخوة بني إسرائيل (أبناء إسحاق) هم **أبناء إسماعيل**، والنبي المماثل لموسى هو الذي جاء بشريعة ودولة وحكم وهجرة ومات موتاً طبيعياً ودُفن (وهو ما ينطبق على محمد ﷺ أدقّ من انطباقه على عيسى عليه السلام في التصور المسيحي الذي يجعله إلهاً مصلوباً بلا شريعة جديدة مستقلة!).\n٢. **سفر إشعياء (٤٢: ١-١٦):** حديث صريح عن «عبدي ومختاري» الذي يُخرج الحق للأمم ولا يضعف حتى يضع الحق في الأرض، وتسبّح له **ديار قيدار** وسكان **سالِع** (وسالِع جبل مشهور في المدينة المنورة، وقيدار أحد أبرز أبناء إسماعيل وجدّ العرب في التوراة!).\n٣. **البارقليط في إنجيل يوحنا (١٤-١٦):** يُبشّر المسيح بـ«بارقليط آخر» يأتي من بعده، ويُعلّمهم كل شيء، ولا يتكلم من نفسه بل بما يسمع — وهو وصف مطابق لمفهوم الوحي النبوي (﴿وَمَا يَنطِقُ عَنِ الْهَوَىٰ ۝ إِنْ هُوَ إِلَّا وَحْيٌ يُوحَىٰ﴾).',
      quranHadithEvidence:
        '- قوله تعالى: ﴿اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ﴾ [القمر: ١].\n- قوله سبحانه: ﴿وَمَا مَنَعَنَا أَن نُّرْسِلَ بِالْآيَاتِ إِلَّا أَن كَذَّبَ بِهَا الْأَوَّلُونَ﴾ [الإسراء: ٥٩].\n- قوله عز وجل: ﴿غُلِبَتِ الرُّومُ ۝ فِي أَدْنَى الْأَرْضِ وَهُم مِّن بَعْدِ غَلَبِهِمْ سَيَغْلِبُونَ ۝ فِي بِضْعِ سِنِينَ﴾ [الروم: ٢-٤] — وهي نبوءة غيبية تحققت بدقة رغم استحالتها السياسية آنذاك!\n- قوله تعالى: ﴿وَمُبَشِّرًا بِرَسُولٍ يَأْتِي مِن بَعْدِي اسْمُهُ أَحْمَدُ﴾ [الصف: ٦]، و﴿يَجِدُونَهُ مَكْتُوبًا عِندَهُمْ فِي التَّوْرَاةِ وَالْإِنجِيلِ﴾ [الأعراف: ١٥٧].\n- وفي الصحيحين: تواتُر معنوي لنبع الماء من بين أصابعه ﷺ حتى شرب قرابة ١٤٠٠ صحابي يوم الحديبية، وتكثير الطعام في الخندق، وإخباره ﷺ بفتح كنوز كسرى وقيصر، وبأن الحفاة العراة رعاء الشاء سيتطاولون في البنيان!',
      scientificHistoricalEvidence:
        'في قضية المعجزات الحسية، استدلّ علماء الحديث بأنها لم تُروَ عن راوٍ واحد معزول، بل بلغت «التواتر المعنوي»؛ فقد رواها عشرات الصحابة في وقائع متعددة علنية أمام مئات الرجال، كما أن نبوءة «تطاول الحفاة العراة في البنيان» و«انتشار الإسلام إلى مشارق الأرض ومغاربها» ونبوءة «غلبة الروم» وقائع تاريخية مشهودة اليوم عياناً.',
      counterObjections:
        'قد يعترض معترض: «لماذا ترفض الكنيسة تفسيركم للتثنية وإشعياء والبارقليط؟»\nوالجواب: هذا طبيعي في الخلاف اللاهوتي؛ فاليهود أيضاً يرفضون تفسير المسيحيين لنبوءات العهد القديم في شخص المسيح نفسه! لكن الحجة الإسلامية تقوم على **المقارنة النصية الموضوعية**: أيّ شخص تاريخي يجمع بين: (النسب الإسماعيلي في قيدار + المثلية لموسى + مجيء شريعة وحكم + القتال والإخراج من دياره + عدم النطق عن الهوى + خلود الرسالة)؟ إنها أوصاف تتكامل وتتحقق بأدق وجه في النبي الخاتم ﷺ.',
      conclusion:
        'تتآزر في إثبات نبوة محمد ﷺ ثلاث دوائر برهانية: **المعجزة العقلية الخالدة** (القرآن الكريم)، و**المعجزات الحسية والنبوءات الغيبية المتواترة** في الصحيحين والتاريخ، و**البشارات المتقاطعة** في التوراة والإنجيل؛ فلا يبقى لمشكك حجةٌ بدعوى غياب الدليل.',
    },
    references: [
      {
        id: 'ref-pm-1',
        title: 'دلائل النبوة ومعرفة أحوال صاحب الشريعة',
        author: 'الإمام أبو بكر البيهقي (ت ٤٥٨هـ)',
        work: 'علم دلائل النبوة',
        details: 'توثيق المعجزات الحسية والنبوءات الغيبية بالأسانيد المتصلة.',
        kind: 'primary',
      },
      {
        id: 'ref-pm-2',
        title: 'الجواب الصحيح لمن بدّل دين المسيح',
        author: 'شيخ الإسلام ابن تيمية (ت ٧٢٨هـ)',
        work: 'مقارنة الأديان',
        details: 'تحليل بشارات التوراة والإنجيل والرد على اعتراضات النصارى.',
        kind: 'primary',
      },
      {
        id: 'ref-pm-3',
        title: 'إظهار الحق',
        author: 'الشيخ رحمت الله الكيرنوي (ت ١٣٠٨هـ)',
        work: 'مقارنة الأديان',
        details: 'مناقشة علمية دقيقة لنصوص البشارات في العهدين القديم والجديد.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['prophet-sincerity-proofs-of-prophethood', 'jesus-and-revelation-comparative', 'quran-source-authorship'],
    argumentTree: {
      id: 'pm-root',
      label: 'المعجزات الحسية وبشارات الكتب',
      role: 'claim',
      summary: 'هل جاء النبي ﷺ بمعجزات وبُشِّر به في الكتب السابقة؟',
      epistemicTag: 'scholarly_interpretation',
      details: 'جمع بين البرهان القرآني والتواتر الحديثي والبشارات الكتابية.',
      children: [
        {
          id: 'pm-r1',
          label: 'تواتر المعجزات والنبوءات الغيبية',
          role: 'response',
          summary: 'انشقاق القمر، نبع الماء، نبوءة الروم، وكنوز كسرى وقيصر.',
          epistemicTag: 'established_fact',
          details: 'تفرقة دقيقة بين آيات التعنت والآيات الواقعية المؤيدة.',
        },
        {
          id: 'pm-r2',
          label: 'تقارب أوصاف البشارات',
          role: 'response',
          summary: 'التثنية ١٨ (مثل موسى ومن إخوتهم)، إشعياء ٤٢ (قيدار وسالع)، والبارقليط.',
          epistemicTag: 'scholarly_interpretation',
          details: 'قراءة تقوم على اجتماع الصفات الفارقة.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-pm-1',
        claim: 'القول إن القرآن ينفي أي معجزة للنبي محمد ﷺ',
        supportingEvidence: ['رفض القرآن لبعض طلبات قريش المقترحة في سورة الإسراء'],
        counterArguments: ['الآيات المرفوضة هي آيات التعنت التي يستوجب التكذيب بها الاستئصال', 'إثبات انشقاق القمر والإسراء ونبوءة الروم في القرآن', 'تواتر معجزات نبع الماء وتكثير الطعام في الصحيحين'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'عدم الاستجابة للاقتراحات الاستهزائية لا ينفي وجود معجزات حقيقية موثقة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'pm-n1', label: 'المعجزات والبشارات', type: 'doubt', summary: 'دعوى غياب المعجزات والنبوءات.', x: 50, y: 18 },
        { id: 'pm-n2', label: 'المعجزة المتواترة', type: 'response', summary: 'القرآن + نبع الماء + غلبة الروم.', x: 20, y: 48 },
        { id: 'pm-n3', label: 'بشارات الكتب', type: 'response', summary: 'التثنية ١٨ وإشعياء ٤٢.', x: 80, y: 48 },
        { id: 'pm-n4', label: 'البيهقي', type: 'scholar', summary: 'توثيق دلائل النبوة.', x: 34, y: 78 },
        { id: 'pm-n5', label: 'الكيرنوي', type: 'scholar', summary: 'تحرير البشارات في إظهار الحق.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'pm-n1', to: 'pm-n2', relation: 'يبطله' },
        { from: 'pm-n1', to: 'pm-n3', relation: 'يعضده' },
        { from: 'pm-n2', to: 'pm-n4', relation: 'وثّقه' },
        { from: 'pm-n3', to: 'pm-n5', relation: 'حلّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'satanic-verses-and-epilepsy-claims',
    slug: 'satanic-verses-and-epilepsy-claims',
    title: 'شبهتا «الغرانيق» و«الصرع/الهلوسة»: التحقيق الحديثي والطبي والمنطقي',
    subtitle: 'لماذا سقطت قصة الغرانيق بإجماع المحدثين ولماذا يستحيل تفسير الوحي باضطراب عصبي؟',
    topicId: 'prophethood-seerah',
    difficulty: 'متقدم',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم النبوة والسيرة',
    summary:
      'يعالج المقال اثنتين من أشهر مطاعن المستشرقين والملحدين: قصة «الغرانيق العلى» بدراسة أسانيدها المرسلة وتناقض متنها مع سياق سورة النجم، وادعاء تفسير الوحي بـ«صرع الفص الصدغي» أو الهلوسة بدراسة الفارق السريري والعقلي الواضح.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'إجماع نقد الإسناد',
        category: 'established_fact',
        statement: 'ليس لقصة الغرانيق إسنادٌ واحد متصل صحيح إلى صحابيّ؛ بل كلها روايات مرسلة منقطعة ضعفها البخاري وابن خزيمة والبيهقي والقاضي عياض وابن كثير والألباني.',
      },
      {
        label: 'الاستحالة الطبية والمنطقية',
        category: 'established_fact',
        statement: 'لا ينتج الصرع ولا الهلوسة نصاً تشريعياً وبيانياً محكماً متماسكاً على مدى ٢٣ عاماً مع ارتفاع مطّرد في الكفاءة القيادية والسياسية والخلقية.',
      },
    ],
    sections: {
      introduction:
        'تعتمد حملات التشكيك في الوحي النبوي غالباً على ركيزتين قديمتين متجددتين: **قصة الغرانيق** التي تزعم أن النبي ﷺ أضاف كلمات تثني على أصنام قريش ليستميلهم ثم تراجع عنها، و**التفسير الطبي/النفسي** للوحي بادعاء أن النبي ﷺ كان يعاني من نوبات «صرع الفص الصدغي» أو هلوسات سمعية.',
      disputePoint:
        'التحقيق الصحيح يقتضي سؤالين منفصلين: ما الوزن الإسنادي والنصي لقصة الغرانيق في علوم الحديث؟ وهل تتفق أعراض الصرع والهلوسة طبياً مع طبيعة الوحي وسيرة النبي ﷺ لمدة ٢٣ عاماً؟',
      strongestObjection:
        'يقول المشكك: «إذا كانت قصة الغرانيق مكذوبة فلماذا أوردها مؤرخون ومفسرون كبار مثل الطبري وابن إسحاق؟ ولماذا ورد في الصحيحين أن النبي ﷺ كان يعرق شديداً ويُسمع عند وجهه كدويّ النحل عند نزول الوحي؟»',
      historicalBackground:
        'في كتب التفسير والتاريخ المبكرة (كالطبري)، كان المؤلف يتبع قاعدة «من أسند لك فقد أحالك» — أي يسوق كل ما سُمع في الباب بإسناده ليقوم النقاد بتمييز الصحيح من الموضوع. وقد قيّد أئمة الجرح والتعديل جميع طرق قصة الغرانيق فلم يجدوا لها صحابياً واحداً شاهد الواقعة يرويها بسند متصل! بل إن **الواقعة الصحيحة** لسورة النجم التي رواها البخاري ومسلم تذكر ببساطة أن النبي ﷺ تلا السورة بجلالها وبلاغتها المذهلة فخشع المسلمون والمشركون وسجدوا جميعاً من رهبة القرآن!',
      assumptionsAnalysis:
        'يفكّك النقد الداخلي (المتن) قصة الغرانيق ذاتها:\n١. **تناقض مباشر مع سياق السورة:** لو قرأت سورة النجم لوجدت أنها تُسفّه الأصنام بلا هوادة مباشرةً بعد ذكر اللات والعزى ومناة: ﴿أَفَرَأَيْتُمُ اللَّاتَ وَالْعُزَّىٰ ۝ وَمَنَاةَ الثَّالِثَةَ الْأُخْرَىٰ ۝ أَلَكُمُ الذَّكَرُ وَلَهُ الْأُنثَىٰ ۝ تِلْكَ إِذًا قِسْمَةٌ ضِيزَىٰ ۝ إِنْ هِيَ إِلَّا أَسْمَاءٌ سَمَّيْتُمُوهَا﴾! فكيف يُعقل أن يتلو النبي «تلك الغرانيق العلى وإن شفاعتهن لترتجى» ثم يشتمها في الجملة التالية مباشرة، وتفرح قريش بذلك وتَسجد؟!\n٢. **سقوط الاستدلال بسورة الحج (٥٢):** ﴿إِلَّا إِذَا تَمَنَّىٰ أَلْقَى الشَّيْطَانُ فِي أُمْنِيَّتِهِ﴾ تعني عند أهل التفسير المحققين تشويش الشيطان في أذهان الكفار أو وسوسته حين القراءة والإنصات (التلاوة)، ولا تعني أبداً نطق النبي ﷺ بكلام شركي في القرآن!',
      logicalAnalysis:
        'أما دعوى **«الصرع أو الهلوسة»** فتسقط أمام أبسط الحقائق الطبية والعقلية:\n١. **مريض الصرع أو الهلوسة** يعاني أثناء النوبة وبعدها من تشوش وغياب وعي وتفكك في التفكير واضطراب حركي وفقدان ذاكرة جزئي، وتتدهور وظائفه المعرفية مع تكرار النوبات.\n٢. أما **النبي ﷺ** فكان بعد لحظات نزول الوحي مباشرةً يملي آيات في ذروة الفصاحة والبلاغة العربية المتناسقة، وينظّم دولة، ويجيب على أسئلة فلسفية ولاهوتية دقيقة من أحبار اليهود ووفد نجران، ويتنبأ بوقائع سياسية مستقبلية (مثل غلبة الروم)، ويعيش ٢٣ عاماً متواصلة دون أدنى تراجع عقلي أو عصبي!\n٣. **التفسير النبوي للثقل والعرق:** لا يُشبه أبداً نوبة الصرع الطبية (التي لا تملك قدرة على الإبداع المعرفي ولا توقظ وعياً تشريعياً كونياً)، بل هو ما أخبر عنه القرآن مسبقاً: ﴿إِنَّا سَنُلْقِي عَلَيْكَ قَوْلًا ثَقِيلًا﴾ [المزمل: ٥]، وهو مظهر لرهبة تلقي كلام الله تعالى.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿أَفَرَأَيْتُمُ اللَّاتَ وَالْعُزَّىٰ ۝ وَمَنَاةَ الثَّالِثَةَ الْأُخْرَىٰ﴾ ثم في الآية بعدها مباشرة: ﴿إِنْ هِيَ إِلَّا أَسْمَاءٌ سَمَّيْتُمُوهَا أَنتُمْ وَآبَاؤُكُم﴾ [النجم: ١٩-٢٣].\n- قوله سبحانه: ﴿وَمَا صَاحِبُكُم بِمَجْنُونٍ﴾ [التكوير: ٢٢] و﴿إِنَّا سَنُلْقِي عَلَيْكَ قَوْلًا ثَقِيلًا﴾ [المزمل: ٥].\n- في صحيح البخاري (كتاب سجود القرآن): أن النبي ﷺ قرأ سورة النجم فسجد فيها وسجد المسلمون والمشركون والجن والإنس (دون أي ذكر لجملة «الغرانيق»!).\n- قول إمام الأئمة ابن خزيمة (ت ٣١١هـ) لما سُئل عن قصة الغرانيق: «هذا من وضع الزنادقة!».\n- وقول القاضي عياض في «الشفا»: «هذا الحديث لم يخرّجه أحد من أهل الصحة، ولا رواه ثقة بسند سليم متصل».',
      scientificHistoricalEvidence:
        'يقرّر الأطباء وعلماء الأعصاب والطب النفسي المعاصرون (عند مقارنة الأعراض السريرية الموضوعية) أن اضطرابات الفص الصدغي أو الفصام تمنع صاحبها من إدارة مجتمع متعدد الأعراق وكتابة/إملاء شريعة قانونية معقدة ومنطقية مترابطة عبر عقدين؛ كما أن الهلوسات ذاتية تماماً ولا تشرح أبداً إتيان النبي ﷺ بـ**حقائق تاريخية وعلمية** وبـ**نبوءات غيبية** تحققت خارج حدود ذهنه وعصره!',
      counterObjections:
        'قد يعترض معترض: «لكن ألا يمكن أن نجد حالة واحدة في التاريخ لنبي كاذب أو عبقري مصاب بالصرع؟»\nوالجواب: حتى لو أُصيب عبقري بنوبات صرع منفصلة، فإنتاجه العلمي يحدث **بين النوبات** حين يعود لوعيه الكامل، أما الوحي القرآني فقد نزل **أثناء** تلك الحالة نفسها لا بعدها! ثم إن الفرضية الطبية تعجز كلياً عن تفسير **الأخبار الغيبية الدقيقة، والتفريق التاريخي بين ملك يوسف وفرعون موسى، والتحدي البلاغي الذي أعجز فصحاء العرب**.',
      conclusion:
        'تنهار قصة «الغرانيق» تحت فحص الإسناد والمتن بإجماع أئمة الحديث، كما تنهار دعوى «الصرع/الهلوسة» أمام المعيار السريري الطبي وأمام طبيعة الإعجاز المعرفي والتشريعي والغيبي في القرآن والسيرة. إن الاستعجال في تبنّي روايات مرسلة أو تشخيصات نفسية غير منضبطة يعكس تحيزاً مسبقاً لا بحثاً علمياً نزيهاً.',
    },
    references: [
      {
        id: 'ref-sv-1',
        title: 'الشفا بتعريف حقوق المصطفى',
        author: 'القاضي عياض بن موسى اليحصبي (ت ٥٤٤هـ)',
        work: 'علم دلائل النبوة',
        details: 'إبطال قصة الغرانيق سنداً ومتناً وتقرير عصمة النبي ﷺ في تبليغ الوحي.',
        kind: 'primary',
      },
      {
        id: 'ref-sv-2',
        title: 'تفسير القرآن العظيم (سورة الحج: ٥٢)',
        author: 'الحافظ إسماعيل بن كثير (ت ٧٧٤هـ)',
        work: 'التفسير بالمأثور',
        details: 'بيان إرسال جميع طرق قصة الغرانيق وعدم صحة اتصالها بصحابي.',
        kind: 'primary',
      },
      {
        id: 'ref-sv-3',
        title: 'نصب المجانيق لنسف قصة الغرانيق',
        author: 'الشيخ محمد ناصر الدين الألباني',
        work: 'نقد الإسناد الحديثي',
        details: 'دراسة حديثية مستوعبة لجميع أسانيد الرواية وبيان عللها.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['prophet-sincerity-proofs-of-prophethood', 'quran-source-authorship', 'prophetic-miracles-and-biblical-prophecies'],
    argumentTree: {
      id: 'sv-root',
      label: 'قصة الغرانيق ودعوى الصرع',
      role: 'claim',
      summary: 'هل اخترق الشيطان الوحي؟ وهل يفسر الصرع ظاهرة النبوة؟',
      epistemicTag: 'established_fact',
      details: 'نقد حديثي صارم متبوع بتحليل طبي ومنطقي.',
      children: [
        {
          id: 'sv-r1',
          label: 'سقوط الغرانيق سنداً ومتناً',
          role: 'response',
          summary: 'كل طرقها مرسلة ضعيفة، وتناقض ذم الأصنام المباشر في سورة النجم.',
          epistemicTag: 'established_fact',
          details: 'حكم ابن خزيمة والبيهقي والقاضي عياض وابن كثير والألباني.',
        },
        {
          id: 'sv-r2',
          label: 'استحالة تفسير الوحي بالصرع',
          role: 'response',
          summary: 'النوبة العصبية تسبب تدهوراً وتشوشاً لا قرآناً وتشريعاً وقيادةً متزنة ٢٣ عاماً.',
          epistemicTag: 'established_fact',
          details: 'إضافة إلى عجز الهلوسة عن تفسير الإخبار بالغيب والحقائق التاريخية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-sv-1',
        claim: 'اعتبار قصة الغرانيق حقيقة تاريخية ثابتة في المصادر الإسلامية',
        supportingEvidence: ['ورودها في الطبري وبعض كتب التفسير المبكرة بإسناد مرسل'],
        counterArguments: ['خلوّها من أي سند متصل صحيح لصحابي', 'تضعيف البخاري وابن خزيمة والقاضي عياض وابن كثير', 'تناقضها الصريح مع هجاء الأصنام في سورة النجم نفسها', 'خلوّ رواية البخاري في سجود النجم منها'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'مجرد إيراد مؤرخ للرواية بإسنادها لا يعني تصحيحه لها في منهج النقد الحديثي.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'sv-n1', label: 'الغرانيق والصرع', type: 'doubt', summary: 'مطاعن الإرسال والتشخيص النفسي.', x: 50, y: 18 },
        { id: 'sv-n2', label: 'انقطاع الإسناد', type: 'response', summary: 'كل طرق الغرانيق مرسلة ضعيفة.', x: 20, y: 48 },
        { id: 'sv-n3', label: 'تماسك الوحي', type: 'response', summary: 'تنافي الصرع مع البناء التشريعي والبياني.', x: 80, y: 48 },
        { id: 'sv-n4', label: 'ابن خزيمة وعياض', type: 'scholar', summary: 'رفض الرواية وكشف عللها.', x: 34, y: 78 },
        { id: 'sv-n5', label: 'سورة النجم', type: 'argument', summary: 'سياقها ينسف زعم مدح الأصنام.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'sv-n1', to: 'sv-n2', relation: 'يسقطها' },
        { from: 'sv-n1', to: 'sv-n3', relation: 'يفنّده' },
        { from: 'sv-n2', to: 'sv-n4', relation: 'حرّره' },
        { from: 'sv-n2', to: 'sv-n5', relation: 'يؤكده' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'hadith-compilation-200-years-myth',
    slug: 'hadith-compilation-200-years-myth',
    title: 'هل كُتب الحديث النبوي لأول مرة بعد ٢٠٠ عام من وفاة النبي ﷺ؟',
    subtitle: 'التفريق المنهجي بين التدوين المبكر في القرن الأول والتصنيف المجرّد في القرن الثالث الهجري',
    topicId: 'sunnah-hadith',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم السنة والحديث',
    summary:
      'تفنّد الدراسة إحدى أكثر الشبهات انتشاراً عند الملحدين والمستشرقين والقرآنيين حول تأخر تدوين السنة قرنين من الزمان، وتُثبت بالوثائق والصحف المبكرة أن كتابة الحديث بدأت في حياة النبي ﷺ وتواصلت عبر الصحابة والتابعين قبل البخاري بأكثر من قرن ونصف.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'مغالطة شائعة في التأريخ',
        category: 'established_fact',
        statement: 'الإمام البخاري (ت ٢٥٦هـ) لم يكن «أول من جمع الحديث من أفواه الرواة»، بل هو «أول من فرز الصحيح المجرّد» من بين عشرات المصنفات والصحف المدونة قبله.',
      },
      {
        label: 'وثيقة قرن هجري أول',
        category: 'established_fact',
        statement: 'ثبت وجود صحف حديثية مكتوبة في حياة النبي ﷺ وعصر الصحابة، ك«الصحيفة الصادقة» لعبد الله بن عمرو بن العاص، و«صحيفة همّام بن منبه» المنقولة عن أبي هريرة.',
      },
    ],
    sections: {
      introduction:
        'يُردّد كثير من الملحدين والنصارى والمستشرقين — وكذلك بعض منكري السنة — عبارةً تبدو مقنعة للوهلة الأولى: «صحيح البخاري جُمع بعد وفاة النبي محمد بأكثر من مائتي عام! فكيف نثق بكلام نُقل شفهياً طوال قرنين دون كتابة؟» وهذه الدعوى تقوم على خلط خطير بين «بداية الكتابة والتدوين» وبين «مرحلة الفرز والتبويب».',
      disputePoint:
        'محل البحث هو التحقق التاريخي من مسار حفظ الحديث: هل ظلّت السنة النبوية مرويةً شفهياً بلا تدوين حتى عام ٢٥٠هـ، أم واكبتها الكتابة منذ عهد النبوة مروراً بصحف الصحابة والتدوين الرسمي في أواخر القرن الأول؟',
      strongestObjection:
        'يقول المعترض: «رُوي في صحيح مسلم حديث النهي عن كتابة الحديث: (لا تكتبوا عني، ومن كتب عني غير القرآن فليمحه)، كما أن أقدم الكتب الكبرى المتداولة اليوم مثل البخاري ومسلم تعود للقرن الثالث الهجري.»',
      historicalBackground:
        'توثّق كتب التاريخ والمخطوطات أربع مراحل متصلة لتدوين السنة:\n١. **عهد النبوة (الكتابة الخاصة):** كتب صحابةٌ بأمر النبي ﷺ أو بإذنه، كصحيفة عبد الله بن عمرو بن العاص («الصحيفة الصادقة»)، وكتاب الصدقات الذي كتبه أبو بكر الصديق، وصحيفة علي بن أبي طالب، ورسائل النبي ﷺ للولاة والملوك.\n٢. **عهد التابعين (النصف الثاني من القرن الأول):** انتشرت الصحف المنقولة بالإسناد مثل «صحيفة همّام بن منبه» (تلميذ أبي هريرة، وقد وُجدت مخطوطتها وحُقّقت وقُورنت بدقة مع مسند أحمد وصحيح البخاري فكانت مطابقة!).\n٣. **التدوين الرسمي العام (~٩٩-١٠١هـ):** أمر الخليفة عمر بن عبد العزيز الإمامَ ابن شهاب الزهري وأبا بكر بن حزم بجمع السنة رسمياً في الدواوين، فظهرت بعدها مصنفات ضخمة في القرن الثاني مثل «موطأ مالك» (ت ١٧٩هـ)، و«جامع معمر بن راشد»، و«مصنف ابن جريج»، و«مسند الطيالسي»، و«مصنف عبد الرزاق».\n٤. **مرحلة التجريد (القرن الثالث):** لم يفعل البخاري ومسلم سوى **التنقية والانتقاء** بأشد الشروط الإسنادية من ذلك الركام المدوّن والمحفوظ سلفاً.',
      assumptionsAnalysis:
        'ينبغي فهم حديث النهي في صحيح مسلم («لا تكتبوا عني غير القرآن») في سياقه الدقيق: كان ذلك في **بداية نزول الوحي** خشية اختلاط كلام النبي ﷺ بالقرآن في الصحيفة الواحدة عند قلّة أدوات الكتابة؛ فلما أُمن اللبس أذن النبي ﷺ صراحةً بالكتابة كما في صحيح البخاري: «اكتبوا لأبي شاه» وفي سنن أبي داود لعبد الله بن عمرو: «اكتب، فوالذي نفسي بيده ما يخرج منه إلا حق». ولهذا أجمع علماء الحديث على نسخ النهي أو تخصيصه بحال خشية الاختلاط.',
      logicalAnalysis:
        'لو طُبّق معيار المستشرقين المتشكك على سائر كتب التاريخ القديم، لانهار تاريخ البشرية كله!\nفقرّب الفارق: أول سيرة كاملة معروفة للإسكندر الأكبر كُتبت بعد وفاته بأكثر من **٤٠٠ عام** (بلوتارخ وآريان)، وأقدم مخطوطة كاملة للعهد الجديد تعود للقرن الرابع الميلادي دون إسناد متصل! بينما الحديث النبوي كُتب **أولاً بأول في حياة النبي ﷺ**، ونُقل إلينا **بالحفظ والكتابة والإسناد المتصل** جيلاً بعد جيل مع توثيق ترجمة كل راوٍ وحياته وعدالته وضبطه!',
      quranHadithEvidence:
        '- قوله تعالى: ﴿لَقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ﴾ [الأحزاب: ٢١].\n- في صحيح البخاري: إذن النبي ﷺ الصريح: «اكْتُبُوا لِأَبِي شَاهٍ» (خطبة حجة الوداع).\n- وفي صحيح البخاري قول أبي هريرة رضي الله عنه: «مَا مِنْ أَصْحَابِ النَّبِيِّ ﷺ أَحَدٌ أَكْثَرَ حَدِيثًا عَنْهُ مِنِّي إِلَّا مَا كَانَ مِنْ عَبْدِ اللَّهِ بْنِ عَمْرٍو؛ فَإِنَّهُ كَانَ يَكْتُبُ وَلَا أَكْتُبُ».\n- وفي صحيح البخاري أيضاً: أمر عمر بن عبد العزيز لأبي بكر بن حزم: «انظر ما كان من حديث رسول الله ﷺ فاكتبه؛ فإني خفت دروس العلم وذهاب العلماء».',
      scientificHistoricalEvidence:
        'أثبت الباحث محمد مصطفى الأعظمي في أطروحته الرائدة بجامعة كامبريدج («Studies in Early Hadith Literature») — ونقض بها نظريات غولدزيهر وشاخت — وجود **مئات من الصحف والكتب الحديثية المدوّنة في القرن الأول وبداية الثاني الهجري**، وبيّن عبر مقارنة مخطوطات مثل صحيفة همّام بن منبه وسهيل بن أبي صالح أنها تطابق ما رواه البخاري ومسلم ومسند أحمد.',
      counterObjections:
        'قد يعترض معترض: «ولكن لماذا لم تصلنا كل صحف القرن الأول كمخطوطات مادية مستقلّة اليوم؟»\nوالجواب المألوف في تاريخ المخطوطات: في عصر الورق والجلود قبل الطباعة، كانت الكتب الصغيرة والصحف تُدمج تلقائياً في **الموسوعات الأكبر والأشمل** (كالموطأ ومصنف عبد الرزاق ومسند أحمد والصحيحين)؛ فتستغني الأجيال عن حمل مائة صحيفة متفرقة بكتاب جامع يضمّها كلها بأسانيدها، تماماً كما تندمج المسودات والأبحاث المفردة في كتاب مرجعي شامل!',
      conclusion:
        'دعوى «كتابة الحديث بعد ٢٠٠ عام» أسطورة تاريخية نشأت من الجهل بفرق ما بين **التدوين المبكر** و**التصنيف المجرّد**. فقد وُثّقت السنة النبوية منذ العهد النبوي بالكتابة والحفظ معاً، ثم دُمجت في دواوين رسمية بالقرن الثاني، حتى توّج البخاري ومسلم تلك المسيرة بانتقاء أصحّها بأدق معايير التوثيق.',
    },
    references: [
      {
        id: 'ref-hc-1',
        title: 'دراسات في الحديث النبوي وتاريخ تدوينه',
        author: 'د. محمد مصطفى الأعظمي',
        work: 'التحقيق التاريخي لتدوين السنة',
        details: 'الرد العلمي الموثق بالمخطوطات والوثائق على نظريات غولدزيهر وشاخت.',
        kind: 'secondary',
      },
      {
        id: 'ref-hc-2',
        title: 'تقييد العلم',
        author: 'الخطيب البغدادي (ت ٤٦٣هـ)',
        work: 'تاريخ الكتابة في الإسلام',
        details: 'توثيق عشرات الصحابة والتابعين الذين كتبوا الحديث ودليل الجمع بين النهي والإذن.',
        kind: 'primary',
      },
      {
        id: 'ref-hc-3',
        title: 'السنة ومكانتها في التشريع الإسلامي',
        author: 'د. مصطفى السباعي',
        work: 'علوم السنة والدفاع عنها',
        details: 'تحرير مراحل تدوين السنة ومناقشة مطاعن المستشرقين بمنهج علمي.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['isnad-and-matn-criticism-methodology', 'abu-hurayrah-narration-objection', 'quranism-authority-of-sunnah'],
    argumentTree: {
      id: 'hc-root',
      label: 'شبهة تدوين الحديث بعد ٢٠٠ عام',
      role: 'claim',
      summary: 'هل ظل الحديث شفهياً قرنين حتى جاء البخاري؟',
      epistemicTag: 'established_fact',
      details: 'تمييز زمني بين الكتابة المبكرة ومرحلة التجريد.',
      children: [
        {
          id: 'hc-r1',
          label: 'صحف القرن الأول الثابتة',
          role: 'response',
          summary: 'صحيفة عبد الله بن عمرو، صحيفة علي، صحيفة همّام، وأمر عمر بن عبد العزيز.',
          epistemicTag: 'established_fact',
          details: 'إثبات التدوين منذ حياة النبي ﷺ وبداية العصر الأموي.',
        },
        {
          id: 'hc-r2',
          label: 'البخاري فرزٌ لا ابتداء',
          role: 'response',
          summary: 'نخل الصحيح المجرد من مصنفات القرن الثاني كالموطأ ومصنف عبد الرزاق.',
          epistemicTag: 'established_fact',
          details: 'دمج الصحف الصغيرة في الموسوعات الكبرى سُنّة تاريخية عالمية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-hc-1',
        claim: 'القول إن الحديث النبوي لم يُكتب إلا في عهد البخاري (القرن الثالث)',
        supportingEvidence: ['تاريخ وفاة البخاري (٢٥٦هـ) ومسلم (٢٦١هـ)'],
        counterArguments: ['إذن النبي ﷺ بالكتابة لأبي شاه وعبد الله بن عمرو', 'وجود مخطوطة صحيفة همّام بن منبه', 'التدوين الرسمي في عهد عمر بن عبد العزيز (~١٠٠هـ)', 'مصنفات القرن الثاني كالموطأ ومصنف عبد الرزاق'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الخلط بين «أول تصنيف للصحيح المجرّد» وبين «أول كتابة للحديث» هو أساس المغالطة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'hc-n1', label: 'أسطورة الـ٢٠٠ عام', type: 'doubt', summary: 'ادعاء التأخر في كتابة السنة.', x: 50, y: 18 },
        { id: 'hc-n2', label: 'صحف القرن الأول', type: 'response', summary: 'ابن عمرو وهمّام بن منبه.', x: 20, y: 48 },
        { id: 'hc-n3', label: 'الفرز والتجريد', type: 'response', summary: 'البخاري انتقى من دواوين قبله.', x: 80, y: 48 },
        { id: 'hc-n4', label: 'الأعظمي', type: 'scholar', summary: 'دراسات تدوين الحديث (كامبريدج).', x: 34, y: 78 },
        { id: 'hc-n5', label: 'الخطيب البغدادي', type: 'scholar', summary: 'توثيق الكتابة في تقييد العلم.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'hc-n1', to: 'hc-n2', relation: 'ينقضها' },
        { from: 'hc-n1', to: 'hc-n3', relation: 'يصحّحها' },
        { from: 'hc-n2', to: 'hc-n4', relation: 'وثّقه' },
        { from: 'hc-n2', to: 'hc-n5', relation: 'أثبته' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'isnad-and-matn-criticism-methodology',
    slug: 'isnad-and-matn-criticism-methodology',
    title: 'هل اعتمد المحدثون على الإسناد وحده وأهملوا نقد المتن والعقل؟',
    subtitle: 'كشف آليات الفحص الداخلي والخارجي في شروط الحديث الصحيح وعلوم العلل والشذوذ',
    topicId: 'sunnah-hadith',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم السنة والحديث',
    summary:
      'يعالج المقال شبهة أن نقاد الحديث اهتموا بسلسلة الأسماء فقط وأهملوا فحص مضمون النص (المتن)، مبرهناً من كتب أصول الحديث أن شرطَي «عدم الشذوذ» و«عدم العلة القادحة» وضوابط الخطيب البغدادي وابن الجوزي وابن القيم كانت أساساً صلباً لنقد المتن عقلاً ونقلاً وتاريخاً.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'شروط الصحة الخمسة',
        category: 'established_fact',
        statement: 'اشترط المحدثون لقبول الحديث الصحيح خمسة شروط: ثلاثة متصلة بالإسناد (الاتصال، العدالة، الضبط) وشرطين يفحصان المتن ومقارنته بالأصول (عدم الشذوذ وعدم العلة القادحة).',
      },
      {
        label: 'شهادة منهجية حاسمة',
        category: 'scholarly_interpretation',
        statement: 'فرّق المحدثون بدقة بين «المحكي المستحيل عقلاً» (فيُردّ حتماً) وبين «المعجز الغيبي أو غير المألوف» (فلا يُردّ بمجرد استغراب الذوق الحديث).',
      },
    ],
    sections: {
      introduction:
        'يتهم بعض المشككين والمستشرقين أئمة الحديث (كالبخاري ومسلم وأحمد) بأنهم كانوا «آليّين» يقتصرون على فحص أسماء الرواة (الإسناد)، ولا يلتفتون إلى معنى الحديث (المتن)؛ فيزعمون أن أي خرافة أو تناقض يمكن أن يمرّر ما دام سنده ظاهراً متصلاً!',
      disputePoint:
        'هل أُنشئ علم الحديث على فحص سلسلة الأسماء فقط دون النظر إلى المتن، أم كان **نقد المتن والعقل والتاريخ** جزءاً أصيلاً ومُمارَساً يومياً داخل معايير المحدثين أنفسهم؟',
      strongestObjection:
        'يقول المعترض: «نقرأ في كتب التراث قواعد كثيرة عن الجرح والتعديل وأسماء الرجال، لكننا لا نجد باباً مستقلاً بنفس الحجم اسمه (نقد المتن)، فكيف تزعمون أنهم اهتموا به؟»',
      historicalBackground:
        'الحقيقة العلمية أن عدم وجود عنوان حديث باسم «نقد المتن» لا يعني غياب الممارسة؛ بل كان نقد المتن **مندمجاً في صلب أبواب «العلل» و«الشاذ والمنكر» و«الموضوعات» و«مختلف الحديث»**! بل إن نقد المتن بدأ منذ جيل الصحابة أنفسهم؛ فـعائشة رضي الله عنها ردّت على رواة لم يدققوا في الفهم أو السياق (كما في مسألة رؤية النبي ﷺ لربه ليلة المعراج أو سماع الموتى)، وقاست الرواية على صريح القرآن وأصول الدين.',
      assumptionsAnalysis:
        'يغفل المعترض عن أن المحدثين أسسوا معايير صريحة ومكتوبة لنقد المتن، ومن أشهرها ما سطّره **الخطيب البغدادي** (ت ٤٦٣هـ) في كتابه «الكفاية» حين قرّر أنه لا يُقبل خبر الواحد إذا:\n١. خالف **مقتضيات العقول** الثابتة.\n٢. خالف **حكم القرآن المحكم**.\n٣. خالف **السنة المتواترة**.\n٤. خالف **الإجماع القطعي**.\n٥. أو كان مما «تتوافر الدواعي على نقله» (أمر عظيم لو وقع لرواه المئات) ثم لم يروه إلا شخص واحد!\nبل وضع **ابن القيم** في «المنار المنيف» **عشرات العلامات** لمعرفة الحديث الموضوع من متنه دون النظر أصلاً إلى إسناده (كركاكة الألفاظ، والمبالغة المضحكة في الثواب والعقاب، ومخالفة التاريخ المقطوع به، ومشابهة كلام الأطباء والقصاصين لا كلام النبوة).',
      logicalAnalysis:
        'من أدق إبداعات المحدثين في نقد الإسناد والمتن معاً هو منهج **«الاعتبار والمتابعات والشواهد»**: حين ينفرد راوٍ ثقةٌ بنصٍّ غريب، لا يُسلّمون به، بل يجمعون **كل طرق الحديث في الأمصار المختلفة** (مكة والمدينة والكوفة والبصرة والشام ومصر) ويقارنون لفظ هذا الراوي بلفظ غيره من تلامذة الشيخ نفسه؛ فإذا زاد حرفاً أو خالف الجماعة أو أدرج كلاماً من تفسيره داخل الحديث حكموا عليه بـ**الشذوذ أو الإدراج أو العلة** ورفضوه!\nوهذا بالضبط ما يسميه المؤرخون المعاصرون «التحليل المقارن متعدد المصادر» — وقد سبق إليه المحدثون المسلمون بأكثر من ألف عام!',
      quranHadithEvidence:
        '- القاعدة القرآنية التأسيسية للتحقق والتثبت: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا﴾ [الحجرات: ٦].\n- القاعدة النبوية المانعة للكذب عليه في الصحيحين: «مَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ».\n- قول الإمام ابن الجوزي (ت ٥٩٧هـ): «كل حديث رأيته يخالف العقول أو يناقض الأصول فاعلم أنه موضوع، فلا تتكلف اعتباره» (أي لو بدا سنده سليماً في الظاهر!).\n- قول الإمام مسلم في مقدمة صحيحه: إن علامة المنكر في حديث الراوي أن يُعارض رواية الحفاظ الثقات.',
      scientificHistoricalEvidence:
        'تُوثّق كتب التراجم أن الإمام البخاري نفسه حفظ مئات الآلاف من الروايات (متوناً وأسانيد)، لكنه لم يودع في «صحيحه» سوى قرابة **٢٦٠٠ حديث دون تكرار** (ونحو ٧٢٧٥ بالتكرار)، بينما طرح ورفض أضعاف هذا العدد بسبب علل خفية في الأسانيد والمتون! وكان يسافر بين الأقاليم على قدميه لتدقيق حرف واحد في حديث واحد.',
      counterObjections:
        'قد يعترض معترض: «ولكن لماذا تختلفون أحياناً في حديث يراه البعض مخالفاً للعقل ويصحّحه المحدثون؟»\nوالجواب: هنا يكمن الفارق الدقيق بين **«المستحيل العقلي القطعي»** (مثل اجتماع النقيضين أو ١+١=٣، وهذا لا يصح في البخاري ومسلم قط!)، وبين **«غير المألوف في التجربة اليومية»** (مثل المعجزات والغيبيات). فالمعجزة والغيب «ممكنات عقلية» لا يستحيل وقوعها من خالق الكون، ورفضها لمجرد أنها لا تتكرر في المختبر مصادرة إلحادية مسبقة لا نقدٌ موضوعي للمتن!',
      conclusion:
        'علم الحديث هو أرقى نظام نقدي تاريخي أبدعته الحضارة الإنسانية: لم يفصل الإسناد عن المتن قط، بل دمجهما في شبكة صارمة من «العدالة والضبط والمقارنة متعددة المصادر والعقل والنص القطعي»، فحفظ الأمة من الخرافات والدسّ مع صيانة الوحي والغيب الصحيح.',
    },
    references: [
      {
        id: 'ref-hi-1',
        title: 'الكفاية في علم الرواية',
        author: 'الخطيب البغدادي (ت ٤٦٣هـ)',
        work: 'أصول نقد الحديث',
        details: 'تقرير قواعد رد الخبر عند مخالفته العقل أو القرآن أو السنة المتواترة أو الإجماع.',
        kind: 'primary',
      },
      {
        id: 'ref-hi-2',
        title: 'المنار المنيف في الصحيح والضعيف',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'نقد المتن والموضوعات',
        details: 'قواعد تطبيقية لمعرفة بطلان المتن دون الحاجة للنظر في إسناده.',
        kind: 'primary',
      },
      {
        id: 'ref-hi-3',
        title: 'منهج النقد في علوم الحديث',
        author: 'د. نور الدين عتر',
        work: 'مصطلح الحديث المعاصر',
        details: 'شرح متكامل لشروط الصحة الخمسة وعلم العلل والشذوذ والمقارنة بين الطرق.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['hadith-compilation-200-years-myth', 'hadith-contradictions-and-science-claims', 'controversial-hadiths-fly-woman-dog-apostasy'],
    argumentTree: {
      id: 'hi-root',
      label: 'شبهة إهمال نقد المتن عند المحدثين',
      role: 'claim',
      summary: 'هل اقتصر المحدثون على فحص الأسماء دون المعاني؟',
      epistemicTag: 'established_fact',
      details: 'تحرير شروط الصحة الخمسة وضوابط الخطيب البغدادي وابن القيم.',
      children: [
        {
          id: 'hi-r1',
          label: 'شرطا الشذوذ والعلة',
          role: 'response',
          summary: 'آليتان مدمجتان لمقارنة الطرق ورفض كل متن شاذ أو معارض لثقات الحفاظ.',
          epistemicTag: 'established_fact',
          details: 'تطبيق منهج التحليل المقارن متعدد المصادر قبل أوروبا بقرون.',
        },
        {
          id: 'hi-r2',
          label: 'الفرق بين المستحيل والغيبي',
          role: 'response',
          summary: 'المستحيل العقلي يُردّ حتماً، أما الغيب والمعجزة فممكن عقلي لا يُرد بالذوق.',
          epistemicTag: 'philosophical_argument',
          details: 'قاعدة ابن الجوزي والخطيب البغدادي.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-hi-1',
        claim: 'القول إن كتب الحديث قبلت أي نص ما دام له سند ظاهر متصل',
        supportingEvidence: ['ندرة استعمال مصطلح «نقد المتن» كعنوان حديث في الكتب القديمة'],
        counterArguments: ['إدماج نقد المتن في أبواب العلل والشاذ والموضوعات', 'قواعد الخطيب البغدادي في الكفاية', 'قواعد ابن القيم في المنار المنيف', 'ردّ عائشة رضي الله عنها لبعض الروايات عند مخالفة القرآن'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الحضارة الإسلامية طوّرت منهجاً تاريخياً نقدياً لم يكتفِ بأمانة الناقل بل فحص سلامة المنقول.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'hi-n1', label: 'تهمة إهمال المتن', type: 'doubt', summary: 'الاكتفاء بأسماء الرواة فقط.', x: 50, y: 18 },
        { id: 'hi-n2', label: 'الشذوذ والعلة', type: 'response', summary: 'مقارنة الطرق ونقد المضمون.', x: 20, y: 48 },
        { id: 'hi-n3', label: 'ضوابط العقل والقرآن', type: 'response', summary: 'رد الخبر المناقض للأصول.', x: 80, y: 48 },
        { id: 'hi-n4', label: 'الخطيب البغدادي', type: 'scholar', summary: 'تحرير القواعد في الكفاية.', x: 34, y: 78 },
        { id: 'hi-n5', label: 'ابن القيم', type: 'scholar', summary: 'علامات الوضع في المنار المنيف.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'hi-n1', to: 'hi-n2', relation: 'يفنّدها' },
        { from: 'hi-n1', to: 'hi-n3', relation: 'يدحضها' },
        { from: 'hi-n3', to: 'hi-n4', relation: 'أصّله' },
        { from: 'hi-n3', to: 'hi-n5', relation: 'فصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'abu-hurayrah-narration-objection',
    slug: 'abu-hurayrah-narration-objection',
    title: 'لماذا روى أبو هريرة رضي الله عنه آلاف الأحاديث رغم قصر صحبته؟',
    subtitle: 'تفكيك الرقم المكرّر وبيان ملازمة أهل الصفة والرواية عن كبار الصحابة وتوثيق عائشة وعمر',
    topicId: 'sunnah-hadith',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم السنة والحديث',
    summary:
      'يردّ المقال على الشبهة المتكررة في الطعن بأبي هريرة رضي الله عنه بدعوى استحالة حفظ ٥٣٧٤ حديثاً خلال ثلاث سنوات، ويُبيّن حقيقة هذا الرقم (المكررات)، وتفرغه التام للعلم ضمن أهل الصفة، وروايته عن كبار الصحابة، وطول حياته بعد النبي ﷺ وتدريسه لأكثر من ٨٠٠ تلميذ.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'تحقيق الرقم الإحصائي',
        category: 'established_fact',
        statement: 'رقم ٥٣٧٤ حديثاً يشمل جميع الأسانيد المكررة والطرق المتعددة؛ أما المتون المستقلة الفريدة لأبي هريرة دون تكرار فتُقدّر بنحو ١٢٠٠ إلى ١٥٠٠ حديث قصير فقط.',
      },
      {
        label: 'شهادة الاختبار العملي',
        category: 'established_fact',
        statement: 'اختبر كبار الصحابة وأم المؤمنين عائشة رضي الله عنها والتابعين دقّة روايات أبي هريرة، وتوفي عام ٥٩هـ بعد نحو ٤٧ سنة من التعليم المتواصل لمئات التلاميذ.',
      },
    ],
    sections: {
      introduction:
        'يُوجّه بعض المشككين والنصارى والمستشرقين سهام النقد مباشرةً نحو الصحابي الجليل أبي هريرة رضي الله عنه — لأنه أكثر الصحابة رواية للحديث — متسائلين: «كيف يمكن لشخص صحب النبي ٣ أو ٤ سنوات فقط أن يروي ٥٣٧٤ حديثاً، أي أكثر مما رواه أبو بكر وعمر وعثمان وعلي مجتمعين؟ ألا يثير هذا شكاً في صحة السنة؟»',
      disputePoint:
        'هل يتنافى عدد روايات أبي هريرة رضي الله عنه مع المعقول الزمني والبشري، أم يتلاشى الاستغراب تماماً بمجرد تحرير الرقم الحقيقي وفهم ظروف ملازمته النادرة للنبوة؟',
      strongestObjection:
        'يقول المنتقد: «السابقون الأولون من المهاجرين والأنصار كانوا أقرب للنبي ﷺ وأطول صحبةً له بعشرين سنة، ومع ذلك رواياتهم أقل بكثير؛ فلماذا انفرد هذا القادم المتأخر بالرقم الأكبر؟»',
      historicalBackground:
        'أسلم أبو هريرة عام خيبر (السنة السابعة للهجرة)، فلازم النبي ﷺ قرابة **أربع سنوات** لم يفارقه فيها إلا نادراً. عاش مع **أهل الصفة** في المسجد النبوي دون تجارة ولا مزرعة ولا أسرة تشغله، وسمّى نفسه طالباً للعلم على «ملء بطنه»! ثم امتدّ عمره بعد وفاة النبي ﷺ **٤٧ عاماً كاملة** (توفي ٥٩هـ)، في حين استُشهد أو تُوفي كثير من السابقين الأولين مبكراً (كأبي بكر عام ١٣هـ، وعمر عام ٢٣هـ)، فتفرّغ أبو هريرة لنشر العلم بالمدينة وتخرّج على يديه أكثر من **٨٠٠ راوٍ** من كبار التابعين والصحابة.',
      assumptionsAnalysis:
        'تكمن مغالطة الشبهة في تضخيم الرقم وإغفال أربعة عوامل جوهرية:\n١. **حساب المكررات:** رقم **٥٣٧٤** الوارد في مسند بقي بن مخلد يحصي «الإسناد لا المتن»؛ فإذا روى أبو هريرة حديثاً واحداً عن طريق ٧ تلاميذ عُدّ **٧ أحاديث**! أما المتون المستقلة الفريدة دون تكرار فلا تتعدى قرابة **١٢٠٠–١٥٠٠ حديث** (بمعدل حديث واحد تقريباً كل يومين طوال فترة صحبته — أو كُتيّب صغير يُقرأ في ثلاث ساعات!).\n٢. **التفرغ التام في المسجد:** المهاجرون شُغلوا بالصفق في الأسواق، والأنصار شُغلوا بالعمل في بساتينهم، بينما كان أبو هريرة ملازماً لمجلس النبوة ليلاً ونهاراً!\n٣. **الرواية عن الصحابة أيضاً:** روى أبو هريرة أحاديث كثيرة سمعها من **كبار الصحابة** (كأبي بكر وعمر وعائشة وأُبيّ بن كعب وكعب الأحبار في غير المرفوع)، كما يُقرّر أهل الحديث (وهو ما يُسمى «مراسيل الصحابة»).\n٤. **سبب قلّة رواية الخلفاء:** انشغل أبو بكر وعمر وعثمان وعلي بالخلافة والقضاء والفتوح والجيوش ومات بعضهم مبكراً، ثم إن العادة أن يسأل الناس من **تفرّغ للفتوى والتحديث** نصف قرن.',
      logicalAnalysis:
        'لنختبر دعوى «الوضع أو الاختلاق» عقلياً: لو كان أبو هريرة يختلق الأحاديث لَكَشَفه الصحابة الذين عاشوا معه في المدينة نفسها! بل إن المدينة كانت تعجّ بعشرات الكبار كعائشة وابن عمر وابن عباس وأبي سعيد الخدري، وقد كانوا يتابعون رواياته ويدققونها علناً؛ فلم يثبت عن صحابي واحد أنه اتهمه بالكذب! بل اعترفوا جميعاً بتفوقه في الحفظ، ومنها شهادة **ابن عمر** رضي الله عنه: «أنت يا أبا هريرة كنت ألزمنا لرسول الله ﷺ وأعلمنا بحديثه».',
      quranHadithEvidence:
        '- في صحيح البخاري: فسّر أبو هريرة نفسه هذه الظاهرة بدقة مذهلة: «إِنَّكُمْ تَقُولُونَ إِنَّ أَبَا هُرَيْرَةَ يُكْثِرُ الْحَدِيثَ عَنْ رَسُولِ اللَّهِ ﷺ... إِنَّ إِخْوَانِي مِنَ الْمُهَاجِرِينَ كَانَ يَشْغَلُهُمُ الصَّفْقُ بِالْأَسْوَاقِ، وَإِنَّ إِخْوَانِي مِنَ الْأَنْصَارِ كَانَ يَشْغَلُهُمُ الْعَمَلُ فِي أَمْوَالِهِمْ، وَكُنْتُ امْرَءًا مِسْكِينًا أَلْزَمُ رَسُولَ اللَّهِ ﷺ عَلَى مِلْءِ بَطْنِي، فَأَحْضُرُ حِينَ يَغِيبُونَ، وَأَعِي حِينَ يَنْسَوْنَ».\n- وفي صحيح البخاري أيضاً: أنه كان ينفرد ببسط ردائه حين دعا له النبي ﷺ بالحفظ فلم ينسَ شيئاً بعدها.\n- ومعلوم أن الصحيفة الصحيحة لتلميذه همّام بن منبه ضمّت قرابة ١٣٨ حديثاً متصلةً مطابقةً لمروياته في الكتب الستة.',
      scientificHistoricalEvidence:
        'أثبتت الدراسات الإحصائية المقارنة لكتب السنة (مثل دراسة د. ضياء الرحمن الأعظمي ود. مصطفى السباعي ود. محمد عجاج الخطيب) أن كثيراً من متون أبي هريرة ليست فريدة به أصلاً، بل **يشاركه في روايتها صحابة آخرون** (في الصحيحين وغيرهما)، مما يؤكد أن أبا هريرة كان حلقة توثيق أمينة لمحتوى محفوظ مشترك في جيل الصحابة لا مخترعاً لمعانٍ منفردة.',
      counterObjections:
        'قد يعترض معترض: «لكن ألم تستدرك السيدة عائشة على أبي هريرة بعض الروايات؟»\nوالجواب: نعم — واستدراكات عائشة رضي الله عنها على **عدّة صحابة** (لا أبي هريرة وحده، بل على عمر وابن عمر وابن عباس وغيرهم!) دليلٌ حيّ على **نزاهة البيئة العلمية والمراجعة المتبادلة** بين الصحابة؛ وقد كانت تراجعهم غالباً في **بداية السياق أو الفهم** (مثل «إنما سمع أوله ولم يسمع آخره»)، ولم تتهمه يوماً بسوء النية أو الكذب، بل أقرته على عامّة رواياته!',
      conclusion:
        'تسقط شبهة أبي هريرة بمجرد استبدال المبالغة العاطفية بالحساب الإحصائي والوقائع التاريخية: نحو ١٢٠٠–١٥٠٠ حديث فريد، وملازمة تامة لأهل الصفة ٤ سنوات، وعمر تعليمي امتدّ ٤٧ عاماً، ومشاركة عشرات الصحابة له في نفس المتون، ومراجعة علمية صريحة من عائشة والصحابة.',
    },
    references: [
      {
        id: 'ref-ah-1',
        title: 'الجامع الصحيح (كتاب العلم — باب حفظ العلم)',
        author: 'الإمام محمد بن إسماعيل البخاري',
        work: 'الصحيحان',
        details: 'تفسير أبي هريرة نفسه لكثرة حديثه وملازمته ودعاء النبي ﷺ له.',
        kind: 'primary',
      },
      {
        id: 'ref-ah-2',
        title: 'سير أعلام النبلاء (ترجمة أبي هريرة)',
        author: 'الإمام شمس الدين الذهبي (ت ٧٤٨هـ)',
        work: 'التراجم والتاريخ الإسلامي',
        details: 'توثيق شهادة الصحابة لأبي هريرة وعدالته وعدد تلاميذه.',
        kind: 'primary',
      },
      {
        id: 'ref-ah-3',
        title: 'أبو هريرة راوية الإسلام',
        author: 'د. محمد عجاج الخطيب',
        work: 'دراسات الحديث المعاصرة',
        details: 'تحقيق عدد مرويات أبي هريرة دون تكرار ودفع مطاعن المستشرقين عنه.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['hadith-compilation-200-years-myth', 'isnad-and-matn-criticism-methodology', 'quranism-authority-of-sunnah'],
    argumentTree: {
      id: 'ah-root',
      label: 'شبهة كثرة مرويات أبي هريرة',
      role: 'claim',
      summary: 'هل يستحيل حفظ ٥٣٧٤ حديثاً خلال ٤ سنوات؟',
      epistemicTag: 'established_fact',
      details: 'تحليل إحصائي وتاريخي لظروف الصحبة والرواية.',
      children: [
        {
          id: 'ah-r1',
          label: 'الرقم يشمل التكرار والأسانيد',
          role: 'response',
          summary: 'دون تكرار الطرق: قرابة ١٢٠٠–١٥٠٠ حديث قصير فقط (حديث كل يومين!).',
          epistemicTag: 'established_fact',
          details: 'حساب بقي بن مخلد يعد الأسانيد لا المتون الفريدة.',
        },
        {
          id: 'ah-r2',
          label: 'التفرغ التام ومراجعة الصحابة',
          role: 'response',
          summary: 'أهل الصفة + ٤٧ سنة تعليم + الرواية عن كبار الصحابة + شهادة ابن عمر وعائشة.',
          epistemicTag: 'established_fact',
          details: 'كثرة مشاركة الصحابة الآخرين له في نفس المتون.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ah-1',
        claim: 'القول إن عدد روايات أبي هريرة مستحيل عقلاً ويثبت الوضع',
        supportingEvidence: ['قصر مدة صحبته (قرابة ٤ سنوات) مع رقم ٥٣٧٤'],
        counterArguments: ['الرقم بالمكرر والأسانيد (المتون نحو ١٢٠٠–١٥٠٠ فقط)', 'تفرغه الكامل بالمسجد مع أهل الصفة', 'روايته عن كبار الصحابة أيضاً', 'طول عمره التعليمي ٤٧ عاماً بعد النبي ﷺ', 'متابعة الصحابة له ومشاركتهم إياه في المتون'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'نحو حديث قصير كل يومين طوال أربع سنوات أمر طبيعي جداً لملازم متفرغ للعلم.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ah-n1', label: 'روايات أبي هريرة', type: 'doubt', summary: 'اعتراض الـ٥٣٧٤ حديثاً.', x: 50, y: 18 },
        { id: 'ah-n2', label: 'فصل المكررات', type: 'response', summary: 'المتون المستقلة ١٢٠٠–١٥٠٠ فقط.', x: 20, y: 48 },
        { id: 'ah-n3', label: 'أهل الصفة', type: 'response', summary: 'تفرغ تام + ٤٧ عام تدريس.', x: 80, y: 48 },
        { id: 'ah-n4', label: 'الذهبي', type: 'scholar', summary: 'توثيق شهادات الصحابة.', x: 34, y: 78 },
        { id: 'ah-n5', label: 'محمد عجاج الخطيب', type: 'scholar', summary: 'دراسة إحصائية ومقارنة.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ah-n1', to: 'ah-n2', relation: 'يضبطه' },
        { from: 'ah-n1', to: 'ah-n3', relation: 'يفسّره' },
        { from: 'ah-n3', to: 'ah-n4', relation: 'وثّقه' },
        { from: 'ah-n2', to: 'ah-n5', relation: 'حقّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'quranism-authority-of-sunnah',
    slug: 'quranism-authority-of-sunnah',
    title: 'هل يكفينا القرآن وحده دون السنة النبوية؟',
    subtitle: 'البرهان القرآني والتاريخي والعملي على حجية السنة النبوية واستحالة فصلها عن الكتاب',
    topicId: 'sunnah-hadith',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم السنة والحديث',
    summary:
      'يفكّك المقال شبهة «الاكتفاء بالقرآن وحده» التي يتذرع بها بعض المشككين والقرآنيين لهدم السنة، مبرهناً من صريح آيات القرآن نفسها على وجوب طاعة الرسول ﷺ، ومن استحالة أداء الصلاة والزكاة والحج عملياً بدون السنة، ومن وحدة السند التاريخي الذي نقل القرآن والسنة معاً.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'برهان التناقض الذاتي',
        category: 'philosophical_argument',
        statement: 'يزعم منكر السنة أنه يأخذ بالقرآن وحده، لكن القرآن نفسه هو الذي يأمره بأخذ ما آتاه الرسول ﷺ وطاعته والتحاكم إليه في صريح عشرات الآيات.',
      },
      {
        label: 'الاستحالة التطبيقية',
        category: 'established_fact',
        statement: 'يستحيل إقامة الصلوات الخمس بعدد ركعاتها وأوقاتها، أو إخراج الزكاة بنِصابها ومقاديرها، أو أداء الحج بمناسكه، أو صيام رمضان بضوابطه، من نص القرآن وحده دون السنة.',
      },
    ],
    sections: {
      introduction:
        'يُطرح في الفضاء الرقمي سؤال جذّاب في ظاهره: «لماذا نتعب أنفسنا بالأسانيد والبخاري ومسلم، والله يقول في القرآن ﴿تِبْيَانًا لِّكُلِّ شَيْءٍ﴾ و﴿مَّا فَرَّطْنَا فِي الْكِتَابِ مِن شَيْءٍ﴾؟ أليس القرآن وحده كافياً لهدايتنا؟» وهذا الشعار — الذي يوظّفه أحياناً مشككون وملحدون لإسقاط الدين على مرحلتين — ينهار فور عرضه على القرآن نفسه!',
      disputePoint:
        'السؤال المركزي هو: هل يأذن القرآن نفسه بالاستغناء عن بيان الرسول ﷺ وسنته، أم يقرّر بصريح العبارة أن **طاعة الرسول ﷺ وبيانه** جزء لا يتجزأ من الإيمان بالقرآن ذاته؟',
      strongestObjection:
        'يقول المعترض: «إن الله تكفّل بحفظ القرآن (الذكر)، ولم يذكر أنه حفظ كتب الحديث، فإذا تبعنا كتاباً مضمون الحفظ دون الروايات الظنية كنا أحفظ لديننا.»',
      historicalBackground:
        'تنبّأ النبي ﷺ بهذه الظاهرة مبكراً في الحديث الصحيح عند أبي داود والترمذي: «أَلَا يُوشِكُ رَجُلٌ شَبْعَانُ عَلَى أَرِيكَتِهِ يَقُولُ: عَلَيْكُمْ بِهَذَا الْقُرْآنِ، فَمَا وَجَدْتُمْ فِيهِ مِنْ حَلَالٍ فَأَحِلُّوهُ وَمَا وَجَدْتُمْ فِيهِ مِنْ حَرَامٍ فَحَرِّمُوهُ...»! وقد عالج **الإمام الشافعي** (ت ٢٠٤هـ) هذه القضية بعمق أصولي مذهل في كتابه «الرسالة»، وأثبت أن **«الحكمة»** المقرونة بالكتاب في القرآن هي سنة رسول الله ﷺ.',
      assumptionsAnalysis:
        'يُخطئ المستدل بآيتَي النحل والأنعام في فهمهما:\n١. **آية الأنعام (٣٨):** ﴿مَّا فَرَّطْنَا فِي الْكِتَابِ مِن شَيْءٍ﴾ — المراد «الكتاب» هنا عند جمهور المفسرين **اللوح المحفوظ**، بدليل سياق الآية عن الطائر والدابة! وحتى لو أُريد القرآن، فبيانه يكون بتقرير **الكليات** وإحالة **التفاصيل** إلى الرسول المبيِّن.\n٢. **آية النحل (٨٩):** ﴿وَنَزَّلْنَا عَلَيْكَ الْكِتَابَ تِبْيَانًا لِّكُلِّ شَيْءٍ﴾ — فمن جملة هذا «التبيان» أن القرآن نفسه بيّن لنا مرجعية الرسول ﷺ: ﴿وَأَنزَلْنَا إِلَيْكَ الذِّكْرَ لِتُبَيِّنَ لِلنَّاسِ مَا نُزِّلَ إِلَيْهِمْ﴾ [النحل: ٤٤]!\n٣. **وحدة الناقل:** من الذي نقل لك القرآن وحروفه وتشكيله وتفسير كلماته؟ إنهم **نفس الجيل ونفس العلماء** الذين نقلوا لك السنة! فمن يطعن في أمانة الصحابة والتابعين كلياً يقطع الغصن الذي يجلس عليه في توثيق القرآن ذاته!',
      logicalAnalysis:
        'اختبار عملي حاسم لا يستطيع منكر السنة الهروب منه:\nافتح المصحف من أوله إلى آخره وأخبرني:\n- كم عدد ركعات الفجر والظهر والعصر والمغرب والعشاء؟\n- ما صفة الركوع والسجود والتشهد والتسليم؟\n- ما نصاب الزكاة ونسبة ٢.٥٪؟\n- كم عدد أشواط الطواف والسعي وميقات الإحرام؟\n- ما حدّ السرقة ونصاب المسروق فيه؟\nلا توجد هذه التفاصيل في آيات القرآن؛ لأن **مهمة القرآن وضع الكليات ومهمة السنة تفصيلها عملياً**! فإذا أدى منكر السنة صلاته ٤ ركعات للظهر و٣ للمغرب، فقد **احتجّ بالسنة عملياً** وهو ينكرها نظرياً!',
      quranHadithEvidence:
        '- قوله تعالى: ﴿وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانتَهُوا﴾ [الحشر: ٧].\n- قوله سبحانه: ﴿مَّن يُطِعِ الرَّسُولَ فَقَدْ أَطَاعَ اللَّهَ﴾ [النساء: ٨٠].\n- قوله عز وجل: ﴿فَلَا وَرَبِّكَ لَا يُؤْمِنُونَ حَتَّىٰ يُحَكِّمُوكَ فِيمَا شَجَرَ بَيْنَهُمْ ثُمَّ لَا يَجِدُوا فِي أَنفُسِهِمْ حَرَجًا مِّمَّا قَضَيْتَ وَيُسَلِّمُوا تَسْلِيمًا﴾ [النساء: ٦٥].\n- قوله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا أَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ﴾ [النساء: ٥٩] — وقد أُفردت الطاعة للرسول ﷺ في عشرات الآيات لتوكيد استقلال سنته بالتشريع المبيّن.\n- وفي سنن أبي داود والترمذي: «أَلَا إِنِّي أُوتِيتُ الْكِتَابَ وَمِثْلَهُ مَعَهُ».',
      scientificHistoricalEvidence:
        'يُقرّر علماء الأصول والتاريخ أن **حفظ الذكر** (﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾) يتضمن بالضرورة حفظ ما لا يتم فهم الذكر وتطبيقه إلا به، وهو **بيان الرسول ﷺ**؛ ولهذا قيّض الله لهذه الأمة علماً فريداً لم تعرفه أي أمة أخرى هو **علم الإسناد والجرح والتعديل** لصيانة هذا البيان من التحريف والدسّ.',
      counterObjections:
        'قد يعترض معترض: «ولكن في كتب الحديث أحاديث ضعيفة وموضوعة، فكيف نساويها بالقرآن؟»\nوالجواب: لا أحد من علماء الإسلام يساوي الحديث الضعيف بالقرآن! فالقرآن كله قطعي الثبوت متواتر اللفظ، أما السنة ففيها **المتواتر** و**الصحيح** و**الضعيف والموضوع**. ومهمة المحدثين بالضبط هي **تمييز الصحيح من الضعيف** لا قبول كل شيء؛ فهل عاقل يحرق صندوق الذهب كله لمجرد أن بعض الناس خلط به نحاساً، أم يميّز بينهما بميزان العلم؟!',
      conclusion:
        'دعوى «الاكتفاء بالقرآن دون السنة» دعوى **تنقض القرآن نفسه** الذي أمرنا بطاعة الرسول والتحاكم إليه، وتنهار أمام أبسط شعائر الإسلام العملية كالصلاة والزكاة والحج. فالعلاقة بين القرآن والسنة علاقة **الجسد بالروح أو النص بالبيان العملي**؛ ولا يُدرك المراد الإلهي بأحدهما مع إهمال الآخر.',
    },
    references: [
      {
        id: 'ref-hq-1',
        title: 'الرسالة',
        author: 'الإمام محمد بن إدريس الشافعي (ت ٢٠٤هـ)',
        work: 'أصول الفقه وحجية السنة',
        details: 'التأسيس البرهاني الأول لحجية السنة ومكانة «الحكمة» إلى جانب الكتاب.',
        kind: 'primary',
      },
      {
        id: 'ref-hq-2',
        title: 'مفتاح الجنة في الاحتجاج بالسنة',
        author: 'الإمام جلال الدين السيوطي (ت ٩١١هـ)',
        work: 'علوم السنة والأصول',
        details: 'الرد المباشر والموثق على من أنكر الاحتجاج بالحديث الصحيح.',
        kind: 'primary',
      },
      {
        id: 'ref-hq-3',
        title: 'السنة ومكانتها في التشريع الإسلامي',
        author: 'د. مصطفى السباعي',
        work: 'الدفاع العلمي عن السنة',
        details: 'تحليل شامل لشبهات منكري السنة والمستشرقين.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['hadith-compilation-200-years-myth', 'isnad-and-matn-criticism-methodology', 'quran-preservation-collection-uthman'],
    argumentTree: {
      id: 'hq-root',
      label: 'شبهة الاكتفاء بالقرآن دون السنة',
      role: 'claim',
      summary: 'هل يمكن فهم وتطبيق الإسلام بالقرآن وحده؟',
      epistemicTag: 'philosophical_argument',
      details: 'اختبار الآيات والأداء العملي ووحدة الناقل التاريخي.',
      children: [
        {
          id: 'hq-r1',
          label: 'القرآن نفسه يأمر بالسنة',
          role: 'response',
          summary: 'أكثر من ٢٠ آية توجب طاعة الرسول وبيانه للناس.',
          epistemicTag: 'established_fact',
          details: 'إسقاط السنة هو مخالفة مباشرة لصريح القرآن.',
        },
        {
          id: 'hq-r2',
          label: 'استحالة الصلاة والزكاة بلا سنة',
          role: 'response',
          summary: 'تفاصيل الركعات والأنصبة والمناسك مصدرها السنة العملية والقولية.',
          epistemicTag: 'established_fact',
          details: 'كل منكر للسنة يطبقها عملياً كل يوم دون أن يشعر.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-hq-1',
        claim: 'القول إن القرآن يغني تماماً عن السنة النبوية في العبادة والتشريع',
        supportingEvidence: ['ظاهر آية «تبياناً لكل شيء» و«ما فرطنا في الكتاب من شيء»'],
        counterArguments: ['الأمر الصريح بطاعة الرسول والتحاكم إليه في القرآن', 'آية «لتبيّن للناس ما نُزّل إليهم»', 'غياب عدد الركعات ونِصاب الزكاة من نص القرآن', 'وحدة الجيل الناقل للقرآن والسنة معاً'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'من ينكر السنة بدعوى تعظيم القرآن يعارض صريح القرآن نفسه.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'hq-n1', label: 'الاكتفاء بالقرآن', type: 'doubt', summary: 'دعوى الاستغناء عن السنة.', x: 50, y: 18 },
        { id: 'hq-n2', label: 'الأمر القرآني بالطاعة', type: 'response', summary: 'النحل ٤٤ والنساء ٦٥ والحشر ٧.', x: 20, y: 48 },
        { id: 'hq-n3', label: 'تفصيل العبادات', type: 'response', summary: 'الصلاة والزكاة والحج بلا سنة مستحيل.', x: 80, y: 48 },
        { id: 'hq-n4', label: 'الإمام الشافعي', type: 'scholar', summary: 'تحرير الحجية في الرسالة.', x: 34, y: 78 },
        { id: 'hq-n5', label: 'السيوطي', type: 'scholar', summary: 'مفتاح الجنة في الاحتجاج بالسنة.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'hq-n1', to: 'hq-n2', relation: 'ينقضها' },
        { from: 'hq-n1', to: 'hq-n3', relation: 'يعجز أمامه' },
        { from: 'hq-n2', to: 'hq-n4', relation: 'أسّسه' },
        { from: 'hq-n2', to: 'hq-n5', relation: 'دافع عنه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'controversial-hadiths-fly-woman-dog-apostasy',
    slug: 'controversial-hadiths-fly-woman-dog-apostasy',
    title: 'كيف نفهم الأحاديث المثيرة للجدل: الذبابة، «ناقصات عقل ودين»، وحدّ الردة؟',
    subtitle: 'تفكيك الاجتزاء النصي بالرجوع إلى تمام الحديث ولغة العرب وفقه السياق والمقاصد',
    topicId: 'sunnah-hadith',
    difficulty: 'متقدم',
    readingTimeMinutes: 14,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم السنة والحديث',
    summary:
      'يعرض المقال أكثر ثلاثة أحاديث صحيحة يُساء فهمها وتُستخدم للطعن في السنة النبوية (حديث الذبابة، وحديث ناقصات عقل ودين، وحديث حدّ الردة)، ويُجيب عن كل واحد منها بإتقان وتجرد بالرجوع إلى تمام النص نفسه وشروح ابن حجر والنووي وابن تيمية وابن القيم.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'قاعدة قراءة الحديث كاملاً',
        category: 'established_fact',
        statement: 'نصف الإشكال في حديث «ناقصات عقل ودين» يزول فور قراءة الجملة التالية مباشرة، إذ فسّر النبي ﷺ نفسه المصطلحين بالتخفيف التعبدي وضبط الشهادة المالية لا بانتقاص الكرامة.',
      },
      {
        label: 'تفريق فقهي جوهري',
        category: 'scholarly_interpretation',
        statement: 'فرّق فقهاء الإسلام (كالحنفية وابن تيمية في مواطن) بين مجرد الاعتقاد القلبي أو الشك الفردي وبين الردة السياسية المعلَنة المقترنة بالمحاربة والخيانة ومفارقة الجماعة.',
      },
    ],
    sections: {
      introduction:
        'في منصات التواصل ومناظرات الإلحاد والتبشير، يُكتفى غالباً بنشر «جملة مبتورة» من صحيح البخاري أو مسلم لتصوير السنة النبوية وكأنها معادية للعلم أو للمرأة أو لحرية الاعتقاد. وأكثر ثلاثة أمثلة تتكرر باستمرار هي: **حديث الذبابة**، و**حديث ناقصات عقل ودين**، و**حديث من بدّل دينه فاقتلوه**.',
      disputePoint:
        'هل تحمل هذه الأحاديث فعلاً المعاني السلبية أو المناقضة للعقل والعدل التي ينسبها إليها المنتقدون، أم تنكشف حكمتها التشريعية والعلمية فور قراءة النص كاملاً وفهمه في ضوء لغة العرب وفقه الأئمة؟',
      strongestObjection:
        'يقول المنتقد: «هذه الأحاديث في صحيح البخاري نفسه لا يمكنكم تضعيفها! فحديث الذبابة ينفر منه الطب، ووصف النساء بنقصان العقل إهانة، وحد الردة يناقض (لا إكراه في الدين).»',
      historicalBackground:
        'تُعدّ شروح الصحيحين — كـ«فتح الباري» للحافظ ابن حجر و«المنهاج» للإمام النووي — وكتب المقاصد لابن تيمية وابن القيم، المرجع الأصيل لفهم هذه النصوص، حيث لم يُفهم أي من هذه الأحاديث يوماً خارج سياقه التشريعي والتربوي.',
      assumptionsAnalysis:
        'تفكيك الأحاديث الثلاثة بدقة وموضوعية:\n١. **حديث الذبابة (البخاري):** أولاً ليس أمراً تعبدياً بأكل الذباب ولا دعوة لإلقائه في الشراب! وإنما هو توجيه عملي اختياري لإنسان فقير في صحراء سقطت ذبابة في إنائه القليل ألا يضيع طعامه (وحين يشير إلى أن في أحد جناحيها داءً وفي الآخر شفاءً، فإن دراسات علمية معاصرة كشفت فعلاً حمل الذباب لـ**مضادات ميكروبية وبكتيريوفاج / Bacteriophages** في سطحه وجسمه تقاوم الجراثيم، فضلاً عن كونه في أصل الفقه **إرشاداً مباحاً غير ملزم** يترك لمن تعافه نفسه تركه!).\n٢. **حديث «ناقصات عقل ودين» (البخاري ومسلم):** السياق كان **حديثاً لطيفاً مازحاً يوم العيد** يمازح فيه النبي ﷺ النساء ويحثّهن على الصدقة! ثم إن **النبي ﷺ نفسه فسّر العبارة في الجملة التالية مباشرة** حتى لا يُساء فهمها: «أليس إذا حاضت لم تُصلِّ ولم تصُم؟» (فهو **نقصان تكليف رحمةً بها** لا نقصان إيمان أو ثواب!)، وربط «نقصان العقل» بمسألة **التخصص في توثيق العقود المالية** (شهادة امرأتين في سورة البقرة ٢٨٢ لا لضعف ذكاء المرأة، بل لقلة ممارسة التجارة والأسواق في ذلك العصر، بدليل قبول رواية **امرأة واحدة هي عائشة** في قرابة ٢٢٠٠ حديث وتصحيح كبار الصحابة لها!).\n٣. **حديث «من بدّل دينه فاقتلوه» (البخاري):** لا يُقرأ معزولاً عن آية ﴿لَا إِكْرَاهَ فِي الدِّينِ﴾ [البقرة: ٢٥٦] ولا عن سيرة النبي ﷺ الذي **لم يقتل منافقاً واحداً** رغم علمه بكفرهم! فالمعنى المقيّد في صحيح مسلم نفسه هو: «التارك لدينه **المفارق للجماعة**» — أي **الخروج السياسي المسلح والخيانة العظمى** للنظام العام في دول ما قبل العصر الحديث؛ ولذلك ذهب **فقهاء الحنفية** إلى عدم قتل المرأة المرتدة أصلاً معلِّلين بأن «العلة في القتل هي **المحاربة** لا مجرد الكفر!».',
      logicalAnalysis:
        'الاختبار النزيه يكمن في **اتساق المنظومة كلها**:\nلو كان الإسلام يرى المرأة «قاصرةً عقلياً»، فلماذا جعل **الخطاب التعبدي والتكليف والأجر والثواب واحداً** بين الرجل والمرأة، ولماذا أخذت الأمة ربع فقهها من **عائشة**، وأشاد القرآن بذكاء وحكمة **امرأة (ملكة سبأ)**؟\nولو كان الإسلام يكره الناس على البقاء فيه بالسيف، فلماذا سمح للذميين بالبقاء على دينهم في قلب دولة الإسلام قروناً، ولماذا لم يُقِم النبي ﷺ حدّاً على المنافقين الذين كانوا يظهرون الإيمان ويكفرون سراً؟\nتتكامل النصوص عند إعمال قواعد **التخصيص والتقييد والجمع** لا عند البتر الانتقائي.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ﴾ [البقرة: ٢٥٦].\n- قوله سبحانه: ﴿مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً﴾ [النحل: ٩٧].\n- في صحيح مسلم: نص التقييد الحاسم في حد الردة: «التَّارِكُ لِدِينِهِ **الْمُفَارِقُ لِلْجَمَاعَةِ**».\n- وفي الصحيحين: أن النبي ﷺ عفا عن بعض من ارتد ثم عاد، ولم يقتل أحداً من المنافقين وقال: «لَا يَتَحَدَّثُ النَّاسُ أَنَّ مُحَمَّدًا يَقْتُلُ أَصْحَابَهُ».\n- وفي صحيح البخاري: تفسير النبي ﷺ نفسه لمعنى «ناقصات عقل ودين» في نفس الحديث (الصلاة أيام الحيض والشهادة المالية).',
      scientificHistoricalEvidence:
        'بخصوص **حديث الذبابة**: نشرت مجلات علمية محكّمة ومراكز بحثية (منها أبحاث بجامعة ماكواري الأسترالية وأوراق في علم الأحياء الدقيقة) أن الذباب يحمل على سطحه الخارجي وفي أحشائه **مضادات حيوية طبيعية وببتيدات مضادة للبكتيريا** لحماية نفسه من الجراثيم التي يعيش وسطها؛ وليس هذا إجباراً لأحد على شرب ما تعافه نفسه (فالإرشاد في الحديث إباحة ورخصة لا إيجاب، والطب يقدّم الأفضل دائماً).',
      counterObjections:
        'قد يعترض معترض: «ولكن ألم يُطبّق بعض الفقهاء حد الردة على المجاهر بالكفر؟»\nوالجواب: في العالم القديم والوسيط (البيزنطي والأوروبي والإسلامي) كان الانتماء الديني هو **ميثاق المواطنة والولاء السياسي**؛ فمن أعلن الخروج من الدين وانضم لمعسكر العدو عُدّ خائناً للدولة! أما التمييز الفقهي الدقيق (الذي أبرزه الحنفية وأشار إليه ابن تيمية وغيره من أن القتل لأجل المحاربة والفتنة لا مجرد التوقف أو الشك الفردي) فيجمع بين صريح ﴿لَا إِكْرَاهَ فِي الدِّينِ﴾ وصيانة السلم الاجتماعي من التحريض والفتنة.',
      conclusion:
        'أكثر الإشكالات حول «الأحاديث المثيرة للجدل» تنبع من اقتطاع جملة واحدة من تمام الحديث وفصله عن مقصده اللغوي والتشريعي. وحين نقرأ حديث الذبابة كإرشاد غير ملزم، وحديث المرأة بتفسير النبي ﷺ له نفسه، وحديث الردة مقترناً بـ«المفارق للجماعة» و«لا إكراه في الدين»، تتضح عدالة السنة ورحمتها وتوازنها العميق.',
    },
    references: [
      {
        id: 'ref-ch-1',
        title: 'فتح الباري بشرح صحيح البخاري',
        author: 'الحافظ ابن حجر العسقلاني (ت ٨٥٢هـ)',
        work: 'شروح الحديث المعتمدة',
        details: 'شرح أحاديث الذبابة، والحيض والشهادة، واستتابة المرتدين وتأويلاتها الفقهية.',
        kind: 'primary',
      },
      {
        id: 'ref-ch-2',
        title: 'المنهاج شرح صحيح مسلم بن الحجاج',
        author: 'الإمام محيي الدين النووي (ت ٦٧٦هـ)',
        work: 'شروح السنة النبوية',
        details: 'بيان التقييد في «المفارق للجماعة» وفهم سياق حديث العيد مع النساء.',
        kind: 'primary',
      },
      {
        id: 'ref-ch-3',
        title: 'مجموع الفتاوى / إعلام الموقعين',
        author: 'شيخ الإسلام ابن تيمية / ابن قيم الجوزية',
        work: 'أصول الفقه ومقاصد الشريعة',
        details: 'تحرير شهادة المرأة في المجالات المختلفة وفقه العقوبات والمحاربة.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['women-rights-sharia-context', 'isnad-and-matn-criticism-methodology', 'hadith-contradictions-and-science-claims'],
    argumentTree: {
      id: 'ch-root',
      label: 'الأحاديث الثلاثة المثيرة للجدل',
      role: 'claim',
      summary: 'هل تناقض أحاديث الذبابة والمرأة والردة العلم والعدل؟',
      epistemicTag: 'scholarly_interpretation',
      details: 'إرجاع كل حديث إلى تمام نصه وسياقه اللغوي والتشريعي.',
      children: [
        {
          id: 'ch-r1',
          label: 'الذبابة والمرأة: نصّان أُسيء فهمهما',
          role: 'response',
          summary: 'الذبابة إرشاد غير ملزم تؤيده مضادات الميكروبات؛ والمرأة فسّرها النبي ﷺ بالرخصة والتخصص لا الانتقاص.',
          epistemicTag: 'established_fact',
          details: 'توثيق شروح ابن حجر والنووي ومكانة عائشة العلمية.',
        },
        {
          id: 'ch-r2',
          label: 'الردة: المحاربة لا الشك القلبي',
          role: 'response',
          summary: 'مقيّد بـ«المفارق للجماعة» ومذهب الحنفية في أن العلة المحاربة لا مجرد الكفر.',
          epistemicTag: 'scholarly_interpretation',
          details: 'الجمع مع آية لا إكراه في الدين وعدم قتل المنافقين.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ch-1',
        claim: 'الزعم أن حديث «ناقصات عقل ودين» يحطّ من كرامة المرأة وعقلها مطلقاً',
        supportingEvidence: ['أخذ العبارة معزولةً عن بقية الحديث وسياقه'],
        counterArguments: ['تفسير النبي ﷺ نفسه للمصطلحين بالتخفيف في الحيض وتوثيق المال', 'قبول شهادة امرأة واحدة في ٢٢٠٠ حديث عن عائشة', 'المساواة الكاملة في التكليف والأجر والخطاب القرآني'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'قاعدة التفسير العادل تمنع تحميل النص معنىً نفاه المتكلم نفسه في الجملة التالية.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ch-n1', label: 'الأحاديث المشكلة', type: 'doubt', summary: 'الذبابة، المرأة، حد الردة.', x: 50, y: 18 },
        { id: 'ch-n2', label: 'تمام السياق النصي', type: 'response', summary: 'تفسير النبي ﷺ للرخصة والشهادة.', x: 20, y: 48 },
        { id: 'ch-n3', label: 'المفارق للجماعة', type: 'response', summary: 'تقييد الردة بالخيانة والمحاربة.', x: 80, y: 48 },
        { id: 'ch-n4', label: 'ابن حجر والنووي', type: 'scholar', summary: 'تحرير المعاني في الشرحين.', x: 34, y: 78 },
        { id: 'ch-n5', label: 'الحنفية وابن تيمية', type: 'scholar', summary: 'ضبط علة المحاربة وتخصص الشهادة.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ch-n1', to: 'ch-n2', relation: 'يحلّه' },
        { from: 'ch-n1', to: 'ch-n3', relation: 'يقيّده' },
        { from: 'ch-n2', to: 'ch-n4', relation: 'شرحه' },
        { from: 'ch-n3', to: 'ch-n5', relation: 'فصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'hadith-contradictions-and-science-claims',
    slug: 'hadith-contradictions-and-science-claims',
    title: 'هل تتعارض الأحاديث الصحيحة مع بعضها أو مع العلم الحديث؟',
    subtitle: 'منهجية «مختلف الحديث» في التوفيق بين النصوص وحقيقة أحاديث سجود الشمس والحبة السوداء',
    topicId: 'sunnah-hadith',
    difficulty: 'متقدم',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم السنة والحديث',
    summary:
      'يعالج المقال الاعتراضات حول «التناقض الداخلي» بين بعض الأحاديث الصحيحة (كالشرب والتبول قائماً وجالساً) وحول الأحاديث التي تبدو مخالفةً للعلم التجريبي (كسجود الشمس تحت العرش والحبة السوداء)، وفق منهجية «علم مختلف الحديث» التي أسسها الشافعي وابن قتيبة والطحاوي.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'علم مختلف الحديث',
        category: 'established_fact',
        statement: 'ليس في السنة الصحيحة تعارض حقيقي لا يقبل الجمع؛ فما يبدو تعارضاً يرجع إلى اختلاف الحال، أو النسخ، أو التخصيص، أو العام المراد به الخصوص في لسان العرب.',
      },
      {
        label: 'فقه الغيب والكون',
        category: 'philosophical_argument',
        statement: 'أمر «سجود الشمس» غيبٌ تعبدي وخضوع كوني مستمر لا ينافي أبداً قوانين الفلك الحديثة ولا يعني توقف الشمس المادي في حيز مكاني.',
      },
    ],
    sections: {
      introduction:
        'يتصفح بعض المشككين كتب الحديث بحثاً عن روايتين ظاهرهما التباين — كالنهي عن الشرب قائماً مع ثبوت شرب النبي ﷺ من زمزم قائماً، أو النهي عن البول قائماً مع ثبوته في سُباطة قوم — أو عن حديث يظهر غريباً على أذن المعاصر مثل «سجود الشمس تحت العرش» و«الحبة السوداء شفاء من كل داء»، ثم يزعمون أن هذا يثبت بشريّة النصوص وتناقضها.',
      disputePoint:
        'الفرق بين القارئ المنهجي والقارئ المتعجل: هل نعتبر اختلاف «السياق» أو «الرخصة» تناقضاً، وهل نحمل «الأسلوب البلاغي والغيبي» في العربية على المعنى الفيزيائي الحرفي القاصر؟',
      strongestObjection:
        'يقول المعترض: «إن حديث (الحبة السوداء شفاء من كل داء إلا السام) لا يشفي من الكسور ولا من كل السرطانات، وحديث سجود الشمس يصف الشمس وهي تذهب وتنام تحت العرش؛ فكيف يصحّ هذا علمياً؟»',
      historicalBackground:
        'أنشأ أئمة الإسلام منذ القرن الثاني والثالث الهجري فناً مستقلاً يُسمى **«مختلف الحديث ومشكله»**؛ فألف **الإمام الشافعي** باباً بديعاً في «اختلاف الحديث»، وكتب **ابن قتيبة** (ت ٢٧٦هـ) رائعته «تأويل مختلف الحديث»، وصنّف **الطحاوي** (ت ٣٢١هـ) موسوعة «شرح مشكل الآثار» لحلّ كل ما يوهم التعارض بين الروايات الصحيحة.',
      assumptionsAnalysis:
        'تزول الإشكالات المطروحة بتطبيق ثلاث قواعد عربية وأصولية راسخة:\n١. **الجمع باختلاف الحال (الشرب والتبول):** النهي عن الشرب قائماً أو البول قائماً يدل عند جمهور الفقهاء (كالنووي وابن حجر) على **الأدب والأولى** (للستر وحفظ الثوب من الرشاش، والرفق بالمعدة)، أما فعله ﷺ قائماً في زمزم أو في سُباطة قوم (خلف حائط) فبيانٌ لـ**الجواز عند الحاجة أو تعذر الجلوس**! فلا تناقض بين «الأفضل» و«المباح لعذر»!\n٢. **العام المراد به الخصوص (الحبة السوداء):** قال **الحافظ ابن حجر** في فتح الباري والإمام الخطابي قبله: «من كل داء» هنا **عام مخصوص** بحسب طبيعة كل داء واستعداد المريض (تماماً كما قال القرآن في ريح عاد: ﴿تُدَمِّرُ كُلَّ شَيْءٍ﴾ [الأحقاف: ٢٥] فدمرتهم وبيوتهم وبقيت السماء والأرض والجبال!). ومع ذلك فقد أثبتت مئات الدراسات الدوائية الحديثة فوائد مدهشة لمادة **الثيموكينون (Thymoquinone)** في الحبة السوداء لتقوية المناعة ومقاومة الالتهاب والأكسدة!\n٣. **الغيبي التسخيري (سجود الشمس):** السجود هنا ليس ركوعاً بشرياً ولا توقفاً في الفضاء، بل هو **سجود العبودية والتسخير الكوني** الذي ذكره القرآن لكل الكواكب والجبال والأشجار: ﴿وَلِلَّهِ يَسْجُدُ مَن فِي السَّمَاوَاتِ وَالْأَرْضِ﴾ [الرعد: ١٥]! والعرش محيط بكل السماوات والأرض فوق الكون كله، فالشمس **دائمة الدوران ودائمة السجود والخضوع لأمر الله** وهي تطلع على نصف الأرض وتغرب عن النصف الآخر في اللحظة نفسها!',
      logicalAnalysis:
        'من المهم جداً التمييز المنطقي بين:\n- **التعارض الحقيقي** (إثبات ونفي لنفس الشيء في نفس الزمان والجهة والكيفية)، وهذا **معدوم في الصحيحين**.\n- **التنوع التشريعي** (أمر استحباب ثم فعل جواز، أو حكم لعذر ثم حكم للأصل)، وهذا دليل **مرونة الشريعة وكمال التوثيق** لا نقصه!\nولو أراد المحدثون إخفاء الخلاف أو تزوير النصوص لحذفوا إحدى الروايتين ببساطة؛ فبقاؤهما معاً بأمانة هو **دليل صدق الرواة** وتجردهم العلمي!',
      quranHadithEvidence:
        '- قوله تعالى في العام المخصوص: ﴿تُدَمِّرُ كُلَّ شَيْءٍ بِأَمْرِ رَبِّهَا﴾ [الأحقاف: ٢٥].\n- قوله سبحانه في سجود الكائنات: ﴿أَلَمْ تَرَ أَنَّ اللَّهَ يَسْجُدُ لَهُ مَن فِي السَّمَاوَاتِ وَمَن فِي الْأَرْضِ وَالشَّمْسُ وَالْقَمَرُ وَالنُّجُومُ﴾ [الحج: ١٨].\n- في صحيح البخاري: «إِنَّ هَٰذِهِ الْحَبَّةَ السَّوْدَاءَ شِفَاءٌ مِنْ كُلِّ دَاءٍ إِلَّا السَّامَ» — وقد فهمها الصحابة والعلماء في إطار الطب والأسباب لا الإلغاء الكلي للدواء.\n- وفي صحيح مسلم: روى أنس والصحابة كراهة الشرب قائماً وفعله ﷺ لبيان الجواز، كما في شربه من زمزم قائماً في البخاري.',
      scientificHistoricalEvidence:
        'حول **الحبة السوداء (*Nigella sativa*)**: تحفل قواعد البيانات الطبية المحكّمة (مثل PubMed) بآلاف الأوراق العلمية الحديثة التي تدرس مركّب **الثيموكينون** بوصفه عاملًا فعّالًا مضاداً للأكسدة والالتهابات ومعززاً للمناعة في مجالات طبية متعددة؛ وهو ما يبرز وجاهة الإشارة النبوية دون مبالغة أو تكلّف.',
      counterObjections:
        'قد يعترض معترض: «ولكن في حديث سجود الشمس يقال: (فتستأذن فيؤذن لها، حتى إذا كادت الساعة قيل لها ارجعي من حيث جئت)؛ ألا يوحي هذا بفلك قديم؟»\nوالجواب: هذا **خبر غيبي تعبّدي** عن علاقة الكون المخلوق بأمر خالقه: كل حركة كونية مقيدة بإذن الله الأعلى، ويوم القيامة سيختلّ هذا النظام المعهود بأمر الله (﴿إِذَا الشَّمْسُ كُوِّرَتْ﴾). وكون العلم التجريبي يرصد «الجانب الفيزيائي الظاهر» للحركة (دوران الأرض حول الشمس) لا يمنع أبداً وجود «جانب غيبي تعبدي» خفيّ لا يُرصد بالمقراب.',
      conclusion:
        'لا وجود لتناقض حقيقي بين الأحاديث الصحيحة ولا صدام مع حقائق العلم؛ فـ«مختلف الحديث» يردّ الشبهات بقواعد اللغة والجمع بين الأفضل والجائز، وتُفهم «الحبة السوداء» بميزان العام المخصوص الذي يثبت الطب الحديث أصوله، ويُفهم «سجود الشمس» في إطار الغيب الكوني وخضوع الخلق للخالق.',
    },
    references: [
      {
        id: 'ref-hs-1',
        title: 'تأويل مختلف الحديث',
        author: 'أبو محمد عبد الله بن مسلم بن قتيبة (ت ٢٧٦هـ)',
        work: 'علم مختلف الحديث',
        details: 'الرد التأسيسي على شبهات التناقض المزعوم بين الأحاديث النبوية.',
        kind: 'primary',
      },
      {
        id: 'ref-hs-2',
        title: 'شرح مشكل الآثار',
        author: 'الإمام أبو جعفر الطحاوي (ت ٣٢١هـ)',
        work: 'الجمع والتوفيق بين الروايات',
        details: 'موسوعة فقهية وحديثية كبرى لدفع إيهام التعارض في السنة.',
        kind: 'primary',
      },
      {
        id: 'ref-hs-3',
        title: 'فتح الباري بشرح صحيح البخاري',
        author: 'الحافظ ابن حجر العسقلاني (ت ٨٥٢هـ)',
        work: 'شروح الصحيحين',
        details: 'تحرير العام المخصوص في الحبة السوداء ومعنى سجود الشمس واختلاف أحوال الشرب.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['isnad-and-matn-criticism-methodology', 'controversial-hadiths-fly-woman-dog-apostasy', 'quran-scientific-errors-claims'],
    argumentTree: {
      id: 'hs-root',
      label: 'التعارض المزعوم والعلم في الحديث',
      role: 'claim',
      summary: 'هل تتناقض الأحاديث الصحيحة أو تصطدم بالعلم؟',
      epistemicTag: 'scholarly_interpretation',
      details: 'إعمال قواعد مختلف الحديث واللغة العربية وفقه الغيب.',
      children: [
        {
          id: 'hs-r1',
          label: 'الجمع بين الأفضل والجائز',
          role: 'response',
          summary: 'الجلوس للأدب والقيام عند الحاجة لا تناقض بينهما؛ وبقاء الروايتين دليل أمانة النقل.',
          epistemicTag: 'established_fact',
          details: 'تطبيق منهج الشافعي وابن قتيبة والطحاوي.',
        },
        {
          id: 'hs-r2',
          label: 'العام المخصوص وسجود الغيب',
          role: 'response',
          summary: 'الحبة السوداء عام مخصوص تدعمه الأبحاث، وسجود الشمس خضوع غيبي لا يتعارض مع الفلك.',
          epistemicTag: 'scholarly_interpretation',
          details: 'شاهد قرآني: ﴿تدمّر كل شيء﴾ و﴿والشمس والقمر والنجوم﴾.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-hs-1',
        claim: 'اعتبار حديث «الشرب قائماً وجالساً» تناقضاً يقدح في صحة السنة',
        supportingEvidence: ['وجود نهي عن الشرب قائماً مع ثبوت شرب النبي ﷺ من زمزم قائماً'],
        counterArguments: ['أحدهما للأدب والاستحباب والآخر لبيان الجواز أو الحاجة', 'منهج الجمع مقدّم منطقياً وأصولياً على دعوى التناقض', 'نقل المحدثين للروايتين معاً برهان على صدقهم وعدم التزوير'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'لا يُعدّ اختلاف الحال أو بيان الرخصة تناقضاً في المنطق أو القانون.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'hs-n1', label: 'مختلف الحديث', type: 'doubt', summary: 'دعوى التناقض والخطأ العلمي.', x: 50, y: 18 },
        { id: 'hs-n2', label: 'الجمع والتخصيص', type: 'response', summary: 'الأدب vs الجواز والعام المخصوص.', x: 20, y: 48 },
        { id: 'hs-n3', label: 'السجود الغيبي', type: 'response', summary: 'تسخير كوني لا ينافي الفلك.', x: 80, y: 48 },
        { id: 'hs-n4', label: 'ابن قتيبة والطحاوي', type: 'scholar', summary: 'تأسيس علم مختلف الحديث.', x: 34, y: 78 },
        { id: 'hs-n5', label: 'ابن حجر', type: 'scholar', summary: 'تحرير المعاني في فتح الباري.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'hs-n1', to: 'hs-n2', relation: 'يحلّه' },
        { from: 'hs-n1', to: 'hs-n3', relation: 'يفسّره' },
        { from: 'hs-n2', to: 'hs-n4', relation: 'أسّسه' },
        { from: 'hs-n3', to: 'hs-n5', relation: 'حرّره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'trinity-rational-and-quranic-critique',
    slug: 'trinity-rational-and-quranic-critique',
    title: 'هل عقيدة التثليث معقولة منطقياً؟ وكيف يقرّر الإسلام التوحيد الخالص؟',
    subtitle: 'تفكيك تشبيهات الثالوث ومراجعة قرارات مجامع نيقية والقسطنطينية بميزان العقل والقرآن',
    topicId: 'islam-christianity',
    difficulty: 'متوسط',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الإسلام والمسيحية',
    summary:
      'يُقدّم المقال تحليلاً عقلياً وتاريخياً هادئاً لعقيدة التثليث المسيحية مقارنةً بالتوحيد الإسلامي الخالص، ويفكّك التشبيهات الشائعة (الماء والشمس) التي تقع في هرطقات مسيحية نفسها، مبرزاً أن كلمة «الثالوث» لم ترد في الكتاب المقدس وأنها تشكّلت في المجامع المتأخرة.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'فرق عقلي جوهري',
        category: 'philosophical_argument',
        statement: 'الإسلام يميّز بين «الغيب الذي يفوق إدراكنا» (لا يحيله العقل) وبين «التناقض المنطقي» (اجتماع الواحدية المطلقة مع ثلاثة أقانيم متمايزة كل منها إله كامل).',
      },
      {
        label: 'حقيقة تاريخية نصية',
        category: 'established_fact',
        statement: 'لا يظهر لفظ «الثالوث» (Trinity) ولا صيغة «جوهر واحد وثلاثة أقانيم» في العهد القديم ولا العهد الجديد، وإنما تبلورت رسمياً في مجمعي نيقية (٣٢٥م) والقسطنطينية (٣٨١م).',
      },
    ],
    sections: {
      introduction:
        'يُعدّ سؤال «التوحيد والتثليث» أبرز نقطة مفصلية بين الإسلام والمسيحية؛ إذ يرى المسلمون أن التوحيد الخالص أبسط الحقائق وأقربها للفطرة والعقل، بينما يرى المسيحيون أن الله واحد في الجوهر مثلث في الأقانيم (الآب والابن والروح القدس). وفي الوقت نفسه يخلط بعض الملاحدة بين التثليث وبين الإيمان بالله عموماً لمهاجمة الدين كله.',
      disputePoint:
        'المطلوب بحثه بتجرد: هل التثليث معادلة متماسكة منطقياً وقابلة للفهم دون تناقض؟ وهل أقرّها الأنبياء السابقون وعيسى عليه السلام في أصل الرسالة التوحيدية؟',
      strongestObjection:
        'يقول اللاهوتي المسيحي: «التثليث ليس ٣=١؛ فهناك فرق بين (الجوهر / الجنس) وبين (الأقنوم / الشخص)، تماماً كما أن الشمس واحدة ولكن لها قرص ونور وحرارة، أو الإنسان له عقل وجسد وروح.»',
      historicalBackground:
        'تُبيّن كتب التاريخ الكنسي والمقارنة الإسلامية (مثل «الجواب الصحيح» لابن تيمية و«الفصل» لابن حزم) أن العقيدة التوحيدية البسيطة لليهود وأتباع المسيح الأوائل (كالأبيونيين وغيرهم) لم تكن تعرف صيغة «الأقانيم الثلاثة المتساوية». وحين دخل الفكر الهلنستي الفلسفي في الأوساط المسيحية، اشتد النزاع حتى استقرّت الصيغة الرسمية في مجمع **نيقية (٣٢٥م)** ومجمع **القسطنطينية (٣٨١م)** برعاية الإمبراطور قسطنطين.',
      assumptionsAnalysis:
        'تنهار التشبيهات الشائعة عند فحصها منطقياً، بل تعتبرها اللاهوتيات المسيحية التقليدية نفسها **هرطقات**:\n١. **تشبيه الماء (ثلج/سائل/بخار):** يقع في «هرطقة الشكليّة» (Modalism) لأنه يعني أن الله يتبدّل من صورة لأخرى ولا توجد الصور الثلاث متزامنةً بكمالها!\n٢. **تشبيه الشمس (قرص/نور/حرارة) أو الإنسان (روح/جسد/عقل):** يقع في «هرطقة التجزئة» (Partialism)، إذ إن النور وحده ليس هو الشمس الكاملة، والعقل وحده ليس إنساناً كاملاً! بينما يزعم الثالوث أن **كل أقنوم هو الله الكامل بذاته**.\n٣. **التعارض مع عدم التناقض:** إذا كان (الآب = الله الكامل)، و(الابن = الله الكامل)، و(الروح القدس = الله الكامل)، وفي الوقت نفسه (الآب ليس هو الابن وليس هو الروح القدس)، فيلزم عقلاً إما **تعدد الآلهة (٣)** أو **انتفاء استقلالية الأقانيم**. وهذا عين التناقض الذي يُسمّيه العقل «استحالة منطقية».',
      logicalAnalysis:
        'في المقابل، يقدّم **التوحيد الإسلامي** تعريفاً للخالق يتطابق تماماً مع الفطرة وبرهان واجب الوجود:\nالله واحدٌ أحد، فردٌ صمد، لا يُقسَّم، ولا يشاركه في ألوهيته شيء، ولا يتجسد في بشر يأكل وينام ويتألم ويموت! لأن «الإله واجب الوجود» لا يتصف بالنقص والحدود والحاجة؛ وإذا تعددت الذوات المتمايزة ذات القدرة المطلقة وقع التمانع والتضارب الفلسفي (﴿لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا﴾ [الأنبياء: ٢٢]).\nوأعجب من ذلك أن **اليهودية والإسلام** متفقان تماماً على وحدة الله المطلقة دون أقانيم، وهو ما يصرّح به المسيح نفسه في أقدم نص إنجيلي حول أعظم الوصايا (مرقس ١٢: ٢٩): «اسمع يا إسرائيل: الرب إلهنا ربٌّ واحد»!',
      quranHadithEvidence:
        '- قوله تعالى: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾ [الإخلاص: ١-٤].\n- قوله سبحانه: ﴿لَقَدْ كَفَرَ الَّذِينَ قَالُوا إِنَّ اللَّهَ ثَالِثُ ثَلَاثَةٍ ۘ وَمَا مِنْ إِلَٰهٍ إِلَّا إِلَٰهٌ وَاحِدٌ﴾ [المائدة: ٧٣].\n- قوله عز وجل: ﴿يَا أَهْلَ الْكِتَابِ لَا تَغْلُوا فِي دِينِكُمْ وَلَا تَقُولُوا عَلَى اللَّهِ إِلَّا الْحَقَّ ۚ إِنَّمَا الْمَسِيحُ عِيسَى ابْنُ مَرْيَمَ رَسُولُ اللَّهِ وَكَلِمَتُهُ أَلْقَاهَا إِلَىٰ مَرْيَمَ وَرُوحٌ مِّنْهُ ۖ فَآمِنُوا بِاللَّهِ وَرُسُلِهِ ۖ وَلَا تَقُولُوا ثَلَاثَةٌ﴾ [النساء: ١٧١].\n- وفي صحيح البخاري: «مَنْ شَهِدَ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، وَأَنَّ عِيسَى عَبْدُ اللَّهِ وَرَسُولُهُ وَكَلِمَتُهُ أَلْقَاهَا إِلَىٰ مَرْيَمَ وَرُوحٌ مِنْهُ... أَدْخَلَهُ اللَّهُ الْجَنَّةَ».',
      scientificHistoricalEvidence:
        'يُقرّ مؤرخو العقيدة المسيحية الكبار (مثل بارت إيرمان وهانز كونغ وكارين أرمسترونغ) أن لفظ «الثالوث» (Trias/Trinitas) أول من استعمله من آباء الكنيسة هو **ثاوفيلوس الأنطاكي وترتليان** أواخر القرن الثاني الميلادي — أي بعد صعود المسيح بأكثر من ١٥٠ سنة! — ولم يُقرَّ قانون الإيمان النيقي إلا تحت إشراف سياسي إمبراطوري في القرن الرابع.',
      counterObjections:
        'قد يعترض معترض: «ولكن الإسلام نفسه يقرّ بصفات لله (العلم، القدرة، الكلام) مع أنه واحد؛ ألا يشبه هذا الأقانيم؟»\nوالجواب الفلسفي القاطع الذي حرّره ابن تيمية والأئمة: **الفرق جوهري!** الصفة (مثل العلم أو القدرة) **ليست شخصاً مستقلاً** يُصلّي لذات أخرى أو يتجسد أو يقول «أنت أعظم مني» أو يموت! فنحن نقول: «علم الله ليس غير الله، ولا نعبده كشخص مستقل يدعو الله!» بخلاف الأقانيم المسيحية التي يُصوَّر فيها **الابن** يصلي للآب ويطيعه ويتوسل إليه أن يصرف عنه الكأس!',
      conclusion:
        'بينما يعجز التثليث عن تقديم صيغة خالية من التناقض المنطقي أو الشواهد التاريخية المبكرة، يبقى التوحيد القرآني صافيَ المَعين، منطبقاً على العقل والفطرة ودعوة كل الأنبياء من إبراهيم وموسى وعيسى إلى محمد عليهم الصلاة والسلام جميعاً.',
    },
    references: [
      {
        id: 'ref-tr-1',
        title: 'الجواب الصحيح لمن بدّل دين المسيح',
        author: 'شيخ الإسلام ابن تيمية (ت ٧٢٨هـ)',
        work: 'علم الكلام ومقارنة الأديان',
        details: 'تفكيك عقيدة التثليث والاتحاد والفرق الجوهري بين الصفات والأقانيم.',
        kind: 'primary',
      },
      {
        id: 'ref-tr-2',
        title: 'الفصل في الملل والأهواء والنحل',
        author: 'الإمام أبو محمد بن حزم الأندلسي (ت ٤٥٦هـ)',
        work: 'نقد الملل والمقارنة النصية',
        details: 'التحليل المنطقي والتاريخي لمقالات الفرق النصرانية في الثالوث.',
        kind: 'primary',
      },
      {
        id: 'ref-tr-3',
        title: 'الأجوبة الفاخرة عن الأسئلة الفاجرة',
        author: 'الإمام شهاب الدين القرافي (ت ٦٨٤هـ)',
        work: 'مقارنة الأديان',
        details: 'إثبات التوحيد المحض والرد على الإشكالات اللاهوتية النصرانية.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['does-jesus-claim-divinity-in-gospels', 'jesus-and-revelation-comparative', 'quran-mary-trinity-objection'],
    argumentTree: {
      id: 'tr-root',
      label: 'فحص عقيدة التثليث عقلاً ونقلاً',
      role: 'claim',
      summary: 'هل يتسق التثليث مع التوحيد المنطقي ونصوص الأنبياء؟',
      epistemicTag: 'philosophical_argument',
      details: 'مقابلة التثليث النيقي مع التوحيد القرآني والبرهان العقلي.',
      children: [
        {
          id: 'tr-r1',
          label: 'سقوط التشبيهات والتناقض المنطقي',
          role: 'response',
          summary: 'الماء يقع في الشكلية والشمس في التجزئة، وكل أقنوم مستقل يناقض الأحدية.',
          epistemicTag: 'philosophical_argument',
          details: 'تمييز دقيق بين الصفات الإلهية وبين الأشخاص المستقلة.',
        },
        {
          id: 'tr-r2',
          label: 'التطور التاريخي في المجامع',
          role: 'response',
          summary: 'لفظ الثالوث غائب عن الكتاب المقدس وتبلور في نيقية (٣٢٥م) والقسطنطينية (٣٨١م).',
          epistemicTag: 'established_fact',
          details: 'شهادة مرقس ١٢: ٢٩: «الرب إلهنا رب واحد».',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-tr-1',
        claim: 'القول إن عقيدة التثليث مطابقة للتوحيد العقلي والفطري',
        supportingEvidence: ['التمييز اللفظي بين الجوهر الواحد وثلاثة أقانيم'],
        counterArguments: ['عدم ورود كلمة الثالوث في الكتاب المقدس', 'إفضاء التشبيهات إلى هرطقات الشكلية والتجزئة', 'صلوات الابن وطاعته للآب وتصريحه بالواحدية في مرقس ١٢: ٢٩', 'الفرق بين الصفة الإلهية والأقنوم المستقل'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الغيب الحقيقي يسمو فوق الإدراك ولا يهدم بديهة عدم التناقض.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'tr-n1', label: 'التثليث النيقي', type: 'doubt', summary: 'واحد في الجوهر ثلاثة في الأقانيم.', x: 50, y: 18 },
        { id: 'tr-n2', label: 'قانون عدم التناقض', type: 'response', summary: 'الفرق بين الصفة والشخص المستقل.', x: 20, y: 48 },
        { id: 'tr-n3', label: 'مجامع القرن الرابع', type: 'response', summary: 'غياب اللفظ عن نصوص الأنبياء.', x: 80, y: 48 },
        { id: 'tr-n4', label: 'ابن تيمية', type: 'scholar', summary: 'الجواب الصحيح في نقد التثليث.', x: 34, y: 78 },
        { id: 'tr-n5', label: 'ابن حزم والقرافي', type: 'scholar', summary: 'التحليل العقلي والمقارن.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'tr-n1', to: 'tr-n2', relation: 'يعارضه' },
        { from: 'tr-n1', to: 'tr-n3', relation: 'أصله' },
        { from: 'tr-n2', to: 'tr-n4', relation: 'فصّله' },
        { from: 'tr-n2', to: 'tr-n5', relation: 'أثبته' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'does-jesus-claim-divinity-in-gospels',
    slug: 'does-jesus-claim-divinity-in-gospels',
    title: 'هل قال المسيح عيسى عليه السلام في الأناجيل «أنا الله فاعبدوني»؟',
    subtitle: 'قراءة سياقية للنصوص المنسوبة للمسيح ومقارنة الموقف الإنجيلي بالبيان القرآني',
    topicId: 'islam-christianity',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الإسلام والمسيحية',
    summary:
      'يفحص المقال أبرز الآيات الإنجيلية التي يُحتج بها لإثبات ألوهية المسيح («أنا والآب واحد»، «من رآني رأى الآب»، «قبل إبراهيم أنا كائن»)، ويُبيّن من الأناجيل نفسها سياقها الحقيقي وتصريحات المسيح الصريحة بعبوديته لله ورسالته الإنسانية الموافقة تماماً للقرآن الكريم.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'غياب النص الصريح',
        category: 'established_fact',
        statement: 'لا توجد في الأناجيل الأربعة جملة واحدة صريحة يقول فيها المسيح: «أنا الله فاعبدوني»، بل تتكرر عشرات التصريحات بالصلاة لله والخضوع له وتقديمه نبياً مرسلاً.',
      },
      {
        label: 'وحدة الهدف لا الذات',
        category: 'scholarly_interpretation',
        statement: 'في إنجيل يوحنا (١٧: ٢١-٢٢) يستعمل المسيح نفس عبارة «واحد» لتلاميذه («كما أننا نحن واحد»)، ما يحسم أن معناها وحدة الهدف والرسالة لا التماثل في الجوهر الإلهي.',
      },
    ],
    sections: {
      introduction:
        'حين يلتقي المسلم بالمسيحي في حوار هادئ، يبرز سؤال بسيط وحاسم: «أين قال المسيح عيسى عليه السلام بوضوح لا لبس فيه: أنا الله فاعبدوني، أو أنا الأقنوم الثاني في الثالوث؟» يردّ المدافعون عن التثليث عادةً بعبارات مجازية من إنجيل يوحنا (أحدث الأناجيل الأربعة تأليفاً!). لكن قراءة تلك العبارات ضمن سياقها الكامل تكشف نتيجةً مفاجئة.',
      disputePoint:
        'هل تحمل العبارات المجازية في إنجيل يوحنا دعوى ألوهية حرفية تناقض الأناجيل الإزائية (متى ومرقس ولوقا)، أم تفيد **قرب النبي من ربه ووحدة رسالته** تماماً كما يصف الإسلام مكانة الأنبياء والمرسلين؟',
      strongestObjection:
        'يحتج المسيحي بآيات مثل: «أنا والآب واحد» (يوحنا ١٠: ٣٠)، و«الذي رآني فقد رأى الآب» (يوحنا ١٤: ٩)، و«قبل أن يكون إبراهيم أنا كائن» (يوحنا ٨: ٥٨)، وقول توما: «ربي وإلهي» (يوحنا ٢٠: ٢٨).',
      historicalBackground:
        'لاحظ نقاد الكتاب المقدس الغربيون أن صورة المسيح تتصاعد تدريجياً من الأقدم إلى الأحدث: ففي **مرقس** (الأقدم) يظهر المسيح إنساناً ونبياً خاضعاً لله، ولا يذكر ميلاداً ولا وجوداً أزلياً؛ بينما في **يوحنا** (المتأخر نحو ٩٠-١٠٠م) تظهر لغة رمزية وفلسفية قريبة من اصطلاحات «اللوغوس» الهلنستية، وهي التي بنى عليها اللاهوتيون اللاحقون عقيدة التأليه.',
      assumptionsAnalysis:
        'لنقرأ النصوص الأربعة في سياقها الإنجيلي الكامل:\n١. **«أنا والآب واحد» (يوحنا ١٠: ٣٠):** يُبيّن المسيح نفسه معناها في **يوحنا ١٧: ٢١-٢٢** حين صلى لتلاميذه: «ليكون الجميع **واحداً**، كما أنك أنت أيها الآب فيّ وأنا فيك، **ليكونوا هم أيضاً واحداً فينا**»! فهل صار التلاميذ جزءاً من اللاهوت؟ بالطبع لا! بل المقصود **وحدة الغاية والهداية**.\n٢. **«من رآني فقد رأى الآب» (يوحنا ١٤: ٩):** لا يرى الإنسان الله بعينه أصلاً (كما ينص يوحنا نفسه في ١: ١٨: «الله لم يره أحد قط»!)، وإنما يرى آثار حكمة الله ورحمته ورسالته في نبيه المرسل.\n٣. **«قبل أن يكون إبراهيم أنا كائن» (يوحنا ٨: ٥٨):** لا تستلزم الأزلية المطلقة — ففي التوراة والأدب الديني يتحدث عن **تعيين الأنبياء في علم الله السابق** (مثل قول الله لإرميا: «قبلما صورتك في البطن عرفتك» — إرميا ١: ٥)، وإلا لكان قول المسيح عن نفسه «أنا كائن» (Ego Eimi) مطابقاً لقول الرجل الأعمى نفسه في **يوحنا ٩: ٩**: «إني أنا هو»!\n٤. **«إلهي وإلهكم»:** أما التصريحات الصريحة التي تفصل بين المسيح والله فهي كثيرة ومباشرة ولا تقبل التأويل، مثل **يوحنا ١٧: ٣**: «وهذه هي الحياة الأبدية: أن يعرفوك أنت **الإله الحقيقي وحدك**، ويسوع المسيح الذي أرسلته»!',
      logicalAnalysis:
        'المعيار العقلي البسيط للتمييز بين «الإله الكامل» و«النبي العبد» يتضح في **خصائص الألوهية**:\n- الله **كلي العلم**؛ والمسيح يصرح عن يوم القيامة: «لا يعلم أحد ولا الابن، إلا الآب» (مرقس ١٣: ٣٢).\n- الله **لا يحتاج ولا يعبد غيره**؛ والمسيح يسجد على وجهه ويصلي إلى الله (متى ٢٦: ٣٩).\n- الله **أعظم من كل شيء**؛ والمسيح يقول: «أبي أعظم مني» (يوحنا ١٤: ٢٨).\n- الله **صالح بالذات**؛ والمسيح ينكر وصفه بالصلاح المطلق: «لماذا تدعوني صالحاً؟ ليس أحد صالحاً إلا واحد وهو الله» (مرقس ١٠: ١٨).\nوهكذا تتطابق النصوص الإنجيلية الصريحة حرفياً مع البيان القرآني المحكم!',
      quranHadithEvidence:
        '- قوله تعالى على لسان عيسى عليه السلام: ﴿قَالَ إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا﴾ [مريم: ٣٠].\n- قوله سبحانه: ﴿مَا قُلْتُ لَهُمْ إِلَّا مَا أَمَرْتَنِي بِهِ أَنِ اعْبُدُوا اللَّهَ رَبِّي وَرَبَّكُمْ﴾ [المائدة: ١١٧].\n- قوله عز وجل: ﴿إِنَّ مَثَلَ عِيسَىٰ عِندَ اللَّهِ كَمَثَلِ آدَمَ ۖ خَلَقَهُ مِن تُرَابٍ ثُمَّ قَالَ لَهُ كُن فَيَكُونُ﴾ [آل عمران: ٥٩].\n- وقوله تعالى: ﴿مَّا الْمَسِيحُ ابْنُ مَرْيَمَ إِلَّا رَسُولٌ قَدْ خَلَتْ مِن قَبْلِهِ الرُّسُلُ وَأُمُّهُ صِدِّيقَةٌ ۖ كَانَا يَأْكُلَانِ الطَّعَامَ﴾ [المائدة: ٧٥] — إذن فالبشرية والحاجة للطعام برهان قاطع على انتفاء الألوهية!',
      scientificHistoricalEvidence:
        'يُشير سفر **أعمال الرسل (٢: ٢٢)** في أول خطبة علنية لبطرس بعد صعود المسيح إلى وصف في غاية الصراحة: «يسوع الناصري، **رجل قد تبرهن لكم من قبل الله** بقوات وعجائب وآيات صنعها الله بيده في وسطكم»! وهذا يطابق تماماً المفهوم الإسلامي لمعجزات المسيح (﴿بِإِذْنِ اللَّهِ﴾) لا بقدرة ذاتية مستقلة.',
      counterObjections:
        'قد يعترض معترض: «ولكنه وُلد من عذراء دون أب وأحيا الموتى بإذن الله، أليس هذا يميّزه بألوهية؟»\nوالجواب القرآني والمنطقي: **لا!** فآدم عليه السلام خُلق من غير أب **ولا أم** ومع ذلك ليس إلهاً! وملكة الإعجاز (إحياء الموتى أو شفاء المرضى) قد وهبها الله لأنبياء قبله (كإيليا وأليشع في العهد القديم)، وقد أكّد القرآن أن كل معجزات عيسى كانت بـ**«إِذْنِ اللَّهِ»** (آل عمران: ٤٩، المائدة: ١١٠).',
      conclusion:
        'حين نضع النصوص الإنجيلية الصريحة بجانب آيات القرآن الكريم نجد **توافقاً مدهشاً** على أن المسيح عيسى عليه السلام نبيٌّ عظيم وعبد الله ورسوله وكلمته؛ وإنما نشأت دعوى الألوهية من تحميل عبارات رمزية متأخرة فوق ما تحتمله، وتجاهل عشرات النصوص الواضحة التي تنسب الألوهية والعظمة لله وحده.',
    },
    references: [
      {
        id: 'ref-dg-1',
        title: 'الجواب الصحيح لمن بدّل دين المسيح',
        author: 'شيخ الإسلام ابن تيمية (ت ٧٢٨هـ)',
        work: 'مقارنة الأديان',
        details: 'تفكيك الاحتجاج بالألفاظ المجازية كـ«الابن» و«الأب» و«الواحد» في لغة الأنبياء.',
        kind: 'primary',
      },
      {
        id: 'ref-dg-2',
        title: 'إظهار الحق',
        author: 'الشيخ رحمت الله الكيرنوي (ت ١٣٠٨هـ)',
        work: 'مناظرات الكتاب المقدس',
        details: 'استعراض عشرات النصوص الإنجيلية الصريحة الدالة على بشرية المسيح ورسالته.',
        kind: 'secondary',
      },
      {
        id: 'ref-dg-3',
        title: 'محاضرات في النصرانية',
        author: 'الإمام محمد أبو زهرة',
        work: 'تاريخ الأديان والعقائد',
        details: 'قراءة تاريخية هادئة لتطور عقيدة ألوهية المسيح عبر القرون الأولى.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['trinity-rational-and-quranic-critique', 'jesus-and-revelation-comparative', 'crucifixion-and-quran-shubbha-lahum'],
    argumentTree: {
      id: 'dg-root',
      label: 'هل ادعى المسيح الألوهية في الأناجيل؟',
      role: 'claim',
      summary: 'فحص الآيات المحتج بها مقابل النصوص الصريحة في الأناجيل والقرآن.',
      epistemicTag: 'scholarly_interpretation',
      details: 'مقابلة اللغة الرمزية في يوحنا مع التصريحات المباشرة بالعبودية لله.',
      children: [
        {
          id: 'dg-r1',
          label: 'تفكيك النصوص المجازية بسياقها',
          role: 'response',
          summary: '«واحد» تشمل التلاميذ في يوحنا ١٧؛ و«أبي أعظم مني» و«إلهي وإلهكم» صريحتان.',
          epistemicTag: 'established_fact',
          details: 'تفسير الأناجيل بعضها ببعض يبطل القراءة التثليثية.',
        },
        {
          id: 'dg-r2',
          label: 'اتفاق الأناجيل الإزائية والقرآن',
          role: 'response',
          summary: 'يصلي لله، لا يعلم الساعة، يُبرهن الله به المعجزات بإذنه.',
          epistemicTag: 'established_fact',
          details: 'سفر أعمال الرسل ٢: ٢٢ ويوحنا ١٧: ٣ والمائدة: ٧٥.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-dg-1',
        claim: 'القول إن الأناجيل تثبت بوضوح دعوى المسيح «أنا الله فاعبدوني»',
        supportingEvidence: ['نصوص رمزية في إنجيل يوحنا (١٠: ٣٠، ٨: ٥٨، ١٤: ٩)'],
        counterArguments: ['غياب أي عبارة صريحة بهذا المعنى', 'تفسير «واحد» لتلاميذه في يوحنا ١٧: ٢١', 'نفي علم الساعة والصلاح المطلق والأعظمية', 'تسميته «رجلاً» و«عبداً» في أعمال الرسل والقرآن'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'لا يُبنى أصل عقدي أعظم على متشابه رمزي مع تجاهل عشرات النصوص المحكمة الصريحة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'dg-n1', label: 'دعوى ألوهية المسيح', type: 'doubt', summary: 'الاحتجاج بآيات يوحنا الرمزية.', x: 50, y: 18 },
        { id: 'dg-n2', label: 'النصوص الصريحة', type: 'response', summary: 'يوحنا ١٧: ٣ وأعمال الرسل ٢: ٢٢.', x: 20, y: 48 },
        { id: 'dg-n3', label: 'القرآن الكريم', type: 'response', summary: 'عبد الله ورسوله وكلمته.', x: 80, y: 48 },
        { id: 'dg-n4', label: 'الكيرنوي', type: 'scholar', summary: 'مقابلة النصوص في إظهار الحق.', x: 34, y: 78 },
        { id: 'dg-n5', label: 'محمد أبو زهرة', type: 'scholar', summary: 'تتبع التطور العقائدي.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'dg-n1', to: 'dg-n2', relation: 'يضبطها' },
        { from: 'dg-n1', to: 'dg-n3', relation: 'يصحّحها' },
        { from: 'dg-n2', to: 'dg-n4', relation: 'حرّره' },
        { from: 'dg-n2', to: 'dg-n5', relation: 'أرّخه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'crucifixion-and-quran-shubbha-lahum',
    slug: 'crucifixion-and-quran-shubbha-lahum',
    title: 'صلب المسيح عليه السلام وحقيقة «وَلَٰكِن شُبِّهَ لَهُمْ»',
    subtitle: 'بين الرواية القرآنية القطعية واستدلالات التوقير الإلهي والنقد التاريخي لأخبار الصلب',
    topicId: 'islam-christianity',
    difficulty: 'متقدم',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الإسلام والمسيحية',
    summary:
      'يعالج المقال اعتراض النصارى والمؤرخين العلمانيين على آية نفي صلب المسيح عليه السلام، مفرّقاً بين ما هو قطعي في القرآن (عدم قتله ورفعه إلى الله) وبين اجتهادات المفسرين في كيفية «التشبيه»، ومستعرضاً قرائن الإنجيل نفسه حول استجابة الله لدعاء المسيح بالنجاة.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'تفريق بين القطعي والظني',
        category: 'established_fact',
        statement: 'القطعي في القرآن هو نفي قتل المسيح وصلبه وإثبات رفعه إلى الله وتنجيته؛ أما التفاصيل حول «من شُبّه به» فليست نصاً قرآنياً ملزماً بل روايات تفسيرية يُنظر في أسانيدها.',
      },
      {
        label: 'قرينة إنجيلية لافتة',
        category: 'scholarly_interpretation',
        statement: 'تنص رسالة العبرانيين (٥: ٧) على أن المسيح «قدّم بصراخ شديد ودموع طلبات إلى القادر أن يخلّصه من الموت، وسُمع له من أجل تقواه» — وهو ما ينسجم تماماً مع التنجية الإلهية في القرآن.',
      },
    ],
    sections: {
      introduction:
        'يتساءل النصارى وكثير من المؤرخين غير المسلمين حول قوله تعالى: ﴿وَمَا قَتَلُوهُ وَمَا صَلَبُوهُ وَلَٰكِن شُبِّهَ لَهُمْ﴾ [النساء: ١٥٧]: «إذا كان المؤرخون يتفقون على أن حادثة صلب وقعت في أورشليم في القرن الأول، فكيف ينكرها القرآن بعد ٦٠٠ عام؟ وهل يُعقل أن يخدع الله تلاميذ المسيح بتبديل شخص بآخر؟»',
      disputePoint:
        'التحقيق المنصف يقتضي الفصل بين **حقيقة واقعة في الظلام والاضطراب** (اعتقد الرومان واليهود أنهم صلبوا المسيح)، وبين **الحقيقة الغيبية التي كشفها الله** (أن الله أنجى نبيه من الموت الملعون ورفعه إليه).',
      strongestObjection:
        'يقول المعترض: «الإجماع التاريخي (تاسيتوس، يوسيفوس، والأناجيل الأربعة) يشهد بأن يسوع الناصري قد صُلب؛ فرفض هذا الإجماع يبدو إنكاراً للتاريخ، ثم إن فرضية الشبيه تثير سؤالاً أخلاقياً عن تضليل البشرية!»',
      historicalBackground:
        'قبل النزول على تفاصيل غير ثابتة، يجب التذكير بحقيقة يقرّرها المحققون كابن كثير وابن تيمية: **لم يفصّل القرآن ولا السنة الصحيحة اسم الشخص الذي وقع عليه الشبه**؛ وإنما نقل بعض المفسرين قصصاً من أخبار أهل الكتاب (إسرائيليات) كقصة الحواري المتطوع أو الخائن يهوذا، وهي قصص **لا تلزم المسلم عقائدياً**، بل الأصل الإيمان بنص القرآن المجمل في النجاة والرفع.',
      assumptionsAnalysis:
        'لنفكك الاعتراض التاريخي والأخلاقي بدقة:\n١. **ماذا رصد المؤرخون غير المسيحيين (مثل تاسيتوس بعد نحو ٨٠ عاماً ويوسيفوس الذي تعرض نصه لإضافات لاحقة)؟** لم يشاهد أي منهما الحادثة بعينه! بل نقلا فقط **«ما كان يعتقده أتباع المسيح واليهود»** من خبر تنفيذ حكم صلب! فالتاريخ البشري المحايد يعجز تماماً عن إثبات هوية الشخص الذي عُلّق فعلاً في ظلمة الليل وفوضى الجنود الرومان الذين لم يعرفوا المسيح شخصياً — إذ احتاجوا إلى دليل يدلهم عليه!\n٢. **الاضطرابات داخل رواية الصلب نفسها:** تذكر الأناجيل تفاصيل مريبة تثير التساؤل: فالتلاميذ كلهم **«تركوه وهربوا»** (مرقس ١٤: ٥٠) ولم يحضر أي منهم لحظة القبض والصعود الكاملة؛ وتناقضت الروايات في من حمل الصليب، وفي الساعة، وفي كلمات المصلوب، وحتى إنكار معرفته بعد القبر (ظنّته مريم المجدلية البستانيَّ في يوحنا ٢٠: ١٥!).\n٣. **التفسير الأخلاقي لـ«شُبِّه لهم»:** ليس في الآية أي اتهام لله بتضليل الناس — بل على العكس! الله **استجاب دعاء نبيه الصالح** وأنجاه من «ميتة اللعنة» المذكورة في التوراة (سفر التثنية ٢١: ٢٣: «الملعُون من الله هو المعلَّق على خشبة»)، أما الناس فقد **ظنوا واختلفوا وتبعوا الظنّ** (﴿وَإِنَّ الَّذِينَ اخْتَلَفُوا فِيهِ لَفِي شَكٍّ مِّنْهُ ۚ مَا لَهُم بِهِ مِنْ عِلْمٍ إِلَّا اتِّبَاعَ الظَّنِّ﴾).',
      logicalAnalysis:
        'لاحظ أيضاً البُعد العقائدي العميق: **في التقاليد المسيحية الأولى نفسها** قبل أن تفرض الكنيسة الكبرى أرثوذكسيتها، وُجدت طوائف مبكرة (مثل بعض الفرق الغنوصية و«سفر أعمال يوحنا» و«رؤيا بطرس» المكتشفة في نجع حمادي) **أنكرت صلب المسيح الفعلي** واعتبرت أن ما وقع كان شبيهاً أو إيهاماً! فالفكرة لم يخترعها القرآن من العدم، بل أعاد تثبيت الحقيقة التاريخية الصافية وسط اضطراب الروايات.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿وَقَوْلِهِمْ إِنَّا قَتَلْنَا الْمَسِيحَ عِيسَى ابْنَ مَرْيَمَ رَسُولَ اللَّهِ وَمَا قَتَلُوهُ وَمَا صَلَبُوهُ وَلَٰكِن شُبِّهَ لَهُمْ ۚ وَإِنَّ الَّذِينَ اخْتَلَفُوا فِيهِ لَفِي شَكٍّ مِّنْهُ ۚ مَا لَهُم بِهِ مِنْ عِلْمٍ إِلَّا اتِّبَاعَ الظَّنِّ ۚ وَمَا قَتَلُوهُ يَقِينًا ۝ بَل رَّفَعَهُ اللَّهُ إِلَيْهِ ۚ وَكَانَ اللَّهُ عَزِيزًا حَكِيمًا﴾ [النساء: ١٥٧-١٥٨].\n- قوله سبحانه: ﴿إِذْ قَالَ اللَّهُ يَا عِيسَىٰ إِنِّي مُتَوَفِّيكَ وَرَافِعُكَ إِلَيَّ وَمُطَهِّرُكَ مِنَ الَّذِينَ كَفَرُوا﴾ [آل عمران: ٥٥].\n- ومن العجيب ما ورد في رسالة **العبرانيين (٥: ٧)** داخل العهد الجديد نفسه: أن المسيح «إذ قدم بصراخ شديد ودموع طلبات وتضرعات إلى القادر أن يخلّصه من الموت، **وسُمع له من أجل تقواه**»!',
      scientificHistoricalEvidence:
        'تُؤيد الدراسات التاريخية الحديثة (في سياق نقد رواية الصلب والقبض الليلي) أن الشهود المباشرين من الحواريين لم يثبتوا معاً في الموضع، كما أن القوانين الرومانية لم تكن توثق الهويات بالصور أو الوثائق، فكان الالتباس البشري ممكناً جداً — فكيف إذا أضيف إليه إرادة الله القادر على إنجاء رسوله وتطهيره من أعدائه؟',
      counterObjections:
        'قد يعترض معترض: «ولكن ماذا عن قوله تعالى: (وَالسَّلَامُ عَلَيَّ يَوْمَ وُلِدتُّ وَيَوْمَ أَمُوتُ وَيَوْمَ أُبْعَثُ حَيًّا) [مريم: ٣٣]؟»\nوالجواب: الإسلام **لا ينكر موت عيسى عليه السلام في المستقبل** بعد نزوله في آخر الزمان (وفق المتواتر من السنة الصحيحة)، وإنما ينفي **قتله وصلبه على يد أعدائه**؛ فإذا نزل كسر الصليب وأقام العدل ثم مات موتاً طبيعياً ودُفن تحقق وعد الآية تماماً!',
      conclusion:
        'تنقذ العقيدة الإسلامية مقام الله ونبيه من عقيدة «موت الإله المصلوب الملعون»، وتستقرّ على نص قرآني محكم واضح: لم يُقتل عيسى ولم يُصلب، بل استجاب الله دعاءه ورفعه إليه وحفظه، وتهافتت التفاصيل البشرية الظنية حول الحادثة لأن أحداً لم يملك عليها علماً يقينياً.',
    },
    references: [
      {
        id: 'ref-cr-1',
        title: 'تفسير القرآن العظيم (سورة النساء: ١٥٧)',
        author: 'الحافظ إسماعيل بن كثير (ت ٧٧٤هـ)',
        work: 'التفسير بالمأثور',
        details: 'التمييز بين النص القرآني القطعي في نفي الصلب وبين الأخبار الإسرائيلية غير الملزمة.',
        kind: 'primary',
      },
      {
        id: 'ref-cr-2',
        title: 'الجواب الصحيح لمن بدّل دين المسيح',
        author: 'شيخ الإسلام ابن تيمية (ت ٧٢٨هـ)',
        work: 'مقارنة الأديان',
        details: 'بيان التناقضات والتساؤلات في روايات الصلب ودفع اعتراضات النصارى.',
        kind: 'primary',
      },
      {
        id: 'ref-cr-3',
        title: 'الإعلام بما في دين النصارى من الفساد والأوهام',
        author: 'الإمام أحمد بن عمر القرطبي (ت ٦٥٦هـ)',
        work: 'مقارنة الأديان الكلاسيكية',
        details: 'فحص عقائد الصلب والفداء والفرق النصرانية المبكرة.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['original-sin-and-vicarious-atonement', 'does-jesus-claim-divinity-in-gospels', 'jesus-and-revelation-comparative'],
    argumentTree: {
      id: 'cr-root',
      label: 'قضية الصلب و«شُبِّه لهم»',
      role: 'claim',
      summary: 'هل يناقض القرآن التاريخ أم يصحّح ظنّ الشهود المضطرب؟',
      epistemicTag: 'scholarly_interpretation',
      details: 'تمييز بين النص القرآني القطعي والروايات الإسرائيلية غير الملزمة.',
      children: [
        {
          id: 'cr-r1',
          label: 'اضطراب شهادة الشهود التاريخية',
          role: 'response',
          summary: 'هرب التلاميذ، والظلمة، وتضارب الأناجيل، ومصادر خارجية متأخرة تنقل فقط الاعتقاد السائد.',
          epistemicTag: 'established_fact',
          details: 'لا يملك تاسيتوس أو يوسيفوس معاينة مباشرة.',
        },
        {
          id: 'cr-r2',
          label: 'استجابة الله لدعاء المسيح بالنجاة',
          role: 'response',
          summary: 'تؤكده العبرانيين ٥: ٧ وطوائف مسيحية مبكرة، ويعني رفع النبي وحمايته.',
          epistemicTag: 'scholarly_interpretation',
          details: 'آل عمران: ٥٥ والنساء: ١٥٧-١٥٨.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-cr-1',
        claim: 'القول إن التاريخ المحايد يثبت بيقين هوية المصلوب وأنه عيسى عليه السلام',
        supportingEvidence: ['تواتر الاعتقاد بواقعة صلب في الأناجيل وإشارتي تاسيتوس ويوسيفوس'],
        counterArguments: ['عدم مشاهدة المؤرخين غير المسيحيين للواقعة', 'هرب التلاميذ وقت القبض وتضارب الروايات الإنجيلية', 'إشارة العبرانيين ٥: ٧ إلى استجابة دعاء النجاة من الموت', 'وجود فرق مسيحية مبكرة أنكرت صلب المسيح الفعلي'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'التفاصيل المتداولة حول «اسم الشبيه» ليست من القطعيات القرآنية بل اجتهادات تفسيرية.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'cr-n1', label: 'صلب المسيح', type: 'doubt', summary: 'الاعتراض بالإجماع التاريخي.', x: 50, y: 18 },
        { id: 'cr-n2', label: 'غياب المعاينة', type: 'response', summary: 'هرب التلاميذ وتأخر المصادر.', x: 20, y: 48 },
        { id: 'cr-n3', label: 'النجاة والرفع', type: 'response', summary: 'النساء ١٥٧ والعبرانيين ٥: ٧.', x: 80, y: 48 },
        { id: 'cr-n4', label: 'ابن كثير', type: 'scholar', summary: 'فصل القطعي عن الإسرائيليات.', x: 34, y: 78 },
        { id: 'cr-n5', label: 'القرطبي', type: 'scholar', summary: 'مناقشة فرق الصلب المبكرة.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'cr-n1', to: 'cr-n2', relation: 'يفككه' },
        { from: 'cr-n1', to: 'cr-n3', relation: 'يصحّحه' },
        { from: 'cr-n3', to: 'cr-n4', relation: 'حرّره' },
        { from: 'cr-n3', to: 'cr-n5', relation: 'أرّخه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'original-sin-and-vicarious-atonement',
    slug: 'original-sin-and-vicarious-atonement',
    title: 'الخطيئة الأصلية والفداء بالصلب: هل يقبل العدل الإلهي معاقبة البريء؟',
    subtitle: 'المقابلة الأخلاقية والعقلية بين وراثة الذنب والغفران المباشر بالتوبة الصادقة في الإسلام',
    topicId: 'islam-christianity',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الإسلام والمسيحية',
    summary:
      'يعالج المقال الاعتراض المسيحي القائل إن عدل الله يستوجب ذبيحة لا متناهية للتكفير عن خطيئة آدم، ويُبرز تناقض «وراثة الذنب» و«صلب البريء» مع بديهيات العدل ونصوص العهد القديم ذاتها، مقدّماً البديل الإسلامي الرشيد: الفطرة النقية والتوبة المباشرة.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'مبدأ العدالة الفردية',
        category: 'established_fact',
        statement: 'يتفق العقل البشري والقرآن (﴿وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ﴾) بل والعهد القديم (حزقيال ١٨: ٢٠) على أن الابن لا يرث ذنب أبيه ولا يُعاقَب بريء بجريمة مذنب.',
      },
      {
        label: 'المغفرة بلا دم أو وسيط',
        category: 'philosophical_argument',
        statement: 'القرآن يقرّر أن الله القادر الرحيم يغفر الذنب مباشرةً لمن تاب وأصلح، بخلاف فكرة استيفاء «ثمن الدم» التي تهدر معنى المغفرة المجانية.',
      },
    ],
    sections: {
      introduction:
        'في كثير من الحوارات الدينية يُثار تساؤل عميق حول «العدل والرحمة»: تقول المسيحية التقليدية إن خطيئة آدم أورثت البشرية ذنباً فاسداً، وإن عدل الله يمنعه من المغفرة إلا إذا قُدّم دمٌ بريء لا متناهٍ فداءً (صلب الابن). بينما يرفض الملاحدة الأديان غالباً بسبب بشاعة هذه الفكرة بالذات! فما هو الموقف الإسلامي؟',
      disputePoint:
        'أيّ التصورين أكمل في وصف عدل الله ورحمته: تصور يحمّل مليارات الأطفال الرضّع ذنب آدم ويعدم بريئاً لإرضاء العدل، أم تصور يخلق كل إنسان على الفطرة النقية ويفتح باب التوبة المباشرة دون دم أو وسيط؟',
      strongestObjection:
        'يقول اللاهوتي المسيحي: «كما أن القاضي العادل لا يستطيع ترك مجرم دون عقوبة، فالله العادل لا يغفر خطيئة عظمى دون استيفاء العقوبة كاملة؛ والمحبة دفعت الله أن يدفع هو الثمن بدلاً عنا!»',
      historicalBackground:
        'الأمر اللافت تاريخياً أن **العهد القديم نفسه** — ولا شريعة موسى ولا اليهودية على الإطلاق — لا يعرفان عقيدة «الخطيئة الأصلية» بالمعنى البولسي/الأوغسطيني، ولا يقولان إن طفلاً رضيعاً يولد مستحقاً لعذاب النار قبل أن يعمل شيئاً! وإنما صاغ **أوغسطينوس** (القرن الخامس الميلادي) هذه العقيدة بصورتها المتشددة استناداً إلى رسائل بولس.',
      assumptionsAnalysis:
        'لنختبر تشبيه «القاضي العادل» بمنطق العقل المجرد:\n١. **هل القاضي العادل يقتل ابنه البريء ليطلق سراح قاتل محترف؟** أي محكمة في الدنيا تسمّي هذا «عدلاً»؟ بل هذا **ظلم مضاعَف**: أُفلت المذنب وعُذّب البريء!\n٢. **أليس استيفاء الثمن نقيض المغفرة؟** إذا أخذ دائن منك كامل الدين عبر شخص ثالث، فالدائن لم **يسامحك أو يغفر لك**، بل **استوفى حقّه كاملاً**! أما **المغفرة الحقيقية** فهي التجاوز عن الحق رحمةً عند التوبة والندم والإصلاح (كما يعلّم المسيح نفسه في «الصلاة الربانية»: «واغفر لنا ذنوبنا كما نغفر نحن أيضاً للمذنبين إلينا» — دون دم ولا فداء!).\n٣. **التعارض مع حزقيال (١٨: ٢٠):** نص العهد القديم قاطع: «النفس التي تخطئ هي تموت؛ **الابن لا يحمل من إثم الأب** والأب لا يحمل من إثم الابن»!',
      logicalAnalysis:
        'يحلّ الإسلام معادلة «العدل والرحمة» بانسجام تام:\n- **آدم عليه السلام** أخطأ نعم، لكنه **تاب واستغفر فغفر الله له مباشرةً** وانتهت القصة: ﴿فَتَلَقَّىٰ آدَمُ مِن رَّبِّهِ كَلِمَاتٍ فَتَابَ عَلَيْهِ ۚ إِنَّهُ هُوَ التَّوَّابُ الرَّحِيمُ﴾ [البقرة: ٣٧].\n- **كل مولود** يولد نقياً طاهراً على **الفطرة السليمة** دون خطيئة موروثة.\n- **كل إنسان** يُسأل عن عمله وحده: إن أذنب ثم تاب توبة نصوحاً وأرجع حقوق العباد، **محا الله ذنبه كله برحمته المطلقة**؛ وإن أصرّ على الظلم والجحود حاسبه الله بعدله! لا وراثة ذنب، ولا تضحية ببريء، ولا عجز في رحمة الخالق.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ﴾ [الأنعام: ١٦٤].\n- قوله سبحانه: ﴿قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ﴾ [الزمر: ٥٣].\n- وفي صحيح البخاري: «كُلُّ مَوْلُودٍ يُولَدُ عَلَى الْفِطْرَةِ».\n- وفي صحيح مسلم (الحديث القدسي): «يَا ابْنَ آدَمَ، إِنَّكَ مَا دَعَوْتَنِي وَرَجَوْتَنِي غَفَرْتُ لَكَ عَلَى مَا كَانَ فِيكَ وَلَا أُبَالِي... لَوْ بَلَغَتْ ذُنُوبُكَ عَنَانَ السَّمَاءِ ثُمَّ اسْتَغْفَرْتَنِي غَفَرْتُ لَكَ» (وورد نحوه عند الترمذي).',
      scientificHistoricalEvidence:
        'تؤكد أنظمة القانون وحقوق الإنسان الحديثة جميعها مبدأ **«شخصية العقوبة»** (عدم جواز معاقبة طفل أو قريب بجريرة أبيه، وعدم جواز إعدام بريء عن مجرم) بوصفه أسمى بديهية أخلاقية — وهو المبدأ القرآني الأصيل منذ ١٤ قرناً قبل القوانين المعاصرة!',
      counterObjections:
        'قد يعترض معترض: «لكن أليس في الإسلام أيضاً ذبائح (الأضحية والهدي)؟»\nوالجواب القرآني مدهش في وضوحه: **ذبيحة الأضحية ليست لمسح خطيئة وراثية ولا لإرضاء غضب إلهي بدم!** بل لإطعام الفقراء وتجسيد الشكر والتقوى: ﴿لَن يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا وَلَٰكِن يَنَالُهُ التَّقْوَىٰ مِنكُمْ﴾ [الحج: ٣٧].',
      conclusion:
        'التوبة المباشرة والفطرة النقية في الإسلام تحفظ **عدل الله** (لا يُعاقب بريء بغير ذنب)، و**رحمة الله** (يغفر كل ذنب لمن تاب بلا شروط تعجيزية أو دماء)، و**كرامة الإنسان** (يُولد حراً نقياً مسؤولاً عن سعيه وحده). وبهذا يسقط الاعتراض المسيحي كما يسقط رفض الملحد للظلم الموهوم المنسوب للأديان.',
    },
    references: [
      {
        id: 'ref-os-1',
        title: 'الجواب الصحيح لمن بدّل دين المسيح',
        author: 'شيخ الإسلام ابن تيمية (ت ٧٢٨هـ)',
        work: 'مقارنة الأديان',
        details: 'نقد عقيدتي الخطيئة الموروثة والفداء وبيان التوافق بين الفطرة والتوبة القرآنية.',
        kind: 'primary',
      },
      {
        id: 'ref-os-2',
        title: 'الأجوبة الفاخرة عن الأسئلة الفاجرة',
        author: 'الإمام شهاب الدين القرافي (ت ٦٨٤هـ)',
        work: 'الردود المقارنة',
        details: 'إبطال دعوى وجوب الدم لغفران الذنب ومقارنتها بحكمة الشريعة.',
        kind: 'primary',
      },
      {
        id: 'ref-os-3',
        title: 'شفاء العليل في مسائل القضاء والقدر والحكمة والتعليل',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'الفلسفة والعقيدة الإسلامية',
        details: 'تحرير عدل الله المطلق ورحمته في الحساب والتوبة وشخصية المسؤولية.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['crucifixion-and-quran-shubbha-lahum', 'trinity-rational-and-quranic-critique', 'problem-of-evil'],
    argumentTree: {
      id: 'os-root',
      label: 'الخطيئة الأصلية والفداء بالصلب',
      role: 'claim',
      summary: 'هل يتسق وراثة الذنب وصلب البريء مع العدل والرحمة؟',
      epistemicTag: 'philosophical_argument',
      details: 'مقارنة عقيدة الفداء مع الفطرة والتوبة المباشرة.',
      children: [
        {
          id: 'os-r1',
          label: 'قتل البريء ظلم مضاعف',
          role: 'response',
          summary: 'يعارض بديهة العدل، وحزقيال ١٨: ٢٠، ومبدأ شخصية العقوبة.',
          epistemicTag: 'established_fact',
          details: 'الاستيفاء الكامل للثمن يناقض معنى المغفرة المجانية.',
        },
        {
          id: 'os-r2',
          label: 'التوبة المباشرة والفطرة النقية',
          role: 'response',
          summary: 'تاب آدم فغفر له الله فوراً؛ وكل طفل يولد طاهراً يُحاسب على عمله فقط.',
          epistemicTag: 'established_fact',
          details: 'الأنعام ١٦٤ والبقرة ٣٧ والزمر ٥٣.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-os-1',
        claim: 'القول إن عدل الله يستوجب ذبيحة دموية بريئة لغفران ذنوب البشر',
        supportingEvidence: ['مفهوم التكفير الدموي في اللاهوت المسيحي البولسي'],
        counterArguments: ['نفي وراثة الذنب في حزقيال ١٨: ٢٠ والقرآن', 'ظلم معاقبة بريء عن مذنب', 'توبة آدم وقبولها فوراً في القرآن', 'قوله تعالى: لن ينال الله لحومها ولا دماؤها'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'المغفرة بالرحمة بعد التوبة الصادقة أبلغ في الكمال والعدل من استيفاء الثمن بالدم.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'os-n1', label: 'الخطيئة والفداء', type: 'doubt', summary: 'وراثة الذنب وصلب البريء.', x: 50, y: 18 },
        { id: 'os-n2', label: 'شخصية العقوبة', type: 'response', summary: 'ولا تزر وازرة وزر أخرى.', x: 20, y: 48 },
        { id: 'os-n3', label: 'التوبة المباشرة', type: 'response', summary: 'مغفرة بلا دم ولا وسيط.', x: 80, y: 48 },
        { id: 'os-n4', label: 'ابن تيمية والقرافي', type: 'scholar', summary: 'نقد منطق الفداء الدموي.', x: 34, y: 78 },
        { id: 'os-n5', label: 'حزقيال ١٨: ٢٠', type: 'argument', summary: 'الابن لا يحمل إثم الأب.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'os-n1', to: 'os-n2', relation: 'يهدمها' },
        { from: 'os-n1', to: 'os-n3', relation: 'بديلها الأكمل' },
        { from: 'os-n2', to: 'os-n4', relation: 'أصّله' },
        { from: 'os-n2', to: 'os-n5', relation: 'يؤيده' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'bible-textual-preservation-and-tahrif',
    slug: 'bible-textual-preservation-and-tahrif',
    title: 'ما الرد على «المعضلة الإسلامية» حول التوراة والإنجيل والتحريف؟',
    subtitle: 'الفرق بين الوحي الأصلي وما كُتب بأيدي البشر، وحقيقة آيتي «لا مبدّل» و«مهيمناً عليه»',
    topicId: 'islam-christianity',
    difficulty: 'متقدم',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الإسلام والمسيحية',
    summary:
      'تفكّك الدراسة شبهة «المعضلة الإسلامية» الشهيرة التي يطرحها المنصّرون بدعوى أن القرآن يشهد بصحة الكتاب المقدس الحالي أو يناقض نفسه، مبرهنةً على الفرق بين الإنجيل الأصلي والأناجيل المتأخرة، ومعنى «مهيمناً عليه»، ومؤيدة ذلك بشهادات النقد النصي الحديث للعهد الجديد.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'تحرير محل الإشكال',
        category: 'established_fact',
        statement: 'لا يساوي القرآن بين «التوراة والإنجيل» (الوحي المنزَل على موسى وعيسى عليهما السلام) وبين الأسفار البشرية المتأخرة أو رسائل بولس التي لا يدّعي أحد أن الله أملاها لفظاً.',
      },
      {
        label: 'معنى الهيمنة القرآنية',
        category: 'established_fact',
        statement: 'وصف الله القرآن بأنه «مُهَيْمِنٌ عَلَيْهِ» [المائدة: ٤٨] — أي الشاهد والحكم والمقياس الأعلى الذي يقرّ ما بقي صحيحاً في الكتب السابقة وينفي ما دخلها من تحريف وتأويل.',
      },
    ],
    sections: {
      introduction:
        'تُعدّ شبهة **«المعضلة الإسلامية» (Islamic Dilemma)** من أكثر الحجج تداولاً في القنوات التبشيرية اليوم: «يقول القرآن لليهود والنصارى احكموا بالتوراة والإنجيل، ويقول (لا مبدّل لكلمات الله)؛ فإما أن الكتاب المقدس اليوم محفوظٌ غير محرّف (فينقض هذا عقائد الإسلام)، وإما أن القرآن يأمرهم بالتحاكم إلى كتاب محرّف (وهذا عبث)!»',
      disputePoint:
        'السؤال العلمي الحاسم: هل يتحدث القرآن عن مطلق الصحة اللفظية لكل سفر في الكتاب المقدس الحالي، أم عن **بقاء بقايا الحق والوحي الأصلي** مع صريح إثبات وقوع التحريف والكتمان؟',
      strongestObjection:
        'يقول المعترض: «في سورة المائدة (٤٣، ٤٧، ٦٨) يخاطب القرآن أهل الكتاب في القرن السابع الميلادي قائلاً: (ولْيحكم أهل الإنجيل بما أنزل الله فيه) و(لستم على شيء حتى تقيموا التوراة والإنجيل)؛ فكيف يكون ما بين أيديهم محرّفاً؟»',
      historicalBackground:
        'أرسى أئمة المقارنة الإسلاميون (ابن حزم في «الفصل»، وابن تيمية في «الجواب الصحيح»، وابن كثير في التفسير، والكيرنوي في «إظهار الحق») منهجاً دقيقاً في التعامل مع الكتب السابقة — وهو المنهج النبوي في صحيح البخاري: «لَا تُصَدِّقُوا أَهْلَ الْكِتَابِ وَلَا تُكَذِّبُوهُمْ» (أي ما وافق القرآن صدّقناه، وما خالفه رددناه، وما سكت عنه توقفنا فيه)؛ فـ**التحريف واقع في بعض النصوص والتأويلات لا في كل حرف من الكتاب!**',
      assumptionsAnalysis:
        'تنهار «المعضلة المزعومة» بتفكيك ثلاثة أخطاء:\n١. **معنى «لا مبدّل لكلمات الله»:** في سورة الأنعام (١١٥) ويونس (٦٤) المراد بـ«كلمات الله» **قضاء الله وأمره وقدره ووعده بالحق** (أو حفظ القرآن تحديداً)، لا حفظ كتب السابقين التي أوكل الله حفظها للأحبار فخان بعضهم الأمانة (المائدة: ٤٤: ﴿بِمَا اسْتُحْفِظُوا مِن كِتَابِ اللَّهِ﴾!).\n٢. **لماذا أمرهم بتطبيق ما عندهم؟** لأنهم حين أنكروا أحكاماً واضحة بقيت عندهم (مثل **حدّ الرجم** في قضية اليهوديين، و**أصل التوحيد**، و**البشارة بالنبي الخاتم ﷺ**)، حاجّهم القرآن بما بقي في أيديهم من الحق (﴿وَمَا أَنزَلَ﴾ أي بالوحي الصادق الباقي فيه، لا بما ألّفوه بأيديهم!).\n٣. **التصريح الصريح بالتحريف:** كيف يتغافل المنصّر عن آيات صريحة جداً في نفس السياق القرآني تُدين كتابة النصوص باليد وتغييرها؟ مثل: ﴿فَوَيْلٌ لِّلَّذِينَ يَكْتُبُونَ الْكِتَابَ بِأَيْدِيهِمْ ثُمَّ يَقُولُونَ هَٰذَا مِنْ عِندِ اللَّهِ لِيَشْتَرُوا بِهِ ثَمَنًا قَلِيلًا﴾ [البقرة: ٧٩]، و﴿يُحَرِّفُونَ الْكَلِمَ عَن مَّوَاضِعِهِ﴾ [المائدة: ١٣]!',
      logicalAnalysis:
        'أما الأهم من ذلك فهو **الاختبار المخطوطي الواقعي** للعهد الجديد نفسه:\nلو قال المدافع المسيحي «الكتاب المقدس اليوم لم يتغير فيه حرف»، فإن **علماء النقد النصي المسيحيين أنفسهم** ينفون ذلك صراحةً! فالمقارنة بين أقدم المخطوطات (مثل السينائية والفاتيكانية من القرن الرابع) وبين الطبعات المتأخرة تكشف آلاف الاختلافات والزيادات — أبرزها:\n- **خاتمة إنجيل مرقس (١٦: ٩-٢٠)** غير موجودة في أقدم المخطوطات.\n- **قصة المرأة الزانية (يوحنا ٧: ٥٣ - ٨: ١١)** أُضيفت لاحقاً.\n- **آية الفاصلة اليوحناوية (رسالة يوحنا الأولى ٥: ٧)** — وهي **الآية الوحيدة الصريحة في التثليث**! — ثبت بإجماع العلماء أنها زيادة متأخرة فحُذفت من معظم الترجمات الإنجليزية والعربية العلمية الحديثة!',
      quranHadithEvidence:
        '- قوله تعالى: ﴿وَأَنزَلْنَا إِلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ مِنَ الْكِتَابِ وَمُهَيْمِنًا عَلَيْهِ﴾ [المائدة: ٤٨].\n- قوله سبحانه: ﴿فَوَيْلٌ لِّلَّذِينَ يَكْتُبُونَ الْكِتَابَ بِأَيْدِيهِمْ ثُمَّ يَقُولُونَ هَٰذَا مِنْ عِندِ اللَّهِ﴾ [البقرة: ٧٩].\n- قوله عز وجل: ﴿يَا أَهْلَ الْكِتَابِ قَدْ جَاءَكُمْ رَسُولُنَا يُبَيِّنُ لَكُمْ كَثِيرًا مِّمَّا كُنتُمْ تُخْفُونَ مِنَ الْكِتَابِ وَيَعْفُو عَن كَثِيرٍ﴾ [المائدة: ١٥].\n- وفي صحيح البخاري: «لَا تُصَدِّقُوا أَهْلَ الْكِتَابِ وَلَا تُكَذِّبُوهُمْ، وَقُولُوا: آمَنَّا بِاللَّهِ وَمَا أُنْزِلَ إِلَيْنَا».',
      scientificHistoricalEvidence:
        'يُقرّ علماء المخطوطات (مثل بروس متزغر وبارت إيرمان في كتب النقد النصي للعهد الجديد) أننا لا نملك نسخةً أصليةً واحدة (Autograph) من أي إنجيل، وأن أقدم المخطوطات الكاملة تعود للقرن الرابع الميلادي مع مئات الآلاف من القراءات المتباينة (وإن كان كثير منها إملائياً، فإن بعضها عقائدي مهم كـ«فاصلة يوحنا»). وهذا يثبت أن الموقف القرآني «تصديق ما وافق وهيمنة وتصحيح لما حُرّف» هو أدقّ وصف تاريخي للنص!',
      counterObjections:
        'قد يعترض معترض: «إذا كان الكتاب محرفاً فكيف تشهدون أن فيه بشارات بمحمد ﷺ؟»\nوالجواب: لأن **التحريف لم يكن استئصالاً شاملاً لكل الكتاب**، بل كان تحريفاً جزئياً لبعض المواضع والألفاظ والتأويلات (وكما بيّن ابن تيمية وابن القيم: بقي كثير من الحق في كتبهم ومنها أصول التوحيد وبعض البشارات!). فبقاء حقيقة في كتابٍ لا يعني عصمة كل فقرة فيه، تماماً كما أن وجود أخطاء في طبعة لا يبطل كل صفحة صحيحة منها.',
      conclusion:
        'تنهار «المعضلة الإسلامية» فور التخلص من القراءة الثنائية الخاطئة («إما كله محفوظ وإما كله باطل»). فالموقف القرآني وسطي وعلمي ودقيق: في الكتب السابقة **بقايا من الوحي الأصلي** وقع بجانبها **كتمان وزيادة وتغيير**، ولذلك نزل القرآن الكريم **«مهيمناً عليه»** ليفرز الحق من الباطل بيقين.',
    },
    references: [
      {
        id: 'ref-nt-1',
        title: 'إظهار الحق',
        author: 'الشيخ رحمت الله الكيرنوي (ت ١٣٠٨هـ)',
        work: 'النقد النصي ومقارنة الأديان',
        details: 'أشمل مرجع عربي في توثيق الفروق المخطوطية والزيادات في العهدين القديم والجديد.',
        kind: 'secondary',
      },
      {
        id: 'ref-nt-2',
        title: 'الفصل في الملل والأهواء والنحل',
        author: 'الإمام ابن حزم الأندلسي (ت ٤٥٦هـ)',
        work: 'نقد الكتب السابقة',
        details: 'تحليل التناقضات النصية والتاريخية وإثبات وقوع التبديل والكتمان.',
        kind: 'primary',
      },
      {
        id: 'ref-nt-3',
        title: 'الجواب الصحيح لمن بدّل دين المسيح',
        author: 'شيخ الإسلام ابن تيمية (ت ٧٢٨هـ)',
        work: 'مقارنة الأديان',
        details: 'تحرير معنى التحريف اللفظي والمعنوي وموقف القرآن من الكتب السابقة.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['quran-preservation-collection-uthman', 'trinity-rational-and-quranic-critique', 'quran-mary-trinity-objection'],
    argumentTree: {
      id: 'nt-root',
      label: 'تفكيك «المعضلة الإسلامية»',
      role: 'claim',
      summary: 'هل يشهد القرآن بصحة الكتاب المقدس الحالي أم بوقوع التحريف الجزئي؟',
      epistemicTag: 'scholarly_interpretation',
      details: 'إبطال القسمة الثنائية المتعسفة وبيان معنى الهيمنة القرآنية.',
      children: [
        {
          id: 'nt-r1',
          label: 'بقاء حق + وقوع تحريف جزئي',
          role: 'response',
          summary: 'القرآن يحاجّهم بما بقي من الحق ويُدين كتابة الأيدي وتغيير المواضع.',
          epistemicTag: 'established_fact',
          details: 'البقرة ٧٩ والمائدة ١٣-١٥ و٤٨ «مهيمناً عليه».',
        },
        {
          id: 'nt-r2',
          label: 'اعتراف النقد النصي الحديث',
          role: 'response',
          summary: 'حذف فاصلة يوحنا وإثبات تأخر خاتمة مرقس وقصة الزانية في المخطوطات.',
          epistemicTag: 'established_fact',
          details: 'مطابقة تامة لتقرير الكيرنوي وابن حزم.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-nt-1',
        claim: 'الزعم أن القرآن يصادق على عصمة كل كلمة في الكتاب المقدس الحالي',
        supportingEvidence: ['الآيات الآمرة بالتحاكم إلى التوراة والإنجيل و«لا مبدّل لكلماته»'],
        counterArguments: ['صريح آيات التحريف والكتابة باليد في القرآن', 'وصف القرآن بأنه «مهيمن عليه»', 'الفرق بين الوحي الأصلي وما أضافته الأيدي', 'إجماع النقد النصي على زيادات مثل ١ يوحنا ٥: ٧'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'وحدة الحق الإلهي لا تعني عصمة نسخ بشرية تعرضت للزيادة والنقصان.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'nt-n1', label: 'المعضلة المزعومة', type: 'doubt', summary: 'هل شهد القرآن للكتاب المقدس؟', x: 50, y: 18 },
        { id: 'nt-n2', label: 'مهيمناً عليه', type: 'response', summary: 'تصديق الباقي وتصحيح المحرّف.', x: 20, y: 48 },
        { id: 'nt-n3', label: 'شواهد المخطوطات', type: 'response', summary: 'فاصلة يوحنا وخاتمة مرقس.', x: 80, y: 48 },
        { id: 'nt-n4', label: 'ابن حزم', type: 'scholar', summary: 'نقد النصوص في الفصل.', x: 34, y: 78 },
        { id: 'nt-n5', label: 'الكيرنوي', type: 'scholar', summary: 'تحرير الفروق في إظهار الحق.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'nt-n1', to: 'nt-n2', relation: 'يفككها' },
        { from: 'nt-n1', to: 'nt-n3', relation: 'ينقضها' },
        { from: 'nt-n2', to: 'nt-n4', relation: 'وثّقه' },
        { from: 'nt-n3', to: 'nt-n5', relation: 'أثبته' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'quran-mary-trinity-objection',
    slug: 'quran-mary-trinity-objection',
    title: 'هل أخطأ القرآن حين أنكر اتخاذ مريم معبوداً من دون الله في المائدة: ١١٦؟',
    subtitle: 'التدقيق النصي بين آية التثليث (المائدة: ٧٣) وآية تأليه مريم (المائدة: ١١٦) والشواهد الكنسية',
    topicId: 'islam-christianity',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 10,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الإسلام والمسيحية',
    summary:
      'يُفنّد المقال إحدى أشهر الشبهات المسيحية ضد القرآن (الادعاء بأنه خلط بين الروح القدس والسيدة مريم داخل الثالوث)، موضحاً أن المائدة: ١١٦ لم تذكر لفظ «ثلاثة» أصلاً، بل أنكرت عبادة وتقديس مريم والمسيح من دون الله وهو واقع موثق في فرق كنسية مبكرة ومظاهر التعظيم الكنسي.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'تصحيح قراءة النص',
        category: 'established_fact',
        statement: 'لا يقول القرآن في سورة المائدة: ١١٦ إن الثالوث مكون من الله وعيسى ومريم! بل يتكلم عن «إِلَٰهَيْنِ مِن دُونِ اللَّهِ»، بينما ناقش التثليث مستقلّاً في المائدة: ٧٣.',
      },
      {
        label: 'توثيق تاريخي كنسي',
        category: 'established_fact',
        statement: 'أعلن مجمع أفسس (٤٣١م) مريم «والدة الإله» (Theotokos)، وذكر القديس إبيفانيوس فرقة مسيحية في الجزيرة العربية (المريميون / Collyridians) تعبد مريم صراحةً.',
      },
    ],
    sections: {
      introduction:
        'يُكرّر بعض النصارى والملحدين شبهةً يظنّونها قاضية: «القرآن لا يعرف العقيدة المسيحية؛ فقد ظنّ أن الثالوث هو الأب والابن ومريم، والدليل قوله تعالى في سورة المائدة (١١٦): ﴿أَأَنتَ قُلْتَ لِلنَّاسِ اتَّخِذُونِي وَأُمِّيَ إِلَٰهَيْنِ مِن دُونِ اللَّهِ﴾!» والحقيقة أن هذا الخطأ موجود في **فهم المعترض** لا في نص القرآن!',
      disputePoint:
        'التحقيق اللغوي والتاريخي يتجه لسؤالين: هل عرّف القرآن «الثالوث» بأنه مريم وعيسى والله؟ وما معنى «اتخاذ مريم إلهاً» في لغة القرآن وسياق الممارسات الكنسية الشرقية والجزيرة العربية في القرن السابع؟',
      strongestObjection:
        'يقول المعترض: «لا الكاثوليك ولا الأرثوذكس ولا البروتستانت يؤمنون اليوم بأن مريم أقنوم في الثالوث؛ فلماذا يوجّه القرآن سؤالاً للمسيح عنها؟»',
      historicalBackground:
        'منذ **مجمع أفسس (٤٣١م)** الذي أطلق على السيدة مريم لقب **«والدة الإله / Theotokos»**، تصاعدت مكانة مريم في الكنائس الشرقية والبيزنطية إلى مستوى التقديس والصلاة المباشرة لها وطلب الشفاعة والغفران والحماية منها! والأكثر من ذلك أن المؤرخ الكنسي **إبيفانيوس السلاميسي** (القرن الرابع) ذكر في موسوعته (*Panarion*) فرقة مسيحية انتشرت في **تراقيا والجزيرة العربية** تُدعى **«المريميون / Collyridians»** كانت تقدّم القرابين وتؤلّه مريم وتعدّها إلهاً!',
      assumptionsAnalysis:
        'يقع الاعتراض في مغالطتين واضحتين:\n١. **نِسبة قولٍ للقرآن لم يقله:** اقرأ المائدة: ١١٦ حرفاً بحرف: لا يوجد فيها لا لفظ «الثالوث» ولا لفظ «ثلاثة» ولا «الأقنوم الثالث»! وإنما سؤال عن **عبادة عيسى وأمه (اتخاذ إلهين من دون الله)**، بينما جاء ذكر «ثالث ثلاثة» في **آية أخرى منفصلة** (المائدة: ٧٣).\n٢. **جهل بسعة مصطلح «إله/رب» في لسان القرآن:** يعني «اتخاذ شيء إلهاً» في القرآن توجيه **العبادة أو الدعاء أو الخضوع المطلق** له وإن لم يُصرّح أصحابه باسمه في قانون الإيمان! والدليل الصريح: وصف القرآن لليهود والنصارى بأنهم ﴿اتَّخَذُوا أَحْبَارَهُمْ وَرُهْبَانَهُمْ أَرْبَابًا مِّن دُونِ اللَّهِ﴾ [التوبة: ٣١] — مع أنهم لا يضعون الرهبان ضمن الثالوث ولا يسمونهم آلهة، وإنما **يطيعونهم في التحليل والتحريم من دون الله**!',
      logicalAnalysis:
        'لو طبّقنا منطق المعترض السطحي على نفس المنهج القرآني في سورة التوبة (٣١) وسورة الفرقان (٤٣: ﴿مَنِ اتَّخَذَ إِلَٰهَهُ هَوَاهُ﴾)، للزم أن القرآن يظن «الهوى» أو «الرهبان» جزءاً من الثالوث، وهو ما لا يقوله عاقل! فالقرآن يخاطب **الواقع العملي للعبادة والتعظيم** سواء كان صريحاً (كالمريميين) أو ممارسةً صامتةً (كالصلاة لمريم وطلب النجاة منها والركوع لأيقوناتها).',
      quranHadithEvidence:
        '- قوله تعالى: ﴿وَإِذْ قَالَ اللَّهُ يَا عِيسَى ابْنَ مَرْيَمَ أَأَنتَ قُلْتَ لِلنَّاسِ اتَّخِذُونِي وَأُمِّيَ إِلَٰهَيْنِ مِن دُونِ اللَّهِ ۖ قَالَ سُبْحَانَكَ مَا يَكُونُ لِي أَنْ أَقُولَ مَا لَيْسَ لِي بِحَقٍّ﴾ [المائدة: ١١٦].\n- قوله سبحانه في التثليث منفصلاً: ﴿لَقَدْ كَفَرَ الَّذِينَ قَالُوا إِنَّ اللَّهَ ثَالِثُ ثَلَاثَةٍ﴾ [المائدة: ٧٣].\n- قوله عز وجل في تشخيص البشرية الكاملة لهما: ﴿مَّا الْمَسِيحُ ابْنُ مَرْيَمَ إِلَّا رَسُولٌ قَدْ خَلَتْ مِن قَبْلِهِ الرُّسُلُ وَأُمُّهُ صِدِّيقَةٌ ۖ كَانَا يَأْكُلَانِ الطَّعَامَ﴾ [المائدة: ٧٥].',
      scientificHistoricalEvidence:
        'يُوثّق المؤرخون الكنسيون أن صلوات مثل «يا والدة الإله خلّصينا» وطقوس التوجه المباشر لمريم بالعصمة المطلقة والشفاعة المستقلة، ووجود طائفة **المريميين** في الجزيرة العربية قبل الإسلام، كل ذلك يفسّر لماذا جاء التعبير القرآني في المائدة: ١١٦ **دقيقاً تاريخياً ولغوياً لأبعد حد**؛ بل يؤكّد أن **المريميين** كانوا معروفين في البيئة العربية نفسها!',
      counterObjections:
        'قد يعترض معترض: «ولكننا لا نعبد مريم بل نُكرّمها فقط (Hyperdulia لا Latria)!»\nوالجواب: هذا التمييز اللاتيني الدقيق بين «درجات التقديس» لا يمنع حقيقة أن **الدعاء الصريح والتوجه بالنجاة والاستعانة الغيبية بمخلوق** من دون الله هو في معيار التوحيد القرآني «اتخاذ معبود من دون الله»، ولذلك حسم الله الموقف برفع شأن مريم بوصفها **«صِدِّيقَةً»** عابدةً لله، لا معبودةً تُدعى من دونه!',
      conclusion:
        'لا خطأ في القرآن البتة؛ فالآية لم تعرّف الثالوث النيقي بمريم، بل فضحت **غلوّ التأليه والتقديس** الموجه لغير الله (سواء عند فرق مريمية صريحة أو في طقوس الصلاة لوالدة الإله). وهكذا يظل القرآن دقيقاً نصياً وتاريخياً ولاهوتياً مع إجلاله الكامل لمكانة أم المسيح عليهما السلام.',
    },
    references: [
      {
        id: 'ref-mt-1',
        title: 'تفسير القرآن العظيم (سورة المائدة: ١١٦)',
        author: 'الحافظ إسماعيل بن كثير (ت ٧٧٤هـ)',
        work: 'التفسير بالمأثور',
        details: 'تفسير اتخاذ عيسى ومريم إلهين وبيان براءة المسيح من الغلو.',
        kind: 'primary',
      },
      {
        id: 'ref-mt-2',
        title: 'مفاتيح الغيب (التفسير الكبير)',
        author: 'الإمام فخر الدين الرازي (ت ٦٠٦هـ)',
        work: 'التفسير الكلامي والفلسفي',
        details: 'الفصل الدقيق بين آية التثليث (٧٣) وآية عبادة مريم والمسيح (١١٦).',
        kind: 'primary',
      },
      {
        id: 'ref-mt-3',
        title: 'التحرير والتنوير',
        author: 'الإمام محمد الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'التفسير اللغوي والمقاصدي',
        details: 'بيان السعة الدلالية لمصطلح «اتخاذ إله» وسياقه التاريخي في الملل النصرانية.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['trinity-rational-and-quranic-critique', 'bible-textual-preservation-and-tahrif', 'does-jesus-claim-divinity-in-gospels'],
    argumentTree: {
      id: 'mt-root',
      label: 'شبهة ذكر مريم في المائدة: ١١٦',
      role: 'claim',
      summary: 'هل خلط القرآن بين مريم والروح القدس داخل الثالوث؟',
      epistemicTag: 'established_fact',
      details: 'تحرير نصي ولغوي وتاريخي للآية.',
      children: [
        {
          id: 'mt-r1',
          label: 'الآية لم تذكر لفظ «الثالوث» أصلاً',
          role: 'response',
          summary: 'المائدة ١١٦ تتكلم عن اتخاذ إلهين من دون الله، بينما التثليث في آية ٧٣.',
          epistemicTag: 'established_fact',
          details: 'إسقاط فرضية الخلط من نفس النص القرآني.',
        },
        {
          id: 'mt-r2',
          label: 'المريميون وطقوس التقديس الكنسي',
          role: 'response',
          summary: 'فرقة Collyridians في الجزيرة العربية + لقب «والدة الإله» في أفسس ٤٣١م.',
          epistemicTag: 'established_fact',
          details: 'سعة لفظ «اتخاذ إله» مثل آية الأحبار والرهبان (التوبة: ٣١).',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-mt-1',
        claim: 'القول إن القرآن أخطأ فعرّف الثالوث النصراني بمريم بدلاً من الروح القدس',
        supportingEvidence: ['الخلط بين سورة المائدة ٧٣ وسورة المائدة ١١٦'],
        counterArguments: ['خلوّ المائدة ١١٦ من أي ذكر للثالوث أو «ثلاثة»', 'استعمال «اتخاذ إله» للغلو والدعاء كآية الرهبان', 'توثيق إبيفانيوس لفرقة المريميين في الجزيرة العربية', 'قرار مجمع أفسس ٤٣١م بلقب والدة الإله'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'التدقيق في لفظ الآية يزيل الشبهة فوراً دون أي تأويل متكلف.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'mt-n1', label: 'المائدة: ١١٦ ومريم', type: 'doubt', summary: 'دعوى خلط القرآن في الثالوث.', x: 50, y: 18 },
        { id: 'mt-n2', label: 'دلالة اتخاذ إله', type: 'response', summary: 'العبادة والدعاء لا الثالوث النيقي.', x: 20, y: 48 },
        { id: 'mt-n3', label: 'المريميون وأفسس', type: 'response', summary: 'شواهد تاريخية عربية وكنسية.', x: 80, y: 48 },
        { id: 'mt-n4', label: 'الرازي وابن كثير', type: 'scholar', summary: 'الفصل بين آيتي ٧٣ و١١٦.', x: 34, y: 78 },
        { id: 'mt-n5', label: 'ابن عاشور', type: 'scholar', summary: 'دقة الدلالة في التحرير والتنوير.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'mt-n1', to: 'mt-n2', relation: 'يصحّحه' },
        { from: 'mt-n1', to: 'mt-n3', relation: 'يوثّقه' },
        { from: 'mt-n2', to: 'mt-n4', relation: 'بيّنه' },
        { from: 'mt-n2', to: 'mt-n5', relation: 'حرّره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'torah-abrogation-naskh-objection',
    slug: 'torah-abrogation-naskh-objection',
    title: 'شبهة نسخ التوراة: هل يُعدّ تعديل الشرائع بعد موسى عليه السلام تناقضاً في إرادة الله؟',
    subtitle: 'الفصل الكلامي بين «البداء» و«النسخ» وشواهد تغيّر الشرائع داخل العهد القديم نفسه',
    topicId: 'islam-judaism',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الإسلام واليهودية',
    summary:
      'يعالج المقال الاعتراض اليهودي الأشهر على النبوة الخاتمة، والقائم على أن الله أعطى التوراة عهداً أبدياً لا يقبل التعديل أو النسخ، مبيناً الفارق الحاسم بين «تغيّر العلم الإلهي» (البداء) وبين «توقيت الأحكام الشرعية بحكمة مسبقة» (النسخ)، وموثقاً وقوع النسخ فعلياً داخل نصوص العهد القديم ذاتها.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'تحرير محل النزاع الكلامي',
        category: 'established_fact',
        statement: 'النسخ في الإسلام لا يعني تبدّل رأي الله أو ظهور ما كان خافياً عليه، بل انتهاء أمد حكم عملي بعلم الله الأزلي وبقاء أصول التوحيد والعدل ثابتة لا تُنسخ.',
      },
      {
        label: 'شاهد نصي من العهد القديم',
        category: 'established_fact',
        statement: 'توثّق الأسفار العبرية نفسها تغيّر أحكام عملية بين عصور الأنبياء (كالزواج من الأختين وتحريم بعض الأطعمة ونبوءة «العهد الجديد» في إرميا ٣١: ٣١).',
      },
    ],
    sections: {
      introduction:
        'يُعدّ اعتراض **«استحالة نسخ التوراة»** حجر الزاوية في الجدل اليهودي الكلاسيكي ضد كل من المسيحية والإسلام؛ إذ يرى كثير من أحبار اليهود أن الله لما أعطى الشريعة الموسوية في طور سيناء وصف بعض فرائضها بأنها «أبدية» (خُقّات عولام)، وحذّر من الزيادة عليها أو النقصان منها (تثنية ٤: ٢، ١٣: ١)، فكيف يُعقل أن يرسل الله نبياً لاحقاً ينسخ أحكام السبت أو القرابين أو بعض المحرمات؟',
      disputePoint:
        'يدور الخلاف حول طبيعة التشريع الإلهي: هل إرادة الله المشرِّعة للشرائع العملية ثابتة بحيث لا يجوز توقيت حكم بزمن محدد، أم أن الحكيم العليم يشرّع لكل مرحلة بشرية ما يصلحها مع ثبات العقيدة التوحيدية وأمهات الأخلاق؟',
      strongestObjection:
        'يقول المعترض اليهودي: «العهد القديم نص صريح على أن كلام الله لا يتغير، وأن شريعة موسى عهد أبدي لنسل إسرائيل؛ وإذا أمكن لله أن يغيّر شريعته فهذا يعني — بحسب تعبيركم الكلامي — إما خطأ في التشريع الأول أو تغيّراً في علم الله!»',
      historicalBackground:
        'ناقش علماء الإسلام هذه الشبهة بعمق منذ القرون الأولى، فصنّفوا فصولاً كاملة في الرد عليها كما فعل **الباقلاني** و**الجويني** و**ابن حزم** و**القرافي** و**ابن تيمية** و**الكيرنوي**، وفي المقابل طوّر الفيلسوف اليهودي **موسى بن ميمون (ت ١٢٠٤م)** الأصل التاسع من مبادئه الثلاثة عشر الذي ينفي استبدال التوراة. واللافت أن المتأمل في **شريعة العهد القديم وتاريخها** يجد أن الشريعة العملية تغيّرت مرات متعددة حتى قبل بعثة موسى وبعده.',
      assumptionsAnalysis:
        'يقوم الاعتراض اليهودي على ثلاث مغالطات منطقية ولغوية:\n١. **الخلط بين «البداء» و«النسخ»:** «البداء» هو أن يغيّر الإنسان قراره لأن معلوماته نقصت أو طرأ أمر لم يتوقعه؛ وهذا محال على الله باتفاق المسلمين. أما «النسخ» فهو كالطبيب الحكيم الذي يعلم منذ اليوم الأول أنه سيعطي المريض دواءً لمدة أسبوع ثم يستبدله بدواء آخر بعد تحسنه؛ فالعلم ثابت والخطة أزلية وإن تغيّر الأمر الظاهر.\n٢. **تعميم معنى «الأبدي» (עוֹלָם / عولام):** في اللغة العبرية التوراتية لا تعني كلمة «عولام» دائماً الأبدية اللانهائية، بل تُستعمل بمعنى **«طويل المدى» أو «مدى الحياة/الحقبة»**؛ ومثال ذلك تشريع العبد العبراني في الخروج (٢١: ٦) أن يخدم سيده «إلى الأبد» (أي مدى حياته فقط)، واستعمالها لشعائر الهيكل والقرابين التي توقفت عملياً منذ هدم الهيكل الثاني عام ٧٠م!\n٣. **الخلط بين المنع البشري والنسخ الإلهي:** نهي التثنية (٤: ٢) «لا تزيدوا على الكلام... ولا تنقصوا منه» موجّه لبني إسرائيل كي لا يحرّفوا الوحي بأهوائهم البشرية، ولا يمنع **اللهَ نفسه** من إرسال نبي جديد يبيّن عهداً أوسع.',
      logicalAnalysis:
        'الشرائع العملية كالدواء والمناهج التربوية تُبنى على **مصالح العباد وتدرّج الأمم**، بينما **الحقائق الخبرية والتوحيدية والأخلاق الكلية** (كوجود الله ووحدانيته وصدق الأنبياء وحسن العدل وقبح الظلم) لا تقبل النسخ مطلقاً. ومن ثمّ فإن ثبات الله سبحانه يقتضي حفظ **أصول الدين** لا تجميد كل تفصيل تشريعي خاص بأمة ما، مثل عقوبات الذنوب المؤقتة التي فرضها الله على بني إسرائيل بعينهم ثم رفعها بالرحمة في الرسالة الخاتمة.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿مَا نَنسَخْ مِنْ آيَةٍ أَوْ نُنسِهَا نَأْتِ بِخَيْرٍ مِّنْهَا أَوْ مِثْلِهَا ۗ أَلَمْ تَعْلَمْ أَنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ﴾ [البقرة: ١٠٦].\n- قوله سبحانه في بيان خصوصية بعض محرمات بني إسرائيل العقابية: ﴿فَبِظُلْمٍ مِّنَ الَّذِينَ هَادُوا حَرَّمْنَا عَلَيْهِمْ طَيِّبَاتٍ أُحِلَّتْ لَهُمْ﴾ [النساء: ١٦٠].\n- قوله عز وجل: ﴿كُلُّ الطَّعَامِ كَانَ حِلًّا لِّبَنِي إِسْرَائِيلَ إِلَّا مَا حَرَّمَ إِسْرَائِيلُ عَلَىٰ نَفْسِهِ مِن قَبْلِ أَن تُنَزَّلَ التَّوْرَاةُ﴾ [آل عمران: ٩٣].\n- وقوله تعالى مؤكداً أن الرسالة المحمدية ترفع الأغلال المرحلية: ﴿وَيَضَعُ عَنْهُمْ إِصْرَهُمْ وَالْأَغْلَالَ الَّتِي كَانَتْ عَلَيْهِمْ﴾ [الأعراف: ١٥٧].',
      scientificHistoricalEvidence:
        'تُقدّم نصوص العهد القديم نفسها أدلة تاريخية قاطعة على وقوع النسخ بين شرائع الأنبياء: فقد أُبيح للنبي يعقوب الجمع بين الأختين (ليئة وراحيل في التكوين ٢٩) ثم حُرّم ذلك في توراة موسى (اللاويين ١٨: ١٨)؛ وكان **العمل يوم السبت** أو **الختان** غير مفروضين على آدم ونوح؛ كما أباح الله لنوح كل حيوانٍ طعاماً (التكوين ٩: ٣) ثم خصّ موسى بني إسرائيل بقائمة محرمات مفصلة في اللاويين ١١؛ بل يبشّر سفر **إرميا (٣١: ٣١)** صراحةً: «ها أيام تأتي يقول الرب وأقطع مع بيت إسرائيل... **عهداً جديداً** ليس كالعهد الذي قطعته مع آبائهم».',
      counterObjections:
        'قد يعترض معترض: «إذن ما معنى التشديد على حرمة النقص والزيادة في التثنية ١٣: ١؟»\nوالجواب: اقرأ السياق كاملاً؛ فالأصحاح يتحدث عن **نبي كاذب يدعو لعبادة آلهة أخرى!**، ثم يأتي بعده بخمسة أصحاحات فقط (التثنية ١٨: ١٨-١٩) الأمر الصريح بإطاعة النبي القادم مثل موسى الذي يتكلم باسم الله الواحد. فمن يدعو لتوحيد الله الخالص ومكارم الأخلاق لا يندرج أبداً تحت نهي التثنية ١٣.',
      conclusion:
        'النسخ ليس نقصاً في العلم الإلهي ولا نقضاً للتوراة، بل هو مظهر من مظاهر **حكمة الله ورحمته وتدرّج الهداية البشرية**. فالإسلام صدّق **التوحيد الإبراهيمي والموسوي الأصيل** وأبقاه خالداً، وأتى بشريعة عالمية راشدة تخفّف الأغلال الخاصة ببني إسرائيل وتنسجم مع فطرة البشر جميعاً إلى قيام الساعة.',
    },
    references: [
      {
        id: 'ref-ij-1',
        title: 'الجواب الصحيح لمن بدّل دين المسيح (ومناقشة شبهات اليهود في النسخ)',
        author: 'شيخ الإسلام أحمد بن تيمية (ت ٧٢٨هـ)',
        work: 'العقيدة ومقارنة الأديان',
        details: 'تحرير الفرق الكلامي بين النسخ والبداء وخصوصية شرائع بني إسرائيل.',
        kind: 'primary',
      },
      {
        id: 'ref-ij-2',
        title: 'الفصل في الملل والأهواء والنحل (باب إثبات النسخ)',
        author: 'الإمام أبو محمد بن حزم الأندلسي (ت ٤٥٦هـ)',
        work: 'مقارنة الأديان والنقد النصي',
        details: 'استقصاء الشواهد النصية لوقوع النسخ داخل التوراة ذاتها قبل موسى وبعده.',
        kind: 'primary',
      },
      {
        id: 'ref-ij-3',
        title: 'إظهار الحق (الباب الثالث: في النسخ)',
        author: 'الشيخ رحمت الله الكيرنوي (ت ١٣٠٨هـ)',
        work: 'مقارنة الأديان',
        details: 'مناقشة لفظ «عولام» العبرية وإرميا ٣١: ٣١ والرد على اعتراض استحالة النسخ.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['jewish-prophethood-deuteronomy-18-and-ishmael', 'old-testament-preservation-and-masoretic-variants', 'religious-diversity-differences'],
    argumentTree: {
      id: 'ij-root',
      label: 'شبهة استحالة نسخ التوراة',
      role: 'claim',
      summary: 'هل يناقض نسخ الشريعة الموسوية كمال علم الله وإرادته؟',
      epistemicTag: 'philosophical_argument',
      details: 'تمييز كلامي ونصي بين البداء المستحيل والنسخ الحكيم.',
      children: [
        {
          id: 'ij-r1',
          label: 'الفرق بين البداء والنسخ',
          role: 'response',
          summary: 'النسخ توقيت أزلي معلوم لله مسبقاً وليس تغيّراً في العلم الإلهي.',
          epistemicTag: 'philosophical_argument',
          details: 'قياس الطبيب الحكيم ومثال القرآن في سورة البقرة ١٠٦.',
        },
        {
          id: 'ij-r2',
          label: 'أدلة النسخ داخل العهد القديم نفسه',
          role: 'response',
          summary: 'تغيّر شريعة الأختين والمحرمات الغذائية ونبوءة «العهد الجديد» في إرميا ٣١: ٣١.',
          epistemicTag: 'established_fact',
          details: 'مع سعة لفظ «عولام» العبرية وعدم دلالتها الدائمة على الأبدية المطلقة.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ij-1',
        claim: 'القول إن الشريعة الموسوية تمنع عقلاً ونقلاً أي تشريع إلهي لاحق بعدها',
        supportingEvidence: ['وصف بعض فرائض التوراة بـ«عولام» والنهي عن الزيادة والنقصان في التثنية ٤: ٢'],
        counterArguments: ['وقوع تبدّل الأحكام بين نوح ويعقوب وموسى داخل التوراة ذاتها', 'دلالة لفظ «عولام» على طول المدة لا الاستمرار الأزلي حتماً', 'نبوءة إرميا ٣١: ٣١ الصريحة بـ«عهد جديد»', 'توقف القرابين والهيكل عملياً منذ ٧٠م مع استمرار الدين'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'يتفق الطرفان على ثبات التوحيد والأخلاق الكلية؛ ومحل النزاع هو توقيت الفرائض العملية فقط.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ij-n1', label: 'استحالة النسخ', type: 'doubt', summary: 'اعتراض أبدية التوراة.', x: 50, y: 18 },
        { id: 'ij-n2', label: 'النسخ لا البداء', type: 'response', summary: 'توقيت إلهي أزلي حكيم.', x: 22, y: 48 },
        { id: 'ij-n3', label: 'عهد إرميا ٣١', type: 'response', summary: 'شواهد داخل العهد القديم.', x: 78, y: 48 },
        { id: 'ij-n4', label: 'ابن حزم', type: 'scholar', summary: 'تتبع النسخ في التوراة.', x: 34, y: 78 },
        { id: 'ij-n5', label: 'الكيرنوي', type: 'scholar', summary: 'تحرير دلالة «عولام».', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ij-n1', to: 'ij-n2', relation: 'يفككه' },
        { from: 'ij-n1', to: 'ij-n3', relation: 'ينقضه' },
        { from: 'ij-n3', to: 'ij-n4', relation: 'وثّقه' },
        { from: 'ij-n3', to: 'ij-n5', relation: 'حرّره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'quran-uzayr-son-of-god-objection',
    slug: 'quran-uzayr-son-of-god-objection',
    title: 'شبهة «عزير ابن الله» في سورة التوبة: ٣٠ — هل أخطأ القرآن في وصف عقيدة اليهود؟',
    subtitle: 'تحليل أسلوب «تغليب البعض»، وقراءة سياق التوبة ٣٠-٣١، وشواهد الأدب اليهودي القديم',
    topicId: 'islam-judaism',
    difficulty: 'متوسط',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الإسلام واليهودية',
    summary:
      'يُفنّد المقال إحدى أشهر الشبهات اليهودية والاستشراقية ضد القرآن حول قوله تعالى: «وَقَالَتِ الْيَهُودُ عُزَيْرٌ ابْنُ اللَّهِ»، موضحاً القاعدة اللغوية في نسبة قول طائفة معينة إلى جنسها، مع عرض التحقيقات التفسيرية والتاريخية لتقديس عزرا في بعض التيارات اليهودية القديمة، وبيان نزاهة البحث الإسلامي في عدم تعميم ذلك على اليهود جميعاً اليوم.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'موقف اليهودية الربانية',
        category: 'established_fact',
        statement: 'لا تؤمن اليهودية الربانية السائدة اليوم بأن عزيراً (عزرا الكاتب) ابن الله بالمعنى الحرفي؛ وهذا أمر يقرّ به كبار المفسرين المسلمين أنفسهم.',
      },
      {
        label: 'قاعدة قرآنية وتفسيرية محكمة',
        category: 'scholarly_interpretation',
        statement: 'قرّر الطبري والقرطبي وابن حزم والرازي وابن كثير وابن عاشور أن الآية تحكي قول «فرقة خاصة» من يهود عصر النبوة، على قاعدة إسناد فعل البعض إلى القوم حين لا ينكره المجموع.',
      },
    ],
    sections: {
      introduction:
        'يُكرّر بعض اليهود والملحدين والمنصرين اعتراضاً يزعمون أنه خطأ تاريخي فادح في القرآن: «كيف يقول القرآن في سورة التوبة (٣٠): ﴿وَقَالَتِ الْيَهُودُ عُزَيْرٌ ابْنُ اللَّهِ﴾ مع أن اليهود الموحدين لا يؤمنون بأن عزرا ابن الله أبداً؟» ويقتضي الإنصاف العلمي أن نراجع **أسلوب القرآن، وسياق الآية، وأقوال المفسرين، والأدب اليهودي القديم** معاً قبل إصدار أي حكم.',
      disputePoint:
        'هل أراد القرآن بهذه الآية تقرير عقيدة مُجمَع عليها لدى كل اليهود في جميع العصور والأمصار، أم أنه حكاية لقولٍ وقع فعلاً من **فئة أو فرقة معينة** في البيئة الحجازية أو التاريخية في معرض بيان الغلوّ في الأحبار والأنبياء؟',
      strongestObjection:
        'يقول المعترض: «ظاهر لفظ «اليهود» يعطي العموم، ولا يوجد في التلمود أو المشنا أو كتب الفلسفة اليهودية (كموسى بن ميمون) أي نص يقول إن عزرا ابن الله! ألا يدل هذا على خطأ تاريخي في النص؟»',
      historicalBackground:
        'تُبيّن كتب التفسير الكلاسيكية (كالقرطبي وابن كثير وابن عاشور) والسيرة النبوية أن الآية نزلت في **يهود المدينة** وتحديداً جماعة منهم (وردت أسماء بعضهم في كتب التفسير والمغازي كفنحاص وشاس وأشيع، ولم يعترض يهود المدينة على القرآن بأنه كذب عليهم عندما تُليت عليهم السورة!). والأهم أن **التراث اليهودي غير القانوني/الأبوكريفي** القديم يحتوي على آثار واضحة من المبالغة في تعظيم عزرا؛ ففي سفر **عزرا الرابع / إسدراس الثاني (14: 9، 49-50)** يُرفع عزرا حياً إلى جوار «ابنه [ابن الله]» ومعاونه الأعلى، كما تُوجد في أدبيات الباطنية اليهودية القديمة (كـ**أخنوخ الثالث / ميتاترون**) وفي القبالاة تعبيرات تمنح شخصيات مختارة صفات إلهية فرعية («يهوه الأصغر» أو «أبناء الله»)، وهو ما يُسمى عند بعض مؤرخي الأديان اليهود مثل **موشيه إيدل** و**آلان سيغال** تيار «القدرتين في السماء» (*Two Powers in Heaven*).',
      assumptionsAnalysis:
        'يقوم الاعتراض على افتراضين غير دقيقين:\n١. **افتراض أن ألف «ال» في «اليهود» تفيد الإحاطة بكل فرد في كل زمان:** وهذا خلاف أسلوب العرب والقرآن والكتاب المقدس نفسه! فالقرآن يقول ﴿لَّقَدْ سَمِعَ اللَّهُ قَوْلَ الَّذِينَ قَالُوا إِنَّ اللَّهَ فَقِيرٌ﴾ [آل عمران: ١٨١]، ويقول ﴿وَقَالَتِ الْيَهُودُ يَدُ اللَّهِ مَغْلُولَةٌ﴾ [المائدة: ٦٤] — مع أن المفسرين متفقون أن ذلك صدر من **أفراد أو طائفة خاصة** (مثل فنحاص)! ومثل ذلك قول القرآن ﴿قَالَتِ الْأَعْرَابُ آمَنَّا﴾ و﴿الَّذِينَ قَالَ لَهُمُ النَّاسُ إِنَّ النَّاسَ قَدْ جَمَعُوا لَكُمْ﴾؛ ولم يقصد «كل إنسان على الأرض»! بل التوراة نفسها تنسب عبادة العجل إلى «بني إسرائيل» رغم وجود هارون وآلاف الموحّدين!\n٢. **افتراض أن غياب العقيدة من التلمود المتأخر ينفي وجودها في جزيرة العرب بالقرن السابع:** فالتلمود يعبّر عن تيار **اليهودية الربانية** المنتصر لاحقاً، ولم تكن يهودية الجزيرة العربية قبل الإسلام نسخة متطابقة من مدرسة بابل أو فلسطين، بل عاشت فيها تيارات متأثرة بأدب الرؤيا (Apocalyptic) وتقديس عزرا مجدّد التوراة.',
      logicalAnalysis:
        'ثمة قرينة **تاريخية قاطعة** لا ينتبه إليها المعترضون: **لو لم يكن أحدٌ من يهود المدينة أو الجزيرة يقول ذلك أو يعظّم عزيراً بهذا المعنى، لكان أول من يُكذّب النبي ﷺ ويفضح الدعوة هم يهود المدينة أنفسهم الذين كانوا يتربصون بأدنى غلطة!** ولكن كتب السيرة والتاريخ **لا تسجّل اعتراضاً واحداً** من يهود المدينة ينفي وقوع هذا القول؛ مما يدل على أنه كان معروفاً ومألوفاً لدى طائفة منهم في محيط نزول الوحي! ويؤكد السياق في الآية التالية مباشرةً (التوبة: ٣١: ﴿اتَّخَذُوا أَحْبَارَهُمْ وَرُهْبَانَهُمْ أَرْبَابًا مِّن دُونِ اللَّهِ﴾) أن محور النقد القرآني هو **ظاهرة الغلوّ في الرجال الصالحين**، سواء بلغت حد القول الصريح بالبنوة أو حد الطاعة المطلقة في التحليل والتحريم.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿وَقَالَتِ الْيَهُودُ عُزَيْرٌ ابْنُ اللَّهِ وَقَالَتِ النَّصَارَى الْمَسِيحُ ابْنُ اللَّهِ ۖ ذَٰلِكَ قَوْلُهُم بِأَفْوَاهِهِمْ ۖ يُضَاهِئُونَ قَوْلَ الَّذِينَ كَفَرُوا مِن قَبْلُ﴾ [التوبة: ٣٠].\n- قوله سبحانه في الآية التالية مباشرةً: ﴿اتَّخَذُوا أَحْبَارَهُمْ وَرُهْبَانَهُمْ أَرْبَابًا مِّن دُونِ اللَّهِ﴾ [التوبة: ٣١].\n- وقوله تعالى في توحيد الصفة ومنع البنوة مطلقاً: ﴿وَقُلِ الْحَمْدُ لِلَّهِ الَّذِي لَمْ يَتَّخِذْ وَلَدًا وَلَمْ يَكُن لَّهُ شَرِيكٌ فِي الْمُلْكِ﴾ [الإسراء: ١١١].',
      scientificHistoricalEvidence:
        'صرّح **ابن حزم الأندلسي** في «الفصل» و**الإمام القرطبي** في تفسيره و**ابن كثير** و**الطاهر بن عاشور** بأن هذه المقالة ليست مذهب جميع اليهود، بل قولُ **طائفة منقرضة أو فئة من يهود المدينة**. كما تُبرز الدراسات التاريخية الحديثة حول يهودية ما بين العهدين (كأعمال يوفال وبارتي وسيلفرمان وغيرهم حول أدب *4 Ezra* و*3 Enoch*) أن تيار **«تأليه أو تمجيد الشخصيات الوسيطة»** — بما في ذلك عزرا الذي أعاد كتابة التوراة المحفوظة بزعمهم — كان حاضراً في هوامش التراث اليهودي القديم، بل عُثِر لاحقاً على استخدام لقب «أبناء الله» مجازياً في العهد القديم نفسه (الخروج ٤: ٢٢، المزمور ٢: ٧، المزمور ٨٢: ٦).',
      counterObjections:
        'قد يعترض معترض: «ولكن ابن ميمون وغيره أكدوا رفض البنوة لعزرا!»\nوالجواب: هذا **يؤيدنا لا يرد علينا**؛ لأننا نقرّر مع أئمتنا (القرطبي وابن حزم وابن عاشور) أن ذلك كان **مذهب طائفة معينة لا كل اليهود**. تماماً كما نقرّ اليوم بأن **الطوائف المسيحية التوحيدية (مثل الآريوسيين والموحّدين)** ترفض ألوهية المسيح، بينما تبقى عبارة «قالت النصارى المسيح ابن الله» صحيحة تاريخياً لانتشارها في الجمهور الأوسع!',
      conclusion:
        'لا خطأ في سورة التوبة: ٣٠ لا لغوياً ولا تاريخياً؛ فالآية تستخدم أسلوب **إسناد قول الفئة إلى الجنس** المعروف في القرآن والعربية والكتاب المقدس، ولا تلزم كل يهودي في كل عصر بهذه العقيدة. وشهادة التاريخ بصمت يهود المدينة وعدم تكذيبهم للآية، إلى جانب شواهد الغلو في أدبيات عزرا الرؤيوية، تجعل الوصف القرآني متسقاً وموثوقاً.',
    },
    references: [
      {
        id: 'ref-uz-1',
        title: 'الجامع لأحكام القرآن (تفسير سورة التوبة: ٣٠)',
        author: 'الإمام محمد بن أحمد القرطبي (ت ٦٧١هـ)',
        work: 'التفسير بالمأثور والفقه',
        details: 'النص الصريح بأن قول «عزير ابن الله» كان لفرقة مخصوصة من اليهود لا جميعهم.',
        kind: 'primary',
      },
      {
        id: 'ref-uz-2',
        title: 'الفصل في الملل والأهواء والنحل',
        author: 'الإمام أبو محمد بن حزم الأندلسي (ت ٤٥٦هـ)',
        work: 'مقارنة الأديان',
        details: 'تحقيق نسبة هذا القول لفرقة معينة منقرضة أو خاصة، وعدم لزومه لعموم اليهود.',
        kind: 'primary',
      },
      {
        id: 'ref-uz-3',
        title: 'التحرير والتنوير (سورة التوبة: ٣٠-٣١)',
        author: 'الإمام محمد الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'التفسير اللغوي والمقاصدي',
        details: 'بيان قاعدة التغليب في مخاطبة أهل الكتاب ودلالة عدم إنكار يهود المدينة.',
        kind: 'secondary',
      },
      {
        id: 'ref-uz-4',
        title: 'Two Powers in Heaven: Early Rabbinic Reports about Christianity and Gnosticism',
        author: 'Alan F. Segal',
        work: 'الدراسات اليهودية الأكاديمية',
        details: 'دراسة أكاديمية تاريخية حول تيارات الوساطة والشخصيات الإلهية الثانوية في اليهودية المبكرة.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['quran-mary-trinity-objection', 'old-testament-preservation-and-masoretic-variants', 'prophet-attitude-to-jews-khaybar-and-antisemitism'],
    argumentTree: {
      id: 'uz-root',
      label: 'شبهة «عزير ابن الله»',
      role: 'claim',
      summary: 'هل أخطأ القرآن عندما نسب قول «عزير ابن الله» لليهود؟',
      epistemicTag: 'scholarly_interpretation',
      details: 'تحرير القاعدة اللغوية في الإسناد مع التوثيق التاريخي.',
      children: [
        {
          id: 'uz-r1',
          label: 'أسلوب إسناد قول البعض للقبيلة أو الملة',
          role: 'response',
          summary: 'كآية «يد الله مغلولة» و«إن الله فقير» ونسبة عبادة العجل لبني إسرائيل.',
          epistemicTag: 'established_fact',
          details: 'تفسير القرطبي والطبري وابن كثير وابن عاشور.',
        },
        {
          id: 'uz-r2',
          label: 'سكوت يهود المدينة + آثار عزرا الرؤيوية',
          role: 'response',
          summary: 'لم يُنكر معاصرو التنزيل وقوع القول، وسفر عزرا الرابع يرفع عزرا لمرتبة فائقة.',
          epistemicTag: 'area_of_disagreement',
          details: 'إنصاف علمي: يقر العلماء بأن اليهودية الربانية اليوم ترفض ذلك.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-uz-1',
        claim: 'القول إن القرآن وقع في خطأ تاريخي فادح في سورة التوبة: ٣٠',
        supportingEvidence: ['رفض اليهودية الربانية الحديثة وتراث التلمود لبنوة عزرا الحرفية'],
        counterArguments: ['أسلوب القرآن الثابت في نسبة قول فرقة لجنسها (كآيتي المائدة ٦٤ وآل عمران ١٨١)', 'تصريح القرطبي وابن حزم وابن عاشور بأنها فرقة خاصة لا عموم اليهود', 'عدم ورود تكذيب موثق من يهود المدينة عند نزول السورة', 'شواهد المبالغة في مكانة عزرا في أدب عزرا الرابع (4 Ezra 14)'],
        sourceQuality: 'موثق مع تعدد القراءات',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'هوية الفرقة الدقيقة تظل محل بحث تاريخي، بينما القاعدة اللغوية لإسناد القول قطعية.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'uz-n1', label: 'التوبة: ٣٠ وعزير', type: 'doubt', summary: 'دعوى الخطأ في وصف اليهود.', x: 50, y: 18 },
        { id: 'uz-n2', label: 'تغليب البعض', type: 'response', summary: 'نسبة قول فرقة للملة لغةً.', x: 20, y: 48 },
        { id: 'uz-n3', label: 'عزرا الرابع وسكوتهم', type: 'response', summary: 'سياق أدبي وتاريخي بالمدينة.', x: 80, y: 48 },
        { id: 'uz-n4', label: 'القرطبي وابن حزم', type: 'scholar', summary: 'بيان خصوص القول بطائفة.', x: 34, y: 78 },
        { id: 'uz-n5', label: 'ابن عاشور', type: 'scholar', summary: 'تحرير السياق التاريخي واللغوي.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'uz-n1', to: 'uz-n2', relation: 'يصحّحه' },
        { from: 'uz-n1', to: 'uz-n3', relation: 'يفسّره' },
        { from: 'uz-n2', to: 'uz-n4', relation: 'قرّره' },
        { from: 'uz-n3', to: 'uz-n5', relation: 'حرّره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'ishmael-vs-isaac-sacrifice-and-covenant',
    slug: 'ishmael-vs-isaac-sacrifice-and-covenant',
    title: 'الذبيح والعهد الإبراهيمي: إسماعيل أم إسحاق عليهما السلام في القرآن والتوراة؟',
    subtitle: 'تفكيك دعوى احتكار العهد لبني إسرائيل ومراجعة لفظ «ابنك وحيدك» في التكوين ٢٢',
    topicId: 'islam-judaism',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الإسلام واليهودية',
    summary:
      'يتناول المقال الخلاف اليهودي-الإسلامي حول هوية «الذبيح» وحدود العهد الإبراهيمي، مبرزاً أمانة التراث الإسلامي في نقل قولي إسماعيل وإسحاق، ثم يقدّم الأدلة النصية القاطعة من سياق سورة الصافات ومن داخل سفر التكوين نفسه (تناقض «ابنك وحيدك» مع اسم إسحاق، والبركات الصريحة لإسماعيل).',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'موقف الأمانة العلمية',
        category: 'area_of_disagreement',
        statement: 'لم يُصرّح القرآن الكريم باسم الذبيح في سورة الصافات؛ وقد رجّح الجمهور والمحققون (ابن تيمية وابن القيم وابن كثير وابن حزم) أنه إسماعيل عليه السلام، بينما ذهب فريق من السلف والطبري إلى أنه إسحاق.',
      },
      {
        label: 'تناقض داخلي في التكوين ٢٢: ٢',
        category: 'established_fact',
        statement: 'عبارة «خُذِ ابْنَكَ وَحِيدَكَ الَّذِي تُحِبُّهُ» لا تصدق تاريخياً إلا على إسماعيل الذي عاش ١٤ عاماً ابناً وحيداً لإبراهيم قبل مولد إسحاق (التكوين ١٦: ١٦ مع ٢١: ٥).',
      },
    ],
    sections: {
      introduction:
        'يحتجّ اليهود والنصارى بسفر التكوين للزعم بأن **«العهد الإلهي» والبركة والنبوة والذبيح** محصورة جميعها في نسل **إسحاق ويعقوب**، وأن **إسماعيل** وأمه هاجر قد أُخرجا من الوعد الإبراهيمي. وتكتسب هذه الشبهة حساسية خاصة لأنها استُعملت لاهوتياً لإقصاء العرب ونبوة محمد ﷺ من التراث الإبراهيمي.',
      disputePoint:
        'ما الدليل النصي والتاريخي على هوية «الذبيح» في كل من القرآن والتوراة؟ وهل قصرت التوراة العبرية حقاً بركة إبراهيم والوعد بأمة عظيمة على إسحاق وحده؟',
      strongestObjection:
        'يقول المعترض اليهودي: «سفر التكوين (٢٢: ٢) يُصرّح باسم إسحاق: خذ ابنك وحيدك الذي تحبه إسحاق! والتكوين (١٧: ١٩-٢١) يحصر العهد مع إسحاق لا إسماعيل؛ فلماذا يخالف المسلمون النص التوراتي الصريح؟»',
      historicalBackground:
        'يروي **ابن كثير** و**ابن القيم** و**ابن تيمية** أن مسألة الذبيح كانت من المسائل التي لم ينصّ القرآن فيها على الاسم، فاجتهد السلف: فذهب طائفة إلى أنه إسحاق متأثرين بأخبار أهل الكتاب، وذهب **الأكثرية والمحققون** (ومروي عن ابن عباس وابن عمر ومجاهد والشعبي والباقر وغيرهم، ورجحه ابن تيمية وابن القيم وابن حزم وابن كثير) إلى أنه **إسماعيل عليه السلام**. وفي المقابل، يلفت نقاد النصوص التوراتية إلى أن إقحام كلمة **«إسحاق»** في سفر التكوين (٢٢: ٢) يصطدم مباشرةً بالوصف الملتصق بها (**«وحيدك»**)!',
      assumptionsAnalysis:
        'يقوم الاستدلال اليهودي على ثلاثة افتراضات متهافتة:\n١. **تجاهل التسلسل الزمني لولادة الابنين:** بنص التوراة نفسها وُلد إسماعيل وعمر إبراهيم **٨٦ سنة** (التكوين ١٦: ١٦)، ووُلد إسحاق وعمر إبراهيم **١٠٠ سنة** (التكوين ٢١: ٥). فإبراهيم لم يكن له «ابن وحيد» إلا **إسماعيل** طوال أربع عشرة سنة! ولم يكن إسحاق في يوم من أيام حياته «وحيداً» لإبراهيم أبداً! ومعنى ذلك أن لفظ «إسحاق» في التكوين (٢٢: ٢) يتناقض مع وصف «وحيدك» (وكذلك في ٢٢: ١٢ و٢٢: ١٦ حيث يتكرر «ابنك وحيدك» دون ذكر الاسم!).\n٢. **إسقاط بركة إسماعيل من النص التوراتي:** بنص التوراة ذاتها في **التكوين (١٧: ٢٠)** قال الله لإبراهيم: «وأما **إسماعيل** فقد سمعتُ لك فيه؛ ها أنا **أباركه وأثمره وأكثّره كثيراً جداً**... وأجعله **أمةً عظيمة**»، وفي **التكوين (٢١: ١٣)** «وابن الجارية أيضاً سأجعله أمةً لأنه **نسلك**»!\n٣. **إغفال منطق القصة القرآنية:** في سورة **الصافات** بشّر الله إبراهيم أولاً بـ**«غلام حليم»** (١٠١)، ثم جرى الابتلاء بالذبح والفداء (١٠٢-١٠٧)، ثم جاءت **البشارة التالية** بوضوح: ﴿وَبَشَّرْنَاهُ بِإِسْحَاقَ نَبِيًّا مِّنَ الصَّالِحِينَ﴾ [الصافات: ١١٢]! فلو كان إسحاق هو الذبيح، للزم أن يُبشّر به مرتين! بل إن سورة **هود (٧١)** تروي البشارة لإسحاق مقرونةً بحفيده يعقوب: ﴿فَبَشَّرْنَاهَا بِإِسْحَاقَ وَمِن وَرَاءِ إِسْحَاقَ يَعْقُوبَ﴾؛ ومن المستحيل عقلاً أن يُؤمر إبراهيم بذبح إسحاق طفلاً وقد وُعد بولادة يعقوب منه!',
      logicalAnalysis:
        'يُبيّن **ابن القيم** في «زاد المعاد» حجة عقلية ولغوية حاسمة أخرى: لماذا وصف الله **إسماعيل** في سياق الذبح بـ**«الحَلِيم»** ووصف **إسحاق** في موضع آخر بـ**«العَلِيم»**؟ لأن موقف الذبح والاستسلام يقتضي **غاية الحلم والصبر** (﴿سَتَجِدُنِي إِن شَاءَ اللَّهُ مِنَ الصَّابِرِينَ﴾)! كما أن **حكمة الامتحان** تقتضي اختبار قلب إبراهيم بأول مولودٍ تعلّق به بعد يأس طويل من الذرية (البكر)، لا بعد أن صار له ابنان!',
      quranHadithEvidence:
        '- قوله تعالى: ﴿فَبَشَّرْنَاهُ بِغُلَامٍ حَلِيمٍ ۝ فَلَمَّا بَلَغَ مَعَهُ السَّعْيَ قَالَ يَا بُنَيَّ إِنِّي أَرَىٰ فِي الْمَنَامِ أَنِّي أَذْبَحُكَ﴾ [الصافات: ١٠١-١٠٢].\n- قوله سبحانه بعد الفداء مباشرةً: ﴿وَبَشَّرْنَاهُ بِإِسْحَاقَ نَبِيًّا مِّنَ الصَّالِحِينَ﴾ [الصافات: ١١٢].\n- قوله عز وجل في قصة بشارة سارة: ﴿فَبَشَّرْنَاهَا بِإِسْحَاقَ وَمِن وَرَاءِ إِسْحَاقَ يَعْقُوبَ﴾ [هود: ٧١].\n- وفي صحيح مسلم عن واثلة بن الأسقع رضي الله عنه: «إِنَّ اللَّهَ اصْطَفَى كِنَانَةَ مِنْ وَلَدِ إِسْمَاعِيلَ...».',
      scientificHistoricalEvidence:
        'يشير عدد من نقّاد العهد القديم الأكاديميين الغربيين إلى الظاهرة المعروفة بـ«إقحام التسمية القبلية/العرقية» في نصوص التكوين ٢٢ (إذ يتكرر وصف *yeḥīdekhā* = **وحيدك** ثلاث مرات في الآيات ٢ و١٢ و١٦، بينما لا يُبرَّر استبدال البكر إسماعيل بإسحاق إلا بتحرير قومي لاحق لمجد بني إسرائيل). بل إن موقع الذبح في التقليد التوراتي (**موريا**) محل خلاف بين اليهود والسامريين أنفسهم (جبل الهيكل مقابل جبل جرزيم)، بينما ترتبط مناسك الحج والأضحية تاريخياً ومتواتراً بـ**مكة ومِنَى** التي عاش فيها إسماعيل!',
      counterObjections:
        'قد يعترض معترض: «لكن التوراة تقول إن العهد مع إسحاق (تكوين ١٧: ٢١)!»\nوالجواب: العهد هنا عهد **ملكي ونبوي مؤقت** لبني إسرائيل (أرض كنعان وملوكهم وأنبياؤهم)، ولا ينفي أبداً **العهد الإلهي الأوسع والبركة الصريحة لإسماعيل** («أباركه وأجعله أمة عظيمة»)، بل يبني الإسلام تصوّره على **تكريم الأخوين معاً**؛ فنحن نؤمن بإسحاق ويعقوب وموسى وداود وسليمان عليهم السلام كما نؤمن بإسماعيل ومحمد ﷺ، بخلاف النزعة الإقصائية التي تحرم إسماعيل من بركة أبيه!',
      conclusion:
        'تتفق بداهة التسلسل الزمني وسياق سورة الصافات وبشارة يعقوب على ترجيح كون **إسماعيل عليه السلام هو الذبيح**، بينما تعجز الرواية الحصرية في التكوين عن تفسير وصف **«ابنك وحيدك»** ثلاث مرات. والأهم عقائدياً أن الإسلام لا يعادي إسحاق ولا بني إسرائيل، بل يوحّد **بيت إبراهيم بفرعيه** تحت راية التوحيد الخالص.',
    },
    references: [
      {
        id: 'ref-ik-1',
        title: 'زاد المعاد في هدي خير العباد (فصل في الذبيح)',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'فقه السيرة والمقارنة',
        details: 'عرض عشرين وجهاً نصياً وعقلياً وتاريخياً لترجيح كون الذبيح إسماعيل عليه السلام.',
        kind: 'primary',
      },
      {
        id: 'ref-ik-2',
        title: 'تفسير القرآن العظيم (سورة الصافات: ١٠٠-١١٢)',
        author: 'الحافظ إسماعيل بن كثير (ت ٧٧٤هـ)',
        work: 'التفسير بالمأثور',
        details: 'تحرير القولين ومناقشة ما دخل من الإسرائيليات في تعيين إسحاق.',
        kind: 'primary',
      },
      {
        id: 'ref-ik-3',
        title: 'إظهار الحق (مباحث البشارات والتوراة)',
        author: 'الشيخ رحمت الله الكيرنوي (ت ١٣٠٨هـ)',
        work: 'مقارنة الأديان',
        details: 'مناقشة لفظ «وحيدك» (ياحيد) في التكوين ٢٢ والفرق بين بركتي إسماعيل وإسحاق.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['jewish-prophethood-deuteronomy-18-and-ishmael', 'torah-abrogation-naskh-objection', 'old-testament-preservation-and-masoretic-variants'],
    argumentTree: {
      id: 'ik-root',
      label: 'الذبيح والعهد: إسماعيل أم إسحاق؟',
      role: 'claim',
      summary: 'تحقيق نصي في سورة الصافات وسفر التكوين ٢٢.',
      epistemicTag: 'area_of_disagreement',
      details: 'ترجيح كون الذبيح إسماعيل مع الأمانة في ذكر الخلاف القديم.',
      children: [
        {
          id: 'ik-r1',
          label: 'لفظ «وحيدك» في التكوين ٢٢',
          role: 'response',
          summary: 'إسماعيل عاش ١٤ سنة ابناً وحيداً لإبراهيم بخلاف إسحاق.',
          epistemicTag: 'established_fact',
          details: 'تعارض لفظ «وحيدك» مع إقحام اسم «إسحاق» في التكوين ٢٢: ٢.',
        },
        {
          id: 'ik-r2',
          label: 'تسلسل الصافات وبشارة يعقوب',
          role: 'response',
          summary: 'جاءت البشارة بإسحاق بعد الفداء، ووعدت سارة بولادة يعقوب منه.',
          epistemicTag: 'scholarly_interpretation',
          details: 'سورة الصافات ١٠١-١١٢ وسورة هود ٧١.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ik-1',
        claim: 'القول إن الذبيح هو إسحاق عليه السلام وأن إسماعيل خارج العهد والبركة',
        supportingEvidence: ['ذكر اسم إسحاق في النص المتداول لسفر التكوين ٢٢: ٢'],
        counterArguments: ['تناقض اسم إسحاق مع وصف «وحيدك» المتكرر ثلاث مرات', 'نص التكوين ١٧: ٢٠ و٢١: ١٣ على بركة إسماعيل وجعله أمة عظيمة', 'تسلسل سورة الصافات وتقديم «الغلام الحليم» على بشارة إسحاق', 'استحالة أمر الذبح لمن بُشّر بولادة ابنه يعقوب قبل الذبح (هود ٧١)'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'ليس تعيين الاسم ركناً عقدياً؛ مع رجحان كون الذبيح إسماعيل بأدلة النصين معاً.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ik-n1', label: 'الذبيح والعهد', type: 'doubt', summary: 'دعوى حصر البركة بإسحاق.', x: 50, y: 18 },
        { id: 'ik-n2', label: '«ابنك وحيدك»', type: 'response', summary: 'إسماعيل وحيد ١٤ عاماً.', x: 20, y: 48 },
        { id: 'ik-n3', label: 'ترتيب الصافات', type: 'response', summary: 'الفداء ثم بشارة إسحاق.', x: 80, y: 48 },
        { id: 'ik-n4', label: 'ابن القيم', type: 'scholar', summary: 'عشرون وجهاً في زاد المعاد.', x: 34, y: 78 },
        { id: 'ik-n5', label: 'ابن كثير', type: 'scholar', summary: 'نقد أخبار أهل الكتاب.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ik-n1', to: 'ik-n2', relation: 'يُبطله' },
        { from: 'ik-n1', to: 'ik-n3', relation: 'يرجّحه' },
        { from: 'ik-n3', to: 'ik-n4', relation: 'حرّره' },
        { from: 'ik-n3', to: 'ik-n5', relation: 'حقّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'jewish-prophethood-deuteronomy-18-and-ishmael',
    slug: 'jewish-prophethood-deuteronomy-18-and-ishmael',
    title: 'هل تُحصر النبوة في بني إسرائيل؟ تحرير بشارة التثنية ١٨: ١٨ وعالمية الرسالة',
    subtitle: 'تفكيك الحصرية العرقية للوحي، ودلالة «من وسط إخوتهم»، ومقارنة موسى ومحمد ﷺ',
    topicId: 'islam-judaism',
    difficulty: 'متقدم',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الإسلام واليهودية',
    summary:
      'يناقش المقال اعتراض اليهود القائل بأن النبوة وقفٌ على نسل إسرائيل (يعقوب) فقط، ويفحص نبوءة سفر التثنية (١٨: ١٨) بنبيّ «مثل موسى من وسط إخوتهم»، مبيّناً دلالتها اللغوية والتاريخية، وعالمية الرحمة الإلهية، وموثقاً نماذج الأنبياء والصالحين من غير بني إسرائيل داخل العهد القديم نفسه.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'انفتاح التوراة على غير الإسرائيليين',
        category: 'established_fact',
        statement: 'يحترم العهد القديم نفسه شخصيات صالحة ونبوية من خارج نسل يعقوب (مثل ملكي صادق في التكوين ١٤، وأيوب، ويثرون/شعيب، وأهل نينوى).',
      },
      {
        label: 'دلالة التثنية ٣٤: ١٠',
        category: 'established_fact',
        statement: 'يشهد آخر سفر التثنية نفسه بأنه «لم يقم بعد نبي في إسرائيل مثل موسى»؛ ما يثبت أن الموعود في التثنية ١٨: ١٨ ليس يشوع بن نون ولا أي نبي إسرائيلي لاحق!',
      },
    ],
    sections: {
      introduction:
        'إحدى أكثر الحجج شيوعاً في الرفض اليهودي لنبوة محمد ﷺ هو **الاعتراض العِرقي/النسبي**: «لماذا يختار الله نبياً من العرب (بني إسماعيل) بعد أن استقرت النبوة قروناً طويلة في بني إسرائيل (بني إسحاق ويعقوب)؟ وهل تشمل بشارة التثنية (١٨: ١٨) غير الإسرائيليين أصلاً؟»',
      disputePoint:
        'هل النبوة **حقٌّ وراثي محتكر** لعرقٍ واحد من البشر، أم هي **اصطفاء إلهي وفضل عام** يُعطى لكل من اصطفاه الله لهداية الناس؟ وما التفسير الأدق تاريخياً لنبوءة «أقيم لهم نبياً من وسط إخوتهم مثلك»؟',
      strongestObjection:
        'يقول المعترض اليهودي: «لفظ إخوتهم (אֲחֵיהֶם) في التثنية ١٨: ١٨ يعني إخوة الإسرائيليين من نفس الشعب (كما في التثنية ١٧: ١٥ في اختيار الملك)، وبذلك فالبشارة تنطبق على يشوع بن نون أو إرميا أو سلسلة أنبياء إسرائيل، لا على محمد!»',
      historicalBackground:
        'يرصد **ابن تيمية** في «الجواب الصحيح» و**ابن القيم** في «هداية الحيارى» و**القرافي** في «الأجوبة الفاخرة» و**الكيرنوي** في «إظهار الحق» أن حسد الاختصاص العِرقي كان من أقدم الدوافع التي أشار إليها القرآن في امتناع بعض أحبار المدينة عن قبول النبوة الخاتمة، مع معرفتهم بأوصافها: ﴿بِئْسَمَا اشْتَرَوْا بِهِ أَنفُسَهُمْ أَن يَكْفُرُوا بِمَا أَنزَلَ اللَّهُ بَغْيًا أَن يُنَزِّلَ اللَّهُ مِن فَضْلِهِ عَلَىٰ مَن يَشَاءُ مِنْ عِبَادِهِ﴾ [البقرة: ٩٠].',
      assumptionsAnalysis:
        'يتفكك الاعتراض اليهودي على النبوة غير الإسرائيلية بأربع حقائق:\n١. **سياق التثنية ١٧: ١٥ يختلف عن ١٨: ١٨:** في التثنية ١٧: ١٥ يشترط لاختيار الملك «من وسط إخوتك» ثم يُتبعها بقيد صريح: **«لا يجوز لك أن تجعل عليك رجلاً أجنبياً ليس هو أخاك»**! بينما في **التثنية ١٨: ١٨** لا يرد هذا القيد أبداً، بل يُعزى النبي إلى **«إخوتهم»** — واللفظ ذاته («إخوتهم») استعمله سفر التثنية حرفياً للإشارة إلى **أقرباء بني إسرائيل من غير نسل يعقوب**، مثل بني عيسو/أدوم (التثنية ٢: ٤ و٢: ٨ و٢٣: ٧)! ومن البديهي أن **بني إسماعيل** هم «إخوة» بني إسرائيل بمعنى النسب الإبراهيمي.\n٢. **شهادة التثنية ٣٤: ١٠ تُسقط يشوع وإرميا:** يُختم سفر التثنية بشهادة تاريخية حاسمة: **«ولم يقم بعدُ نبيٌّ في إسرائيل مثل موسى الذي عرفه الرب وجهاً لوجه»**! وبما أن سفر التثنية دُوِّن بعد موت موسى وبعد حقبة يشوع، فهذا يسقط تماماً دعوى أن يشوع هو «النبي مثل موسى»!\n٣. **النبوة ليست ملكاً وراثياً:** الله ربُّ العالمين لا ربُّ عرقٍ واحد. وحتى قبل موسى كان في الأمم أنبياء وصالحون غير إسرائيليين (نوح، هود، صالح، إبراهيم، إسماعيل، لوط، شعيب، أيوب، وملكي صادق كاهن الله العلي في التكوين ١٤!).\n٤. **تحقيق التماثل «مِثْلَك»:** قارن بموضوعية بين موسى ومحمد ﷺ (مقابل يشوع أو المسيح): **موسى ومحمد** كلاهما وُلد طبيعياً من أب وأم، وتزوج وأنجب، وعاشا قائدي دولتين ومشرّعَيْ شريعتين كاملتين (الحلال والحرام، القضاء، المعاملات، القتال الدفاعي)، وهاجرا بأتباعهما، وتُوفّيا موتة طبيعية ودُفنا؛ بخلاف يشوع الذي لم يأتِ بشريعة جديدة، وبخلاف المسيح الذي لا يؤمن اليهود أصلاً بنبوته ويدّعي المسيحيون فيه طبيعة إلهية لا تماثل موسى البشري!',
      logicalAnalysis:
        'تقتضي الحكمة الإلهية أن الرسالة **الخاتمة العالمية** التي تنسخ القيود القومية وتفتح باب الهداية لكل إنسان لا تنبغي أن تظلّ حبيسة قبيلة واحدة؛ بل إن **انتقال النبوة إلى نسل إسماعيل** (البكر الذي وُعد بأن يكون «أمة عظيمة») يمثّل **تحقيقاً متوازناً للعدل الإلهي** وربطاً شاملاً لجميع فروع البيت الإبراهيمي.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿الَّذِينَ يَتَّبِعُونَ الرَّسُولَ النَّبِيَّ الْأُمِّيَّ الَّذِي يَجِدُونَهُ مَكْتُوبًا عِندَهُمْ فِي التَّوْرَاةِ وَالْإِنجِيلِ﴾ [الأعراف: ١٥٧].\n- قوله سبحانه في عالمية الرسالة: ﴿قُلْ يَا أَيُّهَا النَّاسُ إِنِّي رَسُولُ اللَّهِ إِلَيْكُمْ جَمِيعًا﴾ [الأعراف: ١٥٨].\n- قوله عز وجل: ﴿وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا﴾ [البقرة: ١٤٣] وقوله: ﴿إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ﴾ [الحجرات: ١٣].\n- وفي صحيح البخاري: «أُعْطِيتُ خَمْسًا لَمْ يُعْطَهُنَّ أَحَدٌ مِنَ الأَنْبِيَاءِ قَبْلِي... وَكَانَ النَّبِيُّ يُبْعَثُ إِلَى قَوْمِهِ خَاصَّةً وَبُعِثْتُ إِلَى النَّاسِ عَامَّةً».',
      scientificHistoricalEvidence:
        'يعترف تاريخ الأديان بأن اليهودية بقيت **ديانة قومية** مرتبطة بشعب بعينه وشرائع أرض محددة، بينما حقّقت نبوة محمد ﷺ **التنبؤ المذكور في التثنية (١٨: ١٨-١٩) وإشعياء (٤٢: ١-١٢)** — حيث يشار في إشعياء ٤٢ إلى **«عبدي المختار... لتنتظر الجزائر شريعته... ولترفع البرية ومدنها صوتها، الديار التي سكنها قيدار»**، و**قيدار** بنص التكوين (٢٥: ١٣) هو **الابن الثاني لإسماعيل** أبو العرب الحجازيين! كما أن قريشاً والحجاز كانوا يُوصفون بالأميّين وديارهم بجبال فاران (التثنية ٣٣: ٢).',
      counterObjections:
        'قد يعترض معترض: «بعض الأحبار يفسّرون قيدار وفاران تفسيراً رمزياً!»\nوالجواب: إن التطابق **المتراكم** لأربع علامات مستقلّة معاً (نبي مثل موسى مشرّع، من «إخوتهم» بعد شهادة ٣٤: ١٠، يخرج من ديار قيدار وفاران بنسَب إسماعيل، وتنتظر الجزائر/الأمم البعيدة شريعته) يجعل التفسير الإسلامي **أقرب وأقوى احتمالاً** من التأويلات الرمزية الغامضة، مع إقرارنا بأن الإيمان بنبوة محمد ﷺ يقوم أصالةً على **البرهان القرآني ودلائل النبوة** قبل البشارات الكتابية!',
      conclusion:
        'لا تحتكر النبوة لنسب واحد، بل هي فضل الله يؤتيه من يشاء؛ وتؤكد شهادة التثنية (٣٤: ١٠) وسياق «إخوتهم» في التوراة ونبوءة «ديار قيدار» في إشعياء أن **نبوة محمد ﷺ** هي الامتداد العالمي الطبيعي للرسالة الإبراهيمية والموسوية، جامعاً بني إسحاق وإسماعيل تحت كلمة التوحيد.',
    },
    references: [
      {
        id: 'ref-pj-1',
        title: 'هداية الحيارى في أجوبة اليهود والنصارى',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'مقارنة الأديان ودلائل النبوة',
        details: 'تحرير مطوّل لبشارة التثنية ١٨: ١٨ والتثنية ٣٣: ٢ وإشعياء ٤٢ وربطها بديار إسماعيل وقيدار.',
        kind: 'primary',
      },
      {
        id: 'ref-pj-2',
        title: 'الأجوبة الفاخرة عن الأسئلة الفاجرة',
        author: 'الإمام شهاب الدين القرافي (ت ٦٨٤هـ)',
        work: 'مقارنة الأديان',
        details: 'إثبات عموم الرسالة المحمدية والرد على حصرية النبوة في بني إسرائيل.',
        kind: 'primary',
      },
      {
        id: 'ref-pj-3',
        title: 'إظهار الحق (المقصد السادس: في إثبات نبوة محمد ﷺ من كتبهم)',
        author: 'الشيخ رحمت الله الكيرنوي (ت ١٣٠٨هـ)',
        work: 'مقارنة الأديان',
        details: 'تحليل لغوي للمصطلحات العبرية في التثنية ١٨ وإشعياء ٤٢ مقارنة بشروح الأحبار.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['ishmael-vs-isaac-sacrifice-and-covenant', 'prophetic-miracles-and-biblical-prophecies', 'torah-abrogation-naskh-objection'],
    argumentTree: {
      id: 'pj-root',
      label: 'حصرية النبوة وبشارة التثنية ١٨',
      role: 'claim',
      summary: 'هل تُحصر النبوة في نسل إسرائيل؟ وما دلالة «من وسط إخوتهم»؟',
      epistemicTag: 'scholarly_interpretation',
      details: 'نقد الحصرية العرقية وتطبيق التماثل بين موسى ومحمد ﷺ.',
      children: [
        {
          id: 'pj-r1',
          label: 'التثنية ٣٤: ١٠ تُخرج يشوع والأنبياء المحليين',
          role: 'response',
          summary: '«لم يقم بعد نبي في إسرائيل مثل موسى» يسقط حصر البشارة في يشوع.',
          epistemicTag: 'established_fact',
          details: 'تطابق موسى ومحمد في الشريعة والدولة والهجرة والحياة الطبيعية.',
        },
        {
          id: 'pj-r2',
          label: 'دلالة «إخوتهم» وديار قيدار',
          role: 'response',
          summary: 'التثنية ٢ تطلق «الإخوة» على أقارب إسرائيل من غير نسل يعقوب.',
          epistemicTag: 'scholarly_interpretation',
          details: 'إضافة إلى نبوءة إشعياء ٤٢ التي تذكر «ديار قيدار» ابن إسماعيل.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-pj-1',
        claim: 'القول إن النبوة حصر على بني إسرائيل وأن التثنية ١٨ لا تنطبق على نبي من إسماعيل',
        supportingEvidence: ['تتابع كثير من الأنبياء في بني إسرائيل وتقييد الملك بـ«أخيك» في التثنية ١٧: ١٥'],
        counterArguments: ['وجود أنبياء وصالحين غير إسرائيليين قبل موسى وفي العهد القديم نفسه', 'غياب قيد «لا أجنبي» في التثنية ١٨: ١٨ واستعمال «الإخوة» لأقرباء إسرائيل في التثنية ٢', 'حسم التثنية ٣٤: ١٠ بعدم قيام نبي مثل موسى في إسرائيل', 'تراكم علامات التشابه مع موسى وذكر ديار قيدار في إشعياء ٤٢'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'البشارات الكتابية شواهد مكمّلة، بينما الأصل القاطع لنبوة محمد ﷺ هو القرآن ودلائل النبوة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'pj-n1', label: 'حصرية النبوة', type: 'doubt', summary: 'حصر الوحي في نسل إسرائيل.', x: 50, y: 18 },
        { id: 'pj-n2', label: 'التثنية ١٨ و٣٤', type: 'response', summary: 'نبي مثل موسى من إخوتهم.', x: 20, y: 48 },
        { id: 'pj-n3', label: 'إشعياء ٤٢ وقيدار', type: 'response', summary: 'شريعة عالمية في ديار إسماعيل.', x: 80, y: 48 },
        { id: 'pj-n4', label: 'ابن القيم', type: 'scholar', summary: 'هداية الحيارى في البشارات.', x: 34, y: 78 },
        { id: 'pj-n5', label: 'القرافي', type: 'scholar', summary: 'عالمية الرسالة والعدل الإلهي.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'pj-n1', to: 'pj-n2', relation: 'يفككه' },
        { from: 'pj-n1', to: 'pj-n3', relation: 'يدحضه' },
        { from: 'pj-n2', to: 'pj-n4', relation: 'حرّره' },
        { from: 'pj-n2', to: 'pj-n5', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'old-testament-preservation-and-masoretic-variants',
    slug: 'old-testament-preservation-and-masoretic-variants',
    title: 'دعوى حفظ التوراة الحرفي: مقارنة المخطوطات العبرية والماسورية بتوثيق القرآن الكريم',
    subtitle: 'فحص شهادات قمران والسبعينية والسامرية، وتفكيك فجوة السبي البابلي والتشكيل الماسوري',
    topicId: 'islam-judaism',
    difficulty: 'متقدم',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الإسلام واليهودية',
    summary:
      'يعرض المقال تقييماً تاريخياً ونقدياً موضوعياً لدعوى حفظ التوراة حرفاً بحرف منذ موسى عليه السلام، عبر رصد الفجوات التاريخية (مثل السبي البابلي واكتشاف السفر في عهد يوشيا)، ومقارنة النص الماسوري بالمخطوطات العبرية القديمة (قمران والسامرية) والسبعينية، مع إبراز التوازن الإسلامي بين الإقرار ببقايا الحق وإثبات الهيمنة القرآنية.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'الفارق الموثق بين النسخ القديمة',
        category: 'established_fact',
        statement: 'تُظهر مخطوطات البحر الميت (قمران)، والتوراة السامرية، والترجمة السبعينية (LXX)، والنص الماسوري (MT) آلاف الاختلافات النصية وبعض الفروق التاريخية والمذهبية الملموسة.',
      },
      {
        label: 'إنصاف الرؤية الإسلامية في التحريف',
        category: 'scholarly_interpretation',
        statement: 'يميز محققو الإسلام (كابن تيمية وابن القيم) بين تحريف المعنى والكتمان، وبين التعديل الجزئي في الألفاظ؛ فلا يدّعي الإسلام أن كل كلمة في التوراة اليوم باطلة.',
      },
    ],
    sections: {
      introduction:
        'يفتخر كثير من المدافعين عن اليهودية بأن **التوراة حُفظت حرفاً بحرف** منذ أن أُمليت على موسى في سيناء قبل أكثر من ٣٣٠٠ سنة عبر تقليد الكُتّاب (السوفريم) الصارم، ويرمون المفهوم الإسلامي لـ«التحريف» بأنه ادعاء لا أساس له. لكن هل تصمد هذه الفرضية أمام **التحقيق التاريخي ومكتشفات المخطوطات الحديثة**؟',
      disputePoint:
        'هل لدينا سلسلة مخطوطات متصلة وتواتر شفهي ونصي يثبت مطابقة «النص الماسوري» المتأخر لأصل توراة موسى، أم أن التاريخ المخطوطي يُثبت حدوث انقطاعات وتعديلات وتعدد في النُسخ؟',
      strongestObjection:
        'يقول المعترض اليهودي: «تتطابق مخطوطات التوراة بين يهود اليمن وأوروبا وبابل تطابقاً شبه تام، وأثبتت مخطوطات قمران (مثل سفر إشعياء الكبير) دقة النسخ العبري عبر ألف عام؛ ألا يدل هذا على الحفظ المطلق؟»',
      historicalBackground:
        'يُقرّ التاريخ الكتابي نفسه بعدة **انقطاعات خطيرة** في نقل النص التوراتي:\n- في **سفر الملوك الثاني (٢٢: ٨-١٣)** يُكتشف أن **«سفر الشريعة» كان مفقوداً ومجهولاً** في الهيكل حتى عثر عليه حلقيا الكاهن في عهد الملك يوشيا (القرن السابع ق.م) فمزّق الملك ثيابه لجهلهم به!\n- **السبي البابلي وتدمير الهيكل الأول (٥٨٦ ق.م)**، وتشتّت الأمة وضياع اللغة العبرية اليومية لصالح الآرامية.\n- إحراق نسخ التوراة وملاحقة حملتها في حملة **أنطيوخس الرابع (١٦٧ ق.م)**.\n- أما **«النص الماسوري»** المعتمد اليوم فيطابق أقدم نسخة كاملة له (**مخطوطة ليننغراد** ١٠٠٨م و**مخطوطة حلب** ~٩٣٠م)، أي بعد موسى عليه السلام بأكثر من **ألفي عام**، حيث أدخلت عائلة بن أشير في طبرية نقاط الحركة والتشكيل (نيقود) لأول مرة!',
      assumptionsAnalysis:
        'يتضح ضعف دعوى «الحفظ المطلق منذ سيناء» عند فحص ثلاث حقائق أكاديمية:\n١. **تطابق يهود اليمن وأوروبا يثبت توحيداً متأخراً لا حفظاً من سيناء:** فقد فرض الحاخامات بعد القرن الأول الميلادي **نسخة رسمية موحدة** (النص البروتو-ماسوري) وأوقفوا تداول غيرها؛ فالتشابه بعد القرن الثاني الميلادي يشبه تشابه طبعات كتاب واحد، ولا يلغي التباين الضخم قبل ذلك!\n٢. **شهادة مخطوطات قمران (البحر الميت):** خلافاً للدعاية المنتشرة، لم تؤكد مخطوطات قمران النص الماسوري وحده! بل كشفت **تعدداً نصياً هائلاً** (Textual Pluriformity): نصوص تتبع الماسوري، وأخرى تتفق مع **السبعينية**، وثالثة تتفق مع **التوراة السامرية**! ففي سفر **إرميا** مثلاً، توجد في قمران نسخة عبرية **أقصر بنحو الثُّمن** وتوافق السبعينية! وفي **صموئيل الأول (١١)** فقرة كاملة سقطت من النص الماسوري!\n٣. **إضافات نصية واضحة داخل التوراة ذاتها:** مثل رواية **موت موسى ودفنه وبكاء بني إسرائيل عليه ٣٠ يوماً** بضمير الغائب والماضي في ختام التثنية (٣٤: ٥-١٢)، وعبارة «ولا يعلم إنسان قبره **إلى هذا اليوم**»، وذكر ملوك إسرائيل قبل أن يوجد ملك في إسرائيل (التكوين ٣٦: ٣١)!',
      logicalAnalysis:
        'إذا قارنّا **المنهج التوثيقي** لكتاب التوراة بتوثيق **القرآن الكريم** ظهر فرق هائل: القرآن كُتب في حياة النبي ﷺ، وجُمِع بإجماع الصحابة في عهد أبي بكر وعثمان بعد سنوات معدودة، وتُؤرّخ مخطوطاته الكربونية (مثل برمنغهام وصنعاء) إلى زمن الصحابة، مع **حفظ شفهي متواتر ملايين الحفاظ** عبر جميع القارات بلغة عربية حية واحدة دون انقطاع تاريخي أو سبي أو فقدان للمصحف! أما **التوراة الماسورية** فبينها وبين موسى أكثر من **٢٢٠٠ سنة** قبل أقدم مخطوطة مشكلة كاملة!',
      quranHadithEvidence:
        '- قوله تعالى: ﴿فَوَيْلٌ لِّلَّذِينَ يَكْتُبُونَ الْكِتَابَ بِأَيْدِيهِمْ ثُمَّ يَقُولُونَ هَٰذَا مِنْ عِندِ اللَّهِ لِيَشْتَرُوا بِهِ ثَمَنًا قَلِيلًا﴾ [البقرة: ٧٩].\n- قوله سبحانه: ﴿وَأَنزَلْنَا إِلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ مِنَ الْكِتَابِ وَمُهَيْمِنًا عَلَيْهِ﴾ [المائدة: ٤٨].\n- قوله عز وجل: ﴿مِّنَ الَّذِينَ هَادُوا يُحَرِّفُونَ الْكَلِمَ عَن مَّوَاضِعِهِ﴾ [النساء: ٤٦].\n- وفي صحيح البخاري عن ابن عباس رضي الله عنهما في التحذير من سؤال أهل الكتاب بعد تبديل بعضهم مع الإقرار بأن منه حقاً يُحترم ولا يُكذّب جزافاً: «لَا تُصَدِّقُوا أَهْلَ الْكِتَابِ وَلَا تُكَذِّبُوهُمْ».',
      scientificHistoricalEvidence:
        'يُوثّق كبار علماء النقد النصي للعهد القديم (مثل **إيمانويل توف / Emanuel Tov** رئيس مشروع مخطوطات البحر الميت في كتابه *Textual Criticism of the Hebrew Bible*) وجود نحو **٦٠٠٠ فرق** بين النص الماسوري والتوراة السامرية في الأسفار الخمسة وحدها، منها نحو **١٩٠٠ فرق** تتفق فيها السامرية مع السبعينية ضد النص الماسوري! ناهيك عن **فروق زمنية تتجاوز ألف سنة** في أعمار الآباء في سلسلتي التكوين (٥ و١١) بين الماسوري والسبعينية والسامرية!',
      counterObjections:
        'قد يعترض معترض: «إذن كيف يمدح القرآن التوراة بأن فيها هدىً ونور؟»\nوالجواب: لأن **التحريف لم يمحُ كل حرف صحيح من التوراة**؛ فقد بقي فيها أصل التوحيد والوصايا العشر وبقايا الحق والنبوءات الصادقة؛ فمدح القرآن لأصل **«التوراة المنزلة»** وما بقي من نورها، لا يعني المصادقة على كل إضافة أو تحريف طرأ على المخطوطات المتداولة، بل جاء القرآن **«مهيمناً»** أي معياراً حاكماً يميّز المحفوظ من المبدّل.',
      conclusion:
        'شواهد التاريخ ومخطوطات قمران والسامرية والسبعينية تسقط دعوى «الحفظ الحرفي المطلق منذ سيناء»، وتؤكد أن **الموقف القرآني المتزن** — تصديق الأصل الإلهي وبقايا الحق، وكشف التحريف والكتمان، والهيمنة التصحيحية — هو الأدق تاريخياً وعلمياً.',
    },
    references: [
      {
        id: 'ref-ot-1',
        title: 'Textual Criticism of the Hebrew Bible',
        author: 'Emanuel Tov',
        work: 'النقد النصي الأكاديمي',
        details: 'أهم مرجع أكاديمي معاصر حول مخطوطات قمران والاختلافات بين الماسوري والسامرية والسبعينية.',
        kind: 'secondary',
      },
      {
        id: 'ref-ot-2',
        title: 'الفصل في الملل والأهواء والنحل (نقد الأسفار الخمسة)',
        author: 'الإمام أبو محمد بن حزم الأندلسي (ت ٤٥٦هـ)',
        work: 'النقد التاريخي الكلاسيكي',
        details: 'رصد مبكر رائد للمواضع التي تستحيل نسبتها لموسى مثل خبر موته وسبي الممالك.',
        kind: 'primary',
      },
      {
        id: 'ref-ot-3',
        title: 'إظهار الحق (المقصد الثاني: في التحريف)',
        author: 'الشيخ رحمت الله الكيرنوي (ت ١٣٠٨هـ)',
        work: 'مقارنة الأديان',
        details: 'عرض منظم لفروق الماسوري والسامرية والسبعينية وتاريخ ضياع الهيكل والسفر.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['bible-textual-preservation-and-tahrif', 'quran-preservation-collection-uthman', 'torah-abrogation-naskh-objection'],
    argumentTree: {
      id: 'ot-root',
      label: 'دعوى الحفظ الحرفي للتوراة',
      role: 'claim',
      summary: 'هل تطابق المخطوطات العبرية الحديثة توراة موسى حرفاً بحرف؟',
      epistemicTag: 'established_fact',
      details: 'مراجعة تاريخ السبي البابلي وشهادات قمران والسامرية والسبعينية.',
      children: [
        {
          id: 'ot-r1',
          label: 'الانقطاعات التاريخية الكبرى',
          role: 'response',
          summary: 'ضياع السفر في عهد يوشيا، السبي البابلي، وتأخر التشكيل الماسوري (+٢٢٠٠ سنة).',
          epistemicTag: 'established_fact',
          details: 'سفر الملوك الثاني ٢٢: ٨ ومخطوطة ليننغراد ١٠٠٨م.',
        },
        {
          id: 'ot-r2',
          label: 'التعدد النصي في قمران',
          role: 'response',
          summary: 'نحو ٦٠٠٠ فرق بين الماسوري والسامرية وفروق السبعينية في إرميا والتكوين.',
          epistemicTag: 'established_fact',
          details: 'دراسات إيمانويل توف في النقد النصي للعهد القديم.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ot-1',
        claim: 'القول إن التوراة الماسورية المتداولة محفوظة حرفاً بحرف بلا أي تحريف منذ موسى',
        supportingEvidence: ['تطابق نسخ يهود العالم المتأخرة ودقة نسّاخ الماسورة منذ العصور الوسطى'],
        counterArguments: ['أكثر من ٢٢٠٠ سنة تفصل موسى عن أقدم مخطوطة ماسورية كاملة', 'شهادة سفر الملوك الثاني ٢٢ على فقدان سفر الشريعة مؤقتاً', 'مخطوطات قمران تكشف تعدداً نصياً (ماسوري/سبعيني/سامري)', 'خبر موت موسى بضمير الماضي والتناقضات الزمنية في التكوين'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الحفظ المحكم في التوراة يتحقق من القرن الثاني الميلادي بعد التوحيد لا من طور سيناء.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ot-n1', label: 'حفظ التوراة المطلق', type: 'doubt', summary: 'دعوى التطابق الحرفي من سيناء.', x: 50, y: 18 },
        { id: 'ot-n2', label: 'فجوات السبي ويوشيا', type: 'response', summary: 'انقطاع التدوين والماسوري متأخر.', x: 20, y: 48 },
        { id: 'ot-n3', label: 'قمران والسامرية', type: 'response', summary: 'تعدد نصي موثق أكاديمياً.', x: 80, y: 48 },
        { id: 'ot-n4', label: 'ابن حزم', type: 'scholar', summary: 'النقد التاريخي للأسفار الخمسة.', x: 34, y: 78 },
        { id: 'ot-n5', label: 'إيمانويل توف', type: 'source', summary: 'تحليل مخطوطات البحر الميت.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ot-n1', to: 'ot-n2', relation: 'يُبطله' },
        { from: 'ot-n1', to: 'ot-n3', relation: 'ينقضه' },
        { from: 'ot-n2', to: 'ot-n4', relation: 'سبق به' },
        { from: 'ot-n3', to: 'ot-n5', relation: 'وثّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'prophet-attitude-to-jews-khaybar-and-antisemitism',
    slug: 'prophet-attitude-to-jews-khaybar-and-antisemitism',
    title: 'شبهة عداء الإسلام لليهود: تمحيص آيات أهل الكتاب وغزوة خيبر وحقوق الذمة تاريخياً',
    subtitle: 'التفريق بين الصراع السياسي المحدود والعنصرية العرقية، وشهادة التاريخ الإسلامي للأمان اليهودي',
    topicId: 'islam-judaism',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الإسلام واليهودية',
    summary:
      'يفنّد المقال دعوى أن الإسلام دين معادٍ لليهود كعرق أو طائفة، مبيّناً التوازن القرآني الدقيق في إنصاف الصالحين من أهل الكتاب، وسياق آية المسخ التاريخية، والحقيقة السياسية لنقض العهود في المدينة وخيبر، وموثّقاً واقع الازدهار والأمان اليهودي في ظل الحضارة الإسلامية مقارنة بأوروبا الوسيطة.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'انعدام العنصرية العرقية في الإسلام',
        category: 'established_fact',
        statement: 'يثني القرآن صراحةً على المستقيمين من أهل الكتاب (آل عمران: ١١٣، البقرة: ٦٢)، ويحرم الظلم ولو مع المخالف (المائدة: ٨)، ويجعل المعيار هو العقيدة والعمل لا العرق.',
      },
      {
        label: 'شهادة التاريخ المقارن',
        category: 'established_fact',
        statement: 'بينما تعرّض اليهود للطرد ومحاكم التفتيش في أوروبا القروسطية، عاشوا قروناً من الأمان والازدهار العلمي في الأندلس وبغداد والقاهرة وفاس، وآواهم السلطان بايزيد الثاني عقب طردهم عام ١٤٩٢م.',
      },
    ],
    sections: {
      introduction:
        'يستشهد بعض اليهود والملحدين ومنتقدي الإسلام بآيات قرآنية انتُزعت من سياقها (مثل آيات **القردة والخنازير** أو التحذير من **اتخاذ الأولياء**) وبمعارك السيرة في المدينة وخيبر، لبناء تهمة جاهزة بأن «الإسلام معادٍ لليهود بطبيعته». والمنهج العلمي يقتضي قراءة **النص القرآني كاملاً، ومعاملة النبي ﷺ اليومية، وحصيلة أربعة عشر قرناً من التاريخ**.',
      disputePoint:
        'هل كانت خصومة المدينة وخيبر حرباً **دينية عرقية** ضد اليهود لهويتهم، أم **نزاعاً سياسياً وعسكرياً** ضد قبائل معينة نقضت ميثاقاً مدنياً، مع بقاء حقوق اليهود المسالمين محفوظة؟',
      strongestObjection:
        'يقول المعترض: «كيف تزعمون التسامح مع وجود آيات تصف بعض أهل الكتاب بـ«قردة وخنازير»، ومع طرد بني قينقاع وبني النضير ومقاتلة خيبر؟ أليست هذه أدلة على عداء متأصل؟»',
      historicalBackground:
        'عندما وصل النبي ﷺ إلى المدينة المنورة كان فيها عدد كبير من اليهود، فأبرم معهم أول وثيقة دستورية مدنية (**صحيفة المدينة**) تنص صراحةً على أن **«يهود بني عوف أمة مع المؤمنين؛ لليهود دينهم وللمسلمين دينهم»**، مع ضمان الدفاع المشترك والحرية الدينية الكاملة! ولم تندلع أي مواجهة إلا بعد **أفعال عدائية سياسية موثّقة**: اعتداء وخرق سلم من بني قينقاع، ومؤامرة اغتيال من بني النضير، وخيانة عظمى مسلحة أثناء حصار الأحزاب من بني قريظة، وتحريض عسكري وتجمع محارب في حصون خيبر. أما اليهود الأفراد المسالمون **فبقوا في المدينة آمنين يعاملون بالبر والعدل**!',
      assumptionsAnalysis:
        'تنهار تهمة «معاداة السامية/اليهود» عند تطبيق ثلاث قواعد أساسية:\n١. **التمييز القرآني الحاسم (لَيْسُوا سَوَاءً):** لم يجمع القرآن اليهود في سلة إدانة واحدة أبداً؛ بل قرّر الإنصاف: ﴿لَيْسُوا سَوَاءً ۗ مِّنْ أَهْلِ الْكِتَابِ أُمَّةٌ قَائِمَةٌ﴾ [آل عمران: ١١٣]، وحضّ على البرّ والقسط مع المسالمين: ﴿لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ﴾ [الممتحنة: ٨]. كما أن النقد القرآني لبعض سلوكيات بني إسرائيل يشابه **أسلوب أنبياء التوراة أنفسهم** (كإرميا وإشعياء وحزقيال) في توبيخ العصاة من قومهم دون أن يُوصفوا بمعاداة اليهود!\n٢. **حقيقة آية «القردة والخنازير» (البقرة: ٦٥، المائدة: ٦٠):** لا تشتم الآية اليهود عموماً كعرق أو أهل دين، بل **تروي عقوبة تاريخية قديمة** حلّت بعصاة **معينين في قرية ساحلية** خالفوا شريعة نبيهم موسى في السبت بحيلة! تماماً كما تذكر التوراة عقوبات إلهية قاسية ضد عصاة بني إسرائيل.\n٣. **حرب خيبر وتنظيم الزراعة:** خيبر كانت معقلاً عسكرياً ضخماً حرّض فيه قادة بني النضير المطرودون قبائل الجزيرة على استئصال المدينة. وبعد الفتح لم تُرتكب إبادة ولم يُكره يهودي واحد على الإسلام، بل أقرّهم النبي ﷺ على زراعة الأرض بنصف المحصول وأمانهم على دينهم وأموالهم!',
      logicalAnalysis:
        'يكفي لردّ دعوى العداء العرقي أن تنظر إلى **السلوك اليومي الشخصي للنبي ﷺ**: لو كان يكره اليهود لعرقهم، لما **مات ﷺ ودرعه مرهونة عند تاجر يهودي في المدينة** مقابل ثلاثين صاعاً من شعير (صحيح البخاري) رغم وجود أغنياء الصحابة! ولما **عاد غلاماً يهودياً مريضاً يزوره ويتلطف به** (البخاري)! ولما أوجب **القصاص والوعيد الشديد** لمن يؤذي معاهَداً أو ذميّاً! ولما حفظ **لأم المؤمنين صفية بنت حيي** (ذات الأصل اليهودي) مكانتها وكرامتها وزجر من عيّرها بأصلها قائلاً: «إنك لابنة نبي وإن عمك لنبي وإنك لتحت نبي» (الترمذي)!',
      quranHadithEvidence:
        '- قوله تعالى: ﴿لَيْسُوا سَوَاءً ۗ مِّنْ أَهْلِ الْكِتَابِ أُمَّةٌ قَائِمَةٌ يَتْلُونَ آيَاتِ اللَّهِ آنَاءَ اللَّيْلِ وَهُمْ يَسْجُدُونَ﴾ [آل عمران: ١١٣].\n- قوله سبحانه: ﴿لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ﴾ [الممتحنة: ٨].\n- قوله عز وجل: ﴿وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا ۚ اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ﴾ [المائدة: ٨].\n- وفي صحيح البخاري: «مَاتَ رَسُولُ اللَّهِ ﷺ وَدِرْعُهُ مَرْهُونَةٌ عِنْدَ يَهُودِيٍّ بِثَلَاثِينَ صَاعًا مِنْ شَعِيرٍ»، وفيه أيضاً: «مَن قَتَلَ مُعَاهَدًا لَمْ يَرَحْ رَائِحَةَ الْجَنَّةِ».',
      scientificHistoricalEvidence:
        'يصف المؤرخون اليهود الكبار (مثل **برنارد لويس** في *The Jews of Islam* و**مارك كوهين** في *Under Crescent and Cross*) العلاقة الإسلامية اليهودية عبر القرون بأنها **أرقى وأكثر أمناً بشكل جذري** من وضع اليهود في أوروبا المسيحية القروسطية؛ حيث نبغ فلاسفة اليهود وعلماؤهم (كسعديا الفيومي، وسليمان بن جبيرول، و**موسى بن ميمون** الذي كتب أمهات كتبه **بالعربية** وكان طبيب صلاح الدين الأيوبي!)، وعندما طُرد اليهود من إسبانيا عام **١٤٩٢م** أمر **السلطان العثماني بايزيد الثاني** بإرسال السفن لإنقاذهم وإيوائهم قائلاً كلمته الشهيرة في استنكار قرار الملك فرديناند. (مع الإنصاف التاريخي بعدم إنكار وقوع تجاوزات محلية نادرة كفتنة غرناطة ١٠٦٦م أو تضييق الموحدين، لكنها كانت **خروجاً استثنائياً عن الأصل الفقهي** لا قاعدةً عامة.)',
      counterObjections:
        'قد يعترض معترض: «ولكن هناك نصوص حديثية في قتال اليهود في آخر الزمان!»\nوالجواب: تلك أحاديث تتعلق **بفتنة نهاية الزمان وملاحم الدجال** حين يتبعه فريق محارب بعينه في حرب كونية فاصلة، وليست حكماً تشريعياً للتعامل اليومي أو إذناً بقتال اليهود المسالمين! فالحكم الشرعي التشريعي الدائم والمُلزم هو: **البر والقسط والأمان للمعاهَد وحرمة دمه وماله وعرضه** (الممتحنة: ٨، وحديث المعاهد في البخاري).',
      conclusion:
        'لا وجود لمعاداة عرقية لليهود في أصول الإسلام؛ فالنص القرآني يُنصف الصالحين منهم ويُعلي ميزان العدل فوق الخصومة، وحروب المدينة وخيبر كانت استجابة سياسية لنقض العهود، ويشهد التاريخ العالمي بأن **ظلّ الحضارة الإسلامية** كان الملاذ الأكثر أمناً وازدهاراً لليهود طوال قرون طويلة.',
    },
    references: [
      {
        id: 'ref-jh-1',
        title: 'الجامع الصحيح (أبواب الرهن والجزية والجنائز)',
        author: 'الإمام محمد بن إسماعيل البخاري (ت ٢٥٦هـ)',
        work: 'السنة الصحيحة',
        details: 'توثيق رهن درع النبي ﷺ عند يهودي، وعيادته لغلام يهودي مريض، والوعيد في قتل المعاهَد.',
        kind: 'primary',
      },
      {
        id: 'ref-jh-2',
        title: 'زاد المعاد في هدي خير العباد (فصل غزوة خيبر ومعاهدات المدينة)',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'فقه السيرة',
        details: 'تحرير الأسباب السياسية والعسكرية للنزاع مع القبائل المحاربة وإقرار يهود خيبر على أرضهم.',
        kind: 'primary',
      },
      {
        id: 'ref-jh-3',
        title: 'Under Crescent and Cross: The Jews in the Middle Ages',
        author: 'Mark R. Cohen',
        work: 'التاريخ المقارن الأكاديمي',
        details: 'دراسة أكاديمية رائدة ومحايدة من أستاذ التاريخ اليهودي في برنستون توثّق أمان اليهود في دار الإسلام.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['banu-qurayza-and-ghazawat-ethics', 'islam-spread-by-sword', 'quran-uzayr-son-of-god-objection'],
    argumentTree: {
      id: 'jh-root',
      label: 'شبهة عداء الإسلام لليهود',
      role: 'claim',
      summary: 'هل ينطوي القرآن والسيرة على كراهية عرقية لليهود؟',
      epistemicTag: 'established_fact',
      details: 'تمييز بين الصراع السياسي ضد ناقضي العهد وبين التعامل الشرعي مع المسالمين.',
      children: [
        {
          id: 'jh-r1',
          label: 'إنصاف القرآن + آية المسخ تاريخية',
          role: 'response',
          summary: 'القرآن يقول «ليسوا سواء» ويحرم الظلم، وعقوبة السبت واقعة ماضية خاصة.',
          epistemicTag: 'established_fact',
          details: 'آل عمران ١١٣، الممتحنة ٨، المائدة ٨، والبقرة ٦٥.',
        },
        {
          id: 'jh-r2',
          label: 'صحيفة المدينة والتعايش التاريخي',
          role: 'response',
          summary: 'خيبر وبنو النضير نزاع سياسي، بينما الأندلس والدولة العثمانية مأوى أمان.',
          epistemicTag: 'established_fact',
          details: 'درع النبي ﷺ المرهونة عند يهودي وشهادة مارك كوهين التاريخية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-jh-1',
        claim: 'القول إن الإسلام دين عنصري معادٍ لليهود كعرق وهوية دينية',
        supportingEvidence: ['اقتطاع آيات العتاب التاريخي وحروب المدينة وخيبر عن سياقها السياسي'],
        counterArguments: ['تصريح القرآن «ليسوا سواء» و«لا ينهاكم الله عن الذين لم يقاتلوكم»', 'منح صحيفة المدينة حق المواطنة وحرية العبادة لليهود', 'رهن النبي ﷺ درعه عند يهودي وعيادته لمريضهم وزجر منتقص صفية', 'شهادة قرون الأمان في الأندلس وبغداد والدولة العثمانية (١٤٩٢م)'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'التجاوزات التاريخية الاستثنائية في بعض الحقب لا تعكس تشريع الإسلام وأصله الثابت.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'jh-n1', label: 'دعوى عداء اليهود', type: 'doubt', summary: 'تفسير السيرة والقرآن عنصرياً.', x: 50, y: 18 },
        { id: 'jh-n2', label: 'صحيفة المدينة', type: 'response', summary: 'مساواة وحرية دينية للمسالمين.', x: 20, y: 48 },
        { id: 'jh-n3', label: 'شهادة التاريخ', type: 'response', summary: 'الأندلس ١٤٩٢م وأمان الذمي.', x: 80, y: 48 },
        { id: 'jh-n4', label: 'الممتحنة: ٨', type: 'source', summary: 'أصل البر والقسط للمسالمين.', x: 34, y: 78 },
        { id: 'jh-n5', label: 'مارك كوهين', type: 'scholar', summary: 'توثيق الأمان مقارنة بأوروبا.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'jh-n1', to: 'jh-n2', relation: 'ينقضه' },
        { from: 'jh-n1', to: 'jh-n3', relation: 'يفنّده' },
        { from: 'jh-n2', to: 'jh-n4', relation: 'يؤصّله' },
        { from: 'jh-n3', to: 'jh-n5', relation: 'يشهد له' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'scientism-vs-science-limits',
    slug: 'scientism-vs-science-limits',
    title: 'العلموية مقابل العلم التجريبي: هل يمكن للعلم وحده أن يجيب عن كل أسئلة الوجود؟',
    subtitle: 'تفكيك التناقض الذاتي للعلموية، وبيان المسلمات الفلسفية التي يقوم عليها البحث التجريبي',
    topicId: 'science-religion',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العلم والدين',
    summary:
      'يفصل المقال بدقة بين «العلم الطبيعي» بوصفه أداة رصد واختبار عظيمة يشجّع عليها الإسلام، وبين «العلموية» (Scientism) كأيديولوجيا مادية تدّعي احتكار الحقيقة، كاشفاً تناقضها الذاتي وموثقاً المسلمات المنطقية والرياضية والأخلاقية التي لا يعمل العلم بدونها.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'التناقض المنطقي للعلموية',
        category: 'established_fact',
        statement: 'العبارة «لا توجد معرفة حقيقية إلا ما يثبته العلم التجريبي» ليست حقيقة مخبرية قابلة للاختبار التجريبي نفسه، فتسقط بشرطها ذاته.',
      },
      {
        label: 'اتساق الوحي والنظر التجريبي',
        category: 'scholarly_interpretation',
        statement: 'يتناول العلم آلية عمل الأسباب الطبيعية (كيف؟)، بينما يجيب الوحي والعقل الفلسفي عن أصل الوجود والمعنى والغاية والقيم (لماذا ومن؟).',
      },
    ],
    sections: {
      introduction:
        'في النقاشات المعاصرة يُستخدم شعار «العلم أثبت» أو «دعني أرَ ذلك في المختبر» كأنه حكم إعدام نهائي على كل حقيقة دينية أو أخلاقية أو فلسفية. لكن المشكلة لا تكمن في **العلم التجريبي** ذاته، بل في تحويله إلى عقيدة حصرية تُسمى **«العلموية» (Scientism)** تزعم أنه لا طريق للمعرفة خارج أنابيب الاختبار.',
      disputePoint:
        'هل المنهج التجريبي قادر على استيعاب كل أنماط الحقيقة الإنسانية (الرياضية، والمنطقية، والتاريخية، والأخلاقية، والميتافيزيقية)، أم أن له نطاقاً محدداً يتكامل مع العقل الصريح والوحي؟',
      strongestObjection:
        'يقول المعترض المادي: «العلم وحده هو الذي أنتج الطائرات والدواء وتصوير المجرات، بينما قدّم الدين واللاهوت آراء متنازعة لا تخضع للقياس؛ لذا لا ينبغي قبول أي ادعاء إلا بدليل تجريبي مباشر!»',
      historicalBackground:
        'شاعت النزعة العلموية في مطلع القرن العشرين مع مدرسة **الوضعية المنطقية** (حلقة فيينا) التي أعلنت مبدأ «التحقق التجريبي»، ثم لم تلبث أن انهارت فلسفياً بحلول ستينيات القرن العشرين على يد فلاسفة العلم أنفسهم (مثل **كارل بوبر** و**توماس كون** و**ألفن بلانتينغا**) بعدما أدركوا أن المبدأ نفسه غير قابل للتحقق التجريبي، ورغم ذلك ما زالت رواسب العلموية تتردد في الخطاب الإلحادي الشعبي المعاصر.',
      assumptionsAnalysis:
        'تسقط العلموية الحصرية عند اختبارها بأبسط قواعد المعرفة:\n١. **النقض الذاتي (Self-Refutation):** اسأل صاحبها: «ما التجربة المخبرية التي أثبتت أن لا حقيقة إلا ما يثبته العلم التجريبي؟» لا توجد! فالعبارة مقولة فلسفية لا معادلة فيزيائية.\n٢. **مسلّمات العلم السابقة عليه:** لا يستطيع العلم أن يبدأ خطوة واحدة دون التسليم بـ**قوانين المنطق** (كعدم التناقض)، و**صحة الرياضيات**، و**انتظام قوانين الطبيعة عبر الزمن**، و**مصداقية الحواس والذاكرة الإنسانية**، و**الأمانة العلمية الأخلاقية** (تحريم التزوير!). وكل هذه المسلمات لا تُستخرج من المجهر!\n٣. **الخلط بين «الآلية» و«الفاعل والغاية»:** يشبه إنكار الخالق بسبب فهم قوانين الفيزياء شخصاً يحلّل معادلات غليان الماء في الغلاية ثم يصرّح: «لقد شرحت سبب غليان الماء بالحرارة والطاقة، إذن لا يوجد شخص أشعل الموقد ليعدّ الشاي!»',
      logicalAnalysis:
        'يرسم الإمام **ابن تيمية** في «درء تعارض العقل والنقل» و**الغزالي** في «المنقذ من الضلال» خريطة معرفية متوازنة: لكل أداة إدراك مجالها؛ فالحسّ للظواهر المادية، والعقل للضروريات المنطقية والاستدلالات الكلية، والخبر الصادق للتاريخ والغيبيات. ومطالبة الإله الغيبي أو المعيار الأخلاقي بالخضوع لميزان الكتلة والطول تشبه مطالبة عازف بأن يزن جمال اللحن الموسيقي بالكيلوغرام!',
      quranHadithEvidence:
        '- قوله تعالى في الأمر الصريح بالنظر والتأمل في الآفاق: ﴿قُلْ سِيرُوا فِي الْأَرْضِ فَانظُرُوا كَيْفَ بَدَأَ الْخَلْقَ﴾ [العنكبوت: ٢٠].\n- قوله سبحانه: ﴿سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ﴾ [فصلت: ٥٣].\n- قوله عز وجل في منهج التثبت المعرفي: ﴿وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ ۚ إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَٰئِكَ كَانَ عَنْهُ مَسْئُولًا﴾ [الإسراء: ٣٦].\n- وقوله تعالى في قيمة طلب العلم: ﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ [طه: ١١٤].',
      scientificHistoricalEvidence:
        'يمثّل التمييز الذي قدّمه فيلسوف العلم **ميكايل ستينمارك (Mikael Stenmark)** بين «العلم» و«العلموية» معياراً أكاديمياً مستقراً؛ فحتى كبار العلماء الفيزيائيين مثل **ألبرت أينشتاين** و**جون لينوكس** و**بول ديفيز** يقرّون بأن المنهج العلمي صامتٌ تجاه سؤال «لماذا يوجد شيء أصلاً؟» و«ما هي القيم الأخلاقية المطلقة؟» و«ما غاية الحياة؟». بل إن أكثر من أنجزوا في العلم الطبيعي كانوا يرون الكون **كتاب الله المنظور** الجدير بالقراءة.',
      counterObjections:
        'قد يعترض معترض: «لكن العلم التجريبي يعطي نتائج متفقاً عليها، بينما تختلف الفلسفة والأديان!»\nوالجواب: طبيعة موضوع العلم المادي القابل للتكرار تجعل التوافق حوله أسهل، لكن **صعوبة مسألة أو وجود خلاف حولها لا يجعلها وهماً!** فالعلماء أنفسهم يختلفون في تفسير ميكانيكا الكم والجاذبية الكمّية والتاريخ البشري والنظريات الاقتصادية، ومع ذلك لا يقول أحد إن تلك الحقول غير حقيقية أو يجب إلغاؤها.',
      conclusion:
        'الإسلام صديق العلم التجريبي لا عدوّه، لكنه يرفض **العلموية المختزِلة** التي تنصّب نفسها إلهاً معرفياً وحيداً. فحيث يبرع العلم في كشف **كيف تعمل قوانين الكون**، يمنح العقل والوحي الإجابة المتكاملة عن **من أبدعها ولماذا وُجدنا وما الطريق الصحيح للحياة**.',
    },
    references: [
      {
        id: 'ref-sc-1',
        title: 'درء تعارض العقل والنقل',
        author: 'شيخ الإسلام أحمد بن تيمية (ت ٧٢٨هـ)',
        work: 'نظرية المعرفة والكلام',
        details: 'تأصيل توافق الحس والعقل الصريح والنقل الصحيح ورفض حصر الحقيقة في مسلك واحد قاصر.',
        kind: 'primary',
      },
      {
        id: 'ref-sc-2',
        title: 'المنقذ من الضلال',
        author: 'الإمام أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'فلسفة المعرفة',
        details: 'بيان حدود كل أداة معرفية (الحواس، العقل، الوحي) ومنزلة العلوم الرياضية والطبيعية دون تعميم مخلّ.',
        kind: 'primary',
      },
      {
        id: 'ref-sc-3',
        title: 'Scientism: Science, Ethics and Religion',
        author: 'Mikael Stenmark',
        work: 'فلسفة العلم',
        details: 'تحليل أكاديمي مرجعي لأنواع العلموية وأوجه تناقضها الذاتي وحدود المنهج التجريبي.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['science-replaces-god', 'miracles-and-laws-of-nature-golden-age', 'big-bang-multiverse-and-universe-beginning'],
    argumentTree: {
      id: 'sc-root',
      label: 'دعوى احتكار العلم التجريبي للحقيقة',
      role: 'claim',
      summary: 'هل العلم التجريبي هو المصدر الوحيد للمعرفة الموثوقة؟',
      epistemicTag: 'philosophical_argument',
      details: 'نقد العلموية مع تثمين العلم الطبيعي في مجاله.',
      children: [
        {
          id: 'sc-r1',
          label: 'العلموية تناقض نفسها منطقياً',
          role: 'response',
          summary: 'لا توجد تجربة تثبت أن التجربة هي الطريق الوحيد للحقيقة.',
          epistemicTag: 'established_fact',
          details: 'إضافة إلى افتقار العلم المسبق للمنطق والرياضيات والأخلاق.',
        },
        {
          id: 'sc-r2',
          label: 'التمييز بين «كيف» و«لماذا»',
          role: 'response',
          summary: 'فهم آلية الشيء لا ينفي وجود فاعله وغايته.',
          epistemicTag: 'philosophical_argument',
          details: 'تكامل الوحي مع البحث التجريبي (فصلت: ٥٣، العنكبوت: ٢٠).',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-sc-1',
        claim: 'القول إن كل حقيقة خارج المنهج التجريبي مجرد خرافة أو رأي غير معرفي',
        supportingEvidence: ['النجاح التقني والتنبؤي المبهر للعلوم الطبيعية في تفسير الظواهر الفيزيائية'],
        counterArguments: ['العلموية مقولة فلسفية غير قابلة للبرهنة المخبرية فتسقط بذاتها', 'اعتماد العلم المسبق على المنطق والرياضيات والأمانة الأخلاقية', 'عجز الفيزياء عن الإجابة عن المعنى والقيم المطلقة وأصل القوانين نفسها'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'التفريق بين العلم والعلموية يرفع النزاع الوهمي بين البحث التجريبي والإيمان.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'sc-n1', label: 'العلموية الحصرية', type: 'doubt', summary: 'حصر الحقيقة في المختبر.', x: 50, y: 18 },
        { id: 'sc-n2', label: 'النقض الذاتي', type: 'response', summary: 'تسقط بمعيارها نفسه.', x: 20, y: 48 },
        { id: 'sc-n3', label: 'المسلّمات السابقة', type: 'response', summary: 'المنطق والأخلاق والرياضيات.', x: 80, y: 48 },
        { id: 'sc-n4', label: 'الغزالي وابن تيمية', type: 'scholar', summary: 'مراتب الإدراك وتكامل الأدلة.', x: 34, y: 78 },
        { id: 'sc-n5', label: 'ستينمارك', type: 'scholar', summary: 'نقد العلموية المعاصرة.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'sc-n1', to: 'sc-n2', relation: 'يهدمه' },
        { from: 'sc-n1', to: 'sc-n3', relation: 'يكشفه' },
        { from: 'sc-n3', to: 'sc-n4', relation: 'أصّله' },
        { from: 'sc-n2', to: 'sc-n5', relation: 'حرّره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'big-bang-multiverse-and-universe-beginning',
    slug: 'big-bang-multiverse-and-universe-beginning',
    title: 'بداية الكون والانفجار العظيم وتعدد الأكوان: هل يُغني النموذج الفيزيائي عن الخالق؟',
    subtitle: 'تفكيك مغالطة «الفراغ الكمّي = العدم»، ومبرهنة BGV، وحدود فرضية الأكوان المتعددة',
    topicId: 'science-religion',
    difficulty: 'متقدم',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العلم والدين',
    summary:
      'يعالج المقال أحدث الشبهات الكونية التي تستند إلى ميكانيكا الكمّ أو «التذبذب الفراغي» أو «تعدد الأكوان» لادعاء نشوء الكون من لا شيء بلا خالق، موضحاً الفارق الحاسم بين «الفراغ الفيزيائي» و«العدم المحض»، واستمرار حاجة أي نموذج متضخم لبداية مطلقة وفق مبرهنة بوردي-غوث-فيلينكن، وانسجام ذلك مع برهان الحدوث الكلامي والقرآني.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'تحرير مفهوم «العدم»',
        category: 'established_fact',
        statement: '«الفراغ الكمّي» في الفيزياء ليس عدماً محضاً، بل هو وسط فيزيائي غني بالطاقة والمجالات ويخضع لقوانين ميكانيكا الكم المعقدة.',
      },
      {
        label: 'حدود النماذج الفيزيائية المتضخمة',
        category: 'established_fact',
        statement: 'تُبيّن مبرهنة بوردي-غوث-فيلينكن (BGV, 2003) أن أي كون متوسع في المتوسط — حتى نماذج التضخم وتعدد الأكوان — لا يمكن أن يكون أبدياً في الماضي بل يلزمه بداية.',
      },
    ],
    sections: {
      introduction:
        'حين أثبتت الفيزياء الفلكية في القرن العشرين توسّع الكون ونشأته في حدث **الانفجار العظيم (Big Bang)** قبل نحو ١٣.٨ مليار سنة، قدّم ذلك دعماً قوياً لمبدأ «حدوث الكون» الذي بنى عليه متكلمو الإسلام برهانهم منذ ألف عام. لكن بعض الملاحدة والكتّاب الشعبيين (كستيفن هوكينغ ولورنس كراوس) حاولوا الالتفاف على هذه النتيجة بالقول: «تُظهر ميكانيكا الكم أن الكون يمكن أن يخرج من (العدم) عبر تذبذب فراغي أو أن يكون مجرد واحد من **أكوان متعددة أزلية**!»',
      disputePoint:
        'هل يمكن لقانون فيزيائي (مثل الجاذبية أو ميكانيكا الكم) أن يخلق الكون والمادة والزمن من **العدم المحض**؟ وهل تحلّ فرضية «الأكوان المتعددة» مسألة البداية والتصميم أم تنقلها درجة إلى الوراء فقط؟',
      strongestObjection:
        'يقول المعترض: «بوجود قانون الجاذبية والطاقة الكمّية يمكن للكون أن ينشأ تلقائياً من الفراغ دون حاجة لمحرّك أول؛ ولو كان هناك عدد هائل من الأكوان، فلا غرابة أن يكون كوننا متوافقاً مع الحياة!»',
      historicalBackground:
        'قرّر **أبو حامد الغزالي** في «تهافت الفلاسفة» و«الاقتصاد في الاعتقاد» — وتبعه **فخر الدين الرازي** و**ابن تيمية** مع تحرير دقيق لمفهوم التسلسل — أن الحوادث الكونية المتعاقبة لا يمكن أن تمتد في الماضي إلى غير بداية (استحالة التسلسل اللانهائي الفعلي)، وأن كل ما بدأ وجوده لا بد له من **مرجّح ومخصِّص** قديم مريد. وبعد تسعة قرون، عزّزت ملاحظات **إدوين هابل** وإشعاع الخلفية الكونية ومبرهنات المفردة (هوكينغ-بنروز) حقيقة البداية الفيزيائية للزمان والمكان.',
      assumptionsAnalysis:
        'يكمن في الطرح الإلحادي المعاصر ثلاث مغالطات علمية ومنطقية:\n١. **اللعب بالألفاظ في تعريف «العدم»:** «العدم الفلسفي المحض» هو **لا شيء إطلاقاً** — لا زمان ولا مكان ولا مادة ولا طاقة ولا قوانين! أما ما يسمّيه كراوس «العدم» فهو **الفراغ الكمّي (Quantum Vacuum)**، وهو بحر من المجالات الكهرومغناطيسية والكمية يخضع لمعادلات فيزيائية صارمة! كما قال الفيلسوف الملحد **ديفيد ألبرت** في نقده الشهير لكتاب كراوس: «الفراغ الكمّي ليس عدماً أبداً، ولا تملك الفيزياء أي تفسير لوجود القوانين الكمّية نفسها!»\n٢. **خلط «القانون الرياضي» بـ«القدرة الإبداعية»:** المعادلات الرياضية لا تخلق درهماً واحداً! قد تشرح معادلة «١ + ١ = ٢» كيفية جمع النقود، لكنها لا تضع نقوداً في جيبك! فالقوانين الفيزيائية **تصف** حركة الموجودات ولا **توجدها** من العدم.\n٣. **التعدد الكوني ليس بديلاً عن الخالق:** فرضية **«تعدد الأكوان» (Multiverse)** غير مرصودة مخبرياً أصلاً، وحتى لو سُلِّم بها جدلاً، فلا بد لتوليد أكوان متعددة بقوانين مختلفة من **آلة كونية مضبوطة بدقة فائقة** (مثل حقل التضخم الكمّي وقوانين نظرية الأوتار)؛ فيعود سؤال: **من أوجد وأحكم مولّد الأكوان نفسه؟**',
      logicalAnalysis:
        'يختزل القرآن الكريم برهان بداية الكون في **ثلاثية منطقية مذهلة** في سورة الطور (٣٥): ﴿أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ﴾! فالاحتمالات العقلية ثلاثة فقط لا رابع لها: (١) أن يوجد الكون من العدم المحض بلا سبب — وهو محال بالبداهة العقلية؛ (٢) أن يخلق الكونُ نفسه بنفسه — وهو محال لأن ما لم يوجد لا يفعل شيئاً؛ (٣) أن يوجده **خالق واجب الوجود قديم مريد متعالٍ على الزمان والمادة**.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ﴾ [الطور: ٣٥].\n- قوله سبحانه في التوسع الكوني: ﴿وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ﴾ [الذاريات: ٤٧].\n- قوله عز وجل: ﴿أَوَلَمْ يَرَ الَّذِينَ كَفَرُوا أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا﴾ [الأنبياء: ٣٠].\n- وفي صحيح البخاري: «كَانَ اللَّهُ وَلَمْ يَكُنْ شَيْءٌ غَيْرُهُ».',
      scientificHistoricalEvidence:
        'أقرّ عالم الفيزياء النظرية **ألكسندر فيلينكن (Alexander Vilenkin)** — أحد واضعي مبرهنة BGV التي تحصر النماذج التضخمية ببداية — بوضوح في كتابه *Many Worlds in One* قائلاً: «كل الأدلة المتاحة تشير إلى أن الكون كانت له بداية... ولم يعد بوسع الفيزيائيين الاختباء خلف نموذج كونٍ أزلي». كما يؤكد عالم الفيزياء الكونية **بول ديفيز** أن نقل السؤال إلى أكوان متعددة غير مرئية لا يعفي العلم من سؤال **أصل القوانين الحاكمة لكل الأكوان**.',
      counterObjections:
        'قد يعترض معترض: «ولكن هناك مقترحات كمّية تحاول إزالة المفردة البدائية مثل نموذج هارتل-هوكينغ (لا حدود)!»\nوالجواب: نموذج **لا حدود (No-Boundary)** يستعمل **«الزمن التخيّلي»** كحيلة حسابية رياضية، لكنه **لا يلغي بداية الزمن الفيزيائي الحقيقي**؛ بل يظل النموذج نفسه يفترض **وجود القوانين والفضاء الدالّ** ولا يجيب عن سبب تحقق هذه المعادلات في الواقع الفيزيائي أصلاً.',
      conclusion:
        'لم تُغلق الفيزياء الكونية الحديثة باب الإيمان بالخالق، بل **زادته رسوخاً ووضوحاً**؛ لأن «الفراغ الكمّي» ليس عدماً، و«القوانين» لا تخلق المادة، و«تعدد الأكوان» يضاعف الحاجة لمصمّم حكيم لآليته، وتبقى الحتمية العقلية: لكل كون حادث **خالق مريد حكيم خارج حدود الزمان والمكان**.',
    },
    references: [
      {
        id: 'ref-bb-1',
        title: 'الاقتصاد في الاعتقاد (باب حدوث العالم)',
        author: 'الإمام أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'علم الكلام الإسلامي',
        details: 'تأسيس برهان الحدوث وتخصيص الحادث بمريد قديم قادر.',
        kind: 'primary',
      },
      {
        id: 'ref-bb-2',
        title: 'Many Worlds in One: The Search for Other Universes',
        author: 'Alexander Vilenkin',
        work: 'علم الكونيات النظري',
        details: 'عرض مبرهنة BGV التي تثبت حاجة النماذج المتوسعة والتضخمية إلى بداية.',
        kind: 'secondary',
      },
      {
        id: 'ref-bb-3',
        title: 'A Fortunate Universe: Life in a Finely Tuned Cosmos',
        author: 'Luke A. Barnes & Geraint F. Lewis',
        work: 'الفيزياء الفلكية والكونيات',
        details: 'تقييم علمي رصين لحدود فرضية الأكوان المتعددة وثبات الحاجة لتفسير الضبط الدقيق.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['who-created-the-creator', 'fine-tuning-constants-and-teleology', 'scientism-vs-science-limits'],
    argumentTree: {
      id: 'bb-root',
      label: 'نشوء الكون من «لا شيء» أو تعدد الأكوان',
      role: 'claim',
      summary: 'هل تستغني الكونيات الحديثة عن الخالق عبر التذبذب الكمّي؟',
      epistemicTag: 'philosophical_argument',
      details: 'تمييز بين الفراغ الفيزيائي والعدم المحض، وتقييم مبرهنة BGV.',
      children: [
        {
          id: 'bb-r1',
          label: 'الفراغ الكمّي ≠ العدم المحض',
          role: 'response',
          summary: 'الفراغ الكمّي وسط طاقي يخضع لقوانين، والمعادلات لا توجد المادة من لا شيء.',
          epistemicTag: 'established_fact',
          details: 'نقد الفيزيائي والفيلسوف ديفيد ألبرت لكتاب كراوس.',
        },
        {
          id: 'bb-r2',
          label: 'مبرهنة BGV + أزمة مولّد الأكوان',
          role: 'response',
          summary: 'حتى التضخم الكوني يحتاج بداية، وآلية توليد الأكوان تحتاج ضبطاً مسبقاً.',
          epistemicTag: 'established_fact',
          details: 'مع تسلسل ثلاثية سورة الطور (٣٥) الحاسمة.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-bb-1',
        claim: 'القول إن الانفجار العظيم أو الفراغ الكمّي أثبت نشوء الكون من عدم محض بلا خالق',
        supportingEvidence: ['معادلات التذبذب الكمّي في نماذج نظرية وفرضية تعدد الأكوان غير المرصودة'],
        counterArguments: ['الخلط المغالط بين الفراغ الكمّي المادي وبين العدم الفلسفي المحض', 'عجز المعادلات الرياضية عن خلق الطاقة والمادة من لا شيء', 'مبرهنة BGV التي تلزم الأكوان المتوسعة والتضخمية ببداية', 'افتراض مولّد للأكوان المتعددة يحتاج هو نفسه لقوانين وضبط دقيق'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'التفاصيل النهائية للجاذبية الكمّية قيد البحث العلمي، بينما استحالة الخروج من العدم المحض بداهة عقلية.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'bb-n1', label: 'الكون من «لا شيء»', type: 'doubt', summary: 'تفسير إلحادي للانفجار العظيم.', x: 50, y: 18 },
        { id: 'bb-n2', label: 'الفراغ ليس عدماً', type: 'response', summary: 'قوانين وطاقة وليست لا شيئاً.', x: 20, y: 48 },
        { id: 'bb-n3', label: 'مبرهنة BGV', type: 'source', summary: 'بداية الكون والتضخم المتوسع.', x: 80, y: 48 },
        { id: 'bb-n4', label: 'الغزالي', type: 'scholar', summary: 'برهان الحدوث والتخصيص.', x: 34, y: 78 },
        { id: 'bb-n5', label: 'فيلينكن', type: 'scholar', summary: 'استحالة الهروب من البداية.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'bb-n1', to: 'bb-n2', relation: 'يفككه' },
        { from: 'bb-n1', to: 'bb-n3', relation: 'ينقضه' },
        { from: 'bb-n2', to: 'bb-n4', relation: 'يتسق معه' },
        { from: 'bb-n3', to: 'bb-n5', relation: 'برهنه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'fine-tuning-constants-and-teleology',
    slug: 'fine-tuning-constants-and-teleology',
    title: 'برهان الضبط الدقيق للكون: هل تكفي «الصدفة» أو «المبدأ الأنثروبي» لتفسير إتقان الطبيعة؟',
    subtitle: 'تفكيك مغالطة فرقة الإعدام أمام حساسية الثوابت الفيزيائية ودليل العناية في الفكر الإسلامي',
    topicId: 'science-religion',
    difficulty: 'متوسط',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العلم والدين',
    summary:
      'يعرض المقال المعطيات الفيزيائية المستقرة حول حساسية الثوابت الأساسية للكون (كالثابت الكوني ونسبة القوى النووية)، ويُفنّد الرد الإلحادي الشائع بـ«المبدأ الأنثروبي» عبر حجة فرقة الإعدام، موثقاً تجذّر دليل العناية والاتقان عند ابن القيم وابن رشد والغزالي.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'معطى فيزيائي مستقر',
        category: 'established_fact',
        statement: 'تُشير الفيزياء الفلكية إلى أن القيم الأساسية للكون (مثل الثابت الكوني وقوة التفاعل النووي القوي وثابت البنية الدقيقة) تقع ضمن نافذة ضيقة جداً تسمح باستقرار الذرات والنجوم والحياة.',
      },
      {
        label: 'قصور المبدأ الأنثروبي وحده',
        category: 'philosophical_argument',
        statement: 'ملاحظة أننا «ما كنا لنوجد لنراقب الكون لو لم يكن مضبوطاً» لا تفسّر لماذا وُجد الكون مضبوطاً أصلاً بدلاً من عدم وجودنا!',
      },
    ],
    sections: {
      introduction:
        'منذ أواخر القرن العشرين اكتشف علماء الفيزياء حقيقة مدهشة: لو تغيّرت بعض **الثوابت الكونية الأساسية** بمقدار يسير للغاية لأصبح الكون إما كرة من الإشعاع الفارغ أو سحابة هيدروجين ميتة أو انهار على نفسه في جزء من الثانية دون أن تتشكّل ذرة كربون واحدة! ويُطرح هنا السؤال الفلسفي الكبير: هل ذلك محض **صدفة عمياء** أم **تقدير وحكمة**؟',
      disputePoint:
        'في مواجهة دقة الثوابت الكونية، ما التفسير الأكثر معقوليةً واحتماليةً: **الضرورة الفيزيائية** أم **الصدفة المحضة** أم **التصميم القصدي الحكيم**؟',
      strongestObjection:
        'يقول المعترض: «لا عجب في أننا نعيش في كون مناسب للحياة! لو كان غير مناسب لما وُجدنا لنلاحظه (المبدأ الأنثروبي الضعيف)؛ تماماً كما لا يتعجب السمك من ملاءمة الماء لحياته!»',
      historicalBackground:
        'قدّم علماء الإسلام منذ قرونٍ هذا البرهان في صيغته الكونية الكلية باسم **«دليل الإتقان والعناية»**؛ فقد فصّل **الإمام ابن رشد** في «الكشف عن مناهج الأدلة» دليلَي العناية والاختراع، وصنّف **الإمام الغزالي** «الحكمة في مخلوقات الله»، وأبدع **ابن قيم الجوزية** في «مفتاح دار السعادة» في استعراض آيات الإحكام والموازنة في الأفلاك والأجساد والنبات والحيوان.',
      assumptionsAnalysis:
        'يسقط الاعتراض بـ«المبدأ الأنثروبي» من خلال **مثال فرقة الإعدام الشهير** للفيلسوف **جون ليسلي (John Leslie)**:\nتخيّل أن سجيناً حُكم عليه بالإعدام رمياً بالرصاص أمام مئة قناص محترف من مسافة متر واحد، فأُطلقت مئة رصاصة دفعةً واحدة… ثم فتح السجين عينيه فوجد نفسه **حياً لم تُصبه رصاصة واحدة!** تخيّل لو قال السجين لنفسه: «لا داعي للدهشة أو افتراض أن القناصين قصدوا إبقائي حياً؛ فلو أصابوني لما كنتُ حياً لأندهش!»\nسيضحك كل عاقل من هذا التبرير؛ لأن **النجاة شرطٌ للملاحظة**، لكنها **لا تفسّر لماذا أخطأ مئة قناص معاً!** فهذا بالضبط حال الثوابت الكونية: وجودنا لا يفسّر سبب ضبطها الدقيق، بل **يزيد السؤال إلحاحاً**.',
      logicalAnalysis:
        'تنحصر التفسيرات الثلاثة للضبط الدقيق في:\n١. **الضرورة الفيزيائية:** لم يبرهن أي نموذج علمي حتى اليوم أن قيم الثوابت الفيزيائية (ككتلة البروتون أو الثابت الكوني) حتمية رياضياً؛ بل تبدو **ممكنات جائزة** كان يمكن أن تأخذ أي قيمة أخرى.\n٢. **الصدفة المحضة (في كون واحد):** مستبعدة إحصائياً إلى حد يتجاوز كل معقولية علمية (خصوصاً في حساسية **الثابت الكوني** و**إنتروبيا البداية المنخفضة** التي حللها روجر بنروز).\n٣. **التصميم القصدي والحكمة الإلهية:** هو التفسير الأيسر والأكثر اتساقاً منطقياً واختصاراً للكيانات دون اختراع أكوان غير مرصودة.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ﴾ [القمر: ٤٩].\n- قوله سبحانه: ﴿الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا ۖ مَّا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِن تَفَاوُتٍ ۖ فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ﴾ [الملك: ٣].\n- قوله عز وجل: ﴿قَالَ رَبُّنَا الَّذِي أَعْطَىٰ كُلَّ شَيْءٍ خَلْقَهُ ثُمَّ هَدَىٰ﴾ [طه: ٥٠].\n- وقوله تعالى: ﴿إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ﴾ [آل عمران: ١٩٠].',
      scientificHistoricalEvidence:
        'وثّق الفيزيائي **فريد هويل** (الذي لم يكن متديناً حينئذ) صدمته عند اكتشاف **رنين نواة الكربون-١٢** الضروري لتشكّل الكيمياء العضوية في النجوم، فكتب مقولته الشهيرة إن عقلاً خارقاً يبدو كأنه «تلاعب بالفيزياء والكيمياء وعلم الأحياء»، كما عرض العالمان **لوك بارنز وجيرانت لويس** (*A Fortunate Universe*) قائمة طويلة من الثوابت المحسومة التي يتفق المجتمع العلمي على حساسيتها المذهلة.',
      counterObjections:
        'قد يعترض معترض: «لكن بعض أجزاء الكون قاسية وفارغة؛ ألا ينفي ذلك الضبط للحياة؟»\nوالجواب: الضخامة الهائلة للكون ووجود النجوم التي تصنع العناصر الثقيلة (الكربون والأوكسجين والحديد) ثم تنثرها عبر **المستعرات العظمى** شرطٌ فيزيائي لازم لتوفير المادة الكيميائية اللازمة للحياة على الكواكب! فالفراغ والزمن الطويل جزء من **هندسة الصنع** لا عيب فيه.',
      conclusion:
        'برهان الضبط الدقيق لا يقوم على «الجهل العلمي» بل على **مقدار ما نعرفه فعلياً من الفيزياء**؛ وكلما ازداد علمنا بحساسية القوانين ازداد برهان ﴿إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ﴾ سطوعاً أمام العقل المحايد.',
    },
    references: [
      {
        id: 'ref-ft-1',
        title: 'مفتاح دار السعادة ومنشور ولاية العلم والإرادة',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'التوحيد ودلائل الإتقان',
        details: 'موسوعة تراثية في الاستدلال بضبط الأفلاك والأنفس والأحياء على الحكيم العليم.',
        kind: 'primary',
      },
      {
        id: 'ref-ft-2',
        title: 'الكشف عن مناهج الأدلة في عقائد الملة',
        author: 'القاضي أبو الوليد بن رشد (ت ٥٩٥هـ)',
        work: 'الفلسفة الإسلامية',
        details: 'تحرير دليل العناية (موافقة الكون لوجود الإنسان) ودليل الاختراع.',
        kind: 'primary',
      },
      {
        id: 'ref-ft-3',
        title: 'The Goldilocks Enigma: Why Is the Universe Just Right for Life?',
        author: 'Paul Davies',
        work: 'الفيزياء الفلكية المعاصرة',
        details: 'دراسة علمية وفلسفية حيادية حول لغز الضبط الدقيق للثوابت الفيزيائية.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['big-bang-multiverse-and-universe-beginning', 'origin-of-life-dna-information', 'rational-proof-of-creator'],
    argumentTree: {
      id: 'ft-root',
      label: 'الضبط الدقيق والمبدأ الأنثروبي',
      role: 'claim',
      summary: 'هل يلغي المبدأ الأنثروبي دلالة الضبط الدقيق على التصميم؟',
      epistemicTag: 'philosophical_argument',
      details: 'نقد التبرير الأنثروبي ومقارنة الفرضيات الثلاث.',
      children: [
        {
          id: 'ft-r1',
          label: 'مغالطة فرقة الإعدام',
          role: 'response',
          summary: 'النجاة شرط للملاحظة لا تفسير لسبب عدم إصابة القناصين.',
          epistemicTag: 'philosophical_argument',
          details: 'التمييز بين شرط الرؤية وبين السبب التفسيري للظاهرة.',
        },
        {
          id: 'ft-r2',
          label: 'رجحان القصد على الصدفة والضرورة',
          role: 'response',
          summary: 'لم تثبت حتمية الثوابت رياضياً، وضبط القوى استدلال مباشر على الحكيم.',
          epistemicTag: 'established_fact',
          details: 'اتساق المعطى الفيزيائي مع دليل العناية عند ابن رشد وابن القيم.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ft-1',
        claim: 'القول إن حساسية الثوابت الفيزيائية لا تحمل أي دلالة عقلية على التقدير والقصد',
        supportingEvidence: ['ملاحظة المبدأ الأنثروبي الضعيف وافتراض تعدد أكوان غير مرصود'],
        counterArguments: ['مغالطة فرقة الإعدام تكشف عجز المبدأ الأنثروبي عن التفسير', 'عدم ثبوت ضرورة رياضية تحتم هذه القيم للثوابت', 'كون التقدير المسبق أقل تعقيداً وأكثر اتساقاً مع دليل العناية'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'ليس هذا البرهان من «إله الفجوات» بل يزداد قوة كلما تعمقت معرفتنا بقوانين الفيزياء.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ft-n1', label: 'الضبط الدقيق', type: 'doubt', summary: 'تفسير الثوابت بالصدفة الأنثروبية.', x: 50, y: 18 },
        { id: 'ft-n2', label: 'فرقة الإعدام', type: 'response', summary: 'الملاحظة لا تفسر سبب الضبط.', x: 20, y: 48 },
        { id: 'ft-n3', label: 'رنين الكربون والثوابت', type: 'source', summary: 'معطيات الفيزياء الفلكية.', x: 80, y: 48 },
        { id: 'ft-n4', label: 'ابن رشد', type: 'scholar', summary: 'دليل العناية والاختراع.', x: 34, y: 78 },
        { id: 'ft-n5', label: 'ابن القيم', type: 'scholar', summary: 'مفتاح دار السعادة في الإتقان.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ft-n1', to: 'ft-n2', relation: 'يفككه' },
        { from: 'ft-n1', to: 'ft-n3', relation: 'يستند إليه' },
        { from: 'ft-n3', to: 'ft-n4', relation: 'يؤيده' },
        { from: 'ft-n3', to: 'ft-n5', relation: 'يفصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'origin-of-life-dna-information',
    slug: 'origin-of-life-dna-information',
    title: 'نشأة الحياة وأصل الشفرة الجينية: هل تكفي الكيمياء العمياء لتوليد أول خلية حية؟',
    subtitle: 'الفارق الجذري بين تخليق الجزيئات البسيطة وبين نشوء المعلومات الوظيفية وآلة الترجمة في الخلية',
    topicId: 'science-religion',
    difficulty: 'متقدم',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العلم والدين',
    summary:
      'يعالج المقال الاعتراض الشائع الذي يخلط بين تجربة ميلر-يوري لتخليق الأحماض الأمينية وبين تفسير نشأة الحياة الكاملة، مبيّناً الفارق العلمي الفاصل بين «الكيمياء» و«المعلومات الرقمية المبرمجة» داخل الحمض النووي (DNA/RNA)، ومؤكداً أن التطور البيولوجي لا يبدأ أصلاً إلا بعد وجود أول خلية قادرة على التكاثر.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'التفريق بين «أصل الحياة» و«التطور»',
        category: 'established_fact',
        statement: 'نظرية التطور بالانتقاء الطبيعي لا تفسّر نشوء أول خلية حية؛ لأن الانتقاء يفترض وجود كائن حي قادر بالفعل على التكاثر والنسخ الوراثي!',
      },
      {
        label: 'معضلة المعلومات الجينية',
        category: 'established_fact',
        statement: 'لم ينجح أي نموذج كيميائي غير موجّه حتى الآن في تفسير النشوء التلقائي المتزامن للشفرة الوراثية (DNA/RNA) وآلة قراءتها وترجمتها إلى بروتينات.',
      },
    ],
    sections: {
      introduction:
        'يظن كثير من غير المتخصصين أن مسألة **نشأة الحياة من المادة غير الحية (Abiogenesis)** قد حُلّت مخبرياً منذ **تجربة ميلر-يوري** عام ١٩٥٣م، وأنه لم تعد هناك حاجة للحديث عن إبداع الخالق! لكن الحقيقة العلمية التي يعترف بها كبار باحثي أصل الحياة أنفسهم هي أن الفجوة بين «بضعة أحماض أمينية» وبين «أبسط خلية حية» تشبه الفجوة بين **كومة من الرمل** وبين **حاسوب متكامل بنظام تشغيل ولغة برمجة**!',
      disputePoint:
        'هل يمكن للقوانين الكيميائية والفيزيائية وحدها (دون توجيه معلوماتي مسبق) أن تُنتج الشفرة الوراثية وآلة الترجمة الخلوية المتزامنة داخل أول خلية حية؟',
      strongestObjection:
        'يقول المعترض: «رغم أننا لم نُحاكِ نشأة الحياة كاملةً بعدُ، فإن هذا مجرد نقص مؤقت في المعرفة العلمية! ولو وُفِّرت مئات الملايين من السنين ومحيطات واسعة من الجزيئات، فإن الصدفة مع الانتقاء الكيميائي ستحقق حتماً ظهور الخلية الأولى.»',
      historicalBackground:
        'كشفت البيولوجيا الجزيئية في النصف الثاني من القرن العشرين (بعد اكتشاف بنية **DNA** على يد واتسون وكريك وروزاليند فرانكلين) أن الخلية ليست «كتلة هلامية بسيطة» كما تصورها **إرنست هيكل** في القرن التاسع عشر، بل هي **مدينة صناعية ورقمية متناهية الصغر** تعمل بشفرة ثلاثية، وبروتوكولات تصحيح أخطاء، ومضخات طاقة جزيئية (ATP Synthase) وآلاف التفاعلات المنسّقة في آنٍ واحد.',
      assumptionsAnalysis:
        'يواجه التفسير المادي غير الموجّه لأصل الحياة أربع عقبات علمية كبرى:\n١. **خلط اللبنات بالتصميم:** الحصول على أحماض أمينية في تجربة ميلر-يوري يشبه الحصول على **حروف بلاستيكية مبعثرة**؛ لكن «المعلومات الوظيفية» التي تبني البروتين الصحيح لا تأتي من مجرد وجود الحروف، بل من **ترتيبها المقصود بلغة مفهومة**! (تماماً كما لا تنبثق قوانين الفيزياء من بقع حبر منثورة).\n٢. **مشكلة الدجاجة والبيضة (المعلومات والآلة معاً):** الحمض النووي **DNA** يحتاج إلى **بروتينات وإنزيمات** كي يُنسخ ويُترجم، وتلك البروتينات تحتاج إلى تعليمات **DNA** كي تُصنع! وحتى فرضية «عالم الـRNA» تصطدم بهشاشة جزيء RNA وصعوبة تشكله التلقائي في بيئة الأرض البدائية.\n٣. **التناظر الكيميائي (Homochirality):** الأحماض الأمينية في المختبر تنشأ مناصفةً بين «يسارية» و«يمينية»، بينما لا تعمل البروتينات الحية إلا بالأحماض **اليسارية فقط**، ولا يعمل الـDNA والـRNA إلا بالسكريات **اليمينية فقط**؛ وأي خلط يفسد البنية الحيوية تماماً!\n٤. **قانون الاحتمالات لا ينقذه «ملايين السنين»:** حتى في أبسط خلية مكتشفة ذاتياً، فإن احتمال تكوّن سلسلة بروتينية وظيفية طويلة واحدة وتجميعها مع مئات البروتينات الأخرى داخل غشاء خلوي في بيئة عشوائية غير موجهة يتجاوز بمراحل هائلة كل الفرص الزمنية المتاحة منذ نشوء الكون.',
      logicalAnalysis:
        'حين يعجز الماديون عن البرهنة العلمية يلجؤون إلى **«مادية الفجوات»**: «العلم سيجد تفسيراً مادياً يوماً ما مهما كلّف الأمر!» — وهذا **إيمان أيديولوجي مسبق** لا دليل تجريبي. بينما الاستدلال بالتصميم المعلوماتي ليس استغلالاً لـ«فجوة جهل»، بل هو استدلال **بمعرفتنا الإيجابية**: فنحن نعلم بالتجربة المستمرة في كل تاريخ البشرية أن **الشيفرات اللغوية والبرمجية الوظيفية** (التي تحكمها قواعد ترميز وفك ترميز) لا تنتج أبداً عن قوى فيزيائية عمياء، بل عن **عقل حكيم وإرادة عالمة**.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿أَوَلَمْ يَرَ الَّذِينَ كَفَرُوا أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا ۖ وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ ۖ أَفَلَا يُؤْمِنُونَ﴾ [الأنبياء: ٣٠].\n- قوله سبحانه: ﴿إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ﴾ [القمر: ٤٩].\n- قوله عز وجل: ﴿سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ﴾ [فصلت: ٥٣].',
      scientificHistoricalEvidence:
        'يُقرّ العالم الفيزيائي الشهير **بول ديفيز** في كتابه *The Demon in the Machine* (2019) بأن المعضلة الكبرى ليست في الكيمياء العضوية بل في **«أصل المعلومات البيولوجية»** التي تحرك المادة مثل برنامج حاسوبي: «الفيزياء والكيمياء العاديتان لا تمتلكان آلية لتوليد دلالة أو معنى في الجزيئات». كما نقد عالم الكيمياء العضوية **روبرت شابيرو** (*Origins*) سذاجة فرضية «الحساء البدائي» التلقائي لغياب المسارات الكيميائية المستقرة لبناء الـRNA في الطبيعة العشوائية.',
      counterObjections:
        'قد يعترض معترض: «ألا يمكن أن يكشف العلم غداً آلية كيميائية جديدة تجعل تكوّن الحياة ممكناً؟»\nوالجواب: **نعم، ونحن نرحب باكتشاف السنن الكيميائية!** فالمؤمن لا يخاف من اكتشاف «كيف» تُبنى الجزيئات، تماماً كما أن اكتشاف قوانين الطباعة والورق لا يلغي وجود **مؤلف الكتاب** الذي صاغ الرسالة والمعلومات المطبوعة على الورق!',
      conclusion:
        'لا يزال أصل الشفرة الجينية والمعلومات الخلوية أحد أبلغ الدلائل العلمية المعاصرة على **حكمة الخالق العليم**؛ فالخلط بين تخليق الجزيئات البسيطة وبين برمجة خلية حية كاملة يكشف أن **المادية العمياء** تعجز عن تفسير أهم ما يميّز الحياة: **المعلومة والغاية والتنظيم الدقيق**.',
    },
    references: [
      {
        id: 'ref-ol-1',
        title: 'The Demon in the Machine: How Hidden Webs of Information Are Solving the Mystery of Life',
        author: 'Paul Davies',
        work: 'الفيزياء الحيوية والمعلومات',
        details: 'تحليل أكاديمي لدور المعلومات والشفرات الرقمية في التمييز بين المادة الحية وغير الحية.',
        kind: 'secondary',
      },
      {
        id: 'ref-ol-2',
        title: 'Origins: A Skeptic’s Guide to the Creation of Life on Earth',
        author: 'Robert Shapiro',
        work: 'الكيمياء الحيوية وتاريخ الحياة',
        details: 'نقد علمي صارم للنماذج الكيميائية غير الموجهة المبكرة لتخليق RNA الأول.',
        kind: 'secondary',
      },
      {
        id: 'ref-ol-3',
        title: 'مفتاح دار السعادة ومنشور ولاية العلم والإرادة',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'الفكر الإسلامي ودلائل الخلق',
        details: 'البرهان الكلي على أن التنظيم الوظيفي المتقن يدل على العليم الحكيم لا الصدفة العمياء.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['evolution-and-islamic-creation', 'fine-tuning-constants-and-teleology', 'consciousness-mind-and-soul-reductionism'],
    argumentTree: {
      id: 'ol-root',
      label: 'نشأة الحياة بالكيمياء غير الموجهة',
      role: 'claim',
      summary: 'هل تكفي تجربة ميلر-يوري لتفسير أصل الخلية الحية؟',
      epistemicTag: 'established_fact',
      details: 'تمييز بين الأحماض الأمينية البسيطة وبين الشفرة الجينية الوظيفية.',
      children: [
        {
          id: 'ol-r1',
          label: 'التطور لا يفسّر أصل أول خلية',
          role: 'response',
          summary: 'الانتقاء الطبيعي يفترض مسبقاً كائناً يتكاثر وينسخ معلوماته.',
          epistemicTag: 'established_fact',
          details: 'فصل منهجي بين علم أصل الحياة ونظرية التطور.',
        },
        {
          id: 'ol-r2',
          label: 'معضلة المعلومة وآلة الترجمة والتناظر',
          role: 'response',
          summary: 'DNA يحتاج بروتينات والعكس، والتجربة تثبت أن الشفرة تصدر من عقل عالم.',
          epistemicTag: 'established_fact',
          details: 'نقد مادية الفجوات بشهادات بول ديفيز وروبرت شابيرو.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ol-1',
        claim: 'القول إن التجارب الكيميائية أثبتت إمكانية نشوء الخلية الأولى ذات الشفرة الوراثية تلقائياً',
        supportingEvidence: ['نجاح تخليق جزيئات عضوية بسيطة كالأحماض الأمينية في ظروف مخبرية موجّهة'],
        counterArguments: ['الخلط بين تخليق الحروف الكيميائية وبين كتابة شفرة برمجية وظيفية', 'مشكلة الدجاجة والبيضة بين DNA والإنزيمات والغشاء الخلوي', 'معضلة التناظر الكيميائي الأحادي (Homochirality)', 'عجز آلية التطور عن العمل قبل نشوء أول كائن يتكاثر'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'لا يوجد نموذج غير موجه متفق عليه لتكوين الشفرة الوراثية الأولى حتى اليوم.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ol-n1', label: 'نشأة الحياة صدفةً', type: 'doubt', summary: 'تعميم تجربة ميلر-يوري.', x: 50, y: 18 },
        { id: 'ol-n2', label: 'المعلومة الجينية', type: 'response', summary: 'الشفرة تسبق التكاثر والتطور.', x: 20, y: 48 },
        { id: 'ol-n3', label: 'التناظر والإنزيمات', type: 'response', summary: 'معضلة الدجاجة والبيضة.', x: 80, y: 48 },
        { id: 'ol-n4', label: 'بول ديفيز', type: 'scholar', summary: 'لغز المعلومات في الخلية.', x: 34, y: 78 },
        { id: 'ol-n5', label: 'روبرت شابيرو', type: 'scholar', summary: 'نقد فرضية الحساء البدائي.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ol-n1', to: 'ol-n2', relation: 'يهدمه' },
        { from: 'ol-n1', to: 'ol-n3', relation: 'يكشفه' },
        { from: 'ol-n2', to: 'ol-n4', relation: 'وثّقه' },
        { from: 'ol-n3', to: 'ol-n5', relation: 'حقّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'consciousness-mind-and-soul-reductionism',
    slug: 'consciousness-mind-and-soul-reductionism',
    title: 'معضلة الوعي والعقل والمادة: هل الإنسان مجرد تفاعلات كيميائية في الدماغ؟',
    subtitle: 'المعضلة الصعبة للوعي، وتجربة الإنسان المعلّق لابن سينا، والتناقض الذاتي للمادية الاختزالية',
    topicId: 'science-religion',
    difficulty: 'متوسط',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العلم والدين',
    summary:
      'يناقش المقال ادعاء أن علوم الأعصاب قضت على حقيقة «الروح» و«الإرادة الحرة» واختزلت الإنسان في شبكة عصبية مادية، مبرزاً الفرق بين «الارتباط العصبي» و«التطابق»، و«المعضلة الصعبة للوعي»، والتناقض الذاتي الذي تقع فيه المادية الحتمية حين تشكّك في مصداقية العقل نفسه.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'المعضلة الصعبة للوعي (Hard Problem)',
        category: 'established_fact',
        statement: 'ترصد علوم الأعصاب ارتباطات دقيقة بين الدماغ والإدراك، لكنها تعجز عن تفسير كيف تتحوّل حركة إلكترونات صماء إلى «تجربة ذاتية واعية» للشعور بالألم أو اللون الأحمر.',
      },
      {
        label: 'التناقض الذاتي للطبيعانية المادية',
        category: 'philosophical_argument',
        statement: 'إذا كانت كل أفكارك وقناعاتك مجرد نتيجة حتمية لتفاعلات كيميائية عمياء لم تُصمَّم للوصول إلى الحقيقة، فلا سبب عقلياً يدعوك لتصديق رأيك في المادية نفسها!',
      },
    ],
    sections: {
      introduction:
        'من أبرز الاعتراضات المادية الحديثة القول إن «الدماغ هو العقل»، وأن **تصوير الدماغ بالرنين المغناطيسي** أثبت أن الحب والوعي والأخلاق والإيمان مجرد إشارات كهربائية وإفرازات كيميائية، وبناءً عليه تسقط فكرة **«الروح»** والمسؤولية الأخلاقية والبعث بعد الموت!',
      disputePoint:
        'هل يُثبت تأثير الدماغ المادي في التعبير العقلي أن **الوعي والذات الإنسانية** هما مجرد «مادة دماغية»، أم أن الدماغ **آلة/وسيط** يتفاعل مع حقيقة روحية واعية تتجاوز الفيزياء المحضة؟',
      strongestObjection:
        'يقول المعترض: «إصابة منطقة محددة من الدماغ تُفقد المريض الذاكرة أو اللغة أو تغيّر مزاجه! ألا يبرهن ذلك عملياً أن الذهن يُمحى تماماً بموت الدماغ ولا وجود لروح مستقلة؟»',
      historicalBackground:
        'قبل ألف عام من علوم الأعصاب الحديثة، قدّم **ابن سينا** في كتابه «الشفاء» حجة فلسفية شهيرة تُعرف بـ**«برهان الإنسان المعلّق في الفضاء»**: تخيّل إنساناً خُلق فجأةً معصوب الأعين معلقاً في الهواء دون أي إحساس بأعضائه أو وزنه أو ملامسته لأي شيء مادي؛ سيظل رغم ذلك **يعي ذاته «أنا»** وعياً مباشراً يقينياً لا يتوقف على إدراك جسده! ويشير **الإمام الغزالي** و**ابن تيمية** إلى أن **الروح** أمر إلهي متعالٍ يرتبط بالبدن في الدنيا ارتباطاً وظيفياً دون أن يفنى بفنائه.',
      assumptionsAnalysis:
        'يتفكك الاختزال المادي للوعي عبر ثلاث حجج محكمة:\n١. **المغالطة بين «الارتباط» و«التطابق»:** إذا انكسر سلك التلفاز أو تضرّرت شاشة العرض فانقطعت الصورة، هل نستنتج أن **المذيع والمحطة** داخل الصندوق وماتا بكسره؟ بالطبع لا! فالدماغ **جهاز الاستقبال والتنفيذ** في عالم المادة، وتأثّر الإدراك بعطل الدماغ لا يثبت أبداً أن الدماغ هو منتج الوعي الأول.\n٢. **المعضلة الصعبة للوعي (Qualia & Intentionality):** تستطيع معرفة كل ذرة وكل إشارة كهربائية في دماغ شخص يرى اللون الأحمر، ومع ذلك لا تستطيع أن تستنتج من حركة الإلكترونات **«الإحساس الذاتي بحمرة الأحمر»** ولا معنى «القصدية» (أن تكون الفكرة **عن شيء** كالعدل أو الرياضيات)! فالمادة الصماء تملك كتلة وموقعاً وشحنة، لكنها لا تملك «معنى» أو «قصدية».\n٣. **انهيار الثقة في العقل تحت المادية:** كما بيّن الفيلسوف التحليلي **ألفن بلانتينغا** (حجة التطور ضد الطبيعانية — EAAN)، إذا كان دماغك مجرد نتاج أعمى لتفاعلات كيميائية تسعى لـ**البقاء لا للحقيقة**، فإن قناعتك بـ«صحة الإلحاد أو المادية» تفقد أي ضمانة عقلية موضوعية، فتنسف المادية نفسها من الداخل!',
      logicalAnalysis:
        'لو كان الإنسان مجرد آلة كيميائية مبرمجة حتمياً بلا روح ولا إرادة حرة، لسقطت في اللحظة نفسها كل **معاني العدل والقانون واللوم الأخلاقي والحرية**؛ إذ كيف يُحاسَب قاتل أو يُكرَّم عالم إذا لم يكن لديه سوى مسارات ذرية حتمية لا يملك تغييرها؟ بينما تنسجم الرؤية الإسلامية التي تجمع بين **الجسد المادي والروح الحرة المكلّفة** مع **حقيقة وعينا الذاتي ومعنى المسؤولية الأخلاقية**.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿وَيَسْأَلُونَكَ عَنِ الرُّوحِ ۖ قُلِ الرُّوحُ مِنْ أَمْرِ رَبِّي وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا﴾ [الإسراء: ٨٥].\n- قوله سبحانه في التمايز بين النفس والبدن: ﴿اللَّهُ يَتَوَفَّى الْأَنفُسَ حِينَ مَوْتِهَا وَالَّتِي لَمْ تَمُتْ فِي مَنَامِهَا﴾ [الزمر: ٤٢].\n- قوله عز وجل: ﴿سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ﴾ [فصلت: ٥٣].',
      scientificHistoricalEvidence:
        'يعترف فيلسوف العقل **ديفيد تشالمرز** (*The Conscious Mind*) — وهو غير متدين — بأن مشكلة التجربة الذاتية الواعية **عصية على الاختزال الفيزيائي** ومستقلة عنه جذرياً، كما يقرّر الفيلسوف الملحد **توماس نيجل** في كتابه الشهير *Mind and Cosmos* (مطبعة جامعة أكسفورد) أن «التفسير المادي الدارويني الجديد للوعي والعقل والقيم الموضوعية يكاد يكون باطلاً بالقطع»!',
      counterObjections:
        'قد يعترض معترض: «ولكن الذكاء الاصطناعي اليوم يكتب ويجيب مثل البشر؛ ألا يثبت أن الوعي مجرد حسابات؟»\nوالجواب: فرق جوهري بين **المحاكاة الحسابية** وبين **الإدراك الواعي** (حجة «الغرفة الصينية» لجون سيرل): الحاسوب يعالج رموزاً صفرية وواحدية بسرعة فائقة دون أن **يشعر** بالألم أو **يفهم** معنى الكلمة أو **يملك** «أنا» ذاتية تعي وجودها؛ تماماً كالآلة الحاسبة التي تحل معادلة دون أن تعرف ما الأرقام!',
      conclusion:
        'لم تُلغِ علوم الأعصاب حقيقة الروح، بل أكّدت حدود التفسير الفيزيائي أمام **أوضح حقيقة نختبرها كل لحظة: وعينا الذاتي وإرادتنا الحرة**. وتظل الآية القرآنية ﴿قُلِ الرُّوحُ مِنْ أَمْرِ رَبِّي﴾ أصدق وأكثر تواضعاً واتساقاً مع الفلسفة والعلم من أحلام الاختزال المادي.',
    },
    references: [
      {
        id: 'ref-cm-1',
        title: 'Mind and Cosmos: Why the Materialist Neo-Darwinian Conception of Nature Is Almost Certainly False',
        author: 'Thomas Nagel',
        work: 'فلسفة العقل المعاصرة',
        details: 'اعتراف أكاديمي صارم من فيلسوف غير متدين بقصور المادية الاختزالية عن تفسير الوعي والعقل.',
        kind: 'secondary',
      },
      {
        id: 'ref-cm-2',
        title: 'The Conscious Mind: In Search of a Fundamental Theory',
        author: 'David J. Chalmers',
        work: 'فلسفة الوعي',
        details: 'التأسيس الأكاديمي لـ«المعضلة الصعبة للوعي» وإخفاق التفسير الفيزيائي الاختزالي.',
        kind: 'secondary',
      },
      {
        id: 'ref-cm-3',
        title: 'الشفاء (كتاب النفس — برهان الإنسان المعلّق)',
        author: 'أبو علي بن سينا (ت ٤٢٨هـ)',
        work: 'الفلسفة الإسلامية الكلاسيكية',
        details: 'البرهان الفلسفي الرائد على تمايز حقيقة النفس الواعية عن الجسد المادي.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['scientism-vs-science-limits', 'morality-without-god', 'origin-of-life-dna-information'],
    argumentTree: {
      id: 'cm-root',
      label: 'اختزال الوعي والروح في الدماغ',
      role: 'claim',
      summary: 'هل تثبت علوم الأعصاب أن الإنسان مجرد تفاعلات مادية؟',
      epistemicTag: 'philosophical_argument',
      details: 'تمييز الارتباط عن التطابق ونقد المادية الحتمية.',
      children: [
        {
          id: 'cm-r1',
          label: 'المعضلة الصعبة + الغرفة الصينية',
          role: 'response',
          summary: 'الإلكترونات لا تولّد إحساساً ذاتياً ولا فهماً حقيقياً للمعاني.',
          epistemicTag: 'established_fact',
          details: 'إقرار تشالمرز ونيجل بقصور المادية الاختزالية.',
        },
        {
          id: 'cm-r2',
          label: 'تناقض المادية مع الثقة في العقل',
          role: 'response',
          summary: 'لو كانت أفكارنا محض حتمية كيميائية لم تعد لنا ثقة في صدق المادية نفسها.',
          epistemicTag: 'philosophical_argument',
          details: 'مع سقوط المسؤولية الأخلاقية وحجة بلانتينغا (EAAN).',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-cm-1',
        claim: 'القول إن الوعي والتجربة الذاتية قابلان للاختزال الكامل في فيزياء الدماغ',
        supportingEvidence: ['ارتباط الإصابات الدماغية ونشاط العصبونات باللغة والذاكرة والمزاج'],
        counterArguments: ['الارتباط الوظيفي لا يثبت التطابق الهويّاتي (مثال جهاز الاستقبال)', 'عجز الفيزياء عن تفسير التجربة الذاتية الواعية والقصدية', 'تقويض المادية الحتمية لمصداقية العقل والمسؤولية الأخلاقية', 'نقد تشالمرز ونيجل للنظرية المادية الاختزالية'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'التفاصيل الدقيقة لكيفية تفاعل الروح مع الدماغ من الغيب المأذون بالوقوف عند حدوده.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'cm-n1', label: 'اختزال الوعي بالمادة', type: 'doubt', summary: 'العقل = الدماغ فقط.', x: 50, y: 18 },
        { id: 'cm-n2', label: 'المعضلة الصعبة', type: 'response', summary: 'الإلكترونات بلا تجربة ذاتية.', x: 20, y: 48 },
        { id: 'cm-n3', label: 'الإنسان المعلّق', type: 'response', summary: 'إدراك الذات قبل البدن.', x: 80, y: 48 },
        { id: 'cm-n4', label: 'ابن سينا', type: 'scholar', summary: 'استقلال حقيقة النفس.', x: 34, y: 78 },
        { id: 'cm-n5', label: 'تشالمرز ونيجل', type: 'scholar', summary: 'نقد الاختزالية المادية.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'cm-n1', to: 'cm-n2', relation: 'يهدمه' },
        { from: 'cm-n1', to: 'cm-n3', relation: 'يفككه' },
        { from: 'cm-n3', to: 'cm-n4', relation: 'صاغه' },
        { from: 'cm-n2', to: 'cm-n5', relation: 'قرّره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'miracles-and-laws-of-nature-golden-age',
    slug: 'miracles-and-laws-of-nature-golden-age',
    title: 'المعجزات وقوانين الطبيعة وأسطورة صراع الإسلام مع العلم التجريبي',
    subtitle: 'تفكيك حجة ديفيد هيوم ضد المعجزات، وحقيقة «السنن الإلهية»، ونهضة العلم في الحضارة الإسلامية',
    topicId: 'science-religion',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العلم والدين',
    summary:
      'يعالج المقال اعتراضين متلازمين: الأول أن المعجزات مستحيلة لأن قوانين الطبيعة مطلقة لا تتخلف، والثاني أن الدين عارض تاريخياً العلم التجريبي، مبيناً دائرية حجة ديفيد هيوم، وفهم «السنن الإلهية» عند الغزالي وابن تيمية، ودور الإسلام الحاسم في تأسيس المنهج التجريبي خلال العصر الذهبي للعلوم.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'دائرية حجة ديفيد هيوم',
        category: 'philosophical_argument',
        statement: 'القول «إن المعجزة لا تقع أبداً لأن القوانين ثابتة دائماً، فتكون كل شهادة بوقوع معجزة كاذبة حتماً» مصادرة على المطلوب (دائرية) تفترض مسبقاً ما تزعم إثباته!',
      },
      {
        label: 'شهادة تاريخ العلوم',
        category: 'established_fact',
        statement: 'إسقاط نموذج «الصراع الأوروبي» على الإسلام خطأ تاريخي؛ فقد أزهر علم البصريات والجبر والطب والفلك في بغداد والقاهرة والأندلس بدافع شرعي مباشر لا رغم الدين.',
      },
    ],
    sections: {
      introduction:
        'يُطرح ضد الأديان عموماً اعتراضان شهيران: «كيف يصدق إنسانٌ عاقل في عصر الفيزياء **معجزات** كفلق البحر وإبراء الأكمه؟» و«ألم يُحرّض الدين تاريخياً على محاربة العلماء وكبت التجربة؟». ويكشف الفحص المنهجي والتاريخي أن **كلا الاعتراضين** يقوم على إسقاط تجربة خاصة ومغالطة منطقية قديمة.',
      disputePoint:
        'هل تمنع قوانين الطبيعة خالقَ الطبيعة من إجراء خارقٍ للعادة تصديقاً لنبي؟ وهل شهدت الحضارة الإسلامية صراعاً مؤسسياً بين المسجد والمختبر كما يُروَّج؟',
      strongestObjection:
        'يقول المعترض: «قوانين الطبيعة ثابتة بالتجربة المستمرة، وما تقوله الأديان عن المعجزات ينقض هذا الثبات! وحجة ديفيد هيوم تقضي بأن احتمال كذب الراوي دائماً أكبر من احتمال خرق قانون فيزيائي!»',
      historicalBackground:
        'نشأت أطروحة **«الحرب الدائمة بين العلم والدين»** في أوروبا أواخر القرن التاسع عشر على يد كاتبين (درابر ووايت) رداً على أزمات كنسية محددة (كمحاكمة غاليليو)، وقد فنّدها مؤرخو العلم الحديثون أنفسهم حتى في السياق الأوروبي. أما في **التاريخ الإسلامي** فقد كان الوضع معكوساً تماماً: انطلقت العلوم من **حاجات العبادة والحضارة معاً** (توقيت الصلوات والقبلة أدى لتطور الفلك والمثلثات؛ والمواريث أبدعت **الجبر** مع الخوارزمي؛ وفحص الإبصار مع **ابن الهيثم** أسّس المنهج التجريبي؛ ووصية التداوي أنشأت **البيمارستانات/المستشفيات** المجانية!).',
      assumptionsAnalysis:
        'يسقط الاعتراض ضد المعجزات عند تمحيص ثلاث مغالطات:\n١. **الخلط بين «وصف العادة» و«الإلزام المستحيل»:** قوانين الطبيعة ليست «شرطياً يأمر الله بالوقوف!» بل هي **وصف رياضي لكيفية تدبير الله المعتاد للكون** (السنن الإلهية). فوجود نظام ثابت في برنامج حاسوبي لا يمنع **المبرمج نفسه** من إدخال استثناء مقصود! ولو لم تكن قوانين الطبيعة **ثابتة في الأصل** لما عُرفت **المعجزة** أصلاً بوصفها **خارقة للعادة**!\n٢. **مصادرة ديفيد هيوم على المطلوب:** يقول هيوم: «خبر المعجزة مرفوض دائماً لأن كل التجارب البشرية تثبت ثبات القوانين». وهذا **استدلال دائري**: فهو يستبعد كل شهادة بالمعجزة سلفاً كي يخلص إلى أن «لا شهادة صحيحة بالمعجزة»! (وقد أثبت عالم الإحصاء والاحتمالات **جون إيرمان** في كتابه *Hume’s Abject Failure* سقوط حجة هيوم رياضياً وفق نظرية بايز إذا وُجد فاعل قادر حكيم!).\n٣. **إسقاط التاريخ الأوروبي على الإسلام:** لم توجد في الإسلام «محاكم تفتيش ضد الفلك» ولا «صكوك غفران»؛ بل إن **الحسن بن الهيثم** — مؤسس علم البصريات الحديث — كان يصف عمله التجريبي بأنه طلب للحق وتقرب إلى الله، وكذلك **البيروني** و**ابن النفيس** الذي كان فقيهاً شافعياً ومكتشف الدورة الدموية الصغرى!',
      logicalAnalysis:
        'لا تناقض بين **إقرار الغزالي** (بإمكان خرق العادة بقدرة الله) وبين **إقرار ابن تيمية** (بوجود أسباب حقيقية أودعها الله في الكون لا تعمل استقلالاً عن مشيئته)؛ فالمتفق عليه عند أهل الإسلام أن الكون يسير بـ**«سنن إلهية» منتظمة** تتيح للعلم التجريبي الاكتشاف والتنبؤ، وفي الوقت نفسه يظل **خالق السنن قادراً** على إيقاف أثر النار أو فلق البحر متى اقتضت حكمته تأييد رسول صادق، دون أن يتعطل انتظام الكون.',
      quranHadithEvidence:
        '- قوله تعالى في انتظام السنن الإلهية: ﴿سُنَّةَ اللَّهِ الَّتِي قَدْ خَلَتْ مِن قَبْلُ ۖ وَلَن تَجِدَ لِسُنَّةِ اللَّهِ تَبْدِيلًا﴾ [الفتح: ٢٣].\n- قوله سبحانه في خرق العادة بإذن خالق السبب: ﴿قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ﴾ [الأنبياء: ٦٩].\n- قوله عز وجل في الدعوة للتجريب والتدبر: ﴿أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ﴾ [الغاشية: ١٧].\n- وفي الصحيحين قول النبي ﷺ في شأن الكسوف نافياً الخرافات ورابطاً إياه بالنظام الكوني: «إِنَّ الشَّمْسَ وَالْقَمَرَ آيَتَانِ مِنْ آيَاتِ اللَّهِ، لَا يَخْسِفَانِ لِمَوْتِ أَحَدٍ وَلَا لِحَيَاتِهِ».',
      scientificHistoricalEvidence:
        'يوثّق مؤرخ العلوم بجامعة كولومبيا **جورج صليبا** (*Islamic Science and the Making of the European Renaissance*) أن علماء الإسلام لم يكونوا مجرد «مترجمين» لنصوص اليونان، بل **نقدوا نموذج بطليموس الفلكي** وصحّحوا أخطاء **جالينوس** الطبية ووضعوا أسس **المنهج التجريبي الاستقرائي** الذي مهّد للنهضة العلمية الأوروبية، وكل ذلك في قلب حواضر المساجد والمدارس الإسلامية!',
      counterObjections:
        'قد يعترض معترض: «إذن كيف نميز بين معجزة حقيقية وبين خرافة شعبية أو خدعة؟»\nوالجواب: بالتدقيق **الإسنادي والتاريخي** والضوابط العقلية: فالمعجزات المصدَّقة في الإسلام **منقولة بالتواتر أو الأسانيد الصحيحة، وتقترن بدعوى نبوة صادقة وتحدٍّ علني أمام الخصوم، ولا تحمل أي نفع دنيوي خسيس ولا تناقض العقيدة**؛ أما الخرافات والأساطير المرسلة فيردّها أئمة النقد الحديثي قبل أي ناقد حديث.',
      conclusion:
        'تُجيز قوانين الطبيعة — باعتبارها وصفاً لسنن الخالق لا قيوداً عليه — وقوع المعجزة متى أرادها الله دليلاً لنبيّ، بينما تكشف حقيقة **العصر الذهبي الإسلامي** أن الإيمان والتفكير التجريبي سارا يداً بيد لبناء أعظم نهضة علمية في العصور الوسطى.',
    },
    references: [
      {
        id: 'ref-mh-1',
        title: 'تهافت الفلاسفة (المسألة السابعة عشرة: في السببية والعادة)',
        author: 'الإمام أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'علم الكلام والفلسفة',
        details: 'تحرير مفهوم اطراد العادة (السنن الإلهية) وإمكان خرقها معجزةً بإرادة الله.',
        kind: 'primary',
      },
      {
        id: 'ref-mh-2',
        title: 'Hume’s Abject Failure: The Argument Against Miracles',
        author: 'John Earman',
        work: 'فلسفة العلم والاحتمالات',
        details: 'تفنيد أكاديمي رياضي (وفق نظرية بايز) لدائرية حجة ديفيد هيوم ضد المعجزات.',
        kind: 'secondary',
      },
      {
        id: 'ref-mh-3',
        title: 'Islamic Science and the Making of the European Renaissance',
        author: 'George Saliba',
        work: 'تاريخ العلوم',
        details: 'توثيق الدور الإبداعي والأصلي لعلماء المسلمين في الفلك والبصريات وتأسيس النهضة العلمية.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['scientism-vs-science-limits', 'prophetic-miracles-and-biblical-prophecies', 'evolution-and-islamic-creation'],
    argumentTree: {
      id: 'mh-root',
      label: 'المعجزات وصراع الدين والعلم',
      role: 'claim',
      summary: 'هل تستحيل المعجزات علمياً؟ وهل عارض الإسلام العلم؟',
      epistemicTag: 'established_fact',
      details: 'نقد حجة هيوم وتوثيق نهضة العلوم في الحضارة الإسلامية.',
      children: [
        {
          id: 'mh-r1',
          label: 'القانون يصف عادة الخالق لا يقيّده',
          role: 'response',
          summary: 'وحجة هيوم دائرية سقطت رياضياً في نظرية بايز.',
          epistemicTag: 'philosophical_argument',
          details: 'إثبات أن خرق العادة يتطلب أصلاً كوناً منتظماً بالسنن الإلهية.',
        },
        {
          id: 'mh-r2',
          label: 'أسطورة الصراع في التاريخ الإسلامي',
          role: 'response',
          summary: 'ابن الهيثم والخوارزمي والبيروني وابن النفيس أبدعوا في ظل الإسلام.',
          epistemicTag: 'established_fact',
          details: 'توثيق جورج صليبا وتصحيح إسقاط التجربة الأوروبية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-mh-1',
        claim: 'القول إن قوانين الطبيعة تمنع وقوع المعجزات مطلقاً وإن الدين عادى العلم تاريخياً',
        supportingEvidence: ['أزمة الكنيسة الأوروبية مع بعض النظريات الفلكية وحجة هيوم الكلاسيكية'],
        counterArguments: ['دائرية حجة هيوم وتفنيدها بنظرية بايز (جون إيرمان)', 'الفرق بين قانون يصف العادة وبين مستحيل عقلي يمنع خالق القانون', 'ازدهار العلوم التجريبية والفلك والطب في الحضارة الإسلامية بدافع شرعي', 'نفي النبي ﷺ الخرافات عن الكسوف وربط الظواهر بالسنن الإلهية'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'لا يتعارض احترام المنهج التجريبي مع التصديق بالمعجزات المتواترة أو الثابتة بالنص الصحيح.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'mh-n1', label: 'المعجزات وصراع العلم', type: 'doubt', summary: 'حجة هيوم وإسقاط أوروبا.', x: 50, y: 18 },
        { id: 'mh-n2', label: 'السنن لا القيود', type: 'response', summary: 'القانون وصف لمشيئة الخالق.', x: 20, y: 48 },
        { id: 'mh-n3', label: 'ابن الهيثم والخوارزمي', type: 'source', summary: 'المنهج التجريبي في الإسلام.', x: 80, y: 48 },
        { id: 'mh-n4', label: 'الغزالي', type: 'scholar', summary: 'تحرير السببية والعادة.', x: 34, y: 78 },
        { id: 'mh-n5', label: 'جورج صليبا', type: 'scholar', summary: 'توثيق العلوم الإسلامية.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'mh-n1', to: 'mh-n2', relation: 'يفككه' },
        { from: 'mh-n1', to: 'mh-n3', relation: 'ينقضه' },
        { from: 'mh-n2', to: 'mh-n4', relation: 'أصّله' },
        { from: 'mh-n3', to: 'mh-n5', relation: 'وثّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'women-inheritance-half-share-myth',
    slug: 'women-inheritance-half-share-myth',
    title: 'شبهة الميراث: هل ترث المرأة نصف الرجل دائماً في الإسلام؟',
    subtitle: 'القراءة الرياضية لعلم الفرائض (٤ حالات مقابل أكثر من ٣٠ حالة) وميزان العدالة المالية',
    topicId: 'women-family',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 10,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم المرأة والأسرة',
    summary:
      'يفنّد المقال واحدة من أكثر الشبهات شيوعاً وتكراراً ضد تشريع الأسرة في الإسلام، مبيّناً بالأرقام الفقهية أن المرأة ترث نصف الرجل في ٤ حالات فقط، بينما تتساوى معه أو تزيد عليه أو ترث ولا يرث الرجل في أكثر من ٣٠ حالة، وأن الفارق في تلك الحالات الأربع مرتبط بعبء النفقة والمهر لا بالكرامة الإنسانية.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'حقيقة رياضية من علم الفرائض',
        category: 'established_fact',
        statement: 'من بين حالات المواريث في الفقه الإسلامي، لا ترث المرأة نصف الرجل إلا في ٤ حالات محددة (عند اتحاد الدرجة والقوة والجيل)، مقابل أكثر من ٣٠ حالة تتساوى أو تزيد فيها أو تحجب الرجل!',
      },
      {
        label: 'قاعدة العدالة لا التماثل الأعمى',
        category: 'scholarly_interpretation',
        statement: 'معيار توزيع التركة في الإسلام هو «الغُنم بالغُرم» (الارتباط بالالتزام المالي الإلزامي)، لا التفضيل الجنسي أو القيمة الإنسانية المتساوية قطعاً (النحل: ٩٧).',
      },
    ],
    sections: {
      introduction:
        'يختزل كثير من المنتقدين منظومة الميراث الإسلامية المتكاملة في عبارة واحدة مقتطعة: ﴿لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ﴾ [النساء: ١١]، ثم يبنون عليها حكماً سريعاً بأن «الإسلام يعدّ المرأة نصف إنسان»! والحقيقة أن هذا الحكم يكشف عن **جهل بعلم الفرائض وبنظام النفقة الإسلامية معاً**.',
      disputePoint:
        'هل بُنيت أنصبة الميراث في القرآن على **التمييز الطبقي بين الجنسين**، أم على **معادلة مالية دقيقة** توازن بين المواريث والواجبات المالية الإلزامية في الأسرة؟',
      strongestObjection:
        'يقول المعترض: «حتى لو سلّمنا بوجود حالات أخرى، لماذا تأخذ الأخت نصف أخيها في تركة أبيهما ولو كانت في العصر الحديث تعمل وتشارك في الإنفاق؟»',
      historicalBackground:
        'نزل تشريع المواريث في سورة النساء (٧-١٢ و١٧٦) في بيئة تاريخية كانت **تحرم المرأة تماماً من الميراث** بل تعدّها جزءاً من التركة تُورث كالمتاع! كما بقيت المرأة في كثير من التشريعات الأوروبية إلى أواخر القرن التاسع عشر محرومة من **الذمة المالية المستقلة**، بينما أقرّ الإسلام للمرأة **ذمة مالية مستقلة كاملة** وحق التملك والتجارة والميراث منذ القرن السابع الميلادي: ﴿لِلرِّجَالِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ وَلِلنِّسَاءِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ﴾ [النساء: ٧].',
      assumptionsAnalysis:
        'تنهار شبهة «نصف الرجل دائماً» عند استعراض **أربعة أمثلة حسابية ثابتة** من القرآن نفسه:\n١. **تساوي الأب والأم:** إذا ترك الميت ولداً، نصيب الأب = السُدس، ونصيب الأم = السُدس تماماً (﴿وَلِأَبَوَيْهِ لِكُلِّ وَاحِدٍ مِّنْهُمَا السُّدُسُ﴾ [النساء: ١١]).\n٢. **تساوي الإخوة والأخوات لأم:** يرث الأخ لأم مثل الأخت لأم بالتساوي التام (النساء: ١٢).\n٣. **حالات تزيد فيها المرأة على الرجل أو ترث دونه:** إذا ماتت امرأة وتركت زوجاً وأباً وأماً وابنتين، قد تحصل كل بنت على نصيب يفوق نصيب العم أو الأخ؛ وإذا مات رجل وترك **ابنةً واحدةً وزوجاً/أخاً**، فقد تأخذ البنت النصف كاملاً متقدمةً على العصبات الذكور الأبعد؛ ولو ماتت امرأة عن زوج وأب وأم وبنت، تأخذ البنت **النصف** والأب **السدس** (ثلاثة أضعاف الأب!).\n٤. **المعادلة الاقتصادية الكاملة:** لو ورث أخ وأخت مبلغ **٣٠ ألف دولار** (٢٠ للأخ و١٠ للأخت)، فالرجل **ملزم شرعاً** بدفع **المهر**، وتجهيز **المسكن**، والإنفاق الكامل على زوجته وأولاده (وربما والديه وأخته غير المتزوجة إذا احتاجت!)، بينما تحتفظ **الأخت** بعشرة آلاف دولار **صافية لها وحدها** لا تُلزم بصرف قرش واحد منها حتى لو كانت ثرية! فمَن الذي بقي له **فائض مالي حقيقي**؟ في كثير من الحالات تكون المرأة هي **الأوفر حظاً مالياً**!',
      logicalAnalysis:
        'المساواة الحقيقية العادلة ليست **التماثل الرياضي الأعمى** رغم اختلاف التكاليف! لو عيّنت شريكين فألزمت الأول بدفع إيجار الشركة ورواتب الموظفين والضرائب، وأعفيت الثاني من كل التزام، ثم أعطيتهما نفس الربح تماماً، لكان هذا **ظلماً فادحاً لا عدلاً**. فالإسلام يرفع عن المرأة **العبء المالي الإلزامي** ويمنحها **الحرية الاقتصادية الكاملة** مع ضمان نفقتها من الزوج أو الأب أو الأخ أو بيت المال.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿لِلرِّجَالِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ وَلِلنِّسَاءِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ مِمَّا قَلَّ مِنْهُ أَوْ كَثُرَ ۚ نَصِيبًا مَّفْرُوضًا﴾ [النساء: ٧].\n- قوله سبحانه في تساوي الأبوين: ﴿وَلِأَبَوَيْهِ لِكُلِّ وَاحِدٍ مِّنْهُمَا السُّدُسُ مِمَّا تَرَكَ إِن كَانَ لَهُ وَلَدٌ﴾ [النساء: ١١].\n- قوله عز وجل في تساوي القيمة الإنسانية والجزاء: ﴿مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً﴾ [النحل: ٩٧].',
      scientificHistoricalEvidence:
        'رصد الفقهاء المعاصرون المتخصصون في علم المواريث (كالدكتور **صلاح سلطان** والدكتور **محمد عمارة** والفقيه **الطاهر بن عاشور** في «التحرير والتنوير») استقصاء أكثر من **ثلاثين مسألة** مواريث ترث فيها المرأة مساوية للرجل أو أكثر منه أو ترث وهو لا يرث؛ وشدّدوا على أن **المشكلة الاجتماعية الحقيقية** في بعض المجتمعات المسلمة ليست في تشريع الإسلام، بل في **حرمان الأعراف الظالمة للمرأة من حقها الشرعي أصلاً**!',
      counterObjections:
        'قد يعترض معترض: «لكن في زماننا بعض النساء يتبرعن بالإنفاق على الأسرة؛ ألا يُلغي ذلك الحكمة؟»\nوالجواب: القوانين الكلية تُبنى على **الأصل الغالب والالتزام الإلزامي**، لا على التبرع الطوعي؛ والمرأة اليوم إن أنفقت على بيتها فهو **تطوع وفضل ومشاركة مشكورة** لا يسقط حق الزوجة في النفقة القانونية! ولو رغب الأب في حال خاصة أن يساوي أو يساعد بنته المعيلة في حياته، فقد أتاح الفقه **الوصية أو الهبة المعتدلة العادلة** وفق ضوابط الشرع.',
      conclusion:
        'لا توجد في الإسلام قاعدة اسمها «المرأة نصف الرجل في الميراث»، بل **منظومة عدل مالي وتكافل أسري متكاملة**، تحرّم التمييز في القيمة الإنسانية، وتربط النصيب بحجم الالتزام الإلزامي المفروض على كل طرف، لتضمن للمرأة الكرامة والأمان الاقتصادي.',
    },
    references: [
      {
        id: 'ref-in-1',
        title: 'التحرير والتنوير (تفسير سورة النساء: ٧-١٢)',
        author: 'الإمام محمد الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'التفسير المقاصدي',
        details: 'تحرير الحكمة الاقتصادية والاجتماعية لتفاوت الأنصبة في الحالات الأربع ومبدأ التكافل الأسري.',
        kind: 'secondary',
      },
      {
        id: 'ref-in-2',
        title: 'الجامع لأحكام القرآن (سورة النساء: ١١)',
        author: 'الإمام محمد بن أحمد القرطبي (ت ٦٧١هـ)',
        work: 'التفسير الفقهي',
        details: 'بيان نسخ عادات الجاهلية التي كانت تحرم المرأة والصغار من التركة وإثبات الذمة المالية المستقلة.',
        kind: 'primary',
      },
      {
        id: 'ref-in-3',
        title: 'ميراث المرأة وقضية المساواة',
        author: 'د. صلاح سلطان',
        work: 'الفقه المقارن والمواريث',
        details: 'إحصاء تفصيلي لأكثر من ثلاثين حالة ترث فيها المرأة مثل الرجل أو أكثر منه أو دونه.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['women-rights-sharia-context', 'women-testimony-half-man-analysis', 'qiwamah-and-nisa-34-wadribuhunna'],
    argumentTree: {
      id: 'in-root',
      label: 'شبهة «ميراث المرأة نصف الرجل دائماً»',
      role: 'claim',
      summary: 'هل تعكس الفرائض انتقاصاً للمرأة أم توازناً مع أعباء النفقة؟',
      epistemicTag: 'established_fact',
      details: 'إحصاء حالات المواريث ومبدأ الغُنم بالغُرم.',
      children: [
        {
          id: 'in-r1',
          label: '٤ حالات فقط مقابل +٣٠ حالة أخرى',
          role: 'response',
          summary: 'في حالات كثيرة تتساوى المرأة أو تزيد أو ترث وحدها دون الذكر.',
          epistemicTag: 'established_fact',
          details: 'تساوي الأبوين والإخوة لأم وزيادة البنت على الأب في مسائل مشهورة.',
        },
        {
          id: 'in-r2',
          label: 'الالتزام المالي الكامل على الرجل',
          role: 'response',
          summary: 'الرجل ملزم بالمهر والمسكن والنفقة، ومال المرأة خالص لها بلا تكليف.',
          epistemicTag: 'established_fact',
          details: 'العدالة الموازنة بين الحقوق والواجبات الإلزامية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-in-1',
        claim: 'القول إن المرأة ترث نصف الرجل في جميع الأحوال دليلاً على نقصان قيمتها',
        supportingEvidence: ['تعميم نص ﴿لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ﴾ دون قراءة بقية آيات المواريث'],
        counterArguments: ['ثبوت تساوي الأبوين والإخوة لأم بنص القرآن الكريم نفسه', 'وجود أكثر من ٣٠ حالة ترث فيها المرأة مثل الرجل أو أكثر أو بدونه', 'إلزام الرجل وحده بالمهر والمسكن والنفقة وإعفاء المرأة حتى لو كانت غنية', 'الاستقلال المالي الكامل للمرأة منذ القرن السابع الميلادي'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'تحرير حالات الميراث من الرياضيات الفقهية القطعية التي لا تحتمل الخلاف.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'in-n1', label: 'شبهة الميراث', type: 'doubt', summary: 'تعميم «نصف الرجل» على كل الحالات.', x: 50, y: 18 },
        { id: 'in-n2', label: '+٣٠ حالة مساواة وزيادة', type: 'response', summary: 'حساب الفرائض الفعلي.', x: 20, y: 48 },
        { id: 'in-n3', label: 'المهر والنفقة', type: 'response', summary: 'الذمة المالية الخالصة للمرأة.', x: 80, y: 48 },
        { id: 'in-n4', label: 'سورة النساء ٧-١٢', type: 'source', summary: 'توزيع الأنصبة بعدالة.', x: 34, y: 78 },
        { id: 'in-n5', label: 'ابن عاشور', type: 'scholar', summary: 'مقاصد التكافل الاقتصادي.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'in-n1', to: 'in-n2', relation: 'يدحضه' },
        { from: 'in-n1', to: 'in-n3', relation: 'يصحّحه' },
        { from: 'in-n2', to: 'in-n4', relation: 'ينصّ عليه' },
        { from: 'in-n3', to: 'in-n5', relation: 'حرّره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'women-testimony-half-man-analysis',
    slug: 'women-testimony-half-man-analysis',
    title: 'شبهة شهادة المرأة: هل تساوي شهادة المرأة نصف شهادة الرجل في كل القضايا؟',
    subtitle: 'التمييز الفقهي الحاسم بين «الرواية» و«الشهادة»، وبيان علة التذكير في البقرة: ٢٨٢',
    topicId: 'women-family',
    difficulty: 'متوسط',
    readingTimeMinutes: 10,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم المرأة والأسرة',
    summary:
      'يفنّد المقال الدعوى القائلة إن الإسلام جعل شهادة المرأة نصف الرجل مطلقاً بسبب نقص عقلها، موضحاً الفرق الجوهري بين «الرواية العلمية» (التي تتساوى فيها المرأة تماماً مع الرجل)، وبين «الشهادة القضائية في عقود الديون التجارية» (حيث تُستدعى الثانية للتذكير والتوثيق لا لأن كل امرأة نصف شاهد)، ومبرزاً مساواة يمين المرأة في اللعان وانفرادها في قضايا النساء.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'الفرق بين الرواية والشهادة',
        category: 'established_fact',
        statement: 'في رواية الحديث النبوي والفتوى والعلم الشرعي تتساوى المرأة الواحدة بالرجل الواحد تماماً؛ وقد روت عائشة رضي الله عنها وحدها أكثر من ٢٢٠٠ حديث دون اشتراط امرأة ثانية.',
      },
      {
        label: 'حكمة البقرة: ٢٨٢ النصية',
        category: 'established_fact',
        statement: 'علّل القرآن نفسه وجود امرأة ثانية في توثيق الديون التجارية بـ«التذكير» عند النسيان في بيئة الأسواق المالية: ﴿أَن تَضِلَّ إِحْدَاهُمَا فَتُذَكِّرَ إِحْدَاهُمَا الْأُخْرَىٰ﴾.',
      },
    ],
    sections: {
      introduction:
        'تُعدّ آية الدَّين في سورة البقرة (٢٨٢) — ﴿وَاسْتَشْهِدُوا شَهِيدَيْنِ مِن رِّجَالِكُمْ ۖ فَإِن لَّمْ يَكُونَا رَجُلَيْنِ فَرَجُلٌ وَامْرَأَتَانِ﴾ — أكثر نص يُستعمل لتصوير الإسلام بأنه ينتقص من أهلية المرأة العقلية ومصداقيتها. غير أن قراءة **بقية الآية ذاتها**، ومقارنتها ببقية أحكام القضاء والرواية في الإسلام، تقلب الصورة رأساً على عقب!',
      disputePoint:
        'هل يعني اشتراط «رجل وامرأتين» في **عقود المداينة التجارية** أن كل امرأة **نصف شاهد مطلقاً** بسبب نقصٍ جبليّ في عقلها، أم أنه إجراء احتياطي مرتبط **بطبيعة المعاملة والخبرة التجارية**؟',
      strongestObjection:
        'يقول المعترض: «في هذا العصر هناك نساء خبيرات في المحاسبة والبنوك والقانون أكثر من كثير من الرجال؛ فلماذا يظل ظاهر الآية يطلب امرأتين مكان رجل واحد في توثيق الديون؟»',
      historicalBackground:
        'أقرّ **ابن تيمية** و**ابن القيم** في «الطرق الحكمية» و**الطاهر بن عاشور** و**الشيخ محمد عبده** أن الآية الكريمة لم تُعمّم في كل الشهادات؛ فقد انحصر موردها في **كتابة الديون الآجلة والبيوع السوقية**، حيث كانت المرأة في المجتمع التاريخي غير منخرطة عادةً في صفقات الأسواق والمضاربات التجارية، ولذلك كان احتمال غيابها عن ضبط دقائق العقد أو نسيانها له أكبر من التاجر الممارس يومياً. بل إن القاضي في الفقه الإسلامي يبحث عن **تحقيق الحق واليقين** عبر كل قرينة وشاهد موثوق!',
      assumptionsAnalysis:
        'يتفكك التعميم الخاطئ بأربع حقائق شرعية قاطعة:\n١. **المرأة الثانية «مذكِّرة» لا «نصف شاهد»:** انظر لدقة الضمير المفرد في الآية: ﴿أَن تَضِلَّ إِحْدَاهُمَا **فَتُذَكِّرَ** إِحْدَاهُمَا الْأُخْرَىٰ﴾! فلم يقل القرآن «لتؤدي نصف الشهادة»، بل تشهد إحداهما وتكون الثانية **سنداً احتياطياً للتذكير** إن نَسيت الأولى تفصيلاً مالياً! وحتى لو أُتي برجلين في العقد، فالقرآن اشترط **رجلين** لا رجلاً واحداً؛ ولم يقل أحد إن الرجل الواحد «نصف إنسان»!\n٢. **في اللعان الزوجي تتساوى المرأة تماماً وتُبطل شهادة الرجل:** نصّت سورة **النور (٦-٩)** على أن الزوج إن قذف زوجته حلف **أربع شهادات**، ثم تُسقط المرأة عنه الاتهام وتُبطله بـ**أربع شهادات مثلها تماماً** — امرأة واحدة أمام رجل واحد على قدم المساواة!\n٣. **في «الرواية» ونقل الدين لا فرق بين رجل وامرأة:** نُقِل رُبع الشريعة تقريباً عبر أمهات المؤمنين والصحابيات والراويات! وقال الإمام الذهبي في «ميزان الاعتدال» شهادته التاريخية المدهشة: **«ما علمتُ من النساء من اتُّهمت بالكذب في الحديث ولا من تركوها»**!\n٤. **في قضايا النساء والولادة والرضاع:** تُقبل شهادة **امرأة واحدة منفردة** دون رجل، وتُبنى عليها أحكام النسب والمواريث والزواج!',
      logicalAnalysis:
        'أبدع **ابن القيم** في «الطرق الحكمية» (وتابعه **ابن تيمية**) حين فرّق بجرأة فقهية نادرة بين **«المقتضي لتحصيل الحق في القضاء»** وبين **«الصورة الإرشادية في توثيق الديون»**: فآية البقرة ٢٨٢ جاءت في **باب تحمل الشهادة وحفظ الحقوق** لا في باب الحكم القضائي الجامد؛ والشارع الحكيم لا يمنع القاضي من قبول شهادة امرأة عدل ضابطة إذا حصل بها اليقين، تماماً كما لا يتعارض ذلك مع كون **الشهادة في التوثيق الاحتياطي** تظل أمتن إذا حضرها شاهدان أو رجل وامرأتان ممن يرضون من الشهداء.',
      quranHadithEvidence:
        '- قوله تعالى في علة الآية ذاتها: ﴿أَن تَضِلَّ إِحْدَاهُمَا فَتُذَكِّرَ إِحْدَاهُمَا الْأُخْرَىٰ﴾ [البقرة: ٢٨٢].\n- قوله سبحانه في تساوي شهادة الزوجة مع الزوج في اللعان: ﴿وَيَدْرَأُ عَنْهَا الْعَذَابَ أَن تَشْهَدَ أَرْبَعَ شَهَادَاتٍ بِاللَّهِ ۙ إِنَّهُ لَمِنَ الْكَاذِبِينَ﴾ [النور: ٨].\n- وقبول النبي ﷺ شهادة المرأة الواحدة في الرضاع، وقبول الأمة لرواية عائشة وأم سلمة رضي الله عنهما في العقائد والأحكام.',
      scientificHistoricalEvidence:
        'أوضح **الإمام ابن تيمية** في «مجموع الفتاوى» أن المرأة في كل ما تضبطه وتباشره تقبل شهادتها وتساوي الرجل، بل إن أمهات المؤمنين — ولا سيما **عائشة رضي الله عنها** — كنّ **المُراجِع العلمي والفقهي الأعلى** لكبار الصحابة في أدق مسائل العقيدة والفقه! ويثبت هذا التراث العملي أن العقل العلمي للمرأة في الإسلام **كامل وموثوق ومُحتَكَم إليه**.',
      counterObjections:
        'قد يعترض معترض: «إذن كيف نجمع هذا مع عبارة (نقصان العقل) في حديث العيد في صحيح البخاري؟»\nوالجواب: فسّر النبي ﷺ العبارة نفسها فوراً في الحديث ذاته بسؤال واضح: «أليس شهادة المرأة مثل نصف شهادة الرجل؟»، في سياق **لطيف يوم العيد** يعود مباشرةً إلى **تحديد حكم البقرة ٢٨٢ في الشهادة المالية** لقلة اشتغال النساء وقتئذ بالأسواق، لا طعناً في ذكاء المرأة أو مكانتها؛ والدليل أنه هو نفسه كان يستشير **أم سلمة** ويأخذ برأيها يوم الحديبية!',
      conclusion:
        'لا تُعامل المرأة في الإسلام كـ«نصف شاهد» بسبب نقص في فطرتها أو عقلها؛ فالرواية الشرعية واللعان وقضايا النساء تؤكد **أهليتها الكاملة**، وآية البقرة ٢٨٢ تتعلق فقط **بتوثيق عقود الديون التجارية** لحماية الحقوق بامرأة مذكّرة عند النسيان في غير مجال خبرتها المعتادة.',
    },
    references: [
      {
        id: 'ref-wt-1',
        title: 'الطرق الحكمية في السياسة الشرعية',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'القضاء والفقه المقاصدي',
        details: 'التمييز الدقيق بين الرواية والشهادة وتفسير آية البقرة ٢٨٢ بأنها لحفظ الحقوق وتحقيق التوثيق لا لنقصان القيمة.',
        kind: 'primary',
      },
      {
        id: 'ref-wt-2',
        title: 'التحرير والتنوير (تفسير سورة البقرة: ٢٨٢)',
        author: 'الإمام محمد الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'التفسير اللغوي والمقاصدي',
        details: 'تحليل علة التذكير المرتبطة بالعرف التجاري التاريخي للأسواق لا بطبيعة المرأة العقلية.',
        kind: 'secondary',
      },
      {
        id: 'ref-wt-3',
        title: 'ميزان الاعتدال في نقد الرجال (ملاحظة الذهبي حول راويات الحديث)',
        author: 'الحافظ شمس الدين الذهبي (ت ٧٤٨هـ)',
        work: 'علم الرجال والتراجم',
        details: 'توثيق الثقة المطلقة بعدالة المرأة في الرواية وعدم وجود امرأة متهمة بالكذب في الحديث.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['women-inheritance-half-share-myth', 'controversial-hadiths-fly-woman-dog-apostasy', 'women-rights-sharia-context'],
    argumentTree: {
      id: 'wt-root',
      label: 'شبهة «شهادة المرأة نصف الرجل»',
      role: 'claim',
      summary: 'هل تجعل البقرة ٢٨٢ المرأة نصف إنسان أو قاصرة العقل؟',
      epistemicTag: 'established_fact',
      details: 'تمييز الرواية والشهادة وبيان سياق البقرة ٢٨٢ واللعان.',
      children: [
        {
          id: 'wt-r1',
          label: 'في الرواية واللعان وقضايا النساء تتساوى أو تنفرد',
          role: 'response',
          summary: 'رواية عائشة وحدها تعادل رواية أي صحابي؛ وفي اللعان ٤ أيمان مقابل ٤.',
          epistemicTag: 'established_fact',
          details: 'إثبات الأهلية العقلية والعلمية الكاملة للمرأة.',
        },
        {
          id: 'wt-r2',
          label: 'الثانية «مذكّرة» لحماية الديون التجارية',
          role: 'response',
          summary: 'النص القرآني علّل بـ«فتذكّر إحداهما الأخرى» وليس لتنصيف القيمة.',
          epistemicTag: 'scholarly_interpretation',
          details: 'تحقيق ابن تيمية وابن القيم وابن عاشور.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-wt-1',
        claim: 'القول إن الإسلام يعدّ عقل المرأة وأهليتها نصف عقل الرجل في جميع مجالات الشهادة والرواية',
        supportingEvidence: ['تعميم نص ﴿فَرَجُلٌ وَامْرَأَتَانِ﴾ في سورة البقرة ٢٨٢'],
        counterArguments: ['تعليل الآية نفسها بـ«التذكير» في عقود الديون التجارية لا نقص الإنسانية', 'المساواة الكاملة للمرأة الواحدة مع الرجل الواحد في رواية الحديث والفتوى', 'تساوي يمين الزوجة مع يمين الزوج في اللعان (النور: ٦-٩)', 'قبول شهادة امرأة واحدة في قضايا النساء والولادة والرضاع'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'التفريق بين الرواية والشهادة أصل مُجمَع عليه بين أئمة الفقه والحديث.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'wt-n1', label: 'شهادة المرأة', type: 'doubt', summary: 'تعميم البقرة ٢٨٢.', x: 50, y: 18 },
        { id: 'wt-n2', label: 'مساواة الرواية', type: 'response', summary: 'عائشة وحدها +٢٢٠٠ حديث.', x: 20, y: 48 },
        { id: 'wt-n3', label: 'علة التذكير واللعان', type: 'response', summary: 'توثيق الديون لا تنصيف الذات.', x: 80, y: 48 },
        { id: 'wt-n4', label: 'ابن القيم', type: 'scholar', summary: 'الطرق الحكمية في القضاء.', x: 34, y: 78 },
        { id: 'wt-n5', label: 'الذهبي', type: 'scholar', summary: 'أمانة راويات الحديث.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'wt-n1', to: 'wt-n2', relation: 'يُبطله' },
        { from: 'wt-n1', to: 'wt-n3', relation: 'يفككه' },
        { from: 'wt-n3', to: 'wt-n4', relation: 'حرّره' },
        { from: 'wt-n2', to: 'wt-n5', relation: 'وثّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'qiwamah-and-nisa-34-wadribuhunna',
    slug: 'qiwamah-and-nisa-34-wadribuhunna',
    title: 'شبهة القوامة وآية النساء: ٣٤ — هل يبيح الإسلام ضرب الزوجة أو إذلالها؟',
    subtitle: 'تفكيك سياق النشوز ومراحل العلاج الثلاث، وتحديد معنى «غير مبرّح» في ضوء رفض النبي ﷺ التام للعنف',
    topicId: 'women-family',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم المرأة والأسرة',
    summary:
      'يعالج المقال أشد الآيات إثارةً للجدل في خطاب المشككين — القوامة ولفظ «واضربوهن» في سورة النساء: ٣٤ — موضحاً أن القوامة تكليف حماية وإنفاق لا تسلط واستبداد، وأن الخطوات الثلاث تتعامل مع النشوز الخطير المهدد للأسرة، وأن «الضرب» مقيّد إجماعاً بعدم الإيذاء أو ترك أثر (كالسواك) مع الهدي النبوي القاطع الذي لم يضرب امرأة قط واستنكر على من يفعل ذلك.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'موقف النبي ﷺ القاطع',
        category: 'established_fact',
        statement: 'ثبت في صحيح مسلم قول عائشة رضي الله عنها: «مَا ضَرَبَ رَسُولُ اللَّهِ ﷺ شَيْئًا قَطُّ بِيَدِهِ، وَلَا امْرَأَةً، وَلَا خَادِمًا»، وذمّ من يضرب زوجته قائلاً: «ليس أولئك بخياركم».',
      },
      {
        label: 'دلالة القوامة الشرعية',
        category: 'established_fact',
        statement: 'ربط القرآن القوامة مباشرةً بالمسؤولية المالية والحماية: ﴿بِمَا أَنفَقُوا مِنْ أَمْوَالِهِمْ﴾، وليس بالاستبداد أو إلغاء الشورى والمودة والرحمة (الروم: ٢١، النساء: ١٩).',
      },
    ],
    sections: {
      introduction:
        'تتصدر آية سورة النساء (٣٤) قائمة الشبهات التي يُسوّقها الملحدون والمستشرقون لتصوير الإسلام بأنه يشرّع **«العنف الأسري»** و**«السيادة الذكورية المطلقة»**. ولا يمكن إنصاف النص القرآني دون وضعه في **منظومته الكلية**: ميثاق المودة والرحمة، والسنة النبوية التطبيقية، وتفسيرات أئمة السلف لمعنى «النشوز» والضرب الرمزي غير المؤذي.',
      disputePoint:
        'هل تعني **«القوامة»** تسلطاً واستعباداً للزوجة؟ وهل يُبيح الإسلام للزوج **إيذاء زوجته جسدياً أو نفسياً** عند الخلاف؟',
      strongestObjection:
        'يقول المعترض: «رغم كل التأويلات اللطيفة، تبقى كلمة (واضربوهن) مكتوبة في النص! فلماذا لم يَنهَ النصُّ صراحةً عن الضرب من البداية كما فعل في الخمر؟»',
      historicalBackground:
        'نزلت آية النساء (٣٤) في مجتمع عربي وجاهلي وعالمي قديم كان **يعدّ ضرب الزوجة المبرح وحبسها وإيذاءها حقاً مطلقاً للزوج** (كما في القانون الروماني وأعراف أوروبا الوسيطة حيث كان يُسمح للزوج بضرب زوجته بعصا!). فجاء الإسلام أولاً بـ**تقويض هذا التسلط**، ونقل النزاع الزوجي إلى **مسار أخلاقي متدرّج** ينتقل من الموعظة إلى الهجر، ولم يترك في نهايته إلا فعلاً **رمزياً غير مؤذٍ** كآخر حاجز لمنع انهيار البيت بالطلاق عند النشوز الفادح، ثم **رفع النبي ﷺ السقف الأخلاقي** فعدّ الترك والألفة الكريمة هما مقام الأخيار، ونبذ الضرب تماماً!',
      assumptionsAnalysis:
        'يقوم الاستدلال المشوّه على ثلاث مغالطات متعمدة:\n١. **تزييف معنى «القوامة»:** في العربية تعني القوامة **القيام على الشيء بالرعاية والحفظ والإنفاق وتحمل المسؤولية** (مثل قوّام الليل وقيم المسجد)، وهي **مسؤولية تكليف لا تشريف أو استبداد**؛ وقد نصت الآية نفسها على علّتها: ﴿وَبِمَا أَنفَقُوا مِنْ أَمْوَالِهِمْ﴾! ولو كانت القوامة إلغاءً لرأي الزوجة لما أمر القرآن الزوجين بـ**الشورى والتراضي** حتى في شؤون الفطام (البقرة: ٢٣٣).\n٢. **تعميم «النشوز» على الخلاف اليومي:** «النشوز» ليس «تأخر الطعام» أو «مخالفة الزوج في الرأي»! بل هو **التمرد السافر على ميثاق الزوجية** أو **إدخال من يكره الزوج إلى البيت (الفراش)** بما يهدد كيان الأسرة وعفتها. ولذلك جاءت الخطوات الثلاث متصاعدة: (أ) **الموعظة** بالحكمة، (ب) **الهجر في المضاجع** كفترة تهدئة عاطفية، (ج) **الضرب غير المبرّح** الذي لا يترك أثراً.\n٣. **فهم «واضربوهن» من تفسير السلف والسنة:** سُئل **عبد الله بن عباس** (ترجمان القرآن): «ما الضرب غير المبرّح؟» فأجاب: **«بالسواك ونحوه!»** (أي نقرة رمزية غير مؤذية لا تُدمي ولا تُؤلم ولا تكسر عظماً ولا تُشين الوجه — وهو محرم إجماعاً!). بل ذهب الإمام **عطاء بن أبي رباح** (تابعي فقيه) إلى **النهي عن الضرب عملياً** قائلاً: «لا يضربها ولو أمرها ونهاها فلم تطعه، ولكن يغضب عليها!». كما يختار عدد من العلماء المعاصرين (كعبد الحميد أبو سليمان وغيره) الدلالة اللغوية الثانية للفظ «اضربوهن» أي **«المباعدة أو المفارقة المؤقتة»** (كما في «ضرب في الأرض»)، مع اتفاق الجميع على **تحريم العنف والإيذاء الجسدي قطعاً**!',
      logicalAnalysis:
        'كيف يُعقل أن يقرّ الإسلام إيذاء الزوجة بينما يقول سبحانه في نفس السورة (النساء: ١٩): ﴿وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ﴾، ويصف الزواج بأنه ميثاق ﴿مَّوَدَّةً وَرَحْمَةً﴾ [الروم: ٢١]، ويجعل للمرأة **حق الخلع وطلب الفسخ للضرر**، ويوجب **القصاص/الدية** شرعاً على الزوج إذا تسبّب في أي أذى جسدي أو جرح لزوجته؟ إن أي قراءة تبيح العنف **تنسف منظومة الشريعة نفسها** وتتعارض مع **التطبيق النبوي القاطع**.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿الرِّجَالُ قَوَّامُونَ عَلَى النِّسَاءِ بِمَا فَضَّلَ اللَّهُ بَعْضَهُمْ عَلَىٰ بَعْضٍ وَبِمَا أَنفَقُوا مِنْ أَمْوَالِهِمْ﴾ [النساء: ٣٤].\n- قوله سبحانه: ﴿وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ ۚ فَإِن كَرِهْتُمُوهُنَّ فَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَيَجْعَلَ اللَّهُ فِيهِ خَيْرًا كَثِيرًا﴾ [النساء: ١٩].\n- قوله عز وجل: ﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً﴾ [الروم: ٢١].\n- وفي صحيح مسلم عن عائشة رضي الله عنها: «مَا ضَرَبَ رَسُولُ اللَّهِ ﷺ شَيْئًا قَطُّ بِيَدِهِ، وَلَا امْرَأَةً، وَلَا خَادِمًا»، وفي حجة الوداع: «فَاتَّقُوا اللَّهَ فِي النِّسَاءِ، فَإِنَّكُمْ أَخَذْتُمُوهُنَّ بِأَمَانِ اللَّهِ».',
      scientificHistoricalEvidence:
        'يُظهر فقه **المذاهب الإسلامية الأربعة** — كما وثّقه **ابن عاشور** و**د. جوناثان براون** وغيرهما — أن «الضرب المؤذي» **ممنوع ومحرم شرعاً وقضائياً** يوجب التعزير والتفريق للضرر؛ بل ذكر **ابن عاشور** أن لولي الأمر والقضاء أن يُلزم الناس بمنع الضرب أصلاً صيانةً لكرامة النساء وحمايةً للبيوت عند سوء تطبيق الناس، لأن «الأصل هو المودة والرحمة والهدي النبوي».',
      counterObjections:
        'قد يعترض معترض: «ولكن لماذا نجد في بعض البيوت المسلمة عنفاً ضد النساء؟»\nوالجواب: **سوء سلوك بعض الأشخاص لا يُحمَّل للنص الشرعي!** تماماً كما لا يُنسب العنف الأسري الموثّق بإحصائيات مرعبة في المجتمعات العلمانية إلى مبادئ حقوق الإنسان! والفيصل هو **القدوة العليا في الإسلام (محمد ﷺ)** الذي قال: «خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي» ولم يمدّ يده على امرأة قط طوال حياته.',
      conclusion:
        'القوامة مسؤولية إنفاق ورعاية وشورى لا تسلّطاً ذكورياً، والإسلام **يُحرّم العنف الأسري والإيذاء الجسدي والنفسي** تحريماً قاطعاً؛ وحين تُقرأ النساء: ٣٤ في إطار «غير المبرّح كالسواك» وهدي النبي ﷺ الرافض لضرب النساء، يسقط ادعاء شرعنة العنف بالكامل.',
    },
    references: [
      {
        id: 'ref-qi-1',
        title: 'صحيح مسلم (كتاب الفضائل — مباعدته ﷺ عن الضرب، وخطبة الوداع)',
        author: 'الإمام مسلم بن الحجاج (ت ٢٦١هـ)',
        work: 'السنة الصحيحة',
        details: 'شهادة عائشة رضي الله عنها القاطعة بأن النبي ﷺ لم يضرب امرأة ولا خادماً قط، والوصية بالنساء.',
        kind: 'primary',
      },
      {
        id: 'ref-qi-2',
        title: 'التحرير والتنوير (تفسير سورة النساء: ٣٤)',
        author: 'الإمام محمد الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'التفسير المقاصدي',
        details: 'تحرير معنى القوامة والنشوز وتقييد الضرب بمنع الأذى وجواز منع القضاء له لحماية الأسرة.',
        kind: 'secondary',
      },
      {
        id: 'ref-qi-3',
        title: 'جامع البيان عن تأويل آي القرآن (تفسير ابن عباس وعطاء لآية النساء: ٣٤)',
        author: 'الإمام محمد بن جرير الطبري (ت ٣١٠هـ)',
        work: 'التفسير بالمأثور',
        details: 'تفسير «غير مبرح» بالسواك ونحوه، ونهي الإمام عطاء بن أبي رباح عن الضرب عملياً.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['divorce-and-khul-rights-in-islam', 'polygamy-islam-justice-and-rationale', 'women-rights-sharia-context'],
    argumentTree: {
      id: 'qi-root',
      label: 'القوامة وآية النساء: ٣٤',
      role: 'claim',
      summary: 'هل يشرّع الإسلام ضرب الزوجة أو التسلّط عليها؟',
      epistemicTag: 'established_fact',
      details: 'تحرير معنى القوامة وتقييد الضرب بالسنة وتفسير السلف.',
      children: [
        {
          id: 'qi-r1',
          label: 'القدوة النبوية: لم يضرب امرأة قط',
          role: 'response',
          summary: 'صحيح مسلم + «ليس أولئك بخياركم» + «خيركم خيركم لأهله».',
          epistemicTag: 'established_fact',
          details: 'إسقاط أي تبرير للعنف الأسري أو الأذى الجسدي والنفسي.',
        },
        {
          id: 'qi-r2',
          label: 'تدرّج العلاج وتفسير «غير مبرّح» بالسواك',
          role: 'response',
          summary: 'مع مذهب عطاء في النهي العملي، والقوامة مسؤولية إنفاق ورعاية لا استبداد.',
          epistemicTag: 'scholarly_interpretation',
          details: 'تفسير ابن عباس في الطبري وتحرير ابن عاشور.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-qi-1',
        claim: 'القول إن آية النساء: ٣٤ تمنح الزوج ترخيصاً مفتوحاً لتعنيف زوجته جسدياً',
        supportingEvidence: ['اقتطاع لفظ «واضربوهن» عن سياق النشوز والتدرّج والسنة النبوية'],
        counterArguments: ['عدم ضرب النبي ﷺ لأي امرأة طوال حياته (صحيح مسلم)', 'تفسير ابن عباس للضرب غير المبرّح بالسواك الذي لا يؤلم ولا يترك أثراً', 'نهي عطاء بن أبي رباح عنه وتجريم الفقهاء لأي إيذاء وإيجابه للتفريق والقصاص', 'ربط القرآن الزواج بالمودة والرحمة والمعاشرة بالمعروف'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'تحريم العنف والأذى الجسدي والنفسي مُجمَع عليه في الفقه الإسلامي.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'qi-n1', label: 'النساء: ٣٤ والضرب', type: 'doubt', summary: 'دعوى شرعنة العنف الأسري.', x: 50, y: 18 },
        { id: 'qi-n2', label: 'لم يضرب امرأة قط', type: 'response', summary: 'السنة القاطعة في صحيح مسلم.', x: 20, y: 48 },
        { id: 'qi-n3', label: 'تدرج العلاج والسواك', type: 'response', summary: 'النشوز الخطير لا الخلاف اليومي.', x: 80, y: 48 },
        { id: 'qi-n4', label: 'ابن عباس وعطاء', type: 'scholar', summary: 'منع الأذى وتقييد اللفظ.', x: 34, y: 78 },
        { id: 'qi-n5', label: 'ابن عاشور', type: 'scholar', summary: 'القوامة تكليف وحماية للأسرة.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'qi-n1', to: 'qi-n2', relation: 'يضبطه' },
        { from: 'qi-n1', to: 'qi-n3', relation: 'يفسّره' },
        { from: 'qi-n3', to: 'qi-n4', relation: 'نقله' },
        { from: 'qi-n2', to: 'qi-n5', relation: 'حرّره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'polygamy-islam-justice-and-rationale',
    slug: 'polygamy-islam-justice-and-rationale',
    title: 'شبهة تعدد الزوجات: هل يُهين الإسلام المرأة بإباحة التعدد للرجل فقط؟',
    subtitle: 'تقييد التعدد المفتوح، واشتراط العدل الصارم، وحق الزوجة في اشتراط عدم التعدد في العقد',
    topicId: 'women-family',
    difficulty: 'متوسط',
    readingTimeMinutes: 10,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم المرأة والأسرة',
    summary:
      'يناقش المقال اعتراض التعدد في الإسلام مقارنة بالمنع القانوني الصوري في الغرب، مبيّناً أن الإسلام لم يبتدع التعدد بل قيّده بأربع واشترط العدل وإلا فالاكتفاء بواحدة، مع عرض أسباب عدم جواز تعدد الأزواج للمرأة (حفظ الأنساب) وحق المرأة الشرعي في اشتراط عدم التعدد في عقد زواجها.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'التقييد لا الابتداع',
        category: 'established_fact',
        statement: 'كان التعدد مطلقاً بلا حدّ عند العرب وفي العهد القديم (داود وسليمان ويعقوب)، فجاء الإسلام ليحصره بحدّ أقصى (أربع) ويعلّقه بشرط العدل: ﴿فَإِنْ خِفْتُمْ أَلَّا تَعْدِلُوا فَوَاحِدَةً﴾.',
      },
      {
        label: 'ضمانة العقد للزوجة',
        category: 'scholarly_interpretation',
        statement: 'يجوز للمرأة شرعاً (وفق مذهب الحنابلة وقوانين أسرة إسلامية معتمدة) أن تشترط على زوجها في عقد الزواج ألا يتزوج عليها، ويلزم الزوج الوفاء بهذا الشرط أو يثبت لها حق الفسخ.',
      },
    ],
    sections: {
      introduction:
        'يُعدّ تعدد الزوجات من أكثر القضايا حساسية في الحوار المعاصر؛ إذ يرى البعض أنه «ازدواجية معايير» تتيح للرجل أربع زوجات وتحرم المرأة من مثل ذلك. ويحتاج الإنصاف إلى **فحص النص القرآني كاملاً، والمقارنة بالتاريخ والأديان، وتقييم البديل الواقعي للعلاقات خارج الزواج**.',
      disputePoint:
        'هل تعدد الزوجات في الإسلام **فرض أو تشجيع مفتوح**، أم **رخصة استثنائية مقيّدة بالعدل والقدرة** لحماية الأرامل والأيتام وصيانة المجتمع من العلاقات غير المشروعة؟',
      strongestObjection:
        'يقول المعترض: «في المجتمعات الحديثة ينص القانون على زوجة واحدة فقط، فكيف يحفظ الإسلام كرامة المرأة وهو يسمح لزوجها أن يتزوج عليها؟»',
      historicalBackground:
        'قبل الإسلام، كان الرجل في الجزيرة العربية وفي الإمبراطوريات الكبرى وفي **الكتاب المقدس نفسه** (إبراهيم، يعقوب، داود، سليمان في الأسفار العبرية) يتزوج **عشرات النساء بلا حدّ أو ضمانة عدل**. فنزلت آية النساء (٣) عقب **غزوة أُحد** التي استُشهد فيها سبعون من الصحابة وخُلّفت وراءهم **أرامل وأيتام كُثر**، فقيّدت التعدد المفتوح بأربع مع الإنذار الحاسم: ﴿فَإِنْ خِفْتُمْ أَلَّا تَعْدِلُوا فَوَاحِدَةً﴾ — مما يعني أن **الزواج بواحدة هو الأصل والأسلم**.',
      assumptionsAnalysis:
        'يُفكَّك اعتراض «الازدواجية» من ثلاث زوايا متكاملة:\n١. **حقيقة البديل الواقعي:** القوانين العلمانية التي تمنع التعدد الرسمي **لا تمنع الخيانة ولا تعدد العشيقات**! والفرق الأخلاقي الصارم هو أن **العشيقة السرية** لا تملك عقداً ولا نفقة ولا ميراثاً ولا نسباً لأولادها ولا كرامةً علنية، بينما **تعدد الزوجات الشرعي** يلزم الرجل **بالعلانية والعقد والنسب والمهر والنفقة المتساوية والميراث** وحماية المرأة من الاستغلال!\n٢. **لماذا لا يُباح تعدد الأزواج للمرأة؟** يرجع ذلك إلى **فطرة الحياة البيولوجية وحفظ الأنساب**؛ فإذا حملت امرأة متزوجة بأربعة رجال في وقت واحد، **استحال طبيعياً وفطرياً معرفة الأب الحقيقي للطفل** دون تحاليل، ما يُدمّر حقوق النفقة والنسب والإرث ويمزّق استقرار الأسرة والطفولة؛ بينما يُعرَف أب كل مولود بيقين في تعدد الزوجات.\n٣. **المرأة تملك الموافقة والاشتراط:** لا يُجبر الإسلام فتاة على قبول أن تكون زوجة ثانية، بل لها **كامل الحق في الرفض**؛ بل يثبت لها في الفقه (كالمذهب الحنبلي) **حق اشتراط عدم الزواج عليها داخل عقد النكاح**!',
      logicalAnalysis:
        'لو أُتيح **إغلاق باب التعدد إطلاقاً** بقانون جامد، فماذا يفعل المجتمع في حالات **عقم الزوجة أو مرضها المزمن** أو **فائض النساء بعد الحروب الكبرى**؟ الخياران حينها إما **طلاق الزوجة الأولى المريضة وتشريدها** أو **التوجه للعلاقات السرية المحرمة**! فيأتي التعدد المقيّد **كمخرج رحيم واقعي** يُبقي الزوجة الأولى معززةً في بيتها ونفقتها دون طرد، ويكفل أرملةً أو امرأةً ترغب في أسرة شريفة.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿فَإِنْ خِفْتُمْ أَلَّا تَعْدِلُوا فَوَاحِدَةً﴾ [النساء: ٣].\n- قوله سبحانه محذّراً من صعوبة العدل القلبي: ﴿وَلَنْ تَسْتَطِيعُوا أَنْ تَعْدِلُوا بَيْنَ النِّسَاءِ وَلَوْ حَرَصْتُمْ ۖ فَلَا تَمِيلُوا كُلَّ الْمَيْلِ﴾ [النساء: ١٢٩].\n- وفي صحيح البخاري: «أَحَقُّ الشُّرُوطِ أَنْ تُوفُوا بِهِ مَا اسْتَحْلَلْتُمْ بِهِ الْفُرُوجَ»، وفي سنن أبي داود والترمذي الوعيد الشديد لمن مال إلى إحدى زوجتيه وجاء يوم القيامة «وشِقُّه مائل»!',
      scientificHistoricalEvidence:
        'يُظهر الواقع الاجتماعي العالمي أن التعدد **ممارسة نادرة للغاية** حتى داخل معظم الدول الإسلامية التي تبيحه (غالباً أقل من ١-٣٪ في كثير من البلدان العربية)، ما يبرهن أن **الاكتفاء بواحدة هو الأصل الاجتماعي والفطري**، وأن الرخصة تبقى **صمّام أمان استثنائياً** مشروطاً بالعدل والقدرة.',
      counterObjections:
        'قد يعترض معترض: «لكن بعض الرجال يسيئون استخدام التعدد فيتزوجون لشهوة ويهملون أسرهم الأولى!»\nوالجواب: هذا **انتهاك صريح للشرط القرآني (العدل)** يستوجب **المؤاخذة الشرعية والقضائية وحق الزوجة المتضررة في التفريق/الخلع**؛ فإساءة استعمال دواءٍ ضروري في حالات استثنائية لا تعني إعدام الدواء وإغلاق الصيدلية!',
      conclusion:
        'الإسلام لم يفرض التعدد بل **قيّده من الإطلاق إلى أربع واشترط العدل وإلا فواحدة**، ومنح المرأة حق القبول والرفض بل **واشتراط عدم التعدد في العقد**. وهو بذلك يعالج تعقيدات الواقع الإنساني برحمة وشفافية، بعيداً عن نفاق العلاقات السرية المحرمة.',
    },
    references: [
      {
        id: 'ref-pl-1',
        title: 'تفسير القرآن العظيم (سورة النساء: ٣ و١٢٩)',
        author: 'الحافظ إسماعيل بن كثير (ت ٧٧٤هـ)',
        work: 'التفسير بالمأثور',
        details: 'بيان سبب النزول في الأيتام والأرامل وشرط العدل في النفقة والمعاشرة والمبيت.',
        kind: 'primary',
      },
      {
        id: 'ref-pl-2',
        title: 'المغني (كتاب النكاح — اشتراط عدم الزواج عليها)',
        author: 'الإمام موفق الدين بن قدامة المقدسي (ت ٦٢٠هـ)',
        work: 'الفقه الحنبلي المقارن',
        details: 'إثبات صحة شرط الزوجة ألا يتزوج زوجها عليها استدلالاً بحديث «أحق الشروط أن توفوا به».',
        kind: 'primary',
      },
      {
        id: 'ref-pl-3',
        title: 'التحرير والتنوير (مقاصد تقييد التعدد)',
        author: 'الإمام محمد الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'التفسير المقاصدي',
        details: 'تحليل القواعد الاجتماعية والتشريعية لإباحة التعدد كرخصة مقيدة بالعدل.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['prophet-polygamy-and-zaynab-marriage', 'divorce-and-khul-rights-in-islam', 'qiwamah-and-nisa-34-wadribuhunna'],
    argumentTree: {
      id: 'pl-root',
      label: 'شبهة تعدد الزوجات',
      role: 'claim',
      summary: 'هل التعدد امتياز ذكوري أم رخصة مقيّدة بالعدل؟',
      epistemicTag: 'scholarly_interpretation',
      details: 'مراجعة التقييد بواحدة عند خوف الجور وضمانة اشتراط المرأة.',
      children: [
        {
          id: 'pl-r1',
          label: 'قيّد التعدد المفتوح وأمر بواحدة عند الخوف',
          role: 'response',
          summary: 'رخصة لحماية الأرامل والمرضى بدلاً من الطلاق أو الخيانة السرية.',
          epistemicTag: 'established_fact',
          details: 'سياق النساء ٣ عقب أُحد ووعيد الميل في النساء ١٢٩.',
        },
        {
          id: 'pl-r2',
          label: 'حفظ النسب + حق الاشتراط في العقد',
          role: 'response',
          summary: 'تعدد الأزواج يضيع الأنساب، وللمرأة اشتراط عدم التعدد عقدياً.',
          epistemicTag: 'established_fact',
          details: 'مذهب الحنابلة وحديث البخاري «أحق الشروط».',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-pl-1',
        claim: 'القول إن الإسلام فرض التعدد المفتوح بلا قيود وألزم المرأة بقبوله قسراً',
        supportingEvidence: ['وجود إباحة التعدد للرجل فقط دون المرأة'],
        counterArguments: ['حصر التعدد الجاهلي والتوراتي المفتوح بأربع مع اشتراط العدل وإلا فواحدة', 'حفظ الأنساب ومصالح الطفولة كسبب يمنع تعدد الأزواج بيولوجياً', 'حق المرأة الكامل في الرفض بل واشتراط عدم التعدد في عقد الزواج', 'وقوع العلاقات السرية غير المسؤولة كبديل في المجتمعات المانعة للتعدد'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'الأصل الاجتماعي في الإسلام هو الزوجة الواحدة، والتعدد رخصة مقيّدة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'pl-n1', label: 'تعدد الزوجات', type: 'doubt', summary: 'دعوى الازدواجية وإهانة المرأة.', x: 50, y: 18 },
        { id: 'pl-n2', label: 'العدل وإلا فواحدة', type: 'response', summary: 'تقييد النساء ٣ لا الإباحة المطلقة.', x: 20, y: 48 },
        { id: 'pl-n3', label: 'اشتراط عدم التعدد', type: 'response', summary: 'ضمانة عقدية لصالح الزوجة.', x: 80, y: 48 },
        { id: 'pl-n4', label: 'ابن قدامة', type: 'scholar', summary: 'صحة شروط النكاح في المغني.', x: 34, y: 78 },
        { id: 'pl-n5', label: 'النساء: ٣ و١٢٩', type: 'source', summary: 'الأصل الواحدة وحرمة الجور.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'pl-n1', to: 'pl-n2', relation: 'يقيّده' },
        { from: 'pl-n1', to: 'pl-n3', relation: 'ينظّمه' },
        { from: 'pl-n3', to: 'pl-n4', relation: 'أصّله' },
        { from: 'pl-n2', to: 'pl-n5', relation: 'ينصّ عليه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'divorce-and-khul-rights-in-islam',
    slug: 'divorce-and-khul-rights-in-islam',
    title: 'شبهة الطلاق والخلع: هل يملك الرجل وحده إنهاء الزواج وتُترك المرأة أسيرةً له؟',
    subtitle: 'استعراض مسارات المرأة الأربعة لإنهاء الزواج وحكمة التكلفة المالية للطلاق على الزوج',
    topicId: 'women-family',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 10,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم المرأة والأسرة',
    summary:
      'يفنّد المقال الاعتراض القائل إن المرأة المسلمة محرومة من إنهاء زواج فاشل، مبرزاً أربع آليات شرعية كاملة بيد المرأة (الخلع، والفسخ القضائي للضرر، وطلاق التفويض/العصمة المشروطة، والمبارأة)، كما يشرح لماذا رتّب الإسلام على الطلاق الرجالي تبعات مالية ومراحل عدة صارمة تحمي الأسرة من التسرع.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'سابقة نبوية في الخلع',
        category: 'established_fact',
        statement: 'في صحيح البخاري، جاءت امرأة ثابت بن قيس إلى النبي ﷺ لم تشكُ من خُلقه ولا دينه لكنها كرهت استمرار الزواج، ففارقها النبي ﷺ فوراً بمجرد ردّ الحديقة (المهر) دون تعسّف!',
      },
      {
        label: 'أربعة مسارات قانونية للمرأة',
        category: 'established_fact',
        statement: 'تملك المرأة في الفقه الإسلامي أربع طرق لإنهاء الزواج: الخلع، والتفريق القضائي للضرر/الغياب/عدم الإنفاق، والطلاق المفوَّض المشروط في العقد، والمخالعة الرضائية.',
      },
    ],
    sections: {
      introduction:
        'يُشاع في الخطاب الإعلامي أن الإسلام منح الرجل سيفاً مسلّطاً اسمه «الطلاق الشفهي» بينما قيّد المرأة في قفص زوجي لا مخرج منه! وتكشف مراجعة **القرآن والسنة الصحيحة والمذاهب الفقهية** أن هذه الصورة **مقلوبة ومجتزأة**، وأن الشريعة أعطت المرأة مخارج رحيمة وعادلة تفوّقت بقرون على قوانين أوروبا التي ظلّت تحرّم الطلاق كلياً حتى العصر الحديث.',
      disputePoint:
        'هل صحيح أن المرأة لا تملك إنهاء الزواج عند استحالة العشرة أو وقوع الضرر؟ وما الحكمة من جعل الطلاق الأول بيد الزوج مع فرض قيود وتكاليف مالية عليه؟',
      strongestObjection:
        'يقول المعترض: «رغم وجود الخلع، لا يزال الرجل يستطيع التطليق فوراً بلسانه، بينما تضطر المرأة غالباً لإرجاع المهر أو الذهاب إلى القاضي!»',
      historicalBackground:
        'يستحضر التاريخ الإسلامي كيف كان **إنهاء الزواج محرماً أو بالغ العسر في الكنيسة الأوروبية** (حتى اضطُرّ ملوك أوروبا كهنري الثامن لتغيير المذهب للطلاق!)، بينما أرسى الإسلام منذ القرن السابع **حق إنهاء الزواج بالمعروف لكلا الطرفين**؛ ومن أشهر الوقائع في صحيح البخاري قصة **جميلة بنت عبد الله (أو حبيبة بنت سهل)** زوجة **ثابت بن قيس** التي قالت للنبي ﷺ بصراحة راقية: «يا رسول الله، ما أعتبُ عليه في خُلُق ولا دين، ولكن أكره الكفر في الإسلام»، فسألها: «أتردّين عليه حديقته؟» قالت: نعم. فأمره النبي ﷺ فوراً: «اقبل الحديقة وطلّقها تطليقةً»!',
      assumptionsAnalysis:
        'تملك المرأة المسلمة **أربعة مخارج فقهية** متكاملة لإنهاء الزواج:\n١. **الخلع (البقرة: ٢٢٩ وصحيح البخاري):** إذا لم تعد المرأة ترغب في استمرار الزواج ولو لغير ضرر أو إهانة، يحق لها الخلع بإرجاع المهر (أو ما تتفقان عليه)؛ بل إن بعض المذاهب وقوانين الأسرة الحديثة تجيز للقاضي إيقاع الخلع دون موافقة الزوج المتعنّت!\n٢. **الفسخ والتفريق القضائي للضرر (دون ردّ المهر!):** إذا وقع **إيذاء أو سبّ أو هجر أو غياب طويل أو عدم إنفاق**، يفرّق القاضي بينهما فوراً **مع احتفاظ المرأة بكامل مهرها وحقوقها المالية** (المذهب المالكي وقوانين الأحوال الشخصية المعتمدة).\n٣. **الطلاق المفوَّض / «العصمة في يدها»:** يجيز جمهور الفقهاء للمرأة أن تشترط في عقد الزواج تفويض حق الطلاق لنفسها متى شاءت أو عند وقوع شروط محددة.\n٤. **المبارأة (التفاهم الرضائي):** إنهاء الزواج باتفاق وتراضٍ كامل وصون للعشرة والحقوق.',
      logicalAnalysis:
        'لماذا جُعل الطلاق الأصلي بيد الزوج؟ ليس استعلاءً! بل **لأن الرجل هو الذي يتحمّل العبء المالي الكامل للزواج والطلاق**: فقد دفع المهر المقدّم، ويلزم بدفع **المؤخّر كاملاً، ونفقة العدة والسكن، ونفقة الأولاد، ومتعة الطلاق**! فيشكّل هذا **كابحاً اقتصادياً قوياً** يمنعه من العبث ببيت الزوجية أو هدمه لحظة غضب! كما شرع القرآن **ثلاثة أشهر عِدّة في بيت الزوجية** ليهدأ الغضب ويعود الوفاق، ونهت السنة عن إيقاع الثلاث دفعة واحدة، وجعل الطلاق آخر الحلول تحت مظلة: ﴿فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ﴾.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ﴾ [البقرة: ٢٢٨].\n- قوله سبحانه في إقرار الخلع: ﴿فَلَا جُنَاحَ عَلَيْهِمَا فِيمَا افْتَدَتْ بِهِ﴾ [البقرة: ٢٢٩].\n- قوله عز وجل في صون كرامة المطلقة: ﴿فَأَمْسِكُوهُنَّ بِمَعْرُوفٍ أَوْ فَارِقُوهُنَّ بِمَعْرُوفٍ﴾ [الطلاق: ٢].\n- وفي صحيح البخاري قصة الخلع: «اقْبَلِ الْحَدِيقَةَ وَطَلِّقْهَا تَطْلِيقَةً».',
      scientificHistoricalEvidence:
        'تكشف **سجلات المحاكم الشرعية التاريخية** في دمشق والقاهرة وإسطنبول والقدس (كما وثّقت المؤرخة الأمريكية **جوديث تاكر / Judith Tucker** وغيرها من مؤرخي القانون الاجتماعي العثماني) أن **النساء كنّ يرفعن قضايا الخلع والتفريق والنفقة بانتظام ويكسبن الغالبية العظمى منها!** ما يدحض تماماً أسطورة المرأة المسلمة «المغلوبة على أمرها» في القانون الإسلامي.',
      counterObjections:
        'قد يعترض معترض: «ولكن في الخلع تعيد المرأة المهر، بينما لا يسترده الرجل حين يطلّق!»\nوالجواب: في تمام العدل! **مَن بادر بفسخ العقد من غير سبب ضرر يتحمّل الكلفة المالية**: إن بادر الرجل **خسر المهر المؤجّل والمقدّم ودفع النفقة والمتعة**، وإن بادرت المرأة لغير ضرر **أعادت المهر فقط ليتسنى للرجل بناء زواج جديد**؛ أما إن كان الطلاق **بسبب ضرر الرجل أو ظلمه** فتأخذ المرأة **كامل حقوقها ولا تدفع قرشاً واحداً**!',
      conclusion:
        'التوازن التشريعي للطلاق والخلع في الإسلام يجمع بين **الاستقرار الأسري** و**صون حرية المرأة وكرامتها**؛ فلا يُلزم أحد بالعيش في زواج فاشل، ولا يُهدم البيت بنزوة غضب، بل يحفظ القرآن للطرفين حقوقهما المادية والمعنوية في الإمساك والتسريح معاً.',
    },
    references: [
      {
        id: 'ref-dv-1',
        title: 'صحيح البخاري (كتاب الطلاق — باب الخلع)',
        author: 'الإمام محمد بن إسماعيل البخاري (ت ٢٥٦هـ)',
        work: 'السنة الصحيحة',
        details: 'الواقعة التأسيسية لحق المرأة في الخلع دون وجود ضرر أو إساءة دينية من الزوج.',
        kind: 'primary',
      },
      {
        id: 'ref-dv-2',
        title: 'بداية المجتهد ونهاية المقتصد (كتاب الطلاق والخلع)',
        author: 'الإمام أبو الوليد بن رشد (ت ٥٩٥هـ)',
        work: 'الفقه المقارن',
        details: 'عرض منصف لأدلة الخلع والتفريق للضرر في المذاهب الإسلامية.',
        kind: 'primary',
      },
      {
        id: 'ref-dv-3',
        title: 'In the House of the Law: Gender and Islamic Law in Ottoman Syria and Palestine',
        author: 'Judith E. Tucker',
        work: 'التاريخ القانوني والاجتماعي',
        details: 'دراسة أكاديمية لسجلات المحاكم الشرعية توثق حماية القضاء لحقوق النساء في الخلع والنفقة والتفريق.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['qiwamah-and-nisa-34-wadribuhunna', 'polygamy-islam-justice-and-rationale', 'women-rights-sharia-context'],
    argumentTree: {
      id: 'dv-root',
      label: 'الطلاق والخلع وحقوق المرأة',
      role: 'claim',
      summary: 'هل يحتكر الرجل إنهاء الزواج وتُحرم المرأة من الفراق؟',
      epistemicTag: 'established_fact',
      details: 'أربع آليات للمرأة مع تفسير التوازن المالي للطلاق.',
      children: [
        {
          id: 'dv-r1',
          label: '٤ مخارج شرعية كاملة للمرأة',
          role: 'response',
          summary: 'الخلع، والفسخ للضرر مع كامل حقوقها، والعصمة المفوضة، والمبارأة.',
          epistemicTag: 'established_fact',
          details: 'قصة خلع زوجة ثابت بن قيس في صحيح البخاري.',
        },
        {
          id: 'dv-r2',
          label: 'عدالة الكلفة المالية لمن يفسخ العقد',
          role: 'response',
          summary: 'الزوج يدفع المؤخر والنفقة والمتعة، والمختلعة لغير ضرر ترد المهر فقط.',
          epistemicTag: 'scholarly_interpretation',
          details: 'تحفظ الاستقرار الأسري وتمنع التعسف من الطرفين.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-dv-1',
        claim: 'القول إن الإسلام يسلب المرأة أي حق قانوني في إنهاء زواج فاشل أو مؤذٍ',
        supportingEvidence: ['جعل إيقاع الطلاق الأصلي بيد الزوج'],
        counterArguments: ['ثبوت حق الخلع في القرآن وصحيح البخاري حتى لغير ضرر', 'حق الفسخ القضائي للضرر أو عدم الإنفاق مع كامل الحقوق المالية', 'جواز تفويض العصمة والاشتراط في عقد النكاح', 'شهادة سجلات المحاكم الشرعية بكسب النساء لقضاياهن'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'من أسبق الأنظمة القانونية في التاريخ إلى تقنين الطلاق والخلع العادلين.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'dv-n1', label: 'شبهة الطلاق', type: 'doubt', summary: 'دعوى احتكار الفراق للرجل.', x: 50, y: 18 },
        { id: 'dv-n2', label: 'الخلع النبوي', type: 'response', summary: 'ثابت بن قيس وصحيح البخاري.', x: 20, y: 48 },
        { id: 'dv-n3', label: 'الفسخ للضرر', type: 'response', summary: 'احتفاظ المرأة بكامل مهرها.', x: 80, y: 48 },
        { id: 'dv-n4', label: 'ابن رشد', type: 'scholar', summary: 'الفقه المقارن في الخلع.', x: 34, y: 78 },
        { id: 'dv-n5', label: 'جوديث تاكر', type: 'source', summary: 'سجلات المحاكم الشرعية.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'dv-n1', to: 'dv-n2', relation: 'ينقضه' },
        { from: 'dv-n1', to: 'dv-n3', relation: 'يفنّده' },
        { from: 'dv-n2', to: 'dv-n4', relation: 'حرّره' },
        { from: 'dv-n3', to: 'dv-n5', relation: 'وثّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'hijab-modesty-and-female-dignity',
    slug: 'hijab-modesty-and-female-dignity',
    title: 'شبهة الحجاب والستر: هل يقيّد الإسلام حرية المرأة ويختزلها في جسدها؟',
    subtitle: 'أولوية غضّ البصر للرجال، والتحرر من التشييء التسويقي، وشهادة التاريخ لحضور العالمات المسلمات',
    topicId: 'women-family',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 10,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم المرأة والأسرة',
    summary:
      'يعالج المقال الاعتراض العلماني القائل إن الحجاب يقمع المرأة ويلومها على شهوة الرجل ويُخرجها من الفضاء العام، مبيّناً أن القرآن خاطب الرجال أولاً بغضّ البصر قبل أمر النساء بالستر، وأن الحجاب يحرر المرأة من معايير التشييء والاستهلاك التجاري، وموثقاً الحضور العلمي والاجتماعي الباهر للنساء المحجبات عبر التاريخ الإسلامي.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'بدء الخطاب القرآني بالرجال أولاً',
        category: 'established_fact',
        statement: 'في سورة النور (٣٠-٣١)، يوجّه الله أمر غض البصر والعفة للرجال أولاً في الآية ٣٠، ثم يخاطب النساء بالستر وغض البصر في الآية ٣١ — فالمسؤولية مشتركة متبادلة.',
      },
      {
        label: 'الحجاب لم يمنع الريادة الحضارية',
        category: 'established_fact',
        statement: 'وثّقت كتب التراجم (كالذهبي وابن حجر) آلاف العالمات والراويات والقائدات والمحسنات المحجبات، مثل أم المؤمنين عائشة وفاطمة الفهرية والشفا بنت عبد الله.',
      },
    ],
    sections: {
      introduction:
        'يُقدّم الخطاب المعاصر أحياناً صورة نمطية مختزلة للحجاب الإسلامي باعتباره «أداة قمع ذكوري» تُلزم المرأة بالتواري كي لا يستثار الرجل! بينما تنقلب هذه المعادلة تماماً عند النظر في **مقاصد الستر الإسلامية** ومقارنتها بثقافة **تسليع جسد المرأة في الإعلانات والسوق الاستهلاكية** اليوم.',
      disputePoint:
        'هل الحجاب والحياء الشرعي **انتقاص من حرية المرأة وكرامتها** وحجب لعقلها، أم **حماية وصون لخصوصيتها** وإعلاء لعقلها وشخصيتها فوق التقييم الجسدي؟',
      strongestObjection:
        'يقول المعترض: «إذا كان المقصود هو منع التحرش، فلماذا لا تكتفون بتعليم الرجال احترام المرأة بدلاً من فرض لباس خاص عليها؟ أليس في ذلك لوم للضحية؟»',
      historicalBackground:
        'الحشمة وغطاء الرأس **ليسا اختراعاً إسلامياً منفرداً**؛ بل كانا رمزاً تاريخياً للعفة والكرامة لدى **النساء الصالحات في اليهودية والمسيحية** (انظر رسالة بولس الأولى إلى كورنثوس ١١: ٥-٦، وصور السيدة مريم العذراء عليهما السلام في كل كنائس العالم!). فأكّد الإسلام هذا الجذر الإبراهيمي الأصيل وحافظ عليه بعد أن تخلت عنه الحضارة الاستهلاكية الحديثة.',
      assumptionsAnalysis:
        'يسقط اعتراض «لوم الضحية وقمع الحرية» عند فحص ثلاث حقائق:\n١. **الرجال أُمِروا قبل النساء:** انظر لترتيب الآيات في **سورة النور**: الآية (٣٠) تبدأ بـ﴿قُل لِّلْمُؤْمِنِينَ يَغُضُّوا مِنْ أَبْصَارِهِمْ وَيَحْفَظُوا فُرُوجَهُمْ﴾، ولا يأتي خطاب النساء بالستر إلا في الآية (٣١)! كما أن الشريعة **تُعاقب المتحرش والمعتدي أشد العقاب** سواء كانت الضحية محجبة أو غير محجبة! فالحجاب **ليس مبرراً أبداً للتحرش**، ولا يُسقط ذنب الجاني، بل هو **طاعة لله وتعزيز للوقار والحياء العام**.\n٢. **من الذي يختزل المرأة حقاً في جسدها؟** هل هو الدين الذي يقول لك: **تواصل مع المرأة بعقلها وفكرها لا بمفاتنها**؟ أم هو السوق التجاري الحديث الذي يضع صور النساء شبه العاريات لبيع **السيارات والعطور** ويُخضع الفتيات لاضطرابات نفسية وجراحات تجميلية لا تنتهي لإرضاء «ذوق المشاهد»؟ الحجاب **إعلان استقلالية** يقول: «أنا إنسانة بعقلي وقيمي، لا سلعة استعراضية للآخرين!»\n٣. **التناقض في مفهوم «الحرية»:** لو خرج رجل في شوارع باريس أو لندن عارياً لاعتقلته الشرطة بتهمة «خدش الحياء العام»؛ فالجميع يقبل **مبدأ تقييد اللباس العام لحفظ الآداب والكرامة**، والخلاف فقط هو في **أين نضع الخط الفاصل** — وهل يُحدَّد بوحي خالق الإنسان أم بأهواء شركات الأزياء؟',
      logicalAnalysis:
        'المؤمنة التي تختار الحجاب تفعل ذلك **امتثالاً لأمر الله عز وجل واعتزازاً بهويتها**، تماماً كما تلتزم بسائر الفرائض كالصلاة والصيام؛ وتلخيص الحجاب في مجرد «دفاع ضد التحرش» هو اختزال قاصر لمقصد أسمى هو **العبودية لله وتطهير الفضاء العام والارتقاء بجمال العفة**.',
      quranHadithEvidence:
        '- قوله تعالى في أمر الرجال أولاً: ﴿قُل لِّلْمُؤْمِنِينَ يَغُضُّوا مِنْ أَبْصَارِهِمْ وَيَحْفَظُوا فُرُوجَهُمْ ۚ ذَٰلِكَ أَزْكَىٰ لَهُمْ﴾ [النور: ٣٠].\n- قوله سبحانه في بيان مقصد الوقار والصون: ﴿ذَٰلِكَ أَدْنَىٰ أَن يُعْرَفْنَ فَلَا يُؤْذَيْنَ﴾ [الأحزاب: ٥٩].\n- وفي الصحيحين قول النبي ﷺ عن مكانة الحياء كخلق جامع: «الْحَيَاءُ شُعْبَةٌ مِنَ الْإِيمَانِ»، وعنايته بتعليم النساء وتقدير حضورهن في المسجد والبيعة والمشورة.',
      scientificHistoricalEvidence:
        'يُفنّد التاريخ الإسلامي تماماً زعم أن الحجاب «عزل المرأة في البيت»: فقد كانت **أم المؤمنين خديجة** سيدة تجارة كبرى، و**عائشة رضي الله عنها** مرجعاً فقهياً وسياسياً وعلمياً، و**الشِفاء بنت عبد الله** تولّت الإشراف على السوق/الحسبة بالمدينة، و**نُسيبة بنت كعب** دافعت عن النبي ﷺ في أحد، و**فاطمة الفهرية** أسّست **جامعة القرويين** في فاس عام ٨٥٩م (أقدم جامعة عاملة في العالم حسب اليونسكو)، وجمع الحافظ **أكرم الندوي** أكثر من **تسعة آلاف ترجمة لمُحدِّثات وعالمات مسلمات** درّسن كبار الأئمة (مثل ابن عساكر وابن حجر)!',
      counterObjections:
        'قد يعترض معترض: «لكن الحجاب يُفرض أحياناً بالقوة على فتيات غير مقتنعات، ما يناقض الحرية!»\nوالجواب: يفرّق الإسلام بوضوح بين **حكم العبادة في ذاتها** (الذي هو فرض ثابت بنص القرآن) وبين **منهج التنشئة والإقناع بالحب والحكمة**؛ فالإكراه العنيف والغلظة في الدعوة يخالفان الهدي النبوي ﴿ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ﴾، والقناعة القلبية والإيمان هما روح الستر الحقيقي.',
      conclusion:
        'الحجاب في الإسلام ليس قيداً على عقل المرأة ولا تبرئة للمتحرش، بل هو **شعار وقار وعبادة وتحرّر من ثقافة التشييء والاستهلاك**؛ وتاريخ الحضارة الإسلامية يثبت أنه لم يمنع المرأة يوماً من **طلب العلم، وبناء الجامعات، والإبداع في الفقه والطب والأعمال**.',
    },
    references: [
      {
        id: 'ref-hj-1',
        title: 'تفسير القرآن العظيم (سورة النور: ٣٠-٣١ والأحزاب: ٥٩)',
        author: 'الحافظ إسماعيل بن كثير (ت ٧٧٤هـ)',
        work: 'التفسير بالمأثور',
        details: 'تفسير أمر غض البصر المشترك ومقصد الحماية والوقار في الستر الشرعي.',
        kind: 'primary',
      },
      {
        id: 'ref-hj-2',
        title: 'الإصابة في تمييز الصحابة وتراجم العالمات المسلمات',
        author: 'الحافظ ابن حجر العسقلاني (ت ٨٥٢هـ)',
        work: 'التراجم والتاريخ',
        details: 'توثيق الإسهام العلمي والاجتماعي للصحابيات والراويات والفقيهات في صدر الإسلام.',
        kind: 'primary',
      },
      {
        id: 'ref-hj-3',
        title: 'Al-Muhaddithat: The Women Scholars in Islam',
        author: 'Mohammad Akram Nadwi',
        work: 'تاريخ العلم والحديث',
        details: 'توثيق أكاديمي لأكثر من تسعة آلاف عالمة ومحدثة مسلمة علّمن كبار أئمة الإسلام عبر القرون.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['women-rights-sharia-context', 'women-testimony-half-man-analysis', 'women-inheritance-half-share-myth'],
    argumentTree: {
      id: 'hj-root',
      label: 'شبهة قمع الحجاب للمرأة',
      role: 'claim',
      summary: 'هل يعزل الحجاب المرأة أو يلومها على شهوة الرجل؟',
      epistemicTag: 'established_fact',
      details: 'أولوية أمر الرجال في النور ٣٠ والتاريخ العلمي للمحجبات.',
      children: [
        {
          id: 'hj-r1',
          label: 'النور ٣٠: خطاب الرجال أولاً',
          role: 'response',
          summary: 'مسؤولية العفة مشتركة ولا يبرئ الحجاب أي متحرش أو معتدٍ.',
          epistemicTag: 'established_fact',
          details: 'إضافة إلى تحرير المرأة من تشييء السوق التجاري الاستهلاكي.',
        },
        {
          id: 'hj-r2',
          label: '+٩٠٠٠ عالمة ومحدثة في التاريخ الإسلامي',
          role: 'response',
          summary: 'عائشة وفاطمة الفهرية والشفاء يثبتن أن الستر لم يمنع الريادة.',
          epistemicTag: 'established_fact',
          details: 'موسوعة الندوي وتوثيق جامعة القرويين (٨٥٩م).',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-hj-1',
        claim: 'القول إن الحجاب يقمع عقل المرأة ويمنعها من المشاركة في الحياة العامة والعلم',
        supportingEvidence: ['ممارسات تشدد اجتماعي معاصر تعزل النساء في بعض البيئات'],
        counterArguments: ['أمر القرآن الرجال أولاً بغض البصر (النور: ٣٠) ومعاقبة الجاني مطلقاً', 'كون الحجاب في الأديان الإبراهيمية رمزاً للوقار والعبادة لا القمع', 'تاريخ آلاف العالمات والفقيهات والمحسنات المحجبات (كالقرويين)', 'دوره في حماية المرأة من التشييء ومعايير الاستهلاك التجارية'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الحشمة فريضة إلهية، بينما عزل المرأة عن العلم والعمل عرفٌ فاسد لا يمتّ للنص بصلة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'hj-n1', label: 'شبهة الحجاب', type: 'doubt', summary: 'دعوى القمع ولوم الضحية.', x: 50, y: 18 },
        { id: 'hj-n2', label: 'النور ٣٠ للرجال أولاً', type: 'response', summary: 'عفة مشتركة لا تبرئ المعتدي.', x: 20, y: 48 },
        { id: 'hj-n3', label: 'عالمات الإسلام', type: 'source', summary: 'فاطمة الفهرية وعائشة والندوي.', x: 80, y: 48 },
        { id: 'hj-n4', label: 'ابن كثير', type: 'scholar', summary: 'مقصد الوقار والصون.', x: 34, y: 78 },
        { id: 'hj-n5', label: 'أكرم الندوي', type: 'scholar', summary: 'توثيق ٩٠٠٠ محدثة وعالمة.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'hj-n1', to: 'hj-n2', relation: 'ينقضه' },
        { from: 'hj-n1', to: 'hj-n3', relation: 'يفنّده' },
        { from: 'hj-n2', to: 'hj-n4', relation: 'فسّره' },
        { from: 'hj-n3', to: 'hj-n5', relation: 'وثّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'apostasy-and-freedom-of-belief',
    slug: 'apostasy-and-freedom-of-belief',
    title: 'شبهة حدّ الردّة وحرية المعتقد: كيف نفهم «لا إكراه في الدين» مع نصوص الردّة؟',
    subtitle: 'التمييز بين الكفر الاعتقادي السلمي والخيانة العسكرية السياسية في القرآن والسيرة وأقوال الفقهاء',
    topicId: 'sharia-rights',
    difficulty: 'متقدم',
    readingTimeMinutes: 14,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الشريعة والحقوق',
    summary:
      'يعالج المقال إحدى أكثر الشبهات تداولاً في الأوساط الحقوقية والعلمانية: دعوى أن الإسلام يُكره الناس على البقاء فيه تحت طائلة القتل. يبيّن البحث محكمية قاعدة «لا إكراه في الدين» في القرآن الكريم، وسوابق السيرة النبوية، والخلاف الفقهي المعتبر بين من رأى الردّة جريمة اعتقادية مطلقة وبين من قصر العقوبة الدنيوية على الردّة المقترنة بالمحاربة والخيانة السياسية للجماعة.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'ثبوت حرية الاعتقاد نصاً قرآنياً محكماً',
        category: 'established_fact',
        statement: 'نصّ القرآن على عدم الإكراه في آيات مكية ومدنية عديدة، ولم يذكر في أي آية قرآنية عقوبة قتل دنيوية على مجرد تغيير القناعة القلبية أو ترك الدين.',
      },
      {
        label: 'خلاف فقهي معتبر في علة عقوبة الردّة',
        category: 'area_of_disagreement',
        statement: 'رأى جمهور الفقهاء المتقدمين القتل للردّة في سياق الدولة الإسلامية التقليدية، بينما ربطت طائفة من الأئمة والمحققين (كالأحناف في المرأة، وابن تيمية في تفريقه، وعلماء معاصرين) العقوبة بالمحاربة والخروج السياسي لا بمجرد الرأي.',
      },
    ],
    sections: {
      introduction:
        'لا تكاد تخلو مناظرة حول الإسلام وحقوق الإنسان من سؤال حاد: **«كيف تقولون لا إكراه في الدين، ثم تتحدثون عن قتل المرتد؟ أليس ذلك تناقضاً صريحاً يصادر حرية الضمير؟»** والمنهج العلمي يقتضي ألا نتهرب من هذا السؤال أو نختزله، بل أن نضع **القرآن الكريم، والسيرة النبوية، والتفريق الفقهي الدقيق بين الاعتقاد والحرابة** على مائدة البحث الموضوعي.',
      disputePoint:
        'هل يُعدّ الخروج الفكري السلمي من الإسلام جريمة دنيوية عقوبتها القتل مطلقاً، أم أن النصوص الواردة في العقوبة ترتبط بحالة **الردّة السياسية المسلحة والخيانة العظمى** ضد كيان الدولة؟',
      strongestObjection:
        'يستدل المعترض بحديث «مَن بدّل دينه فاقتلوه» (صحيح البخاري) قائلاً: «اللفظ عام ومطلق، ولا يُقيّد بالخيانة أو القتال، وبناءً عليه طبّق كثير من الفقهاء عقوبة القتل على كل من يغادر الإسلام، ما يجعل حرية المعتقد في الإسلام حرية دخول بلا خروج!»',
      historicalBackground:
        'في المجتمعات القديمة والوسيطة كلها — بما فيها الإمبراطورية الرومانية المسيحية والممالك الأوروبية حتى العصر الحديث — كان **الانتماء الديني هو نفسه الانتماء السياسي والقانوني (المواطنة)**. فلم يكن «المرتد» في زمن حروب الردّة مثلاً مجرد شخص يغير قناعته في غرفته، بل كان **انشقاقاً عسكرياً عن الدولة، ومنعاً للحقوق، وتحالفاً مع الأعداء المحاربين**، كما ظهر في زمن مسيلمة وطليحة ومانعي الزكاة.',
      assumptionsAnalysis:
        'يتضح الخلل المنهجي في القراءة الحرفية المجتزأة لحديث «من بدّل دينه فاقتلوه» عبر أربع حقائق:\n١. **العموم المخصّص في الفقه الإسلامي:** لا يوجد فقيه واحد في التاريخ أخذ هذا الحديث على إطلاقه الحرفي؛ فقد **استثنى الجمهور المرأة المرتدة عند أبي حنيفة** (معلّلاً بأنها ليست من أهل القتال أصلاً، فدلّ أن العلة هي **الحرابة لا مجرد الكفر**!)، كما أخرجوا **الصبي والمجنون والمكره والمتحول من دين غير إسلامي إلى آخر**!\n٢. **تفسير الحديث بالحديث الآخر:** جاء في الصحيحين تقييد واضح للقتل في قوله ﷺ: **«والتارك لدينه المفارق للجماعة»**؛ وفي رواية أخرى عن عائشة رضي الله عنها في السنن تقييد القتل بمن يخرج محارباً لله ورسوله!\n٣. **فراغ القرآن تماماً من حدّ دنيوي للمرتد:** يذكر القرآن الردّة في أكثر من عشر آيات (مثل البقرة: ٢١٧، وآل عمران: ٨٦-٩٠، والنساء: ١٣٧)، ويُجري الله فيها حكم المرتد على **الآخرة وحبوط العمل** دون ذكر قتل واحد في الدنيا! وفي آية النساء (١٣٧) يتحدث عن أناس آمنوا ثم كفروا ثم آمنوا ثم كفروا ثم ازدادوا كفراً — ولو كان يُقتل في أول مرة لما تكرر ذلك!\n٤. **قانون الخيانة العظمى عالمياً:** حتى الدول الديمقراطية المعاصرة — كأمريكا وبريطانيا وفرنسا — تعاقب **الخيانة العظمى والتآمر العسكري ضد أمن الدولة** بالإعدام أو السجن المؤبد، ولا تسمي ذلك «تقييداً لحرية الرأي».',
      logicalAnalysis:
        'من التناقض الفكري أن نُعامل **آيات محكمة قطعية الدلالة** مثل «لا إكراه في الدين» و«فمن شاء فليؤمن ومن شاء فليكفر» باعتبارها منسوخة بخبر آحاد محتمل للتخصيص! فالأصوليون يُقرّرون أن **المحكم يُفسّر به المتشابه، والخاص يقيّد العام، وهدي النبي ﷺ العملي هو الميزان الأول لفهم قوله**؛ وقد عاش منافقون معروفون بأعيانهم في المدينة يستهزئون ويكفرون باطناً ولم يقتلهم النبي ﷺ قائلاً: «لا يتحدث الناس أن محمداً يقتل أصحابه».',
      quranHadithEvidence:
        '- قوله تعالى: ﴿لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ﴾ [البقرة: ٢٥٦] — وقد نزلت بالمدينة بعد الهجرة وبناء الدولة، مما يسقط دعوى أنها كانت في مرحلة الضعف!\n- قوله تعالى: ﴿وَقُلِ الْحَقُّ مِن رَّبِّكُمْ ۖ فَمَن شَاءَ فَلْيُؤْمِن وَمَن شَاءَ فَلْيَكْفُرْ﴾ [الكهف: ٢٩]، وقوله: ﴿لَّسْتَ عَلَيْهِم بِمُصَيْطِرٍ﴾ [الغاشية: ٢٢].\n- واقعة الأعرابي في الصحيحين: بايع النبي ﷺ ثم أصابته وعكة بالمدينة فقال: «أقلني بيعتي»، فأبى النبي ﷺ مرتين أو ثلاثاً ثم خرج الأعرابي سليماً لم يقتله ولم يأمر بتتبعه!',
      scientificHistoricalEvidence:
        'في كتب الفقه والسياسة الشرعية (مثل *الأحكام السلطانية* و*المبسوط* للسرخسي و*الصارم المسلول* لابن تيمية)، نجد تمييزاً لافتاً: فرّق **الحنفية** بين عقوبة الرجل والمرأة استناداً لكون العلة دفع القتال لا محض الاعتقاد؛ وحكى **النووي** عن **إبراهيم النخعي** أنه قال: «يُستتاب المرتد أبداً» (أي لا يُقتل ما دام لا يحارب)، وهو قول **سفيان الثوري** أيضاً! وفي العصر الحديث قدّم **طه جابر العلواني** (*لا إكراه في الدين*) و**محمد هاشم كمالي** و**جوناثان براون** تحليلات موثقة تبيّن كيف استندت العقوبة تاريخياً لحماية النظام العام في زمن الهوية الدينية السياسية، وكيف يفرّق الفقه المقاصدي المعاصر بين **الكفر السلمي** و**الاعتداء أو الخيانة المسلحة**.',
      counterObjections:
        'قد يعترض معترض: «ولكن ماذا عن حروب الردّة التي خاضها أبو بكر الصديق رضي الله عنه؟ أليست دليلاً على قتل المرتدين لمجرد ترك الدين؟»\nوالجواب: حروب الردّة كانت **حرباً سياسية وعسكرية شاملة ضد قبائل متمردة أعلنت عصيان الدولة، وامتنعت عن أداء الزكاة (الضريبة التكافلية)، وقتلت سفراء وممثلين للدولة، وتبع بعضها مدّعي نبوة جهّزوا جيوشاً لغزو المدينة**! فلا يصح قياس تمرد مسلح يهدد وجود الدولة على فرد يغيّر قناعته بسلام.',
      conclusion:
        'يكشف الاستقراء الأمين للقرآن والسيرة والتراث الفقهي أن **الإيمان القلبي الحقيقي لا يقوم على الإكراه أصلاً**، وأن عقوبة الردّة الدنيوية في سياقها النبوي والتشريعي الصحيح تلتقي بـ**جريمة الخيانة السياسية والمحاربة المسلحة للجماعة** لا بمصادرة حرية الضمير الشخصي السلمي.',
    },
    references: [
      {
        id: 'ref-ap-1',
        title: 'المبسوط (كتاب السير — باب المرتدين)',
        author: 'شمس الأئمة السرخسي (ت ٤٨٣هـ)',
        work: 'الفقه الحنفي والأصول',
        details: 'تعليل الفقه الحنفي بعدم قتل المرتدة لأن علة العقوبة هي دفع المحاربة لا مجرد الكفر.',
        kind: 'primary',
      },
      {
        id: 'ref-ap-2',
        title: 'لا إكراه في الدين: إشكالية الردة والمرتدين من صدر الإسلام إلى اليوم',
        author: 'د. طه جابر العلواني',
        work: 'الفكر الإسلامي المقاصدي',
        details: 'دراسة قرآنية وأصولية معمقة تبيّن أن القرآن لم يشرع حداً دنيوياً لترك المعتقد السلمي.',
        kind: 'secondary',
      },
      {
        id: 'ref-ap-3',
        title: 'Misquoting Muhammad (فصل الحريات والردّة)',
        author: 'Jonathan A. C. Brown',
        work: 'الدراسات الإسلامية الأكاديمية',
        details: 'قراءة تاريخية ومقارنة لفهم السياق السياسي والمدني لأحكام الردّة في التراث الفقهي.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['sharia-maqasid-vs-modern-human-rights', 'jihad-warfare-and-sword-verse-context', 'religious-minorities-jizya-and-dhimma'],
    argumentTree: {
      id: 'ap-root',
      label: 'شبهة حدّ الردّة وحرية المعتقد',
      role: 'claim',
      summary: 'هل يتناقض حدّ الردّة مع قاعدة «لا إكراه في الدين»؟',
      epistemicTag: 'area_of_disagreement',
      details: 'تمييز دقيق بين الاعتقاد السلمي والخيانة السياسية المحاربة.',
      children: [
        {
          id: 'ap-r1',
          label: 'خلُوّ القرآن من حدّ دنيوي للمرتد',
          role: 'response',
          summary: 'آيات البقرة ٢٥٦ والكهف ٢٩ تحمي حرية الاعتقاد نصاً محكماً.',
          epistemicTag: 'established_fact',
          details: 'وترك النبي ﷺ للأعرابي الذي طلب إقالته من البيعة في الصحيحين.',
        },
        {
          id: 'ap-r2',
          label: 'علة المحاربة والخيانة السياسية',
          role: 'response',
          summary: 'تخصيص السرخسي وإبراهيم النخعي وسفيان الثوري يثبت الخلاف الفقهي المعتبر.',
          epistemicTag: 'scholarly_interpretation',
          details: 'ومقارنة حروب الردّة بالتمرد المسلح لا بمجرد الرأي الشخصي.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ap-1',
        claim: 'الدعوى بأن الإسلام يقتل أي شخص يترك الدين سلمياً دون محاربة أو خيانة',
        supportingEvidence: ['عموم لفظ حديث «من بدّل دينه فاقتلوه» في البخاري', 'رأي جمهور الفقهاء المتقدمين في سياق الدولة الدينية الوسيطة'],
        counterArguments: ['قطعية آية «لا إكراه في الدين» وخلو القرآن من قتل دنيوي للمرتد', 'تخصيص الحديث برواية «المفارق للجماعة» وإعفاء الحنفية للمرأة المرتدة', 'عدم قتل النبي ﷺ للأعرابي الذي أقاله البيعة أو المنافقين المعروفين', 'قول إبراهيم النخعي وسفيان الثوري بالاستتابة أبداً وعدم القتل السلمي'],
        sourceQuality: 'موثق مع تعدد القراءات',
        certaintyDegree: 'مسألة خلافية معتبرة',
        epistemicNote: 'مع الإقرار بأمانة بوجود قول الجمهور تاريخياً، فإن القراءة المقاصدية والأصولية المقيّدة بالمحاربة راسخة في التراث.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ap-n1', label: 'شبهة حد الردة', type: 'doubt', summary: 'دعوى مصادرة حرية الضمير.', x: 50, y: 18 },
        { id: 'ap-n2', label: 'لا إكراه في الدين', type: 'response', summary: 'محكم قرآني مدني (البقرة: ٢٥٦).', x: 20, y: 48 },
        { id: 'ap-n3', label: 'الردة السياسية', type: 'response', summary: 'تقييد القتل بالمحاربة والخيانة.', x: 80, y: 48 },
        { id: 'ap-n4', label: 'الإمام السرخسي', type: 'scholar', summary: 'علة القتل دفع القتال لا الكفر.', x: 34, y: 78 },
        { id: 'ap-n5', label: 'طه العلواني', type: 'scholar', summary: 'تأصيل الحرية الاعتقادية قرآناً.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ap-n1', to: 'ap-n2', relation: 'ينقضه' },
        { from: 'ap-n1', to: 'ap-n3', relation: 'يقيّده' },
        { from: 'ap-n3', to: 'ap-n4', relation: 'علّله' },
        { from: 'ap-n2', to: 'ap-n5', relation: 'حرّره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'hudud-penalties-and-mercy-of-sharia',
    slug: 'hudud-penalties-and-mercy-of-sharia',
    title: 'شبهة قسوة الحدود الشرعية: بين الردع القضائي ومقصد درء الحدود بالشبهات',
    subtitle: 'لماذا جعل الإسلام شروط الإثبات شبه تعجيزية؟ قراءة قانونية ومقاصدية وتاريخية للعقوبات',
    topicId: 'sharia-rights',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الشريعة والحقوق',
    summary:
      'يناقش المقال اعتراض وصف الحدود الشرعية بـ«الهمجية والقسوة»، مبيّناً الفلسفة الجنائية للشريعة القائمة على الردع الوقائي والستر والتشدد البالغ في شروط الإثبات مع قاعدة «ادرؤوا الحدود بالشبهات»، وسوابق التاريخ الإسلامي في ندرة تنفيذ العقوبات القصوى مقارنة بنظم العدالة القاسية التي سادت العالم عبر القرون.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'قاعدة درء الحدود بالشبهات',
        category: 'established_fact',
        statement: 'اتفق فقهاء المذاهب الإسلامية الأربعة على مبدأ أن الحدود تُسقط بأدنى شبهة في الثبوت أو الدليل، وأن يخطئ القاضي في العفو خير من أن يخطئ في العقوبة.',
      },
      {
        label: 'ندرة تطبيق الحدود القصوى تاريخياً',
        category: 'established_fact',
        statement: 'تُظهر سجلات المحاكم العثمانية والتاريخ القضائي الإسلامي أن تطبيق عقوبات الرجم أو القطع كان في غاية الندرة على مدى قرون بفضل صرامة الإثبات وتفضيل التعزير والتوبة.',
      },
    ],
    sections: {
      introduction:
        'يختزل بعض النقاد الشريعة الإسلامية في صورتين نمطيتين: **قطع يد السارق، ورجم أو جلد الزاني**، دون التفات إلى المنظومة الجنائية الكاملة التي تحيط بهذه العقوبات! والحكم على قانون من خلال **أقصى عقوبة نظرية فيه دون النظر إلى شروط إثباتها، ومقاصدها الوقائية، ونسبة تنفيذها** مغالطة قانونية واضحة.',
      disputePoint:
        'هل تهدف الحدود الشرعية إلى **التشفّي وإلحاق الألم والتوسّع في العقاب**، أم إلى **حماية المجتمع بردع معنوي صارم، مع سدّ أبواب التنفيذ العملي إلا في الجرائم المستهترة التي تثبت بيقين تام**؟',
      strongestObjection:
        'يقول المعترض: «حتى لو كانت شروط الإثبات صعبة، فإن مجرد وجود عقوبة جسدية مثل القطع أو الجلد في نص القانون يتعارض مع معايير الكرامة الإنسانية المعاصرة التي تكتفي بالسجن أو الغرامة!»',
      historicalBackground:
        'بينما كان السجن في العصر الحديث يُعدّ البديل «الإنساني»، تغفل كثير من المقارنات الحقائق القاسية لأنظمة السجون العالمية: **ملايين المساجين، انهيار أسري وتشرد لأطفال المحكوم، تفاقم الجريمة داخل الزنازين، وكلفة مليارية على دافعي الضرائب**. في المقابل، قامت السياسة العقابية الإسلامية على **العدل والتأهيل والستر وتقليص مدة تعطيل حياة الجاني وأسرته**، ولهذا شرعت التوبة والباب المفتوح لإصلاح الضرر والرحمة عند الضعف.',
      assumptionsAnalysis:
        'تنكشف عبقرية السياسة الجنائية الإسلامية عند فحص أربعة ضوابط جوهرية:\n١. **شروط إثبات شبه مستحيلة في الفاحشة:** يُشترط أربعة شهود عيان عدول يرون الفعل نفسه في لحظة واحدة! فإن شهد ثلاثة وتخلّف الرابع أو شكّ، **لا يُعاقَب المتهم بل يُجلد الشهود الثلاثة ثمانين جلدة بتهمة القذف!** فهذا قانون صيغ أساساً **لحماية الأعراض ومنع التجسس وإشاعة الفاحشة** لا لملاحقة الناس في بيوتهم!\n٢. **استثناءات السرقة الواسعة:** لا تُقطع يد من سرق بدافع جوع أو حاجة أو من مال مشاع أو بيت مال عام أو أقل من النصاب أو من غير حرز محمي؛ وقد **أوقف عمر بن الخطاب رضي الله عنه تنفيذ حدّ السرقة عام الرمادة (المجاعة)** تطبيقاً لأصل العدالة الشرعية نفسه لا مخالفةً له!\n٣. **أصل «الستر والتوبة»:** يحثّ الإسلام على التوبة الخاصة وعدم كشف الذنب للنفس أو للناس، بل حاول النبي ﷺ مرات عديدة **تلقين المقرّين التراجع عن الاعتراف** (كواقعة ماعز في الصحيحين) لحقن الدماء وإبعاد الشبهة!\n٤. **المعيار الكوني لكرامة العقوبة:** من أين استُمدّ الادعاء بأن حبس إنسان عشر سنوات في زنزانة مظلمة يفقد فيها أسرته ووظيفته وعقله «أكثر إنسانية» من عقوبة رادعة سريعة يُصلح صاحبها بعد التوبة؟ ذلك تفضيل ثقافي معاصر قابل للنقاش لا حقيقة أخلاقية مطلقة.',
      logicalAnalysis:
        'الخلط بين **العدل التشريعي** وبين **سوء التطبيق السياسي** يولّد أحكاماً ظالمة. فالنظام الجنائي الإسلامي يبني هرمه على **تحقيق الكفاية الاجتماعية والأمن أولاً**، ثم **تحريم التهم بغير بينة قطعية**، ثم **قاعدة درء الحد بأي شبهة**، ثم **تطبيق الحد كأقصى رادع أخلاقي واجتماعي عند توافر كل الشروط**.',
      quranHadithEvidence:
        '- قوله تعالى بعد ذكر حدّ السرقة مباشرةً لبيان باب الرحمة والإصلاح: ﴿فَمَن تَابَ مِن بَعْدِ ظُلْمِهِ وَأَصْلَحَ فَإِنَّ اللَّهَ يَتُوبُ عَلَيْهِ﴾ [المائدة: ٣٩].\n- قوله تعالى في تقديس النفس البشرية: ﴿مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا﴾ [المائدة: ٣٢].\n- وقاعدة «ادرؤوا الحدود بالشبهات» الثابتة فقهاً وإجماعاً، وقول عمر بن الخطاب: «لأن أعطّل الحدود بالشبهات أحبّ إليّ من أن أقيمها بالشبهات».',
      scientificHistoricalEvidence:
        'أثبتت الباحثة القانونية بجامعة هارفارد **إنتصار رَبّ** في كتابها المرجعي *Doubt in Islamic Law* أن الفقهاء المسلمين بنوا **أرقى منظومة تاريخية لقرينة البراءة وتفسير الشك لصالح المتهم** (المعروفة اليوم بـ beyond reasonable doubt) قبل القانون الغربي الحديث بقرون! كما تُشير الأبحاث الأرشيفية للدولة العثمانية (مثل سجلات قضاة إسطنبول ودمشق) إلى **ندرة تكاد تقارب الانعدام** في تنفيذ عقوبات الرجم أو القطع على امتداد قرون متتالية.',
      counterObjections:
        'قد يقول قائل: «لكننا نرى بعض الدول المعاصرة تطبق حدوداً قاسية دون ضمانات عدالة اجتماعية أو محاكمات نزيهة!»\nوالجواب: ذلك **مخالف للشريعة نفسها**؛ فقد قدّم الفقهاء ضمان الكفاية والحماية الاجتماعية ودرء الشبهة واستقلال القضاء على تنفيذ الحد، وأي تطبيق متسرّع للحد في بيئة فقر أو ظلم أو غياب للتحقيق العادل هو **عدوان باسم الدين** لا تطبيق له.',
      conclusion:
        'الحدود في الإسلام ليست سوطاً للانتقام، بل **سياج ردع وقائي محاط بقرينة براءة صارمة ومبدأ درء الشبهات**، هدفه الأسمى صون الأنفس والأعراض والأموال مع فتح أبواب التوبة والرحمة والستر على أوسع نطاق.',
    },
    references: [
      {
        id: 'ref-hd-1',
        title: 'Doubt in Islamic Law: A History of Legal Maxims, Interpretation, and Islamic Criminal Law',
        author: 'Intisar A. Rabb',
        work: 'تاريخ القانون الجنائي الإسلامي',
        details: 'دراسة أكاديمية من مطبعة جامعة كامبريدج توثق مركزية قاعدة درء الحدود بالشبهات وقرينة البراءة.',
        kind: 'secondary',
      },
      {
        id: 'ref-hd-2',
        title: 'الطرق الحكمية في السياسة الشرعية',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'القضاء والسياسة الشرعية',
        details: 'تحرير دقيق لقواعد البينات والعدل القضائي وربط العقوبة بالمسؤولية والمقاصد.',
        kind: 'primary',
      },
      {
        id: 'ref-hd-3',
        title: 'الموافقات في أصول الشريعة',
        author: 'الإمام أبو إسحاق الشاطبي (ت ٧٩٠هـ)',
        work: 'مقاصد الشريعة',
        details: 'تأصيل حفظ الضروريات الخمس وارتباط الأحكام الجزائية بتحقيق المصلحة العامة ودرء المفاسد.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['sharia-maqasid-vs-modern-human-rights', 'apostasy-and-freedom-of-belief', 'religious-minorities-jizya-and-dhimma'],
    argumentTree: {
      id: 'hd-root',
      label: 'شبهة قسوة الحدود الشرعية',
      role: 'claim',
      summary: 'هل تتسم العقوبات الإسلامية بالقسوة والانتقام؟',
      epistemicTag: 'established_fact',
      details: 'موازنة بين الردع الوقائي وشروط الإثبات الصارمة.',
      children: [
        {
          id: 'hd-r1',
          label: 'شروط إثبات تعجيزية ودرء بالشبهات',
          role: 'response',
          summary: '٤ شهود عيان، وحدّ القذف للثلاثة، وإيقاف عمر للحد عام المجاعة.',
          epistemicTag: 'established_fact',
          details: 'إضافة لندرة التنفيذ العملي تاريخياً في سجلات القضاء الإسلامي.',
        },
        {
          id: 'hd-r2',
          label: 'نقد وهم «إنسانية السجن الحديث»',
          role: 'response',
          summary: 'البديل الإسلامي يمنع تفكيك الأسرة وتكلفة الزنازين المزمنة.',
          epistemicTag: 'philosophical_argument',
          details: 'توازن بين أمن المجتمع ورحمة الستر والتوبة.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-hd-1',
        claim: 'القول إن الشريعة متعطشة للعقوبات الجسدية وتطبقها بتوسّع وظلم',
        supportingEvidence: ['ممارسات انتقائية معاصرة لا تلتزم بضوابط الفقه القضائي'],
        counterArguments: ['قاعدة «ادرؤوا الحدود بالشبهات» المتفق عليها بين المذاهب', 'شرط الأربعة شهود وتلقين المقر التراجع عن اعترافه', 'وقف عمر بن الخطاب حد السرقة في عام الرمادة', 'توثيق جامعة كامبريدج لقرينة البراءة وندرة التنفيذ تاريخياً'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'التنفيذ العشوائي خارج شروط العدالة الاجتماعية والإثبات القطعي يُعدّ مخالفة صريحة لمقصد الشريعة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'hd-n1', label: 'شبهة الحدود', type: 'doubt', summary: 'دعوى القسوة والانتقام.', x: 50, y: 18 },
        { id: 'hd-n2', label: 'درء بالشبهات', type: 'response', summary: 'قرينة البراءة في الفقه.', x: 20, y: 48 },
        { id: 'hd-n3', label: 'ندرة التنفيذ', type: 'source', summary: 'أرشيف القضاء وعام الرمادة.', x: 80, y: 48 },
        { id: 'hd-n4', label: 'الشاطبي', type: 'scholar', summary: 'مقاصد الردع والرحمة.', x: 34, y: 78 },
        { id: 'hd-n5', label: 'إنتصار رب', type: 'scholar', summary: 'Doubt in Islamic Law.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'hd-n1', to: 'hd-n2', relation: 'يبطله' },
        { from: 'hd-n1', to: 'hd-n3', relation: 'يفنّده' },
        { from: 'hd-n2', to: 'hd-n5', relation: 'وثّقه' },
        { from: 'hd-n2', to: 'hd-n4', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'slavery-and-gradual-abolition-in-islam',
    slug: 'slavery-and-gradual-abolition-in-islam',
    title: 'شبهة الرقّ في الإسلام: لماذا لم يُلغَ دفعة واحدة وكيف جفّف الإسلام منابعه؟',
    subtitle: 'فارق التدرّج التشريعي بين فتح عشرات أبواب العتق وبين كارثة الإلغاء المفاجئ في اقتصاد العالم القديم',
    topicId: 'sharia-rights',
    difficulty: 'متوسط',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الشريعة والحقوق',
    summary:
      'يعالج المقال السؤال الأخلاقي المتكرر: «إن كان الإسلام دين العدل، فلماذا لم يُحرّم الرقّ في يوم واحد؟» يضع التحليل الظاهرة في إطارها العالمي التاريخي، مبرزاً الخطة الإسلامية الفريدة التي جمعت بين منع الاسترقاق التعسفي، وتوسيع أبواب العتق الإلزامي والتطوعي، والارتقاء بكرامة المملوك، حتى يتلاشى الرقّ طبيعياً دون مجاعات أو انهيار اقتصادي.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'الرقّ نظام عالمي سابق للإسلام بآلاف السنين',
        category: 'established_fact',
        statement: 'لم يُنشئ الإسلام الرقّ، بل جاء وهو العمود الفقري للاقتصاد في الإمبراطوريتين الرومانية والفارسية وسائر الحضارات القديمة، ومعترفاً به في التقاليد اليهودية والمسيحية حينها.',
      },
      {
        label: 'تأكيد المقصد التشريعي في «تشوّف الشارع للعتق»',
        category: 'established_fact',
        statement: 'صرّح كبار الفقهاء (كابن حزم والسرخسي وابن رشد وابن عاشور) أن الشريعة متشوّفة إلى الحرية، وأن الحرية هي الأصل والرقّ استثناء ضيق محاصر بأبواب التحرير.',
      },
    ],
    sections: {
      introduction:
        'يُعدّ موضوع الرقّ من أشد الموضوعات حساسية في الوعي الإنساني الحديث — وهو شعور طبيعي نابع من كرامة الإنسان التي كفلتها الأديان. ولكن الخطأ الشائع هو **إسقاط الإمكانات الاقتصادية والمؤسسية للقرن الحادي والعشرين على مجتمع القرن السابع الميلادي** دون سؤال عملي بسيط: **ماذا كان سيحدث لو أُلغي الرقّ بقرار فردي في ليلة واحدة دون بديل معيشي؟**',
      disputePoint:
        'هل أقرّ الإسلام الرقّ كنظام دائم ومحبّذ، أم تعامل معه كـ**واقع اجتماعي عالمي متجذّر** فبدأ بخطة **تضييق المنابع وتوسيع المصارف** لتحرير الإنسان بصورة مستدامة وعادلة؟',
      strongestObjection:
        'يقول المعترض: «الإسلام حرّم الخمر والربا في سنوات معدودة بنص صريح قاطع؛ فلماذا لم يُصدر نصاً صريحاً واحداً يُحرّم امتلاك البشر إلى الأبد؟»',
      historicalBackground:
        'الفرق بين **الخمر والرقّ** بديهي لأي عالم اجتماع: التوقف عن شرب الخمر لا يترك مئات آلاف البشر بلا طعام ولا مأوى ولا عمل! أما الرقّ في الجزيرة العربية وبيزنطة وفارس فكان يشمل **شبكة العمل والإعالة والسكن والأسر والحروب**. حتى في القرن التاسع عشر بالولايات المتحدة، أدى الإلغاء المفاجئ بعد حرب أهلية طاحنة راح ضحيتها مئات الآلاف إلى **تشرد ملايين المحررين وفقر مدقع وتمييز عنصري استمر قرناً كاملاً**! في المقابل، نجحت أوروبا نفسها في إنهاء الرق تدريجياً على مدى قرون متتالية.',
      assumptionsAnalysis:
        'قامت الخطة الإسلامية الفريدة على أربعة محاور متكاملة لا نظير لها في تاريخ العالم القديم:\n١. **تجفيف جميع منابع الاسترقاق القديمة:** أبطل الإسلام استرقاق المدين المعسر، وبيع الأبناء، والاختطاف والقرصنة، وأعلن النبي ﷺ في صحيح البخاري: **«ثلاثة أنا خصمهم يوم القيامة... ورجل باع حراً فأكل ثمنه»**. ولم يبقَ إلا حالة استثنائية واحدة هي **أسرى الحرب النظامية** حين كان العدو يسترقّ أسرى المسلمين، وحتى هنا قدّم القرآن بديلي **المنّ (الإطلاق المجاني) أو الفداء** أولاً!\n٢. **تفجير أبواب العتق الواجبة والتطوعية:** جعل الإسلام العتق كفارةً لـ**القتل الخطأ، والظهار، وإفطار رمضان عمداً، وحنث اليمين**؛ وجعل **«وفي الرقاب» مصرفاً رئيسياً من مصارف الزكاة الثمانية** (أي تمويل عمومي مستمر لتحرير البشر من بيت المال)؛ وشرع **المكاتبة** التي تمنح العبد حق شراء حريته من كسبه مع وجوب إعانته؛ ومنح **«أم الولد»** حريتها التلقائية بعد وفاة سيدها!\n٣. **إنسانية المعاملة وحظر الإهانة:** أُلغي لقب «عبدي وأمتي» ووجب الإطعام من نفس الطعام واللباس من نفس اللباس، ومنع التكليف بما لا يُطاق، وأُعتق من لطم مملوكه! فكان بلال بن رباح وسلمان الفارسي وزيد بن حارثة سادةً ومؤذنين وقادةً للجيوش في حياة النبي ﷺ نفسه!\n٤. **تحريم عودة الرقّ اليوم:** مع توقيع الدول الإسلامية على مواثيق إلغاء الرق عالمياً وانتفاء المعاملة بالمثل في الحروب، أجمع علماء العصر على **عدم مشروعية إعادة الاسترقاق اليوم** باعتبار ذلك تحقيقاً تاماً لمقصد الشريعة الأول: **الحرية**.',
      logicalAnalysis:
        'تقييم أي تشريع تاريخي يتم بمعيار **اتجاه الحركة الأخلاقية**: هل سار بالبشرية نحو **مزيد من الاستعباد والإذلال** أم نحو **تفكيك نظام الرق وتحرير الإنسان**؟ والتاريخ يقارن بوضوح: بينما كان العبد في القانون الروماني **شيئاً مملوكاً (res) يُقتل ويُلقى للوحوش للمتعة**، جعله الإسلام **أخاً في الإنسانية له حقوق مالية وقضائية وباب مفتوح للقيادة والسيادة**.',
      quranHadithEvidence:
        '- قوله تعالى في تفضيل تحرير الأسرى على الاسترقاق: ﴿فَإِمَّا مَنًّا بَعْدُ وَإِمَّا فِدَاءً﴾ [محمد: ٤]، وقوله في الحث على العتق والمكاتبة: ﴿فَكَاتِبُوهُمْ إِنْ عَلِمْتُمْ فِيهِمْ خَيْرًا ۖ وَآتُوهُم مِّن مَّالِ اللَّهِ الَّذِي آتَاكُمْ﴾ [النور: ٣٣].\n- قوله تعالى في كرامة بني آدم عموماً: ﴿وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ﴾ [الإسراء: ٧٠].\n- وفي الصحيحين قول النبي ﷺ: «إِخْوَانُكُمْ خَوَلُكُمْ، جَعَلَهُمُ اللَّهُ تَحْتَ أَيْدِيكُمْ... فَأَطْعِمُوهُمْ مِمَّا تَأْكُلُونَ، وَأَلْبِسُوهُمْ مِمَّا تَلْبَسُونَ»، وقوله في البخاري بوعيد شديد لمن يستعبد الحر.',
      scientificHistoricalEvidence:
        'يقرّ المؤرخ والباحث **جوناثان براون** في كتابه المرجعي *Slavery and Islam* بأن الإسلام لم يكتفِ بتخفيف الرق بل أنشأ **أعظم ثقافة عتق وتحرير مؤسسي في تاريخ ما قبل الحداثة**، حتى وصل المماليك والعتقاء إلى **قيادة الجيوش والحكم والعلماء** (مثل عكرمة وعطاء بن أبي رباح ونافع مولى ابن عمر الذين كانوا أساتذة الأمة!). وقد نصّ **ابن عاشور** في *التحرير والتنوير* أن غاية الشريعة البعيدة هي **تعميم الحرية** والتدرج إلى إلغاء الرق كلما أتيح التوازن الاجتماعي.',
      counterObjections:
        'قد يُقال: «لكن بعض التجار المسلمين شاركوا تاريخياً في تجارة الرقيق!»\nوالجواب: هذا **انتهاك صريح لنصوص الإسلام** كحديث «أنا خصمهم يوم القيامة... رجل باع حراً»، فلا يُحاكم قانون يمنع الخطف والاستعباد بمن خالفه من التجار أو الحكام الظالمين، تماماً كما لا يُحاكم مبدأ حقوق الإنسان بممارسات الاستعمار الحديث.',
      conclusion:
        'لم يخترع الإسلام الرق ولم يقدّسه، بل **أعاد صياغة واقع عالمي شديد التعقيد** عبر إغلاق منابعه التعسفية وتفجير أبواب التحرير الإلزامي والتكافلي، مما جعل **الحرية هي الغاية المقاصدية العليا للشريعة** وسمح بإدماج العتقاء في قمة المجتمع العلمي والسياسي.',
    },
    references: [
      {
        id: 'ref-sl-1',
        title: 'Slavery and Islam',
        author: 'Jonathan A. C. Brown',
        work: 'التاريخ الاجتماعي والفقهي',
        details: 'أهم دراسة أكاديمية معاصرة تضع موضوع الرق في الإسلام ضمن مقارنة عالمية منصفة مع الغرب والعصور القديمة.',
        kind: 'secondary',
      },
      {
        id: 'ref-sl-2',
        title: 'مقاصد الشريعة الإسلامية (فصل الحرية)',
        author: 'العلامة محمد الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'مقاصد الشريعة',
        details: 'بيان أن «تشوّف الشارع للحرية» أصل تشريعي ثابت يفسر خطة الإسلام التدريجية لإنهاء الرق.',
        kind: 'primary',
      },
      {
        id: 'ref-sl-3',
        title: 'صحيح البخاري (كتاب العتق وكتاب الإجارة)',
        author: 'الإمام محمد بن إسماعيل البخاري (ت ٢٥٦هـ)',
        work: 'مصادر الحديث الصحيحة',
        details: 'توثيق أحاديث تحريم بيع الحر، وإحسان المعاملة، وفضل العتق في السنة النبوية.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['sharia-maqasid-vs-modern-human-rights', 'jihad-warfare-and-sword-verse-context', 'religious-minorities-jizya-and-dhimma'],
    argumentTree: {
      id: 'sl-root',
      label: 'شبهة الرقّ في الإسلام',
      role: 'claim',
      summary: 'لماذا لم يُلغِ الإسلام الرق فوراً كالخمر؟',
      epistemicTag: 'established_fact',
      details: 'مقارنة اجتماعية بين واقع القرن السابع ومنظومة التجفيف والعتق.',
      children: [
        {
          id: 'sl-r1',
          label: 'تجفيف المنابع ومنع استرقاق الحر',
          role: 'response',
          summary: 'إلغاء رق الدين والخطف وتقديم المنّ والفداء في الأسرى.',
          epistemicTag: 'established_fact',
          details: 'وحديث البخاري في التوعّد الشديد لمن يبيع حراً.',
        },
        {
          id: 'sl-r2',
          label: 'أعظم منظومة عتق مؤسسي تاريخياً',
          role: 'response',
          summary: 'الكفارات، ومصرف «وفي الرقاب»، والمكاتبة، وأم الولد.',
          epistemicTag: 'established_fact',
          details: 'مقاصد الحرية عند ابن عاشور وإقرار جوناثان براون التاريخي.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-sl-1',
        claim: 'القول إن الإسلام أسّس للرق أو أبقاه دون محاولة إصلاحه وإنهائه',
        supportingEvidence: ['عدم صدور نص فوري بإلغاء الرق دفعة واحدة في يوم معين'],
        counterArguments: ['كون الرق نظاماً اقتصادياً عالمياً قبل الإسلام وخطر الإلغاء المفاجئ', 'تحريم استعباد الحر وتخصيص مصرف من الزكاة للعتق', 'تحويل العتقاء إلى قادة وعلماء (بلال وزيد وعطاء ونافع)', 'إجماع علماء العصر على منع الاسترقاق تحقيقاً لمقصد الحرية'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الحرية هي الأصل والمقصد الأسمى؛ ورفض عودة الرق اليوم يتفق تماماً مع روح التشريع الإسلامي.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'sl-n1', label: 'شبهة الرق', type: 'doubt', summary: 'دعوى إقرار العبودية.', x: 50, y: 18 },
        { id: 'sl-n2', label: 'تجفيف المنابع', type: 'response', summary: 'منع الخطف ورق الدين.', x: 20, y: 48 },
        { id: 'sl-n3', label: 'مصارف العتق', type: 'response', summary: 'الزكاة والكفارات والمكاتبة.', x: 80, y: 48 },
        { id: 'sl-n4', label: 'ابن عاشور', type: 'scholar', summary: 'تشوّف الشارع للحرية.', x: 34, y: 78 },
        { id: 'sl-n5', label: 'جوناثان براون', type: 'scholar', summary: 'Slavery and Islam.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'sl-n1', to: 'sl-n2', relation: 'يفنّده' },
        { from: 'sl-n1', to: 'sl-n3', relation: 'ينقضه' },
        { from: 'sl-n3', to: 'sl-n4', relation: 'أصّله' },
        { from: 'sl-n2', to: 'sl-n5', relation: 'وثّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'jihad-warfare-and-sword-verse-context',
    slug: 'jihad-warfare-and-sword-verse-context',
    title: 'شبهة الجهاد وآية السيف: هل الإسلام دين عدوان أم دفاع عن الحق والعدل؟',
    subtitle: 'تفكيك بتر النصوص في سورة التوبة، وضوابط الحرب النبوية، وردّ دعوى نسخ آيات السلم والتعايش',
    topicId: 'sharia-rights',
    difficulty: 'متوسط',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الشريعة والحقوق',
    summary:
      'يفنّد المقال واحدة من أكثر الشبهات ترويجاً في خطاب الإسلاموفوبيا والتطرف على حدّ سواء — وهي اقتطاع الآية الخامسة من سورة التوبة («آية السيف») من سياقها السابق واللاحق لإيهام القارئ بأن الإسلام يأمر بقتل كل غير مسلم! يعيد المقال قراءة الآية كاملة مع الآيتين الرابعة والسادسة، ويستعرض أخلاقيات الحرب الصارمة في الإسلام، وموقف المحققين كابن تيمية والزحيلي في أن علة القتال هي المحاربة لا مجرد الكفر.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'التقاء المتطرفين والمنتقدين في بتر السياق',
        category: 'established_fact',
        statement: 'يقتطع كل من الجماعات المتشددة والنقاد المعادين الآية الخامسة من سورة التوبة دون قراءة الآية الرابعة (الوفاء بالعهود) والآية السادسة (حماية المستجير وتبليغه مأمنه)!',
      },
      {
        label: 'علة القتال هي المحاربة لا الكفر المجرد',
        category: 'scholarly_interpretation',
        statement: 'قرّر جمهور المحققين من الفقهاء (ومنهم أبو حنيفة ومالك وأحمد وابن تيمية وابن القيم ووهبة الزحيلي) أن القتال شُرع لدفع العدوان وتأمين الحرية، لا لإكراه المسالمين على الإيمان.',
      },
    ],
    sections: {
      introduction:
        'في سابقة فكرية لافتة، يستخدم **المتطرف العنيف** و**المهاجم المعادي للإسلام** المقطع النصي نفسه بالضبط: ﴿فَاقْتُلُوا الْمُشْرِكِينَ حَيْثُ وَجَدتُّمُوهُمْ﴾! وكلاهما يمارس **أشهر مغالطة في قراءة النصوص القانونية والتاريخية: بتر الجملة من سياقها المعاهداتي والتاريخي**؛ إذ يزول الإشكال تماماً بمجرد قراءة الآية التي قبلها والآية التي بعدها مباشرةً.',
      disputePoint:
        'هل أصل العلاقة بين المسلمين وغيرهم في الإسلام هو **الحرب الدائمة وقتال كل مخالف في العقيدة**، أم **السلم والعدل والبرّ مع المسالمين، والقتال المشروع ضد المعتدين والمحاربين فقط**؟',
      strongestObjection:
        'يقول المعترض: «لكن بعض المفسرين القدامى زعموا أن آية السيف في سورة التوبة نسخت أكثر من مئة آية من آيات العفو والسلم والصفح في القرآن!»',
      historicalBackground:
        'نزلت سورة التوبة في العام التاسع للهجرة بعد أن **نقضت بعض قبائل العرب عهد صلح الحديبية** واعتدوا على حلفاء المسلمين! فالآية تتحدث عن **حالة حرب قائمة محددة زمنياً ومكانياً مع قبائل محارِبة ناكثة للعهد**؛ والدليل القاطع داخل النص نفسه هو **استثناء الموفين بعهدهم في الآية (٤)** والأمر الصريح بـ**منح اللجوء والأمان لمن طلب الحماية في الآية (٦)**!',
      assumptionsAnalysis:
        'يتفكك البناء الإشكالي لشبهة «آية السيف» عبر أربع حقائق قاطعة:\n١. **السياق النصي المحكم داخل سورة التوبة:** اقرأ الآية الخامسة مع الآية السادسة فوراً: ﴿وَإِنْ أَحَدٌ مِّنَ الْمُشْرِكِينَ اسْتَجَارَكَ فَأَجِرْهُ حَتَّىٰ يَسْمَعَ كَلَامَ اللَّهِ ثُمَّ أَبْلِغْهُ مَأْمَنَهُ﴾! فلو كان الأمر بقتل «كل مشرك مطلقاً»، لكانت الآية التالية مباشرةً تناقضها! بل هي حالة **حرب ضد محاربين معتدين** مع أمر فوري بالأمان والحماية لمن يكف عن القتال.\n٢. **تفنيد مبالغة «النسخ»:** أبطل محققو علوم القرآن (كالسيوطي وابن تيمية والزرقاني وابن عاشور) دعوى نسخ آية السيف لمئة آية من آيات السلم، مؤكدين أن **آيات الصفح والسلم محكمة غير منسوخة** تُفعَّل في حالة السلم والعدل، بينما تُفعَّل آيات القتال فقط عند قيام العدوان والحرب.\n٣. **النهي الصريح عن قتل المدنيين:** لو كان القتال بسبب «الكفر»، لجاز قتل النساء والشيوخ والرهبان والأطفال غير المسلمين؛ لكن النبي ﷺ نهى نهياً جازماً عن قتلهم! وهذا **برهان قاطع** عند **ابن تيمية** (في *قاعدة في قتال الكفار*) على أن **العلة هي المحاربة والاعتداء لا الكفر**.\n٤. **أخلاقيات الحرب النبوية غير المسبوقة:** في وصية أبي بكر الصديق لجيش أسامة بن زيد: **«لا تقتلوا طفلاً صغيراً، ولا شيخاً كبيراً، ولا امرأة، ولا تعقروا نخلاً ولا تحرقوه، ولا تقطعوا شجرة مثمرة، ولا تذبحوا شاة ولا بقرة ولا بعيراً إلا لمأكلة، وسوف تمرّون بأقوام قد فرّغوا أنفسهم في الصوامع فدعوهم وما فرّغوا أنفسهم له»** — قواعد إنسانية سبقت **اتفاقيات جنيف** بثلاثة عشر قرناً!',
      logicalAnalysis:
        'في كل دول العالم الحديث، حين يُعلن رئيس أو برلمان حالة حرب ويقول: «استهدفوا القوات المعادية حيثما وُجدت»، لا يُفهم من ذلك أبداً أنه يأمر بقتل المدنيين أو السياح أو المعاهدين! واللغة القرآنية بالضبط تخاطب **أطراف حرب قائمة بنقض عهد** مع تحذير دائم: ﴿وَلَا تَعْتَدُوا ۚ إِنَّ اللَّهَ لَا يُحِبُّ الْمُعْتَدِينَ﴾.',
      quranHadithEvidence:
        '- الآية الكاملة في سورة التوبة: ﴿فَإِذَا انسَلَخَ الْأَشْهُرُ الْحُرُمُ فَاقْتُلُوا الْمُشْرِكِينَ حَيْثُ وَجَدتُّمُوهُمْ وَخُذُوهُمْ وَاحْصُرُوهُمْ وَاقْعُدُوا لَهُمْ كُلَّ مَرْصَدٍ ۚ فَإِن تَابُوا وَأَقَامُوا الصَّلَاةَ وَآتَوُا الزَّكَاةَ فَخَلُّوا سَبِيلَهُمْ ۚ إِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ﴾ [التوبة: ٥]، وتليها فوراً: ﴿وَإِنْ أَحَدٌ مِّنَ الْمُشْرِكِينَ اسْتَجَارَكَ فَأَجِرْهُ حَتَّىٰ يَسْمَعَ كَلَامَ اللَّهِ ثُمَّ أَبْلِغْهُ مَأْمَنَهُ﴾ [التوبة: ٦].\n- القاعدة الذهبية للعلاقات الدولية في الإسلام: ﴿وَقَاتِلُوا فِي سَبِيلِ اللَّهِ الَّذِينَ يُقَاتِلُونَكُمْ وَلَا تَعْتَدُوا ۚ إِنَّ اللَّهَ لَا يُحِبُّ الْمُعْتَدِينَ﴾ [البقرة: ١٩٠].\n- الأمر بالسلم والتعايش: ﴿وَإِن جَنَحُوا لِلسَّلْمِ فَاجْنَحْ لَهَا وَتَوَكَّلْ عَلَى اللَّهِ﴾ [الأنفال: ٦١]، و﴿لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ﴾ [الممتحنة: ٨].',
      scientificHistoricalEvidence:
        'تُوثق المصادر التاريخية — ومنها *الفتوح* والمقارنات الأكاديمية المحايدة — أن **الجهاد** في الاستعمال القرآني يشمل **بذل الجهد النفسي والعلمي والاجتماعي والمالي** (الجهاد الأكبر)، ولا يقتصر على القتال؛ وفي كتاب **وهبة الزحيلي** المرجعي *آثار الحرب في الفقه الإسلامي*، ورسالة **ابن تيمية** *قاعدة مختصرة في قتال الكفار ومهادنتهم*، بيان علمي دقيق يثبت أن **السلم هو الأصل الدائم في العلاقات الدولية الإسلامية**، وأن الحرب ضرورة استثنائية تحكمها أخلاقيات صارمة.',
      counterObjections:
        'قد يقول قائل: «لكن كلمة الجهاد تُرعب الناس اليوم بسبب الجرائم الإرهابية المعاصرة!»\nوالجواب: اختطاف المصطلحات النبيلة من قِبل فئات خارجة عن إجماع الأمة لا يبدّل معناها الشرعي؛ فالخوارج الأوائل والإرهابيون المعاصرون يستهدفون **المسلمين أنفسهم بأكثر مما يستهدفون غيرهم**، وهم مناقضون صراحةً لأمر القرآن الكريم ﴿وَلَا تَعْتَدُوا﴾ ولأبجديات أخلاق النبوة.',
      conclusion:
        'عندما تُقرأ آية السيف في سياقها الكامل لا مبتورة، ينهار تصوير الإسلام كدين عنف وعدوان، وتظهر حقيقته الناصعة: **دعوة إلى السلم والبرّ والقسط مع المسالمين، وحق مشروع ومنضبط بأسمى الأخلاقيات لردّ العدوان ونصرة المظلوم**.',
    },
    references: [
      {
        id: 'ref-jf-1',
        title: 'قاعدة مختصرة في قتال الكفار ومهادنتهم',
        author: 'شيخ الإسلام ابن تيمية (ت ٧٢٨هـ)',
        work: 'الفقه والسياسة الشرعية',
        details: 'برهنة أصولية حاسمة على أن علة القتال في الإسلام هي المحاربة والاعتداء لا مجرد الكفر.',
        kind: 'primary',
      },
      {
        id: 'ref-jf-2',
        title: 'آثار الحرب في الفقه الإسلامي: دراسة مقارنة',
        author: 'أ.د. وهبة الزحيلي',
        work: 'القانون الدولي الإسلامي',
        details: 'دراسة قانونية مقارنة تؤصل أولوية السلم وتحريم قتل المدنيين وضوابط معاهدات السلام.',
        kind: 'secondary',
      },
      {
        id: 'ref-jf-3',
        title: 'تفسير التحرير والتنوير (سورة التوبة: ١-١٢)',
        author: 'العلامة محمد الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'التفسير والمقاصد',
        details: 'تحرير السياق التاريخي لنقض العهود ونقد التوسع في دعوى نسخ آيات السلم والتعايش.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['religious-minorities-jizya-and-dhimma', 'apostasy-and-freedom-of-belief', 'prophet-attitude-to-jews-khaybar-and-antisemitism'],
    argumentTree: {
      id: 'jf-root',
      label: 'شبهة الجهاد وآية السيف',
      role: 'claim',
      summary: 'هل يأمر القرآن بقتل كل غير مسلم؟',
      epistemicTag: 'established_fact',
      details: 'إعادة الآية الخامسة من التوبة إلى سياقها مع الآيتين الرابعة والسادسة.',
      children: [
        {
          id: 'jf-r1',
          label: 'اكتمال سياق التوبة: ٤-٦',
          role: 'response',
          summary: 'الوفاء بالعهود وإجارة المستجير ينقضان زعم القتل المطلق.',
          epistemicTag: 'established_fact',
          details: 'مع محكمية آيات البقرة ١٩٠ والممتحنة ٨ والأنفال ٦١.',
        },
        {
          id: 'jf-r2',
          label: 'نهي الإسلام عن قتل المدنيين',
          role: 'response',
          summary: 'دليل ابن تيمية القاطع أن العلة المحاربة لا الكفر.',
          epistemicTag: 'established_fact',
          details: 'ووصية أبي بكر التي سبقت اتفاقيات جنيف بـ١٣ قرناً.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-jf-1',
        claim: 'القول إن آية السيف نسخت كل آيات السلم وأمرت بقتل غير المسلمين لمجرد كفرهم',
        supportingEvidence: ['اقتطاع جملة «فاقتلوا المشركين» من التوبة: ٥ وبعض أقوال النسخ المتوسّعة'],
        counterArguments: ['الأمر الفوري بالأمان للمستجير في التوبة: ٦ واستثناء المعاهدين في التوبة: ٤', 'تحريم قتل النساء والشيوخ والأطفال والرهبان في الصحيحين', 'ثبوت محكمية آية الممتحنة: ٨ والبقرة: ١٩٠ والأنفال: ٦١', 'تحقيق ابن تيمية وابن عاشور والزحيلي أن السلم هو الأصل'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'تحرير معنى «القتال لدفع العدوان» يقطع الطريق على خطاب الإرهاب والإسلاموفوبيا معاً.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'jf-n1', label: 'شبهة آية السيف', type: 'doubt', summary: 'بتر التوبة: ٥ من سياقها.', x: 50, y: 18 },
        { id: 'jf-n2', label: 'التوبة: ٦ والممتحنة: ٨', type: 'response', summary: 'حماية المستجير وبرّ المسالمين.', x: 20, y: 48 },
        { id: 'jf-n3', label: 'أخلاقيات الحرب', type: 'source', summary: 'حظر قتل المدنيين والشجر.', x: 80, y: 48 },
        { id: 'jf-n4', label: 'ابن تيمية', type: 'scholar', summary: 'العلة هي المحاربة لا الكفر.', x: 34, y: 78 },
        { id: 'jf-n5', label: 'وهبة الزحيلي', type: 'scholar', summary: 'السلم أصل العلاقات الدولية.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'jf-n1', to: 'jf-n2', relation: 'يبطله' },
        { from: 'jf-n1', to: 'jf-n3', relation: 'يفنّده' },
        { from: 'jf-n3', to: 'jf-n4', relation: 'برهن عليه' },
        { from: 'jf-n2', to: 'jf-n5', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'religious-minorities-jizya-and-dhimma',
    slug: 'religious-minorities-jizya-and-dhimma',
    title: 'شبهة أهل الذمة والجزية: هل يضطهد الإسلام غير المسلمين أم يؤسس لتعايش قانوني؟',
    subtitle: 'الموازنة المالية بين الجزية والزكاة والدفاع، ومعنى «صاغرون»، ونموذج صحيفة المدينة',
    topicId: 'sharia-rights',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الشريعة والحقوق',
    summary:
      'يعالج المقال اعتراض تصوير نظام «أهل الذمة» و«الجزية» كإهانة وتمييز عنصري ضد المسيحيين واليهود وسائر غير المسلمين، مبيّناً أنه كان في سياقه التاريخي أسبق نظام لحماية الأقليات الدينية وحفظ معابدهم وقوانين أحوالهم الشخصية، وأن الجزية ضريبة سنوية رمزية تعوض عن الخدمة العسكرية والزكاة وتُعفى منها الفئات الضعيفة بل يُنفق عليها من بيت المال.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'كلمة «ذمّة» تعني العهد والضمان والحماية',
        category: 'established_fact',
        statement: 'في اللغة والفقه الإسلامي، «الذمة» هي العهد والأمان المؤكّد؛ أي أن غير المسلم يعيش في حماية الله ورسوله والمسلمين في نفسه وماله وعرضه ومعبده.',
      },
      {
        label: 'التوازن الضريبي والعسكري بين المسلمين وغيرهم',
        category: 'established_fact',
        statement: 'كان المسلم يدفع الزكاة الإلزامية ويؤدي الخدمة العسكرية الإجبارية لحماية الدولة، بينما يُعفى الذمي القادر من الاثنين مقابل جزية سنوية رمزية تضمن حمايته.',
      },
    ],
    sections: {
      introduction:
        'في عالم كانت فيه الممالك الدينية تمارس **الإبادة أو التهجير أو التنصير القسري** لكل أقلية مخالفة، أرسى الإسلام نظام **صحيفة المدينة وأهل الذمة** الذي سمح لليهود والمسيحيين والصابئة والمجوس بالعيش الآمن داخل الديار الإسلامية طوال **أربعة عشر قرناً** مع حرية العبادة وإدارة مدارسهم وأحوالهم الشخصية!',
      disputePoint:
        'هل كان نظام «الجزية وأهل الذمة» أداة **قهر وتحقير لغير المسلمين**، أم **صيغة قانونية ومالية عادلة في زمن الدول الدينية** تحمي الأقليات وتوزع أعباء الدفاع عن الدولة؟',
      strongestObjection:
        'يستشكل المعترض ورود لفظ ﴿وَهُمْ صَاغِرُونَ﴾ في سورة التوبة (آية ٢٩)، ويقول: «ألا يدل هذا على تعمّد إذلال غير المسلم ومعاملته كمواطن من الدرجة الثانية؟»',
      historicalBackground:
        'تُثبت **صحيفة المدينة** (أول دستور مدني مكتوب عرفه التاريخ) أن اليهود كانوا **«أمة مع المؤمنين»** لهم دينهم وأموالهم وأمنهم المتبادل. وفي عهد **الخلفاء الراشدين**، عندما قاتلت جيوش المسلمين الروم والفرس، رحّب مسيحيو الشام ومصر أنفسهم بحكم المسلمين لأنهم **أنهوا الاضطهاد الطائفي البيزنطي وأخفضوا الضرائب وكفلوا حرية الكنائس** (كما يقرّ بذلك مؤرخون مسيحيون معاصرون للأحداث مثل يوحنا النقيوسي وميخائيل السرياني)!',
      assumptionsAnalysis:
        'يتلاشى سوء الفهم حول الجزية وأهل الذمة أمام أربع حقائق موثقة:\n١. **حقيقة المعنى الفقهي لـ«وهم صاغرون»:** قرّر أئمة المذاهب (كالشافعي والنووي وابن القيم وابن عاشور) أن المقصود هو **«الخضوع لسلطة القانون العام للدولة»** وعدم التمرد عليه — تماماً كما يخضع اليوم أي مواطن أو مقيم لقوانين الدولة وضرائبها! بل **حرّم الفقهاء صراحةً إذلال الذمي أو صفعه أو إيذاءه** أثناء الدفع، وعدّوا ذلك معصية صريحة لهدي النبي ﷺ.\n٢. **العدالة الضريبية المدهشة:** يُلزم المسلم بـ**الزكاة** (٢.٥% من كامل مدخراته فوق النصاب، و٥–١٠% من الزروع، إضافة لصدقة الفطر والنفقات العسكرية)، بينما يدفع الذمي **مبلغاً سنوياً مقطوعاً صغيراً** (يبدأ من دينار واحد سنوياً للقادرين!). ويُعفى منها **النساء والأطفال والشيوخ والمرضى والرهبان والفقراء**.\n٣. **واجب الحماية وردّ الجزية عند العجز:** لما عجز القائد المسلم **أبو عبيدة بن الجراح** عن تأمين حماية أهل حمص قبيل معركة اليرموك، **أعاد إليهم الجزية كاملةً** قائلاً: «إنما اشترطناها لحمايتكم، فإن عجزنا فليست لنا!» وهو مثال فريد في تاريخ الضرائب والحروب.\n٤. **رعاية الفقير الذمي من بيت المال:** حين رأى **عمر بن الخطاب** شيخاً يهودياً أعمى يسأل الناس، **أمر بإسقاط الجزية عنه وصرف راتب شهري له من بيت مال المسلمين** قائلاً: «ما أنصفناه إن أكلنا شبيبته ثم نخذله عند الهرم!»',
      logicalAnalysis:
        'من غير العدل أن نقارن نظاماً سياسياً عمره **١٤٠٠ عام** بشعارات المواطنة الحديثة المتبلورة بعد الحرب العالمية الثانية، بل يُقارَن بـ**بدائله المعاصرة له**: **محاكم التفتيش والطرد والمذابح الطائفية في أوروبا الوسيطة**! وعند المقارنة التاريخية العادلة يتصدر النموذج الإسلامي بلا منازع. ثم إن الدولة الإسلامية الحديثة القادرة على إقامة **مواطنة متساوية كاملة ومشاركة الجميع في الدفاع الوطني** (كمعاهدة المدينة التي سقطت فيها الجزية عملياً عن الحلفاء المشاركين في الدفاع!) تتوافق تماماً مع **مقصد العدل والكرامة** الذي أسّسه الإسلام.',
      quranHadithEvidence:
        '- قوله تعالى: ﴿إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ﴾ [النحل: ٩٠]، وقوله: ﴿لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ﴾ [الممتحنة: ٨].\n- الحديث النبوي الصريح في حماية المعاهدين (في سنن أبي داود، وصححه جمع من الحفاظ): «أَلَا مَنْ ظَلَمَ مُعَاهِدًا، أَوِ انْتَقَصَهُ، أَوْ كَلَّفَهُ فَوْقَ طَاقَتِهِ، أَوْ أَخَذَ مِنْهُ شَيْئًا بِغَيْرِ طِيبِ نَفْسٍ، فَأَنَا حَجِيجُهُ يَوْمَ الْقِيَامَةِ».\n- وإقرار الإمام القرافي في *الفروق* (الفرق ١١٩): «إن عقد الذمة يوجب لهم حقوقاً علينا؛ لأنهم في جوارنا وفي خفارتنا وذمة الله وذمة رسوله ﷺ، فمن اعتدى عليهم ولو بكلمة سوء أو غيبة فقد ضيّع ذمة الله ورسوله».',
      scientificHistoricalEvidence:
        'يؤكد المؤرخ اليهودي المرموق **مارك كوهين** في دراسته الأكاديمية بجامعة برينستون (*Under Crescent and Cross*) أن الأقليات اليهودية والمسيحية في العالم الإسلامي الوسيط نعمت بـ**حماية قانونية، وازدهار اقتصادي، وحرية دينية لا تُقارن أبداً بوضع الأقليات في أوروبا المسيحية** في العصر ذاته. وقد دوّن **ابن قيم الجوزية** كتابه الضخم *أحكام أهل الذمة* ليحفظ فيه استقلالهم القضائي والديني وشروط حمايتهم.',
      counterObjections:
        'قد يُقال: «لكن بعض الحكام وضعوا قيوداً مزعجة أو فرضوا ضرائب جائرة على أهل الذمة في بعض العصور!»\nوالجواب: ذلك خرقٌ صريح **لذمة الله ورسوله ﷺ** ولعهد الفقهاء الذين كانوا يقفون في وجه السلاطين للدفاع عن حقوق الذميين (كما فعل **الإمام الأوزاعي** حين أنكر بشدة على والي لبنان ظلمه لبعض أهل الذمة!).',
      conclusion:
        'لم يكن نظام أهل الذمة والجزية مشروعاً لإذلال غير المسلمين، بل كان **أكثر عقود التعايش الديني إنصافاً وتطوراً في تاريخ ما قبل الحداثة**، ضمِن حرية العبادة، وأعفى الضعفاء، وردّ المال عند العجز عن الحماية، وفتح الباب في عصرنا لصيغة **المواطنة المتساوية الكاملة القائمة على العدل المشترك**.',
    },
    references: [
      {
        id: 'ref-jz-1',
        title: 'أحكام أهل الذمة',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'الفقه والسياسة الشرعية',
        details: 'موسوعة فقهية تفصيلية في حقوق غير المسلمين واستقلالهم الديني والقضائي ووجوب حمايتهم.',
        kind: 'primary',
      },
      {
        id: 'ref-jz-2',
        title: 'الفروق (الفرق التاسع عشر بعد المئة: في حقوق أهل الذمة)',
        author: 'الإمام شهاب الدين القرافي (ت ٦٨٤هـ)',
        work: 'أصول الفقه والمقاصد',
        details: 'تحريم أذى الذمي ولو بكلمة سوء، وعدّ ذلك تضييعاً لذمة الله ورسوله ﷺ.',
        kind: 'primary',
      },
      {
        id: 'ref-jz-3',
        title: 'Under Crescent and Cross: The Jews in the Middle Ages',
        author: 'Mark R. Cohen',
        work: 'التاريخ المقارن للأقليات',
        details: 'شهادة أكاديمية من جامعة برينستون بتفوق التعايش الإسلامي التاريخي على نظيره الأوروبي.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['prophet-attitude-to-jews-khaybar-and-antisemitism', 'jihad-warfare-and-sword-verse-context', 'sharia-maqasid-vs-modern-human-rights'],
    argumentTree: {
      id: 'jz-root',
      label: 'شبهة أهل الذمة والجزية',
      role: 'claim',
      summary: 'هل كان نظام الذمة والجزية إذلالاً لغير المسلمين؟',
      epistemicTag: 'established_fact',
      details: 'تحرير معنى الذمة، والعدل الضريبي، وردّ الجزية عند العجز عن الحماية.',
      children: [
        {
          id: 'jz-r1',
          label: 'توازن ضريبي وعسكري لصالح الذمي',
          role: 'response',
          summary: 'إعفاء من الزكاة والتجنيد ومن النساء والشيوخ والفقراء.',
          epistemicTag: 'established_fact',
          details: 'وإعادة أبي عبيدة الجزية لأهل حمص وراتب عمر للشيخ اليهودي.',
        },
        {
          id: 'jz-r2',
          label: 'تحريم الإذلال وشهادة القرافي',
          role: 'response',
          summary: '«صاغرون» تعني الخضوع للقانون لا الإهانة الشخصية.',
          epistemicTag: 'scholarly_interpretation',
          details: 'وحديث أبي داود في مخاصمة النبي ﷺ لظالم المعاهد يوم القيامة.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-jz-1',
        claim: 'القول إن نظام الذمة والجزية اضطهد الأقليات وعاملهم كعبيد دون حقوق',
        supportingEvidence: ['فهم حرفي معزول للفظ «صاغرون» وبعض مظالم سلاطين مخالفين'],
        counterArguments: ['معنى «الذمة» هو العهد والحماية لا الإذلال', 'سقوط الجزية عن غير القادرين وإعالتهم من بيت المال', 'ردّ أبي عبيدة بن الجراح الجزية عند العجز عن الحماية', 'شهادة مارك كوهين بتفوق نموذج التعايش الإسلامي الوسيط على أوروبا'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'أسس نظام الذمة التعايش الديني قبل أن تكتشفه أوروبا بأكثر من ألف عام.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'jz-n1', label: 'شبهة الجزية', type: 'doubt', summary: 'دعوى الإذلال والاضطهاد.', x: 50, y: 18 },
        { id: 'jz-n2', label: 'عقد الحماية', type: 'response', summary: 'صحيفة المدينة وردّ جزية حمص.', x: 20, y: 48 },
        { id: 'jz-n3', label: 'تحريم الظلم', type: 'source', summary: 'حديث المعاهد وقول القرافي.', x: 80, y: 48 },
        { id: 'jz-n4', label: 'ابن القيم', type: 'scholar', summary: 'أحكام أهل الذمة.', x: 34, y: 78 },
        { id: 'jz-n5', label: 'مارك كوهين', type: 'scholar', summary: 'توثيق التعايش التاريخي.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'jz-n1', to: 'jz-n2', relation: 'يفنّده' },
        { from: 'jz-n1', to: 'jz-n3', relation: 'ينقضه' },
        { from: 'jz-n3', to: 'jz-n4', relation: 'فصّله' },
        { from: 'jz-n2', to: 'jz-n5', relation: 'وثّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'sharia-maqasid-vs-modern-human-rights',
    slug: 'sharia-maqasid-vs-modern-human-rights',
    title: 'الشريعة وحقوق الإنسان المعاصرة: هل تتصادم المقاصد الشرعية مع الحريات والدولة المدنية؟',
    subtitle: 'الفرق الحاسم بين ثبات الشريعة ومرونة الفقه، وكليات الضروريات الخمس في حماية الكرامة الإنسانية',
    topicId: 'sharia-rights',
    difficulty: 'متقدم',
    readingTimeMinutes: 14,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الشريعة والحقوق',
    summary:
      'يناقش المقال التوتر المزعوم بين الشريعة الإسلامية وبين الإعلان العالمي لحقوق الإنسان والدولة المدنية الحديثة، موضحاً الفرق الأصولي الدقيق بين «الشريعة» (كليات الوحي الثابتة) و«الفقه» (الاجتهاد البشري المرن المتجدد)، ومبرزاً التقاء الضروريات الخمس عند الشاطبي ومقصد الحرية والكرامة عند ابن عاشور مع جوهر العدالة الإنسانية دون ذوبان في النسبية الأخلاقية.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'التفريق الأصولي بين الشريعة الثابتة والفقه المتجدد',
        category: 'established_fact',
        statement: 'الشريعة هي النصوص الإلهية المحكمة ومقاصدها الكلية، بينما الفقه هو فهم العلماء وتنزيلهم لها على وقائع زمانهم؛ ولهذا قعّد الفقهاء: «لا يُنكر تغيّر الأحكام الاجتهادية بتغيّر الأزمان».',
      },
      {
        label: 'مركزية حقوق الإنسان في الضروريات الخمس',
        category: 'philosophical_argument',
        statement: 'حفظ الدين (حرية الاعتقاد)، والنفس (الحق في الحياة)، والعقل (حرية الفكر والتعليم)، والنسل (حق الأسرة)، والمال (حق الملكية) تشكّل دستوراً حقوقياً أسبق بقرون.',
      },
    ],
    sections: {
      introduction:
        'يظن الكثيرون — بسبب الخلط الإعلامي بين **الشريعة** وبين **ممارسات سياسية متسلطة أو أعراف متأخرة** — أن الشريعة تعني «حكومة ثيوقراطية جامدة» تسلُب الإنسان حريته وعقله وحقّ محاسبة الحاكم! وعند العودة إلى **مقاصد الشريعة الإسلامية** نكتشف العكس تماماً: **منظومة قيمية عليا تحفظ الإنسان قبل الدولة، وتخضع الحاكم للقانون قبل المحكوم!**',
      disputePoint:
        'هل تُعارض الشريعة الإسلامية **حقوق الإنسان والحريات وحكم القانون**، أم تؤسّس لها على **قاعدة أخلاقية إلهية راسخة** تحميها من التقلّب السياسي ومن النسبية المفرطة؟',
      strongestObjection:
        'يقول المعترض الحقوقي: «الإعلان العالمي لحقوق الإنسان يمنح الفرد حرية مطلقة في التعبير ونمط الحياة والمعتقد ما لم يؤذِ جسدياً أحداً، بينما تضع الشريعة حدوداً دينية وأخلاقية على بعض السلوكيات والأقوال!»',
      historicalBackground:
        'كانت **المرجعية القانونية في الحضارة الإسلامية** فريدةً في تاريخ السياسة العالمية: إذ لم يكن الخليفة أو السلطان هو **مصدر القانون**! بل كان **الفقه والعلماء المستقلون** هم الذين يصوغون القواعد بناءً على الوحي، ويخضع الحاكم أمام القاضي كأي مواطن عادي (كما قاضى الإمام علي رضي الله عنه رجلاً يهودياً أمام شريح القاضي فحكم القاضي لليهودي!). وهي فكرة **«سيادة القانون وفصل السلطات»** التي يصفها الباحث **وائل حلاق** بأنها إنجاز حضاري باهر.',
      assumptionsAnalysis:
        'يتبيّن التوازن الفكري العميق للمشروع المقاصدي الإسلامي عبر أربع نقاط حاسمة:\n١. **نقد وهم «الحرية المطلقة»:** لا توجد في الكوكب دولة ديمقراطية واحدة تمنح حرية تعبير أو سلوك مطلقة بلا قيود! فالدول الغربية تُجرّم **التشهير، والتحريض، ونشر الأكاذيب الضارة، وخطاب الكراهية، وإفشاء أسرار الأمن القومي، وارتداء بعض الملابس أو خلعها في الفضاء العام**. فالاختلاف ليس بين «حرية مطلقة» و«تقييد»، بل بين **معيار القيد الأخلاقي**: هل ترسمه **أهواء الأغلبية البرلمانية وشركات الإعلام** أم **حكمة خالق الإنسان ومصلحة الفطرة والأسرة**؟\n٢. **تفوّق الضروريات الخمس في شمولها:** صاغ **الغزالي والشاطبي** منذ قرون خمس كليات كبرى هي أصل كل الشرائع: **حفظ الدين، والنفس، والعقل، والنسل (الكرامة والأسرة)، والمال**. وزاد **العلامة ابن عاشور** مقصد **«الحرية والمساواة والتسامح»** كمقاصد قطعية في التشريع.\n٣. **المرونة الدستورية بين الثابت والمتغير:** لم تفرض الشريعة قالباً إدارياً واحداً للحكم عبر العصور، بل تركت **وسائل الشورى والانتخاب والرقابة البرلمانية وفصل السلطات** مفتوحة لاجتهاد الأمة لتحقيق العدل وفق مصلحة العصر، مع صون الثوابت القطعية (العدل، منع الظلم، كرامة الإنسان، الشورى).\n٤. **الثغرة الفلسفية في المواثيق الوضعية الصرفة:** ما دامت حقوق الإنسان مجرد «اتفاق بشري متغيّر»، فما الذي يمنع قوة كبرى أو أغلبية برلمانية من **تعديلها أو استثناء فئة مستضعفة** كما حدث مراراً في الاستعمار والحروب؟ هنا تقدم الشريعة **ضمانة أخلاقية متعالية** تجعل كرامة الإنسان ﴿وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ﴾ حقاً إلهياً لا يملك أي ديكتاتور ولا أي أغلبية انتزاعه!',
      logicalAnalysis:
        'الجمع بين **العقل والنقل** في الفقه المقاصدي يجعل الإسلام **حصناً لحقوق الإنسان لا عدواً لها**؛ فالدولة التي تحترم **كرامة الإنسان، وتفصل بين السلطات، وتكفل الشورى، وتحمي المال والنفس والعقل، وتمنع القهر الفردي** هي في جوهرها أقرب الدول إلى **روح الشريعة العادلة**، حتى لو استُحدثت آلياتها التنظيمية عبر التراكم الحضاري البشري.',
      quranHadithEvidence:
        '- قوله تعالى في تأصيل الكرامة الإنسانية الجامعة: ﴿وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ﴾ [الإسراء: ٧٠] — كرامة عامة لكل إنسان بغض النظر عن عرقه ودينه.\n- قوله سبحانه في أساس الحكم العادل والشورى: ﴿وَأَمْرُهُمْ شُورَىٰ بَيْنَهُمْ﴾ [الشورى: ٣٨]، و﴿إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا وَإِذَا حَكَمْتُم بَيْنَ النَّاسِ أَن تَحْكُمُوا بِالْعَدْلِ﴾ [النساء: ٥٨].\n- ومقولة عمر بن الخطاب الخالدة المنسوبة إليه في سياق حماية كرامة الناس: «متى استعبدتم الناس وقد ولدتهم أمهاتهم أحراراً؟»، وكذلك قاعدة **ابن قيم الجوزية** الذهبية في *إعلام الموقعين*: «إن الشريعة مبناها وأساسها على الحكم ومصالح العباد في المعاش والمعاد، وهي عدل كلها، ورحمة كلها، ومصالح كلها، وحكمة كلها».',
      scientificHistoricalEvidence:
        'أبرز المفكر والمؤرخ القانوني **وائل حلاق** (جامعة كولومبيا) في كتابه *The Impossible State* و**محمد هاشم كمالي** في مؤلفاته عن الفقه المقاصدي أن الشريعة التاريخية حققت **استقلال القضاء عن السلطة التنفيذية، ووقفاً مجتمعياً ضخماً (الأوقاف) موّل المستشفيات والجامعات مجاناً، وتعددية قانونية تحمي الأقليات** — وهي ضمانات مؤسسية فاقت في كثير من جوانبها نموذج الدولة القومية المركزية المهيمنة.',
      counterObjections:
        'قد يقول قائل: «لكن هل يقبل الإسلام فكرة الديمقراطية وحكم الشعب لنفسه؟»\nوالجواب: يقبل الإسلام **آليات الديمقراطية السلمية** (التصويت، الشورى، التداول السلمي، الدستور، استقلال القضاء، محاسبة الحاكم)، مع **مرجعية أخلاقية دستورية عليا تحمي الثوابت والعدل والأقليات** — تماماً كما تضع الديمقراطيات الدستورية نفسها «مبادئ دستورية فوق برلمانية» لا يجوز للأغلبية إلغاؤها!',
      conclusion:
        'ليست الشريعة الإسلامية نقيضاً لحقوق الإنسان والحريات، بل هي **إطار أخلاقي وقانوني متعالٍ يصون الكرامة والعدل والضمانات الأساسية للإنسان**، ويفصل بوضوح بين **ثبات مقاصد الوحي العادلة** و**مرونة الاجتهاد البشري المتطور** لبناء دولة عدل وازدهار.',
    },
    references: [
      {
        id: 'ref-mq-1',
        title: 'الموافقات في أصول الشريعة',
        author: 'الإمام أبو إسحاق الشاطبي (ت ٧٩٠هـ)',
        work: 'علم المقاصد وأصول الفقه',
        details: 'أعظم مؤلف تأسيسي في الضروريات الخمس وفهم التشريع الإسلامي كمنظومة رحمة ومصالح.',
        kind: 'primary',
      },
      {
        id: 'ref-mq-2',
        title: 'مقاصد الشريعة الإسلامية',
        author: 'العلامة محمد الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'التجديد المقاصدي',
        details: 'إبراز الحرية والمساواة والكرامة والعدل كمقاصد قطعية حاكمة على الفروع الفقهية.',
        kind: 'primary',
      },
      {
        id: 'ref-mq-3',
        title: 'إعلام الموقعين عن رب العالمين',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'الأصول والسياسة الشرعية',
        details: 'التقرير الكلاسيكي الشهير بأن الشريعة عدل كلها ورحمة كلها ومصالح كلها وحكمة كلها.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['apostasy-and-freedom-of-belief', 'hudud-penalties-and-mercy-of-sharia', 'religious-minorities-jizya-and-dhimma'],
    argumentTree: {
      id: 'mq-root',
      label: 'الشريعة وحقوق الإنسان المعاصرة',
      role: 'claim',
      summary: 'هل تتصادم الشريعة مع الدولة المدنية والحريات؟',
      epistemicTag: 'philosophical_argument',
      details: 'تمييز بين ثبات المقاصد ومرونة الفقه ونقد وهم الحرية المطلقة.',
      children: [
        {
          id: 'mq-r1',
          label: 'الفارق بين الشريعة والفقه المتجدد',
          role: 'response',
          summary: 'كليات العدل ثابتة ووسائل الشورى والقانون تتطور مع العصر.',
          epistemicTag: 'established_fact',
          details: 'الضروريات الخمس ومقصد الحرية عند الشاطبي وابن عاشور.',
        },
        {
          id: 'mq-r2',
          label: 'ضمانة أخلاقية متعالية للكرامة',
          role: 'response',
          summary: 'لا تستطيع أي أغلبية سياسية إلغاء حق إلهي ثابت.',
          epistemicTag: 'philosophical_argument',
          details: 'مقابل هشاشة الحقوق الوضعية في مواجهة أهواء القوة والمصالح.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-mq-1',
        claim: 'الدعوى بأن الشريعة تعني الثيوقراطية المطلقة وتعادي حكم القانون وحقوق الإنسان',
        supportingEvidence: ['ممارسات تسلّط سياسي تحت شعارات دينية في التاريخ والواقع'],
        counterArguments: ['خضوع الحاكم للقانون واستقلال القضاء تاريخياً في الحضارة الإسلامية', 'قاعدة «تغيّر الأحكام الاجتهادية بتغيّر الأزمان» والتمييز بين الشريعة والفقه', 'الضروريات الخمس وتوسيع ابن عاشور لمقصد الحرية والمساواة', 'كون جميع الدول الحديثة تضع قيوداً قانونية وأخلاقية على الحريات'],
        sourceQuality: 'موثق مع تعدد القراءات',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'صيانة الكرامة الإنسانية بالعدل والشورى هي جوهر الشريعة، بعيداً عن الاستبداد باسم الدين.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'mq-n1', label: 'شبهة الشريعة والحقوق', type: 'doubt', summary: 'دعوى الثيوقراطية والجمود.', x: 50, y: 18 },
        { id: 'mq-n2', label: 'الشريعة ≠ الفقه', type: 'response', summary: 'كليات ثابتة واجتهاد متجدد.', x: 20, y: 48 },
        { id: 'mq-n3', label: 'الضروريات الخمس', type: 'source', summary: 'الدين والنفس والعقل والنسل والمال.', x: 80, y: 48 },
        { id: 'mq-n4', label: 'الشاطبي وابن عاشور', type: 'scholar', summary: 'تأصيل المقاصد والحرية.', x: 34, y: 78 },
        { id: 'mq-n5', label: 'ابن قيم الجوزية', type: 'scholar', summary: 'عدل كلها ورحمة كلها.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'mq-n1', to: 'mq-n2', relation: 'يصحّحه' },
        { from: 'mq-n1', to: 'mq-n3', relation: 'يفنّده' },
        { from: 'mq-n3', to: 'mq-n4', relation: 'صاغه' },
        { from: 'mq-n2', to: 'mq-n5', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'natural-evil-earthquakes-and-diseases',
    slug: 'natural-evil-earthquakes-and-diseases',
    title: 'الشر الطبيعي: لماذا يخلق الله الزلازل والأمراض والأوبئة إذا كان رحيماً قديراً؟',
    subtitle: 'ثبات السنن الكونية كشرط للحياة والعلم، والألم كنظام إنذار، وقصور الحكم البشري المحدود',
    topicId: 'predestination-evil',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العقيدة والفلسفة',
    summary:
      'يعالج المقال الإشكال الأبرز في فلسفة الدين: لماذا لا تتوقف الكوارث الطبيعية والأمراض إذا كان الخالق عالماً قديراً رحيماً؟ يبيّن البحث أن ثبات قوانين الفيزياء والجيولوجيا والبيولوجيا ضرورة وجودية للحياة وللعلم وللمسؤولية الأخلاقية، وأن كثيراً مما نسمّيه «شراً محضاً» ينطوي على حكم كبرى ونظام إنذار وقاية وابتلاء يُستكمل عدله في الدار الآخرة.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'ثبات السنن الكونية شرط للحياة وللاختبار',
        category: 'philosophical_argument',
        statement: 'لولا انتظام الجاذبية والحرارة وصفائح الأرض لاستحالت الحياة البشرية أصلاً ولانعدم العلم التجريبي والاختيار الأخلاقي.',
      },
      {
        label: 'لا يوجد «شر مطلق» بلا خير غالب في الرؤية الإسلامية',
        category: 'scholarly_interpretation',
        statement: 'قرّر أئمة الإسلام (كالغزالي وابن تيمية وابن القيم) أن الشر الجزئي داخل الكون يقع بالعرض لحكم وخيرات كلية أعظم وأبقى، لا بالذات عبثاً.',
      },
    ],
    sections: {
      introduction:
        'يتقبل كثير من الناس وجود «الشر الأخلاقي» (الظلم، السرقة، القتل) بوصفه ثمرةً لحرية إرادة الإنسان، لكنهم يتوقفون بحيرة أمام **«الشر الطبيعي»**: زلزالٌ يهدم مدينة، أو مرضٌ يفتك ببريء، أو جفافٌ يضرب قارة! والسؤال الصادق يستحق جواباً لا يتجاهل ثقل الألم ولا يختزل حكمة الخالق في زاوية بشرية ضيقة.',
      disputePoint:
        'هل وجود الكوارث الطبيعية والأمراض **دليلٌ قاطع على غياب الخالق الحكيم أو نقص رحمته**، أم أنه **نتيجة لازمة لبنية كون مضبوط بقوانين ثابتة لدار اختبار مؤقتة** تتجاوز حكمتُها إدراك الإنسان المحدود؟',
      strongestObjection:
        'يقول المعترض: «الإله القادر على كل شيء كان يستطيع أن يخلق كوكباً بلا زلازل ولا فيروسات ولا سرطان، مع بقاء الحرية الإنسانية كاملةً؛ فلماذا اختار عالماً تتكرر فيه هذه المآسي؟»',
      historicalBackground:
        'يُفرّق فلاسفة الدين المعاصرون (مثل **جون هيك** و**ريتشارد سوينبرن**) بين عالم **«الرفاه المضمون»** (الذي هو في الرؤية الإسلامية **الجنة** بعد النجاح في الاختبار!) وبين عالم **«التكوين الأخلاقي والابتلاء»** (الدنيا). فالحضارة البشرية كلها — بما فيها الطب والتكافل والشجاعة والعلم والرحمة — نشأت في مواجهة التحديات والنقص لا في بيئة معزولة خالية من كل أذى.',
      assumptionsAnalysis:
        'يتكشّف عمق الجواب الإسلامي والفلسفي على إشكالية الشر الطبيعي من أربع زوايا متكاملة:\n١. **حتمية القوانين الثابتة والآثار الجانبية اللازمة:** الصفائح التكتونية التي تُسبّب الزلازل هي **نفس الآلية الجيولوجية التي تضبط حرارة الأرض وتُجدّد التربة والمعادن والغلاف الجوي وتجعل الكوكب صالحاً للحياة أصلاً**! والنار التي تحرق هي نفسها التي تُدفئ وتطبخ وتُضيء. ولو ألغى الله أثر القانون كلما ضرّ إنساناً، **لانهار نظام السببية واستحال العلم والعمل والحذر والمسؤولية الأخلاقية**!\n٢. **وظيفة الألم كنعمة وقائية:** تخيّل إنساناً فاقداً لإحساس الألم (مرض نادر حقيقي يُسمّى عدم الإحساس الخُلقي بالألم)؛ إنه يحترق ويكسر عظامه ويموت صغيراً لأنه لا يملك **جهاز الإنذار الإلهي**! فالألم ليس عداوة، بل حارس صامت للجسد.\n٣. **الشر النسبي مقابل الخير الكلي:** يقع كثير من الأضرار بسبب **سوء تدبير الإنسان نفسه** (غش البناء، التلوث، إهمال الوقاية، الحروب، احتكار الدواء)! ثم إن الكون مليء بخيرات هائلة مألوفة نغفل عنها لأننا اعتدناها، فلا نلتفت إلا للحظة العطل أو الكارثة.\n٤. **الدنيا ليست دار الجزاء النهائي:** أصل الخلل في شبهة الشر هو **معاملة الدنيا كأنها الفصل الوحيد في القصة!** فلو حُكم على جراح يقطع بطن مريضٍ دون معرفة الغاية والخاتمة لظُنّ مجرماً! والقرآن يصرّح أن الدنيا ممر اختبار عابر يتلوه **عدل أبدي كامل وتعويض ينسي كل ألم**.',
      logicalAnalysis:
        'يعترف حتى فلاسفة الإلحاد المعاصرون أن وجود كون مستقر له قوانين منتظمة لا يمكن فصله بسهولة عن وجود ظواهر طبيعية مؤذية؛ ومن ثَم فإن الاعتراض القائل «أليس ممكناً خلق كون بلا أذى؟» يفترض أننا **نعلم كل البدائل الممكنة وكل التوازنات الكونية والأخروية** — وهو ادعاء لا يملك أي إنسان محدود البرهنة عليه!',
      quranHadithEvidence:
        '- قوله تعالى في حقيقة الابتلاء الدنيوي: ﴿وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ﴾ [البقرة: ١٥٥].\n- قوله سبحانه في نسبية نظرة الإنسان مقابل العلم الإلهي المحيط: ﴿وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ ۖ وَعَسَىٰ أَن تُحِبُّوا شَيْئًا وَهُوَ شَرٌّ لَّكُمْ ۗ وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ﴾ [البقرة: ٢١٦].\n- وفي الصحيحين: «مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ وَلَا هَمٍّ وَلَا حَزَنٍ وَلَا أَذًى وَلَا غَمٍّ، حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ»، وفي قصة موسى والخضر (الكهف) نموذج قرآني بليغ لحكمة خافية خلف ظاهر مؤلم.',
      scientificHistoricalEvidence:
        'في كتابه المرجعي *شفاء العليل*، حلّل **الإمام ابن قيم الجوزية** إشكالية الشر الطبيعي والقدري برؤية عقلية فذة، مؤكداً أن **المطر النافع للألوف قد يغرق بيتاً واحداً، لكن لا يُترك المطر العام لأجل ضرر جزئي**؛ كما أوضح الفيلسوف المعاصر **ريتشارد سوينبرن** في *Providence and the Problem of Evil* أن وجود القوانين الثابتة ووجود فضائل الشجاعة والإيثار والطب والعون الإنساني **يستلزم بيئة تتحدى الإنسان لا بيئة مخدّرة بلا مخاطر**.',
      counterObjections:
        'قد يعترض معترض: «ولكن لماذا لا يُبقينا الله في الجنة من البداية بلا أي ألم ولا اختبار؟»\nوالجواب: القيمة الروحية والأخلاقية العظمى لـ**المحبة الطوعية، والصبر، والتراحم، والارتقاء بالنفس عبر الاختيار الحر** لا تتحقق في وجود برمجي قسري بلا اختبار! ولذلك أرادت الحكمة الإلهية **خلق نفوس ترتفع بالمعرفة والحرية والعبادة ثم تدخل دار السلام الأبدي عن استحقاق وتكريم لا عن إلجاء**.',
      conclusion:
        'الشر الطبيعي ليس ثغرةً في رحمة الله ولا دليلاً على عبث الكون، بل هو **ثمنٌ لازم لكون مستقر القوانين يصلح للحياة والعلم والتكافل والاختبار**، ووراء كل ألم في الدنيا حكمةُ خالقٍ لا يضيع عنده مثقال ذرة، ودارٌ قادمة لا مرض فيها ولا دموع.',
    },
    references: [
      {
        id: 'ref-ns-1',
        title: 'شفاء العليل في مسائل القضاء والقدر والحكمة والتعليل',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'العقيدة والفلسفة الإسلامية',
        details: 'أشمل دراسة تراثية في حكمة الخلق والتعليل والجمع بين الشر الجزئي والخير الكلي الغالب.',
        kind: 'primary',
      },
      {
        id: 'ref-ns-2',
        title: 'Providence and the Problem of Evil',
        author: 'Richard Swinburne',
        work: 'فلسفة الدين التحليلية',
        details: 'تحليل فلسفي معمق لضرورة انتظام قوانين الطبيعة وارتباط الفضائل الأخلاقية بوجود التحديات والألم.',
        kind: 'secondary',
      },
      {
        id: 'ref-ns-3',
        title: 'God, Freedom, and Evil',
        author: 'Alvin Plantinga',
        work: 'فلسفة الدين والمنطق',
        details: 'تفنيد أكاديمي للتعارض المنطقي المزعوم بين القدرة والرحمة الإلهيتين وبين وقوع الشر في العالم.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['problem-of-evil', 'innocent-children-suffering-and-afterlife-justice', 'skeptical-theism-and-limits-of-atheist-evil-argument'],
    argumentTree: {
      id: 'ns-root',
      label: 'إشكالية الشر الطبيعي والكوارث',
      role: 'claim',
      summary: 'هل تتعارض الزلازل والأمراض مع حكمة الله ورحمته؟',
      epistemicTag: 'philosophical_argument',
      details: 'ثبات القوانين الكونية ودور الألم الوقائي ودار الجزاء الآخرة.',
      children: [
        {
          id: 'ns-r1',
          label: 'ضرورة السنن الثابتة للحياة والعلم',
          role: 'response',
          summary: 'صفائح الأرض والألم الجسدي أنظمة تحمي الحياة أصلاً.',
          epistemicTag: 'established_fact',
          details: 'إيقاف القانون عند كل ضرر جزئي يهدم العلم والمسؤولية معاً.',
        },
        {
          id: 'ns-r2',
          label: 'تغليب الخير الكلي والعدل الأخروي',
          role: 'response',
          summary: 'الدنيا ممر اختبار لا الفصل الأخير من الحكاية.',
          epistemicTag: 'scholarly_interpretation',
          details: 'رؤية ابن القيم في شفاء العليل وتحليل ريتشارد سوينبرن.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ns-1',
        claim: 'القول إن وجود الزلازل والأمراض يبرهن على عدم وجود خالق حكيم رحيم',
        supportingEvidence: ['وقوع آلام وكوارث طبيعية ثقيلة على أبرياء ومجتمعات كاملة'],
        counterArguments: ['كون القوانين الجيولوجية والفيزيائية شرطاً لاستقرار الكوكب والحياة', 'دور الألم كجهاز إنذار وقائي يحفظ الجسد البشري', 'تواجد خيرات كونية كلية لا تُحصى تغلب الشرور الجزئية', 'تكامل العدالة الإلهية عبر التعويض الأبدي في الآخرة لا الدنيا وحدها'],
        sourceQuality: 'استدلال فلسفي مرجّح',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'الحكم على حكمة الكون من مشهد الدنيا القصير يشبه الحكم على رواية من صفحة واحدة مؤلمة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ns-n1', label: 'الشر الطبيعي', type: 'doubt', summary: 'الزلازل والأمراض والأوبئة.', x: 50, y: 18 },
        { id: 'ns-n2', label: 'ثبات السنن الكونية', type: 'response', summary: 'شرط الحياة والعلم والتكليف.', x: 20, y: 48 },
        { id: 'ns-n3', label: 'العدل الأخروي', type: 'response', summary: 'تعويض كامل وحياة بلا ألم.', x: 80, y: 48 },
        { id: 'ns-n4', label: 'ابن القيم', type: 'scholar', summary: 'الشر الجزئي للخير الكلي.', x: 34, y: 78 },
        { id: 'ns-n5', label: 'سوينبرن', type: 'scholar', summary: 'بناء الفضائل عبر التحديات.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ns-n1', to: 'ns-n2', relation: 'يفسّره' },
        { from: 'ns-n1', to: 'ns-n3', relation: 'يعادله' },
        { from: 'ns-n2', to: 'ns-n4', relation: 'أصّله' },
        { from: 'ns-n2', to: 'ns-n5', relation: 'حلّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'innocent-children-suffering-and-afterlife-justice',
    slug: 'innocent-children-suffering-and-afterlife-justice',
    title: 'ألم الأطفال والأبرياء: كيف يلتقي العدل الإلهي بمحن البراءة والمرض؟',
    subtitle: 'من سؤال «إيفان كارامازوف» إلى كفالة الجنة للأطفال والتعويض الأخروي الذي ينسي كل بؤس',
    topicId: 'predestination-evil',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العقيدة والفلسفة',
    summary:
      'يناقش المقال أصعب جوانب مشكلة الشر وأشدها مساساً بالوجدان الإنساني: معاناة الأطفال والأبرياء الذين لا ذنب لهم. يواجه البحث السؤال بعاطفة صادقة ووضوح عقلاني، موضحاً مصير الأطفال في الجنة وكفالة العوض التام في الآخرة وفق الحديث الصحيح، وكاشفاً المفارقة القاسية في الإلحاد الذي يترك الطفل المتألم بلا عدل أخير ولا عزاء ولا معنى.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'موت الأطفال ليس عقاباً بل رفعٌ وتكريم',
        category: 'established_fact',
        statement: 'يُقرّ الفقه والعقيدة الإسلامية أن الأطفال غير مكلَّفين ولا ذنوب عليهم؛ فما يصيبهم ليس عقوبة إلهية، بل يدخلون الجنة ويكونون فرطاً ورحمة لذويهم الصابرين.',
      },
      {
        label: 'استحالة العزاء أو العدل الكامل بلا آخرة',
        category: 'philosophical_argument',
        statement: 'إذا لم توجد آخرة وحساب، فإن الطاغية والطفل الضحية يساويان التراب في النهاية؛ والإيمان هو الرؤية الوحيدة التي تعد الطفل البريء بالعدل والعوض الأبدي.',
      },
    ],
    sections: {
      introduction:
        'في رواية *الإخوة كارامازوف* لـ**دوستويفسكي**، يرمي «إيفان» بورقته الأقوى على الإطلاق: **«كيف يُبنى تناغم الكون على دمعة طفل بريء واحد؟»** وهذه ليست مجرد حجة فلسفية باردة، بل **جرح إنساني حقيقي** لا يُعالَج بالعبارات القاسية أو السطحية، بل يحتاج إلى **صدقٍ أخلاقي ورؤية أوسع من قبر الدنيا الضيق**!',
      disputePoint:
        'هل يتنافى تألّم طفلٍ بريء مع **عدالة الله ورحمته** إذا أُخذت الدنيا بمعزل عن الآخرة؟ وكيف يبدو مشهد الطفل نفسه في ميزان **الإيمان مقابل الإلحاد المادي**؟',
      strongestObjection:
        'يقول المعترض: «حتى لو عوّض الله الطفل لاحقاً في الجنة، فلماذا احتاج الطفل أن يتألّم ابتداءً في طفولته؟ ألا يكفي أنه لم يذنب حتى يُبتلى؟»',
      historicalBackground:
        'ميّز علماء المسلمين دوماً بين **العذاب (العقوبة على ذنب)** وبين **الألم والابتلاء (الذي ليس عقوبة)**. فالشريعة ترفع القلم عن الطفل والمجنون رفعاً تاماً! ومن ثم، فإن تألم الطفل في الدنيا بسبب مرض أو حادث أو ظلم إنسان لا يصدر أبداً كـ«عقوبة على ذنب لم يرتكبه». كما أن **أشدّ المخلوقات بلاءً في العقيدة الإسلامية هم الأنبياء أنفسهم** — وهم أحب الخلق إلى الله! — مما يهدم فكرة أن الألم علامة غضب إلهي.',
      assumptionsAnalysis:
        'ينكشف الفرق العميق بين النظرة الإيمانية والمادية أمام ألم الأبرياء عبر ثلاث نقاط جوهرية:\n١. **نسبة ظلم البشر إلى خالق البشر:** أكثر مآسي الأطفال اليوم — **المجاعات في بلاد غنية بالموارد، والقصف، والحروب، والإهمال، والتنكيل** — هي من **صنع جشع الإنسان وظلمه** لا من فعل الطبيعة وحدها! فالله منح البشر العقل والرحمة والمال الكافي لإطعام كل طفل في الأرض، ثم إذا استكبر المجرمون وطغوا تساءل البعض: «أين الله؟» وهو سؤال مقلوب، فالسؤال الحق هو: **أين العدل والمسؤولية البشرية، ومتى يحاسب الله أولئك الظلمة؟** والعدل الإلهي يمهل ولا يهمل.\n٢. **وعد الجبر والتعويض الكامل لا يُقاس بالزمن الدنيوي:** تخيّل لو عاش طفلٌ سنةً مؤلمة ثم أُعطي **خلوداً لا ينتهي في نعيمٍ وفرحٍ وسلامٍ** مع أحبته ينسي فيه الألم بلحظة! بالنسبة للحظة الموت المحدودة إلى **الأبدية اللانهائية**، فإن نسبة الألم تؤول رياضياً إلى **الصفر المطلق**! أما في الرؤية الإلحادية، فإن حياة الطفل تنتهي **بالعدم التام** وتضيع دمعته بلا معنى!\n٣. **إثارة روح التضامن والرحمة في الأمة:** كثيراً ما يكون بلاء الأبرياء مرآةً **تُظهر معدن المجتمع البشري وتدفع العلماء والأطباء إلى اكتشاف العلاجات والأمهات والآباء إلى ذروة الإيثار والرحمة**؛ فثواب الصبر والتكافل يُبنى في خضم تلك الاختبارات القاسية.',
      logicalAnalysis:
        'إن الإلحاد لا يقدّم للطفل المتألم حلاً؛ إنه **لا يُشفي مريضاً واحداً، ولا يُوقف حرباً، ولا يعيد طفلاً لأمه**! كل ما يفعله الإلحاد هو **سرقة العزاء الأخير والأمل العادل** من قلب ذلك الطفل ووالديه، وإخبارهم ببرود: «هذا مجرد خطأ في الجينات والكيمياء والطبيعة العمياء، ولن يرى طفلك عدلاً ولا تعويضاً أبداً!» أما الإيمان فيمنحه **العدل المطلق والجبر الكامل والخلود مع من يحب**.',
      quranHadithEvidence:
        '- قوله تعالى مؤكّداً تنزيهه التام عن أي ظلم: ﴿وَمَا رَبُّكَ بِظَلَّامٍ لِّلْعَبِيدِ﴾ [فصلت: ٤٦]، وقوله: ﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾ [البقرة: ٢٨٦].\n- حديث صحيح مسلم المزلزل في ميزان العدل والتعويض الأخروي: «يُؤْتَى بِأَشَدِّ النَّاسِ بُؤْسًا فِي الدُّنْيَا، مِنْ أَهْلِ الْجَنَّةِ، فَيُصْبَغُ صَبْغَةً فِي الْجَنَّةِ، فَيُقَالُ لَهُ: يَا ابْنَ آدَمَ، هَلْ رَأَيْتَ بُؤْسًا قَطُّ؟ هَلْ مَرَّ بِكَ شِدَّةٌ قَطُّ؟ فَيَقُولُ: لَا، وَاللَّهِ يَا رَبِّ، مَا مَرَّ بِي بُؤْسٌ قَطُّ، وَلَا رَأَيْتُ شِدَّةً قَطُّ»!\n- وحديث الرؤيا النبوية في صحيح البخاري حيث رأى النبي ﷺ **إبراهيم عليه السلام في الجنة وحوله أولاد الناس** (بما فيهم أولاد المسلمين وغير المسلمين) يتكفلهم في النعيم الأبدي!',
      scientificHistoricalEvidence:
        'قرّر **الإمام ابن تيمية** و**الإمام النووي** و**الحافظ ابن حجر** (في *فتح الباري*) في شرح حديث رؤيا النبي ﷺ أن **الفطرة التي يُولد عليها كل طفل تضمن له الرحمة والعناية الإلهية**، كما حلّل **ابن قيم الجوزية** في *طريق الهجرتين* مسألة أطفال غير المسلمين بأسلوب عميق يرجّح العدل والرحمة الواسعة. وقد ردّ الفيلسوف المعاصر **وليم لين كريغ** وآخرون على معضلة إيفان كارامازوف بالتفريق بين **المشكلة الفكرية للشر** وبين **المشكلة الشعورية التي لا يداويها سوى يقين المحبة الإلهية والآخرة**.',
      counterObjections:
        'قد يقول قائل: «هذا التعويض يرضي العقل، لكن ألم الأم التي فقدت رضيعها يظل قاسياً لا يُحتمل!»\nوالجواب: الإسلام **لا يُنكر دمعة الأم ولا يُحجّر عليها**! فقد بكى النبي ﷺ حين مات ابنه **إبراهيم** وقال بصدق وحنان: «إِنَّ الْعَيْنَ تَدْمَعُ، وَالْقَلْبَ يَحْزَنُ، وَلَا نَقُولُ إِلَّا مَا يُرْضِي رَبَّنَا، وَإِنَّا بِفِرَاقِكَ يَا إِبْرَاهِيمُ لَمَحْزُونُونَ» (متفق عليه). لكنه يمنح تلك الأم الوعد بأن **الفراق مؤقت وأن اللقاء في دار الخلود محقق لا ريب فيه**.',
      conclusion:
        'دمعة الطفل البريء هي أصدق سؤال يواجه القلب البشري، ولا يملك **الإلحاد** أمامها إلا الصمت والعدم البارد؛ بينما يجيب **الإسلام** بأن **الطفل مبرّأ معصوم لا يُعاقَب بذنب، وأنه مكفول في الجنة بعوض أبدي ينسي لحظة الألم تماماً، وأن كل ظالم سيلقى حسابه العادل بلا إفلات**.',
    },
    references: [
      {
        id: 'ref-ic-1',
        title: 'صحيح مسلم (كتاب صفة القيامة والجنة والنار)',
        author: 'الإمام مسلم بن الحجاج (ت ٢٦١هـ)',
        work: 'مصادر الحديث الصحيحة',
        details: 'حديث «يؤتى بأشد الناس بؤساً في الدنيا...» الذي يجسد تمام التعويض الأخروي وإمحاء أثر البلاء.',
        kind: 'primary',
      },
      {
        id: 'ref-ic-2',
        title: 'طريق الهجرتين وباب السعادتين (مسألة أطفال الناس ومصيرهم)',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'العقيدة والتزكية',
        details: 'عرض منصف ومفصل للأقوال في مصير الأطفال والرحمة الإلهية الواسعة بهم.',
        kind: 'primary',
      },
      {
        id: 'ref-ic-3',
        title: 'فتح الباري بشرح صحيح البخاري (كتاب التعبير)',
        author: 'الحافظ ابن حجر العسقلاني (ت ٨٥٢هـ)',
        work: 'شروح الحديث',
        details: 'شرح حديث رؤيا النبي إبراهيم عليه السلام محاطاً بأولاد الناس في الجنة وتأصيل رحمة الفطرة.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['natural-evil-earthquakes-and-diseases', 'problem-of-evil', 'hell-eternity-and-divine-mercy-justice'],
    argumentTree: {
      id: 'ic-root',
      label: 'ألم الأطفال والأبرياء',
      role: 'claim',
      summary: 'كيف يجتمع عدل الله مع معاناة طفل لا ذنب له؟',
      epistemicTag: 'philosophical_argument',
      details: 'تمييز بين العقوبة والابتلاء، ووعد الجبر الأبدي في الآخرة.',
      children: [
        {
          id: 'ic-r1',
          label: 'رفع القلم والتعويض اللانهائي في الجنة',
          role: 'response',
          summary: 'الطفل بلا ذنب، وفي صحيح مسلم غمسة واحدة في الجنة تُنسي كل بؤس.',
          epistemicTag: 'established_fact',
          details: 'إضافة إلى رؤيا إبراهيم عليه السلام محاطاً بأولاد الناس في البخاري.',
        },
        {
          id: 'ic-r2',
          label: 'بؤس الإجابة الإلحادية للضحية',
          role: 'response',
          summary: 'المادية لا تعطي الطفل عدلاً ولا عزاءً ولا لقاءً بأمه.',
          epistemicTag: 'philosophical_argument',
          details: 'ومسؤولية الإنسان الأخلاقية في كثير من مآسي الحروب والفقر.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ic-1',
        claim: 'القول إن ألم الأطفال يدل على ظلم إلهي أو عبث كوني بلا عدل',
        supportingEvidence: ['مآسي الأطفال بسبب الأمراض والحروب والكوارث الطبيعية'],
        counterArguments: ['كون الأطفال مرفوعاً عنهم التكليف فلا يُعاقَبون بذنب', 'كون معظم الكوارث الغذائية والحربية من صنع الإنسان نفسه', 'وعد الجنة الفوري والغمسة التي تنسي كل شدة في صحيح مسلم', 'فشل الإلحاد في منح الضحية أي معنى أو عدالة أو حساب للظالم'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'الحزن الإنساني الفطري على ألم الطفل مشروع ومأجور؛ والمفتاح لفهم العدل هو استكمال الحساب في الآخرة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ic-n1', label: 'ألم الأطفال', type: 'doubt', summary: 'حجة إيفان كارامازوف.', x: 50, y: 18 },
        { id: 'ic-n2', label: 'عوض الجنة التام', type: 'response', summary: 'حديث صحيح مسلم ورفع التكليف.', x: 20, y: 48 },
        { id: 'ic-n3', label: 'عجز الإلحاد', type: 'response', summary: 'غياب العدل والمحاسبة والعزاء.', x: 80, y: 48 },
        { id: 'ic-n4', label: 'ابن القيم', type: 'scholar', summary: 'الرحمة الواسعة بأولاد الناس.', x: 34, y: 78 },
        { id: 'ic-n5', label: 'صحيح البخاري', type: 'source', summary: 'أولاد الناس مع إبراهيم بالجنة.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ic-n1', to: 'ic-n2', relation: 'يجبره' },
        { from: 'ic-n1', to: 'ic-n3', relation: 'يرتد عليه' },
        { from: 'ic-n2', to: 'ic-n4', relation: 'حرّره' },
        { from: 'ic-n2', to: 'ic-n5', relation: 'وثّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'hell-eternity-and-divine-mercy-justice',
    slug: 'hell-eternity-and-divine-mercy-justice',
    title: 'شبهة خلود النار: كيف يلتقي العدل والرحمة الإلهية بعقاب أبدي على ذنب محدود؟',
    subtitle: 'من عظمة الجرم وإصرار النفس المعاندة إلى سعة الرحمة الإلهية ومسألة أهل الفترة',
    topicId: 'predestination-evil',
    difficulty: 'متقدم',
    readingTimeMinutes: 14,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العقيدة والفلسفة',
    summary:
      'يعالج المقال الاعتراض الفلسفي المتكرر: «كيف يكون الإله رحيماً عادلاً ثم يُعاقب إنساناً على حياةٍ عمرها سبعون سنةً بعذاب أبدي لا ينتهي؟» يفكك التحليل مغالطة قياس العقوبة بالمدة الزمنية للذنب فقط، ويشرح سعة الرحمة الإلهية وحكم أهل الفترة الذين لم تبلغهم الحجة، ودلالة الآية ﴿وَلَوْ رُدُّوا لَعَادُوا لِمَا نُهُوا عَنْهُ﴾، مع عرض علمي أمين للخلاف التراثي النادر في مسألة فناء النار.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'لا عذاب قبل قيام الحجة الكاملة',
        category: 'established_fact',
        statement: 'ينصّ القرآن صراحةً على أن الله لا يعذّب أحداً قبل بلوغ الرسالة الصحيحة وإقامة الحجة الواضحة؛ فمن لم تصله الرسالة بوضوح يُمتحن يوم القيامة بعدل تام.',
      },
      {
        label: 'إجماع الجمهور وذكر القول المخالف بأمانة',
        category: 'area_of_disagreement',
        statement: 'اتفق جمهور أهل السنة والأمة على أبدية النار لأهل الكفر المعاند والمستكبر، مع نقل تاريخي موثق عن ابن تيمية وابن القيم لبحث نادر في احتمال فناء النار في آخر الآماد — مع بقاء قول الجمهور هو المعتمد.',
      },
    ],
    sections: {
      introduction:
        'يُعدّ سؤال **«خلود النار»** من أكثر الأسئلة إلحاحاً لدى المتشككين والملحدين وبعض المتدينين أيضاً: **«العدل أن يُكافئ العقابُ حجمَ الجريمة؛ فكيف يستحق كفرٌ استمر خمسين سنةً عذاباً يدوم مليارات السنين بلا نهاية؟»** وهو اعتراض يبدو وجيهاً ظاهرياً حتى نفحص **معايير العدالة الجزائية في العقل والشرع معاً**.',
      disputePoint:
        'هل يُقاس جزاء الجريمة الأخلاقية الكبرى بـ**الزمن الذي استغرقته في الساعة**، أم بـ**جسامة الحق المنتهَك وطبيعة الإرادة المعاندة التي لا ترتدع أبداً**؟',
      strongestObjection:
        'يقول المعترض: «في القوانين البشرية لا يُسجن إنسان إلى الأبد لأن جريمته وقعت في ثانية؛ ولكن الفارق هنا أن الله يُفترض أنه لا نهائي الرحمة، فكيف يرضى ببقاء مخلوق واحد في عذاب لا نهائي إلى الأبد؟»',
      historicalBackground:
        'في كثير من الجدل المعاصر يُخلط بين **العصاة المؤمنين** (الذين يُرجى لهم الغفران والشفاعة ويُخرجون من النار برحمة الله حتى لا يبقى في النار مؤمن واحد) وبين **الكافر المعاند المستكبر** الذي أُقيمت عليه الحجة الواضحة ثم أصرّ على جحد الحق ومحاربته عن علم وكِبر. كما أن **أهل الفترة** — وكل من لم يسمع عن الإسلام بصورة صحيحة ناصعة — لا يُزجّ بهم في النار جزافاً، بل يحكم الله فيهم بعدل ورحمة يقرّها القرآن والسنة!',
      assumptionsAnalysis:
        'يتضح الخلل في شبهة «عقاب لانهائي على ذنب محدود» عبر أربعة أصول عقلية ونقلية:\n١. **الزمن ليس معيار العقوبة في أي قانون عاقل!** لو أطلق قاتل رصاصةً في **ثانية واحدة** ليغتال إنساناً بريئاً، هل يقول قاضٍ عاقل: «لأن الجريمة استغرقت ثانية، نسجنك ثانية واحدة فقط!»؟ بالطبع لا! بل يُعاقب بالسجن المؤبد أو الإعدام؛ لأن الميزان هو **قدر الحق المنتهَك (حياة إنسان)** لا **مدة الضغط على الزناد**! فكيف بجحود **حق الخالق اللانهائي في الكمال والإنعام** بعد وضوح البرهان؟\n٢. **الأبدية ترتبط بوجهة القلب المستمر لا بحساب السنين:** يقدّم القرآن تعليلاً نفسياً وفلسفياً مدهشاً في سورة الأنعام (٢٨): ﴿وَلَوْ رُدُّوا لَعَادُوا لِمَا نُهُوا عَنْهُ﴾! أي إن النفس المستكبرة التي ختمت على قلبها بالكفر والعدوان **لو أُعطيت عمراً لانهائياً في الدنيا لما اختارت إلا الكفر والجحد إلى الأبد**؛ فلم يكن كفرها عابراً في لحظة ضعف، بل اختياراً وجودياً متأصلاً في ذاتها!\n٣. **الرحمة الإلهية لا تلغي العدل:** تخيّل لو قال قاضٍ في محكمة: «أنا رحيم جداً لذلك سأطلق سراح كل قاتل وسفاح بلا حساب!» هل نسمّيه رحيماً أم ظالماً متواطئاً؟ إن **العدل** يقتضي وجود **حساب حقيقي لمرتكبي الجرائم العظمى** (كالطغاة الذين أبادوا الملايين)، كما يقتضي عدم مساواة **المظلوم الصابر بالجلاد المجرم**!\n٤. **غلبة الرحمة وسعة باب المغفرة:** في الحديث القدسي الصحيح: **«إِنَّ رَحْمَتِي تَغْلِبُ غَضَبِي»**؛ وفي الصحيحين يخرج من النار بالشفاعة وبرحمة الله من كان في قلبه **مثقال ذرة من إيمان**! أما من لم تبلغه الحجة الصحيحة فـ**معفوّ عنه من العقاب غير المعلَّل** (﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾).',
      logicalAnalysis:
        'الخلط بين **العفو المرجو** وبين **إلغاء مبدأ العقاب الجاد** يفرغ الحياة من المسؤولية الأخلاقية. وقد قدّم **العلامة ابن القيم** و**شيخ الإسلام ابن تيمية** نقاشاً فلسفياً بالغ الجرأة والعمق في *شفاء العليل* و*الرد على من قال بفناء الجنة والنار* حين ميّزا بين **أبدية الجنة** (الثابتة يقيناً بنص غير مشروط) وبين **أبدية النار** التي يقرّ بها **جمهور أهل السنة والمحققين** باعتبارها جزاءً أزلياً للنفوس المستكبرة المعاندة.',
      quranHadithEvidence:
        '- شرط قيام الحجة قبل أي عذاب: ﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾ [الإسراء: ١٥].\n- بيان طبيعة المعاند الذي لو عاد للدنيا لكرر كفره: ﴿وَلَوْ رُدُّوا لَعَادُوا لِمَا نُهُوا عَنْهُ وَإِنَّهُمْ لَكَاذِبُونَ﴾ [الأنعام: ٢٨].\n- سعة الرحمة الإلهية: ﴿وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ﴾ [الأعراف: ١٥٦]، والحديث القدسي في البخاري ومسلم: «إِنَّ رَحْمَتِي تَغْلِبُ غَضَبِي» (وفي رواية: «سَبَقَتْ غَضَبِي»).',
      scientificHistoricalEvidence:
        'تُوثق كتب العقيدة والتاريخ الفكري (مثل *شرح العقيدة الطحاوية* لابن أبي العز الحنفي و*مجموع الفتاوى* و*شفاء العليل*) أن **الجمهور الأعظم من علماء الإسلام** قرّروا خلود أهل النار المستكبرين مع **يقين تام بعدل الله ورحمته وانتفاء الظلم** (فلا يدخلها إلا من قامت عليه الحجة الكاملة ورفضها كِبراً). كما يُعرض بأمانة علمية قولُ أقلية من المحققين ناقشت مسألة فناء النار اعتماداً على آثار موقوفة عن بعض الصحابة والتابعين — مع بيان أن **المعتمد عند الجمهور هو الأبدية** للنفوس المعاندة التي تصرّ على العداء لله والحق.',
      counterObjections:
        'قد يقول قائل: «هل يعني هذا أن كل شخص غير مسلم عاش طيباً ومات وهو يجهل حقيقة الإسلام سيعذّب في النار للأبد؟»\nوالجواب القاطع: **كلا!** قال **الغزالي** في *فيصل التفرقة بين الإسلام والزندقة* و**ابن تيمية** و**ابن القيم**: من لم تصله رسالة الإسلام **صحيحةً نقيّةً مشوّقة** (بل سمع بها مشوّهة منفّرة فلم يقم عليه البرهان الحقيقي)، فحكمه **حكم أهل الفترة**، يختبره الله يوم القيامة بعدله ورحمته، فلا يُعذَّب أحد إلا عن **جحدٍ بعد معرفة وبرهان**!',
      conclusion:
        'ليست النار في الإسلام ساحةً للانتقام العبثي ضد الجهّال أو الضعفاء، بل **ميزان عدلٍ مهيب للمستكبرين والمعاندين الذين يصرّون على حرب الحق بعد وضوح البرهان**؛ ولا تلغي أبداً أن **رحمة الله تغلب غضبه، وأنه لا يعذّب أحداً قبل قيام الحجة الكاملة، وأن الجنة أوسع وأكثر أهلاً وأدوم فضلاً**.',
    },
    references: [
      {
        id: 'ref-hh-1',
        title: 'فيصل التفرقة بين الإسلام والزندقة (فصل سعة رحمة الله في غير المسلمين)',
        author: 'الإمام أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'العقيدة وأصول الفكر',
        details: 'تقرير جليّ بأن من لم يبلغه الإسلام على وجهه الصحيح معذور ومشمول بعدل الله ورحمته.',
        kind: 'primary',
      },
      {
        id: 'ref-hh-2',
        title: 'شفاء العليل / حادي الأرواح إلى بلاد الأفراح',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'العقيدة والحكمة الإلهية',
        details: 'مناقشة عقلية ونقلية واسعة للعدل الإلهي والرحمة والآراء الواردة في أمد العقوبة.',
        kind: 'primary',
      },
      {
        id: 'ref-hh-3',
        title: 'شرح العقيدة الطحاوية',
        author: 'الإمام ابن أبي العز الحنفي (ت ٧٩٢هـ)',
        work: 'العقيدة الإسلامية',
        details: 'عرض محرّر لمذهب جمهور أهل السنة في خلود النار للجاحد المعاند وبيان وجه الخلاف التراثي النادر.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['innocent-children-suffering-and-afterlife-justice', 'guidance-misguidance-and-divine-fairness', 'problem-of-evil'],
    argumentTree: {
      id: 'hh-root',
      label: 'شبهة خلود النار',
      role: 'claim',
      summary: 'كيف يتسق عقاب أبدي مع رحمة الله وعدله؟',
      epistemicTag: 'area_of_disagreement',
      details: 'عظمة الحق المنتهَك، إصرار النفس المعاندة، وسعة الرحمة لأهل الفترة.',
      children: [
        {
          id: 'hh-r1',
          label: 'الجزاء على قدر الجرم والإصرار لا الساعة',
          role: 'response',
          summary: 'الأنعام ٢٨: ولو ردّوا لعادوا لما نهوا عنه.',
          epistemicTag: 'philosophical_argument',
          details: 'إضافة لبطلان قياس العقوبة بمدة الجريمة في القوانين البشرية نفسها.',
        },
        {
          id: 'hh-r2',
          label: 'شروط قيام الحجة وغلبة الرحمة',
          role: 'response',
          summary: 'عذر أهل الفترة (الغزالي) والشفاعة وإخراج الموحّدين.',
          epistemicTag: 'established_fact',
          details: 'مع الإشارة الأمينة إلى قول الجمهور وخلاف تراثي نادر حول الفناء.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-hh-1',
        claim: 'القول إن خلود النار ظلمٌ لا يجتمع مع رحمة الله وعدله المطلقين',
        supportingEvidence: ['مقارنة المدة الزمنية المحدودة للعمر الدنيوي بخلود العقوبة'],
        counterArguments: ['عدم قياس العقوبة بالزمن في أي قانون (جريمة القتل في ثانية)', 'تصريح القرآن بأن المعاند لو أُعيد للدنيا لعاد إلى كفره (الأنعام: ٢٨)', 'عدم تعذيب من لم تبلغه الحجة الصحيحة (الإسراء: ١٥ وتقرير الغزالي)', 'حديث «إن رحمتي تغلب غضبي» وإخراج أهل التوحيد بالشفاعة'],
        sourceQuality: 'موثق مع تعدد القراءات',
        certaintyDegree: 'مسألة خلافية معتبرة',
        epistemicNote: 'قول الجمهور هو الأبدية للكافر المعاند؛ والأمانة العلمية تقتضي ذكر وجود بحث تراثي نادر دون جعله المعتمد.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'hh-n1', label: 'شبهة خلود النار', type: 'doubt', summary: 'عقاب أبدي على ذنب محدود.', x: 50, y: 18 },
        { id: 'hh-n2', label: 'الأنعام: ٢٨', type: 'source', summary: 'طبيعة الإصرار الأبدي للكفر.', x: 20, y: 48 },
        { id: 'hh-n3', label: 'أهل الفترة', type: 'response', summary: 'لا عذاب قبل قيام الحجة.', x: 80, y: 48 },
        { id: 'hh-n4', label: 'الإمام الغزالي', type: 'scholar', summary: 'سعة الرحمة في فيصل التفرقة.', x: 34, y: 78 },
        { id: 'hh-n5', label: 'ابن أبي العز', type: 'scholar', summary: 'مذهب الجمهور في العدل.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'hh-n1', to: 'hh-n2', relation: 'يجيب عليه' },
        { from: 'hh-n1', to: 'hh-n3', relation: 'يضبطه' },
        { from: 'hh-n3', to: 'hh-n4', relation: 'حرّره' },
        { from: 'hh-n2', to: 'hh-n5', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'guidance-misguidance-and-divine-fairness',
    slug: 'guidance-misguidance-and-divine-fairness',
    title: 'شبهة «يُضلّ من يشاء ويهدي من يشاء»: هل الله يظلم من يكتب لهم الضلال؟',
    subtitle: 'التفريق الحاسم بين هداية الدلالة العامة وهداية التوفيق، وأن الإضلال جزاءٌ لزيغ الاختيار الأول',
    topicId: 'predestination-evil',
    difficulty: 'متوسط',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العقيدة والفلسفة',
    summary:
      'يعالج المقال الإشكال المتكرر حول الآيات القرآنية التي تنسب الهداية والإضلال إلى مشيئة الله مثل «يضل من يشاء ويهدي من يشاء»، موضحاً عبر نصوص القرآن ذاته أن المشيئة الإلهية مرتبطة بحكمة وعدل لا بعشوائية، وأن الإضلال الإلهي يكون دائماً عقوبةً لاحقة لاختيار العبد الفسق والإعراض والكِبر أولاً.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'اقتران الإضلال في القرآن بسبق الزيغ والفسق من العبد',
        category: 'established_fact',
        statement: 'كل آية تفسّر سبب الإضلال في القرآن تُرجعه إلى اختيار العبد نفسه: الفسق، الكِبر، الظلم، واستحباب العمى على الهدى — فلا يوجد إضلال عبثي لأحد.',
      },
      {
        label: 'التفريق بين هداية البيان وهداية التوفيق',
        category: 'scholarly_interpretation',
        statement: 'فرّق المفسرون (كالطبري وابن كثير والرازي وابن تيمية) بين هداية الدلالة والإرشاد (المتاحة لجميع الخلق) وبين هداية التوفيق والتثبيت (الموهوبة لمن صدق وأقبل).',
      },
    ],
    sections: {
      introduction:
        'يقرأ كثير من المتشككين عباراتٍ قرآنية مثل **«يُضلّ من يشاء ويهدي من يشاء»** ثم يخلصون إلى استنتاج متسرع: **«إن كان الله هو الذي أراد لبعض الناس الضلال والهلاك، فكيف يحاسبهم ويعذبهم على أمر كتبه هو عليهم؟»** والحلّ المذهل موجودٌ داخل **القرآن نفسه** بمجرد جمع الآيات معاً بدلاً من قراءة آية واحدة معزولة!',
      disputePoint:
        'هل الهداية والإضلال في القرآن **قرارٌ عشوائيّ يُفرض قسراً على الإنسان** قبل اختياره، أم **سنّة إلهية عادلة تزيد المهتدي الصادق هدىً، وتُسلّم المعرض المتكبّر لهواه بعد رفضه للبيان**؟',
      strongestObjection:
        'يقول المعترض: «حتى لو قيل إنه أضلّهم بسبب زيغهم، فإن الله نفسه هو الذي خلق إرادتهم وقدّر أن يزيغوا! ألا يعود الأمر في النهاية إليه وحده؟»',
      historicalBackground:
        'خاض المسلمون الأوائل نقاشاً فكرياً عميقاً حول هذه القضية (بين **الجبرية** التي ألغت إرادة الإنسان، و**القدرية** التي أخرجت أفعال العباد عن علم الله ومشيئته!). واهتدى **أهل السنة والجماعة** (الأشاعرة والماتريدية وأهل الحديث) إلى المسار المتوازن: **لله المشيئة العليا والخلق والعلم، وللإنسان إرادة حقيقية واختيارٌ فعليّ يُكسبه المسؤولية والثواب والعقاب**.',
      assumptionsAnalysis:
        'يزول الإشكال تماماً حين نقرأ القرآن وفق منهج «تفسير القرآن بالقرآن» عبر ثلاث حقائق ناصعة:\n١. **معنى «من يشاء» في القرآن:** لا تعني «مشيئةً عبثيةً بلا سبب»، بل **«مشيئة تابعة للحكمة والعدل المطلق»**! بدليل أن الله هو الذي قيّدها صراحةً في آيات أخرى مفسّرة لها!\n٢. **النصوص الصريحة التي تحدد سبب الإضلال:** يخبرنا القرآن أن الإضلال **ردّ فعل عدليّ** على اختيار العبد المعاند: ﴿فَلَمَّا زَاغُوا أَزَاغَ اللَّهُ قُلُوبَهُمْ﴾ [الصف: ٥]، و﴿وَمَا يُضِلُّ بِهِ إِلَّا الْفَاسِقِينَ﴾ [البقرة: ٢٦]، و﴿وَأَمَّا ثَمُودُ فَهَدَيْنَاهُمْ فَاسْتَحَبُّوا الْعَمَىٰ عَلَى الْهُدَىٰ﴾ [فصلت: ١٧]! انظر إلى ترتيب الزمن في الآية: **«فلمّا زاغوا»** (أولاً من الإنسان!) ثم **«أزاغ الله قلوبهم»** (ثانياً عقوبةً عادلة!).\n٣. **نوعا الهداية (الدلالة مقابل التوفيق):**\n   - **هداية الدلالة والبيان:** إرسال الرسل وإنزال الكتب ومنح العقل والفطرة؛ وهذه **مبذولة لكل إنسان** (﴿وَهَدَيْنَاهُ النَّجْدَيْنِ﴾).\n   - **هداية التوفيق والإعانة:** زيادة النور وتثبيت القلب؛ وهذه **لا يحرم منها الله طالباً صادقاً للحق** (﴿وَالَّذِينَ اهْتَدَوْا زَادَهُمْ هُدًى وَآتَاهُمْ تَقْوَاهُمْ﴾ [محمد: ١٧])!',
      logicalAnalysis:
        'تخيّل أستاذاً جامعياً عبقرياً يمتلك منهجاً واضحاً ويمنح كل طالب الكتب والشرح الكامل (**هداية الدلالة**). الطالب المجتهد الذي يسأل ويبحث بصدق يُزيده الأستاذ إشرافاً وعناية (**هداية التوفيق**). أما الطالب الذي يُمزق الكتاب ويغش ويسخر من الدرس، فيتركه الأستاذ لاختياره ويُرسبه في الامتحان (**الإضلال الجزائي = الخذلان والتخلية**)! هل ظلمه الأستاذ حين تركه لنتيجة اختياره؟',
      quranHadithEvidence:
        '- قوله تعالى في ترتيب الزيغ البشري أولاً: ﴿فَلَمَّا زَاغُوا أَزَاغَ اللَّهُ قُلُوبَهُمْ ۚ وَاللَّهُ لَا يَهْدِي الْقَوْمَ الْفَاسِقِينَ﴾ [الصف: ٥].\n- وقوله في تبرئة الله من ظلم أحد: ﴿وَمَا يُضِلُّ بِهِ إِلَّا الْفَاسِقِينَ﴾ [البقرة: ٢٦]، و﴿وَمَا ظَلَمَهُمُ اللَّهُ وَلَٰكِن كَانُوا أَنفُسَهُمْ يَظْلِمُونَ﴾ [النحل: ٣٣].\n- وفي بيان سبق إرادة ثمود للعمى رغم بيان الهدى: ﴿وَأَمَّا ثَمُودُ فَهَدَيْنَاهُمْ فَاسْتَحَبُّوا الْعَمَىٰ عَلَى الْهُدَىٰ﴾ [فصلت: ١٧].\n- وفي زيادة المهتدي هدىً: ﴿وَالَّذِينَ اهْتَدَوْا زَادَهُمْ هُدًى وَآتَاهُمْ تَقْوَاهُمْ﴾ [محمد: ١٧].',
      scientificHistoricalEvidence:
        'يُجمع كبار المفسرين — **الطبري** في *جامع البيان*، و**القرطبي**، و**ابن كثير**، و**الفخر الرازي** في *مفاتيح الغيب*، و**ابن عاشور** — على أن معنى «إضلال الله» للعاصي هو **الخذلان وسلب التوفيق بعد اختيار العبد طريق الضلال عن بصيرة وعناد**، لا إلزام البريء المستقيم بالمعصية. وقد قرّر **الإمام الطحاوي** أن القدر سرٌّ متوازن لا يُسقط مسؤولية الإنسان ولا ينتقص كمال علم الله.',
      counterObjections:
        'قد يسأل سائل: «ألا يعني ذلك أنني عاجز عن الهداية بنفسي ما دام التوفيق بيد الله؟»\nوالجواب: بل **الصدق في البحث والانكسار وطلب الحق** هو **المفتاح الذي ضمن الله به التوفيق**! قال تعالى: ﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾ — فلم يردَّ الله في التاريخ باحثاً صادقاً يطرق بابه بتواضع وإخلاص.',
      conclusion:
        'ليست مشيئة الله في الهداية والإضلال قدحاً في العدل ولا إكراهاً للأبرياء على الكفر، بل هي **سنّة إلهية عادلة تكافئ الصادق بزيادة التوفيق وتُخلي المعرض المتكبّر لخياره الحر**، مع بقاء باب البيان والتوبة مفتوحاً حتى اللحظة الأخيرة.',
    },
    references: [
      {
        id: 'ref-gm-1',
        title: 'جامع البيان عن تأويل آي القرآن (البقرة: ٢٦ والصف: ٥)',
        author: 'الإمام محمد بن جرير الطبري (ت ٣١٠هـ)',
        work: 'التفسير بالمأثور',
        details: 'تفسير الإضلال بأنه خذلان الفاسقين بعد سبق إعراضهم وتمرّدهم عن الحق.',
        kind: 'primary',
      },
      {
        id: 'ref-gm-2',
        title: 'تفسير القرآن العظيم (فصلت: ١٧ ومحمد: ١٧)',
        author: 'الحافظ إسماعيل بن كثير (ت ٧٧٤هـ)',
        work: 'التفسير بالمأثور',
        details: 'التفريق الدقيق بين هداية الدلالة المبذولة للجميع وهداية التوفيق الممنوحة للمقبلين.',
        kind: 'primary',
      },
      {
        id: 'ref-gm-3',
        title: 'العقيدة الطحاوية وشرحها',
        author: 'الإمام أبو جعفر الطحاوي (ت ٣٢١هـ)',
        work: 'العقيدة الإسلامية',
        details: 'الموقف الوسطي المتوازن بين الجبرية والقدرية وإثبات مسؤولية العبد مع علم الله المحيط.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['predestination-free-will', 'hiddenness-of-god-and-purpose-of-test', 'hell-eternity-and-divine-mercy-justice'],
    argumentTree: {
      id: 'gm-root',
      label: 'شبهة «يُضلّ من يشاء»',
      role: 'claim',
      summary: 'هل يُجبر الله الناس على الضلال ثم يحاسبهم عليه؟',
      epistemicTag: 'established_fact',
      details: 'جمع الآيات معاً يكشف اقتران الإضلال بسبق اختيار الفسق والعناد.',
      children: [
        {
          id: 'gm-r1',
          label: 'سبق اختيار العبد للزيغ والفسق',
          role: 'response',
          summary: '«فلما زاغوا أزاغ الله قلوبهم» و«فاستحبوا العمى على الهدى».',
          epistemicTag: 'established_fact',
          details: 'الإضلال الإلهي عقوبة عدلية بالخذلان لا فرض عبثي على بريء.',
        },
        {
          id: 'gm-r2',
          label: 'الفرق بين هداية البيان والتوفيق',
          role: 'response',
          summary: 'البيان مبذول للجميع، والتوفيق مضمون لكل باحث صادق.',
          epistemicTag: 'scholarly_interpretation',
          details: 'تقرير الطبري وابن كثير والرازي في المنهج القرآني المتكامل.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-gm-1',
        claim: 'القول إن القرآن ينسب إضلال الأبرياء ظلماً لمشيئة الله العشوائية',
        supportingEvidence: ['اجتزاء عبارة «يُضلّ من يشاء» دون قراءة الآيات المفسّرة لها'],
        counterArguments: ['تصريح القرآن بأن الإضلال لا يكون إلا للفاسقين وبعد سبق الزيغ', 'إثبات منح البيان لقوم ثمود ثم اختيارهم العمى بإرادتهم', 'وعد الله بزيادة المهتدين هدىً لمن جاهد بصدق', 'تفسير الأئمة (الطبري وابن كثير) للإضلال بأنه التخلية والخذلان'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'جمع آيات القرآن المتكاملة يبطل الفهم الجبري الذي يسقط العدل الإلهي.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'gm-n1', label: 'شبهة الإضلال', type: 'doubt', summary: 'دعوى الجبرية والظلم.', x: 50, y: 18 },
        { id: 'gm-n2', label: 'الصف: ٥ وفصلت: ١٧', type: 'source', summary: 'سبق اختيار العبد للزيغ.', x: 20, y: 48 },
        { id: 'gm-n3', label: 'البيان ≠ التوفيق', type: 'response', summary: 'إتاحة الدليل للجميع.', x: 80, y: 48 },
        { id: 'gm-n4', label: 'الإمام الطبري', type: 'scholar', summary: 'الإضلال جزاء وخذلان.', x: 34, y: 78 },
        { id: 'gm-n5', label: 'الطحاوي', type: 'scholar', summary: 'الوسطية بين الجبر والقدر.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'gm-n1', to: 'gm-n2', relation: 'ينقضه' },
        { from: 'gm-n1', to: 'gm-n3', relation: 'يفنّده' },
        { from: 'gm-n2', to: 'gm-n4', relation: 'فسّره' },
        { from: 'gm-n3', to: 'gm-n5', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'hiddenness-of-god-and-purpose-of-test',
    slug: 'hiddenness-of-god-and-purpose-of-test',
    title: 'حكمة اختبار الدنيا والاحتجاب الإلهي: لماذا لا يظهر الله عياناً ليزول الشك؟',
    subtitle: 'تفكيك حجة «الاحتجاب الإلهي» (Divine Hiddenness) وبيان لماذا يُفسد الإجبار البصري معنى الإيمان والحرية',
    topicId: 'predestination-evil',
    difficulty: 'متقدم',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العقيدة والفلسفة',
    summary:
      'يفنّد المقال حجة «الاحتجاب الإلهي» التي طوّرها الفيلسوف جون شيلينبرغ (لو كان الله موجوداً ومُحباً لأظهر نفسه بيقين بصري لكل إنسان فلا يبقى ملحد غير مكابر!). يوضّح البحث أن الرؤية القاهرة تسلب حرية الاختيار وتحوّل الطاعة إلى رد فعل غريزي كالتنفس، بينما وازن القرآن بين وفرة الأدلة الكونية والعقلية والفطرية الكافية للصدق وبين إبقاء حيزٍ للحرية والامتحان.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'فرقٌ جوهري بين «الإيمان بالغيب عن برهان» وبين «الاضطرار البصري»',
        category: 'philosophical_argument',
        statement: 'ظهور الإله القاهر عياناً في السماء يُلغي معنى الاختبار الأخلاقي والعبادة الطوعية، ويجعل التسليم اضطراراً قسرياً بلا فرق بين الصادق والمتكبر.',
      },
      {
        label: 'الله لم يحتجب عن البراهين بل احتجب عن الإكراه',
        category: 'established_fact',
        statement: 'يؤكد القرآن أن أدلة الوجود والنظام في الآفاق والأنفس والفطرة جلية لا تُنكر لمن نظر بعقل منصف، وإنما غاب الإجبار الحسي المباشر لحكمة الاختبار.',
      },
    ],
    sections: {
      introduction:
        'يتساءل كثير من الباحثين بصدق: **«إذا كان الله يريد لنا الهداية ويرضى لنا الإيمان، فلماذا لا يكتب اسمه في السماء بحروف نورانية واضحة، أو يكلمنا مباشرةً صوتاً وصورةً، فينتهي الإلحاد والجدال في ثانية واحدة؟»** وهي الحجة المعروفة أكاديمياً باسم **حجة الاحتجاب الإلهي (Divine Hiddenness)**.',
      disputePoint:
        'هل غياب الرؤية الحسية القاهرة لله في الدنيا **برهان على عدم وجوده**، أم أنه **شرطٌ ضروري لحماية حرية الإرادة وقيمة الإيمان والابتلاء الأخلاقي**؟',
      strongestObjection:
        'صاغ الفيلسوف **جون شيلينبرغ** الحجة بقوله: «الأب المحبّ لا يختبئ عن أبنائه إذا كان يريد علاقةً معهم؛ ووجود شخص واحد فقط لا يؤمن رغم رغبته الصادقة في الحق يكفي لإثبات أن الله لا يظهر نفسه كما يجب!»',
      historicalBackground:
        'أثار القرآن الكريم نفسه هذا المطلب البشري القديم حرفياً قبل **شيلينبرغ** بقرون! فقد طلب المشركون أن ينزل الله بنفسه أو يُرسل ملاكاً مرئياً ليوقنوا! لكن التاريخ الديني والقرآني يكشف **مفارقة نفسية عميقة**: حتى حين رأت الأمم السابقة **المعجزات المادية القاهرة** (كفلق البحر، وإحياء الموتى، والمائدة)، لم يُسلم الجميع؛ لأن **الكِبر ورفض الخضوع للحق ليس دائماً نقصاً في المعلومات، بل قد يكون مشكلةً في الإرادة والأخلاق!**',
      assumptionsAnalysis:
        'تنكشف هشاشة اعتراض الاحتجاب الإلهي عبر أربع حقائق:\n١. **الفرق بين «معرفة الوجود» و«الإذعان القلبي»:** لو انشقت السماء فجأة ورأى كل بشر عرش الخالق بجبروته، فلن يعود أمام أحد مجالٌ لاختيار الصدق أو الإنصاف أو المحبة؛ بل سيخرّ الطاغية والصادق على السواء سجداً من **الرعب والاضطرار الغريزي**! فتفقد الحياة معناها كاختبار، ويصبح الإيمان كالاعتراف بوجود الجاذبية — لا فضيلة فيه ولا اختيار!\n٢. **خلطٌ بين «الإخفاء» وبين «الكفاية المعرفية»:** إن الله ليس مختفياً عن الباحث المنصف! فأنت لا ترى **الجاذبية ولا عقلك ولا الوعي ولا النية** بالعين المجردة، لكنك **تستدل عليها بيقين من آثارها الواضحة**! كذلك ملأ الله الكون بـ**الضبط الدقيق، وشيفرة الحمض النووي، ونداء الفطرة والأخلاق، ومعجزة القرآن** — أدلةٌ كافيةٌ جداً لإيقاظ القلب الحيّ، لكنها لا تكسر باب الحرية عنوةً!\n٣. **التجربة البشرية تكشف قيمة الغياب الظاهري:** عندما يتقدم شابّ للزواج من فتاة وهو يخفي أنه ملياردير، فإنه يفعل ذلك ليختبر **هل تحبّه لذاته أم لماله؟** وكذلك يعطي الله عبده فسحةً من الستر الحسي ليظهر **من يحبّ الحق والعدل والجمال لذاته، ومن لا يركع إلا أمام السوط والبطش!**\n٤. **وهم «عدم الإيمان غير المكابر»:** يقرّ كثير من فلاسفة الدين (مثل **بول موزر** و**آلفين بلانتينغا**) أن من يُعرض عن البحث الصادق أو يطالب بمعجزة على مقاسه الشخصي أو يربط إيمانه برفض التكليف الأخلاقي لا يمثّل حقاً حالةً نقية من البحث؛ أما **الباحث الصادق المتواضع** فقد وعده الله بالهداية قبل نهاية عمره!',
      logicalAnalysis:
        'الإرادة الإلهية ليست مضطرة لاختيار «الاستعراض البصري القاهر» لتحقيق الحب؛ بل **كل علاقة إنسانية سامية** (الصداقة، الزواج، الإخلاص، التضحية) **تفقد جوهرها فوراً لو أُديرت تحت كاميرا تهديد وتسلّط قاهر**! ولهذا كانت حكمة **الإيمان بالغيب المبني على الدليل العقلي والفطري** أرفع منزلةً بما لا يُقاس من التصديق الاضطراري.',
      quranHadithEvidence:
        '- بيان حكمة الحياة والموت والابتلاء: ﴿الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا﴾ [الملك: ٢].\n- بيان أن الله قادر على الإجبار لو أراد لكنه أراد الإيمان الحر: ﴿وَلَوْ شَاءَ رَبُّكَ لَآمَنَ مَن فِي الْأَرْضِ كُلُّهُمْ جَمِيعًا ۚ أَفَأَنتَ تُكْرِهُ النَّاسَ حَتَّىٰ يَكُونُوا مُؤْمِنِينَ﴾ [يونس: ٩٩].\n- بيان قرب الله من الصادقين رغم غياب الإجبار الحسي: ﴿وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ﴾ [ق: ١٦]، وقوله: ﴿وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ﴾ [البقرة: ١٨٦].',
      scientificHistoricalEvidence:
        'في الفلسفة التحليلية المعاصرة، ردّ **بول موزر** (كتاب *The Elusive God*) و**مايكل موراي** على حجة شيلينبرغ بفكرة **«المسافة المعرفية اللازمة» (Epistemic Distance)**: وهي المسافة الدقيقة التي تحفظ حرية الكائن العاقل بحيث **يستطيع أن يؤمن عن برهان وصدق، دون أن يُسحق بحضور حسي قاهر يُبطل حريته الأخلاقية** — وهو التطابق الكامل مع مفهوم **«الإيمان بالغيب»** في فاتحة سورة البقرة!',
      counterObjections:
        'قد يقول قائل: «لكن ماذا عني أنا؟ أنا أبحث بصدق ولم أجد بعدُ ذلك اليقين الكامل!»\nوالجواب: البحث الصادق المتجرد ليس جريمةً؛ بل هو **أقرب محطة إلى الإيمان**! تدرّج بالمنطق، اقرأ البراهين دون تحيّز، جرّب **الدعاء الصادق** («يا رب، إن كنتَ موجوداً وسمعتني فاهدني إلى الحق الذي يرضيك»)، وتذكّر أن الله وعد ألا يترك طالباً صادقاً في منتصف الطريق.',
      conclusion:
        'لا يحتجب الله عن عيوننا لأنه غير موجود، ولا لأنه يكرهنا، بل لأن **الحضور البصري القاهر يقتل الحرية ويُحيل العبادة إلى غريزة خوف**؛ فأبقى الله الأدلة العقلية والفطرية **ساطعةً بما يكفي لكل قلب صادق**، ومحتجبةً عن الإكراه بما يكفي **ليكون اختيارك للحق حقيقياً ومستحقاً للتكريم**.',
    },
    references: [
      {
        id: 'ref-ex-1',
        title: 'The Elusive God: Reorienting Religious Epistemology',
        author: 'Paul K. Moser',
        work: 'فلسفة الدين ونظرية المعرفة',
        details: 'تفنيد فلسفي عميق لحجة الاحتجاب الإلهي وتوضيح الفارق بين الدليل الكافي والرؤية القاهرة.',
        kind: 'secondary',
      },
      {
        id: 'ref-ex-2',
        title: 'مقدمة في التفسير / التحرير والتنوير (البقرة: ٣ ويونس: ٩٩)',
        author: 'العلامة محمد الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'التفسير والمقاصد',
        details: 'بيان حكمة الإيمان بالغيب وتأسيس حرية الاختيار كمناط للتكليف والتكريم الإنساني.',
        kind: 'primary',
      },
      {
        id: 'ref-ex-3',
        title: 'درء تعارض العقل والنقل',
        author: 'شيخ الإسلام ابن تيمية (ت ٧٢٨هـ)',
        work: 'العقيدة والمنطق الإسلامي',
        details: 'تأصيل تلاقي الفطرة السليمة والعقل الصريح مع دلائل التوحيد والآيات الكونية.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['guidance-misguidance-and-divine-fairness', 'skeptical-theism-and-limits-of-atheist-evil-argument', 'predestination-free-will'],
    argumentTree: {
      id: 'ex-root',
      label: 'حجة الاحتجاب الإلهي',
      role: 'claim',
      summary: 'لماذا لا يظهر الله عياناً ليزول كل شك؟',
      epistemicTag: 'philosophical_argument',
      details: 'المسافة المعرفية اللازمة لصون حرية الاختيار وقيمة الحب الطوعي.',
      children: [
        {
          id: 'ex-r1',
          label: 'الإجبار البصري يُلغي الاختبار الأخلاقي',
          role: 'response',
          summary: 'رؤية الجبروت عياناً تحوّل الإيمان إلى خوف غريزي بلا اختيار.',
          epistemicTag: 'philosophical_argument',
          details: 'القرآن (يونس: ٩٩) يوضح أن المشيئة أرادت إيماناً حراً لا قسرياً.',
        },
        {
          id: 'ex-r2',
          label: 'كفاية الأدلة غير القاهرة',
          role: 'response',
          summary: 'آيات الآفاق والأنفس والفطرة جلية لمن طلب الحق بصدق.',
          epistemicTag: 'established_fact',
          details: 'ردّ بول موزر حول المسافة المعرفية والصدق القلبي.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ex-1',
        claim: 'القول إن عدم ظهور الله حسياً للعيان يبرهن على عدم وجوده',
        supportingEvidence: ['حجة جون شيلينبرغ حول غياب اليقين البصري الفوري للجميع'],
        counterArguments: ['إفساد الرؤية القاهرة لحرية الإرادة وقيمة الإيمان الطوعي', 'تاريخ تكذيب بعض الأمم السابقة حتى بعد رؤية معجزات حسية مدهشة', 'وفرة الأدلة الكونية والعقلية والفطرية الكافية للباحث الصادق', 'ضرورة المسافة المعرفية (بول موزر) لصون العلاقة الحرة'],
        sourceQuality: 'استدلال فلسفي مرجّح',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'طلب الحقيقة الصادق والانفتاح على الدليل هما الجسر الحقيقي لرفع الحجاب لا الاستعراض الحسي القسري.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ex-n1', label: 'الاحتجاب الإلهي', type: 'doubt', summary: 'لماذا لا يظهر الله عياناً؟', x: 50, y: 18 },
        { id: 'ex-n2', label: 'المسافة المعرفية', type: 'response', summary: 'حفظ حرية الاختيار الأخلاقي.', x: 20, y: 48 },
        { id: 'ex-n3', label: 'آيات الآفاق والأنفس', type: 'source', summary: 'أدلة كافية غير قاهرة.', x: 80, y: 48 },
        { id: 'ex-n4', label: 'ابن عاشور', type: 'scholar', summary: 'حكمة الإيمان بالغيب.', x: 34, y: 78 },
        { id: 'ex-n5', label: 'بول موزر', type: 'scholar', summary: 'The Elusive God.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ex-n1', to: 'ex-n2', relation: 'يجيب عليه' },
        { from: 'ex-n1', to: 'ex-n3', relation: 'يفنّده' },
        { from: 'ex-n2', to: 'ex-n5', relation: 'صاغه' },
        { from: 'ex-n3', to: 'ex-n4', relation: 'حرّره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'skeptical-theism-and-limits-of-atheist-evil-argument',
    slug: 'skeptical-theism-and-limits-of-atheist-evil-argument',
    title: 'نقد حجة الشر الإلحادية: لماذا يعجز الإلحاد نفسه عن تعريف «الشر» أو إعطاء الألم معنى؟',
    subtitle: 'مغالطة «لا أرى حكمة إذن لا توجد حكمة» (Skeptical Theism)، وقصة موسى والخضر، ومأزق المادية الأخلاقي',
    topicId: 'predestination-evil',
    difficulty: 'متقدم',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم العقيدة والفلسفة',
    summary:
      'ينقلب المقال من موقف الدفاع إلى النقد التحليلي الدقيق لحجة الشر الإلحادية ذاتها، مبرزاً ثلاث ثغرات قاتلة فيها: مغالطة الاستدلال من الجهل («لا أرى سبباً جيداً إذن لا يوجد سبب»)، وافتقار الإلحاد المادي لمعيار أخلاقي موضوعي يُسمّي به الألم «شراً» أصلاً، ونموذج قصة موسى والخضر القرآنية بوصفها أروع تمثيل لمحدودية الإدراك البشري أمام الحكمة المحيطة.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'مغالطة الاستدلال من عدم الرؤية (Noseeum Fallacy)',
        category: 'philosophical_argument',
        statement: 'مجرد عدم رؤية عقل بشري محدود لحكمة من وقوع ألم معين لا يثبت أبداً أنه لا توجد حكمة أعلى لدى علم إلهي محيط بالماضي والمستقبل.',
      },
      {
        label: 'الإلحاد يعجز عن تبرير «مشكلة الخير» أو موضوعية «الشر»',
        category: 'philosophical_argument',
        statement: 'في كون مادي أعمى بلا غاية ولا خالق، الألم ليس «ظلماً» بل مجرد تفاعل كيميائي وفيزيائي! فالاعتراض الأخلاقي نفسه يستعير معياره من الفطرة التي زرعها الله.',
      },
    ],
    sections: {
      introduction:
        'حين يرفع الملحد سيف **«مشكلة الشر»** ليطعن في الإيمان، ينسى غالباً أن يتفحص الأرضية الفلسفية التي يقف عليها! فقد كشفت الفلسفة التحليلية المعاصرة أن حجة الشر ترتكز على **افتراضين غير مبرهنين**: أولهما أن **الإنسان المحدود قادر على الإحاطة بكل الحكم الممكنة**، وثانيهما أن **هنالك معياراً أخلاقياً موضوعياً للشر والخير خارج عالم المادة والذرات**!',
      disputePoint:
        'هل تُضعف مشكلة الشر موقف الإيمان فعلاً، أم أنها **ترتدّ منطقياً على الإلحاد المادي** الذي يعجز عن **تعريف الشر الأخلاقي الموضوعي** وعن **إثبات غياب الحكمة الإلهية**؟',
      strongestObjection:
        'يقول المعترض: «الإيمان المتواضع (Skeptical Theism) قد يبدو حيلةً للهروب من كل سؤال؛ لأنه يجعلك تقول دائماً: الله يعلم حكمة لا أعلمها، فلا يمكن تفنيد موقفك أبداً!»',
      historicalBackground:
        'قبل ظهور مصطلح **«الإيمان التشككي / المتواضع» (Skeptical Theism)** في الفلسفة الغربية على يد **ستيفن ويكسترا** و**مايكل بيرغمان** في أواخر القرن العشرين، قدّم القرآن الكريم أبلغ نموذج معرفي وفني لهذه الحقيقة عبر **قصة نبي الله موسى عليه السلام مع الخضر** في سورة الكهف! رأى موسى ثلاثة أحداث بدت له **ظلماً وعبثاً وشراً محضاً** (خرق السفينة، قتل الغلام، إقامة الجدار بلا أجر) — فلمّا كُشفت له **الخيوط الخفية والآجال المستقبلية**، اتضح أنها جميعاً كانت **رحمةً وحمايةً وعدلاً محضاً**!',
      assumptionsAnalysis:
        'تنكشف الثغرات المنطقية في حجة الشر الإلحادية عبر ثلاث ضربات فلسفية قاطعة:\n١. **سقوط الاستدلال من الجهل (Noseeum Inference):** لو دخل شخصٌ عادي غرفةَ عملياتٍ دون خلفية طبية فرأى طبيباً يشقّ صدر إنسانٍ، أو دخل محطة فضاء فلم يرَ «الجاذبية» أو «الفيروسات»، فهل يصحّ منطقياً أن يقول: **«أنا لا أرى سبباً جيداً لهذا الفعل، إذن ليس له سبب جيد»**؟! هذا لا يُسمّى «حلاً هروبياً» بل **تواضعاً معرفياً بديهياً**؛ فالفارق بين عقل طفل رضيع وعقل أينشتاين متناهٍ، بينما الفارق بين عقل الإنسان والعلم الإلهي المطلق **لا نهائي**!\n٢. **التناقض الأخلاقي القاتل في الإلحاد:** لكي تصرخ وتقول «الشر ظلمٌ بشعٌ يجب ألا يكون!»، أنت تفترض **وجود خط مستقيم موضوعي (الخير)** تحكم به على أن الواقع **خط أعوج (الشر)**! وكما لاحظ **سي. إس. لويس** (وكان ملحداً سابقاً!): «قبل أن أهتدي، كانت حجتي ضد الله أن الكون مليء بالظلم والقسوة؛ ثم أدركتُ فجأةً: **من أين جئت أصلاً بفكرة العدل والقسوة؟** كيف تصف الكون بأنه غير عادل إذا لم يكن لديك معيار للعدل خارج الكون المادي؟!»\n٣. **القرآن يشخص مأزقنا في معادلة واحدة:** في عالم الإلحاد المادي، لا توجد «مشكلة شر» حقيقية أصلاً، بل توجد **مادة عمياء تتصادم وتؤلم وتموت بلا معنى**؛ والوعي الفطري الذي ينفطر حزناً للظلم هو نفسه **أكبر برهان مضاد على أننا لسنا مجرد ذرات، بل مخلوقون على فطرةٍ تحنّ إلى العدل المطلق والآخرة!**',
      logicalAnalysis:
        'فرقٌ حاسم بين **«الجهل الهروبي»** الذي يرفض التفكير، وبين **«الإقرار العقلاني بحدود الإدراك البشري»** بعد ثبوت وجود الخالق الحكيم ببراهين أخرى (السببية، والضبط الدقيق، والفطرة، والنبوة، والقرآن). فمَنْ عرف حكمة صانع النظام الكوني بدلائل قاطعة لا يهدمها بـ**واقعة جزئية لم تتضح له كامل خيوطها بعد**!',
      quranHadithEvidence:
        '- قصة موسى والخضر في سورة الكهف كأبلغ رد قرآني على محدودية النظرة البشرية: قول الخضر لموسى عليه السلام ﴿إِنَّكَ لَن تَسْتَطِيعَ مَعِيَ صَبْرًا * وَكَيْفَ تَصْبِرُ عَلَىٰ مَا لَمْ تُحِطْ بِهِ خُبْرًا﴾ [الكهف: ٦٧-٦٨].\n- وقاعدة تفاوت العلم: ﴿وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ﴾ [البقرة: ٢١٦].\n- وتذكير الفرج المقرون بالعسر: ﴿فَإِنَّ مَعَ الْعُسْرِ يُسْرًا * إِنَّ مَعَ الْعُسْرِ يُسْرًا﴾ [الشرح: ٥-٦].',
      scientificHistoricalEvidence:
        'حرّر الفيلسوفان **ستيفن ويكسترا** و**مايكل بيرغمان** في الفلسفة التحليلية المعاصرة برهان **الإيمان التشككي (Skeptical Theism)** لإسقاط **حجة الشر القرينية** التي صاغها **وليم رو (William Rowe)**؛ موضّحين أن **القدرة المعرفية البشرية غير مؤهلة إطلاقاً للحكم بإعدام الحكمة في مشهد كوني يمتد عبر مليارات السنين ويشمل عالماً آخراً غائباً عن رصد الحواس**! كما يتناغم ذلك مع **علم التفسير المقاصدي الإسلامي** الذي يربط بين **الإيمان الكلي بالبراهين المحكمة** و**التسليم الحكيم عند محدودية العلم الجزئي**.',
      counterObjections:
        'قد يقول قائل: «هل نعتمد هذا التواضع المعرفي في الأخلاق اليومية فنترك مساعدة الفقير أو الظالم بحجة أن هناك حكمة لا نعلمها؟»\nوالجواب: **أبداً!** أمرنا الله في الشريعة أن **نواجه الشر بكل طاقتنا، ونبني المستشفيات، ونرفع الظلم، وننصف المظلوم**! فالتسليم لحكمة الله في **ما قدّره مما لا نملك تغييره** لا يعني أبداً السلبية أمام **الواجب الأخلاقي الذي كلّفنا الله بإصلاحه**!',
      conclusion:
        'تنهار حجة الشر الإلحادية حين نضعها في الميزان المنطقي: فالإنسان المحدود لا يملك إحاطةً لتنفي حكمة الخالق، والإلحاد المادي لا يملك معياراً أخلاقياً ليُسمّي الألم «شراً»، بينما يجمع **الإسلام** بين **الحثّ الأقصى على مقاومة الظلم والألم عملياً** وبين **الطمأنينة العميقة لحكمة عليمٍ حكيمٍ يعدل ويجبر في الآخرة**.',
    },
    references: [
      {
        id: 'ref-st-1',
        title: 'Skeptical Theism and the Problem of Evil (Academic Papers)',
        author: 'Michael Bergmann & Stephen J. Wykstra',
        work: 'فلسفة الدين التحليلية',
        details: 'تأصيل مغالطة عدم الإبصار (Noseeum Inference) وإضعاف الحجة القرينية للشر عند وليم رو.',
        kind: 'secondary',
      },
      {
        id: 'ref-st-2',
        title: 'Mere Christianity (فصل الخط المستقيم والعدل الموضوعي)',
        author: 'C. S. Lewis',
        work: 'فلسفة الأخلاق والدين',
        details: 'تحليل الملحد السابق لمفارقة كيف يرفض الكون بكونه ظالماً قبل إثبات معيار العدل المطلق.',
        kind: 'secondary',
      },
      {
        id: 'ref-st-3',
        title: 'تفسير القرآن العظيم (سورة الكهف: قصة موسى والخضر)',
        author: 'الحافظ إسماعيل بن كثير (ت ٧٧٤هـ)',
        work: 'التفسير بالمأثور',
        details: 'تجلية الفرق بين الظاهر الجزئي المؤلم وبين العاقبة الإلهية الحكيمة في خرق السفينة وقتل الغلام.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['problem-of-evil', 'natural-evil-earthquakes-and-diseases', 'morality-without-god'],
    argumentTree: {
      id: 'st-root',
      label: 'نقد حجة الشر الإلحادية',
      role: 'claim',
      summary: 'هل ينجح الإلحاد في توظيف الشر ضد وجود الله؟',
      epistemicTag: 'philosophical_argument',
      details: 'مغالطة عدم الإبصار، ومأزق تعريف الشر مادياً، وقصة موسى والخضر.',
      children: [
        {
          id: 'st-r1',
          label: 'مغالطة «لا أرى حكمة إذن لا توجد»',
          role: 'response',
          summary: 'قصة موسى والخضر (الكهف) وبرهان ويكسترا وبيرغمان.',
          epistemicTag: 'philosophical_argument',
          details: 'الفارق اللانهائي بين علم الإنسان المحدود وعلم الخالق المحيط.',
        },
        {
          id: 'st-r2',
          label: 'افتقار الإلحاد لمعيار موضوعي للشر',
          role: 'response',
          summary: 'تحليل سي. إس. لويس: لا يُعرف الخط الأعوج إلا بمعيار مستقيم.',
          epistemicTag: 'philosophical_argument',
          details: 'ووجوب السعي العملي لإزالة الظلم والألم مع الطمأنينة للقدر.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-st-1',
        claim: 'الدعوى بأن حجة الشر الإلحادية حجة منطقية متماسكة تهدم وجود الله',
        supportingEvidence: ['عدم إدراك البشر لحكمة بعض الآلام والمصائب الجزئية'],
        counterArguments: ['بطلان الاستدلال من الجهل (Noseeum Fallacy) أمام العلم المطلق', 'نموذج موسى والخضر في انقلاب الظاهر المؤلم إلى رحمة خافية', 'عجز المادية الإلحادية عن إثبات معيار موضوعي للظلم والشر', 'اقتران التسليم الحكيم بالواجب العملي في رفع الظلم ومواساة المتألمين'],
        sourceQuality: 'استدلال فلسفي مرجّح',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'الحجة الإلحادية تستعير فكرة «الشر المطلق» من الإيمان نفسه ثم تستخدمها ضدّه!',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'st-n1', label: 'حجة الشر الإلحادية', type: 'doubt', summary: 'توظيف الألم لنفي الله.', x: 50, y: 18 },
        { id: 'st-n2', label: 'موسى والخضر', type: 'source', summary: 'الكهف: ٦٧-٨٢ ومحدودية العلم.', x: 20, y: 48 },
        { id: 'st-n3', label: 'مأزق المادية الأخلاقي', type: 'response', summary: 'من أين يُستمد معيار الشر؟', x: 80, y: 48 },
        { id: 'st-n4', label: 'بيرغمان وويكسترا', type: 'scholar', summary: 'Skeptical Theism.', x: 34, y: 78 },
        { id: 'st-n5', label: 'سي. إس. لويس', type: 'scholar', summary: 'مفارقة الخط المستقيم.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'st-n1', to: 'st-n2', relation: 'يكشفه' },
        { from: 'st-n1', to: 'st-n3', relation: 'ينقضه' },
        { from: 'st-n2', to: 'st-n4', relation: 'أصّله فلسفياً' },
        { from: 'st-n3', to: 'st-n5', relation: 'حرّره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'fitna-companion-conflicts-and-historical-balance',
    slug: 'fitna-companion-conflicts-and-historical-balance',
    title: 'شبهة الفتنة الكبرى وصراع الصحابة: كيف نقرأ خلافات الجمل وصفّين بميزان العلم لا العاطفة؟',
    subtitle: 'التمييز بين عصمة النبوة وبشرية الصحابة، ونقد تضخيم المرويات التاريخية الضعيفة',
    topicId: 'islamic-history',
    difficulty: 'متوسط',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم التاريخ والحضارة',
    summary:
      'يناقش المقال الشبهة القائلة: «كيف يصحّ دينٌ اقتتل فيه أقرب أصحاب نبيه بعد وفاته بسنوات؟» يفكك التحليل هذه الدعوى عبر ثلاثة أسس: التفريق العقلي بين عصمة الوحي وبشرية المجتهدين، وبيان الحصيلة المبالَغ فيها في مرويات الإخباريين الضعفاء (وفق تحقيق ابن العربي وابن تيمية والذهبي)، ومقارنة قِصر أمد الفتنة وضوابطها بحروب الخلافة في التاريخ الإنساني.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'العصمة للأنبياء في التبليغ لا للصحابة في السياسة',
        category: 'established_fact',
        statement: 'يُقرّ أهل السنة والجماعة أن الصحابة بشرٌ عدول صادقون في نقل الدين، لكنهم غير معصومين من الخطأ في الاجتهاد السياسي والإداري، وقد يصيب أحدهم ويخطئ آخر.',
      },
      {
        label: 'أكثر تفاصيل الصراع المثيرة في كتب التاريخ بلا إسناد صحيح',
        category: 'established_fact',
        statement: 'صرّح الإمام الطبري نفسه في مقدمة تاريخه أنه ينقل ما وصله بالأسانيد ليُمحَّص، وأن كثيراً من الروايات الدموية المشهورة جاءت من طريق إخباريين مجروحين أو متأخرين.',
      },
    ],
    sections: {
      introduction:
        'يستحضر كثير من المنتقدين أحداث **الجمل وصفّين** وكأنها طعنٌ قاتل في صدق الإسلام نفسه: **«لو كان هذا الدين يُربّي أتباعه حقاً، فلماذا اقتتلوا بعد النبي مباشرةً؟»** والحق أن هذا السؤال يعتمد على **مغالطة «توقع الملائكية من البشر»** وعلى **قراءة غير نقدية للمرويات التاريخية!**',
      disputePoint:
        'هل يُعدّ وقوع خلاف سياسي مسلّح بين بعض الصحابة بعد وفاة النبي ﷺ **دليلاً على فساد الرسالة أو كذب ناقليها**، أم **واقعة إنسانية مفهومة ضمن صعوبة التحوّل السياسي بعد استشهاد عثمان رضي الله عنه**؟',
      strongestObjection:
        'يقول المعترض: «لكن هؤلاء لم يكونوا مسلمين عاديين بعد ألف عام؛ بل هم الجيل الأول الذي تربّى على يد النبي نفسه! فكيف تنهار وحدتهم خلال ربع قرن فقط؟»',
      historicalBackground:
        'عاشت الأمة بعد وفاة النبي ﷺ **ربع قرنٍ من ذروة التماسك والتوحّد والاستقرار الفريد** في خلافتي أبي بكر وعمر ومعظم خلافة عثمان، فتحت خلالها أكبر إمبراطوريتين في العالم! ثم انفجرت أزمة سياسية معقدة عقب **اغتيال الخليفة عثمان بن عفان رضي الله عنه** على يد متمردين وغوغاء لم يكن لهم انضباط، فاختلف الصحابة حول **مسألة إدارية وسياسية صرفة**: هل نبدأ بـ**تثبيت الدولة والبيعة أولاً** (موقف عليّ رضي الله عنه)، أم بـ**القصاص من قتلة عثمان أولاً** (موقف معارضيه)؟',
      assumptionsAnalysis:
        'ينجلي المشهد بوضوح منصف حين نفحص أربع حقائق تاريخية ومصدرية:\n١. **عجيبُ أن يتحدّث القرآن نفسه عن احتمال ذلك!** قال تعالى: ﴿وَإِن طَائِفَتَانِ مِنَ الْمُؤْمِنِينَ اقْتَتَلُوا فَأَصْلِحُوا بَيْنَهُمَا﴾ [الحجرات: ٩]؛ فانظر كيف وصفهما القرآن بـ**«طائفتان من المؤمنين»**! فلم يزعم الإسلام يوماً أن الإيمان يُلغي الطبيعة البشرية أو الخلاف الاجتهادي، بل وضع **آداب الإصلاح والعدل عند وقوع النزاع**!\n٢. **تفنيد ضخامة المرويات التاريخية:** أكثر الحكايات المثيرة التي تُروى عن تلك الحقبة مأخوذة من كتب أدب وسمر وتاريخ غير مُمحّصة (مثل روايات **أبي مخنف** و**الواقدي** و**سيف بن عمر**). وقد حقّق **القاضي أبو بكر بن العربي** في كتابه البديع *العواصم من القواصم* أن معظم تلك التفسيرات التآمرية والشتائم المتبادلة **مختلقة أو مضخّمة لاحقاً في صراعات الفرق السياسية**!\n٣. **أخلاق الصحابة أثناء الخلاف لا نظير لها:** لم تكن معركة صفّين أو الجمل حرب إبادة دينية ولا تكفيراً متبادلاً! بل كان الطرفان **يُصلّيان الجنازة على قتلى بعضهما، ويصفان بعضهما بالإخوة المؤمنين**، ورفض عليّ رضي الله عنه سبي أموال أو ذراري خصومه، وحفظ لعائشة رضي الله عنها كل مقامها وإكرامها! وحسم الإمام **الحسن بن عليّ** الخلاف بـ**التنازل الطوعي عن الحكم لحقن دماء المسلمين** (عام الجماعة ٤١هـ)!\n٤. **المقارنة العالمية المدهشة:** اقتتل أتباع المسيحية في **حرب الثلاثين عاماً** فمات **ملايين البشر ودُمّرت وسط أوروبا** باسم الطوائف! واشتعلت حروب الثورة الفرنسية والحرب الأهلية الأمريكية لملايين الضحايا؛ بينما كانت الفتنة الكبرى نزاعاً سياسياً محدوداً انتهى سريعاً بـ**وحدة الأمة وبقاء القرآن والسنة محفوظَين نقِيَّين**!',
      logicalAnalysis:
        'الخلط بين **صدق الدين وحجيته** وبين **أخطاء بعض أتباعه** مغالطة منطقية صريحة. بل إن **أمانة رواة الحديث في تدوين هذه الأحداث الحساسة دون طمسها** هي نفسها **شهادة صدق تاريخية باهرة** تبرهن أنهم لم يزيفوا التاريخ لصالح «أبطال مثاليين»، وإنما حفظوا لنا الحقيقة بإنصاف وتوازن.',
      quranHadithEvidence:
        '- تأصيل الأخوّة حتى عند النزاع المسلح: ﴿وَإِن طَائِفَتَانِ مِنَ الْمُؤْمِنِينَ اقْتَتَلُوا فَأَصْلِحُوا بَيْنَهُمَا﴾ [الحجرات: ٩].\n- الدعاء القرآني الجامع لمن جاء بعد الصحابة: ﴿وَالَّذِينَ جَاءُوا مِن بَعْدِهِمْ يَقُولُونَ رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا﴾ [الحشر: ١٠].\n- وفي الصحيحين قول النبي ﷺ في الحسن بن علي: «إِنَّ ابْنِي هَذَا سَيِّدٌ، وَلَعَلَّ اللَّهَ أَنْ يُصْلِحَ بِهِ بَيْنَ فِئَتَيْنِ عَظِيمَتَيْنِ مِنَ الْمُسْلِمِينَ» — فسمّى كلتا الفئتين **«مسلمين»**!',
      scientificHistoricalEvidence:
        'أرسى **القاضي أبو بكر بن العربي** (ت ٥٤٣هـ) في *العواصم من القواصم* و**الإمام الذهبي** في *سير أعلام النبلاء* و**شيخ الإسلام ابن تيمية** في *منهاج السنة* منهجاً نقدياً رصيناً يقرّ بأن **التاريخ يُفحص بميزان الإسناد لا بالقصص العاطفية**، ويثبت أن الخلاف في «الجمل وصفّين» لم يمسّ **آية واحدة من القرآن ولا عقيدة من عقائد التوحيد** التي أجمع عليها الطرفان.',
      counterObjections:
        'قد يقول قائل: «إن كان الأمر كذلك، ألا يسقط توثيق الصحابة كرواة للحديث بسبب قتال بعضهم بعضاً؟»\nوالجواب: فرّق المحدثون بدقة بين **الاجتهاد السياسي المتأوّل** (الذي لا يُسقط العدالة، لأن كلا الفريقين طلب الحق والعدل!) وبين **الكذب العمد على رسول الله ﷺ**؛ ولم يُعرف صحابي واحد كذب أو وضع حديثاً لتبرير موقفه السياسي في الفتنة — بل تحدّوا بعضهم بالقرآن والسنة الصحيحة.',
      conclusion:
        'الفتنة الكبرى لم تهدم مصداقية الإسلام، بل كشفت **بشرية الصحابة ونزاهة نقلهم للوحي وأخلاقهم العالية حتى وقت النزاع**؛ والموقف العلمي المتزن يجمع بين **التحقق من صحة الأسانيد** و**حفظ المقام لمن سبقوا إلى الإيمان ونقلوا لنا القرآن والسنة**.',
    },
    references: [
      {
        id: 'ref-fn-1',
        title: 'العواصم من القواصم في تحقيق مواقف الصحابة بعد وفاة النبي ﷺ',
        author: 'القاضي أبو بكر بن العربي (ت ٥٤٣هـ)',
        work: 'التاريخ النقدي وتحقيق المرويات',
        details: 'أهم مرجع كلاسيكي يفحص أسباب الخلاف السياسي ويفنّد الروايات التآمرية الضعيفة.',
        kind: 'primary',
      },
      {
        id: 'ref-fn-2',
        title: 'تاريخ الرسل والملوك (المقدمة المنهجية)',
        author: 'الإمام محمد بن جرير الطبري (ت ٣١٠هـ)',
        work: 'المصادر التاريخية الإسلامية',
        details: 'تنبيه الطبري نفسه أن ذكره لبعض الأخبار بالأسانيد لا يعني تصحيحه لها بل عهدتها على رواتها.',
        kind: 'primary',
      },
      {
        id: 'ref-fn-3',
        title: 'سير أعلام النبلاء (تراجم الخلفاء والصحابة)',
        author: 'الحافظ شمس الدين الذهبي (ت ٧٤٨هـ)',
        work: 'التراجم والنقد التاريخي',
        details: 'منهج التوازن والإمساك عن الخوض بالباطل مع الاعتراف بالاجتهاد والخطأ البشري.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['sultanate-politics-vs-quranic-ideals', 'islam-spread-by-sword', 'conversion-rates-and-cultural-continuity-history'],
    argumentTree: {
      id: 'fn-root',
      label: 'شبهة الفتنة الكبرى',
      role: 'claim',
      summary: 'هل يطعن قتال بعض الصحابة في صدق الإسلام؟',
      epistemicTag: 'established_fact',
      details: 'تمييز بين عصمة الوحي وبشرية الاجتهاد السياسي ونقد الأسانيد.',
      children: [
        {
          id: 'fn-r1',
          label: 'خلاف سياسي إداري لا تكفير عقائدي',
          role: 'response',
          summary: 'الحجرات ٩ وحديث الحسن يؤكدان بقاء الإيمان والأخوّة.',
          epistemicTag: 'established_fact',
          details: 'وحدة القرآن والسنة لم تتأثر قط بين الطرفين.',
        },
        {
          id: 'fn-r2',
          label: 'ضعف كثير من المرويات التاريخية المثيرة',
          role: 'response',
          summary: 'تحقيق القاضي ابن العربي وتنبيه الإمام الطبري في مقدمته.',
          epistemicTag: 'established_fact',
          details: 'مع حفظ الحق البشري في الخطأ والاجتهاد وتكريم السابقين.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-fn-1',
        claim: 'القول إن أحداث الفتنة الكبرى تثبت فشل تربية النبي ﷺ وكذب الصحابة',
        supportingEvidence: ['وقوع صدامي الجمل وصفّين ومقتل عثمان رضي الله عنه'],
        counterArguments: ['استمرار ربع قرن من الوحدة الفريدة قبل أزمة الاغتيال', 'تقرير القرآن نفسه إمكان الاقتتال بين طائفتين من المؤمنين (الحجرات: ٩)', 'ضعف ونكارة معظم القصص الدموية المشهورة عند التمحيص الإسنادي', 'عدم تلاعب أي صحابي بالقرآن أو اختلاق حديث لنصرة حزبه'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'قراءة التاريخ بميزان المحدّثين النقدي تمنع التهويل والتقديس المفرط على السواء.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'fn-n1', label: 'الفتنة الكبرى', type: 'doubt', summary: 'الجمل وصفّين وصراع الصحابة.', x: 50, y: 18 },
        { id: 'fn-n2', label: 'الحجرات: ٩', type: 'source', summary: 'طائفتان من المؤمنين.', x: 20, y: 48 },
        { id: 'fn-n3', label: 'نقد الأسانيد', type: 'response', summary: 'تمييز الصحيح من الموضوع.', x: 80, y: 48 },
        { id: 'fn-n4', label: 'ابن العربي', type: 'scholar', summary: 'العواصم من القواصم.', x: 34, y: 78 },
        { id: 'fn-n5', label: 'الإمام الذهبي', type: 'scholar', summary: 'الإنصاف وتوازن التراجم.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'fn-n1', to: 'fn-n2', relation: 'يؤطّره' },
        { from: 'fn-n1', to: 'fn-n3', relation: 'يفنّده' },
        { from: 'fn-n3', to: 'fn-n4', relation: 'حقّقه' },
        { from: 'fn-n3', to: 'fn-n5', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'library-of-alexandria-burning-myth',
    slug: 'library-of-alexandria-burning-myth',
    title: 'أسطورة إحراق مكتبة الإسكندرية: هل أحرق عمرو بن العاص الكتب بأمر عمر بن الخطاب؟',
    subtitle: 'صمت خمسة قرون كاملة من المؤرخين، وشهادة المصادر القبطية، والحقائق الموثقة عن تدميرها قبل الإسلام',
    topicId: 'islamic-history',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 10,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم التاريخ والحضارة',
    summary:
      'يفنّد المقال واحدة من أشهر الأكاذيب التاريخية المكررة ضد الإسلام: الزعم بأن الخليفة عمر بن الخطاب أمر بإحراق مكتبة الإسكندرية قائلاً «إن كان فيها ما يوافق كتاب الله ففي كتاب الله غنىً عنه». يكشف البحث غياب القصة التام طوال ٦٠٠ عام عن جميع المصادر الإسلامية والمسيحية المعاصرة، وتدمير المكتبة الفعلي قبل الإسلام بقرون، وإجماع المؤرخين الغربيين الكبار على بطلانها.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'غياب القصة تماماً طوال ٦ قرون',
        category: 'established_fact',
        statement: 'لم يذكر أي مؤرخ معاصر للفتح أو في القرون الخمسة الأولى (مسلماً كان أو مسيحياً، مثل يوحنا النقيوسي وابن عبد الحكم والبلاذري والطبري) إحراق مكتبة الإسكندرية!',
      },
      {
        label: 'إجماع المؤرخين الغربيين المحدثين على بطلانها',
        category: 'established_fact',
        statement: 'أكد المؤرخون إدوارد جيبون، وبرنارد لويس، ومصطفى العبادي، ولوسيانو كانفورا أن القصة اختلاقٌ متأخر في القرن الثالث عشر الميلادي ولا أساس تاريخياً لها.',
      },
    ],
    sections: {
      introduction:
        'تُردّد مواقع التواصل وبعض الكتب المعادية للإسلام قصةً دراميةً محفوظة: **«حين دخل عمرو بن العاص الإسكندرية (٦٤٢م)، كتب إلى عمر بن الخطاب يسأله عن كتب المكتبة، فردّ عمر: أحرقوها لأنها إما توافق القرآن فلا حاجة لها أو تخالفه فلا نريدها!»** القصة جذابة درامياً، لكن لها مشكلة واحدة صغيرة: **إنها كذبة تاريخية مطلقة أسقطها علم التاريخ تماماً!**',
      disputePoint:
        'هل وقعت حادثة إحراق مكتبة الإسكندرية على يد المسلمين عام ٦٤٢م، أم أنها **أسطورة متأخرة** ظهرت بعد الحدث بستة قرون لتشويه صورة الفتح الإسلامي؟',
      strongestObjection:
        'يقول المعترض: «لكن القصة مذكورة فعلاً في كتاب *مختصر تاريخ الدول* لابن العبري وفي كتب عربية مثل ابن القفطي وعبد اللطيف البغدادي! فلماذا ترفضونها وهي في كتب المسلمين أنفسهم؟»',
      historicalBackground:
        'الحقيقة العلمية التي تُعلَّم في جامعات التاريخ بالعالم كله هي أن **مكتبة الإسكندرية الكبرى لم تكن موجودةً أصلاً عام ٦٤٢م عندما وصل المسلمون!** فقد تعرّضت لعدة كوارث قبل الإسلام بقرون:\n- عام **٤٨ ق.م**: حريق ميناء الإسكندرية أثناء حرب **يوليوس قيصر**.\n- عام **٢٧٠–٢٧٥م**: تدمير الحي الملكي في عهد الإمبراطور الروماني **أوريليان**.\n- عام **٣٩١م**: هدم معبد **السيرابيوم** (الذي ضمّ المكتبة الصغرى) وتدمير محتوياته في عهد البطريرك **ثيوفيلس** والأمر الإمبراطوري لثيودوسيوس الأول ضد الوثنية!',
      assumptionsAnalysis:
        'يسقط زعم إحراق المسلمين لمكتبة الإسكندرية بثلاثة أدلة تاريخية لا تُردّ:\n١. **صمت المؤرخين المعاصرين المطلق (Argument from Silence):** لم يذكر الواقعةَ **يوحنا النقيوسي** — وهو أسقف قبطي مصري عاش **معاصراً للفتح** ودوّن أدقّ أخطاء الفاتحين وانتقاداته لهم! ولو أُحرقت أشهر مكتبة في بلاده لكتب عنها فصلاً كاملاً! وكذلك صمت عنها **ابن عبد الحكم** (أقدم مؤرخ مصري لفتح مصر)، و**البلاذري**، و**الطبري**، و**المسعودي**، و**ابن الأثير**، ومؤرخو البيزنطيين المعاصرون!\n٢. **الظهور المتأخر الفاضح (بعد ٦٠٠ عام!):** أول ذكر للقصة في التاريخ كله ظهر في بداية **القرن السابع الهجري / الثالث عشر الميلادي** لدى **عبد اللطيف البغدادي** و**ابن القفطي** ثم **ابن العبري** (بعد **أكثر من ستة قرون من الفتح!**)، ولا يُقبل خبر تاريخي فريد يظهر فجأةً بعد ٦٠٠ سنة دون سند واحد يسبقه!\n٣. **الاستحالة الفيزيائية والمنطقية للقصة نفسها:** تزعم الرواية أن الكتب استخدمت لتسخين **٤٠٠٠ حمّام عام بالإسكندرية طوال ٦ أشهر!** وهذا خيالٌ ساذج؛ فالرقوق الجلدية لا تحترق كالخشب لإشعال الحمامات، وتجميع ملايين المخطوطات في مدينة سبق تدمير حيها الملكي خرافةٌ مفضوحة! ثم كيف يتّسق ذلك مع **حركة الترجمة الكبرى** التي موّلها المسلمون لاحقاً لكتب اليونان والإسكندرية نفسها في **بيت الحكمة ببغداد**؟!',
      logicalAnalysis:
        'حتى **برنارد لويس** — وهو مستشرق معروف بنقده الشديد للإسلام وليس من المدافعين عنه! — أقرّ في كتابه ودراسته الشهيرة بأن قصة إحراق عمر لمكتبة الإسكندرية **«لا أساس تاريخياً لها، وقد استقر إجماع المؤرخين المعاصرين على أنها خرافة اختُلقت بعد قرون طويلة»**. فحين يتفق المؤرخ المسلم والمستشرق الناقد والمؤرخ الغربي المحايد على بطلان رواية، يصبح تكرارها **دعايةً لا بحثاً علمياً**!',
      quranHadithEvidence:
        '- القيمة الإسلامية العليا للعلم والكتاب والبحث: ﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ [طه: ١١٤]، وأول أمر قرآني نزل على النبي ﷺ: ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾ [العلق: ١].\n- والحديث النبوي المشهور في التعامل مع أخبار أهل الكتاب: «حَدِّثُوا عَنْ بَنِي إِسْرَائِيلَ وَلَا حَرَجَ» (البخاري) — وهو منهج تفاعل وانفتاح نقدي لا إحراق وإتلاف!',
      scientificHistoricalEvidence:
        'أجمع المؤرخون المتخصصون في تاريخ المكتبات والإسكندرية — ومنهم **مصطفى العبادي** (*Life and Fate of the Ancient Library of Alexandria*) و**لوسيانو كانفورا** (*The Vanished Library*) و**إدوارد جيبون** (*The History of the Decline and Fall of the Roman Empire*) و**برنارد لويس** — على براءة الفتح الإسلامي التامة من إحراق مكتبة الإسكندرية. بل إن **الحضارة الإسلامية** هي التي **حفظت ونقّحت وتَرجمت تراث الإسكندرية العلمي** (أفلاطون، أرسطو، إقليدس، بطليموس، جالينوس) ونقلته لاحقاً إلى أوروبا لتشتعل به شرارة النهضة!',
      counterObjections:
        'قد يقول قائل: «لكن كيف دخلت القصة كتاب ابن القفطي وعبد اللطيف البغدادي أصلاً إن كانت مختلقة؟»\nوالجواب: يرجّح الباحثون أن القصة نُسجت في سياق سياسي متأخر (بعد الحروب الصليبية وسقوط دول شيعية وسنية وتصاعد الصراع على الشرعية) وتداولتها بعض المصادر الأدبية بلا تمحيص إسنادي، ثم تلقفها الجدل الاستشراقي المبكر قبل أن **يهدمها علم التاريخ النقدي الحديث**!',
      conclusion:
        'إحراق مكتبة الإسكندرية على يد المسلمين **أسطورة تاريخية منتحلة بلا دليل واحد معاصر**، إذ تضررت المكتبة قبل الإسلام بقرون؛ أما الحقيقة الثابتة تاريخياً فهي أن **الحضارة الإسلامية كانت الحاضنة التي حفظت تراث الإسكندرية العلمي ونقلته للبشرية جمعاء**.',
    },
    references: [
      {
        id: 'ref-la-1',
        title: 'Life and Fate of the Ancient Library of Alexandria',
        author: 'Mostafa El-Abbadi',
        work: 'التاريخ الهلنستي والمصري القديم',
        details: 'المرجع العالمي الأبرز الصادر برعاية اليونسكو لتوثيق نشأة وتدمير مكتبة الإسكندرية قبل الإسلام.',
        kind: 'secondary',
      },
      {
        id: 'ref-la-2',
        title: 'The Vanished Library',
        author: 'Luciano Canfora',
        work: 'تاريخ الكتاب والمكتبات القديمة',
        details: 'تفكيك نقدي حاسم للأدلة التاريخية وبراءة الفتح الإسلامي من حريق المكتبة المزعوم.',
        kind: 'secondary',
      },
      {
        id: 'ref-la-3',
        title: 'فتوح مصر وأخبارها / فتوح البلدان',
        author: 'ابن عبد الحكم (ت ٢٥٧هـ) والبلاذري (ت ٢٧٩هـ)',
        work: 'أقدم المصادر التاريخية للفتح',
        details: 'خلوّ أقدم المصادر الإسلامية والمصرية تماماً من أي إشارة لإحراق مكتبة أو كتب بالإسكندرية.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['islam-spread-by-sword', 'conversion-rates-and-cultural-continuity-history', 'miracles-and-laws-of-nature-golden-age'],
    argumentTree: {
      id: 'la-root',
      label: 'أسطورة إحراق مكتبة الإسكندرية',
      role: 'claim',
      summary: 'هل أحرق عمرو بن العاص المكتبة بأمر عمر؟',
      epistemicTag: 'established_fact',
      details: 'صمت ٦ قرون من المصادر، وتدميرها الفعلي قبل الإسلام.',
      children: [
        {
          id: 'la-r1',
          label: 'غياب أي ذكر لمدة ٦٠٠ عام',
          role: 'response',
          summary: 'صمت يوحنا النقيوسي وابن عبد الحكم والبلاذري والطبري.',
          epistemicTag: 'established_fact',
          details: 'ظهرت لأول مرة في القرن ١٣م بحكاية ٤٠٠٠ حمام الخرافية.',
        },
        {
          id: 'la-r2',
          label: 'تضررها الفعلي قبل الإسلام بقرون',
          role: 'response',
          summary: 'حروب يوليوس قيصر (٤٨ ق.م) وأوريليان والسيرابيوم (٣٩١م).',
          epistemicTag: 'established_fact',
          details: 'إجماع العبادي وكانفورا وجيبون وبرنارد لويس على براءة المسلمين.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-la-1',
        claim: 'القول إن عمر بن الخطاب أمر بإحراق مكتبة الإسكندرية عام ٦٤٢م',
        supportingEvidence: ['رواية يتيمة متأخرة بعد ٦٠٠ سنة لدى ابن القفطي وابن العبري'],
        counterArguments: ['صمت الأسقف القبطي المعاصر يوحنا النقيوسي وكل مؤرخي القرون الخمسة الأولى', 'تعرض المكتبة للحرق والتدمير قبل الإسلام بقرون (٤٨ ق.م، ٢٧٠م، ٣٩١م)', 'تفاصيل القصة الفيزيائية المستحيلة (تسخين ٤٠٠٠ حمام بالرقوق ٦ أشهر)', 'إجماع المؤرخين الغربيين (جيبون، برنارد لويس، كانفورا) على بطلانها'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'من أوضح أمثلة كيف تتحول خرافة أدبية متأخرة إلى شائعة شهيرة في الدعاية المعادية.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'la-n1', label: 'أسطورة الإحراق', type: 'doubt', summary: 'اتهام عمر وعمرو بن العاص.', x: 50, y: 18 },
        { id: 'la-n2', label: 'صمت ٦ قرون', type: 'source', summary: 'يوحنا النقيوسي والبلاذري والطبري.', x: 20, y: 48 },
        { id: 'la-n3', label: 'التدمير قبل الإسلام', type: 'response', summary: 'قيصر وأوريليان والسيرابيوم.', x: 80, y: 48 },
        { id: 'la-n4', label: 'مصطفى العبادي', type: 'scholar', summary: 'بحث اليونسكو المرجعي.', x: 34, y: 78 },
        { id: 'la-n5', label: 'لوسيانو كانفورا', type: 'scholar', summary: 'The Vanished Library.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'la-n1', to: 'la-n2', relation: 'يسقطه' },
        { from: 'la-n1', to: 'la-n3', relation: 'يفنّده' },
        { from: 'la-n3', to: 'la-n4', relation: 'وثّقه' },
        { from: 'la-n2', to: 'la-n5', relation: 'أثبته' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'andalusia-convivencia-and-religious-pluralism',
    slug: 'andalusia-convivencia-and-religious-pluralism',
    title: 'شبهة التعايش في الأندلس والمشرق: هل كانت قرطبة نموذجاً للتسامح أم للتمييز والقمع؟',
    subtitle: 'قراءة متوازنة ترفض التهويل والرومانسية الساذجة وتقارن الأندلس بأوروبا الوسيطة ومحاكم التفتيش',
    topicId: 'islamic-history',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم التاريخ والحضارة',
    summary:
      'يعالج المقال الجدل الدائر بين من يصوّر الأندلس جنةً مثاليةً خالية من أي خلاف وبين من يختزلها في دعوى «قمع الأقليات». يقدّم البحث قراءة علمية متزنة تثبت الازدهار الفريد لليهود والمسيحيين والمسلمين في قرطبة وإشبيلية وطليطلة، مع إقرار منصف بوقوع توترات سياسية في بعض الحقب، ومقارنة حاسمة بين ثمانية قرون من التعايش الإسلامي وبين محاكم التفتيش والطرد القسري عام ١٤٩٢م.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'تفوّق التعايش الأندلسي مقارنةً بأوروبا الوسيطة',
        category: 'established_fact',
        statement: 'ازدهرت الثقافة اليهودية والمسيحية العربية (المستعربون) تحت الحكم الإسلامي بالأندلس، ووصل وزراء وأطباء وفلاسفة يهود ومسيحيون (كحسداي بن شبروط وابن ميمون) لأرفع المناصب.',
      },
      {
        label: 'واقعية تاريخية ترفض المبالغة من الطرفين',
        category: 'scholarly_interpretation',
        statement: 'لم تخلُ الأندلس من لحظات توتر سياسي أو تعصب ظرفي في أوقات الحروب والأزمات (مثل أواخر الموحدين)، لكن الفارق الحضاري بينها وبين الإبادة والطرد الكامل سنة ١٤٩٢م هائل.',
      },
    ],
    sections: {
      introduction:
        'في السجال المعاصر حول الأندلس، برز تياران متطرفان: تيارٌ يبالغ في رسمها «يوتوبيا ملائكية»، وتيارٌ معادٍ (مثل بعض مؤرخي الصدام الحضاري) يحاول تلطيخها بزعم أن **«التسامح الإسلامي خرافةٌ كاملة!»**؛ وبين هذين النقيضين تقف **الحقيقة التاريخية الموثّقة**: حضارةٌ بشرية غير معصومة، لكنها **أسبق وأرحم بمراحل ضوئية من كل ما عرفته أوروبا الوسيطة**!',
      disputePoint:
        'هل كانت قرطبة والأندلس الإسلامية **حاضنةً حقيقية للتعددية الدينية والعلمية**، أم **نظاماً قمعياً شبيهاً بالاضطهاد الأوروبي للأقليات**؟',
      strongestObjection:
        'يقول المعترض: «يُذكر أن غير المسلمين في الأندلس لم يكونوا متساوين تماماً في الحقوق السياسية مع المسلمين، كما حدثت اضطرابات مثل مذبحة غرناطة (١٠٦٦م) وتضييق في عصر الموحدين؛ فكيف تصفون ذلك بالتعايش؟»',
      historicalBackground:
        'خلال **أكثر من ٧٠٠ عام** من الوجود الإسلامي في شبه الجزيرة الإيبيرية، تشكّل نسيج اجتماعي فريد أنتج **«المستعربين»** (المسيحيون المتحدثون بالعربية الذين حفظوا كنائسهم وهويتهم)، و**العصر الذهبي للثقافة اليهودية** (بشعرائها وفلاسفتها وأطبائها: **سليمان بن جبيرول، يهوذا اللاوي، وموسى بن ميمون**!). وتدفق الطلاب الأوروبيون من فرنسا وألمانيا وإنجلترا ليتعلموا الطب والفلسفة والفلك في **قرطبة وطليطلة**!',
      assumptionsAnalysis:
        'تتضح الموضوعية التاريخية في ملف الأندلس عند فحص ثلاث حقائق مقارنة:\n١. **التمييز بين «القاعدة الحضارية» وبين «الاستثناءات السياسية»:** حدثت بالفعل اضطرابات في **أوقات الانهيار السياسي والحروب الأهلية** (كمذبحة غرناطة ١٠٦٦م التي وقعت إثر صراع سياسي حول وزير يهودي مستأثر بالسلطة، وتشدّد ظرفي لدى الموحدين رفضه كثير من الفقهاء أنفسهم!). لكن **٧٠٠ عام لا تُختزل في حادثتين!**؛ فمقابلها قرون طويلة من **حماية الكنائس والكنُس وبقاء الأقليات حرة مزدهرة حتى سقوط غرناطة عام ١٤٩٢م!**\n٢. **البرهان القاطع هو «ما حدث بعد ١٤٩٢م»:** إن أفضل مقياس لعدالة الحكم الإسلامي بالأندلس هو **مصير الأقليات بعد زواله**! فبمجرد سقوط غرناطة، أُنشئت **محاكم التفتيش الإسبانية**، وأُصدر **مرسوم طرد اليهود (١٤٩٢م)**، ثم **الإجبار على التنصير ومطاردة الموريسكيين وطردهم النهائي (١٦٠٩م)**! فأين ذهب **يهود إسبانيا الفارّون من الموت؟** لقد احتضنتهم **فاس وتطوان والقاهرة وإسطنبول الإسلامية** وآوتهم آمنين!\n٣. **التعاون العلمي الذي أشعل النهضة الأوروبية:** في مدرسة الترجمة وفي بيت ابن رشد وابن ميمون، اجتمع **المسلم والمسيحي واليهودي** لترجمة الفلسفة والطب والرياضيات من العربية إلى اللاتينية؛ فلم تُقضَ تلك العبقرية داخل الأندلس بسبب «حقد ديني إسلامي» بل بسبب **التعصب الصليبي الخارجي والانقسام السياسي الداخلي**.',
      logicalAnalysis:
        'المعيار العادل في التاريخ المقارن هو: **هل أمكن للأقلية اليهودية أو المسيحية أن تعيش وتزدهر وتبني جامعاتها وأدبياتها الدينية داخل دولة إسلامية؟** الجواب: **نعم، وبدليل مادي هو وجودهم المتصل حتى اليوم بعد ١٤ قرناً!** وفي المقابل: **هل بقي مسلم واحد في إسبانيا بعد محاكم التفتيش؟** الجواب التاريخي المؤلم يقطع كل جدال!',
      quranHadithEvidence:
        '- قوله تعالى في تأصيل التنوع الإنساني والتعارف: ﴿يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا﴾ [الحجرات: ١٣].\n- القاعدة المحكمة للتعايش والبر: ﴿لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ﴾ [الممتحنة: ٨].',
      scientificHistoricalEvidence:
        'وثّقت المؤرخة بجامعة ييل **ماريا روزا مينوكال** في كتابها البديع *The Ornament of the World* كيف أنشأت الأندلس الإسلامية **«ثقافة التسامح» الأولى في أوروبا الوسيطة** رغم عيوبها السياسية، وكيف أثّرت في تشكيل الهوية الثقافية الأوروبية؛ كما أظهر المؤرخ **ريتشارد فليتشر** (*Moorish Spain*) الفارق الشاسع بين **انفتاح قرطبة المتعلمة** و**ظلمة وأمية كثير من الممالك الأوروبية المعاصرة لها**.',
      counterObjections:
        'قد يقول قائل: «لكن معيار الحداثة يشترط مساواةً قانونية مطلقة في كل منصب، ولم يكن ذلك متاحاً في قرطبة!»\nوالجواب: صحيح بمقاييس القرن ٢١، ولهذا نرفض التمجيد الأعمى! لكن قياس حضارة القرن العاشر بدساتير القرن الحادي والعشرين مغالطة **إسقاط الزمن**؛ والمعيار العلمي هو مقارنتها بـ**نظرائها المعاصرين**، حيث كانت الأندلس **متقدمةً على أوروبا بقرون طويلة** في التسامح والعلم والنظافة والحريات الدينية.',
      conclusion:
        'لم تكن الأندلس مدينةً ملائكية خالية من صراعات البشر، لكنها كانت — بفضل **المظلة القانونية الإسلامية** — **أعظم واحة للتعايش الديني والإبداع العلمي المشترك في أوروبا الوسيطة**، وشهد التاريخ على ذلك حين احتضن المسلمون يهود الأندلس الفارّين من محاكم التفتيش عام ١٤٩٢م.',
    },
    references: [
      {
        id: 'ref-an-1',
        title: 'The Ornament of the World: How Muslims, Jews, and Christians Created a Culture of Tolerance in Medieval Spain',
        author: 'María Rosa Menocal',
        work: 'تاريخ الأندلس والحضارة المقارنة',
        details: 'دراسة أكاديمية من جامعة ييل توثق ثقافة التسامح والتعاون العلمي بين الأديان في الأندلس.',
        kind: 'secondary',
      },
      {
        id: 'ref-an-2',
        title: 'Moorish Spain',
        author: 'Richard Fletcher',
        work: 'التاريخ الأوروبي الوسيط',
        details: 'قراءة متوازنة ترفض الأساطير من الطرفين وتبرز تقدم قرطبة العلمي والإداري مقارنة بأوروبا.',
        kind: 'secondary',
      },
      {
        id: 'ref-an-3',
        title: 'نفح الطيب من غصن الأندلس الرطيب',
        author: 'أحمد بن محمد المقّري التلمساني (ت ١٠٤١هـ)',
        work: 'المصادر التاريخية الأندلسية',
        details: 'موسوعة تراثية جامعة لتاريخ الأندلس العلمي والأدبي والسياسي والاجتماعي.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['religious-minorities-jizya-and-dhimma', 'crusades-salah-al-din-and-jerusalem-mercy', 'conversion-rates-and-cultural-continuity-history'],
    argumentTree: {
      id: 'an-root',
      label: 'حقيقة التعايش الأندلسي',
      role: 'claim',
      summary: 'هل كان تسامح الأندلس حقيقة أم خرافة؟',
      epistemicTag: 'established_fact',
      details: 'موازنة علمية بين الازدهار الحقيقي والحوادث الاستثنائية.',
      children: [
        {
          id: 'an-r1',
          label: 'ازدهار غير مسبوق لليهود والمستعربين',
          role: 'response',
          summary: 'ابن ميمون، ابن شبروط، ومدارس العلم في قرطبة وطليطلة.',
          epistemicTag: 'established_fact',
          details: 'توثيق ماريا روزا مينوكال وريتشارد فليتشر.',
        },
        {
          id: 'an-r2',
          label: 'مقارنة ١٤٩٢م ومحاكم التفتيش',
          role: 'response',
          summary: 'احتضان العالم الإسلامي لليهود الفارّين من الإبادة والتنصير القسري.',
          epistemicTag: 'established_fact',
          details: 'مع الإقرار بوقوع بعض التوترات السياسية في أوقات الأزمات.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-an-1',
        claim: 'الدعوى بأن الأندلس لم تعرف تعايشاً دينياً وأنها كانت كأوروبا محاكم التفتيش',
        supportingEvidence: ['وقوع اضطرابات محلية مثل فتنة غرناطة ١٠٦٦م وتضييق ظرفي في عهد الموحدين'],
        counterArguments: ['بقاء الكنائس والكنُس مزدهرة لأكثر من سبعة قرون متصلة', 'بروز أعظم فلاسفة وشعراء ووزراء اليهود تحت الحكم الإسلامي (ابن ميمون)', 'لجوء يهود إسبانيا المطرودين عام ١٤٩٢م إلى بلاد المسلمين', 'شهادة مؤرخي جامعة ييل بتفوق ثقافة التعايش الأندلسي على أوروبا الوسيطة'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'قراءة متزنة تتجنب التقديس الرومانسي والهجوم المؤدلج معاً.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'an-n1', label: 'تعايش الأندلس', type: 'doubt', summary: 'حقيقة أم خرافة مثالية؟', x: 50, y: 18 },
        { id: 'an-n2', label: 'ازدهار قرطبة', type: 'response', summary: 'ابن ميمون والمستعربون.', x: 20, y: 48 },
        { id: 'an-n3', label: 'طرد ١٤٩٢م', type: 'source', summary: 'لجوء اليهود لبلاد المسلمين.', x: 80, y: 48 },
        { id: 'an-n4', label: 'ماريا مينوكال', type: 'scholar', summary: 'The Ornament of the World.', x: 34, y: 78 },
        { id: 'an-n5', label: 'ريتشارد فليتشر', type: 'scholar', summary: 'Moorish Spain.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'an-n1', to: 'an-n2', relation: 'يؤكّده' },
        { from: 'an-n1', to: 'an-n3', relation: 'يوضّحه' },
        { from: 'an-n2', to: 'an-n4', relation: 'وثّقته' },
        { from: 'an-n2', to: 'an-n5', relation: 'حلّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'sultanate-politics-vs-quranic-ideals',
    slug: 'sultanate-politics-vs-quranic-ideals',
    title: 'التمييز بين النصّ الإسلامي والتاريخ السياسي: هل يُحاكَم الإسلام بأخطاء الملوك والدول؟',
    subtitle: 'رؤية ابن خلدون في تحوّل الخلافة إلى المُلك، واستقلالية العلماء أمام جور السلاطين',
    topicId: 'islamic-history',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم التاريخ والحضارة',
    summary:
      'يعالج المقال أكثر المغالطات شيوعاً في قراءة التاريخ الإسلامي: الخلط بين «الإسلام» (الوحي والقيم المحكمة) وبين «سلوك بعض الحكام والسلاطين المسلمين»! يبرز البحث التحليل الاجتماعي الفذ لابن خلدون حول تحوّل الخلافة الراشدة إلى مُلك وراثي، ويوثق الدور التاريخي المستقل للعلماء والأوقاف في كبح الاستبداد، ويكشف ازدواجية المعايير عند مقارنة الإسلام بالأنظمة الحديثة.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'مبدأ الفصل بين قدسية النص وبشرية التجربة السياسية',
        category: 'established_fact',
        statement: 'ليس كل ما فعله خليفة أموي أو عباسي أو عثماني «إسلاماً»؛ بل يُوزَن فعل كل حاكم في التاريخ على ميزان القرآن والسنة لا العكس!',
      },
      {
        label: 'ازدواجية معايير صارخة في نقد الأديان',
        category: 'philosophical_argument',
        statement: 'لا أحد يُسقط قيمة «الديمقراطية أو الطب أو الدستور» بسبب استبداد حاكم أو جرائم استعمار ديمقراطي؛ فلماذا يُحمَّل الإسلام أوزار من خالف نصوصه؟',
      },
    ],
    sections: {
      introduction:
        'حين يفتح ناقدٌ كتب التاريخ الإسلامي ثم يشير إلى مظلمة سلطان أو صراع على عرشٍ أو قمعٍ من والٍ قائلاً: **«ها هو دينكم!»**، فإنه يرتكب **مغالطة «محاكمة المبدأ بمخالفيه»**؛ فلو استخدمنا المقياس نفسه، لانهارت الديمقراطية والليبرالية والعلمانية والطب الحديث في دقيقة واحدة!',
      disputePoint:
        'هل يُعدّ **تاريخ السلالات والدول الإسلامية** (الأموية، العباسية، المملوكية، العثمانية) **التعبير المعصوم والملزم عن الإسلام**، أم **اجتهاداً وتجربة بشرية تصيب وتخطئ وتُقوَّم في ضوء الوحي**؟',
      strongestObjection:
        'يقول المعترض: «إن كنتم تفصلون الإسلام عن تاريخه السياسي، فهذا يعني أن الإسلام النظري مثالي جميل لكنه فشل تاريخياً في منع الاستبداد!»',
      historicalBackground:
        'شخّص العلامة **ابن خلدون** في *مقدمته* العبقريّة منذ القرن الثامن الهجري **قانون الاجتماع البشري**: بيّن أن **الخلافة الراشدة** جسّدت نموذج الشورى والزهد والعدل، ثم بتوسع الإمبراطوريات وتداخل المصالح والقبائل، **تحوّل نظام الحكم تدريجياً إلى «مُلك وراثي عضوض»** يحركه منطق العصبية والدولة — ومع ذلك ظلّت **الشريعة والقضاء والمجتمع المدني (الأوقاف)** تحفظ قدراً من التوازن والعدل يفوق أنظمة الإقطاع الأوروبية والملوكية المطلقة!',
      assumptionsAnalysis:
        'يسقط الخلط بين «الدين» و«سلوك السياسيين» أمام ثلاث حقائق تاريخية ناصعة:\n١. **نموذج استقلالية العلماء ومواجهة السلاطين:** أين في تاريخ أوروبا الوسيطة تجد منظومةً مستقلة كعلماء الإسلام؟ **سعيد بن جبير** واجه الحجاج، و**الإمام أبو حنيفة** سُجن ومات لأنه رفض أن يبايع الظلم، و**الإمام مالك** أُذي وضُرب لفتواه الصادقة، و**الإمام أحمد بن حنبل** صمد في محنة خلق القرآن أمام جبروت الخلفاء، و**العز بن عبد السلام** أفتى ببيع الأمراء المماليك في المزاد العلني قبل أن يتصرفوا بمال الأمة! هؤلاء كانوا **ضمير الأمة الذي يقوّض الاستبداد**!\n٢. **الاستقلال المالي للمجتمع عبر «الأوقاف»:** لم تكن المستشفيات والجامعات والمساجد والمدارس تعتمد على نزوة الخليفة، بل على **وقف مجتمعي ضخم يحميه القضاء الشرعي** (حتى من مصادرة السلطان!)، ما خلق **مجتمعاً مدنياً مزدهراً** سبق الحداثة بقرون!\n٣. **ازدواجية المعايير عند النقاد:** خلال القرن العشرين فقط، أشعلت دول **ديمقراطية وعلمانية وملحدة** حربين عالميتين قُتل فيهما أكثر من **٧٠ مليون إنسان**، ومارست الاستعمار والإبادة والرقّ والتطهير العرقي! ومع ذلك لا يقول عاقل: «إذن ففكرة الدستور وحقوق الإنسان فاشلة!» بل نقول: **أخطاء السياسيين تدين السياسيين لا مبدأ العدل**!',
      logicalAnalysis:
        'المقياس القرآني قاطع لا يجامل أحداً: ﴿وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ﴾ [الأنعام: ١٦٤]! فالملك العادل (مثل عمر بن عبد العزيز ونور الدين زنكي) يُمدح بقدر التزامه بالإسلام، والحاكم الظالم يُنكر عليه بمقدار خروجه على الإسلام، بينما تبقى **نصوص القرآن والسنة ومقاصد العدل** هي الميزان الأعلى الذي يحكم على الجميع.',
      quranHadithEvidence:
        '- مبدأ المسؤولية الفردية: ﴿وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ﴾ [الأنعام: ١٦٤].\n- قاعدة تداول الأيام والامتحان التاريخي: ﴿وَتِلْكَ الْأَيَّامُ نُدَاوِلُهَا بَيْنَ النَّاسِ﴾ [آل عمران: ١٤٠].\n- الأمر الصريح بالعدل المطلق: ﴿إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ﴾ [النحل: ٩٠].',
      scientificHistoricalEvidence:
        'فصّل **ابن خلدون** في *المقدمة* القوانين الاجتماعية التي تفسّر صعود وسقوط الدول الإسلامية دون اختزالها في مثالية ساذجة ولا جلد ذات ظالم؛ كما وثّق المؤرخ **آيرا لابيدوس** (*A History of Islamic Societies*) و**وائل حلاق** الاستقلال المؤسسي للقضاء والعلماء والأوقاف كأحد أعظم الإنجازات المدنية في التاريخ العالمي.',
      counterObjections:
        'قد يقول قائل: «هذا التفريق مقنع في المآسي؛ لكنكم أنتم تحتفون بالمنجزات العلمية والحضارية كمنجزات "إسلامية" وتتبرؤون من المظالم!»\nوالجواب الذكي: المعيار واحد ومتسق! كل منجزٍ **انسجم مع أوامر القرآن وقيم العدل والعلم والرحمة** (كالمستشفيات والجامعات والتعايش والأمانة العلمية) يُنسب لتأثير الإسلام المباشر؛ وكل مظلمة **خالفت صريح القرآن والسنة** (كالاستبداد أو الظلم أو الغدر) تُنسب لضعف البشر ومخالفتهم للنص! هذا هو عين العدل المنهجي.',
      conclusion:
        'التاريخ الإسلامي ليس كتاباً مقدساً ثانياً ولا سلسلة أخطاء مطلقة، بل **سجلٌ بشري حافل بالبطولات العلمية والاجتماعية وبأخطاء الملوك أيضاً**؛ ومنهج الإنصاف يوجب **محاكمة التاريخ على الإسلام، لا محاكمة الإسلام على أخطاء السياسة**.',
    },
    references: [
      {
        id: 'ref-sa-1',
        title: 'المقدمة (فصل انقلاب الخلافة إلى المُلك)',
        author: 'العلامة عبد الرحمن بن خلدون (ت ٨٠٨هـ)',
        work: 'علم الاجتماع والتاريخ',
        details: 'تحليل اجتماعي واقعي لانتقال أنظمة الحكم من الشورى الراشدة إلى الدولة الوراثية والعصبية.',
        kind: 'primary',
      },
      {
        id: 'ref-sa-2',
        title: 'A History of Islamic Societies',
        author: 'Ira M. Lapidus',
        work: 'التاريخ الاجتماعي للحضارة الإسلامية',
        details: 'توثيق أكاديمي لاستقلالية العلماء والأوقاف والمجتمع المدني عن السلطة السياسية في التاريخ الإسلامي.',
        kind: 'secondary',
      },
      {
        id: 'ref-sa-3',
        title: 'سير أعلام النبلاء (مواقف مالك وأحمد والعز بن عبد السلام)',
        author: 'الحافظ شمس الدين الذهبي (ت ٧٤٨هـ)',
        work: 'التراجم والتاريخ',
        details: 'نماذج تاريخية حية لصمود العلماء أمام جبروت السلاطين دفاعاً عن الشريعة وحقوق الناس.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['fitna-companion-conflicts-and-historical-balance', 'sharia-maqasid-vs-modern-human-rights', 'andalusia-convivencia-and-religious-pluralism'],
    argumentTree: {
      id: 'sa-root',
      label: 'الخلط بين الإسلام والتاريخ السياسي',
      role: 'claim',
      summary: 'هل يُحاكم الإسلام بأخطاء الملوك والسلاطين؟',
      epistemicTag: 'philosophical_argument',
      details: 'تحليل ابن خلدون واستقلالية العلماء ومبدأ المسؤولية الفردية.',
      children: [
        {
          id: 'sa-r1',
          label: 'استقلالية العلماء والأوقاف',
          role: 'response',
          summary: 'أبو حنيفة، مالك، أحمد، والعز بن عبد السلام قاوموا الظلم.',
          epistemicTag: 'established_fact',
          details: 'تأسيس مجتمع مدني وقضائي مستقل عن نزوة السلطان.',
        },
        {
          id: 'sa-r2',
          label: 'مقياس موحّد وعادل ضد الازدواجية',
          role: 'response',
          summary: 'محاكمة الحضارات بنظيراتها لا بإسقاط المبدأ بخطأ المخالف.',
          epistemicTag: 'philosophical_argument',
          details: 'تقرير ابن خلدون في تحول الخلافة إلى ملك عضوض.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-sa-1',
        claim: 'القول إن وجود مظالم لدى بعض الحكام المسلمين يُدين الإسلام نفسه',
        supportingEvidence: ['أمثلة استبداد سياسي وصراع على السلطة في دول تاريخية'],
        counterArguments: ['القرآن يحصر المسؤولية الفردية (ولا تزر وازرة وزر أخرى)', 'معارضة كبار أئمة الإسلام أنفسهم للظلم السياسي وتعرضهم للسجن', 'تحليل ابن خلدون الواقعي لقانون العصبية وتحوّل الخلافة إلى ملك', 'رفض ازدواجية المعايير عند مقارنة الإسلام بالاستعمار الغربي الحديث'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'نُحاكم الساسة بنص الوحي لا العكس؛ فذلك أصل التفكير النقدي النزيه.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'sa-n1', label: 'أخطاء الملوك', type: 'doubt', summary: 'دعوى إدانة الدين بالتاريخ.', x: 50, y: 18 },
        { id: 'sa-n2', label: 'النص ≠ التاريخ', type: 'response', summary: 'الأنعام: ١٦٤ ومعيار العدل.', x: 20, y: 48 },
        { id: 'sa-n3', label: 'استقلال العلماء', type: 'source', summary: 'مالك وأحمد والعز بن عبد السلام.', x: 80, y: 48 },
        { id: 'sa-n4', label: 'ابن خلدون', type: 'scholar', summary: 'المقدمة وقوانين العمران.', x: 34, y: 78 },
        { id: 'sa-n5', label: 'آيرا لابيدوس', type: 'scholar', summary: 'المجتمع المدني والأوقاف.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'sa-n1', to: 'sa-n2', relation: 'يصحّحه' },
        { from: 'sa-n1', to: 'sa-n3', relation: 'يفنّده' },
        { from: 'sa-n2', to: 'sa-n4', relation: 'حلّله' },
        { from: 'sa-n3', to: 'sa-n5', relation: 'وثّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'crusades-salah-al-din-and-jerusalem-mercy',
    slug: 'crusades-salah-al-din-and-jerusalem-mercy',
    title: 'الحروب الصليبية وفتح القدس: مقارنة أخلاقية وتاريخية بين سقوط ١٠٩٩م وتحرير ١١٨٧م',
    subtitle: 'شهادات المؤرخين الأوروبيين والإسلاميين على مجزرة الصليبيين ورحمة صلاح الدين الأيوبي',
    topicId: 'islamic-history',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم التاريخ والحضارة',
    summary:
      'يقارن المقال عملياً بين سلوك الحروب حين ينعكس في مشهد واحد هو «مدينة القدس»: سقوطها بيد الصليبيين عام ١٠٩٩م وما تبعه من إبادة عشوائية موثقة بشهادات صليبية أنفسهم، وبين استعادتها على يد صلاح الدين الأيوبي عام ١١٨٧م وما أظهره من عفو وإنسانية وحرية عبادة وفدية للفقراء من ماله الخاص — كشهادة عملية خالدة على أخلاق الحرب في الإسلام.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'مجزرة الصليبيين في ١٠٩٩م موثّقة بشهاداتهم أنفسهم',
        category: 'established_fact',
        statement: 'دوّن مؤرخون صليبيون عاصروا الحملة الأولى (مثل فولشر أوف شارتر) إبادة المسلمين واليهود وحتى قتل مسيحيين شرقيين في شوارع القدس عام ١٠٩٩م.',
      },
      {
        label: 'إشادة المؤرخين الغربيين برحمة صلاح الدين عام ١١٨٧م',
        category: 'established_fact',
        statement: 'يُجمع المؤرخون الغربيون (مثل كارين أرمسترونغ وكريستوفر تايرمان) أن صلاح الدين منع المجازر، وأطلق آلاف الفقراء مجاناً من خزينته الخاصة، وحمى الكنائس والحجاج.',
      },
    ],
    sections: {
      introduction:
        'حين يصف بعض النقاد الإسلام بأنه «دين عنف ودماء» مقابل «أخلاق الغرب والمسيحية»، فإن خير ردٍّ علمي ليس الشعارات، بل **المقارنة المباشرة في المدينة نفسها، وعلى الحجارة نفسها، في أقل من قرن واحد**: ماذا فعل الصليبيون عند دخول **القدس عام ١٠٩٩م**؟ وماذا فعل **صلاح الدين الأيوبي** عند دخولها **عام ١١٨٧م**؟!',
      disputePoint:
        'كيف ظهرت **الأخلاق الإسلامية في الحرب** مقارنةً بالحروب الصليبية عندما ملك المسلمون زمام القوة الكاملة والقدرة المطلقة على الانتقام؟',
      strongestObjection:
        'يقول المعترض: «صلاح الدين فرض فدية مالية على بعض سكان القدس مقابل خروجهم؛ أليس ذلك ابتزازاً للأسرى وليس رحمةً خالصة؟»',
      historicalBackground:
        'في يوليو **١٠٩٩م**، اقتحم الصليبيون مدينة القدس فذبحوا آلاف المدنيين من المسلمين واليهود (حتى في المسجد الأقصى وكنيس اليهود!). وتصف المصادر اللاتينية الصليبية المعاصرة نفسها مشاهد مرعبة من الدم في ساحات المدينة. وبقي الجرح غائراً في وجدان المسلمين **٨٨ سنةً كاملة**، فكان الكثيرون يتوقعون — وفق قانون الثأر البشري المعتاد — أن ينتقم صلاح الدين بمجزرة مضادة عند فتح المدينة عام **١١٨٧م**!',
      assumptionsAnalysis:
        'أدهش صلاح الدين الأيوبي خصومه والعالم كله حين أسقط منطق الانتقام وأحيا **أخلاق الفتح النبوي بمكة** عبر أربعة مواقف موثقة:\n١. **حقن الدماء ومنع أي مجزرة:** لم يُقتل مدني واحد داخل القدس بعد الاستسلام! بل وُضع **جنود مسلمون على أبواب الأحياء المسيحية والكنائس لحمايتها** من أي اعتداء أو نهب!\n٢. **أمر الفدية الرمزية وإعتاق الآلاف مجاناً:** كانت الفدية **بديلاً رحيماً عن الإعدام أو الاسترقاق** السائد في قوانين العصور الوسطى! والأعظم من ذلك: عندما عجز آلاف الفقراء عن دفع الدنانير القليلة، **أطلق صلاح الدين وأخوه العادل ألوف الأسرى مجاناً على نفقتهما الخاصة**، حتى روت المصادر الصليبية أنه وفّر **العربات والحراسة لحماية النساء والأطفال المسيحيين** في طريقهم إلى الساحل!\n٣. **إعادة اليهود وحماية كنيسة القيامة:** لم يمسّ صلاح الدين **كنيسة القيامة** بسوء (بل استشار الفقهاء فقالوا له إنه لا يجوز هدمها وتُركت للمسيحيين كما فعل عمر بن الخطاب قبله!)، وأذن لـ**اليهود** بالعودة والسكن الآمن في المدينة بعد أن أبادهم الصليبيون وطردوهم منها!\n٤. **رعاية مرضى الأعداء:** يوثق المؤرخون الأوروبيون أنه عندما مَرِض خصمه اللدود **ريتشارد قلب الأسد** بالحمى، أرسل له صلاح الدين **طبيبه الخاص وفاكهة مثلّجة بالثلج** ليداويه!',
      logicalAnalysis:
        'إن الموقف الحقيقي يكشف معدن الأخلاق في لحظة **القدرة والانتصار**. فبينما أنتج التحريض الكنسي في الحملة الصليبية الأولى **مذبحةً دامية لم ترحم حتى النساء والأطفال في المعابد**، أنتجت التربية القرآنية والنبوية — اقتداءً بعفو النبي ﷺ يوم فتح مكة «اذهبوا فأنتم الطلقاء» — **نموذج فروسية ورحمة بهر أوروبا نفسها فجعلته أسطورةً في أدبياتها!**',
      quranHadithEvidence:
        '- قوله تعالى في العفو والصفح الجميل: ﴿فَاصْفَحِ الصَّفْحَ الْجَمِيلَ﴾ [الحجر: ٨٥].\n- قوله سبحانه في كفالة التعايش والعدل: ﴿إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ﴾ [النحل: ٩٠].\n- واتّباعه المباشر لعهدة **عمر بن الخطاب** للقدس (الأمان لأهل إيلياء على أنفسهم وكنائسهم وصلبانهم) ولعفو النبي ﷺ يوم فتح مكة.',
      scientificHistoricalEvidence:
        'أقرّت المؤرخة البريطانية **كارين أرمسترونغ** (*Holy War*) ومؤرخ الحروب الصليبية **كريستوفر تايرمان** (*God’s War*) أن **فتح صلاح الدين للقدس عام ١١٨٧م يمثل إحدى أرقى لحظات الرحمة العسكرية في التاريخ الوسيط**، وأن مقارنته بمجزرة ١٠٩٩م تهدم تماماً الصورة النمطية التي تتهم الحضارة الإسلامية بالعنف الغريزي.',
      counterObjections:
        'قد يقول قائل: «هذا شرفٌ شخصي لصلاح الدين لا يُعمَّم على الإسلام!»\nوالجواب: لقد فعل صلاح الدين **ما فعله عمر بن الخطاب في القدس قبله بـ٥٥٠ عاماً، وما فعله النبي ﷺ في مكة قبلهما!** فالتكرار المدهش لنموذج العفو نفسه في القرون المختلفة برهان على أنه **ثمرةٌ مباشرة للمرجعية الدينية الإسلامية** لا مصادفة فردية عابرة.',
      conclusion:
        'بين عامي **١٠٩٩م و١١٨٧م** درسٌ تاريخي لا يُنسى: عندما ملك صلاح الدين السيف فوق رقاب خصومه، اختار **العدل والإحسان وحماية المعابد وفدية الفقراء**؛ وهو تطبيق عملي حيّ يثبت أن **الإسلام هو مدرسة الرحمة حتى في ساحات القتال**.',
    },
    references: [
      {
        id: 'ref-cc-1',
        title: 'الكامل في التاريخ (أحداث سنة ٤٩٢هـ وسنة ٥٨٣هـ)',
        author: 'الإمام عز الدين بن الأثير (ت ٦٣٠هـ)',
        work: 'التاريخ الإسلامي العام',
        details: 'توثيق معاصر ومفصل لسقوط القدس عام ١٠٩٩م وتحريرها العادل على يد صلاح الدين عام ١١٨٧م.',
        kind: 'primary',
      },
      {
        id: 'ref-cc-2',
        title: 'God’s War: A New History of the Crusades',
        author: 'Christopher Tyerman',
        work: 'التاريخ الأكاديمي للحروب الصليبية',
        details: 'دراسة أكاديمية من جامعة أكسفورد تقارن بإنصاف بين وحشية الحملة الأولى وسياسة صلاح الدين الرحيمة.',
        kind: 'secondary',
      },
      {
        id: 'ref-cc-3',
        title: 'Holy War: The Crusades and Their Impact on Today’s World',
        author: 'Karen Armstrong',
        work: 'تاريخ الأديان المقارن',
        details: 'شهادة تاريخية واضحة على تسامح صلاح الدين وعودة اليهود وحماية كنيسة القيامة.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['jihad-warfare-and-sword-verse-context', 'religious-minorities-jizya-and-dhimma', 'andalusia-convivencia-and-religious-pluralism'],
    argumentTree: {
      id: 'cc-root',
      label: 'القدس بين ١٠٩٩م و١١٨٧م',
      role: 'claim',
      summary: 'ماذا تكشف مقارنة الصليبيين بصلاح الدين عن أخلاق الحرب؟',
      epistemicTag: 'established_fact',
      details: 'مجزرة موثقة بشهادات صليبية مقابل عفو وحماية لكنيسة القيامة.',
      children: [
        {
          id: 'cc-r1',
          label: 'منع المجازر وفدية الفقراء',
          role: 'response',
          summary: 'إطلاق آلاف الأسرى من مال صلاح الدين وحراسة الكنائس.',
          epistemicTag: 'established_fact',
          details: 'توثيق ابن الأثير وتايرمان وأرمسترونغ.',
        },
        {
          id: 'cc-r2',
          label: 'امتداد لعهد عمر وفتح مكة',
          role: 'response',
          summary: 'ثمرة مباشرة لأخلاق الإسلام وليست صدفة فردية.',
          epistemicTag: 'established_fact',
          details: 'مقارنة مع عودة اليهود وعلاج ريتشارد قلب الأسد.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-cc-1',
        claim: 'القول إن الجيوش الإسلامية كانت أكثر وحشية من خصومها في العصور الوسطى',
        supportingEvidence: ['صور نمطية متأثرة بالدعاية الحربية والتوترات المعاصرة'],
        counterArguments: ['مجزرة ١٠٩٩م بالقدس بشهادة الصليبيين أنفسهم (فولشر أوف شارتر)', 'منع صلاح الدين لأي مجزرة عام ١١٨٧م وإعتاق الفقراء على نفقته', 'حماية كنيسة القيامة وإعادة اليهود الآمنين إلى القدس', 'التكرار التاريخي لنموذج العفو منذ فتح مكة وعهدة عمر'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'مقارنة الحدثين في نفس المدينة تقطع كل مجال للتعميم الإعلامي الظالم.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'cc-n1', label: 'شبهة العنف الحربي', type: 'doubt', summary: 'اتهام الحضارة الإسلامية بالقسوة.', x: 50, y: 18 },
        { id: 'cc-n2', label: 'رحمة صلاح الدين ١١٨٧', type: 'response', summary: 'منع المجازر وحماية الكنائس.', x: 20, y: 48 },
        { id: 'cc-n3', label: 'مجزرة ١٠٩٩م', type: 'source', summary: 'شهادات صليبية معاصرة.', x: 80, y: 48 },
        { id: 'cc-n4', label: 'ابن الأثير', type: 'scholar', summary: 'الكامل في التاريخ.', x: 34, y: 78 },
        { id: 'cc-n5', label: 'كريستوفر تايرمان', type: 'scholar', summary: 'God’s War (أكسفورد).', x: 66, y: 78 },
      ],
      edges: [
        { from: 'cc-n1', to: 'cc-n2', relation: 'يفنّده' },
        { from: 'cc-n2', to: 'cc-n3', relation: 'يقارَن بـ' },
        { from: 'cc-n2', to: 'cc-n4', relation: 'وثّقه' },
        { from: 'cc-n2', to: 'cc-n5', relation: 'أشاد به' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'conversion-rates-and-cultural-continuity-history',
    slug: 'conversion-rates-and-cultural-continuity-history',
    title: 'كيف تحوّل الشرق الأوسط إلى الإسلام؟ قراءة إحصائية لريتشارد بولييت وسير التعايش',
    subtitle: 'لماذا استغرق الأمر قروناً طويلة لتصبح الأغلبية مسلمة؟ تفنيد أسطورة الإكراه الفوري بالأرقام',
    topicId: 'islamic-history',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم التاريخ والحضارة',
    summary:
      'يفنّد المقال دعوى «الإسلام أُكرهت عليه الشعوب المفتوحة بحدّ السيف» عبر الدليل الرقمي والإحصائي القاطع! استناداً إلى أبحاث المؤرخ ريتشارد بولييت (جامعة كولومبيا) وتوماس أرنولد وهيو كينيدي، يثبت المقال أن مصر والشام والعراق وإيران بقيت ذات أغلبية غير مسلمة قروناً طويلة بعد الفتح، وأن اعتناق الإسلام تمّ عبر مسار اجتماعي ودعوي وثقافي سلمي وتدريجي.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'مصر والشام والعراق بقيت أغلبية مسيحية قروناً بعد الفتح',
        category: 'established_fact',
        statement: 'تكشف الدراسات الإحصائية والتاريخية الحديثة أن تحول مصر والشام إلى أغلبية مسلمة استغرق قرابة ٣ إلى ٤ قرون بعد الفتح الإسلامي، لا أياماً بالسيف!',
      },
      {
        label: 'أكبر بلدان المسلمين اليوم لم يدخلها جيش فاتح قط',
        category: 'established_fact',
        statement: 'إندونيسيا (أكبر دولة إسلامية سكاناً) وماليزيا وشرق وغرب أفريقيا اعتنقت الإسلام عبر التجار والعلماء والدعاة والأخلاق، لا بالجيوش.',
      },
    ],
    sections: {
      introduction:
        'تتخيل الصورة النمطية الشائعة أن الجيوش الإسلامية دخلت الشام ومصر وإيران فأشهرت السيوف فوق رقاب الناس قائلةً: «أسلم أو تُقتل!» فأصبح الجميع مسلمين في ليلة واحدة! غير أن **الرياضيات والإحصاء التاريخي** يملكان قدرةً مذهلة على هدم الخرافات؛ فـ**الأرشيف والأنساب والسجلات الضريبية** تكشف **مساراً بطيئاً سلمياً استغرق مئات السنين!**',
      disputePoint:
        'هل تحولت شعوب المشرق وشمال أفريقيا إلى الإسلام **قسراً وتحت تهديد السلاح لحظة الفتح**، أم **تدرّجياً عبر قرون من الاحتكاك الثقافي والاجتماعي والاقتصادي والاقتناع العقائدي**؟',
      strongestObjection:
        'يقول المعترض: «حتى لو لم يُكره الناس بالسيف مباشرةً، ألم تكن الجزية والامتيازات الاجتماعية تدفعهم إلى اعتناق الإسلام؟»',
      historicalBackground:
        'في عام ١٩٧٩م، نشر المؤرخ الأمريكي المرموق **ريتشارد بولييت** (جامعة كولومبيا) دراسته الإحصائية الرائدة *Conversion to Islam in the Medieval Period* باستخدام تحليل **آلاف الأنساب والتراجم التاريخية**؛ فكشف منحنى التحوّل الديني الفعلي في إيران ومصر والشام والعراق وإسبانيا — وكانت النتيجة **صدمةً كاملةً لأصحاب نظرية السيف!**',
      assumptionsAnalysis:
        'تسقط نظرية الإكراه الديني أمام أربع حقائق رقمية وتاريخية لا تقبل الجدل:\n١. **قرون من الأغلبية غير المسلمة:** يُظهر منحنى بولييت وتقديرات **هيو كينيدي** و**آيرا لابيدوس** أن:\n   - **إيران** لم تبلغ أغلبية مسلمة إلا حوالي **القرن التاسع الميلادي** (بعد نحو ٢٠٠ سنة من الفتح!).\n   - **الشام والعراق** لم يبلغا أغلبية مسلمة إلا قرابة **القرن التاسع إلى العاشر الميلادي**.\n   - **مصر** بقيت **ذات أغلبية مسيحية قبطية قرابة ٤ قرون كاملة** حتى قرابة **القرن الحادي عشر الميلادي** (بعض الباحثين يرجّح امتداد التوازن إلى العصر المملوكي!). ولو كان السيف هو وسيلة الدعوة، لأبيدت هذه الأغلبية في أول عشر سنوات!\n٢. **لماذا عارض بعض الحكام الأمويين أنفسهم دخول الشعوب في الإسلام؟!** من المفارقات التاريخية المدهشة (المسجلة في **الطبري**!) أن بعض الولاة الأمويين **تضايقوا من سرعة إسلام الموالي** لأنه **يُسقط عنهم الجزية ويُقلّل إيرادات الضريبة** — حتى تصدّى لهم **عمر بن عبد العزيز** قائلاً كلمته الخالدة: **«إن الله إنما بعث محمداً ﷺ هادياً ولم يبعثه جابياً!»** فهذا ينسف تماماً دعوى أن الدولة كانت تجبر الناس على الإسلام!\n٣. **حفظ اللغات والكنائس والأقليات لـ١٤٠٠ عام:** لو أُكره الناس على ترك دينهم، كيف بقيت **الكنائس الشرقية الأرثوذكسية والسريانية والأرمنية والقبطية، وكنُس اليهود، واللغة القبطية والآرامية والأمازيغية** حيّةً متصلةً داخل بلاد الإسلام أربعة عشر قرناً حتى يومنا هذا؟!\n٤. **قوة النموذج التوحيدي والأخلاقي:** جذبت **بساطة التوحيد الإسلامي** (مقابل التعقيدات اللاهوتية والاضطهاد الطائفي البيزنطي بين الكنائس!)، و**انعدام الكهنوت والوساطة**، و**العدالة التجارية والتكافل الأسري** قلوب الملايين طواعيةً في المشرق، وفي **إندونيسيا وماليزيا وشرق أفريقيا** حيث لم تطأ قدم جيش عربي قط!',
      logicalAnalysis:
        'الفرق حاسم بين **«الفتح العسكري السياسي»** الذي استبدل الحكم البيزنطي والفارسي بحكم عربي إسلامي جديد، وبين **«الانتشار الديني»** الذي حدث **بعده بقرون** عبر التعايش والمسجد والتجارة والعلماء وجمال القرآن! وخلط الحدثين معاً مغالطة تاريخية أولية.',
      quranHadithEvidence:
        '- القاعدة القطعية في الدعوة: ﴿لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ﴾ [البقرة: ٢٥٦].\n- منهج البلاغ الهادئ: ﴿ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ﴾ [النحل: ١٢٥].\n- قول الخليفة الراشد عمر بن عبد العزيز رفضاً لإبقاء الجزية على من أسلم: «إن الله بعث محمداً هادياً ولم يبعثه جابياً».',
      scientificHistoricalEvidence:
        'تضافرت شهادات كبار المؤرخين الغربيين — **توماس أرنولد** (*The Preaching of Islam*)، و**ريتشارد بولييت** (*Conversion to Islam in the Medieval Period*)، و**هيو كينيدي** (*The Great Arab Conquests*) — على أن الإسلام لم ينتشر بالإكراه في الشرق الأوسط ولا في آسيا وإفريقيا، وأن **الفتوحات العربية فتحت الساحة السياسية وأنهت الاضطهاد البيزنطي**، بينما **تولّت الجاذبية الروحية والتجارة والأخلاق** اعتناق الشعوب طواعيةً عبر القرون.',
      counterObjections:
        'قد يقول قائل: «لكن البعض أسلم هرباً من الجزية!»\nوالجواب: حتى لو فعل قليلون ذلك بدافع دنيوي، فالجزية كانت **مبلغاً سنوياً صغيراً** أقل من **الزكاة الإلزامية** (٢.٥% من كل المال!) ومن **مخاطر الخدمة العسكرية** التي أُعفي منها الذمي! فلا يُعقل مالياً أن يتنازل تاجر غني عن دينه هرباً من دينار واحد سنوياً ليدفع أضعافه زكاةً ويعرّض نفسه للجهاد في الجيش!',
      conclusion:
        'تُسقط الأرقام التاريخية ومنحنيات التحوّل الديني أسطورة «الإسلام انتشر بالسيف» نهائياً: فقد بقيت **الأغلبية غير المسلمة في قلب العالم الإسلامي قروناً طويلةً آمنةً**، ودخلت الشعوب دين الله **طواعيةً وتدرّجاً بجمال التوحيد والعدل والتعايش**.',
    },
    references: [
      {
        id: 'ref-rb-1',
        title: 'Conversion to Islam in the Medieval Period',
        author: 'Richard W. Bulliet',
        work: 'التاريخ الإحصائي والاجتماعي',
        details: 'دراسة جامعة كولومبيا الرائدة التي تقيس إحصائياً وتيرة التحوّل البطيئة والسلمية للإسلام عبر قرون.',
        kind: 'secondary',
      },
      {
        id: 'ref-rb-2',
        title: 'The Preaching of Islam: A History of the Propagation of the Muslim Faith',
        author: 'Thomas W. Arnold',
        work: 'تاريخ الدعوة وانتشار الأديان',
        details: 'مرجع كلاسيكي موثّق يثبت الانتشار السلمي والتجاري للإسلام في المشرق وآسيا وأفريقيا.',
        kind: 'secondary',
      },
      {
        id: 'ref-rb-3',
        title: 'The Great Arab Conquests',
        author: 'Hugh Kennedy',
        work: 'تاريخ الفتوحات المبكرة',
        details: 'تفريق أكاديمي دقيق بين التغيير السياسي للسلطة وبين التحوّل الديني السلمي طويل الأمد للشعوب.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['islam-spread-by-sword', 'library-of-alexandria-burning-myth', 'religious-minorities-jizya-and-dhimma'],
    argumentTree: {
      id: 'rb-root',
      label: 'كيف تحوّل الشرق الأوسط للإسلام؟',
      role: 'claim',
      summary: 'هل اعتنقت الشعوب الإسلام قسراً لحظة الفتح؟',
      epistemicTag: 'established_fact',
      details: 'منحنيات بولييت الإحصائية وبقاء الأغلبية المسيحية قروناً.',
      children: [
        {
          id: 'rb-r1',
          label: '٣ إلى ٤ قرون لتكوّن الأغلبية المسلمة',
          role: 'response',
          summary: 'إيران (القرن ٩م)، الشام (٩-١٠م)، مصر (القرن ١١م).',
          epistemicTag: 'established_fact',
          details: 'إحصاءات ريتشارد بولييت وهيو كينيدي تنقض الإكراه الفوري.',
        },
        {
          id: 'rb-r2',
          label: 'الانتشار السلمي والتجاري المستقل',
          role: 'response',
          summary: 'إندونيسيا وماليزيا وأفريقيا بلا جيش فاتح واحد.',
          epistemicTag: 'established_fact',
          details: 'ومقارنة كلفة الجزية بالزكاة والخدمة العسكرية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-rb-1',
        claim: 'القول إن الشعوب المفتوحة أُجبرت بحد السيف على اعتناق الإسلام فور الفتح',
        supportingEvidence: ['الخلط بين سرعة الفتح السياسي وبطء التحوّل الديني'],
        counterArguments: ['بقاء مصر أغلبية قبطية نحو ٤ قرون بعد الفتح (بولييت)', 'شكوى بعض الولاة الأمويين من إسلام الناس لنقص الجزية لا إجبارهم!', 'بقاء الكنائس والكنُس واللغات القديمة ١٤ قرناً متصلة', 'دخول إندونيسيا وماليزيا وشرق أفريقيا بلا حملات عسكرية'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الأدلة الإحصائية المعاصرة تطوِي نهائياً أسطورة الإكراه الجماعي السريع.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'rb-n1', label: 'أسطورة الإكراه الفوري', type: 'doubt', summary: 'دعوى الأسلمة بحد السيف.', x: 50, y: 18 },
        { id: 'rb-n2', label: 'منحنيات التحوّل', type: 'response', summary: '٣–٤ قرون للأغلبية المسلمة.', x: 20, y: 48 },
        { id: 'rb-n3', label: 'بقاء الأقليات ١٤ قرناً', type: 'source', summary: 'الأقباط والسريان وإندونيسيا.', x: 80, y: 48 },
        { id: 'rb-n4', label: 'ريتشارد بولييت', type: 'scholar', summary: 'جامعة كولومبيا (١٩٧٩م).', x: 34, y: 78 },
        { id: 'rb-n5', label: 'توماس أرنولد', type: 'scholar', summary: 'The Preaching of Islam.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'rb-n1', to: 'rb-n2', relation: 'يهدمه' },
        { from: 'rb-n1', to: 'rb-n3', relation: 'يفنّده' },
        { from: 'rb-n2', to: 'rb-n4', relation: 'أثبته' },
        { from: 'rb-n3', to: 'rb-n5', relation: 'وثّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'reason-vs-revelation-harmony-islam',
    slug: 'reason-vs-revelation-harmony-islam',
    title: 'هل يتعارض العقل مع النقل في الإسلام؟ قاعدة «درء التعارض» وموقف ابن رشد وابن تيمية',
    subtitle: 'تفريق جوهري بين «ما يحيله العقل» و«ما تعجز عنه الحواس»، وإبراز عقلانية الخطاب القرآني',
    topicId: 'philosophy-reason',
    difficulty: 'متوسط',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الفلسفة والعقل',
    summary:
      'يناقش المقال الدعوى العلمانية بأن الإيمان الديني يقتضي «تعطيل العقل والتسليم الأعمى». يبيّن البحث المركزية الهائلة للعقل والبرهان في القرآن الكريم، ويستعرض التراث الفلسفي والكلامي الإسلامي — خصوصاً قاعدتي «الحق لا يضادّ الحق» عند ابن رشد و«درء تعارض العقل والنقل» عند ابن تيمية — موضحاً الفرق الحاسم بين المستحيل العقلي وما هو فوق الإدراك الحسي.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'استحالة تعارض صريح العقل مع صحيح النقل',
        category: 'established_fact',
        statement: 'اتفق أعلام الإسلام (على اختلاف مدارسهم كابن رشد والغزالي وابن تيمية والرازي) أن الوحي الإلهي الصحيح لا يمكن أن يناقض حقيقة عقلية قطعية أبداً.',
      },
      {
        label: 'مفهوم «المحالات العقلية» مقابل «المحارات العقلية»',
        category: 'philosophical_argument',
        statement: 'لا يطلب الإسلام الإيمان بـ«المستحيل العقلي» (كاجتماع النقيضين أو ٣=١)، بل يخبر أحياناً عن غيبيات «فوق الإدراك الحسي» مما لا يحيله العقل.',
      },
    ],
    sections: {
      introduction:
        'يُصوَّر الدين في الخطاب الإلحادي غالباً بوصفه «نقيضاً للعقل» يفرض على أتباعه أن يغلقوا أدمغتهم عند عتبة المعبد! قد يصدق هذا التصور على بعض العقائد المتناقضة منطقياً التي ألزمت أتباعها بـ«أؤمن لأن ذلك لا يُعقَل»، لكنه **ينهار تماماً أمام الإسلام الذي جعل العقل شرطاً للتكليف وميزاناً لفهم البرهان!**',
      disputePoint:
        'هل يطلب الإسلام من المؤمن **إلغاء عقله لتصديق الوحي**، أم يُؤسّس **توافقاً معرفياً عميقاً** بين العقل الصريح والوحي الصحيح؟',
      strongestObjection:
        'يقول المعترض: «الإيمان بالغيبيات مثل الملائكة والجنة والبعث والمعجزات هو تصديق بأمور لا يقبلها العقل؛ فأين العقلانية في ذلك؟»',
      historicalBackground:
        'خاطب القرآن الكريم عقول الناس بمفردات **العقل والتفكر والتدبر والنظر والبرهان** في مئات الآيات؛ بل يُقرّ علماء أصول الفقه الإجماع على أن **«العقل مناط التكليف»** — فمن فقد عقله سقطت عنه الصلاة والصيام والحساب! وفي تاريخ الفكر الإسلامي أبدع **ابن رشد** (*فصل المقال*)، و**الغزالي** (*المستصفى*)، و**ابن تيمية** (*درء تعارض العقل والنقل*) أرقى محاولات التأصيل لعلاقة العقل بالوحي في تاريخ الفلسفة البشرية.',
      assumptionsAnalysis:
        'يزول التوتر المزعوم بين العقل والنقل عبر ثلاث قواعد ذهبية أرستها الحضارة الإسلامية:\n١. **التمييز الفاصل بين «ما يُحيله العقل» و«ما تعجز عنه التجربة اليومية»:** المستحيل العقلي مثل «الدائرة المربعة» أو «١+١+١=١ بالجهة نفسها» يرفضه العقل قطعاً؛ **ولا يوجد في أصول الإسلام شيء واحد من هذا النوع!** أما البعث أو الملائكة أو خرق العادة فليست مستحيلة عقلاً؛ لأن العقل يقرّر أن **من خلق الكون أول مرة من العدم قادرٌ على إعادة خلقه وتشكيل قوانينه**! ولهذا قال العلماء: «الغيب يأتي بـ**محارات العقول** (ما يُبهرها لسعته) لا بـ**محالات العقول** (ما يناقض المنطق)».\n٢. **منهج «درء التعارض» عند ابن تيمية:** إذا بدا في لحظة ما «تعارض» بين نص شرعي ودليل عقلي، فالأمر لا يخلو من أحد احتمالات ثلاثة:\n   - إما أن النص **غير صحيح الثبوت** (كحديث ضعيف أو موضوع)؛\n   - أو أن النص **صحيح لكن فهمنا له غير قطعي** (فيُحمل على معناه العربي الصحيح المتسق مع الحقيقة)؛\n   - أو أن ما سُمّي «دليلاً عقلياً» هو في الحقيقة **مجرد فرضية ظنية أو وهم فلسفي غير قطعي**!\n   وعليه **يستحيل اجتماع قطعي عقلي مع قطعي نقلي متناقضَين!**\n٣. **العقل نفسه يشهد بحدوده وبحاجته للوحي:** كما أن **العين** رائعة في الرؤية لكنها تعجز عن سماع الأصوات، فـ**العقل** عظيم في كشف القوانين والمنطق وإثبات وجود الخالق وصدق الرسالة، لكنه يعجز وحده عن تحديد **تفاصيل العبادة والغيب ومصير الروح بعد الموت** — وهنا يجيء الوحي **مكمّلاً للعقل لا معطِّلاً له!**',
      logicalAnalysis:
        'العبارة الخالدة لـ**أبي الوليد بن رشد** في *فصل المقال*: **«فإن الحق لا يضادّ الحق، بل يوافقه ويشهد له»** تلخص جوهر الموقف الإسلامي! فالعقل (قراءة كتاب الله المسطور في الكون) والوحي (قراءة كتاب الله المتلو في القرآن) **يصدران عن مصدر واحد هو العليم الحكيم**، ومستحيلٌ أن يكذب الله في خلقه ليصدق في قوله!',
      quranHadithEvidence:
        '- التحدي البرهاني المفتوح في القرآن: ﴿قُلْ هَاتُوا بُرْهَانَكُمْ إِن كُنتُمْ صَادِقِينَ﴾ [البقرة: ١١١].\n- الدعوة إلى الفحص العقلي وعدم التناقض: ﴿أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا﴾ [النساء: ٨٢].\n- تعظيم أصحاب العقول المتأملة: ﴿إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ﴾ [آل عمران: ١٩٠].',
      scientificHistoricalEvidence:
        'خصّص **ابن تيمية** موسوعته الفلسفية الضخمة *درء تعارض العقل والنقل* (في أكثر من عشرة مجلدات!) لنقض دعوى تقديم الوهم على النص أو النص المظنون على البرهان العقلي؛ وقرّر **ابن رشد** في *فصل المقال* أن النظر العقلي في الكون **واجبٌ شرعاً**؛ كما أسّس **أبو منصور الماتريدي** و**الفخر الرازي** منهجاً معرفياً محكماً يضع **البديهيات العقلية في صدارة طرق اليقين**.',
      counterObjections:
        'قد يقول قائل: «إن كان العقل معياراً، فلماذا لا تكتفون به وتستغنون عن الأديان تماماً؟»\nوالجواب: العقل نفسه **يقرّر أنه غير مستقل بكل شيء**! فكما أنك تعتمد على **خبر الطبيب الموثوق** أو **أقوال المؤرخين** لمعرفة ما لم تره بعينك، فأنت تستعمل عقلك أولاً **للتأكد من صدق الرسالة والنبوة**، فإذا ثبت صدقها بالبرهان العقلي، صار من **أوجب العقل** تصديق ما أخبر به الصادق المصدوق في الغيب والأخلاق والتشريع!',
      conclusion:
        'لا يصادر الإسلام العقل أبداً، بل **يجعله بوّابة الإيمان وشرط التكليف وميزان التثبت من البرهان**؛ فـ«العقل الصريح» و«النقل الصحيح» **توأمان لا يتعارضان، لأن مصدرهما واحد هو الحق سبحانه**.',
    },
    references: [
      {
        id: 'ref-rr-1',
        title: 'درء تعارض العقل والنقل',
        author: 'شيخ الإسلام ابن تيمية (ت ٧٢٨هـ)',
        work: 'الفلسفة والعقيدة الإسلامية',
        details: 'موسوعة فكرية نقدية تثبت استحالة التناقض بين صريح العقل وصحيح النقل.',
        kind: 'primary',
      },
      {
        id: 'ref-rr-2',
        title: 'فصل المقال فيما بين الحكمة والشريعة من الاتصال',
        author: 'القاضي أبو الوليد بن رشد (ت ٥٩٥هـ)',
        work: 'الفلسفة الإسلامية والأصول',
        details: 'تقرير القاعدة الشهيرة بأن الحق لا يضادّ الحق بل يوافقه ويشهد له، ووجوب النظر العقلي.',
        kind: 'primary',
      },
      {
        id: 'ref-rr-3',
        title: 'التوحيد (مقدمة مصادر المعرفة)',
        author: 'الإمام أبو منصور الماتريدي (ت ٣٣٣هـ)',
        work: 'علم الكلام ونظرية المعرفة',
        details: 'أقدم تصنيف إسلامي منهجي لطرق العلم اليقيني: الحواس، والأخبار الصادقة، والنظر العقلي.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['logical-positivism-and-self-refuting-empiricism', 'ghazali-philosophy-critique-and-islamic-fallacy', 'scientism-vs-science-limits'],
    argumentTree: {
      id: 'rr-root',
      label: 'العقل والنقل في الإسلام',
      role: 'claim',
      summary: 'هل يتعارض الإيمان الديني مع العقل والمنطق؟',
      epistemicTag: 'established_fact',
      details: 'قاعدة استحالة تعارض قطعي العقل مع قطعي النقل.',
      children: [
        {
          id: 'rr-r1',
          label: '«الحق لا يضادّ الحق»',
          role: 'response',
          summary: 'الوحي والكون صادران عن خالق واحد فلا يتناقضان.',
          epistemicTag: 'philosophical_argument',
          details: 'إبراز موقف ابن رشد في فصل المقال وابن تيمية في درء التعارض.',
        },
        {
          id: 'rr-r2',
          label: 'المحار العقلي لا المحال العقلي',
          role: 'response',
          summary: 'الغيب فوق الإدراك الحسي لكنه لا يناقض بديهيات المنطق.',
          epistemicTag: 'established_fact',
          details: 'واعتبار العقل مناط التكليف وميزان قبول البرهان.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-rr-1',
        claim: 'الدعوى بأن الإسلام يطلب تعطيل العقل وتصديق المتناقضات المنطقية',
        supportingEvidence: ['الخلط بين بعض المذاهب الدينية المتناقضة وبين أصول الإسلام'],
        counterArguments: ['مئات الآيات القرآنية الآمرة بالتعقل والتفكر والبرهان', 'جعل العقل مناط التكليف في أصول الفقه الإسلامي بإجماع الأمة', 'تراث ابن رشد والماتريدي وابن تيمية في توافق العقل والنقل', 'خلو عقائد الإسلام الأساسية من أي مستحيل عقلي كاجتماع النقيضين'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'التسليم الصحيح للغيب يُبنى بعد التحقق العقلي التام من صدق المصدر، لا قبله.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'rr-n1', label: 'دعوى تعارض العقل والنقل', type: 'doubt', summary: 'اتهام الإيمان بتعطيل العقل.', x: 50, y: 18 },
        { id: 'rr-n2', label: 'الحق لا يضاد الحق', type: 'response', summary: 'وحدة مصدر الكون والوحي.', x: 20, y: 48 },
        { id: 'rr-n3', label: 'المحار ≠ المحال', type: 'response', summary: 'الغيب لا يناقض المنطق.', x: 80, y: 48 },
        { id: 'rr-n4', label: 'ابن رشد', type: 'scholar', summary: 'فصل المقال.', x: 34, y: 78 },
        { id: 'rr-n5', label: 'ابن تيمية', type: 'scholar', summary: 'درء تعارض العقل والنقل.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'rr-n1', to: 'rr-n2', relation: 'ينقضه' },
        { from: 'rr-n1', to: 'rr-n3', relation: 'يصحّحه' },
        { from: 'rr-n2', to: 'rr-n4', relation: 'قرّره' },
        { from: 'rr-n2', to: 'rr-n5', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'logical-positivism-and-self-refuting-empiricism',
    slug: 'logical-positivism-and-self-refuting-empiricism',
    title: 'سقوط الوضعية المنطقية والتجريبية الصرفة: هل توجد حقيقة خارج المختبر؟',
    subtitle: 'التناقض الذاتي لـ«مبدأ التحقق الحسي»، وتعدّد مصادر المعرفة الإنسانية بين الحس والعقل والخبر',
    topicId: 'philosophy-reason',
    difficulty: 'متقدم',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الفلسفة والعقل',
    summary:
      'يفكّك المقال الشعار الرائج في المادية الحديثة: «لا أصدق شيئاً لا أراه في المختبر أو أقيسه بالتجربة!» يوضّح البحث أن هذا المبدأ (الوضعية المنطقية) قد انهار وسقط أكاديمياً في القرن العشرين بسبب تناقضه الذاتي القاتل، ويستعرض الحقائق البديهية الكبرى التي يثق بها البشر جميعاً وهي خارج المختبر: الرياضيات، المنطق، الأخلاق، التاريخ، والوعي.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'التناقض الذاتي القاتل لمبدأ التحقق الحسي',
        category: 'philosophical_argument',
        statement: 'عبارة «لا يُقبل إلا ما يمكن التحقق منه بالتجربة الحسية» ليست هي نفسها قابلة للتحقق بالتجربة الحسية — فتُدين نفسها وتُبطل ذاتها!',
      },
      {
        label: 'إجماع فلاسفة العلم على وفاة الوضعية المنطقية',
        category: 'established_fact',
        statement: 'اعترف رواد الوضعية المنطقية أنفسهم (مثل آير في أواخر حياته، وبعد نقد كارل بوبر وكواين) بأن المذهب سقط علمياً وفلسفياً.',
      },
    ],
    sections: {
      introduction:
        'حين يعرض المؤمن برهاناً عقلياً على وجود الخالق أو يتحدث عن الروح والأخلاق والغيب، يبادر البعض بتكرار عبارة مألوفة: **«هات لي الله تحت المجهر! لا أؤمن بشيء خارج المنهج التجريبي والمختبر!»** والمفارقة أن هذه الفلسفة (الوضعية المنطقية) **جُثّة فلسفية دفنها فلاسفة الغرب أنفسهم منذ نصف قرن**، لكن صداها ما زال يتردد في النقاشات الشعبية!',
      disputePoint:
        'هل **التجربة الحسية المختبرية** هي **الطريق الوحيد** لبلوغ المعرفة الحقيقية، أم أنها **مجرد نافذة واحدة قيّمة** إلى جانب **المنطق والرياضيات والخبر الصادق والوعي الداخلي**؟',
      strongestObjection:
        'يقول المعترض: «رغم نقد الفلاسفة لبعض صيغ الوضعية المنطقية، فإن العلم التجريبي وحده هو الذي صنع الطائرات والهواتف وعالج الأمراض، بينما الفلسفة والدين لم ينتجا تكنولوجيا!»',
      historicalBackground:
        'في عشرينيات القرن العشرين، أسّست **حلقة فيينا (Vienna Circle)** مذهب **الوضعية المنطقية (Logical Positivism)** الذي أعلن أن أي جملة ليست «تجريبية» ولا «تعريفاً رياضياً» فهي **كلام فارغ بلا معنى**! وبدا ذلك للبعض كضربة قاضية للدين والميتافيزيقا، حتى اكتشف الفلاسفة (مثل **كارل بوبر** و**و. ف. أ. كواين**) أن المبدأ **يأكل نفسه بنفسه كما يقتل السمّ حامله!**',
      assumptionsAnalysis:
        'تنهار التجريبية الصرفة بثلاث ضربات عقلية بسيطة:\n١. **الانتحار المنطقي الذاتي:** اسأل صاحب مقولة «لا أقبل إلا ما يُثبَت في المختبر» سؤالاً واحداً لطيفاً: **«في أي مختبر أو أنبوب اختبار أثبتَّ صحة هذه المقولة نفسها؟»** الجواب: لا توجد تجربة كيميائية ولا فيزيائية تثبت أنها صحيحة! إذن **المقولة نفسها تخرج عن دائرة المقبول بحُكم معيارها ذاته!**\n٢. **حقائق كبرى يعيش بها الجميع وهي خارج المختبر:** هل تستطيع أن تزن **العدالة** في ميزان؟ هل ترى **الرقم ٧** تحت المجهر؟ هل تثبت في تجربة مخبرية أن **الإمبراطورية الرومانية وُجدت**، أو أن **جدّك أحبّ جدّتك**، أو أن **الماضي لم يُخلق قبل خمس دقائق مع ذكرياتنا**؟! بل إن **العلم التجريبي نفسه يستند إلى مسلّمات غير تجريبية**: صحة المنطق، وقابلية الكون للفهم، وصدق الذاكرة، وأمانة العلماء في تقاريرهم!\n٣. **الخلط بين «النافع تقنياً» وبين «الحقيقة الكاملة»:** كون الميكروسكوب رائعاً في رؤية البكتيريا وصنع الهواتف لا يعني أنه **يقيس المعنى أو الأخلاق أو القصد أو جمال القصيدة أو وجود الله!**؛ وإصرارك على قياس «وجود الله» بالمسطرة المادية يشبه استخدام **جهاز قياس الحرارة (الترمومتر)** لاكتشاف **جمال قصيدة للمتنبي** ثم إعلان: «بما أن الترمومتر لم يلتقط شيئاً، فالمتنبي غير موجود!»',
      logicalAnalysis:
        'سبقت نظرية المعرفة الإسلامية (في **علم الكلام وأصول الفقه**) الغرب بقرون إلى **التصنيف المتكامل لمصادر المعرفة**: ١- **الحواس السليمة** (للظواهر المادية)، ٢- **العقل والبديهيات** (للمنطق والرياضيات والسببية)، ٣- **الخبر الصادق المتواتر أو المعجز** (للتاريخ والوحي). وأي مذهب يحذف أحد هذه الأبواب يُصاب بـ**العمى المعرفي الجزئي**!',
      quranHadithEvidence:
        '- جمع القرآن لأبواب المعرفة الثلاثة في آية واحدة جامعة: ﴿وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ ۚ إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَٰئِكَ كَانَ عَنْهُ مَسْئُولًا﴾ [الإسراء: ٣٦].\n- مشروعية الخبر العلمي والتخصص: ﴿فَسْأَلُوا أَهْلَ الذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ﴾ [النحل: ٤٣].\n- إثبات دلالة النفس والوعي بجانب الآفاق: ﴿وَفِي أَنفُسِكُمْ ۚ أَفَلَا تُبْصِرُونَ﴾ [الذاريات: ٢١].',
      scientificHistoricalEvidence:
        'في مقابلة شهيرة عام ١٩٧٨م، حين سُئل زعيم الوضعية المنطقية في بريطانيا **أ. ج. آير (A. J. Ayer)** عمّا يراه اليوم أكبر عيب في الوضعية المنطقية، أجاب بابتسامة صريحة: **«إن أكبر عيب فيها هو أن تقريباً كل ما قلناه كان خطأً!»** وقد أوضح **كارل بوبر** (*The Logic of Scientific Discovery*) أن العلم لا يقوم على «إثبات اليقين المطلق حسياً» بل على **القابلية للتكذيب والاستدلال غير المباشر**.',
      counterObjections:
        'قد يقول قائل: «فإذا لم يكن المختبر وحده كافياً، فكيف نمنع دخول الخرافات؟»\nوالجواب: **بالمعيار العقلي والنقدي الكامل!** لا نقبل أي دعوى بلا دليل؛ إنما نفرّق بذكاء بين **«الدليل المادي التجريبي»** للعلوم الطبيعية، و**«الدليل المنطقي الفلسفي»** للقضايا العقلية، و**«الدليل التاريخي والإسنادي»** لوقائع الماضي والوحي! فكل باب يُفحص بأدلته المناسبة دون تزوير أو تعسف.',
      conclusion:
        'القول إن «الحقيقة هي فقط ما يدخل المختبر» **ادعاء متناقض ذاتياً هجره فلاسفة العلم أنفسهم**؛ أما العقلانية الحقيقية فتُكرّم العلم التجريبي في ميدانه، وتُبقي نوافذ **المنطق والأخلاق والتاريخ والوحي** مفتوحةً لرؤية الحقيقة كاملةً.',
    },
    references: [
      {
        id: 'ref-lp-1',
        title: 'The Logic of Scientific Discovery',
        author: 'Karl Popper',
        work: 'فلسفة العلم ونظرية المعرفة',
        details: 'أهم نقد أكاديمي للوضعية المنطقية ومبدأ التحقق الحسي الساذج.',
        kind: 'secondary',
      },
      {
        id: 'ref-lp-2',
        title: 'God’s Undertaker: Has Science Buried God?',
        author: 'John C. Lennox',
        work: 'فلسفة العلم والدين',
        details: 'تفكيك بسيط ومحكم لحدود التجريبية الصرفة وتوضيح تناقضها الذاتي.',
        kind: 'secondary',
      },
      {
        id: 'ref-lp-3',
        title: 'العقائد النسفية وشرحها / مواقف في نظرية المعرفة',
        author: 'الإمام عمر النسفي وسعد الدين التفتازاني',
        work: 'أصول المعرفة الإسلامية',
        details: 'التأصيل الكلاسيكي لتعدد أسباب العلم: الحواس السليمة، الخبر الصادق، والعقل.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['scientism-vs-science-limits', 'reason-vs-revelation-harmony-islam', 'relativism-and-truth-absolutism-critique'],
    argumentTree: {
      id: 'lp-root',
      label: 'سقوط الوضعية المنطقية',
      role: 'claim',
      summary: 'هل الحقيقة مقصورة على ما يُختبر في المختبر فقط؟',
      epistemicTag: 'philosophical_argument',
      details: 'التناقض الذاتي لمبدأ التحقق الحسي وتعدد أبواب المعرفة.',
      children: [
        {
          id: 'lp-r1',
          label: 'مبدأ التحقق يُبطل نفسه',
          role: 'response',
          summary: 'لا يمكن إثبات القاعدة نفسها داخل أي مختبر علمي.',
          epistemicTag: 'established_fact',
          details: 'إقرار أ. ج. آير ونقد كارل بوبر القاضي.',
        },
        {
          id: 'lp-r2',
          label: 'تكامل الحواس والعقل والخبر الصادق',
          role: 'response',
          summary: 'الرياضيات والمنطق والأخلاق والتاريخ خارج أنابيب الاختبار.',
          epistemicTag: 'established_fact',
          details: 'تطابق مع الإسراء: ٣٦ وتقسيم أسباب العلم في العقائد النسفية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-lp-1',
        claim: 'القول إن التجربة المختبرية هي المعيار الوحيد لصدق أي قضية',
        supportingEvidence: ['النجاح التقني والصناعي الباهر للعلوم الطبيعية الحديثة'],
        counterArguments: ['كون المبدأ نفسه غير قابل للإثبات التجريبي (تناقض ذاتي)', 'قيام العلم نفسه على مسلّمات منطقية ورياضية وأخلاقية غير تجريبية', 'إقرار زعماء الوضعية المنطقية (مثل آير) بسقوط المذهب تاريخياً', 'ثبوت أسباب المعرفة المتكاملة (الحس، العقل، الخبر الصادق)'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'رفض «العلموية» لا ينتقص أبداً من قيمة «العلم»، بل يحميه من الادعاء خارج اختصاصه.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'lp-n1', label: 'الوضعية المنطقية', type: 'doubt', summary: 'لا حقيقة خارج المختبر.', x: 50, y: 18 },
        { id: 'lp-n2', label: 'التناقض الذاتي', type: 'response', summary: 'القاعدة تهدم نفسها.', x: 20, y: 48 },
        { id: 'lp-n3', label: 'أسباب العلم الثلاثة', type: 'source', summary: 'الحس والعقل والخبر الصادق.', x: 80, y: 48 },
        { id: 'lp-n4', label: 'كارل بوبر', type: 'scholar', summary: 'نقد مبدأ التحقق الحسي.', x: 34, y: 78 },
        { id: 'lp-n5', label: 'التفتازاني', type: 'scholar', summary: 'تأصيل نظرية المعرفة.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'lp-n1', to: 'lp-n2', relation: 'يُسقطه' },
        { from: 'lp-n1', to: 'lp-n3', relation: 'يوسّعه' },
        { from: 'lp-n2', to: 'lp-n4', relation: 'برهنه' },
        { from: 'lp-n3', to: 'lp-n5', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'evolutionary-argument-against-naturalism',
    slug: 'evolutionary-argument-against-naturalism',
    title: 'مفارقة العقل المادي: لماذا يهدم الإلحاد الطبيعي الثقة في العقل والمنطق نفسهما؟',
    subtitle: 'من «شكّ داروين المروع» إلى حجة آلفين بلانتينغا وتوماس ناجل ضد المادية الاختزالية',
    topicId: 'philosophy-reason',
    difficulty: 'متقدم',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الفلسفة والعقل',
    summary:
      'يعرض المقال واحدة من أقوى الحجج الفلسفية المعاصرة لصالح الإيمان بالعقل المتعالي والخالق الحكيم: حجة آلفين بلانتينغا ضد الطبيعانية المادية (EAAN). إذا كان عقلنا مجرد تفاعلات كيميائية عمياء تطورت فقط لضمان البقاء والتكاثر لا لإدراك الحقيقة المجردة، فلا يوجد أي مبرر منطقي للثقة بقدرة العقل على استنتاج أي حقيقة فلسفية — بما في ذلك الإلحاد نفسه!',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'شكّ داروين الشهير نفسه في قيمة عقل القرد المتطور',
        category: 'established_fact',
        statement: 'عبّر تشارلز داروين في رسالته لويليام غراهام (١٨٨١م) عن «شكه المروّع» فيما إذا كانت قناعات عقل الإنسان المتطور من عقل أدنى تستحق أي ثقة فلسفية!',
      },
      {
        label: 'التباين بين «النجاح في البقاء» و«بلوغ الحقيقة المطلقة»',
        category: 'philosophical_argument',
        statement: 'لا يكافئ الانتخاب الطبيعي إلا السلوك المفيد للبقاء والتكاثر؛ وقد تنجو معتقدات وهمية ومفيدة تطورياً تماماً كما تنجو الصحيحة!',
      },
    ],
    sections: {
      introduction:
        'يفتخر كثير من الملحدين بأنهم «يتّبعون العقل والمنطق وحدهما»؛ لكن الفيلسوف الكبير **آلفين بلانتينغا** قلب الطاولة عليهم بسؤال مزلزل: **إذا صدّقنا روايتك المادية الكاملة (أن لا خالق ولا غاية ولا روح، وأن دماغك مجرد كيمياء عشوائية تشكّلت للتكاثر والهرب من المفترسات)، فلماذا تثق أصلاً بنتاج هذا الدماغ حين يفتي لك بأن الإلحاد صحيح؟!**',
      disputePoint:
        'هل تستطيع **الطبيعانية المادية الإلحادية** أن تقدّم تفسيراً متماسكاً لـ**موثوقية العقل الإنساني وقوانين المنطق**، أم أنها **تهدم الأساس الذي تقف عليه**؟',
      strongestObjection:
        'يقول المعترض: «أليس امتلاك دماغ يرى الواقع بدقةً مفيداً جداً للبقاء؟ فالشخص الذي يتخيل النمر أرنباً سيُؤكَل فوراً! ومن هنا طوّرنا عقلاً صادقاً!»',
      historicalBackground:
        'لم تبدأ هذه المفارقة مع **بلانتينغا** فحسب؛ بل صاغها **تشارلز داروين** نفسه عام ١٨٨١م قائلاً: «ينتابني دوماً شكٌ مروع: هل لقناعات عقل الإنسان — الذي تطوّر من عقل حيوانات دنيا — أي قيمة أو مصداقية حقيقية؟». وبلورها **سي. إس. لويس** تحت اسم **حجة العقل (Argument from Reason)**، ودعمها أخيراً الفيلسوف الملحد البارز **توماس ناجل** في كتابه المثير للجدل *Mind and Cosmos* (٢٠١٢م) الذي اعترف فيه أن المادية الداروينية تعجز عن تفسير العقل والوعي والحقيقة!',
      assumptionsAnalysis:
        'تظهر قوة مفارقة العقل المادي عبر ثلاث حقائق فلسفية حاسمة:\n١. **الانتخاب الطبيعي أعمى عن «الحقيقة» ومشغول فقط بـ«السلوك»:** لنفترض أن إنساناً بدائياً رأى نمراً، فاعتقد أنه «شبحٌ قاتل يجب الهرب منه»، أو شعر بدافع لاواعي للهرب دون أي اعتقاد صحيح — **فكلاهما يهرب وينجو ويتكاثر تماماً كما يفعل من عرف الحقيقة!** فالمادة العمياء لا تميّز بين **اعتقاد صادق ينتج الهرب** وبين **وهم مفيد ينتج الهرب ذاته**!\n٢. **فجوة الكيمياء مقابل «القصدية والمنطق»:** في الإلحاد المادي الصرف، أفكارك ليست سوى **شحنات كهربائية تحرّكها قوانين الفيزياء العمياء**! لا تقول لك الذرات «هذا صح منطقياً وهذا خطأ»؛ بل تتحرك كما تسقط الصخرة من فوق الجبل! فلو كان رأيك الإلحادي مجرد **نتيجة حتمية لحركة صوديوم وبوتاسيوم في دماغك**، فلا معنى لقولك إنك «استنتجتَ» الحقيقة بالبرهان!\n٣. **التفسير الإيماني الوحيد المتماسك:** عندما نؤمن أن **خالقاً عليماً حكيماً** هو الذي صمّم الكون وفق نظام رياضي دقيق، ومنح الإنسان **العقل والفطرة والقدرة على إدراك الحقائق المجردة** (الرياضيات العليا، وفيزياء الكم، والعدل الأخلاقي)، **تستقيم فوراً الثقة بعقولنا وبمناهج العلم والمنطق!**',
      logicalAnalysis:
        'الجمع بين **الإلحاد المادي** وبين **الثقة الكاملة في العقل النظري** يشبه الجلوس على غصن شجرة ثم استخدام منشار لقطعه! فأنت في لحظة إعلانك «أثق بعقلي لأنني أثبتُّ أنه لا يوجد إله»، **تعتمد على موثوقية أداةٍ تُفرغها فلسفتك الإلحادية من كل ضمان للموثوقية!**',
      quranHadithEvidence:
        '- إسناد نعمة الإدراك والسمع والبصر والأفئدة لخالق حكيم: ﴿وَاللَّهُ أَخْرَجَكُم مِّن بُطُونِ أُمَّهَاتِكُمْ لَا تَعْلَمُونَ شَيْئًا وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ ۙ لَعَلَّكُمْ تَشْكُرُونَ﴾ [النحل: ٧٨].\n- بيان قدرة الإنسان المكرّمة على العلم: ﴿اقْرَأْ وَرَبُّكَ الْأَكْرَمُ * الَّذِي عَلَّمَ بِالْقَلَمِ * عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ﴾ [العلق: ٣-٥].',
      scientificHistoricalEvidence:
        'أحدثت حجة **آلفين بلانتينغا** (*Where the Conflict Really Lies*) وكتاب الفيلسوف الملحد **توماس ناجل** (*Mind and Cosmos: Why the Materialist Neo-Darwinian Conception of Nature Is Almost Certainly False*) هزّة فلسفية كبرى؛ إذ أقرّ ناجل بشجاعة علمية أن **اختزال الوعي والعقل والقدرة على إدراك الحقائق الموضوعية في كيمياء عشوائية** فشل فشلاً ذريعاً، ويحتاج الكون إلى مبدأ عقلي وغايات حقيقية ليكون قابلاً للفهم!',
      counterObjections:
        'قد يقول قائل: «فهل تعني هذه الحجة أن نظرية التطور البيولوجي كلها باطلة؟»\nوالجواب: **دقة التحليل تفرض التفريق!** بلانتينغا نفسه لا ينتقد «البيولوجيا التجريبية»؛ بل ينتقد **المذهب الفلسفي الإلحادي (Naturalism)** الذي يزعم **عدم وجود خالق يوجّه الكون ويضمن موثوقية العقل البشري**! فحتى لو وُجدت آليات بيولوجية مادية، **يبقى سؤال مصدر العقل وموثوقيته والمنطق عصياً على المادية العمياء!**',
      conclusion:
        'الإيمان بالله ليس تهديداً للعقلانية، بل هو **الضمانة الفلسفية الوحيدة التي تُبرّر ثقتنا بعقولنا ومنطقنا وقدرتنا على ممارسة العلم واكتشاف الحقيقة**؛ بينما يترك الإلحاد المادي الإنسان سجينَ كيمياء عمياء لا تضمن له صدق فكرة واحدة — ولا حتى فكرة الإلحاد نفسه!',
    },
    references: [
      {
        id: 'ref-ea-1',
        title: 'Where the Conflict Really Lies: Science, Religion, and Naturalism',
        author: 'Alvin Plantinga',
        work: 'فلسفة الدين ونظرية المعرفة',
        details: 'أشهر عرض أكاديمي للحجة التطورية ضد الإلحاد الطبيعي (EAAN) وتفكيك مفارقة العقل المادي.',
        kind: 'secondary',
      },
      {
        id: 'ref-ea-2',
        title: 'Mind and Cosmos',
        author: 'Thomas Nagel',
        work: 'فلسفة العقل والعلم',
        details: 'اعتراف فيلسوف ملحد بارز بأن الرؤية المادية الداروينية العمياء عاجزة عن تفسير العقل والوعي والحقيقة.',
        kind: 'secondary',
      },
      {
        id: 'ref-ea-3',
        title: 'درء تعارض العقل والنقل (تأصيل الفطرة والعقل)',
        author: 'شيخ الإسلام ابن تيمية (ت ٧٢٨هـ)',
        work: 'نظرية المعرفة الإسلامية',
        details: 'إبراز الفطرة والعقل الصريح كأداة موثوقة غرسها الخالق لإدراك الضروريات والحق.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['consciousness-mind-and-soul-reductionism', 'reason-vs-revelation-harmony-islam', 'logical-positivism-and-self-refuting-empiricism'],
    argumentTree: {
      id: 'ea-root',
      label: 'مفارقة العقل المادي',
      role: 'claim',
      summary: 'هل يستطيع الإلحاد الطبيعي تبرير الثقة بالعقل؟',
      epistemicTag: 'philosophical_argument',
      details: 'حجة بلانتينغا التطورية واعتراف توماس ناجل وشك داروين.',
      children: [
        {
          id: 'ea-r1',
          label: 'البقاء لا يضمن إدراك الحقيقة',
          role: 'response',
          summary: 'الانتخاب الطبيعي يكافئ السلوك الناجي لا الصدق الفلسفي.',
          epistemicTag: 'philosophical_argument',
          details: 'وحتى الإلحاد نفسه يتحول إلى حركة ذرات عمياء لا استدلال منطقي.',
        },
        {
          id: 'ea-r2',
          label: 'الإيمان هو ضامن موثوقية العقل',
          role: 'response',
          summary: 'خالق عليم حكيم صمم الكون والعقل معاً للتوافق والإدراك.',
          epistemicTag: 'philosophical_argument',
          details: 'دعم توماس ناجل لنقد الاختزالية المادية وتأصيل النحل: ٧٨.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ea-1',
        claim: 'القول إن الإلحاد المادي التطوري يفسر موثوقية العقل الإنساني تفسيراً كاملاً',
        supportingEvidence: ['النجاح العملي للإنسان في التكيف واستخدام الأدوات'],
        counterArguments: ['شك داروين الشهير نفسه (١٨٨١م) في موثوقية عقل القرد المتطور', 'إمكان نجاة الوهم المفيد تطورياً تماماً كما تنجو الحقيقة', 'تحول الفكر المنطقي في المادية الصرفة إلى مجرد حركات ذرية عمياء', 'إقرار الفيلسوف الملحد توماس ناجل بفشل الاختزالية المادية أمام العقل'],
        sourceQuality: 'استدلال فلسفي مرجّح',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'التفكير المنطقي نفسه يشهد بأن وراء العقل البشري عقلاً خالقاً ومصمّماً حكيماً.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ea-n1', label: 'العقل المادي', type: 'doubt', summary: 'اختزال التفكير في كيمياء عمياء.', x: 50, y: 18 },
        { id: 'ea-n2', label: 'البقاء ≠ الحقيقة', type: 'response', summary: 'الوهم المفيد ينجو كالصواب.', x: 20, y: 48 },
        { id: 'ea-n3', label: 'شك داروين', type: 'source', summary: 'رسالة ويليام غراهام (١٨٨١م).', x: 80, y: 48 },
        { id: 'ea-n4', label: 'آلفين بلانتينغا', type: 'scholar', summary: 'حجة EAAN الفلسفية.', x: 34, y: 78 },
        { id: 'ea-n5', label: 'توماس ناجل', type: 'scholar', summary: 'Mind and Cosmos.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ea-n1', to: 'ea-n2', relation: 'يهدمه' },
        { from: 'ea-n1', to: 'ea-n3', relation: 'يعضده' },
        { from: 'ea-n2', to: 'ea-n4', relation: 'صاغه' },
        { from: 'ea-n1', to: 'ea-n5', relation: 'نقده' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'agnosticism-and-burden-of-proof-fallacy',
    slug: 'agnosticism-and-burden-of-proof-fallacy',
    title: 'نقد اللاأدرية المطلقة ومغالطة «عبء الإثبات»: هل الشكّ الدائم موقف عقلاني؟',
    subtitle: 'الفرق بين حيرة الباحث الصادق واللاأدرية العدمية، وموازنة الغزالي العقلية في القرار المصيري',
    topicId: 'philosophy-reason',
    difficulty: 'متوسط',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الفلسفة والعقل',
    summary:
      'يعالج المقال الموقف الشائع المسمّى «اللاأدرية» (Agnosticism) ودعوى البعض بأن «عبء الإثبات يقع على المؤمن وحده دون الملحد أو اللاأدري». يميّز التحليل بإنصاف بين الشكّ المؤقت الباحث عن الحقيقة وبين اللاأدرية المطلقة المتناقضة ذاتياً، ويوضّح أن كل دعوى إيجابية تحمل عبء دليلها، مستحضراً موازنة الإمام الغزالي العقلية الشهيرة التي سبقت رهان باسكال بخمسة قرون.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'التفريق بين «لا أدري حالياً» وبين «لا يمكن لأحد أن يدري أبداً»',
        category: 'philosophical_argument',
        statement: 'الأول تواضع علمي مؤقت يُفضي إلى البحث، أما الثاني فهو ادعاء معرفي ضخم ينقض نفسه لأنه يزعم معرفة حدود المعرفة كلها!',
      },
      {
        label: 'موازنة الإمام الغزالي سبقت باسكال بخمسة قرون',
        category: 'established_fact',
        statement: 'صاغ الغزالي حجة التحوّط العقلاني عند الاحتمال في كتابه ميزان العمل وأشار إليها شعراً قبل بليز باسكال بقرون طويلة.',
      },
    ],
    sections: {
      introduction:
        'في كثير من الحوارات، يختبئ البعض خلف عبارة تبدو محايدة وأنيقة: **«أنا لست ملحداً، أنا فقط لا أدري! وعبء الإثبات يقع عليكم أنتم لا عليّ!»** ولكن هل «اللاأدرية» فعلاً موقفٌ محايد؟ وهل يستطيع الإنسان أن يبني حياته كلها ومصيره الأخروي على **الوقوف الأبدي على الجدار دون قرار**؟',
      disputePoint:
        'هل **اللاأدرية الدائمة** موقفٌ عقلاني مريح ومنزه عن التحيز، أم **تجميدٌ للبحث واستقالة من التفكير** عند أهم سؤال وجودي في حياة الإنسان؟',
      strongestObjection:
        'يقول اللاأدري: «أنا لا أدّعي أن الله غير موجود حتى تطالبوني بدليل! أنتم من تدّعون وجود خالق غير مرئي، ولذلك يقع عبء الإثبات عليكم وحدكم؛ فإذا لم تقنعوني فالبقاء على عدم التصديق هو الأصل!»',
      historicalBackground:
        'في الحياة اليومية، لا نُعامل الأسئلة المصيرية بـ«عدم الاكتراث السلبي»! لو أخبرك عشرة خبراء أن **الجسر أمام سيارتك مهدّم**، لن تقول: «عبء الإثبات عليكم، وسأمشي بالسيارة فوقه حتى تقنعوني ١٠٠%!» بل العقلانية توجب **فحص الدليل بجدية**! ومثل ذلك واجه الإمام **الغزالي** أزمة شك منهجي عميق في حياته دوّنها بصدق نادر في *المنقذ من الضلال*، لكنه لم يجلس فيها كسولاً، بل **بحث بصدق حتى خرج منها إلى يقين أرسخ!**',
      assumptionsAnalysis:
        'تتضح حقيقة اللاأدرية ومغالطة «عبء الإثبات» عبر ثلاث نقاط حاسمة:\n١. **اللاأدرية المطلقة متناقضة ذاتياً:** عندما يقول قائل: «لا أحد يستطيع أبداً معرفة إن كان الله موجوداً أو لا!»، نسأله بهدوء: **«وكيف عرفت أنت هذه الحقيقة المطلقة؟»** فأنت تدّعي معرفةً كاملةً بأن كل الأدلة في الكون غير كافية! وهذا نفسه ادعاءٌ ضخم يحتاج دليلاً!\n٢. **عبء الإثبات على كل من يطلق دعوى:** نعم، المؤمن يقدم براهين وجود الله والنبوة (وقد عرضناها في المنصة من الضبط الدقيق إلى السببية وإعجاز القرآن!). لكن حين يقول اللاأدري أو الملحد: **«هذا الكون جاء بلا سبب»** أو **«كل البراهين الدينية واهية»** أو **«الوعي مجرد كيمياء»**، فهذه **دعاوى إيجابية كبرى** تتطلب هي الأخرى إثباتاً، ولا يصح الهروب من مناقشتها!\n٣. **استحالة الحياد العملي في الحياة (موازنة الغزالي العقلية):** لو أنك لا تصلي، ولا تعبد، ولا تتبع شريعة، فأنت عملياً — رغم شعار «لا أدري» — **تعيش حياة الملحد بالتمام والكمال!** ومن هنا صاغ **الغزالي** حجة عقلية واضحة: لو كان هناك **احتمال عقلي معتبر** بوجود خالق وحساب أبدي، فالعاقل لا يُقامر بمصيره الأبدي بالكسل، بل **يُسارع للبحث الصادق بأقصى جدية**!',
      logicalAnalysis:
        'الشكّ **قنطرة مؤقتة** نحو الحقيقة لا **مسكنٌ دائم**! كما أن **الطبيب والمحامي والباحث** لا يقبلون تعليق القرار إلى الأبد في قضية حياة أو موت، فإن سؤال **«من أين جئت ولماذا أنا هنا وإلى أين أمضي؟»** هو **أول وأخطر قضية تستحق بذل الوقت والقراءة والتدبر بإنصاف**.',
      quranHadithEvidence:
        '- التحذير من الاكتفاء بالظنون المرسلة عند قضية المصير: ﴿وَمَا لَهُم بِهِ مِنْ عِلْمٍ ۖ إِن يَتَّبِعُونَ إِلَّا الظَّنَّ ۖ وَإِنَّ الظَّنَّ لَا يُغْنِي مِنَ الْحَقِّ شَيْئًا﴾ [النجم: ٢٨].\n- بيان تفاوت قيمة العلم والجهل: ﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ [الزمر: ٩].\n- وعد الهداية للآفاق والأنفس: ﴿سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ﴾ [فصلت: ٥٣].',
      scientificHistoricalEvidence:
        'صاغ **الإمام أبو حامد الغزالي** (ت ٥٠٥هـ) قبل **بليز باسكال** بخمسة قرون موازنته العقلية الشهيرة في *ميزان العمل* و*إحياء علوم الدين*، موضحاً أن **التيقن أو التحوط في أمرٍ أبدي واجبٌ عقلي بديهي**؛ كما يوضح فلاسفة المعرفة اليوم أن **اللاأدرية المبررة** هي التي **تقرأ أفضل الحجج من الطرفين بأمانة** لا التي تتخذ كلمة «لا أدري» مظلةً لتجاهل البحث!',
      counterObjections:
        'قد يقول قائل: «أنا في مرحلة "لا أدري حالياً" وأقرأ فعلاً وأتعب من التفكير، فهل أنا ملوم؟»\nوالجواب بكل احترام ودفء: **أبداً لست محلاً للذم والتسفيه!** فرقٌ شاسع بين **اللاأدري الباحث الصادق** (فهو مأجور بنيته ومأمول له الهداية) وبين **اللاأدري المستهزئ الكسول** الذي يستعمل الجهل هروباً من الالتزام الأخلاقي. واصل بحثك الصادق بهدوء، ولا تقبل نصف إجابة.',
      conclusion:
        'البقاء الدائم في منطقة «لا أدري» لا يُعفي الإنسان من تبعات قراره العملي في الحياة؛ فـ**العقلانية الحقيقية تدعوك لتحويل الشكّ المؤقت إلى رحلة بحث جادّة ومنصفة** تتفحّص البراهين حتى تصل إلى **الطمأنينة واليقين**.',
    },
    references: [
      {
        id: 'ref-ag-1',
        title: 'المنقذ من الضلال',
        author: 'الإمام أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'الفلسفة والتجربة المعرفية',
        details: 'أعظم سيرة فكرية إسلامية في الخروج من أزمة الشك المنهجي إلى اليقين البرهاني والقلبي.',
        kind: 'primary',
      },
      {
        id: 'ref-ag-2',
        title: 'ميزان العمل (موازنة العاقل في أمر الآخرة)',
        author: 'الإمام أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'الأخلاق وفلسفة القرار',
        details: 'صياغة عقلية مبكرة للتحوّط والترجيح في القضايا المصيرية سبقت رهان باسكال بخمسة قرون.',
        kind: 'primary',
      },
      {
        id: 'ref-ag-3',
        title: 'There Is a God (تحوّل أنتوني فلو)',
        author: 'Antony Flew',
        work: 'الفلسفة التحليلية الحديثة',
        details: 'شهادة أشهر ملحدي القرن العشرين كيف يقود تتبّع الدليل بأمانة إلى الإقرار بوجود الخالق.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['reason-vs-revelation-harmony-islam', 'relativism-and-truth-absolutism-critique', 'hiddenness-of-god-and-purpose-of-test'],
    argumentTree: {
      id: 'ag-root',
      label: 'نقد اللاأدرية المطلقة',
      role: 'claim',
      summary: 'هل الشكّ الدائم موقف محايد وعقلاني؟',
      epistemicTag: 'philosophical_argument',
      details: 'تمييز بين البحث المؤقت والهروب الدائم، وموازنة الغزالي.',
      children: [
        {
          id: 'ag-r1',
          label: 'التناقض الذاتي واللاحياد العملي',
          role: 'response',
          summary: 'الادعاء بأنه لا يمكن لأحد أن يعرف هو نفسه ادعاء معرفي يحتاج دليلاً.',
          epistemicTag: 'philosophical_argument',
          details: 'ومن يعيش بلا عبادة يعيش عملياً كملحد رغم شعار الحياد.',
        },
        {
          id: 'ag-r2',
          label: 'موازنة الغزالي للقرار المصيري',
          role: 'response',
          summary: 'سبق الغزالي لباسكال بخمسة قرون في واجب البحث الجاد.',
          epistemicTag: 'established_fact',
          details: 'واحترام الباحث الصادق في رحلته نحو اليقين.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ag-1',
        claim: 'القول إن اللاأدرية المطلقة موقف محايد يعفي صاحبه من البحث أو تقديم أي دليل',
        supportingEvidence: ['تواضع إنساني مشروع أمام صعوبة بعض الأسئلة الكونية الكبرى'],
        counterArguments: ['تناقض دعوى «يستحيل أن يعرف أحد» مع نفسها معرفياً', 'استحالة الحياد العملي في نمط الحياة والعبادة والأخلاق', 'حمل كل ادعاء سلبي أو مادي لعبء الإثبات المنطقي الخاص به', 'أهمية موازنة الغزالي العقلية في عدم المقامرة بالمصير الأبدي'],
        sourceQuality: 'استدلال فلسفي مرجّح',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'الحيرة الصادقة مرحلة محترمة، بشرط أن تظلّ جسراً للبحث لا عذراً عن الكسل.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ag-n1', label: 'اللاأدرية المطلقة', type: 'doubt', summary: 'الشكّ الدائم وعبء الإثبات.', x: 50, y: 18 },
        { id: 'ag-n2', label: 'لا حياد عملياً', type: 'response', summary: 'الموقف العملي يختار نمط الحياة.', x: 20, y: 48 },
        { id: 'ag-n3', label: 'موازنة الغزالي', type: 'response', summary: 'سابقة لرهان باسكال.', x: 80, y: 48 },
        { id: 'ag-n4', label: 'الإمام الغزالي', type: 'scholar', summary: 'المنقذ من الضلال.', x: 34, y: 78 },
        { id: 'ag-n5', label: 'أنتوني فلو', type: 'scholar', summary: 'تتبّع الدليل نحو الإيمان.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ag-n1', to: 'ag-n2', relation: 'يكشفه' },
        { from: 'ag-n1', to: 'ag-n3', relation: 'يجاوزه' },
        { from: 'ag-n3', to: 'ag-n4', relation: 'أصّله' },
        { from: 'ag-n2', to: 'ag-n5', relation: 'يدعمه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'relativism-and-truth-absolutism-critique',
    slug: 'relativism-and-truth-absolutism-critique',
    title: 'نقد النسبية المعرفية وما بعد الحداثة: هل «الحقيقة نسبية» عبارة متماسكة منطقياً؟',
    subtitle: 'السقوط المنطقي لشعار «حقيقتك لك وحقيقتي لي»، وردّ علماء الإسلام على السفسطة القديمة',
    topicId: 'philosophy-reason',
    difficulty: 'متوسط',
    readingTimeMinutes: 10,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الفلسفة والعقل',
    summary:
      'يعالج المقال الموضة الفكرية المعاصرة المسماة «النسبية المعرفية وما بعد الحداثة» التي تردّ كل حجة إيمانية بشعار «هذه حقيقتك أنت، ولكل إنسان حقيقته الخاصة!». يبيّن البحث السقوط المنطقي السريع لهذه العبارة، وكيف تصدّى علماء الكلام المسلمون قديماً للسوفسطائيين بإرساء قاعدة «حقائق الأشياء ثابتة والعلم بها متحقق».',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'التناقض الذاتي في شعار «كل حقيقة نسبية»',
        category: 'philosophical_argument',
        statement: 'إن كانت عبارة «لا توجد حقيقة مطلقة» حقيقةً مطلقة، فقد كذّبت نفسها؛ وإن كانت نسبية، فهي لا تُلزم أحداً!',
      },
      {
        label: 'تمييز دقيق بين «تعدّد الآراء» و«نسبيّة الواقع»',
        category: 'established_fact',
        statement: 'الاختلاف بين الناس في ذوق الطعام أو اللون نسبي فعلاً، لكن وجود الخالق وصدق النبوة وكون ٢+٢=٤ حقائق موضوعية مستقلة عن أهواء البشر.',
      },
    ],
    sections: {
      introduction:
        'تنتشر اليوم على شبكات التواصل لغة لطيفة ظاهرياً لكنها مدمرة عقلياً: **«لا يوجد صح وخطأ، أنت عندك حقيقتك وأنا عندي حقيقتي، والحقيقة كلها نسبية!»** إنها ثوب عصري أنيق لمذهب قديم عُرف منذ أيام الإغريق باسم **السفسطة (Sophism)**؛ وبمجرد إلقاء ضوء المنطق عليها، **تتبخر فوراً!**',
      disputePoint:
        'هل الحقيقة في القضايا الكبرى (وجود الله، صدق الرسالة، الحق والظلم) **موضوعيةٌ ثابتةٌ خارج رغبات الناس**، أم **بناءٌ لغوي واجتماعي نسبي يتغير من شخص لآخر**؟',
      strongestObjection:
        'يقول ما بعد الحداثي: «كل إنسان يرى العالم عبر عدسة لغته وثقافته وتربيته ومصالحه؛ ومن المستحيل لأي شخص أن يقف في موقع "محايد مطلق" ليملك الحقيقة النهائية!»',
      historicalBackground:
        'أثار **السوفسطائيون** الشكوك نفسها منذ أكثر من ٢٤٠٠ عام، فوضع علماء الإسلام في **أول سطر من كتب العقيدة والمنطق** (مثل *العقائد النسفية* و*المواقف*) ركيزة تأسيسية تحمي العقل من الجنون: **«حقائق الأشياء ثابتة، والعلم بها متحقق، خلافاً للسوفسطائية!»** لأنك لو هدمت ثبات الحقيقة، لانهار العلم والقضاء والأخلاق والحوار في لحظة!',
      assumptionsAnalysis:
        'تنهار النسبية المعرفية المطلقة عبر ثلاث حقائق بسيطة لا يردّها عاقل:\n١. **السؤال القاتل لصاحب النسبية:** إذا قال لك أحدهم: **«لا توجد حقيقة مطلقة، كل الحقائق نسبية!»** فاسأله بهدوء: **«هل كلامك هذا نفسه حقيقة مطلقة أم نسبية؟»**\n   - فإن قال: **«مطلقة!»** فقد نقض كلامه فوراً بإثبات وجود حقيقة مطلقة واحدة على الأقل!\n   - وإن قال: **«نسبية!»** فلا داعي للجدال، لأنه يعترف أنه مجرد رأي شخصي لا يُلزم غيره!\n٢. **الخلط بين «تفضيلات الذوق» و«الحقائق الموضوعية»:** إن قولك «المانجو أطيب من التفاح» ذوق نسبي مقبول؛ أما قولك **«الماء يتجمد عند الصفر»** أو **«سرقة اليتيم ظلمٌ قبيح»** أو **«هذا الكون له خالق واحد أو لا خالق له»**، فهذه قضايا **موضوعية لا تقبل أن يكون النقيضان صحيحَين معاً!**\n٣. **لا أحد يعيش بالنسبية لحظة واحدة في واقعه!** لم يقل نسبيّ قط لقاضي المحكمة حين سُرقت سيارته: «هذه حقيقة السارق الخاصة به ولا يجوز لك تخطئتها!» ولم يصعد طائرةً صُمّمت بفيزياء «نسبية»! إنما تُستخدم النسبية فقط **للهروب من التزامات الدين والأخلاق!**',
      logicalAnalysis:
        'أن يكون فهم الإنسان **محدوداً وقابلاً للخطأ** (وهذا صحيح ومحمودةٌ فيه روح التواضع!) **لا يعني أبداً أن الحقيقة نفسها غير موجودة أو متغيرة!** فاختلاف طلاب الفصل في إجابة مسألة رياضية لا يعني أن **للرقم الصحيح ألف نسخة نسبية**، بل يعني أن بعضهم أصاب الحقيقة وبعضهم أخطأها!',
      quranHadithEvidence:
        '- ثبات الحق وتمييزه عن الظن والأهواء: ﴿فَمَاذَا بَعْدَ الْحَقِّ إِلَّا الضَّلَالُ﴾ [يونس: ٣٢] — مع اعتبار تواضع الإنسان في علمه: ﴿وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا﴾ [الإسراء: ٨٥].\n- النهي عن اتباع الظنون المجردة بديلاً عن الحق الثابت: ﴿وَإِنَّ الظَّنَّ لَا يُغْنِي مِنَ الْحَقِّ شَيْئًا﴾ [النجم: ٢٨].',
      scientificHistoricalEvidence:
        'صاغ **الإمام التفتازاني** و**الإمام الرازي** تفنيداً صارماً لمنكري الحقائق الثابتة (اللاأدرية والعنادية والعندية)، وأكد الفيلسوف الأمريكي المعاصر **آلفين بلانتينغا** و**توماس ناجل** (*The Last Word*) أن **نسبية ما بعد الحداثة تقضي على العلم نفسه قبل أن تقضي على الدين**؛ فلا يمكن لممارسة عقلية أن تتقدم ما لم تؤمن أن **الحقيقة واحدة وثابتة وتستحق السعي للوصول إليها**.',
      counterObjections:
        'قد يقول قائل: «لكن الإقرار بحقيقة واحدة مطلقة ألا يولّد التعصب ورفض الآخرين؟»\nوالجواب: **العكس تماماً!** الاعتقاد بوجود حقيقة واحدة مشتركة هو ما يدفعني **للحوار معك باحترام وأدب وإقناع بالبرهان** أملاً في أن نتلاقى على الصواب؛ وأما **التواضع** فيعني ألا أحتكر العصمة لنفسي بل أعرض دليلي وأسمع دليلك — أما **الخلط بين التسامح وبين إنكار وجود الحقيقة** فهو إلغاء للعقل والحوار معاً!',
      conclusion:
        'الحقيقة الموضوعية ثابتةٌ مستقلة عن أمزجة البشر وثقافاتهم؛ وانهيار شعار «كل شيء نسبي» بالتناقض الذاتي يعيد للعقل كرامته وللحوار جدّيته، في ظل **أدبٍ قرآني يجمع بين يقين الحق وتواضع طالب العلم**.',
    },
    references: [
      {
        id: 'ref-rl-1',
        title: 'شرح العقائد النسفية (مبحث حقائق الأشياء)',
        author: 'الإمام سعد الدين التفتازاني (ت ٧٩٣هـ)',
        work: 'علم الكلام والمنطق',
        details: 'الرد الإسلامي الكلاسيكي المحكم على فرق السوفسطائية ونسبية الحقيقة المطلقة.',
        kind: 'primary',
      },
      {
        id: 'ref-rl-2',
        title: 'The Last Word',
        author: 'Thomas Nagel',
        work: 'فلسفة العقل والمعرفة',
        details: 'دفاع فلسفي رصين عن موضوعية العقل والمنطق ضد نسبية ما بعد الحداثة.',
        kind: 'secondary',
      },
      {
        id: 'ref-rl-3',
        title: 'مقدمة في نظرية المعرفة والمغالطات المنطقية',
        author: 'مجمع بحوث المعرفة المعاصرة',
        work: 'المنطق والتفكير النقدي',
        details: 'تفريق عملي بين التواضع المعرفي المشروع وبين النسبية المدمرة للمعيار.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['logical-positivism-and-self-refuting-empiricism', 'agnosticism-and-burden-of-proof-fallacy', 'reason-vs-revelation-harmony-islam'],
    argumentTree: {
      id: 'rl-root',
      label: 'نقد النسبية المعرفية',
      role: 'claim',
      summary: 'هل عبارة «كل حقيقة نسبية» متماسكة؟',
      epistemicTag: 'philosophical_argument',
      details: 'التناقض الذاتي وتفريق الذوق الشخصي عن الواقع الموضوعي.',
      children: [
        {
          id: 'rl-r1',
          label: 'انتحار العبارة منطقياً',
          role: 'response',
          summary: 'لو كانت مطلقة لنقضت نفسها، ولو كانت نسبية لم تلزم أحداً.',
          epistemicTag: 'established_fact',
          details: 'تفنيد التفتازاني للسوفسطائية وتأصيل توماس ناجل.',
        },
        {
          id: 'rl-r2',
          label: 'الفرق بين تواضع الفهم وإنكار الحق',
          role: 'response',
          summary: 'اختلاف الآراء لا يعني غياب الحقيقة الواحدة في الواقع.',
          epistemicTag: 'philosophical_argument',
          details: 'وأن الإيمان بالحقيقة الواحدة أساس الحوار العقلاني المحترم.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-rl-1',
        claim: 'القول إن الحقيقة كلها نسبية وتختلف باختلاف الأفراد والثقافات',
        supportingEvidence: ['تأثر فهم البشر المحدود أحياناً بلغاتهم وخلفياتهم الثقافية'],
        counterArguments: ['سقوط عبارة «لا توجد حقيقة مطلقة» بالتناقض الذاتي الفوري', 'عدم التزام أي نسبي بمقولته في القضاء والرياضيات والعلوم', 'تفريق علماء الإسلام (التفتازاني) بين الذوق وبين ثبات الحقائق', 'استحالة التقدم العلمي أو الأخلاقي بلا معيار موضوعي للحق'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'لا يتنافى التواضع واحترام الآخر مع اليقين بوجود حق موضوعي واحد.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'rl-n1', label: 'النسبية المعرفية', type: 'doubt', summary: 'دعوى غياب الحقيقة المطلقة.', x: 50, y: 18 },
        { id: 'rl-n2', label: 'تناقض ذاتي', type: 'response', summary: 'هل النسبية نفسها مطلقة؟', x: 20, y: 48 },
        { id: 'rl-n3', label: 'حقائق الأشياء ثابتة', type: 'source', summary: 'أول قاعدة بالعقائد النسفية.', x: 80, y: 48 },
        { id: 'rl-n4', label: 'التفتازاني', type: 'scholar', summary: 'الرد على السوفسطائية.', x: 34, y: 78 },
        { id: 'rl-n5', label: 'توماس ناجل', type: 'scholar', summary: 'The Last Word.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'rl-n1', to: 'rl-n2', relation: 'يبطله' },
        { from: 'rl-n1', to: 'rl-n3', relation: 'ينقضه' },
        { from: 'rl-n3', to: 'rl-n4', relation: 'أصّله' },
        { from: 'rl-n2', to: 'rl-n5', relation: 'دعمه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'ghazali-philosophy-critique-and-islamic-fallacy',
    slug: 'ghazali-philosophy-critique-and-islamic-fallacy',
    title: 'شبهة «الغزالي قتل العقل والعلم»: هل حارب الإسلام الفلسفة والمنطق حقاً؟',
    subtitle: 'حقائق من كتب الغزالي نفسها، واستمرار الازدهار العلمي في القرون اللاحقة عبر ابن النفيس والطوسي وابن الشاطر',
    topicId: 'philosophy-reason',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الفلسفة والعقل',
    summary:
      'يفنّد المقال واحدة من أكثر الأساطير الأكاديمية والإعلامية تداولاً في الغرب (التي كررها مراراً بعض الإعلاميين العلميين مثل نيل ديغراس تايسون): الزعم بأن الإمام أبا حامد الغزالي حرّم الرياضيات والعلوم وقتل العصر الذهبي الإسلامي في القرن الخامس الهجري! يثبت البحث من نصوص الغزالي نفسه دفاعه الصريح عن المنطق والرياضيات، ويستعرض القمم العلمية الإسلامية التي ازدهرت بعد وفاته بقرون طويلة.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'الغزالي أدخل المنطق في الفقه ودافع عن الرياضيات',
        category: 'established_fact',
        statement: 'قال الغزالي في المنقذ من الضلال إن رفض البراهين الرياضية والفلكية باسم الدين «جناية على الدين»، واشترط علم المنطق للثقة بعلوم العالم في مقدمة المستصفى!',
      },
      {
        label: 'استمرار الإبداع العلمي الإسلامي قروناً بعد الغزالي (١١١١م)',
        category: 'established_fact',
        statement: 'جاءت أعظم اكتشافات ابن النفيس (الدورة الدموية الصغرى)، والطوسي (مرصد مراغة)، وابن الشاطر (النماذج الفلكية التي استفاد منها كوبرنيكوس)، وابن خلدون كلها بعد وفاة الغزالي!',
      },
    ],
    sections: {
      introduction:
        'تردّدت في البرامج الوثائقية والكتب الشعبية مقولةٌ جاهزة مثيرة: **«في القرن الثاني عشر الميلادي، ظهر رجل دين يُدعى الغزالي وأفتى بأن الرياضيات من عمل الشيطان، فانطفأ نور العلم الإسلامي إلى الأبد!»** غير أن هذه المقولة **فضيحة بحثية كبرى** تثبت أن من يردّدونها **لم يقرؤوا صفحةً واحدة من كتب الغزالي أو تاريخ العلوم الإسلامية!**',
      disputePoint:
        'هل كان مشروع الإمام **أبي حامد الغزالي** حرباً على **العقل والرياضيات والعلوم الطبيعية**، أم **نقداً فلسفياً محدّداً لبعض الميتافيزيقيات اليونانية غير المبرهنة** مع تعزيزه الصريح للمنطق والعلم التجريبي؟',
      strongestObjection:
        'يقول المعترض: «ألم يهاجم الغزالي الفلاسفة في *تهافت الفلاسفة* ويكفّر بعض آرائهم، وألم يناقش السببية الطبيعية في المسألة السابعة عشرة فضعفت روح البحث العلمي بعدها؟»',
      historicalBackground:
        'أحدث هذا الاتهام ضجةً في الأوساط العلمية بعد أن كرره الفيزيائي **نيل ديغراس تايسون**، مما دفع **كبار مؤرخي العلوم والفلسفة الإسلامية في الغرب** (مثل **جورج صليبا** بجامعة كولومبيا و**فرانك غريفل** بجامعة ييل و**جميل رجب**) إلى الرد عليه علناً وتوثيق خطئه الجسيم بالتواريخ والنصوص الأصلية!',
      assumptionsAnalysis:
        'تُدفن أسطورة «الغزالي قتل العقل» تحت ركام ثلاث حقائق موثقة:\n١. **ماذا قال الغزالي حرفياً عن الرياضيات والعلوم؟** في كتابه الشهير *المنقذ من الضلال*، دافع الغزالي بوضوح عن **الحساب والهندسة والفلك** وقرّر أن إنكارها بغير برهان **«جناية على الدين»**؛ لأن من ينكر حقيقةً برهانية باسم الإسلام يُشوّه الإسلام في أعين العقلاء! كما ألّف **ثلاثة كتب في علم المنطق** (*معيار العلم*، *محك النظر*، *القسطاس المستقيم*)، وقال كلمته المزلزلة في مقدمة *المستصفى*: **«من لم يحط بالمنطق فلا ثقة له بعلومه أصلاً!»** فأدخل المنطق إلى المدارس الإسلامية لثمانية قرون متصلة!\n٢. **ماذا نقد في *تهافت الفلاسفة* حقاً؟** لم ينتقد العلوم الطبيعية ولا الطب ولا الهندسة، بل نقد **٢٠ مسألة ميتافيزيقية محددة** (أهمها ثلاث: **قدم العالم أزلياً** — وهو ما نقضه لاحقاً علم **الانفجار العظيم!**، و**عدم علم الله بالجزئيات**، و**إنكار بعث الأجساد**). وحتى مسألة السببية فسرها المحققون (كفرانك غريفل) بأن الغزالي **لم يُلغِ السنن الكونية ولا التجربة**، بل سبق **ديفيد هيوم بسبعة قرون** إلى اكتشاف أن **الاقتران المشاهَد لا يثبت ضرورةً عقلية مستقلة عن إرادة الخالق**!\n٣. **التسلسل الزمني يفضح الكذبة تماماً!** تُوفي الغزالي عام **١١١١م**؛ انظر متى جاءت هذه القمم العلمية:\n   - **ابن النفيس** (اكتشاف الدورة الدموية الرئوية): القرن **١٣م** (بعد الغزالي بأكثر من ١٣٠ سنة!).\n   - **نصير الدين الطوسي** (مرصد مراغة ومزدوجة الطوسي الرياضية): القرن **١٣م**!\n   - **كمال الدين الفارسي** (تفسير قوس قزح وبصريات ابن الهيثم): القرن **١٤م**!\n   - **ابن الشاطر الدمشقي** (النماذج الفلكية التي طابقت نماذج **كوبرنيكوس** لاحقاً!): القرن **١٤م**!\n   - **ابن خلدون** (مؤسس علم الاجتماع): القرن **١٤م**!\n   - **غياث الدين الكاشي** (حساب النسبة التقريبية π إلى ١٦ خانة عشرية!): القرن **١٥م**!',
      logicalAnalysis:
        'حتى **الردّ الفلسفي الشهير** لـ**ابن رشد** (*تهافت التهافت*) بعد الغزالي مباشرةً، والذي تُدرّس نصوصه معاً بحرية علمية داخل الحضارة الإسلامية، يثبت أن المشهد الفكري لم يكن **«محاكم تفتيش تخنق العلم»** بل **مناظرات فلسفية عالمية عالية المستوى** دفعت المعرفة إلى الأمام!',
      quranHadithEvidence:
        '- أمر التعلم المستمر: ﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ [طه: ١١٤].\n- نص الغزالي الصريح في *المنقذ من الضلال*: «فأعظم جناية على الدين من ينصره بغير طريقه؛ بأن ينكر الأمور الحسابية والهندسية!»',
      scientificHistoricalEvidence:
        'أثبت **جورج صليبا** (*Islamic Science and the Making of the European Renaissance*) و**فرانك غريفل** (*Al-Ghazali’s Philosophical Theology*, جامعة أكسفورد) أن **أسباب تراجع التفوق العلمي الإسلامي لاحقاً** تعود أساساً إلى **تحولات اقتصادية وجيوسياسية ومؤثرات الغزو المغولي وتحوّل طرق التجارة البحرية والاكتشافات الأمريكية** — لا إلى كتاب فلسفي واحد ألّفه إمام دافع عن المنطق والرياضيات!',
      counterObjections:
        'قد يقول قائل: «لكن البعض في زماننا ما زال يسيء فهم نقد الغزالي للفلاسفة فيحارب الفلسفة والعلوم معاً!»\nوالجواب: ذلك **تقصيرٌ معاصر مخالف لمنهج الغزالي نفسه**؛ فالإمام الغزالي كان يدرس فلسفة عصره بدقة عالم متمكّن قبل أن ينقدها، ويوصي بالمنطق والرياضيات، ويدافع عن حقائق العلم الثابتة باعتبارها **داعمةً للإيمان لا خصماً له**.',
      conclusion:
        'مقولة «الغزالي قتل العقل والعلم في الإسلام» **خرافة إعلامية يسقطها نص الغزالي ذاته وتسقطها تواريخ أعظم الاكتشافات العلمية الإسلامية**؛ فقد كان الإسلام حاضنةً للعلم والمنطق والمناظرات الحرة قروناً طويلة بعده.',
    },
    references: [
      {
        id: 'ref-gf-1',
        title: 'المنقذ من الضلال ومقدمة المستصفى من علم الأصول',
        author: 'الإمام أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'الفلسفة والمنطق وأصول الفقه',
        details: 'دفاعه الصريح عن الرياضيات والفلك وإدخاله علم المنطق شرطاً منهجياً في العلوم الإسلامية.',
        kind: 'primary',
      },
      {
        id: 'ref-gf-2',
        title: 'Al-Ghazali’s Philosophical Theology',
        author: 'Frank Griffel',
        work: 'الدراسات الأكاديمية في الفلسفة الإسلامية',
        details: 'مرجع جامعة أكسفورد الذي يفنّد أسطورة عداء الغزالي للعلم ويحرّر موقفه الدقيق من السببية.',
        kind: 'secondary',
      },
      {
        id: 'ref-gf-3',
        title: 'Islamic Science and the Making of the European Renaissance',
        author: 'George Saliba',
        work: 'تاريخ العلوم المقارن',
        details: 'توثيق ازدهار الفلك والرياضيات والطب بعد الغزالي بقرون عبر الطوسي وابن الشاطر وابن النفيس.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['miracles-and-laws-of-nature-golden-age', 'reason-vs-revelation-harmony-islam', 'library-of-alexandria-burning-myth'],
    argumentTree: {
      id: 'gf-root',
      label: 'أسطورة «الغزالي قتل العلم»',
      role: 'claim',
      summary: 'هل حرّم الغزالي الرياضيات وأطفأ نور العلم الإسلامي؟',
      epistemicTag: 'established_fact',
      details: 'نصوص الغزالي في المنطق والرياضيات والاكتشافات التي جاءت بعده بقرون.',
      children: [
        {
          id: 'gf-r1',
          label: 'دفاع الغزالي الصريح عن المنطق والرياضيات',
          role: 'response',
          summary: 'المنقذ من الضلال: إنكار الرياضيات «جناية على الدين».',
          epistemicTag: 'established_fact',
          details: 'وإدخاله المنطق في المستصفى وتأليفه معيار العلم.',
        },
        {
          id: 'gf-r2',
          label: 'ازدهار العلوم قروناً بعد ١١١١م',
          role: 'response',
          summary: 'ابن النفيس، الطوسي، ابن الشاطر، الكاشي، وابن خلدون.',
          epistemicTag: 'established_fact',
          details: 'توثيق جورج صليبا وفرانك غريفل (جامعة أكسفورد).',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-gf-1',
        claim: 'القول إن الغزالي حرّم الرياضيات والعلوم وتسبّب في نهاية العصر الذهبي الإسلامي',
        supportingEvidence: ['انتقائية في قراءة كتاب تهافت الفلاسفة وترديد إعلامي معاصر غير موثق'],
        counterArguments: ['دفاع الغزالي الصريح في المنقذ من الضلال عن الرياضيات والفلك', 'إدخاله علم المنطق شرطاً منهجياً في المستصفى ومؤلفاته الثلاثة بالمنطق', 'استمرار الاكتشافات الكبرى بعده لـ٤ قرون (ابن النفيس، الطوسي، ابن الشاطر، الكاشي)', 'دراسات فرانك غريفل وجورج صليبا حول الأسباب الاقتصادية والجيوسياسية الحقيقية'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'من أسرع الخرافات سقوطاً بمجرد فتح كتاب واحد للغزالي أو جدول زمني لتاريخ العلم.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'gf-n1', label: 'أسطورة الغزالي', type: 'doubt', summary: 'اتهامه بقتل العلم والعقل.', x: 50, y: 18 },
        { id: 'gf-n2', label: 'دفاعه عن المنطق', type: 'response', summary: 'المنقذ من الضلال والمستصفى.', x: 20, y: 48 },
        { id: 'gf-n3', label: 'علماء ما بعد ١١١١م', type: 'source', summary: 'ابن النفيس والطوسي وابن الشاطر.', x: 80, y: 48 },
        { id: 'gf-n4', label: 'فرانك غريفل', type: 'scholar', summary: 'جامعة أكسفورد.', x: 34, y: 78 },
        { id: 'gf-n5', label: 'جورج صليبا', type: 'scholar', summary: 'تاريخ العلم الإسلامي.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'gf-n1', to: 'gf-n2', relation: 'يهدمه' },
        { from: 'gf-n1', to: 'gf-n3', relation: 'يفنّده' },
        { from: 'gf-n2', to: 'gf-n4', relation: 'وثّقه' },
        { from: 'gf-n3', to: 'gf-n5', relation: 'أثبته' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'euthyphro-dilemma-and-islamic-kalam-solution',
    slug: 'euthyphro-dilemma-and-islamic-kalam-solution',
    title: 'معضلة يوثيفرو والأمر الإلهي: هل الخير اعتباطي أم معيار مستقل أعلى من الله؟',
    subtitle: 'القراءة الكلامية الإسلامية (الحسن والقبح) وكيف تهدم صفات الكمال الإلهي هذه الثنائية الزائفة',
    topicId: 'ethics-values',
    difficulty: 'متقدم',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الأخلاق والقيم',
    summary:
      'يناقش المقال أقدم اعتراض فلسفي على تأسيس الأخلاق في الدين، وهو «معضلة يوثيفرو» الأفلاطونية التي يعيد الملحدون طرحها اليوم: هل الخير خيرٌ لأن الله أمر به فيكون اعتباطياً، أم أمر الله به لأنه خير في ذاته فلا حاجة لله؟ يبيّن البحث الحلَّ الإسلامي الثالث المحكم القائم على وحدة «الأمر الإلهي» بـ«صفات الكمال الذاتية» للخالق، مستعرضاً ثراء التراث الإسلامي في مبحث الحسن والقبح.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'ثنائية زائفة تُغفل الخيار الثالث المتماسك',
        category: 'philosophical_argument',
        statement: 'الخير ليس قراراً اعتباطياً خارجياً عن طبيعة الخالق، ولا قانوناً معلقاً في الهواء فوقه؛ بل هو متجذّر في صفات الكمال الأزلية لذات الله العليم الحكيم العادل الرحيم.',
      },
      {
        label: 'عمق الجدل الكلامي الإسلامي قبل الحداثة بقرون',
        category: 'established_fact',
        statement: 'ناقش علماء الإسلام (المعتزلة والماتريدية والأشاعرة وابن تيمية وابن القيم) مسألة «الحسن والقبح العقليين» بدقة معرفية تفوق الطرح التبسيطي المعاصر.',
      },
    ],
    sections: {
      introduction:
        'في كل حوار حول الأخلاق والدين، يظهر شبح سقراط حاملاً سؤاله الشهير منذ ٢٤٠٠ عام (معضلة يوثيفرو): **«هل الشيء خيرٌ لأن الله أمر به، أم أن الله أمر به لأنه خيرٌ؟»** ويظن كثير من المشككين أنه بهذا السؤال يحبس المؤمن في زاوية مستحيلة: إما أخلاق اعتباطية قد تأمر غداً بالظلم لو شاء الله، وإما أخلاق مستقلة تجعل الله مجرد «مُبلِّغ» عن قانون أعلى منه!',
      disputePoint:
        'هل تنحصر علاقة **الله بالخير والأخلاق** في احتمالَين متناقضَين (الاعتباط أو التبعية)، أم يوجد **خيار ثالث منطقي** يجمع بين **عظمة الله المطلقة** و**ثبات الخير الموضوعي**؟',
      strongestObjection:
        'يقول المعترض: «لو كان الصدق والعدل خيرَين بمحض قرار إلهي اعتباطي، لجاز نظرياً أن يأمر الله بالكذب والظلم فيصيرا خيرَين! ولو كانا خيرَين بذاتهما، فقد استغنينا عن الدين في تأسيس الأخلاق!»',
      historicalBackground:
        'لم تهرب الحضارة الإسلامية يوماً من هذا السؤال؛ بل جعلته أحد أعظم مباحث **علم الكلام وأصول الفقه** تحت عنوان **«التحسين والتقبيح العقليين والشرعيين»**. ففرّق **الماتريدية** و**المعتزلة** بين **إدراك العقل لحسن العدل وقبح الظلم** وبين **الإلزام الأخروي بالوحي**؛ وتشدّد **الأشاعرة** في حماية **حرية الإرادة الإلهية** من أن يُفرض عليها واجب خارجي؛ ثم قدّم **ابن تيمية وابن القيم** (في *مفتاح دار السعادة* و*درء التعارض*) تركيباً رفيعاً يربط الأفعال بحكمتها الذاتية ومقتضى الأسماء الحسنى.',
      assumptionsAnalysis:
        'تنهار معضلة يوثيفرو فور كشف مغالطة «الإحراج الكاذب» (False Dilemma) الكامنة فيها:\n١. **خطأ الخيار الأول (الاعتباط):** التصور بأن الإرادة الإلهية «عشوائية منفصلة عن العلم والحكمة» يناقض أرسخ عقائد التوحيد؛ فالله في الإسلام **ليس طاغيةً أعمى يحرّم ويحلّل كيفما اتفق**، بل هو سبحانه **العدل الحكيم الرحيم العليم**، ومستحيلٌ عقلاً أن تتناقض أوامره مع كماله الذاتي! ولذلك صرّح القرآن بردّ هذا الاتهام ذاته على لسان المشركين: ﴿قُلْ إِنَّ اللَّهَ لَا يَأْمُرُ بِالْفَحْشَاءِ﴾ [الأعراف: ٢٨].\n٢. **خطأ الخيار الثاني (الاستغناء):** لو زعم أحدهم أن «العدل خيرٌ بذاته مستقلاً عن الله»، نسأله فوراً: **أين تسكن هذه القيمة في كونٍ مادي أعمى لا يحوي سوى ذرات وفراغ؟** وما الذي يُجبرك على احترامها إذا خالفت مصلحتك؟ فالخيار الثاني يُنشئ **قانوناً أخلاقياً بلا مشرّع ولا وجود مادي ولا سلطة إلزام!**\n٣. **الخيار الثالث الحاسم (الصفات الأزلية):** الله **لا يختلق الخير اعتباطاً ولا يخضع لخيرٍ خارج عن ذاته**؛ لأن **الخير نفسه هو انعكاس صفات الله الكاملة الأزلية!** تماماً كما لا تسأل: «هل المثلث له ثلاثة أضلاع باعتباط أم خضوعاً لقانون فوق المثلث؟» — بل **ثلاثية الأضلاع هي طبيعة المثلث ذاته**! وكذا **العدل والرحمة والحكمة هي كمال ذات الله تعالى**، وأوامره الأخلاقية تعبيرٌ حكيم عن هذا الكمال المتعالي.',
      logicalAnalysis:
        'يتكامل في الرؤية الإسلامية جانبان بديعان:\n- **الأصل الوجودي (الأنطولوجي):** الخير متجذّر في صفات الخالق الكاملة، وليس صدفةً كيميائية ولا مزاجاً بشرياً.\n- **الأصل المعرفي (الإبستمولوجي):** غرس الله في **الفطرة الإنسانية والعقل** نوراً يميّز بداهةً بين حسن العدل وقبح الظلم — فالعقل **يكتشف** قيمة العدل الفطرية، ثم يأتي **الوحي** لـ**يُطهّرها من الأهواء، ويحسم تفاصيلها المعقدة، ويُثبّت جزاءها الأبدي**.',
      quranHadithEvidence:
        '- نفي اعتباطية الأمر الإلهي والظلم عن الله تماماً: ﴿وَإِذَا فَعَلُوا فَاحِشَةً قَالُوا وَجَدْنَا عَلَيْهَا آبَاءَنَا وَاللَّهُ أَمَرَنَا بِهَا ۗ قُلْ إِنَّ اللَّهَ لَا يَأْمُرُ بِالْفَحْشَاءِ﴾ [الأعراف: ٢٨].\n- نسبة الرحمة والعدل إلى ذات الله وصفاته: ﴿كَتَبَ رَبُّكُمْ عَلَىٰ نَفْسِهِ الرَّحْمَةَ﴾ [الأنعام: ٥٤]، و﴿إِنَّ اللَّهَ لَا يَظْلِمُ مِثْقَالَ ذَرَّةٍ﴾ [النساء: ٤٠].\n- في الحديث القدسي الصحيح (صحيح مسلم): «يَا عِبَادِي، إِنِّي حَرَّمْتُ الظُّلْمَ عَلَى نَفْسِي وَجَعَلْتُهُ بَيْنَكُمْ مُحَرَّمًا، فَلَا تَظَالَمُوا».\n- وفي سورة النحل الجامعة: ﴿إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ وَيَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ وَالْبَغْيِ﴾ [النحل: ٩٠].',
      scientificHistoricalEvidence:
        'يُعدّ هذا الحل الثالث اليوم هو الجواب المعتمد لدى أبرز فلاسفة الأخلاق والدين في الجامعات الغربية (مثل **ويليام لين كريغ** و**روبرت ميريهيو آدامز** في *Finite and Infinite Goods*)؛ إذ يثبتون أن **تجذّر الأخلاق في طبيعة الله الكاملة الخيّرة** ينجح في تفادي «الاعتباطية» و«القانون الأعلى من الله» في آنٍ واحد — وهو المعنى عينه الذي قرّره **ابن القيم** في *مفتاح دار السعادة* قبل سبعة قرون!',
      counterObjections:
        'قد يعترض قائل: «لكن ألا يظهر في بعض الأحكام الشرعية أمرٌ بمسألة لم يتّضح لنا سرّها كعدد ركعات الصلاة؟»\nوالجواب: فرقٌ دقيق في أصول الفقه بين **«العبادات التعبدية»** (تفاصيل توقيت وهيئة الصلاة والنسك — وهي مما يستقل الوحي ببيانه مع كليّة حكمتها في تزكية النفس!) وبين **«أصول الأخلاق الكبرى»** كالصدق والعدل والرحمة وتحريم الظلم والغدر؛ فالثانية **متجذّرة في الكمال الإلهي وتوافق الفطرة السليمة معاً**، والأولى **تخضع لحكمة العليم الخبير وإن خفي عنا تفصيلها الدقيق**!',
      conclusion:
        'لا يقع الإسلام في مصيدة يوثيفرو قطّ؛ لأن **الخير في التصور التوحيدي ليس قراراً عشوائياً ولا إلهاً منافساً فوق الله، بل هو إشراقُ صفات الكمال الأزلية لذات الحق الحكيم العادل الرحيم** في قوانين الفطرة ونصوص الوحي.',
    },
    references: [
      {
        id: 'ref-eu-1',
        title: 'مفتاح دار السعادة (مبحث الحسن والقبح والحكمة الإلهية)',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'الفلسفة والعقيدة الإسلامية',
        details: 'تأصيل عميق للجمع بين حكمة الله الذاتية وعدله وبين تعظيم أمره الشرعي وإرادة الكمال.',
        kind: 'primary',
      },
      {
        id: 'ref-eu-2',
        title: 'التوحيد (باب التكليف والحكمة) وشرح العقائد',
        author: 'الإمام أبو منصور الماتريدي (ت ٣٣٣هـ)',
        work: 'علم الكلام وأصول الفقه',
        details: 'إثبات إدراك العقل لحسن العدل وقبح الظلم مع ضرورة الشرع للبيان والإلزام الأخروي.',
        kind: 'primary',
      },
      {
        id: 'ref-eu-3',
        title: 'Finite and Infinite Goods: A Framework for Ethics',
        author: 'Robert Merrihew Adams',
        work: 'فلسفة الأخلاق المعاصرة',
        details: 'أشهر دفاع أكاديمي معاصر عن الحل الثالث لمعضلة يوثيفرو بتأسيس الخير في ذات الله الكاملة.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['morality-without-god', 'evolutionary-ethics-and-is-ought-fallacy', 'guidance-misguidance-and-divine-fairness'],
    argumentTree: {
      id: 'eu-root',
      label: 'معضلة يوثيفرو',
      role: 'claim',
      summary: 'هل الخير اعتباطي أم معيار مستقل فوق الله؟',
      epistemicTag: 'philosophical_argument',
      details: 'مغالطة الثنائية الزائفة والحل الكلامي الإسلامي الثالث.',
      children: [
        {
          id: 'eu-r1',
          label: 'صفات الكمال الأزلية',
          role: 'response',
          summary: 'الخير صادر عن طبيعة الله العادل الحكيم الرحيم لا عن هوى عشوائي.',
          epistemicTag: 'scholarly_interpretation',
          details: 'تأييد الأعراف: ٢٨ والحديث القدسي «إني حرّمت الظلم على نفسي».',
        },
        {
          id: 'eu-r2',
          label: 'تكامل الفطرة والوحي',
          role: 'response',
          summary: 'العقل يكتشف أصل الحسن والقبح، والوحي يحفظه ويُلزم به أخروياً.',
          epistemicTag: 'established_fact',
          details: 'تحرير ابن القيم والماتريدي وروبرت آدامز في الفلسفة المعاصرة.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-eu-1',
        claim: 'الدعوى بأن معضلة يوثيفرو تُثبت أن الأخلاق الدينية اعتباطية أو مستغنية عن الله',
        supportingEvidence: ['حصر السؤال خطأً في خيارَين متطرّفَين وإغفال صفات الله الذاتية'],
        counterArguments: ['بطلان الاعتباط لثبوت كمال الله في العدل والرحمة والحكمة (الأعراف: ٢٨)', 'عجز الأخلاق المستقلة بلا خالق عن تأسيس وجود حقيقي أو سلطة إلزام', 'الحل الثالث المتماسك: الخير متجذّر في طبيعة الله الكاملة الأزلية', 'تبنّي فلاسفة الأخلاق المعاصرين (مثل روبرت آدامز) لهذا الحل نفسه'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'تحرير صفات الله الكاملة يزيل الثنائية الزائفة التي استند إليها الاعتراض الأفلاطوني.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'eu-n1', label: 'معضلة يوثيفرو', type: 'doubt', summary: 'اعتباط أم معيار مستقل؟', x: 50, y: 18 },
        { id: 'eu-n2', label: 'صفات الكمال', type: 'response', summary: 'العدل والرحمة طبيعة الذات.', x: 20, y: 48 },
        { id: 'eu-n3', label: 'حرّمت الظلم على نفسي', type: 'source', summary: 'صحيح مسلم والأعراف: ٢٨.', x: 80, y: 48 },
        { id: 'eu-n4', label: 'ابن القيم', type: 'scholar', summary: 'مفتاح دار السعادة.', x: 34, y: 78 },
        { id: 'eu-n5', label: 'روبرت آدامز', type: 'scholar', summary: 'Finite and Infinite Goods.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'eu-n1', to: 'eu-n2', relation: 'يهدمه' },
        { from: 'eu-n2', to: 'eu-n3', relation: 'يوثّقه' },
        { from: 'eu-n2', to: 'eu-n4', relation: 'أصّله' },
        { from: 'eu-n2', to: 'eu-n5', relation: 'يدعمه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'evolutionary-ethics-and-is-ought-fallacy',
    slug: 'evolutionary-ethics-and-is-ought-fallacy',
    title: 'الأخلاق التطورية ومغالطة هيوم: هل يكفي الانتخاب الطبيعي لتفسير الإيثار والتضحية؟',
    subtitle: 'الفجوة القاتلة بين «ما هو كائن بيولوجياً» و«ما يجب أخلاقياً»، وحدود البقاء المادي أمام البطولة والرحمة',
    topicId: 'ethics-values',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الأخلاق والقيم',
    summary:
      'يفنّد المقال الزعم الشائع بأن نظرية التطور تفسّر نشأة الأخلاق الإنسانية تفسيراً كاملاً يغني عن الله والوحي. يكشف البحث عن «مغالطة هيوم» (القفز من الوصف البيولوجي إلى الواجب الأخلاقي)، ويبيّن عجز فرضيات «انتخاب القرابة» و«الإيثار المتبادل» أمام التضحية المطلقة من أجل الغرباء والضعفاء، مع إثبات كيف يؤدي الاحتكام للتطور وحده إلى تبرير البقاء للأقوى.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'مقصلة هيوم ومغالطة الانتقال من «الكائن» إلى «الواجب»',
        category: 'established_fact',
        statement: 'من المبادئ المنطقية المسلم بها فلسفياً أنه لا يمكن استخراج «يجب أخلاقياً» من مجرد «يحدث في الطبيعة أو يسهم في التكاثر».',
      },
      {
        label: 'التمايز بين «التعاطف الحيواني» و«الواجب الأخلاقي الحر»',
        category: 'philosophical_argument',
        statement: 'غريزة حماية الصغار لدى الحيوانات آلية جينية عمياء؛ أما إيثار الإنسان لغريب عاجز رغم الكلفة الفادحة والغياب التام لأي عائد جيني فيتجاوز منطق البقاء المادي.',
      },
    ],
    sections: {
      introduction:
        'حين يُواجه المادي الحديث بسؤال مصدر الأخلاق، يهرع سريعاً إلى علم الأحياء قائلاً: **«الأخلاق ببساطة غريزة تطورية! فالقبيلة المتعاونة عاشت أكثر من القبيلة المتناحرة، ومن هنا ورثنا الصدق والتعاطف!»** لكن هل تحل هذه الحكاية البيولوجية سؤال الأخلاق فعلاً — أم أنها **تحوّل الأخلاق إلى مجرد خدعة كيميائية لتمرير الجينات وتفتح الباب لكارثة الداروينية الاجتماعية؟**',
      disputePoint:
        'هل يمكن لآليات **التطور البيولوجي والانتخاب الطبيعي** أن **تؤسّس أخلاقاً إنسانية موضوعية ومُلزِمة**، أم أنها تفسّر على أكثر تقدير بعض **الميول النفسية** وتعجز كلياً عن تأسيس **«الواجب الأخلاقي»**؟',
      strongestObjection:
        'يقول المعترض: «دراسات علماء الرئيسيات مثل فرانس دي وال تُثبت أن القردة تشعر بالتعاطف وتتقاسم الطعام وتعاقب الغشاش! فالأخلاق جذرها بيولوجي واضح، لا تحتاج إلى وحي من السماء!»',
      historicalBackground:
        'حذّر الفيلسوف الإسكتلندي **ديفيد هيوم** في القرن الثامن عشر مما عُرف بـ**مقصلة هيوم (Is-Ought Gap)**، وأكّد **جورج إدوارد مور** لاحقاً ما سمّاه **المغالطة الطبيعية (Naturalistic Fallacy)**. وفي المقابل، حين حاول مفكرو القرن التاسع عشر والقرن العشرين تطبيق «الأخلاق التطورية» حرفياً تحت شعار **«البقاء للأصلح»**، وُلدت أيديولوجيات **تحسين النسل (Eugenics)** وإبادة المعاقين والأقليات بدعوى «تسريع التطور»!',
      assumptionsAnalysis:
        'تنهار دعوى كفاية الأخلاق التطورية بثلاث حقائق منطقية وعلمية صارخة:\n١. **الانتخاب الطبيعي يصف «ما يحدث» لا «ما ينبغي»:** في عالم الحيوان نفسه، تحدث **ممارسة قتل الصغار (Infanticide)** من الذكور الجدد عند الأسود، وتحدث **الاغتصابات والسرقة والافتراس**، وكلها **مفيدة تطورياً لنشر الجينات**! فلو كان المعيار هو «ما ينفع جيناتك»، فلماذا نُسمّي التعاون «خيراً» ونُسمّي القسوة على المنافسين «شراً»؟!\n٢. **فشل تفسير الإيثار الحقيقي غير المشروط:** حاولت البيولوجيا تفسير التضحية بآليتَين: **انتخاب القرابة** (تضحّي لأجل أولادك لأنهم يحملون جيناتك) و**الإيثار المتبادل** (أحكّ ظهرك كي تحكّ ظهري). ولكن **كيف تفسّر جينياً** من يعتني **بعجوز مصاب بالزهايمر عشر سنوات لا يرجو منه نفعاً**؟ أو من **يلقي بنفسه في البحر لإنقاذ غريب لا يعرفه**؟ أو من **يُؤثر بآخر رغيف خبز على نفسه في المجاعة**؟! لا عائد جيني هنا إطلاقاً — بل **نقيض البقاء الشخصي!**\n٣. **الاعتراف الصريح بأن الأخلاق التطورية «وهم مفيد»:** عبّر عالم البيولوجيا الشهير **مايكل روس (Michael Ruse)** بصدق نادر قائلاً: **«الأخلاق وهمٌ جماعي تفرزه جيناتنا كي تجعلنا نتعاون!»** فإذا كانت الأخلاق **مجرد خدعة جينية**، فبمجرد أن يكتشف الذكي هذه الخدعة ويستطيع الغش والخيانة سراً دون عقاب، **ما الذي يمنعه منطقياً من تحطيمها؟!**',
      logicalAnalysis:
        'حتى **فرانس دي وال** نفسه (رغم دفاعه عن جذور التعاطف) اعترف بوجود **فجوة نوعية** بين **«التعاطف التلقائي»** عند القردة وبين **«الأخلاق المعيارية المجرّدة»** عند الإنسان التي تحاكم نفسها بميزان **العدالة الشاملة لجميع البشر**، بما فيهم الأعداء والمرضى والغائبين في القارات البعيدة!',
      quranHadithEvidence:
        '- تجسيد الإيثار الأسمى فوق حاجة البقاء والمنفعة: ﴿وَيُؤْثِرُونَ عَلَىٰ أَنفُسِهِمْ وَلَوْ كَانَ بِهِمْ خَصَاصَةٌ﴾ [الحشر: ٩].\n- الإطعام الخالص للغريب واليتيم والأسير بلا مقابل: ﴿وَيُطْعِمُونَ الطَّعَامَ عَلَىٰ حُبِّهِ مِسْكِينًا وَيَتِيمًا وَأَسِيرًا ۝ إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ لَا نُرِيدُ مِنكُمْ جَزَاءً وَلَا شُكُورًا﴾ [الإنسان: ٨-٩].\n- الرحمة الشاملة كقاعدة فطرية وإيمانية: في الحديث الصحيح: «الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَٰنُ، ارْحَمُوا مَنْ فِي الْأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ» (رواه أبو داود والترمذي وصحّحه).',
      scientificHistoricalEvidence:
        'حلّلت الفيلسوفة المعاصرة **شارون ستريت (Sharon Street)** في بحثها الأكاديمي الشهير (*A Darwinian Dilemma for Realist Theories of Value*, 2006) هذه المعضلة بوضوح قاطع؛ مبيّنةً أنه **إن كانت قيمنا الأخلاقية مجرد نتاج لقوى التطور العمياء غير المبالية بالحقيقة الأخلاقية، فهذا يقوّض كل ثقة بأن لدينا قيماً أخلاقية موضوعية حقيقية!** — مما يثبت أن الإيمان بفطرة أودعها **خالقٌ رحيم عادل** هو التفسير الوحيد الذي يجعل الضمير الأخلاقي موثوقاً وملزماً.',
      counterObjections:
        'قد يقول قائل: «لكن ألا يصح أن يكون الله قد جعل بعض غرائز التعاطف مغروسةً فينا بيولوجياً لنمارس الرحمة بسهولة؟»\nوالجواب: **نعم، هذا متسقٌ تماماً مع مفهوم «الفطرة» في الإسلام!** فلا ينكر الإسلام أن الله جعل في الأمهات رحمةً فطرية وفي البشر أنساً بالتعاون؛ إنما يُنكر **الاختزال المادي** الذي يساوي **«الواجب الأخلاقي المتعالي»** بـ**«مجرّد خدعة جينية للبقاء»**!',
      conclusion:
        'تفسّر البيولوجيا بعض **الأدوات والميول**، لكنها **تعجز تماماً عن تأسيس «الواجب الأخلاقي» أو تفسير الإيثار البطولي للضعفاء والغرباء**؛ ولا يجد الضمير الإنساني مرساه الآمن إلا في **فطرة مكرّمة غرسها الخالق الحكيم ورسّخها بالوحي والعدل الأخروي**.',
    },
    references: [
      {
        id: 'ref-em-1',
        title: 'دستور الأخلاق في القرآن',
        author: 'د. محمد عبد الله دراز',
        work: 'فلسفة الأخلاق الإسلامية',
        details: 'تحليل فلسفي عالمي لمفهوم الإلزام الأخلاقي والفرق بين الميول الغريزية وبين الواجب الخلقي.',
        kind: 'primary',
      },
      {
        id: 'ref-em-2',
        title: 'A Darwinian Dilemma for Realist Theories of Value',
        author: 'Sharon Street',
        work: 'الفلسفة التحليلية للأخلاق',
        details: 'ورقة أكاديمية مرجعية تُثبت أن التطور الأعمى يقوّض الثقة في موضوعية القيم الأخلاقية.',
        kind: 'secondary',
      },
      {
        id: 'ref-em-3',
        title: 'Principia Ethica (نقد المغالطة الطبيعية)',
        author: 'G. E. Moore',
        work: 'فلسفة الأخلاق الكلاسيكية',
        details: 'تبيان استحالة اختزال قيمة «الخير» الأخلاقي في أي صفة طبيعية أو بيولوجية صرفة.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['morality-without-god', 'euthyphro-dilemma-and-islamic-kalam-solution', 'evolutionary-argument-against-naturalism'],
    argumentTree: {
      id: 'em-root',
      label: 'الأخلاق التطورية',
      role: 'claim',
      summary: 'هل يكفي التطور لتفسير الإلزام الأخلاقي والإيثار؟',
      epistemicTag: 'philosophical_argument',
      details: 'مقصلة هيوم وعجز البقاء الجيني أمام التضحية المطلقة.',
      children: [
        {
          id: 'em-r1',
          label: 'مغالطة «الكائن ← الواجب»',
          role: 'response',
          summary: 'كون سلوك ما مفيداً للبقاء لا يجعله خيراً أخلاقياً.',
          epistemicTag: 'established_fact',
          details: 'لأن القسوة والافتراس مفيدة أيضاً للبقاء في عالم الحيوان.',
        },
        {
          id: 'em-r2',
          label: 'الإيثار المتجاوز للجينات',
          role: 'response',
          summary: 'التضحية لأجل الضعيف والغريب والعاجز تخرج عن منطق البقاء.',
          epistemicTag: 'philosophical_argument',
          details: 'تأصيل الحشر: ٩ والإنسان: ٨-٩ وورقة شارون ستريت.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-em-1',
        claim: 'القول إن الانتخاب الطبيعي يفسّر الأخلاق الموضوعية ويلزم الإنسان بها كلياً',
        supportingEvidence: ['وجود غرائز تعاطف وتعاون بدائية لدى بعض الحيوانات الاجتماعية'],
        counterArguments: ['مقصلة هيوم والمغالطة الطبيعية (استحالة اشتقاق الواجب من الوصف)', 'إنتاج التطور لغرائز وحشية كالافتراس وقتل الصغار أيضاً', 'عجز الجينات عن تبرير الإيثار الحقيقي لأجل الغريب والضعيف والعاجز', 'اعتراف مايكل روس وشارون ستريت بأن التطور يجعل الأخلاق وهماً لا حقيقة'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'الغرائز الفطرية مظهر من رحمة الخالق، لا بديلاً عن الواجب الأخلاقي المتعالي.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'em-n1', label: 'الأخلاق التطورية', type: 'doubt', summary: 'الأخلاق كغريزة للبقاء.', x: 50, y: 18 },
        { id: 'em-n2', label: 'مغالطة هيوم', type: 'response', summary: 'الوصف لا ينتج واجباً.', x: 20, y: 48 },
        { id: 'em-n3', label: 'الإيثار المطلق', type: 'source', summary: 'الحشر: ٩ والإنسان: ٨-٩.', x: 80, y: 48 },
        { id: 'em-n4', label: 'شارون ستريت', type: 'scholar', summary: 'معضلة داروين للقيم.', x: 34, y: 78 },
        { id: 'em-n5', label: 'جورج مور', type: 'scholar', summary: 'Principia Ethica.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'em-n1', to: 'em-n2', relation: 'يسقطه' },
        { from: 'em-n1', to: 'em-n3', relation: 'يعجز أمامه' },
        { from: 'em-n2', to: 'em-n4', relation: 'طوّرته' },
        { from: 'em-n2', to: 'em-n5', relation: 'برهنه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'utilitarianism-vs-islamic-maqasid-ethics',
    slug: 'utilitarianism-vs-islamic-maqasid-ethics',
    title: 'النفعية العلمانية مقابل أخلاق المقاصد الإسلامية: هل «أعظم سعادة لأكبر عدد» معيارٌ عادل؟',
    subtitle: 'تفكيك مآزق النفعية في التضحية بالبريء والأقليات أمام حرمة النفس والمقاصد الخمسة في الإسلام',
    topicId: 'ethics-values',
    difficulty: 'متوسط',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الأخلاق والقيم',
    summary:
      'يُقارن المقال بين أشهر نظرية أخلاقية علمانية معاصرة — «النفعية» (Utilitarianism) لبنتام ومل وسينجر — وبين منظومة «مقاصد الشريعة» في الفكر الإسلامي (الشاطبي والعز بن عبد السلام). يوضّح البحث أن المعيار النفعي المجرّد يُبيح التضحية بالبريء وسحق الأقليات إذا زادت «متعة الأغلبية»، بينما يضع الإسلام سياجاً صارماً لحرمة النفس الواحدة والكرامة الفردية قبل حساب المصالح.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'مأزق «طغيان الأكثرية» في النفعية المجردة',
        category: 'philosophical_argument',
        statement: 'إن كان الصواب هو مجرد «تعظيم اللذة وتقليل الألم بالمجموع»، يصبح استعباد أقلية أو قتل بريء لحصاد أعضائه مبرراً حسابياً إذا أسعد خمسة آخرين!',
      },
      {
        label: 'مبدأ قدسية النفس الواحدة في التشريع الإسلامي',
        category: 'established_fact',
        statement: 'يرفض الإسلام اختزال العدالة في حساب رقمي للألم واللذة؛ إذ يقرّر أن قتل نفس بريئة واحدة يُعادل جريمةً بحق البشرية جميعاً (المائدة: ٣٢).',
      },
    ],
    sections: {
      introduction:
        'يظن الكثيرون أن الفلسفة العلمانية قدّمت بديلاً بديهياً ومريحاً عن الدين اسمه **«النفعية»**: **«افعل كل ما يجلب أعظم سعادة لأكبر عدد من الناس، وقلّل الألم قدر الإمكان!»** شعارٌ برّاق للغاية — حتى يُوضع على طاولة الواقع والحقوق الفردية، **فتنكشف وحشيته المخبأة تحت الأرقام الباردة!**',
      disputePoint:
        'هل يُقاس الصواب الأخلاقي بـ**المعادلة الحسابية للمنفعة واللذة لدى الأكثرية**، أم تحكمه **حقوق فطرية ومقاصد ثابتة لا يُسمح بانتهاكها حتى ولو رغب بذلك تسعة وتسعون بالمائة من البشر**؟',
      strongestObjection:
        'يقول المدافع عن النفعية: «معيار الضرر والمنفعة واقعي وقابل للقياس، ويمنع المعاناة غير المبررة؛ بل حتى الإسلام نفسه يتحدث عن "جلب المصالح ودرء المفاسد"!»',
      historicalBackground:
        'صاغ **جيريمي بنتام** و**جون ستيوارت مل** مذهب النفعية في القرنين الثامن عشر والتاسع عشر، ودفعه الفيلسوف الأسترالي المعاصر **بيتر سينجر (Peter Singer)** إلى نتائجه القاسية بتبرير الإجهاض المتأخر بل والتفكير في «القتل الرحيم» لحديثي الولادة ذوي الإعاقات الشديدة بحجة حساب «صافي الألم واللذة»! وقبل ذلك بقرون، أصّل **العز بن عبد السلام** (*قواعد الأحكام*) و**الشاطبي** (*الموافقات*) نظرية **مقاصد الشريعة** لكن داخل **سياج قيمي متوازن** يمنع الاعتداء على الحقوق الثابتة.',
      assumptionsAnalysis:
        'تتصدّع النفعية العلمانية أمام ثلاث معضلات شهيرة في علم الأخلاق:\n١. **جريمة الجرّاح وحصاد الأعضاء:** تخيّل خمسة مرضى يموتون في المستشفى (أحدهم يحتاج قلباً، وآخر كليتَين، وثالث كبداً...)، ودخل شاب سليم وحيد لا يعرفه أحد. بحساب **النفعية الرقمية الصرفة**، قَتْلُ هذا البريء سراً ينقذ خمسة أشخاص فيحقّق **«سعادة أعظم لأكبر عدد»**! **فكل ضمير بشري يصرخ: هذا إجرام فظيع!**، لكن الأرقام النفعية تعجز عن تفسير لماذا هو حرامٌ مطلق!\n٢. **استباحة سحق الأقلية وإسعاد الحشد:** لو كان لمدينة بأكملها سعادة غامرة في مشاهدة تعذيب سجين بريء في الساحة العامة — وتجاوز مجموع «متعتهم» ألم السجين الواحد — لقالت النفعية الكلاسيكية إن هذا «مفيد حسابياً»! بل **فشل هذا المعيار أمام تجارة العبيد** حين كان ملايين المستفيدين يسعدون برخاء اقتصادي على حساب ألم أقلية!\n٣. **الاستحالة المعرفية لحساب العواقب الكونية:** كيف تقيس «متعة» شاعر مقابل «ألم» عامل، أو تضمن نتائج قرارك بعد ١٠٠ سنة؟ لا يملك الإنسان علماً غيبياً بالمستقبل، ولهذا تُحوّل النفعية الأخلاق إلى **مقامرة تخمينية متقلبة!**',
      logicalAnalysis:
        'الفرق الجوهري بين **النفعية العلمانية** و**مقاصد الشريعة الإسلامية**:\n- **النفعية العلمانية** تجعل **«المصلحة المادية الموهومة»** هي **الحكم المطلق** الذي يعلو فوق الحق والعدل وكرامة البريء.\n- **مقاصد الشريعة** تجمع بين **العدل والرحمة وحفظ الضرورات الخمس (الدين، النفس، العقل، النسل، المال)**، لكنها تُقيّد المصالح دائماً بـ**ثوابت العدل وكرامة كل نفس بشرية**؛ فلا يجوز في الفقه الإسلامي قتل إنسان بريء واحد ولو لإسعاد مليون إنسان! ولهذا قرّر الفقهاء القاعدة الشهيرة: **«الضرر لا يُزال بمثله»** و**«الأصل في الدماء والأعراض والأموال الحرمة»**.',
      quranHadithEvidence:
        '- التأسيس المزلزل لحرمة النفس الواحدة فوق الحسابات الرقمية: ﴿مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا﴾ [المائدة: ٣٢].\n- وجوب العدل المطلق ولو ضد المصلحة الذاتية والأكثرية: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ وَلَوْ عَلَىٰ أَنفُسِكُمْ أَوِ الْوَالِدَيْنِ وَالْأَقْرَبِينَ﴾ [النساء: ١٣٥].\n- النهي عن الظلم ومحاباة العاطفة ضد العدو: ﴿وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا ۚ اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ﴾ [المائدة: ٨].',
      scientificHistoricalEvidence:
        'في كتابه المؤثر *Justice: What’s the Right Thing to Do?*، فكّك أستاذ جامعة هارفارد **مايكل ساندل (Michael Sandel)** مأزق النفعية عبر أمثلة قضائية وتاريخية حقيقية (مثل قضية *Queen v. Dudley and Stephens* وفضيحة انفجار سيارة *Ford Pinto* عندما حسبت الشركة كلفة تعويضات القتلى أرخص من كلفة إصلاح السيارة!). وهذا بالضبط ما يحصل حين تُستبدَل **أخلاق الحق والكرامة** بـ**آلة حاسبة للربح واللذة**.',
      counterObjections:
        'قد يقول قائل: «لكن ألم يلجأ الفقهاء المسلمون أحياناً إلى دفع أعظم الضررين بارتكاب أخفهما؟»\nوالجواب: **نعم، في باب «الاضطرار والترجيح بين ضررين لا مفرّ من أحدهما»** — كإتلاف مال في سفينة تغرق لإنقاذ الأرواح — وليس بتبرير **الاعتداء ابتداءً على بريء لحساب راحة أو ترف أو أغلبية!** فالمصلحة في الإسلام **منضبطة بالنص والعدل** لا بديلة عنهما.',
      conclusion:
        'لا تكفي الآلة الحاسبة النفعية لصناعة عدالة إنسانية؛ بل تحمي **منظومة المقاصد الإسلامية** الفردَ الضعيف والأقليات وحرمة النفس الواحدة بسياج إلهي ثابت **لا يخضع للمساومة ولا لطغيان الأكثرية**.',
    },
    references: [
      {
        id: 'ref-ut-1',
        title: 'الموافقات في أصول الشريعة',
        author: 'الإمام أبو إسحاق الشاطبي (ت ٧٩٠هـ)',
        work: 'أصول الفقه ومقاصد الشريعة',
        details: 'أعظم تأصيل إسلامي لمنظومة الضرورات والمصالح المنضبطة بالعدل والثوابت الشرعية.',
        kind: 'primary',
      },
      {
        id: 'ref-ut-2',
        title: 'قواعد الأحكام في مصالح الأنام',
        author: 'سلطان العلماء العز بن عبد السلام (ت ٦٦٠هـ)',
        work: 'فلسفة التشريع والأخلاق',
        details: 'تحرير ميزان جلب المصالح ودرء المفاسد مع التقييد الصارم بحرمة الحقوق والعدل.',
        kind: 'primary',
      },
      {
        id: 'ref-ut-3',
        title: 'Justice: What’s the Right Thing to Do?',
        author: 'Michael J. Sandel',
        work: 'الفلسفة السياسية والأخلاقية',
        details: 'نقد أكاديمي لاذع لحسابات النفعية المجردة وإثبات عجزها عن حماية الحقوق الفردية والكرامة.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['sharia-maqasid-vs-modern-human-rights', 'morality-without-god', 'moral-relativism-and-cultural-consent-critique'],
    argumentTree: {
      id: 'ut-root',
      label: 'النفعية مقابل المقاصد',
      role: 'claim',
      summary: 'هل «أعظم سعادة لأكبر عدد» معيار عادل للأخلاق؟',
      epistemicTag: 'philosophical_argument',
      details: 'مأزق التضحية بالبريء وحرمة النفس في المقاصد الإسلامية.',
      children: [
        {
          id: 'ut-r1',
          label: 'سحق البريء والأقليات حسابياً',
          role: 'response',
          summary: 'النفعية تفتقد سياجاً ثابتاً يمنع قتل واحد لإسعاد أو إنقاذ خمسة.',
          epistemicTag: 'philosophical_argument',
          details: 'توثيق نقد مايكل ساندل ومآزق بيتر سينجر الأخلاقية.',
        },
        {
          id: 'ut-r2',
          label: 'المقاصد المحكومة بالعدل وحرمة النفس',
          role: 'response',
          summary: '«من قتل نفساً فكأنما قتل الناس جميعاً» — سياج لا يُخترق بالأرقام.',
          epistemicTag: 'established_fact',
          details: 'تحرير الشاطبي والعز بن عبد السلام للفرق بين المصلحة الشرعية والنفعية.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-ut-1',
        claim: 'القول إن النفعية الحسابية («أكبر سعادة لأكبر عدد») تكفي معياراً عادلاً ومكتملاً للأخلاق',
        supportingEvidence: ['مراعاتها الواقعية لتخفيف الألم وتحسين الرفاه العام في السياسات العامة'],
        counterArguments: ['عجزها المبدئي عن منع التضحية ببريء أو أقلية إذا زادت لذة الأكثرية', 'تبنّي بعض دعاتها (مثل بيتر سينجر) مواقف خطيرة بحق الرضع وذوي الإعاقة', 'استحالة قياس اللذة والألم أو توقع العواقب البعيدة بيقين بشري', 'تفوّق منظومة المقاصد الإسلامية بتثبيت قدسية النفس الواحدة فوق الأرقام'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'المصلحة الحقيقية لا تقوم على هدم حقّ بريء أبداً؛ بل تستقيم بالعدل والحقوق الثابتة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'ut-n1', label: 'النفعية العلمانية', type: 'doubt', summary: 'حساب اللذة والألم للأكثرية.', x: 50, y: 18 },
        { id: 'ut-n2', label: 'طغيان الأكثرية', type: 'response', summary: 'التضحية بالبريء حسابياً.', x: 20, y: 48 },
        { id: 'ut-n3', label: 'مقاصد الشريعة', type: 'source', summary: 'العدل وحرمة النفس الواحدة.', x: 80, y: 48 },
        { id: 'ut-n4', label: 'مايكل ساندل', type: 'scholar', summary: 'جامعة هارفارد.', x: 34, y: 78 },
        { id: 'ut-n5', label: 'الإمام الشاطبي', type: 'scholar', summary: 'الموافقات.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'ut-n1', to: 'ut-n2', relation: 'يفضي إلى' },
        { from: 'ut-n1', to: 'ut-n3', relation: 'يقابله' },
        { from: 'ut-n2', to: 'ut-n4', relation: 'فكّكه' },
        { from: 'ut-n3', to: 'ut-n5', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'moral-relativism-and-cultural-consent-critique',
    slug: 'moral-relativism-and-cultural-consent-critique',
    title: 'النسبية الأخلاقية والرضا المتبادل: هل يتحوّل الحق والظلم إلى مجرّد تصويت اجتماعي أو رغبة فردية؟',
    subtitle: 'مأزق محاكمات نورمبرغ أمام النسبية الثقافية، وكيف يحمي معيار الفطرة والوحي حقوق المستضعفين',
    topicId: 'ethics-values',
    difficulty: 'متوسط',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الأخلاق والقيم',
    summary:
      'يعالج المقال المذهب الرائج في الثقافة المعاصرة: «ما يقبله المجتمع أو يرضى به البالغون فهو أخلاقي بالضرورة!». يكشف البحث الانهيار المنطقي لـ«النسبية الثقافية» أمام جرائم التاريخ الكبرى (العبودية، العنصرية، ومحاكمات نورمبرغ)، ويفكّك قصور «مبدأ الرضا المتبادل وحده» عند الاستغلال أو إيذاء النفس، مقارنةً بثبات القيم الفطرية والشرعية في الإسلام.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'النسبية الثقافية تُجرّم المصلحين الأخلاقيين وتبرّئ الجبابرة',
        category: 'philosophical_argument',
        statement: 'إن كان الصواب ما تتفق عليه ثقافة المجتمع فحسب، فقد كان معارضو العبودية والعنصرية والنازية «منحرفين أخلاقياً» لأنهم خالفوا ثقافة مجتمعهم السائدة!',
      },
      {
        label: 'الرضا المجرد لا يكفي لخلق قيمة أخلاقية شاملة',
        category: 'philosophical_argument',
        statement: 'قد يرضى إنسانٌ بإذلال نفسه أو ببيع أعضائه تحت وطأة الفقر أو الإدمان أو بصفقة مهينة؛ وتظل الكرامة الإنسانية فوق الرضا المذلّ.',
      },
    ],
    sections: {
      introduction:
        'في السجال المعاصر، تحلّت النزعة الفردية والنسبية الثقافية بشعارَين يبدوان ساحرَين: **«كل ثقافة لها أخلاقها الخاصة فلا يجوز تخطئتها!»** و**«ما دام الطرفان راضيَين ولا يؤذيان غيرهما، فكل شيء حلال وأخلاقي!»**. ولكن بلمسة اختبار عقلي واحدة أمام محكمة التاريخ والواقع، **يتحول هذان الشعاران إلى سلاح خطير لتبرير الظلم وهدم الكرامة الإنسانية!**',
      disputePoint:
        'هل تُستمد الأخلاق من **الأغلبية الثقافية والتراضي الفردي المتقلب**، أم لا بد من **معيار موضوعي ثابت أعلى من رغبات الأفراد وتصويت البرلمانات** للحكم على المجتمعات نفسها بالعدل أو الظلم؟',
      strongestObjection:
        'يقول المعترض: «الإيمان بقيم أخلاقية مطلقة قد يُشجّع على فرض رؤيتك على الآخرين؛ بينما النسبية الثقافية ومبدأ الرضا يحترمان التنوع والحرية الشخصية لكل إنسان!»',
      historicalBackground:
        'في **محاكمات نورمبرغ (١٩٤٥–١٩٤٦م)** بعد الحرب العالمية الثانية، وقف قادة النازية مدافعين عن أنفسهم بحجة مخيفة ومتماسكة نسبوياً: **«لم نخالف أي قانون في بلادنا! كل ما فعلناه كان قانونياً وموافقاً لثقافة دولتنا وأغلبيتنا!»** فلم يجد الحلفاء بداً من الاحتكام إلى **«قانون أخلاقي طبيعي أعلى من قوانين الدول والثقافات»** لمحاكمتهم وإدانتهم!',
      assumptionsAnalysis:
        'يتكشّف زيف النسبية الثقافية ومبدأ الرضا المطلق عبر ثلاث حقائق بديهية:\n١. **كارثة النسبية أمام التاريخ والإصلاح:** لو كانت «أغلبية المجتمع» هي التي تصنع الحق والباطل، **لما كان هناك معنى لـ«التقدم الأخلاقي» أبداً**؛ فكل مصلح وقف ضد **وأد البنات** أو **الرقّ** أو **الفصل العنصري** أو **حرق الساحرات** كان سيُصنّف «مجرماً ضد ثقافة قومه»! فالقدرة على القول «كان ذلك المجتمع ظالماً!» **تستلزم حتماً وجود ميزان عدل ثابت خارج ثقافات البشر!**\n٢. **قصور «مبدأ الرضا المتبادل وحده»:** هل كل عقدٍ «راضٍ» بين بالغَين يصير أخلاقياً تلقائياً؟ لو وافق إنسانٌ مدمن يائس على **شراء جرعة سامة قاتلة**، أو وافق فقير معدم على **بيع كليته أو تأجير كرامته لعرض مهين**، أو اتفق شخصان بالغان على **التنابز بالإهانات المذلّة**، أو **عقد مبارزة حتى الموت** — فالأمر يشمل «رضا الطرفين»، لكنه **يتصادم بقوة مع الكرامة الإنسانية وحفظ النفس والعرض والعقل!**\n٣. **التناقض الذاتي في شعار «يجب احترام كل الثقافات»:** لو كانت كل ثقافة صالحةً لنفسها، فكيف تمنع ثقافةً أخرى من **الاعتقاد بالتفوّق على غيرها**؟ شعار التسامح العالمي نفسه **يفترض قيمةً أخلاقية مطلقة** هي احترام الإنسان، فيُكذّب النسبية التي يبشّر بها!',
      logicalAnalysis:
        'يتوسط الإسلام بعبقرية فذة بين **ثبات المبادئ** وبين **تنوع الأعراف المباحة**:\n- في **العادات والمباحات** (الملبس، الطعام، أساليب البناء، الفنون المنضبطة، أنظمة الإدارة)، يحترم الإسلام **«العُرف»** وتنوع الشعوب والثقافات.\n- أما في **الكليات الأخلاقية وحقوق الإنسان** (حرمة الدم، العدل، الصدق، الأمانة، حفظ العرض والعقل، كرامة اليتيم والضعيف)، فهي **ثوابت موضوعية لا تُخضَع لتصويت ولا لشهوة ولا لظلم الأغلبية**!',
      quranHadithEvidence:
        '- الاحتكام إلى ميزان قسط ثابت فوق هوى القوم والأقربين: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ وَلَوْ عَلَىٰ أَنفُسِكُمْ أَوِ الْوَالِدَيْنِ وَالْأَقْرَبِينَ﴾ [النساء: ١٣٥].\n- رفض اتباع ثقافة الآباء إذا خالفت الفطرة والعدل: ﴿وَإِذَا فَعَلُوا فَاحِشَةً قَالُوا وَجَدْنَا عَلَيْهَا آبَاءَنَا وَاللَّهُ أَمَرَنَا بِهَا ۗ قُلْ إِنَّ اللَّهَ لَا يَأْمُرُ بِالْفَحْشَاءِ﴾ [الأعراف: ٢٨].\n- وحدة المعيار الأخلاقي الإنساني: ﴿إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ﴾ [الحجرات: ١٣]، وحديث بعثة النبي ﷺ: «إِنَّمَا بُعِثْتُ لِأُتَمِّمَ صَالِحَ الْأَخْلَاقِ» (رواه أحمد والبخاري في الأدب المفرد).',
      scientificHistoricalEvidence:
        'وثّق المفكر والأديب البريطاني **سي. إس. لويس** في كتابه الكلاسيكي *The Abolition of Man* أن **جميع الحضارات الكبرى عبر التاريخ** اشتركت في جذر أخلاقي فطري موحّد (سمّاه *الـ Tao* ويسمّيه الإسلام **الفطرة**) يُعظّم العدل والصدق وبرّ الوالدين والرحمة بالضعيف؛ مؤكداً أن **المجتمع الذي يختزل الأخلاق في الرغبة النسبية يصنع «بشراً بلا صدور» يسهل تطويعهم للظلم والاستبداد!**',
      counterObjections:
        'قد يقول قائل: «لكن من حق الناس ألا يتدخل أحد في شؤونهم الخاصة!»\nوالجواب: **نعم، الإسلام أشدّ الأنظمة حمايةً للخصوصية وستر العورات والنهي عن التجسّس** (﴿وَلَا تَجَسَّسُوا﴾ [الحجرات: ١٢]). إنما **فرقٌ هائل** بين **عدم التجسّس على الخصوصيات** وبين **تغيير تسمية الخطأ الأخلاقي وجعله صواباً وفضيلةً يُفرض تعليمها للأجيال لمجرد توافق رغبات عابرة!**',
      conclusion:
        'لا تصمد النسبية الثقافية لحظةً أمام محكمة الظلم التاريخي، ولا يصنع الرضا الفردي وحده كرامةً إنسانية؛ بل يحفظ الإسلام **التنوع الثقافي المباح** ويحصّن **القيم الأخلاقية الكبرى** بثبات إلهي وفطري فوق أهواء الأزمنة والأغلبيات.',
    },
    references: [
      {
        id: 'ref-mr-1',
        title: 'The Abolition of Man',
        author: 'C. S. Lewis',
        work: 'فلسفة الأخلاق والقيم',
        details: 'دفاع بليغ عن ثبات الأخلاق الفطرية الموضوعية وتحذير من خطر النسبية الأخلاقية المعاصرة.',
        kind: 'secondary',
      },
      {
        id: 'ref-mr-2',
        title: 'إعلام الموقعين عن رب العالمين (قاعدة تغير الفتوى والعرف مقابل ثبات الأصول)',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'أصول الفقه ومقاصد الشريعة',
        details: 'تفريق دقيق بين الأحكام الثابتة بالعدل والفطرة وبين الأعراف المتبدلة بتبدل الزمان والمكان.',
        kind: 'primary',
      },
      {
        id: 'ref-mr-3',
        title: 'دستور الأخلاق في القرآن',
        author: 'د. محمد عبد الله دراز',
        work: 'فلسفة الأخلاق الإسلامية',
        details: 'بيان عالمية القيم القرآنية واستقلالها عن ضغط العرف الجاهلي وتقلبات الأهواء البشرية.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['relativism-and-truth-absolutism-critique', 'utilitarianism-vs-islamic-maqasid-ethics', 'secular-humanism-vs-islamic-human-dignity'],
    argumentTree: {
      id: 'mr-root',
      label: 'النسبية الأخلاقية والرضا',
      role: 'claim',
      summary: 'هل يصنع تصويت المجتمع أو الرضا المتبادل الحق والظلم؟',
      epistemicTag: 'philosophical_argument',
      details: 'مأزق نورمبرغ وتفريق العرف المباح عن القيم الثابتة.',
      children: [
        {
          id: 'mr-r1',
          label: 'شلل النسبية أمام الظلم التاريخي',
          role: 'response',
          summary: 'لو كانت الثقافة هي الحكم، لصار المصلحون ضد الرق والنازية مخطئين!',
          epistemicTag: 'established_fact',
          details: 'الاحتكام في محاكمات نورمبرغ إلى ميزان عدل أعلى من القوانين المحلية.',
        },
        {
          id: 'mr-r2',
          label: 'كرامة الإنسان فوق الرضا المذلّ',
          role: 'response',
          summary: 'تأصيل الأعراف المباحة مع ثبات الكليات الخلقية الفطرية.',
          epistemicTag: 'philosophical_argument',
          details: 'النساء: ١٣٥، الأعراف: ٢٨، وتأصيل سي. إس. لويس وابن القيم.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-mr-1',
        claim: 'القول إن الأخلاق مجرد اتفاق ثقافي نسبي أو رضا متبادل بين الأفراد',
        supportingEvidence: ['التنوع الطبيعي في العادات الاجتماعية واللباس والفنون بين الشعوب'],
        counterArguments: ['انهيار النسبية أمام محاكمات نورمبرغ وجرائم العبودية والعنصرية', 'استحالة الحديث عن «تقدم أخلاقي» بلا معيار ثابت خارج ثقافة العصر', 'قبول الرضا المجرد لاستغلال الضعيف أو إذلال النفس وإيذائها', 'تناقض الدعوة العالمية إلى التسامح مع إنكار القيم الموضوعية الثابتة'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'احترام التنوع الثقافي المباح والخصوصية لا يستلزم أبداً التنازل عن ثوابت العدل والكرامة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'mr-n1', label: 'النسبية الأخلاقية', type: 'doubt', summary: 'الحق تصويت اجتماعي أو رضا.', x: 50, y: 18 },
        { id: 'mr-n2', label: 'مأزق نورمبرغ', type: 'response', summary: 'عدل أعلى من قانون الدولة.', x: 20, y: 48 },
        { id: 'mr-n3', label: 'الفطرة والأصول', type: 'source', summary: 'ثبات العدل وتنوع العرف.', x: 80, y: 48 },
        { id: 'mr-n4', label: 'سي. إس. لويس', type: 'scholar', summary: 'The Abolition of Man.', x: 34, y: 78 },
        { id: 'mr-n5', label: 'ابن القيم', type: 'scholar', summary: 'إعلام الموقعين.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'mr-n1', to: 'mr-n2', relation: 'يهدمه' },
        { from: 'mr-n1', to: 'mr-n3', relation: 'يضبطه' },
        { from: 'mr-n3', to: 'mr-n4', relation: 'أيّده' },
        { from: 'mr-n3', to: 'mr-n5', relation: 'فصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'secular-humanism-vs-islamic-human-dignity',
    slug: 'secular-humanism-vs-islamic-human-dignity',
    title: 'الأنسنة العلمانية مقابل التكريم الإلهي: من أين تستمد «كرامة الإنسان» قداستها وحقوقها؟',
    subtitle: 'التناقض المادي بين اعتبار الإنسان «مصادفة كيميائية» وبين إعلان «قدسية حقوقه المتساوية»، ونقد نيتشه الصريح',
    topicId: 'ethics-values',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الأخلاق والقيم',
    summary:
      'يفحص المقال الفلسفة «الإنسانية العلمانية» (Secular Humanism) التي تعدّ الإنسان محور الكون وصاحب كرامة مقدّسة متساوية دون وجود إله! يكشف البحث المفارقة الفلسفية الصارخة — كما فضحها الفيلسوف الملحد نيتشه نفسه — بين القول إن الإنسان مجرد كتلة ذرات طورتها الصدفة العمياء وبين منحه قداسةً ومساواةً مطلقة، مقابل الأساس الإسلامي الراسخ لـ«ولقد كرّمنا بني آدم».',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'مفارقة الاقتراض الأخلاقي في الأنسنة العلمانية',
        category: 'philosophical_argument',
        statement: 'تُصرّ الأنسنة العلمانية على التمسك بـ«قدسية الإنسان ومساواته المطلقة»، وهي قيمة مستعارة مباشرةً من الرؤية الإيمانية وتتناقض جذرياً مع المادية الإلحادية!',
      },
      {
        label: 'شهادة نيتشه الصريحة بأن موت الإله يسحق المساواة الإنسانية',
        category: 'established_fact',
        statement: 'سخر فريدريك نيتشه من الأنسنة العلمانية التي هدمت الإيمان بالله وحاولت الإبقاء على أخلاق الرحمة والمساواة المستندة إليه!',
      },
    ],
    sections: {
      introduction:
        'يتحدث كثير من العلمانيين والملحدين اليوم بشغف عاطفي عن **«قدسية حقوق الإنسان»** و**«الكرامة المطلقة التي لا تُمسّ»** و**«المساواة الكاملة بين العبقري والمعاق والغني والفقير»**. إنه خطاب جميل يثلج الصدر — لكن **بأي أساس عقلي ومادي** يصح أن تقول عن كائن تصفه في الصفحة الأولى بأنه **«مجرد حادثة كيميائية عشوائية من الغبار الكوني بلا خالق ولا روح ولا غاية»** إنه يتمتع في الصفحة الثانية بـ**«كرامة مقدّسة متساوية»**؟!',
      disputePoint:
        'هل تستطيع **الأنسنة العلمانية المادية** أن تُقدّم **مبرراً فلسفياً متماسكاً** لـ«كرامة الإنسان والمساواة المطلقة»، أم أن **التكريم الإلهي** وحده هو الذي يُنقذ الإنسان من أن يُقاس بسعر مادته وذكائه وقوته؟',
      strongestObjection:
        'يقول الإنساني العلماني: «نحن نمنح الإنسان الكرامة لأنه الكائن الواعي الذي يشعر بالألم والسعادة ويصنع الفن والعلم؛ ولا نحتاج إلى خالق كي نحترم بعضنا بعضاً!»',
      historicalBackground:
        'لم تنشأ فكرة **المساواة الجوهرية المطلقة بين البشر** من مختبرات المادية الصرفة؛ إذ كانت الفلسفات الوثنية القديمة — بل وحتى **أرسطو**! — تقسّم البشر إلى «أسياد أحرار» و«عبيد بالطبع»! وفي التاريخ الإسلامي، أعلنها **القرآن الكريم** و**خطبة الوداع** قبل الإعلان العالمي لحقوق الإنسان بأكثر من ١٣٠٠ عام. أما حين أُعلنت «وفاة الإله» في أوروبا الحديثة، فكان **فريدريك نيتشه** أول ملحد صريح يضحك من سذاجة «الإنسانيين العلمانيين» قائلاً إنهم **أزالوا الجذر وأرادوا أن يظلّ الثمر معلّقاً في الهواء!**',
      assumptionsAnalysis:
        'تقع الأنسنة العلمانية في ثلاثة مآزق وجودية عميقة:\n١. **مأزق المساواة المادية:** إذا كانت قيمة الإنسان نابعةً من **قدراته المادية** (الذكاء، القوة، الوعي، الإنتاجية)، فـ**البشر غير متساوين مادياً إطلاقاً!** فأينشتاين أذكى من طفل حديث الولادة، والشاب السليم أقوى من مريض في غيبوبة! فلماذا يملك **الرضيع أو المريض المصاب بضعف عقلي شديد** الكرامة نفسها التي يملكها العبقري؟ المادية الصرفة **تعجز عن تبرير المساواة!**\n٢. **مأزق «التمييز للنوع البشري» (Speciesism):** اعترف فلاسفة ملاحدة كـ**بيتر سينجر** أنه إذا كان الوعي والقدرة على الإحساس هما فقط مصدر القيمة، فلا فرق جوهري بين رضيع بشري عاجز وبين حيوان بالغ ذكي! وهكذا **تهوي قدسية الإنسان بمجرد نزع نفحة التكريم الإلهي عنه!**\n٣. **التفسير الإسلامي الذي يصنع المساواة الحقيقية:** في الإسلام، **ليست كرامتك مستمدة من ذكائك ولا لون بشرتك ولا رصيدك البنكي ولا صحتك!** بل من أن **خالق الكون العظيم كرّمك بذاتك**، وفضّلك على كثير ممن خلق، واستخلفك في الأرض، وجعل لك روحاً ومسؤوليةً ومصيراً أبدياً — **وهنا وحده يصبح الغني والفقير والعالم والبسيط والمعافى والمعاق متساوين تماماً في الكرامة الإنسانية!**',
      logicalAnalysis:
        'استعار الخطاب العلماني مصطلح **«قدسية الإنسان»**، ثم حذف **«المُقدِّس سبحانه»**! وكما أوضح المفكر والفيلسوف المسلم **علي عزت بيغوفيتش** (*الإسلام بين الشرق والغرب*): لا يمكن لـ**العلوم الطبيعية** وحدها أن تولّد «الإنسانية» (Humanism)؛ بل **المادة تنتج الأدوات والتقنية، أما التكريم الإلهي فهو الذي ينتج الإنسان والكرامة!**',
      quranHadithEvidence:
        '- ميثاق الكرامة الإنسانية الشامل لجميع بني آدم بلا تفريق بين دين أو عرق: ﴿وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ وَحَمَلْنَاهُمْ فِي الْبَرِّ وَالْبَحْرِ وَرَزَقْنَاهُم مِّنَ الطَّيِّبَاتِ وَفَضَّلْنَاهُمْ عَلَىٰ كَثِيرٍ مِّمَّنْ خَلَقْنَا تَفْضِيلًا﴾ [الإسراء: ٧٠].\n- أصل الوحدة البشرية والمساواة: ﴿يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ﴾ [الحجرات: ١٣].\n- التكريم في الخلق: ﴿لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ﴾ [التين: ٤].\n- ومن خطبة حجة الوداع الخالدة (مسند أحمد): «لَا فَضْلَ لِعَرَبِيٍّ عَلَى عَجَمِيٍّ، وَلَا لِعَجَمِيٍّ عَلَى عَرَبِيٍّ، وَلَا لِأَحْمَرَ عَلَى أَسْوَدَ، وَلَا أَسْوَدَ عَلَى أَحْمَرَ، إِلَّا بِالتَّقْوَى».',
      scientificHistoricalEvidence:
        'يُقرّ المؤرخ الشهير **يوفال نوح هراري** (وهو ملحد صريح!) في كتابه *Sapiens* أن **«حقوق الإنسان» و«المساواة» ليست حقائق بيولوجية يمكن رؤيتها تحت المجهر**! فلو فتحت دماغ إنسان أو حللت حمضه النووي، فلن تجد فيه «حق الكرامة» أو «المساواة»؛ فهي — بمنظور المادي — **مجرد «قصة متخيلة»!** وبهذا يعترف الملاحدة الأذكياء بأن **كرامة الإنسان تفقد سندها الموضوعي فور طرد الله من المعادلة!**',
      counterObjections:
        'قد يقول قائل: «لكن ألم يتعرض كثير من الناس للظلم والعبودية والتهميش في تاريخ بعض الدول الإسلامية أيضاً؟»\nوالجواب: **نعم، وقع ذلك تقصيراً ومخالفةً صريحةً لنص القرآن وخطبة الوداع**! لكن فرقٌ شاسع بين **فلسفة مادية تفتقر أصلاً لتبرير الكرامة والمساواة**، وبين **منظومة ربانية تملك أقوى ميثاق للكرامة والمساواة وتُحاسب كل من خالفه أمام الله والتاريخ!**',
      conclusion:
        'الإنسانية بلا إله **تناقض فلسفي يعيش على رصيد مستعار من الإيمان**؛ وحده **التكريم الإلهي الثابت** («ولقد كرّمنا بني آدم») هو الذي يحصّن كرامة الضعيف والفقير واليتيم، ويمنح الإنسان قداسةً لا يقدر طاغية ولا سوق ولا نظرية مادية على سلبها.',
    },
    references: [
      {
        id: 'ref-sh-1',
        title: 'الإسلام بين الشرق والغرب',
        author: 'علي عزت بيغوفيتش',
        work: 'الفكر الإسلامي وفلسفة الحضارة',
        details: 'تحليل عميق للفرق بين «الإنسان كموضوع مادي بيولوجي» وبين «الإنسان ككائن مكرّم بالروح والوحي».',
        kind: 'primary',
      },
      {
        id: 'ref-sh-2',
        title: 'تفسير سورة الإسراء (آية التكريم الإنساني: ٧٠)',
        author: 'الإمام الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'التحرير والتنوير',
        details: 'بيان شمول «التكريم» في الآية لجميع بني آدم عقلاً وخلقاً وحقوقاً واستخلافاً.',
        kind: 'primary',
      },
      {
        id: 'ref-sh-3',
        title: 'Sapiens: A Brief History of Humankind',
        author: 'Yuval Noah Harari',
        work: 'الفكر العلماني المعاصر',
        details: 'اعتراف مؤرخ ملحد بأن المساواة وحقوق الإنسان ليست حقائق بيولوجية مادية بل «تصورات مفترضة».',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['morality-without-god', 'moral-relativism-and-cultural-consent-critique', 'sharia-maqasid-vs-modern-human-rights'],
    argumentTree: {
      id: 'sh-root',
      label: 'الأنسنة العلمانية vs التكريم',
      role: 'claim',
      summary: 'من أين يستمد الإنسان كرامته وقداسته ومساواته؟',
      epistemicTag: 'philosophical_argument',
      details: 'تناقض المادية الصرفة أمام المساواة وتفوق ميثاق «ولقد كرّمنا بني آدم».',
      children: [
        {
          id: 'sh-r1',
          label: 'مفارقة الاقتراض واعتراف نيتشه وهراري',
          role: 'response',
          summary: 'في المادة وحدها لا توجد مساواة بيولوجية ولا قداسة للضعيف.',
          epistemicTag: 'established_fact',
          details: 'الذرة العمياء لا تمنح حقاً؛ فحقوق الإنسان تصبح «خيالاً» في المادية.',
        },
        {
          id: 'sh-r2',
          label: 'التكريم الإلهي يصنع المساواة المطلقة',
          role: 'response',
          summary: 'قيمة الإنسان من تكريم خالقه لا من ذكائه أو صحته أو عرقه.',
          epistemicTag: 'established_fact',
          details: 'الإسراء: ٧٠ والحجرات: ١٣ وخطبة الوداع وعلي عزت بيغوفيتش.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-sh-1',
        claim: 'القول إن الأنسنة العلمانية المادية تكفي لتأسيس كرامة الإنسان والمساواة المطلقة',
        supportingEvidence: ['التمسك العاطفي والإنساني النبيل للعديد من العلمانيين بميثاق حقوق الإنسان'],
        counterArguments: ['تناقض «قدسية الإنسان» مع وصفه المادي كصدفة كيميائية بلا روح أو غاية', 'تفاوت البشر بيولوجياً في الذكاء والقوة والوعي مما يقوّض المساواة المادية', 'اعتراف نيتشه ويوفال هراري بأن المساواة ليست حقيقة بيولوجية طبيعية', 'رسوخ التكريم الإلهي الشامل في الإسلام (الإسراء: ٧٠ وخطبة الوداع)'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'التكريم الإلهي يحمي حقوق الضعيف والمعاق والفقير حين يعجز منطق السوق والمادة.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'sh-n1', label: 'الأنسنة العلمانية', type: 'doubt', summary: 'قدسية بلا مُقدِّس.', x: 50, y: 18 },
        { id: 'sh-n2', label: 'اقتراض أخلاقي', type: 'response', summary: 'اعتراف نيتشه وهراري.', x: 20, y: 48 },
        { id: 'sh-n3', label: 'ولقد كرّمنا بني آدم', type: 'source', summary: 'الإسراء: ٧٠ وخطبة الوداع.', x: 80, y: 48 },
        { id: 'sh-n4', label: 'بيغوفيتش', type: 'scholar', summary: 'الإسلام بين الشرق والغرب.', x: 34, y: 78 },
        { id: 'sh-n5', label: 'الطاهر بن عاشور', type: 'scholar', summary: 'التحرير والتنوير.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'sh-n1', to: 'sh-n2', relation: 'يكشفه' },
        { from: 'sh-n1', to: 'sh-n3', relation: 'يقابله' },
        { from: 'sh-n3', to: 'sh-n4', relation: 'حلّله' },
        { from: 'sh-n3', to: 'sh-n5', relation: 'فسّره' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'sincerity-reward-and-moral-motivation-in-islam',
    slug: 'sincerity-reward-and-moral-motivation-in-islam',
    title: 'شبهة «أخلاق العصا والجزرة»: هل يُفسد الثواب والعقاب إخلاص الأخلاق الإسلامية؟',
    subtitle: 'هرميّة الدوافع في الإسلام من الخوف والرجاء إلى الإحسان و«إلا ابتغاء وجه ربه الأعلى»، والرد على النقد الكانطي والمسيحي',
    topicId: 'ethics-values',
    difficulty: 'متوسط',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الأخلاق والقيم',
    summary:
      'يعالج المقال اعتراضاً فلسفياً ودينياً يتكرر من الملحدين والكانطيين وبعض المنصّرين: «المسلمون يفعلون الخير طمعاً في الجنة وخوفاً من النار، فتتحول الأخلاق إلى صفقة تجارية أنانية لا إحساناً نبيلاً!». يوضّح البحث التدرّج التربوي الفائق لهرميّة الدوافع في الإسلام، ويبيّن أن أعلى مراتب الإيمان هي الإخلاص المطلق وابتغاء وجه الله والرحمة بالخلق، مع عدم التناقض الفطري بين صدق المحبة ورجاء الفضل الإلهي.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'ثلاث مراتب للدافع الأخلاقي في القرآن والسنة',
        category: 'established_fact',
        statement: 'ينتظم السلوك الإسلامي من مرتبة الخوف والتقوى، ثم رجاء الثواب والشكر، وصولاً إلى ذروة «إلا ابتغاء وجه ربه الأعلى» والإحسان الخالص.',
      },
      {
        label: 'وهم التناقض بين «الخير» و«العدل الأخروي»',
        category: 'philosophical_argument',
        statement: 'حتى كانط نفسه أقرّ في «نقد العقل العملي» بأن العقل الأخلاقي يقتضي وجود إله وحياة آخرة تكافئ الفضيلة بالعدل الكامل حتى لا ينتهي الخير بالعبث!',
      },
    ],
    sections: {
      introduction:
        'يقول الناقد بنبرة متعالية: **«الذي يساعد فقيراً لأنه يريد قصراً في الجنة أو يخاف من النار ليس إنساناً أخلاقياً، بل تاجراً ذكياً بعقلية العصا والجزرة! أما أنا فأساعد لأجل الخير وحده!»** فهل حقاً يختزل الإسلامُ دافعَ الخير في صفقة خوفٍ وطمع — أم إن في هذا الاعتراض **جهلاً عميقاً ببنية الإخلاص ومقامات الإحسان في القرآن الكريم؟**',
      disputePoint:
        'هل وجود **الجنة والنار** والثواب الأخروي **يُلوّث نقاء الفعل الأخلاقي**، أم يمثّل **ضمانة العدالة الكاملة وحافزاً فطرياً منسجماً مع المحبة والإخلاص**؟',
      strongestObjection:
        'يستحضر المعترض المبدأ الكانطي (الواجب لأجل الواجب) أو الاعتراض القائل إن وجود مكافأة أبدية يجعل الخير استثماراً شخصياً لا تضحية حقيقية.',
      historicalBackground:
        'تطرّق **إيمانويل كانط** نفسه في كتابه الشهير *نقد العقل العملي* (ولم ينتبه معظم ناقليه!) إلى أن **انفصال الفضيلة عن السعادة والعدل النهائي** هو مأساة عبثية تهدم الأمل الأخلاقي، فجعل وجود **الله والحساب الأخروي** «مُسلَّمات ضرورية للعقل العملي»! وفي التراث الإسلامي، فصّل **الإمام الغزالي** (*إحياء علوم الدين*) و**ابن القيم** (*مدارج السالكين*) و**محمد عبد الله دراز** (*دستور الأخلاق في القرآن*) مراتب الإخلاص وتكامل **الحب والخوف والرجاء** كما يجتمع الجناحان مع الرأس للطائر!',
      assumptionsAnalysis:
        'تنهار شبهة «أخلاق العصا والجزرة» من أربع زوايا واضحة:\n١. **ذروة الإخلاص في القرآن تتجاوز المقايضة تماماً:** يقول الله عن أرقى المنفقين: ﴿وَيُطْعِمُونَ الطَّعَامَ عَلَىٰ حُبِّهِ مِسْكِينًا وَيَتِيمًا وَأَسِيرًا ۝ إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ لَا نُرِيدُ مِنكُمْ جَزَاءً وَلَا شُكُورًا﴾ [الإنسان: ٨-٩]، ويقول عن التقيّ: ﴿وَمَا لِأَحَدٍ عِندَهُ مِن نِّعْمَةٍ تُجْزَىٰ ۝ إِلَّا ابْتِغَاءَ وَجْهِ رَبِّهِ الْأَعْلَىٰ﴾ [الليل: ١٩-٢٠]! فأي «صفقة أنانية» هذه التي تُحاسب صاحبها على مجرد انتظار «شكراً» من الناس؟!\n٢. **الواقعية التربوية للقرآن مع جميع طبقات البشر:** لا يخاطب القرآن الفلاسفة في قاعاتهم فقط، بل يخاطب **المليارات من البشر بتفاوت وعيهم ونضجهم**: فالشخص الذي كاد يسرق أو يظلم في لحظة ضعف **قد يردعه الخوف من الله ويحمي ضحيته فعلاً**! ثم يرتقي تدريجياً بحياة الإيمان حتى يتلذّذ **بطاعة الله محبةً وإحساناً ورحمةً بالخلق!**\n٣. **رجاء القرب من الله ليس أنانيةً دنيئة!** حين يبذل **الطالب المجتهد** سنواته ليتخرج طبيباً نافعاً ويحلم بالنجاح، أو حين يعمل **الزوج المخلص** لإسعاد بيته ويشتاق لابتسامة شريكته، **هل يتهمه عاقل بأنه «أنانيّ مريض»؟!** فكيف يُذمّ المؤمن إن أحبّ **رضا خالقه ولقاءه في جنة فيها أُنسه وسلامه الأبدي**؟!\n٤. **قانون المرآة والميزان (نقص الإيمان بلا رحمة صادقة):** يؤكد النبي ﷺ أن الفعل الأخلاقي الحقيقي نابعٌ من **صدق القلب وحب الخير للناس**: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ» (متفق عليه)، فالمُرابي البخيل والمنافق الذي يتاجر بمظاهر الدين يُفضح أمره في القرآن ولا تُقبل أعماله أصلاً («إنما الأعمال بالنيات»).',
      logicalAnalysis:
        'الخلط الكانطي الساذج يقول: **«لكي تكون أخلاقياً حقاً، يجب ألا تشعر بأي سعادة أو رجاء في عملك!»** أما الفطرة السوية والقرآن فيقولان: **«سموّ الغاية وطهارة النية وحبّ الخير هما جوهر الأخلاق؛ ثم يأتي الجزاء الأخروي تتويجاً للعدل الإلهي الذي يأبى أن يستوي المظلوم بالظالم والمحسن بالمسِيء!»** — تماماً كما وصف **ابن القيم** في *مدارج السالكين*: **«القلب في سيره إلى الله كالطائر؛ المحبة رأسه، والخوف والرجاء جناحاه»**!',
      quranHadithEvidence:
        '- نفي انتظار أي مقابل أو شكر: ﴿إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ لَا نُرِيدُ مِنكُمْ جَزَاءً وَلَا شُكُورًا﴾ [الإنسان: ٩].\n- أسمى غاية للعمل الصالح: ﴿وَمَا لِأَحَدٍ عِندَهُ مِن نِّعْمَةٍ تُجْزَىٰ ۝ إِلَّا ابْتِغَاءَ وَجْهِ رَبِّهِ الْأَعْلَىٰ﴾ [الليل: ١٩-٢٠].\n- معيار النية الخالصة (متفق عليه): «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى».\n- المحبة الغيرية الأخوية (متفق عليه): «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ».',
      scientificHistoricalEvidence:
        'أظهر الدكتور **محمد عبد الله دراز** في أطروحته الرائدة بجامعة السوربون (*دستور الأخلاق في القرآن*) مقارنةً منهجية مذهلة بين **الواجب الكانطي البارد** وبين **منظومة الإخلاص القرآني**؛ مبيّناً أن الإسلام يتفوّق على كانط في **احتضان دوافع الإنسان الكاملة (الضمير، والمحبة، والرجاء، والعدل الأخروي)** دون أن يجعل الرغبة المادية رقيباً أو يُحوّل الفضيلة إلى جفاف روحي بلا حياة.',
      counterObjections:
        'قد يعترض من المنظور المسيحي: «ألا يُغنيكم الحديث عن النعمة والمغفرة المجانية عن هذا التركيز على الأعمال والثواب؟»\nوالجواب: **الإسلام يجمع بينهما بتوازنٍ بديع!** ففي الحديث الصحيح: **«لَنْ يُدْخِلَ أَحَدًا عَمَلُهُ الْجَنَّةَ»** قيل: ولا أنت يا رسول الله؟ قال: **«وَلَا أَنَا، إِلَّا أَنْ يَتَغَمَّدَنِيَ اللَّهُ بِرَحْمَةٍ»** (متفق عليه)! فالمؤمن **يجتهد في الصدق والإحسان حباً وشكراً وإخلاصاً**، ومع ذلك **لا يمُنّ بعمله على الله** بل يعترف بتقصيره ويطلب رحمته وفضله!',
      conclusion:
        'ليس الثواب والعقاب في الإسلام «عصاً وجزرة» تُفسد الإخلاص؛ بل هما **عدل الله التام الذي ينصف المظلوم ويثبّت ضعيف الإرادة**، بينما تسمو ذروة الإيمان إلى **محبة الله وإطعام المسكين ابتغاء وجهه الكريم دون انتظار جزاء أو شكور من أحد**.',
    },
    references: [
      {
        id: 'ref-sm-1',
        title: 'دستور الأخلاق في القرآن (مبحث الباعث الأخلاقي والجزاء)',
        author: 'د. محمد عبد الله دراز',
        work: 'فلسفة الأخلاق الإسلامية المقارنة',
        details: 'مقارنة أكاديمية دقيقة بين كانط والقرآن في مسألة الإخلاص والجزاء الأخروي ونقاء النية.',
        kind: 'primary',
      },
      {
        id: 'ref-sm-2',
        title: 'مدارج السالكين (منزلة المحبة والخوف والرجاء والإخلاص)',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'التزكية والأخلاق الإسلامية',
        details: 'تصوير تكامل المحبة والخوف والرجاء دون تصادم بين نقاء القلب وطلب الفضل الإلهي.',
        kind: 'primary',
      },
      {
        id: 'ref-sm-3',
        title: 'Critique of Practical Reason',
        author: 'Immanuel Kant',
        work: 'الفلسفة الأخلاقية الحديثة',
        details: 'إقرار كانط نفسه بأن انسجام الفضيلة مع السعادة النهائية يتطلب مسلّمتَي وجود الله والآخرة.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['morality-without-god', 'hell-eternity-and-divine-mercy-justice', 'euthyphro-dilemma-and-islamic-kalam-solution'],
    argumentTree: {
      id: 'sm-root',
      label: 'شبهة «العصا والجزرة»',
      role: 'claim',
      summary: 'هل يُفسد الثواب والعقاب إخلاص الأخلاق الإسلامية؟',
      epistemicTag: 'philosophical_argument',
      details: 'مراتب الدوافع في القرآن وتكامل المحبة والرحمة مع العدل الأخروي.',
      children: [
        {
          id: 'sm-r1',
          label: 'ذروة الإخلاص القرآني',
          role: 'response',
          summary: '«لا نريد منكم جزاءً ولا شكوراً» و«ابتغاء وجه ربه الأعلى».',
          epistemicTag: 'established_fact',
          details: 'إبطال تهمة التجارة الأنانية بالآيات الصريحة وبحديث الأعمال بالنيات.',
        },
        {
          id: 'sm-r2',
          label: 'انسجام العدل الأخروي مع المحبة والرحمة',
          role: 'response',
          summary: 'القلب كالطائر: المحبة رأسه والخوف والرجاء جناحاه (ابن القيم).',
          epistemicTag: 'scholarly_interpretation',
          details: 'وإقرار كانط نفسه بضرورة الجزاء الأخروي، والجمع بين العمل ورحمة الله.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-sm-1',
        claim: 'القول إن وجود الجنة والنار يجعل الأخلاق الإسلامية مجرد صفقة أنانية بلا إخلاص',
        supportingEvidence: ['استخدام الخطاب التربوي العام لحافزَي الوعد والوعيد لردع الظالم وتحفيز البداية'],
        counterArguments: ['صريح القرآن في ذروة الإخلاص: الإنسان: ٨-٩ والليل: ١٩-٢٠', 'حديث «لن يُدخل أحداً عمله الجنة إلا برحمة الله» الذي يهدم المَنّ والأنانية', 'إقرار كانط نفسه في نقد العقل العملي بضرورة وجود الله والآخرة للعدل الأخلاقي', 'واقعية التدرج التربوي التي تجمع بين المحبة والخوف والرجاء'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الحرص على لقاء الله الكريم والعدل الأخروي هو كمال العقل والإخلاص، لا نقيضهما.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'sm-n1', label: 'شبهة العصا والجزرة', type: 'doubt', summary: 'اتهام الأخلاق الإيمانية بالأنانية.', x: 50, y: 18 },
        { id: 'sm-n2', label: 'الإخلاص الأسمى', type: 'source', summary: 'الإنسان: ٩ والليل: ٢٠.', x: 20, y: 48 },
        { id: 'sm-n3', label: 'جناحا الخوف والرجاء', type: 'response', summary: 'المحبة رأس الطائر والعدل الأخروي.', x: 80, y: 48 },
        { id: 'sm-n4', label: 'محمد عبد الله دراز', type: 'scholar', summary: 'دستور الأخلاق في القرآن.', x: 34, y: 78 },
        { id: 'sm-n5', label: 'ابن القيم', type: 'scholar', summary: 'مدارج السالكين.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'sm-n1', to: 'sm-n2', relation: 'ينقضه' },
        { from: 'sm-n1', to: 'sm-n3', relation: 'يصحّحه' },
        { from: 'sm-n2', to: 'sm-n4', relation: 'حلّله' },
        { from: 'sm-n3', to: 'sm-n5', relation: 'صاغه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'neutral-vs-exclusionary-secularism-islam',
    slug: 'neutral-vs-exclusionary-secularism-islam',
    title: 'العلمانية المحايدة مقابل العلمانية الإقصائية: هل تحمي العلمانية حرية الجميع أم تقصي الدين قسراً؟',
    subtitle: 'تفريق عبد الوهاب المسيري بين العلمانية الجزئية والشاملة، ونموذج الحياد المدني في وثيقة المدينة',
    topicId: 'contemporary-secularism',
    difficulty: 'متوسط',
    readingTimeMinutes: 13,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الشبهات المعاصرة والعلمانية',
    summary:
      'يجيب المقال بدقة علمية عن أحد أكثر أسئلة العصر التباساً: ما الفرق بين العلمانية المحايدة والعلمانية الإقصائية؟ يوظّف البحث التمييز الشهير للدكتور عبد الوهاب المسيري بين «العلمانية الجزئية» و«العلمانية الشاملة»، ونقد الفيلسوف تشارلز تايلور لمفهوم «الحياد الزائف»، موضحاً كيف تستطيع المرجعية الإسلامية نفسها كفالة المواطنة المتساوية وحرية المعتقد دون استئصال القيم من المجال العام.',
    isFeatured: true,
    epistemicHighlights: [
      {
        label: 'فرق حاسم بين نوعين متباينَين من العلمانية',
        category: 'established_fact',
        statement: 'العلمانية الإجرائية المحايدة تعني ألا تُكره الدولة الناس على دين؛ أما العلمانية الإقصائية (اللائكية الصلبة) فتفرض رؤية مادية على الفضاء العام وتضيّق على الشعائر الدينية.',
      },
      {
        label: 'استحالة الفراغ القيمي الكامل في الدولة الحديثة',
        category: 'philosophical_argument',
        statement: 'كل دولة تضع قوانينها للأسرة والعقوبات والتعليم مستندةً حتماً إلى فلسفة قيمية؛ فـ«الحياد المطلق» غالباً قناع يُمرّر عبره تصور علماني ليحلّ محل التصور الديني.',
      },
    ],
    sections: {
      introduction:
        'يُقدَّم لفظ **«العلمانية»** في الإعلام المعاصر وكأنه كلمة سحرية واحدة تعني «التسامح والعدل والسلام بين الجميع»؛ لكن الواقع القانوني والسياسي يكشف أن تحت هذا المصطلح الواحد تختبئ **تجربتان متناقضتان تماماً**: تجربة تتيح للمؤمن وغير المؤمن التعبير بحرية، وتجربة إقصائية تلاحق حجاب المرأة وتمنع مظاهر التدين وتفرض إلحاداً عملياً في المدارس والمؤسسات!',
      disputePoint:
        'هل **العلمانية** مجرد **ترتيب إداري محايد** لحماية التنوع الديني، أم تتحوّل في صورتها الشاملة إلى **دين وضعي بديل** ينازع الإسلام مرجعيته في القيم والأخلاق والأسرة والعدالة؟',
      strongestObjection:
        'يقول المؤيد للعلمانية: «انظروا إلى الحروب الدينية الدموية في تاريخ أوروبا؛ لقد جاء فصل الدين عن الدولة ليوقف الاقتتال الطائفي ويضمن المساواة التامة لكل مواطن بصرف النظر عن دينه أو إلحاده!»',
      historicalBackground:
        'انبثقت العلمانية الغربية من سياق أوروبي خاص جدّاً: **حروب طائفية دموية** (حرب الثلاثين عاماً)، وهيمنة **كنيسة سلطوية تحاكم العلماء وتبيع صكوك الغفران وتتحكم بالملوك**! ولم تشهد الحضارة الإسلامية هذا الصراع بين «علماني وديني» أصلاً. وفي العصر الحديث، بلور المفكر المصري **د. عبد الوهاب المسيري** في موسوعته الضخمة تمييزاً أكاديمياً فارقاً بين **«العلمانية الجزئية»** (تنظيم إداري وفصل مؤسسي) و**«العلمانية الشاملة»** (فلسفة مادية تحيل العالم والإنسان إلى مجرد مادة مستباحة).',
      assumptionsAnalysis:
        'ينجلي الغموض كله عبر أربعة فروق واضحة:\n١. **العلمانية الجزئية المحايدة (Procedural / Open Secularism):** تعني عدم احتكار الدولة لتفسير ديني يُكره به المخالفون، وضمان حرية العبادة للجميع، والمساواة في الحقوق والواجبات المدنية. ومع أن الإسلام لا ينفصل عن القيم الأخلاقية والتشريعية، فإن كثيراً من مقاصد هذا الحياد الإجرائي متحققة تاريخياً في **وثيقة المدينة** وفي قاعدة **﴿لَا إِكْرَاهَ فِي الدِّينِ﴾ [البقرة: ٢٥٦]**!\n٢. **العلمانية الإقصائية الشاملة (Assertive / Laïcité):** كما في التجربة الفرنسية المتشددة أو الأنظمة الشيوعية؛ إذ لا تكتفي بمنع الإكراه الديني، بل **تحاول طرد الدين من الشارع والجامعة والوظيفة العامة، وتمنع الحجاب والرموز الدينية، وتُعادي أي مرجعية أخلاقية تتصل بالوحي**! وهي بذلك **لم تعد محايدةً أصلاً، بل تحوّلت إلى أيديولوجية قسرية!**\n٣. **خدعة «الحياد القيمي»:** كل نظام قانوني في العالم يقرّر ما هو «الزواج»، وما هو «الخطر على الأطفال»، وما هي «العدالة الضريبية»، وما هي «المناهج التربوية»! إذن الدولة **لا تقف أبداً في فراغ قيمي**؛ بل حين تطرد قيم الدين تدخل فوراً **قيم السوق واللبرالية المتطرفة أو القومية المتعصبة** لتشغل المقعد الفارغ!\n٤. **فارق السياق الحضاري:** لا توجد في الإسلام **كهنوتية** تحتكر التحدث باسم الله أو تصادر حق الناس في العلم والفهم؛ بل **المرجعية الشرعية فوق الحاكم والمحكوم معاً**، وهو ما يحمي الأمة من استبداد السلطان ومن استبداد الكهنوت معاً!',
      logicalAnalysis:
        'يُشبه الفيلسوف الكندي **تشارلز تايلور** (*A Secular Age*) الإشكال بأن **العلمانية السليمة لا تعني أبداً «عدم ظهور الدين في الفضاء العام»، بل تعني «عدم التمييز ضد أي مواطن بسبب معتقده»**! فالدولة التي تمنع المرأة المسلمة من ارتداء حجابها في المدرسة أو المستشفى تحت شعار «الحياد»، تُشبه طبيباً يقطع ساق المريض كي يساوي طولها بساق جاره المصاب!',
      quranHadithEvidence:
        '- القاعدة القطعية في حرية الضمير وعدم الإكراه: ﴿لَا إِكْرَاهَ فِي الدِّينِ﴾ [البقرة: ٢٥٦].\n- إقرار العدل والبرّ والتعايش المدني مع المخالفين المسالمين: ﴿لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ﴾ [الممتحنة: ٨].\n- وفي **صحيفة (وثيقة) المدينة** التي أرساها النبي ﷺ: «لليهود دينُهم وللمسلمين دينُهم»، مع إعلان المواطنة والدفاع المشترك عن المدينة — سابقةٌ مدنيةٌ سبقت الفكر الدستوري الغربي بألف عام.',
      scientificHistoricalEvidence:
        'ميّزت الباحثة والمنظّرة السياسية **جوسلين ماكلور (Jocelyn Maclure)** و**تشارلز تايلور** في كتابهما المرجعي *Secularism and Freedom of Conscience* بين **العلمانية المنفتحة** (التي تحترم تعدد المعتقدات في المجال العام) و**العلمانية الجمهورية المتشددة** (التي تُجبر الأقليات على الذوبان في رؤية علمانية واحدة)؛ وهو ما يلتقي بصورة لافتة مع نقد **د. عبد الوهاب المسيري** للعولمة المادية الشاملة.',
      counterObjections:
        'قد يقول قائل: «لكن ألم تستغل بعض الأنظمة الدينية الحديثة اسم الإسلام لقمع المعارضين؟»\nوالجواب: **نعم، وقع الظلم السياسي باسم الدين كما وقع باسم العلمانية (الستالينية والماوية واليعقوبية)!** لذا فالقضية الجوهرية هي **سيادة العدل والشورى وحماية حقوق الجميع ومنع الاستبداد** — لا شيطنة الدين الذي أرسى نفسه تحريم الظلم وحرية المعتقد.',
      conclusion:
        'الخلط بين **العلمانية المحايدة** و**العلمانية الإقصائية** مغالطة تلبّس القمع ثوب الحرية؛ فالإسلام يرفض **الإكراه الفكري والطائفية** ويحفظ **التعايش والعدل للجميع**، كما يرفض في الوقت ذاته **مصادرة المرجعية الأخلاقية والإيمانية للأمة** وإحلال المادية القسرية محلها.',
    },
    references: [
      {
        id: 'ref-sx-1',
        title: 'العلمانية الجزئية والعلمانية الشاملة',
        author: 'د. عبد الوهاب المسيري',
        work: 'الفكر العربي والإسلامي المعاصر',
        details: 'أعمق دراسة عربية تميّز بين الحياد الإداري وبين العلمانية الفلسفية الشاملة التي تعيد تشكيل الإنسان مادياً.',
        kind: 'primary',
      },
      {
        id: 'ref-sx-2',
        title: 'Secularism and Freedom of Conscience',
        author: 'Jocelyn Maclure & Charles Taylor',
        work: 'الفلسفة السياسية المعاصرة',
        details: 'تفريق أكاديمي دقيق بين العلمانية المنفتحة الحامية للحريات وبين العلمانية الإقصائية المعادية للرموز الدينية.',
        kind: 'secondary',
      },
      {
        id: 'ref-sx-3',
        title: 'السيرة النبوية (نص صحيفة المدينة / وثيقة التعايش)',
        author: 'ابن هشام (ت ٢١٨هـ) / د. محمد حميد الله',
        work: 'الوثائق الدستورية في الإسلام',
        details: 'أقدم ميثاق مدني في الإسلام يضمن حرية المعتقد والمساواة في الحماية والمواطنة المشتركة.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['sharia-maqasid-vs-modern-human-rights', 'apostasy-and-freedom-of-belief', 'religious-diversity-differences'],
    argumentTree: {
      id: 'sx-root',
      label: 'العلمانية المحايدة والإقصائية',
      role: 'claim',
      summary: 'هل تحمي العلمانية حرية الجميع أم تقصي الدين قسراً؟',
      epistemicTag: 'established_fact',
      details: 'تمييز المسيري وتايلور بين الحياد الإجرائي والعلمانية الشاملة.',
      children: [
        {
          id: 'sx-r1',
          label: 'العلمانية الجزئية vs الشاملة',
          role: 'response',
          summary: 'الحياد لا يعني طرد الحجاب والدين من الفضاء العام.',
          epistemicTag: 'scholarly_interpretation',
          details: 'اللائكية الإقصائية تتحوّل إلى أيديولوجية تناقض حرية الضمير نفسها.',
        },
        {
          id: 'sx-r2',
          label: 'وثيقة المدينة والممتحنة: ٨',
          role: 'response',
          summary: 'نموذج إسلامي للتعايش والعدل دون إفراغ الدولة من الأخلاق.',
          epistemicTag: 'established_fact',
          details: 'فلا وجود لكهنوت سلطوي أوروبي في أصل المنهج الإسلامي.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-sx-1',
        claim: 'القول إن العلمانية معنى واحد محايد دائماً وأن طرد الدين شرط للحرية والمساواة',
        supportingEvidence: ['تاريخ الحروب الطائفية الأوروبية التي استدعت فصل الكنيسة عن الدولة'],
        counterArguments: ['التمييز الأكاديمي الواضح بين العلمانية المنفتحة واللائكية الإقصائية (تايلور والمسيري)', 'وقوع قمع دموي هائل على يد أنظمة علمانية شمولية في القرن العشرين', 'استحالة وقوف أي دولة في فراغ قيمي كامل خارج أي فلسفة أخلاقية', 'تأسيس وثيقة المدينة والممتحنة: ٨ للعدل والتعايش دون إلغاء المرجعية القيمية'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الحرية الحقيقية تضمن للمؤمن ممارسة إيمانه في المجتمع دون أن يُجبر أحد على معتقد لا يقتنع به.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'sx-n1', label: 'العلمانية الشاملة', type: 'doubt', summary: 'إقصاء الدين من المجال العام.', x: 50, y: 18 },
        { id: 'sx-n2', label: 'الحياد ≠ الإقصاء', type: 'response', summary: 'اللائكية أيديولوجية غير محايدة.', x: 20, y: 48 },
        { id: 'sx-n3', label: 'وثيقة المدينة', type: 'source', summary: 'عدل ومواطنة وحرية ضمير.', x: 80, y: 48 },
        { id: 'sx-n4', label: 'عبد الوهاب المسيري', type: 'scholar', summary: 'الجزئية مقابل الشاملة.', x: 34, y: 78 },
        { id: 'sx-n5', label: 'تشارلز تايلور', type: 'scholar', summary: 'A Secular Age.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'sx-n1', to: 'sx-n2', relation: 'يكشفه' },
        { from: 'sx-n1', to: 'sx-n3', relation: 'يقابله' },
        { from: 'sx-n2', to: 'sx-n4', relation: 'حرّره' },
        { from: 'sx-n2', to: 'sx-n5', relation: 'أيّده' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'crisis-of-meaning-nihilism-and-modern-anxiety',
    slug: 'crisis-of-meaning-nihilism-and-modern-anxiety',
    title: 'أزمة المعنى والعدمية في العالم الحديث: لماذا يعجز الاستهلاك والمادية عن إشباع الروح؟',
    subtitle: 'من عبثية كامو وسارتر إلى شهادة فيكتور فرانكل، وجواب القرآن عن السكينة والطمأنينة الوجودية',
    topicId: 'contemporary-secularism',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الشبهات المعاصرة والعلمانية',
    summary:
      'يتأمل المقال المفارقة الصارخة للقرن الحادي والعشرين: رغم الثراء التكنولوجي والوفرة المادية غير المسبوقة، تسجل أكثر الدول رفاهيةً وعلمانيةً معدلات متصاعدة من الاكتئاب والشعور بالوحدة والخواء الوجودي! يوضّح البحث سبب وصول المادية الإلحادية منطقياً إلى «العدمية» (كما أقرّ نيتشه وكامو)، ويقابل ذلك بعلم النفس الإيجابي عند فيكتور فرانكل والتشخيص القرآني لـ«الضنك الروحي» والسكينة الإيمانية.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'العدمية هي النتيجة المنطقية الصريحة للإلحاد المادي',
        category: 'philosophical_argument',
        statement: 'إذا لم يوجد خالق ولا غاية ولا حساب ولا خلود، فالفرد والحضارة والكوكب كله إلى فناء عبثي مطلق — لا فرق في النهاية بين حياة طاغية وحياة رحيم!',
      },
      {
        label: 'شهادة الطب النفسي الحديث على ضرورة المعنى المتعالي',
        category: 'established_fact',
        statement: 'أثبت الطبيب النفسي فيكتور فرانكل ودراسات جامعة هارفارد وجامعة ديوك أن امتلاك «معنى وغاية كبرى» (ولا سيما الإيمان) يرتبط ارتباطاً وثيقاً بالصلابة النفسية.',
      },
    ],
    sections: {
      introduction:
        'يملك إنسان اليوم ما لم يحلم به ملوك الأرض قبل مئتي عام: طائرة تعبر القارات في ساعات، ومكتبة العالم كله في جيبه، وطعام كل القارات على طاولته، ومليون وسيلة ترفيه! ومع ذلك تُقرع أجراس الخطر في العواصم الأكثر ثراءً من **وباء الوحدة والقلق والاكتئاب وفقدان الرغبة في الحياة**! لماذا؟ لأن **الإنسان لم يُخلق ليأكل ويشاهد الشاشات ثم يموت!**',
      disputePoint:
        'هل تستطيع **الرؤية المادية الاستهلاكية** أن تقدّم **معنىً حقيقياً ثابتاً** يشدّ الإنسان إلى الحياة في لحظات الألم والفقد والشيخوخة، أم أنها تُفضي به حتماً إلى **«الفراغ الوجودي» و«العبث»**؟',
      strongestObjection:
        'يقول الملحد الوجودي: «لا نحتاج إلى معنىً مكتوب من السماء! كل إنسان يستطيع أن يصنع لنفسه معناه الخاص بالعمل أو الفن أو تربية الأطفال أو استكشاف الكون!»',
      historicalBackground:
        'شخّص **فريدريك نيتشه** مبكراً الزلزال القادم بعد سقوط الإيمان في أوروبا وسماه **«العدمية» (Nihilism)**؛ وتبعه **ألبير كامو** الذي افتتح كتابه *أسطورة سيزيف* بالعبارة الشهيرة: **«لا يوجد سوى سؤال فلسفي واحد جاد حقاً: الانتحار!»** (أي الحكم بأن الحياة تستحق أن تُعاش أو لا!). وفي الجانب النفسي، خرج الطبيب النمساوي **فيكتور فرانكل** من جحيم معسكرات الاعتقال ليؤسّس مدرسة **العلاج بالمعنى (Logotherapy)**، مؤكداً أن الإنسان **ينهار عندما يفقد الغاية الأعلى التي يتجاوز بها ألمه!**',
      assumptionsAnalysis:
        'لماذا تفشل محاولة «صناعة المعنى الذاتي» في العالم المادي الصرف؟\n١. **الفرق بين «الالتهاء المؤقت» و«المعنى الحقيقي»:** جمع المال، ومتابعة الترفيه، وتجميع الإعجابات على المنصات الرقمية تمنحك **انشغالاً ودوبامين مؤقتاً**، لكنها تتبخر في لحظة واحدة عندما تصاب بمرض مزمن، أو تفقد عزيزاً، أو تواجه ليلك وحيداً!\n٢. **عبثية النهاية المادية («الموت الحراري للكون»):** لو كان الكون كله سينتهي حتماً إلى **برود وفناء أبدي** لا يبقى فيه أثر لشاعر ولا لبطل ولا لحضارة، فـ**«المعنى» الذي تزعم صناعته مؤقتٌ وهشٌ يُمحى ككتابة على رمال الشاطئ!** كما لخّص ذلك الفيلسوف الملحد الصريح **برتراند راسل**: «لا يمكن بناء فلسفة المستقبل إلا على أساس من **اليأس الذي لا يتزعزع!**»\n٣. **التفسير الإسلامي الذي يُنير كل لحظة في حياتك:** في الإسلام، **ليست حياتك صدفةً عبثية ولا فترة انتظار للموت**؛ بل أنت **مستخلَفٌ مكرّم** في رحلة اختبار لها غاية عظيمة: معرفة الله وعبادته، وعمارة الأرض بالعدل والرحمة، **والأهمّ**: أن **ألمك، وصبرك، وكلمتك الطيبة، ودمعتك الصادقة، كلّها محفوظة لا يضيع منها مثقال ذرة، ومآلها إلى لقاء الله وحياة أبدية بلا موت ولا حزن!**',
      logicalAnalysis:
        'الجسد يحتاج إلى **الغذاء والماء** ليعيش؛ والروح تحتاج إلى **المعنى والسكينة والاتصال بالله** لتطمئن! وحين يمنح العالم الحديث الجسد **كلّ ما يريد** ويُجوّع الروح **تحت شعارات المادية والاستهلاك**، تقع النتيجة البديهية نفسها: **إنسانٌ سمينٌ بالترف، ميتٌ بالخواء الداخلي!**',
      quranHadithEvidence:
        '- تشخيص السبب الجذري للقلق الوجودي: ﴿وَمَنْ أَعْرَضَ عَن ذِكْرِي فَإِنَّ لَهُ مَعِيشَةً ضَنكًا﴾ [طه: ١٢٤].\n- مصدر الطمأنينة الحقيقية غير القابلة للمصادرة: ﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾ [الرعد: ٢٨].\n- نفي العبثية عن الخلق والحياة: ﴿أَفَحَسِبْتُمْ أَنَّمَا خَلَقْنَاكُمْ عَبَثًا وَأَنَّكُمْ إِلَيْنَا لَا تُرْجَعُونَ﴾ [المؤمنون: ١١٥].\n- التحذير النبوي من عبودية الاستهلاك المادي (صحيح البخاري): «تَعِسَ عَبْدُ الدِّينَارِ، وَعَبْدُ الدِّرْهَمِ، وَعَبْدُ الْخَمِيصَةِ».',
      scientificHistoricalEvidence:
        'أصدرت **منظمة الصحة العالمية** و**مكتب كبير أطباء الولايات المتحدة (٢٠٢٣م)** تحذيرات متكررة من **«وباء الوحدة والاكتئاب»** الذي يفتك بالأجيال الشابة حتى في أغنى دول الأرض؛ بالتوازي مع أبحاث أكاديمية محكمة (مثل دراسات **تايلر فاندرويل** في كلية هارفارد للصحة العامة) التي أظهرت أن **المشاركة الإيمانية والعبادية المنتظمة ترتبط بانخفاض ملموس في معدلات اليأس والانتحار والإدمان** وارتفاع الرضا العميق عن الحياة!',
      counterObjections:
        'قد يقول قائل: «لكن هناك مؤمنين يُصابون بالاكتئاب أيضاً!»\nوالجواب بكل رحمة وواقعية: **نعم، الاكتئاب المرضي قد يكون له أسباب بيولوجية وكيميائية ونفسية تحتاج علاجاً طبياً ونفسياً ولا عيب في ذلك!** إنما نفرّق بدقة بين **«مرض طبي يحتاج دواءً وعلاجاً»** وبين **«الخواء الوجودي الفلسفي»** الذي ينشأ من اقتناع الإنسان بأن وجوده بلا خالق ولا غاية ولا خلود؛ فالإيمان الصحيح **يشفي هذا الخواء من جذوره** ويُعين المريض حتى على رحلة علاجه الطبي بصبر وأمل!',
      conclusion:
        'لا يمكن إشباع روح خُلقت للخلود ومعرفة الله بمجرّد استهلاك عابر أو ترفيه مؤقت؛ فـ**العبثية والعدمية ثمرة طبيعية لقطع الصلة بالخالق**، وأما **الإيمان والذكر والرسالة** فهي التي تحوّل الحياة العابرة إلى **رحلة مفعمة بالمعنى والسكينة والرجاء الذي لا يموت**.',
    },
    references: [
      {
        id: 'ref-mn-1',
        title: 'Man’s Search for Meaning',
        author: 'Viktor E. Frankl',
        work: 'علم النفس الوجودي والطب النفسي',
        details: 'شهادة تاريخية وطبية حاسمة على أن وجود «معنى وغاية متعالية» هو سرّ صمود الإنسان أمام أقسى المعاناة.',
        kind: 'secondary',
      },
      {
        id: 'ref-mn-2',
        title: 'الداء والدواء / مدارج السالكين (باب الطمأنينة والغفلة)',
        author: 'الإمام ابن قيم الجوزية (ت ٧٥١هـ)',
        work: 'علم النفس الإسلامي والتزكية',
        details: 'تحليل عميق لـ«خُلّة القلب وفقره» الذي لا يسدّه مال ولا جاه ولا شهوة، وإنما يسدّه الإقبال على الله.',
        kind: 'primary',
      },
      {
        id: 'ref-mn-3',
        title: 'Religion and Health Research (Harvard Public Health)',
        author: 'Tyler J. VanderWeele',
        work: 'أبحاث الصحة النفسية والاجتماعية',
        details: 'دراسات وبائية ضخمة بجامعة هارفارد تربط بين التدين والانتماء الإيماني وبين انخفاض اليأس والوحدة.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['is-religion-merely-psychological-opiate', 'hiddenness-of-god-and-purpose-of-test', 'absolute-freedom-vs-responsible-liberty-islam'],
    argumentTree: {
      id: 'mn-root',
      label: 'أزمة المعنى والعدمية',
      role: 'claim',
      summary: 'لماذا ينتشر القلق والعدمية رغم الرفاه المادي؟',
      epistemicTag: 'established_fact',
      details: 'مأزق العبثية المادية مقابل السكينة والغاية القرآنية.',
      children: [
        {
          id: 'mn-r1',
          label: 'الفناء المادي يمحو المعنى المؤقت',
          role: 'response',
          summary: 'إذا كان المآل العدم المطلق، فالاستهلاك مجرد إلهاء عابر.',
          epistemicTag: 'philosophical_argument',
          details: 'إقرار برتراند راسل وكامو ونيتشه باليأس المنطقي في المادية.',
        },
        {
          id: 'mn-r2',
          label: 'المعنى الإلهي والأمل الخالد',
          role: 'response',
          summary: '«ألا بذكر الله تطمئن القلوب» وحفظ كل عمل صالح.',
          epistemicTag: 'established_fact',
          details: 'شهادة فيكتور فرانكل ودراسات هارفارد وابن القيم.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-mn-1',
        claim: 'القول إن الرفاه المادي و«اختراع معنى شخصي مؤقت» يكفيان لإشباع الإنسان نفسياً ووجودياً',
        supportingEvidence: ['تقدم تقني وطبي هائل وتحسن مستوى الرفاه المادي في العصر الحديث'],
        counterArguments: ['تصاعد وباء الوحدة والقلق والعدمية في أكثر المجتمعات ثراءً وعلمانيةً', 'اعتراف راسل ونيتشه وكامو بالنتيجة العدمية المظلمة للإلحاد المادي', 'أبحاث فيكتور فرانكل وجامعة هارفارد عن الدور الوقائي للمعنى والإيمان', 'التوافق التام بين الفطرة الروحية وبين الرعد: ٢٨ والمؤمنون: ١١٥'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'مع الإقرار والاحترام التام للعلاج الطبي والنفسي لحالات الاكتئاب البيولوجي.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'mn-n1', label: 'العدمية الحديثة', type: 'doubt', summary: 'فراغ روحي وسط الوفرة.', x: 50, y: 18 },
        { id: 'mn-n2', label: 'العلاج بالمعنى', type: 'response', summary: 'الإنسان يحيا بالغاية لا باللذة.', x: 20, y: 48 },
        { id: 'mn-n3', label: 'الرعد: ٢٨', type: 'source', summary: 'طمأنينة القلوب بالذكر.', x: 80, y: 48 },
        { id: 'mn-n4', label: 'فيكتور فرانكل', type: 'scholar', summary: 'Man’s Search for Meaning.', x: 34, y: 78 },
        { id: 'mn-n5', label: 'ابن القيم', type: 'scholar', summary: 'خُلّة القلب والسكينة.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'mn-n1', to: 'mn-n2', relation: 'يعالجه' },
        { from: 'mn-n1', to: 'mn-n3', relation: 'يشفيه' },
        { from: 'mn-n2', to: 'mn-n4', relation: 'أسّسه' },
        { from: 'mn-n3', to: 'mn-n5', relation: 'فصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'salvation-exclusivism-and-religious-pluralism',
    slug: 'salvation-exclusivism-and-religious-pluralism',
    title: '«هل يدخل غير المسلمين الجنة؟» — التعددية الدينية وموقف الإسلام من الخلاص وأهل الفترة',
    subtitle: 'تفريق ضروري بين «حصرية الحقيقة منطقياً» وبين «سعة الرحمة والعدل الإلهي تجاه من لم تبلغهم الرسالة»',
    topicId: 'contemporary-secularism',
    difficulty: 'متوسط',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الشبهات المعاصرة والعلمانية',
    summary:
      'يناقش المقال واحداً من أكثر الأسئلة العاطفية حساسيةً اليوم: «أليس من الظلم والغرور أن يقول الإسلام إن دينه هو الحق الوحيد؟ وهل يدخل جميع غير المسلمين النار حتى الطيبون الذين لم يسمعوا عن الإسلام بصدق؟». يفرّق التحليل بإنصاف بين قانون عدم التناقض المنطقي (الذي يمنع أن تكون الأديان المتعارضة جميعاً صحيحةً في آنٍ واحد)، وبين عدل الله ورحمته الشاملة بحق «أهل الفترة» ومن وصلتهم صورة مشوّهة عن الإسلام كما حرّر ذلك الإمام الغزالي وابن تيمية.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'كل الأنظمة الفكرية — حتى الإلحاد والتعددية — حصريةٌ بالضرورة!',
        category: 'philosophical_argument',
        statement: 'الزعم أن «كل الأديان صحيحة تماماً» يخالف قانون عدم التناقض؛ إذ لا يمكن أن يكون الله واحداً غير متجسد (الإسلام) ومثلثاً متجسداً (المسيحية) وغير موجود (الإلحاد) في آنٍ واحد!',
      },
      {
        label: 'العدل الإلهي تجاه «أهل الفترة» وتقسيم الغزالي الشهير',
        category: 'established_fact',
        statement: 'يتفق جمهور علماء الإسلام على أن الله لا يعذّب أحداً قبل بلوغ الحجة الواضحة الصادقة (الإسراء: ١٥)، بل وسّع الغزالي دائرة المعذورين لمن وصلته صورة مشوّهة منفّرة عن الإسلام!',
      },
    ],
    sections: {
      introduction:
        'يُصدم كثير من شباب اليوم عندما يسمع عبارة مثل: **«إنه لمن التكبر أن تدّعي أن دينك وحده هو الحق، وكلّ من خالفك إلى النار! أنا أعرف طبيباً غير مسلم يضحّي بحياته لإنقاذ الأطفال — أيرميه ربّك في جهنم فقط لأنه لم يُولد مسلماً؟»** سؤالٌ صادقُ العاطفة، ويستحق جواباً **يجمع بين صرامة المنطق وبين وسع الرحمة والعدل الإلهي**!',
      disputePoint:
        'كيف نجمع بين **إعلان القرآن أن الإسلام هو دين الحق الخاتم** وبين **ثبوت عدل الله المطلق الذي لا يظلم مثقال ذرة تجاه المليارات الذين لم يختاروا بيئتهم ولم تصلهم صورة صادقة عن الإسلام**؟',
      strongestObjection:
        'يتبنّى بعض الفلاسفة (مثل **جون هيك**) «التعددية الخلاصية» قائلين إن جميع الأديان طرق متساوية إلى «الحقيقة المطلقة» نفسها، كما تتعدد الدروب إلى قمة جبل واحد.',
      historicalBackground:
        'في التراث الإسلامي، لم يتساهل العلماء في تصوير الله «طاغيةً يعذّب الأبرياء بالجهل»! بل صرّح **الإمام أبو حامد الغزالي** في كتابه البديع *فيصل التفرقة بين الإسلام والزندقة* (في القرن الخامس الهجري!) بتقسيم غير المسلمين في بلوغ الدعوة إلى **ثلاث طبقات**: ١- من لم يسمع باسم النبي ﷺ قط (معذورون قطعاً)، ٢- من سمع اسمه **مقروناً بصورة مشوّهة كاذبة ومبغّضة** تنفّر أي عاقل (هؤلاء كالأولين معذورون في رحمة الله عند الغزالي!)، ٣- من **بلغته الرسالة واضحةً صادقةً وتيقّن بها ثم عاند وكابر ظلماً واستكباراً** (فهم وحدهم محلّ الوعيد!).',
      assumptionsAnalysis:
        'يتبدّد سوء الفهم كله عبر ثلاث قواعد منطقية وشرعية متماسكة:\n١. **حصرية الحقيقة ليست «تعصباً» بل قانون المنطق الأول!** إن تشبيه الأديان بـ«طرق مختلفة لنفس الجبل» تشبيه خادع؛ لأن الإسلام يقول: **«الله واحد لم يلد ولم يولد ولم يُصلب»**، والمسيحية تقول: **«الله ثالوث وابنه مات مصلوباً»**، والبوذية التقليدية تنفي الإله الخالق، والإلحاد يقول: **«لا يوجد إله أصلاً»**! يستحيل عقلاً أن تكون هذه الأقوال المتناقضة جميعاً «حقيقةً واحدة»! حتى **صاحب التعددية الدينية نفسه يقول: «قناعتي وحدها هي الصحيحة والمخالفون لي متعصبون!»** — فهو أيضاً «حصريٌ» بحكم المنطق!\n٢. **أمان الله وعدله بحق «أهل الفترة» (لا أحد يُعاقب على ذنب لم يرتكبه!):** لا يُحاسب الله أحداً على أنه «وُلد في قرية نائية أو أسرة غير مسلمة»، ولا يعاقب إنساناً لم تصل إليه رسالة الإسلام الصحيحة! بل صرّح القرآن بقاعدة دستورية قاطعة: **﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾ [الإسراء: ١٥]**؛ ويؤكد الحديث الصحيح في *المسند* أن أهل الفترة ومن لم تبلغهم الحجة **لهم اختبار عادل خاص بهم يوم القيامة** يناسب ما أُوتوه من علم وقدرة — فلا يُظلم عند الله إنسانٌ واحد!\n٣. **التواضع الإيماني: نحن لا نحكم على أسماء وأشخاص!** حتى إن عرضنا **المبدأ العام** (أن الإسلام هو الدين الحق بعد قيام الحجة)، فإن **الإسلام يمنعنا من التجرؤ على الجزم بمصير «فلان بعينه» أو «ذلك الطبيب الطيب»**؛ لأن **الله وحده يعلم ما دار في قلبه، وما وصله من حجة، وما عاقه من تضليل إعلامي أو تشويه تاريخي!**',
      logicalAnalysis:
        'أرأيت الفرق بين **«ادّعاء امتلاك الحق بالدليل»** وبين **«ادّعاء احتكار مفاتيح الجنة للأشخاص»**؟ الأولى ضرورة عقلية في كل علم ومعتقد (فالطبيب يقول لك «هذه الجرعة تشفي وتلك تقتل» لا غروراً بل نصحاً وحباً للخير!)، والثانية **مرفوضةٌ في الإسلام** لأن الحكم على القلوب والمآلات **حكرٌ على العليم الخبير الذي وسعت رحمته كل شيء**!',
      quranHadithEvidence:
        '- نفي العذاب مطلقاً قبل قيام الحجة الواضحة: ﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾ [الإسراء: ١٥].\n- قاعدة العدل الكاملة بحسب الوسع: ﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾ [البقرة: ٢٨٦].\n- عموم الرحمة النبوية للعالمين: ﴿وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ﴾ [الأنبياء: ١٠٧]، وثبوت وحدة الدين الإلهي: ﴿إِنَّ الدِّينَ عِندَ اللَّهِ الْإِسْلَامُ﴾ [آل عمران: ١٩].\n- التعايش الكريم وحفظ حقوق غير المسلمين في الدنيا: ﴿لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ﴾ [الممتحنة: ٨].',
      scientificHistoricalEvidence:
        'أثبت الباحث **محمد حسن خليل** (في كتابه الأكاديمي *Islam and the Fate of Others*, جامعة أكسفورد) أن **التراث الإسلامي الكلاسيكي — بدءاً من الغزالي وابن تيمية وابن القيم وابن عربي ومحمد رشيد رضا — أشدّ اتساعاً ورحمةً وتنوعاً في قضايا الخلاص والعدل الإلهي** من الصورة النمطية القاسية التي يرسمها خصوم الإسلام في الغرب!',
      counterObjections:
        'قد يقول قائل: «إن كان المعذور بالجهل سينجو أو يُمتحن يوم القيامة، فلماذا ندعو الناس إلى الإسلام أصلاً؟»\nوالجواب: **لأمرين عظيمَين!** الأول: لأن **الإسلام هو الحقيقة والهدى والنور الذي ينقذ الإنسان في حياته الدنيا قبل الآخرة** من القلق والعدمية والظلم؛ والثاني: لأن من **مُقتضى الحب والرحمة أن تهدي أخاك الإنسان إلى الدواء الصحيح والحق المبين** لا أن تتركه يتخبّط في الظنون!',
      conclusion:
        'لا يظلم الله مثقال ذرة، ولا يتنافى وضوح الحق الإسلامي مع **سعة الرحمة الإلهية تجاه أهل الفترة ومن وصلتهم صورة مشوّهة**؛ بل يأمرنا الإسلام بـ**عرض الحق بحكمة وأدب، وبرّ غير المسلمين والقسط إليهم، وترك حساب القلوب لأرحم الراحمين**.',
    },
    references: [
      {
        id: 'ref-px-1',
        title: 'فيصل التفرقة بين الإسلام والزندقة (فصل رحمة الله وأقسام غير المسلمين)',
        author: 'الإمام أبو حامد الغزالي (ت ٥٠٥هـ)',
        work: 'العقيدة وأصول الدين',
        details: 'تقسيمه العبقري الشهير لبلوغ الدعوة وعذره لمن لم يسمع أو سمع صورة مشوّهة منفّرة عن الإسلام.',
        kind: 'primary',
      },
      {
        id: 'ref-px-2',
        title: 'أحكام أهل الذمة / مجموع الفتاوى (مبحث أهل الفترة)',
        author: 'شيخ الإسلام ابن تيمية وابن القيم',
        work: 'العقيدة والعدل الإلهي',
        details: 'تحرير عدم تعذيب من لم تبلغه الحجة الرسالية وبيان امتحان أهل الفترة العادل يوم القيامة.',
        kind: 'primary',
      },
      {
        id: 'ref-px-3',
        title: 'Islam and the Fate of Others',
        author: 'Mohammad Hassan Khalil',
        work: 'الدراسات الإسلامية المقارنة (جامعة أكسفورد)',
        details: 'مسح أكاديمي موثق لسعة التراث الإسلامي في عدل الله ورحمته بغير المسلمين وأهل الفترة.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['religious-diversity-differences', 'hell-eternity-and-divine-mercy-justice', 'guidance-misguidance-and-divine-fairness'],
    argumentTree: {
      id: 'px-root',
      label: 'التعددية والخلاص وأهل الفترة',
      role: 'claim',
      summary: 'هل من العدل إعلان حصرية الحق الإسلامي؟',
      epistemicTag: 'scholarly_interpretation',
      details: 'تمييز قانون عدم التناقض عن عدل الله ورحمته بأهل الفترة.',
      children: [
        {
          id: 'px-r1',
          label: 'قانون عدم التناقض المنطقي',
          role: 'response',
          summary: 'لا يمكن أن تكون الأديان المتناقضة كلها صحيحة في الوقت نفسه.',
          epistemicTag: 'established_fact',
          details: 'حتى دعاة التعددية والملحدون حَصريون في دعاواهم.',
        },
        {
          id: 'px-r2',
          label: 'سعة العدل الإلهي (الإسراء: ١٥)',
          role: 'response',
          summary: 'لا عذاب قبل قيام الحجة الواضحة الصادقة (تقسيم الغزالي).',
          epistemicTag: 'established_fact',
          details: 'وتحريم الحكم على مصائر الأشخاص بأعيانهم مع وجوب البرّ والقسط.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-px-1',
        claim: 'القول إن الإسلام يحكم بتعذيب كل غير مسلم ظلماً لمجرد ولادته في بيئة غير إسلامية',
        supportingEvidence: ['اختلاف الظاهر الفقهي العام مع إغفال باب «أهل الفترة وبلوغ الحجة»'],
        counterArguments: ['صريح القرآن: ﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾ [الإسراء: ١٥]', 'تحرير الغزالي في فيصل التفرقة لعذر من لم تبلغه إلا صورة مشوّهة منفّرة', 'التمييز بين الجزم بصدق الدين كمنهج وبين عدم الجزم بمصير أفراد بأعيانهم', 'وثيقة جامعة أكسفورد (محمد حسن خليل) عن سعة التراث الإسلامي في الرحمة والعدل'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الحق واحد منطقياً، لكن العدل الإلهي في حساب الناس أعظم وأرحم مما يتصور الخيال البشري.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'px-n1', label: 'التعددية والخلاص', type: 'doubt', summary: 'اتهام الإسلام بالظلم والإقصاء.', x: 50, y: 18 },
        { id: 'px-n2', label: 'عدم التناقض', type: 'response', summary: 'الحق واحد منطقياً.', x: 20, y: 48 },
        { id: 'px-n3', label: 'أهل الفترة', type: 'source', summary: 'الإسراء: ١٥ وتقسيم الغزالي.', x: 80, y: 48 },
        { id: 'px-n4', label: 'الإمام الغزالي', type: 'scholar', summary: 'فيصل التفرقة.', x: 34, y: 78 },
        { id: 'px-n5', label: 'محمد حسن خليل', type: 'scholar', summary: 'جامعة أكسفورد.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'px-n1', to: 'px-n2', relation: 'يضبطه' },
        { from: 'px-n1', to: 'px-n3', relation: 'ينفيه' },
        { from: 'px-n3', to: 'px-n4', relation: 'فصّله' },
        { from: 'px-n3', to: 'px-n5', relation: 'وثّقه' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'is-religion-merely-psychological-opiate',
    slug: 'is-religion-merely-psychological-opiate',
    title: '«الدين أفيون الشعوب» ووهم التعزية النفسية: هل الإيمان حيلة للضعفاء أم قوة للتحرّر والعدالة؟',
    subtitle: 'تفكيك مغالطة ماركس وفرويد الجينية، والرد النفسي والتاريخي على تهمة «الأمنية المُتوهَّمة»',
    topicId: 'contemporary-secularism',
    difficulty: 'متوسط',
    readingTimeMinutes: 11,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الشبهات المعاصرة والعلمانية',
    summary:
      'يعالج المقال أقدم سلاحين نفسيين واجتماعيين استُخدما ضد الإيمان في العصر الحديث: عبارة كارل ماركس «الدين أفيون الشعوب»، وتفسير سيغموند فرويد للإله بوصفه «أباً خيالياً وأمنيةً طفولية». يكشف البحث المغالطة الجينية في هذه الدعاوى (وإمكانية عكسها ضد الإلحاد نفسه بوصفه «أمنيةً للهروب من الحساب!»)، ويثبت بالواقع التاريخي والعلم النفسي أن الإسلام كان وقوداً لتحرير العبيد وإسقاط الظلم والنهضة العلمية.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'المغالطة الجينية في تهمتَي ماركس وفرويد',
        category: 'philosophical_argument',
        statement: 'القول إن فكرةً ما «مريحة نفسياً» لا يُثبت أبداً أنها كاذبة! فلو تمنّى سجينٌ أن يُبرّأ فبُرِّئ فعلاً، لم تصر براءته كذباً لمجرد أنه تمناها!',
      },
      {
        label: 'قلب التهمة: الإلحاد قد يكون هو «الأمنية الهروبية»!',
        category: 'philosophical_argument',
        statement: 'أقرّ فلاسفة ملاحدة صريحون (مثل توماس ناجل وألدوس هكسلي) بأن كثيرين يفضّلون الإلحاد كي يتحرّروا من وجود رقيب وحساب أخروي يلزمهم بترك شهواتهم!',
      },
    ],
    sections: {
      introduction:
        'حين يعجز الناقد عن دحض البراهين العقلية لوجود الخالق أو إعجاز القرآن، يلجأ أحياناً إلى «التشخيص النفسي المتعالي» قائلاً: **«أنت تؤمن فقط لأنك ضعيف تخاف من الموت وتبحث عن تعزية! كما قال ماركس: الدين أفيون الشعوب، وكما قال فرويد: الإله مجرّد صورة أب حنون اخترعها اللاوعي!»** ولكن هل تُبطِل النفسيةُ الحقيقةَ — أم إنّ هذا السهم **يرتدّ مباشرةً نحو قلب الإلحاد نفسه؟**',
      disputePoint:
        'هل **دوافع الراحة النفسية أو التسكين الاجتماعي** تُثبت أن **الدين وهمٌ بشري**، وهل يصحّ تاريخياً وصف **الإسلام** بأنه «مُخدّر للضعفاء» يكرّس الظلم والاستسلام؟',
      strongestObjection:
        'يقول المعترض: «في لحظات المصائب والحروب والفقر يلتجئ الناس إلى الدين بكثرة، وهذا يثبت أنه حيلة نفسية لتخفيف الألم وليس حقيقة موضوعية خارج عقولهم!»',
      historicalBackground:
        'في القرن التاسع عشر وصف **كارل ماركس** الدين بأنه **«أفيون الشعوب»** (وهي عبارة كان يقصد بها وصفه كمُسكّن لألم الطبقة الكادحة، ثم حوّلها الخطاب الإلحادي إلى تهمة تخدير مطلق). وفي بدايات القرن العشرين قدّم طبيب الأعصاب النمساوي **سيغموند فرويد** كتابه *مستقبل وهم (The Future of an Illusion)* زاعماً أن الإله مجرد **إسقاط لصورة الأب**. لكن المفارقة أن **علم النفس المعاصر نفسه تخلّى منذ عقود عن معظم نظريات فرويد غير القابلة للاختبار**، كما **أثبت القرن العشرون أن الأنظمة الماركسية الملحدة نفسها تحوّلت إلى أسوأ مخدّر وقمع دموي للشعوب!**',
      assumptionsAnalysis:
        'تنهار تهمة «الأفيون والوهم» عبر أربع ضربات منطقية وعلمية:\n١. **المغالطة الجينية (Genetic Fallacy):** لا يُقاس صدق أو كذب فكرةٍ بـ«هل تُريحك أم لا»! فإن كان **الألم يشتد في الغرفة فأُعطيتَ مسكناً**، أو إن كنت **تشتاق للماء في الصحراء ثم وجدتَ بئراً حقيقية**، فـ**حاجتك إلى الماء لم تصنع البئر ولم تجعلها وهماً!** بل على العكس: فطرة الإنسان التي تشتاق للعدل والخلود والمعنى **تشير إلى وجود من يشبعها حقاً!**\n٢. **سلاح يرتدّ فوراً على الملحد (اعترافات الملاحدة أنفسهم!):** اعترف الفيلسوف الملحد **توماس ناجل** (*The Last Word*) بشجاعة مذهلة قائلاً: **«أقولها بصراحة: لا أريد أن يكون الله موجوداً! لا أريد أن يكون الكون هكذا؛ لديّ تحيّز شخصي ضد وجود سلطة كونية!»** وكذلك اعترف **ألدوس هكسلي** بأنهم تبنّوا اللامعنى ليُفلتوا من قيود الأخلاق والدين! إذن إن شئنا اللعب بـ«لعبة فرويد»، فـ**الإلحاد أيضاً قد يكون «وهمَ المراهق» الذي يتمنى ألا يكون هناك أبٌ يحاسبه على تصرفاته!**\n٣. **الإسلام ليس أفيوناً يُخدّر المظلومين، بل ثورة على الطغيان!** هل «يُخدّر» الدينُ إنساناً يأمره **بإعتاق الرقاب**، و**تحريم الربا واحتكار الثروات**، و**الإنفاق من ماله الحر**، و**إقامة القسط ولو على نفسه ووالديه**، وقول النبي ﷺ: **«أَعْظَمُ الْجِهَادِ كَلِمَةُ عَدْلٍ عِنْدَ سُلْطَانٍ جَائِرٍ»**؟! بالعكس: **أسهل «أفيون» للكسالى والمُستسلمين للشهوات هو التملّص من التكاليف والمسؤولية!**\n٤. **أين الهرب النفسي في الإيمان بحساب عسير ومسؤولية كاملة؟** لو أراد الإنسان أن «يخترع ديناً مريحاً لكَسَله»، لاخترع ديناً بلا صلاة فجر في الشتاء، ولا صيام في الحر، ولا زكاة من عرق الجبين، ولا حساب على النظرة والكلمة والمال!',
      logicalAnalysis:
        'الرد الحاسم على فرويد وماركس في سطر واحد: **نعم، الإيمان يُطمئن القلب المكسور فعلاً — كما يُشفي الدواءُ الصحيح الجرحَ المؤلم!** و**كون الدواء يُريح المريض ليس دليلاً على أن الدواء وهمٌ؛ بل قد يكون أفضل دليل على أنه مطابقٌ لطبيعة الجسد!** وأما من أراد حسم **صدق الإيمان موضوعياً** فليمضِ إلى **البراهين العقلية والتاريخية والقرآنية** لا إلى التنبؤ برغبات الناس!',
      quranHadithEvidence:
        '- الإسلام كقوة تحرير اجتماعي واقتصادي للضعفاء: ﴿فَلَا اقْتَحَمَ الْعَقَبَةَ ۝ وَمَا أَدْرَاكَ مَا الْعَقَبَةُ ۝ فَكُّ رَقَبَةٍ ۝ أَوْ إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ﴾ [البلد: ١١-١٤].\n- حرب الإسلام على استغلال الفقراء بالربا: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَذَرُوا مَا بَقِيَ مِنَ الرِّبَا إِن كُنتُم مُّؤْمِنِينَ﴾ [البقرة: ٢٧٨].\n- تحدّي الظلم السياسي لا التخدير أمامه (رواه أبو داود والترمذي وصحّحه الألباني): «أَعْظَمُ الْجِهَادِ كَلِمَةُ عَدْلٍ عِنْدَ سُلْطَانٍ جَائِرٍ».',
      scientificHistoricalEvidence:
        'أظهر **د. بول فيتز (Paul Vitz)** في كتابه الأكاديمي *Faith of the Fatherless* (تحليل نفسي مثير لسير أشهر ملاحدة التاريخ كفرويد ونيتشه وماركس وراسل وفولتير وسارتر وهوبز!) أن **نسبةً لافتةً جداً منهم عانت من علاقة متأزمة أو غياب قاسٍ مع الأب!** — ومع أننا **لا نحكم على صحة الإلحاد أو بطلانه بسيرهم الشخصية** (احتراماً للمنطق وتجنباً للمغالطة الجينية!)، فإن هذا المثال يُسكت نهائياً محاولة استخدام «نظرية فرويد» سلاحاً ضد المؤمنين!',
      counterObjections:
        'قد يقول قائل: «لكن بعض الوعاظ أو الحكام استغلّوا الدين فعلاً لتخدير الناس وإسكاتهم عن المطالبة بحقوقهم!»\nوالجواب: **نعم، هذا تزويرٌ بشري للدين حاربه القرآن والعلماء الصادقون!** تماماً كما استغلّ بعض الساسة «العلم» لتبرير العنصرية أو «الوطنية» لإشعال الحروب! ومكافحة التزوير لا تكون بهدم الأصل، بل بـ**إحياء قيم العدل والحرية والمسؤولية التي جاء بها الأصل ذاته**.',
      conclusion:
        'ليست تهمتا «الأفيون» و«الأب الخيالي» برهاناً منطقياً، بل **مغالطة نفسية مزدوجة ترتدّ على الإلحاد نفسه**؛ فالإسلام **يُداوي القلب بالطمأنينة ويبعث الهمة في الجوارح لإسقاط الظلم وإحقاق العدل**.',
    },
    references: [
      {
        id: 'ref-op-1',
        title: 'Faith of the Fatherless: The Psychology of Atheism',
        author: 'Paul C. Vitz',
        work: 'علم النفس المعاصر وفلسفة الدين',
        details: 'تحليل أكاديمي يقلب فرضية فرويد ويكشف كيف تنطبق نظرية الأزمة النفسية كثيراً على رواد الإلحاد الحديث.',
        kind: 'secondary',
      },
      {
        id: 'ref-op-2',
        title: 'The Last Word',
        author: 'Thomas Nagel',
        work: 'الفلسفة التحليلية الحديثة',
        details: 'اعتراف شهير وصريح لفيلسوف ملحد برغبته الشخصية والعاطفية في عدم وجود إله!',
        kind: 'secondary',
      },
      {
        id: 'ref-op-3',
        title: 'العدالة الاجتماعية في الإسلام / مقاصد الشريعة',
        author: 'الإمام الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'الفكر والمقاصد الإسلامية',
        details: 'إبراز الدور الإصلاحي والتحرري لتشريعات الزكاة وتحرير الرقاب وتحريم الربا وإقامة القسط.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['crisis-of-meaning-nihilism-and-modern-anxiety', 'sharia-maqasid-vs-modern-human-rights', 'reason-vs-revelation-harmony-islam'],
    argumentTree: {
      id: 'op-root',
      label: 'شبهة «الأفيون والوهم النفسي»',
      role: 'claim',
      summary: 'هل الإيمان مجرد تعزية للضعفاء ومخدّر للشعوب؟',
      epistemicTag: 'philosophical_argument',
      details: 'تفكيك المغالطة الجينية وقلب حجة فرويد وماركس.',
      children: [
        {
          id: 'op-r1',
          label: 'المغالطة الجينية وارتداد الحجة',
          role: 'response',
          summary: 'الراحة النفسية لا تُبطل الحقيقة، والإلحاد قد يكون أمنيةً للهروب من الحساب.',
          epistemicTag: 'philosophical_argument',
          details: 'اعترافات توماس ناجل وألدوس هكسلي ودراسة بول فيتز.',
        },
        {
          id: 'op-r2',
          label: 'الطاقة التحررية والعدل في الإسلام',
          role: 'response',
          summary: 'البلد: ١١-١٤ وتحريم الربا وقول الحق أمام السلطان الجائر.',
          epistemicTag: 'established_fact',
          details: 'ونقيض الاستسلام والانشغال عن المظالم.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-op-1',
        claim: 'القول إن الدين مجرّد مخدّر اجتماعي ووهم نفسي لتسكين خوف الضعفاء',
        supportingEvidence: ['لجوء بعض الناس في الشدائد إلى الإيمان طلباً للسكينة والصبر'],
        counterArguments: ['المغالطة الجينية (الراحة النفسية لا تدل على الكذب أبداً)', 'اعتراف ملاحدة كبار (ناجل، هكسلي) برغبتهم الهروبية في غياب الإله والحساب', 'الأوامر الإسلامية الصريحة بتحرير العبيد ومحاربة الربا والظلم السياسي', 'سقوط التطبيقات الماركسية الملحدة نفسها في الاستبداد والقمع الدموي'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'الحسم يكون بفحص الأدلة الموضوعية، لا بالتحليل النفسي التخميني لخصومك.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'op-n1', label: 'أفيون ووهم نفسي', type: 'doubt', summary: 'دعوى ماركس وفرويد.', x: 50, y: 18 },
        { id: 'op-n2', label: 'مغالطة جينية', type: 'response', summary: 'الراحة ≠ الكذب.', x: 20, y: 48 },
        { id: 'op-n3', label: 'كلمة عدل أمام ظالم', type: 'source', summary: 'البلد: ١١-١٤ والعدل الاجتماعي.', x: 80, y: 48 },
        { id: 'op-n4', label: 'بول فيتز', type: 'scholar', summary: 'Faith of the Fatherless.', x: 34, y: 78 },
        { id: 'op-n5', label: 'توماس ناجل', type: 'scholar', summary: 'اعتراف التحيز ضد الإله.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'op-n1', to: 'op-n2', relation: 'يُسقطه' },
        { from: 'op-n1', to: 'op-n3', relation: 'يكذّبه' },
        { from: 'op-n2', to: 'op-n4', relation: 'قلبه' },
        { from: 'op-n2', to: 'op-n5', relation: 'أكّده' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'absolute-freedom-vs-responsible-liberty-islam',
    slug: 'absolute-freedom-vs-responsible-liberty-islam',
    title: 'الحرية المطلقة وشبهة «تقييد الدين للشهوات»: هل يتحرّر الإنسان بالانفلات أم بضوابط الفطرة؟',
    subtitle: 'الفرق بين «العبودية للهوى» و«الحرية الأخلاقية العليا» عند أشعيا برلين وابن تيمية',
    topicId: 'contemporary-secularism',
    difficulty: 'مبتدئ',
    readingTimeMinutes: 10,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الشبهات المعاصرة والعلمانية',
    summary:
      'يفكّك المقال الشعار الشبابي الذائع اليوم: «الدين يقمع حريتي ويتدخل في جسدي ورغباتي!». يكشف البحث الوهم الكامن في مفهوم «الحرية المطلقة»، مستعيناً بتمييز الفيلسوف أشعيا برلين بين الحرية السلبية والإيجابية، وبصياغة ابن تيمية الفريدة لحرية القلب من عبودية المخلوق والشهوة؛ موضحاً كيف تُسلم «الحرية المنفلتة» الإنسانَ لقيود الإدمان وخوارزميات الاستهلاك والندم.',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'وهم «الحرية المطلقة» في كل مجتمع بشري',
        category: 'established_fact',
        statement: 'لا توجد دولة على وجه الأرض تُبيح الحرية المطلقة بلا قيود (الضرائب، إشارات المرور، حظر المخدرات الثقيلة، منع إيذاء النفس والغير)؛ فالنزاع دائماً حول «من يضع القيد وما حكمته؟»!',
      },
      {
        label: 'عبودية الهوى هي أخطر أشكال الاستعباد الحديث',
        category: 'philosophical_argument',
        statement: 'الإنسان الذي يعجز عن قول «لا» لشهوته أو إدمانه الرقمي أو ضغط الإعلانات ليس إنساناً حراً، بل عبداً يُساق بسلاسل داخلية خفية!',
      },
    ],
    sections: {
      introduction:
        'يظن الكثيرون أن «أكبر خصم لحرية الإنسان» هو **الوحي والأحكام الشرعية**! وأنك لا تصير **«إنساناً حراً حقيقياً»** إلا يوم تتخلّص من الحلال والحرام وتفعل **«كل ما يمليه عليك مزاجك الآن!»** — غير أن الحقيقة الصادمة التي تشهد بها عيادات الإدمان والصحة النفسية وحكماء الفلسفة هي أن **من يعطي «لشهوته كل ما تطلبه» لا يتحرّر، بل يتنازل عن عرش عقله ليصير عبداً لها!**',
      disputePoint:
        'هل تتحقّق **الحرية الإنسانية الحقيقية** بـ**تحطيم كل قيد أخلاقي وإطلاق العنان لكل رغبة**، أم بـ**السيطرة الواعية على النفس داخل حدود تحمي الجسد والعقل والكرامة والأسرة**؟',
      strongestObjection:
        'يقول المعترض: «الإنسان بالغ عاقل ومسؤول عن أخطائه؛ فلماذا يمنعه الدين من تجريب ما يريد من متع ما دام يتحمّل النتيجة بنفسه؟»',
      historicalBackground:
        'فرّق الفيلسوف البريطاني الليبرالي **أشعيا برلين (Isaiah Berlin)** في مقالته الكلاسيكية *Two Concepts of Liberty* بين **«الحرية السلبية»** (غياب المنع الخارجي فحسب) و**«الحرية الإيجابية»** (قدرة الإنسان فعلاً على قيادة نفسه والتحكم في دوافعه لبلوغ الأفضل!). وقد سبقه **شيخ الإسلام ابن تيمية** بسبعة قرون إلى العبارة الفلسفية الخالدة: **«العبد ما دام لم يأسره هواه، فهو حرّ طليق؛ والقلب كلما اشتدت عبوديته لله تحرّر من عبودية المخلوقين والشهوات!»**',
      assumptionsAnalysis:
        'تتضح حقيقة الحرية الشرعية عبر ثلاث مقارنات يومية بسيطة:\n١. **حرية سائق السيارة وحرية القطار:** هل تجعل **إشارات المرور وقواعد الطريق** السائقَ «عبداً مقموعاً» أم تحفظ **حياته وحياة أبنائه من الموت الفوري**؟ وهل **قضبان الحديد** تحت القطار تُقيّد حريته أم هي السبب الوحيد الذي يجعله **يسير بسرعة ٣٠٠ كم/ساعة دون أن ينقلب**؟ وكذلك **الحلال والحرام**؛ ليست زنزانة، بل **حواجز أمان تحمي الإنسان من الدمار النفسي والجسدي والأسري!**\n٢. **العبودية الخفية خلف «الحرية الاستهلاكية»:** تظن أنك حرٌ لأنك تتصفح ما تشاء وتشتري ما تشاء؛ بينما تنفق **شركات التكنولوجيا والإعلانات مئات المليارات** في هندسة **خوارزميات تُدمن عليها أعصابك** وتصنع لك **رغبات وهمية لم تكن في ذهنك**! فكل من رفض أن يخضع **لخالق حكيم يريد به اليسر والخير**، سقط لا محالةً في عبودية **«صنّاع الشهوات ومُلاك الأسواق»**!\n٣. **نسبة المباحات الهائلة إلى المحرمات المحدودة في الإسلام:** قاعدة الشريعة الذهبية: **«الأصل في الأشياء الإباحة!»** المحرّمات في الإسلام **قليلة ومعدودة ومعلّلة بحفظ الضرر** (الربا، الخمر والمخدرات، الزنا والانحلال الذي يدمّر الأسرة، الغش، الظلم، القتل)، بينما **دائرة المباحات والمتع النظيفة شاسعة واسعة بلا حدود**!',
      logicalAnalysis:
        'سؤال واحد يفرّق بين **العبودية والحرية الحقيقية**:\nإذا أردتَ أن **تترك عادةً مضرةً** أو **شهوةً مدمّرةً**، فـ**من الذي يحكمك: عقلك وإرادتك، أم شهوتك؟** فمن يملك **إرادة الامتناع** هو **الحرّ الحقيقي**؛ ومن يزعم الحرية وهو **عاجزٌ عن مقاومة هاتفه أو سيجارته أو نزوته**، فحريته مجرد لافتة مزيّفة فوق قيود ثقيلة!',
      quranHadithEvidence:
        '- التحذير القرآني البليغ من استعباد الهوى للنفس: ﴿أَرَأَيْتَ مَنِ اتَّخَذَ إِلَٰهَهُ هَوَاهُ﴾ [الفرقان: ٤٣]، و﴿أَفَرَأَيْتَ مَنِ اتَّخَذَ إِلَٰهَهُ هَوَاهُ وَأَضَلَّهُ اللَّهُ عَلَىٰ عِلْمٍ﴾ [الجاثية: ٢٣].\n- بيان أن مقصد التشريع هو التيسير وحفظ الإنسان لا تعذيبه: ﴿يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ﴾ [البقرة: ١٨٥]، و﴿يُرِيدُ اللَّهُ أَن يُخَفِّفَ عَنكُمْ ۚ وَخُلِقَ الْإِنسَانُ ضَعِيفًا﴾ [النساء: ٢٨].\n- وفي صحيح مسلم: «حُفَّتِ الْجَنَّةُ بِالْمَكَارِهِ، وَحُفَّتِ النَّارُ بِالشَّهَوَاتِ» — تصويرٌ واقعي عميق لطريق البناء الصعب مقابل الانزلاق السهل.',
      scientificHistoricalEvidence:
        'تحذّر أبحاث **الدوبامين والإدمان السلوكي** المعاصرة (مثل كتاب *Dopamine Nation* للطبيبة النفسية **د. آنا ليمبكي** بجامعة ستانفورد!) من أن **ملاحقة اللذة المطلقة بلا حدود ولا صبر** تُتلف توازن الدماغ وتغرق الإنسان في **الاكتئاب والقلق والخواء**؛ مؤكدةً أن **ضبط النفس والتأجيل والحدود الأخلاقية** هي **السر البيولوجي والنفسي للسكينة والحرية والسعادة الحقيقية!**',
      counterObjections:
        'قد يقول قائل: «لكنني أشعر أحياناً أن التكاليف الدينية ثقيلة عليّ!»\nوالجواب بكل صدق ومحبة: **نعم، كما يشعر الرياضي بثقل التمرين في أول أيامه، وكما يشعر الطالب بثقل المذاكرة!** فـ**الأمور العظيمة** (اللياقة، العلم، الأسرة السعيدة، نقاء القلب) لا تُنال إلا بـ**انضباط شجاع**؛ لكن ثمرة هذا الانضباط هي **خفّة الروح وحرية الضمير وطمأنينة البيت** التي يفقدها المنفلت تماماً.',
      conclusion:
        'لا توجد حرية مطلقة في أي مكان في الأرض؛ إنما الخيار الحقيقي بين **حدود حكيمة يضعها الخالق لصون عقلك وكرامتك وأسرتك**، وبين **سلاسل خفية يضعها الهوى وتجّار الاستهلاك فتجعلك عبداً لشهواتك**.',
    },
    references: [
      {
        id: 'ref-fr-1',
        title: 'العبودية (مبحث حرية القلب من أسر المخلوقين والهوى)',
        author: 'شيخ الإسلام ابن تيمية (ت ٧٢٨هـ)',
        work: 'الفكر الإسلامي والتزكية',
        details: 'رسالة كلاسيكية مذهلة تثبت أن أسمى حرية بشرية تتحقق بعبودية الله وحده وتحرّر القلب من أسر الهوى.',
        kind: 'primary',
      },
      {
        id: 'ref-fr-2',
        title: 'Dopamine Nation: Finding Balance in the Age of Indulgence',
        author: 'Dr. Anna Lembke',
        work: 'علم الأعصاب وطب الإدمان (جامعة ستانفورد)',
        details: 'إثبات علمي حديث أن الانغماس اللامحدود في الشهوات يدمّر نظام المتعة في الدماغ ويولد القلق والاكتئاب.',
        kind: 'secondary',
      },
      {
        id: 'ref-fr-3',
        title: 'Two Concepts of Liberty',
        author: 'Isaiah Berlin',
        work: 'الفلسفة السياسية المعاصرة',
        details: 'التمييز الفلسفي المرجعي بين غياب المنع الخارجي وبين السيادة الفعلية للإنسان على ذاته وإرادته.',
        kind: 'secondary',
      },
    ],
    relatedArticleIds: ['crisis-of-meaning-nihilism-and-modern-anxiety', 'moral-relativism-and-cultural-consent-critique', 'sharia-maqasid-vs-modern-human-rights'],
    argumentTree: {
      id: 'fr-root',
      label: 'الحرية المطلقة vs ضوابط الفطرة',
      role: 'claim',
      summary: 'هل تقمع الشريعة حرية الإنسان أم تحرّره من الهوى؟',
      epistemicTag: 'philosophical_argument',
      details: 'تمييز الحرية السلبية والإيجابية وأبحاث الدوبامين.',
      children: [
        {
          id: 'fr-r1',
          label: 'قضبان الحماية لا زنزانة القمع',
          role: 'response',
          summary: 'لا حرية مطلقة في أي دولة، والأصل في الإسلام الإباحة الواسعة.',
          epistemicTag: 'established_fact',
          details: 'حواجز الأمان تصون العقل والأسرة والجسد (النساء: ٢٨).',
        },
        {
          id: 'fr-r2',
          label: 'الانفلات يولّد عبودية الإدمان',
          role: 'response',
          summary: 'أبحاث جامعة ستانفورد تؤكد أثر الضبط في توازن الدماغ والسكينة.',
          epistemicTag: 'established_fact',
          details: 'آنا ليمبكي وابن تيمية وأشعيا برلين.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-fr-1',
        claim: 'القول إن التحرّر من كل ضابط ديني هو الطريق الوحيد لسعادة الإنسان وحريته',
        supportingEvidence: ['شعور نفسي مؤقت بالراحة عند غياب المساءلة الأخلاقية لحظة الشهوة'],
        counterArguments: ['استحالة الحرية المطلقة عملياً في أي مجتمع أو قانون مدني', 'أبحاث طب الأعصاب (آنا ليمبكي - ستانفورد) حول تدمير الانفلات لنظام الدوبامين', 'هندسة الشركات الرقمية والاستهلاكية لرغبات الإنسان وتحويله لمدمن مساق', 'سعة دائرة المباحات في الإسلام وتقييد المحرمات بضرر محدّد (النساء: ٢٨)'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'راجح عقلاً ونقلاً',
        epistemicNote: 'الحرّ الحق هو من يملك زمام إرادته، لا من يسوقه هواه حيثما أراد.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'fr-n1', label: 'الحرية المطلقة', type: 'doubt', summary: 'اتهام الدين بتقييد الشهوات.', x: 50, y: 18 },
        { id: 'fr-n2', label: 'فخ الدوبامين والهوى', type: 'response', summary: 'الفرقان: ٤٣ وطب الإدمان.', x: 20, y: 48 },
        { id: 'fr-n3', label: 'حرية القلب بالتوحيد', type: 'source', summary: 'الأصل في الأشياء الإباحة.', x: 80, y: 48 },
        { id: 'fr-n4', label: 'آنا ليمبكي', type: 'scholar', summary: 'جامعة ستانفورد.', x: 34, y: 78 },
        { id: 'fr-n5', label: 'ابن تيمية', type: 'scholar', summary: 'رسالة العبودية.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'fr-n1', to: 'fr-n2', relation: 'يفضي إلى' },
        { from: 'fr-n1', to: 'fr-n3', relation: 'يصحّحه' },
        { from: 'fr-n2', to: 'fr-n4', relation: 'أثبته' },
        { from: 'fr-n3', to: 'fr-n5', relation: 'أصّله' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
  {
    id: 'liquid-modernity-and-timeless-islam',
    slug: 'liquid-modernity-and-timeless-islam',
    title: 'الإسلام في عصر «الحداثة السائلة»: هل صار الدين «تراثاً قديماً» لا يصلح للقرن الحادي والعشرين؟',
    subtitle: 'تفنيد مغالطة «التعصب للزمن الحاضر»، وتوازن الثوابت والمتغيرات، ونقد الحداثة عند باومان وحلاق',
    topicId: 'contemporary-secularism',
    difficulty: 'متقدم',
    readingTimeMinutes: 12,
    status: 'published',
    authorUid: 'editorial-board',
    authorName: 'هيئة تحرير شُبُهات — قسم الشبهات المعاصرة والعلمانية',
    summary:
      'يناقش المقال الشبهة المتجددة على ألسنة المبهورين بالتقنية: «كيف نحكم حياتنا بنصٍ نزل قبل ١٤٠٠ عام في الصحراء؟ ألم تتجاوز الحداثة الدين؟». يكشف البحث سقوط «مغالطة الاحتكام للجِدة والتقويم» (Chronological Snobbery)، ويستعرض نقد كبار علماء الاجتماع مثل زيجمونت باومان («الحداثة السائلة») ووائل حلاق، مبيّناً كيف يصنع الإسلام معادلة عبقرية بين «ثوابت القيم الخالدة» و«مرونة الاجتهاد في أدوات العصر».',
    isFeatured: false,
    epistemicHighlights: [
      {
        label: 'مغالطة «التقويم والزمن» (Chronological Snobbery)',
        category: 'philosophical_argument',
        statement: 'كون فكرة قديمةً لا يجعلها خاطئةً أبداً (فمبرهنة فيثاغورس والعدل والصدق أقدم من الإسلام!)، وكون فكرة حديثةً لا يجعلها صواباً (فالشيوعية والنازية أفكار حديثة!).',
      },
      {
        label: 'أعظم دليل على راهنية الإسلام: الثوابت مع المتغيرات',
        category: 'established_fact',
        statement: 'لا يمنع الإسلام أي تطور تقني أو إداري أو طبي أو اقتصادي عادل؛ بل يضبطه بقيم ثابتة من العدل والصدق وحفظ الأسرة والكرامة لا تتبدّل بتبدّل الأزياء والتقويم.',
      },
    ],
    sections: {
      introduction:
        'في عصر الذكاء الاصطناعي والمركبات الفضائية، تتردّد نبرة استعلائية سريعة: **«يا أخي نحن في عام ٢٠٢٦! كيف تطلب مني أن أعيش بتعاليم تعود إلى قبل أربعة عشر قرناً؟»**. وهنا يتوقف العقل النقدي ليطرح سؤالاً هادئاً وبسيطاً: **وهل «الصدق» أو «العدل» أو «برّ الأم» أو «نظرية فيثاغورس» أو «كرامة الإنسان» تنتهي صلاحيتها بانتهاء صلاحية هاتفك القديم؟!**',
      disputePoint:
        'هل **مُضيّ القرون وتقدّم التكنولوجيا** يُبطل **صلاحية الرسالة الإسلامية للعصر الحديث**، أم إن **الحقيقة الأخلاقية والروحية لا تشيخ بالزمن** وإنما تتبدّل **الأدوات والوسائل التقنية فقط**؟',
      strongestObjection:
        'يقول المعترض: «الإنسان المعاصر يواجه تعقيدات مالية وطبية ورقمية واجتماعية لم توجد في الجزيرة العربية قديماً؛ ولذلك يحتاج إلى تشريعات مرنة بالكامل تصنعها عقول اليوم لا نصوص الماضي!»',
      historicalBackground:
        'شخّص عالم الاجتماع البولندي الشهير **زيجمونت باومان (Zygmunt Bauman)** أزمة عصرنا بمصطلح ذائع هو **«الحداثة السائلة» (Liquid Modernity)**؛ إذ تذوب فيه كل الروابط الثابتة (الأسرة، الهوية، الصداقة، المعنى، الأخلاق) في سوق استهلاكية سريعة تقلق الإنسان وتُفقده جذوره! كما أبدع أستاذ القانون بجامعة كولومبيا **وائل حلاق** في *الدولة المستحيلة (The Impossible State)* مقارناً بين **الدولة الحديثة المتمركزة حول القوة والمال** وبين **النموذج الأخلاقي الإسلامي** الذي يُخضع السياسة والاقتصاد معاً لميزان العدل والأمانة.',
      assumptionsAnalysis:
        'تنهار شبهة «انتهاء صلاحية الإسلام» عبر ثلاث حقائق بديهية:\n١. **مغالطة «التعصب للزمن الحاضر» (Chronological Snobbery):** الخلط بين **«التكنولوجيا»** و**«الإنسان»** خطأ فادح! نعم، نستخدم **أحدث الهواتف والطائرات والأدوية**؛ لكن **طبيعة الإنسان من الداخل لم تتغير حرفياً!** ما زال الإنسان يولد ضعيفاً، ويفرح بالعدل، ويتألم من الخيانة، ويغار، ويطمع، ويبكي عند فقد أمه، ويخاف من الموت، ويبحث عن معنى حياته! فالنص الذي خاطب **قلب الإنسان وفطرته** صالح لكل زمانٍ وُجد فيه إنسان!\n٢. **عبقرية «الثوابت والمتغيرات» في الفقه الإسلامي:** لم يأتِ الإسلام بكتالوج لمحركات السيارات ولا لإصدارات الحاسوب؛ بل قال النبي ﷺ بوضوح مدهش: **«أَنْتُمْ أَعْلَمُ بِأَمْرِ دُنْيَاكُمْ»** (صحيح مسلم)! فالثابت في الإسلام هو **مقاصد العدل والتوحيد والأمانة وحرمة الدم والعرض والمال وتكريم الإنسان**؛ وأما **الأدوات والعقود والتقنيات والنظم الإدارية** فهي **مفتوحةٌ للاجتهاد المتجدّد في كل عصر** (ولذلك تعالج المجامع الفقهية اليوم التمويل الأخلاقي والذكاء الاصطناعي والهندسة الوراثية وحماية البيانات انطلاقاً من الأصول الكلية ذاتها!).\n٣. **التاريخ يكذّب دعوى الجمود؛ ومستقبل الديموغرافيا يشهد للراهنية!** لو كان الإسلام «تراثاً صحراوياً جامداً»، لما احتضنته **حضارات عريقة متباينة من الأندلس إلى الصين وإندونيسيا وأفريقيا وأوروبا المعاصرة**! وأكثر من ذلك: إن **الدراسات الديموغرافية العالمية (مثل مركز Pew Research)** توثّق أن الإسلام اليوم هو **الأسرع نمواً وانتشاراً عالمياً** حتى بين شباب ومثقفين يبحثون عن مرساة روحية وأسرية صلبة وسط **فوضى الحداثة السائلة**!',
      logicalAnalysis:
        'في سباق العواصف والأمواج العاتية، **هل يرمي الربّان المرساة لأنها «مصنوعة منذ زمن»، أم يشتدّ تمسّكه بها لأنها الوحيدة التي تمنع السفينة من الغرق؟** تلك بالضبط وظيفة الإسلام اليوم: **أجنحة مرنة تحلّق بها في علوم القرن الحادي والعشرين، مع مرساة قيمية ثابتة تحفظ أسرتك وعقلك وهويتك من التذويب والضياع!**',
      quranHadithEvidence:
        '- شهادة القرآن باكتمال المبادئ الكلية الصالحة لكل عصر: ﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا﴾ [المائدة: ٣].\n- تجدّد آيات الله في الآفاق والأنفس عبر كل جيل وعلم: ﴿سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ﴾ [فصلت: ٥٣].\n- تيسير الرسالة للناس جميعاً: ﴿وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ﴾ [القمر: ١٧].\n- قاعدة الابتكار الدنيوي المشروع (صحيح مسلم): «أَنْتُمْ أَعْلَمُ بِأَمْرِ دُنْيَاكُمْ».',
      scientificHistoricalEvidence:
        'فصّل **زيجمونت باومان** (*Liquid Modernity*) كيف حوّلت الحداثة المنفلتة **العلاقات الإنسانية والهويات إلى سلع مؤقتة قابلة للاستبدال**؛ وفي المقابل يبيّن **وائل حلاق** (*The Impossible State*, جامعة كولومبيا) أن الأزمة الأخلاقية والبيئية للدولة الحديثة تُثبت الحاجة الملحة إلى **إعادة وصل القانون بالأخلاق والمتعالي** — وهو الجوهر الذي حافظ عليه الإسلام قروناً طويلة.',
      counterObjections:
        'قد يقول قائل: «لكنني أرى في الواقع الإسلامي اليوم تأخراً تقنياً واقتصادياً مقارنةً بالغرب!»\nوالجواب الصريح: **التفوق التقني والاقتصادي سُنّة كونية تخضع للأخذ بأسباب التعليم والعدل ومكافحة الفساد**! وقد تخلّف المسلمون حين **تخلّوا عن العمل بأسباب القوة والعلم والحكم الرشيد التي أمرهم بها دينهم** — والدليل أن **دولاً شرقية كاليابان وسنغافورة وكوريا الجنوبية** نهضت في عقود قليلة مع **التمسك بهويتها الثقافية** دون أن تحارب تاريخها أو تقيم صراعاً مع ماضيها!',
      conclusion:
        'الحقائق الكبرى والعدل والفطرة لا تحمل «تاريخ انتهاء صلاحية»؛ بل إن **عالم الحداثة السائلة اليوم أشدّ حاجةً من أي وقت مضى إلى رسوخ القيم الإسلامية ومرونة اجتهادها الحضاري** لبناء إنسان متوازن يمتلك أدوات العصر دون أن يفقد روحه.',
    },
    references: [
      {
        id: 'ref-lm-1',
        title: 'Liquid Modernity',
        author: 'Zygmunt Bauman',
        work: 'علم الاجتماع المعاصر ونقد الحداثة',
        details: 'تشخيص علمي لامع لسيولة القيم والهويات والعلاقات الأسرية وتآكل الانتماء في العصر الحديث.',
        kind: 'secondary',
      },
      {
        id: 'ref-lm-2',
        title: 'The Impossible State: Islam, Politics, and Modernity’s Moral Predicament',
        author: 'Wael B. Hallaq',
        work: 'القانون المقارن والفلسفة السياسية (جامعة كولومبيا)',
        details: 'مقارنة أكاديمية عميقة بين الأزمة الأخلاقية للدولة الحديثة وبين المنظومة القيمية للشريعة الإسلامية.',
        kind: 'secondary',
      },
      {
        id: 'ref-lm-3',
        title: 'مقاصد الشريعة الإسلامية (فصل الثبات والمرونة)',
        author: 'الإمام الطاهر بن عاشور (ت ١٣٩٣هـ)',
        work: 'أصول الفقه ومقاصد الشريعة',
        details: 'تأصيل قدرة الشريعة على استيعاب كل مستجدات العصر عبر الكليات والمقاصد الثابتة والاجتهاد المنضبط.',
        kind: 'primary',
      },
    ],
    relatedArticleIds: ['neutral-vs-exclusionary-secularism-islam', 'crisis-of-meaning-nihilism-and-modern-anxiety', 'sharia-maqasid-vs-modern-human-rights'],
    argumentTree: {
      id: 'lm-root',
      label: 'صلاحية الإسلام في العصر الحديث',
      role: 'claim',
      summary: 'هل صار الإسلام نصاً قديماً تجاوزته الحداثة والتقنية؟',
      epistemicTag: 'established_fact',
      details: 'نقد مغالطة التقويم ومقارنة الحداثة السائلة بثوابت الشريعة ومرونتها.',
      children: [
        {
          id: 'lm-r1',
          label: 'مغالطة «القديم خطأ والجديد صواب»',
          role: 'response',
          summary: 'طبيعة الإنسان من الداخل وحقائق العدل لا تشيخ بالتقويم.',
          epistemicTag: 'philosophical_argument',
          details: 'الخلط بين تغيّر الأدوات التقنية وبين ثبات الفطرة والقيم.',
        },
        {
          id: 'lm-r2',
          label: 'ثوابت القيم + مرونة الاجتهاد',
          role: 'response',
          summary: '«أنتم أعلم بأمر دنياكم» واستيعاب كل مستجدات القرن ٢١.',
          epistemicTag: 'established_fact',
          details: 'تشخيص باومان (الحداثة السائلة) ووائل حلاق والطاهر بن عاشور.',
        },
      ],
    },
    evidenceScale: [
      {
        id: 'ev-lm-1',
        claim: 'القول إن قِدم النصوص الإسلامية يجعلها غير صالحة لقيادة الإنسان في القرن الحادي والعشرين',
        supportingEvidence: ['التطور التكنولوجي الهائل وظهور قضايا رقمية واقتصادية وطبية مستجدة'],
        counterArguments: ['سقوط مغالطة «التعصب للزمن الحاضر» (الصدق والعدل والرياضيات أقدم من الإسلام)', 'ثبات الطبيعة النفسية والأخلاقية والروحية للإنسان عبر كل العصور', 'قاعدة الثوابت والمتغيرات («أنتم أعلم بأمر دنياكم») والمجامع الفقهية المعاصرة', 'أزمة الحداثة السائلة (باومان) والنمو الديموغرافي العالمي للإسلام (Pew Research)'],
        sourceQuality: 'عالية التوثيق',
        certaintyDegree: 'قطعي الثبوت',
        epistemicNote: 'التأخر التقني يعالَج بالتعليم والحكم الرشيد، لا بالتخلي عن المرساة الأخلاقية والهوية.',
      },
    ],
    knowledgeGraph: {
      nodes: [
        { id: 'lm-n1', label: 'دعوى «التراث القديم»', type: 'doubt', summary: 'تجاوز الحداثة للنص الديني.', x: 50, y: 18 },
        { id: 'lm-n2', label: 'مغالطة التقويم', type: 'response', summary: 'العدل والفطرة لا يشيخان.', x: 20, y: 48 },
        { id: 'lm-n3', label: 'الثوابت والمتغيرات', type: 'source', summary: 'أنتم أعلم بأمر دنياكم.', x: 80, y: 48 },
        { id: 'lm-n4', label: 'زيجمونت باومان', type: 'scholar', summary: 'Liquid Modernity.', x: 34, y: 78 },
        { id: 'lm-n5', label: 'وائل حلاق', type: 'scholar', summary: 'جامعة كولومبيا.', x: 66, y: 78 },
      ],
      edges: [
        { from: 'lm-n1', to: 'lm-n2', relation: 'يهدمه' },
        { from: 'lm-n1', to: 'lm-n3', relation: 'يردّه' },
        { from: 'lm-n2', to: 'lm-n4', relation: 'يعضده' },
        { from: 'lm-n3', to: 'lm-n5', relation: 'أيّده' },
      ],
    },
    version: 1,
    updatedAtLabel: '١٨ جمادى الآخرة ١٤٤٨',
  },
];
