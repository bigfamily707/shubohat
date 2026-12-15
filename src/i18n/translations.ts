import type { EpistemicCategory, LanguageCode } from '../types/shubuhat';

export const UI_STRINGS: Record<
  LanguageCode,
  {
    brandName: string;
    brandLatin: string;
    tagline: string;
    secondarySlogan: string;
    nav: {
      encyclopedia: string;
      explorer: string;
      comparative: string;
      journey: string;
      assistant: string;
      askBtn: string;
    };
    utility: {
      scienceHub: string;
      library: string;
      askCenter: string;
      adminStudio: string;
      mySpace: string;
      signIn: string;
      signOut: string;
      lightMode: string;
      darkMode: string;
    };
    hero: {
      headline: string;
      support: string;
      primaryCta: string;
      secondaryCta: string;
      caption: string;
    };
    search: {
      title: string;
      placeholder: string;
      button: string;
      aiInsightPrefix: string;
      allTopics: string;
      allDifficulties: string;
    };
    sections: {
      topicsTitle: string;
      topicsSubtitle: string;
      discussedTitle: string;
      evidenceWeekTitle: string;
      pathsTitle: string;
      latestTitle: string;
      askBannerTitle: string;
      askBannerSupport: string;
      askBannerCta: string;
    };
    common: {
      readMore: string;
      minutesRead: string;
      sourcesLabel: string;
      primarySource: string;
      secondarySource: string;
      backHome: string;
      bookmark: string;
      bookmarked: string;
      printArticle: string;
      shareArticle: string;
      copiedLink: string;
    };
  }
> = {
  ar: {
    brandName: 'شُبُهات',
    brandLatin: 'SHUBUHAT',
    tagline: 'حين يلتقي السؤال بالبرهان.',
    secondarySlogan: 'اسأل بجرأة، وابحث بإنصاف، واطمئن بالدليل.',
    nav: {
      encyclopedia: 'الموسوعة',
      explorer: 'مستكشف الحجج',
      comparative: 'مقارنة الأديان',
      journey: 'رحلة السؤال',
      assistant: 'مُحاور شُبُهات',
      askBtn: 'اطرح سؤالاً',
    },
    utility: {
      scienceHub: 'العلم والفلسفة',
      library: 'مكتبة المصادر',
      askCenter: 'صندوق الأسئلة',
      adminStudio: 'بوابة التحرير',
      mySpace: 'مساحتي البحثية',
      signIn: 'تسجيل الدخول',
      signOut: 'خروج',
      lightMode: 'الوضع النهاري',
      darkMode: 'الوضع الليلي',
    },
    hero: {
      headline: 'لأن السؤال ليس مشكلة... بل بداية الطريق.',
      support:
        'هنا لا نطلب منك أن تتوقف عن السؤال، بل أن تمنح أسئلتك حقها من البحث، وأن تزن الأفكار بميزان العقل والدليل.',
      primaryCta: 'ابدأ رحلة البحث',
      secondaryCta: 'استكشف المكتبة المعرفية',
      caption: 'انتقال البصيرة من تشتّت التساؤلات إلى اتساق البرهان.',
    },
    search: {
      title: 'ما السؤال الذي تبحث عن إجابته؟',
      placeholder: 'اكتب شبهتك أو اعتراضك أو السؤال الذي يشغلك...',
      button: 'ابحث بالدليل',
      aiInsightPrefix: 'توجيه البحث الدلالي:',
      allTopics: 'جميع المحاور',
      allDifficulties: 'كل المستويات',
    },
    sections: {
      topicsTitle: 'استكشف بحسب المحور الفكري',
      topicsSubtitle: 'أربعة عشر محوراً بحثياً منظماً تجمع بين التأصيل الشرعي والتحليل الفلسفي والتاريخي.',
      discussedTitle: 'أكثر الأسئلة تداولاً وبحثاً',
      evidenceWeekTitle: 'برهان الأسبوع',
      pathsTitle: 'مسارات التعلّم الممنهجة',
      latestTitle: 'أحدث الأبحاث والدراسات المحكّمة',
      askBannerTitle: 'لديك سؤال لم تجد له جواباً؟',
      askBannerSupport:
        'اطرح تساؤلك بصراحة تامة — باسمك أو بهوية مجهولة، علناً أو في مراسلة خاصة مع هيئة التحرير البحثية.',
      askBannerCta: 'أرسل سؤالك لهيئة البحث',
    },
    common: {
      readMore: 'اقرأ الدراسة الكاملة',
      minutesRead: 'دقائق قراءة',
      sourcesLabel: 'مصدر موثّق',
      primarySource: 'مصدر أصلي أولي',
      secondarySource: 'دراسة تحليلية ثانوية',
      backHome: 'العودة للرئيسية',
      bookmark: 'حفظ في مكتبتي',
      bookmarked: 'محفوظ في مكتبتي',
      printArticle: 'نسخة للطباعة',
      shareArticle: 'نسخ رابط البحث',
      copiedLink: 'تم نسخ الرابط',
    },
  },
  en: {
    brandName: 'SHUBUHAT',
    brandLatin: 'شُبُهات',
    tagline: 'Where Question Meets Proof.',
    secondarySlogan: 'Ask boldly, examine fairly, and find clarity through evidence.',
    nav: {
      encyclopedia: 'Encyclopedia',
      explorer: 'Argument Explorer',
      comparative: 'Comparative',
      journey: 'Question Journey',
      assistant: 'AI Dialogue',
      askBtn: 'Ask a Question',
    },
    utility: {
      scienceHub: 'Science & Philosophy',
      library: 'Source Library',
      askCenter: 'Moderated Q&A',
      adminStudio: 'Editorial Desk',
      mySpace: 'My Research',
      signIn: 'Sign In',
      signOut: 'Sign Out',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
    },
    hero: {
      headline: 'A question is not a crisis—it is the beginning of clarity.',
      support:
        'Here, we do not ask you to silence your questions. We invite you to grant them rigorous inquiry and weigh ideas on the scale of reason and evidence.',
      primaryCta: 'Begin Your Inquiry',
      secondaryCta: 'Explore the Encyclopedia',
      caption: 'From scattered doubts to structured epistemic clarity.',
    },
    search: {
      title: 'Which question are you investigating?',
      placeholder: 'Enter an objection, philosophical doubt, or question on your mind...',
      button: 'Search Evidence',
      aiInsightPrefix: 'Semantic Inquiry Guide:',
      allTopics: 'All Topics',
      allDifficulties: 'All Levels',
    },
    sections: {
      topicsTitle: 'Explore by Research Domain',
      topicsSubtitle: 'Fourteen structured intellectual hubs uniting textual scholarship, philosophy, and history.',
      discussedTitle: 'Most Examined Questions',
      evidenceWeekTitle: 'Evidence of the Week',
      pathsTitle: 'Structured Learning Paths',
      latestTitle: 'Latest Peer-Reviewed Studies',
      askBannerTitle: 'Have a question you could not find answered?',
      askBannerSupport:
        'Submit your inquiry candidly—privately or publicly, with an option to remain completely anonymous.',
      askBannerCta: 'Submit to Research Board',
    },
    common: {
      readMore: 'Read Full Study',
      minutesRead: 'min read',
      sourcesLabel: 'verified sources',
      primarySource: 'Primary Source',
      secondarySource: 'Secondary Commentary',
      backHome: 'Back to Home',
      bookmark: 'Bookmark Study',
      bookmarked: 'Saved to Library',
      printArticle: 'Print Version',
      shareArticle: 'Copy Share Link',
      copiedLink: 'Link Copied',
    },
  },
  fr: {
    brandName: 'SHUBUHAT',
    brandLatin: 'شُبُهات',
    tagline: 'Là où la question rencontre la preuve.',
    secondarySlogan: 'Interrogez avec audace, examinez avec équité, vérifiez par la preuve.',
    nav: {
      encyclopedia: 'Encyclopédie',
      explorer: 'Arguments',
      comparative: 'Religions Comparées',
      journey: 'Parcours',
      assistant: 'Dialogue IA',
      askBtn: 'Poser une question',
    },
    utility: {
      scienceHub: 'Science & Philosophie',
      library: 'Bibliothèque',
      askCenter: 'Questions Modérées',
      adminStudio: 'Comité Éditorial',
      mySpace: 'Mon Espace',
      signIn: 'Connexion',
      signOut: 'Déconnexion',
      lightMode: 'Mode Clair',
      darkMode: 'Mode Sombre',
    },
    hero: {
      headline: 'La question n’est pas un obstacle... mais le début du chemin.',
      support:
        'Ici, nous ne vous demandons pas de taire vos interrogations, mais de leur offrir une recherche rigoureuse à l’aune de la raison et de la preuve.',
      primaryCta: 'Commencer la recherche',
      secondaryCta: 'Explorer l’Encyclopédie',
      caption: 'De la dispersion des interrogations à la clarté de la démonstration.',
    },
    search: {
      title: 'Quelle question souhaitez-vous examiner ?',
      placeholder: 'Saisissez votre objection, doute philosophique ou interrogation...',
      button: 'Rechercher',
      aiInsightPrefix: 'Orientation sémantique :',
      allTopics: 'Tous les axes',
      allDifficulties: 'Tous niveaux',
    },
    sections: {
      topicsTitle: 'Explorer par axe de recherche',
      topicsSubtitle: 'Quatorze pôles thématiques alliant sources scripturaires, philosophie et histoire.',
      discussedTitle: 'Questions les plus étudiées',
      evidenceWeekTitle: 'Preuve de la semaine',
      pathsTitle: 'Parcours d’apprentissage structurés',
      latestTitle: 'Dernières études et recherches',
      askBannerTitle: 'Une question reste sans réponse ?',
      askBannerSupport:
        'Soumettez votre question en toute franchise — publiquement ou en privé, avec possibilité d’anonymat complet.',
      askBannerCta: 'Soumettre au comité',
    },
    common: {
      readMore: 'Lire l’étude complète',
      minutesRead: 'min de lecture',
      sourcesLabel: 'sources vérifiées',
      primarySource: 'Source primaire',
      secondarySource: 'Étude secondaire',
      backHome: 'Retour à l’accueil',
      bookmark: 'Enregistrer',
      bookmarked: 'Enregistré',
      printArticle: 'Version imprimable',
      shareArticle: 'Copier le lien',
      copiedLink: 'Lien copié',
    },
  },
};

export const EPISTEMIC_LABELS: Record<EpistemicCategory, { ar: string; en: string; fr: string; desc: string }> = {
  established_fact: {
    ar: 'حقيقة تاريخية أو نصية ثابتة',
    en: 'Established Fact',
    fr: 'Fait établi',
    desc: 'ثابت بالتواتر النصي أو الشواهد التاريخية والمخبرية المتفق عليها.',
  },
  scholarly_interpretation: {
    ar: 'تفسير علمي أو تأويل معتبر',
    en: 'Scholarly Interpretation',
    fr: 'Interprétation savante',
    desc: 'فهم واستنباط مؤسس على أصول التفسير واللغة عند أهل الاختصاص.',
  },
  philosophical_argument: {
    ar: 'استدلال عقلي وفلسفي',
    en: 'Philosophical Argument',
    fr: 'Argument philosophique',
    desc: 'بناء منطقي يقوم على مقدمات عقلية ونتائج استنتاجية قابلة للفحص.',
  },
  area_of_disagreement: {
    ar: 'موطن خلاف علمي معتبر',
    en: 'Area of Disagreement',
    fr: 'Point de divergence',
    desc: 'مسألة تتعدد فيها أنظار العلماء أو الفلاسفة دون حسم أحادي.',
  },
  unresolved_question: {
    ar: 'مسألة بحثية مفتوحة',
    en: 'Unresolved Question',
    fr: 'Question ouverte',
    desc: 'جانب لا يزال محل دراسة واستقصاء في البحث الفلسفي أو العلمي المعاصر.',
  },
};
