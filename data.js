// Shared Rufoof brand identity data for index.html and results.html
(function (global) {
  function getLogoSVG(id, primary, accent, paper) {
    const p = primary || "#163A32";
    const a = accent || "#B89352";
    const bg = paper || "#F7F3EB";
    if (Number(id) === 1) {
      return `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="شعار القوس والرفوف">
        <path d="M26 92V56C26 35 42 20 60 12C78 20 94 35 94 56V92" stroke="${p}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M35 83V57C35 41 47 29 60 22C73 29 85 41 85 57V83" stroke="${a}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
        <line x1="21" y1="92" x2="99" y2="92" stroke="${p}" stroke-width="5" stroke-linecap="round"/>
        <line x1="36" y1="101" x2="84" y2="101" stroke="${a}" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="42" y="52" width="9" height="34" rx="2" fill="${p}"/>
        <rect x="55" y="45" width="9" height="41" rx="2" fill="${p}"/>
        <line x1="57" y1="53" x2="62" y2="53" stroke="${bg}" stroke-width="1.8" stroke-linecap="round"/>
        <g transform="rotate(-14 73 86)">
          <rect x="68" y="53" width="9" height="33" rx="2" fill="${a}"/>
        </g>
      </svg>`;
    }
    if (Number(id) === 2) {
      return `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="شعار الراء والصفحات">
        <path d="M84 26C84 26 91 49 77 69C65 86 43 93 24 91" stroke="${p}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M68 33C69 49 62 63 50 72C41 78 32 80 23 79" stroke="${a}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M52 40C52 51 47 60 39 66C34 69 29 70 24 69" stroke="${p}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="34" y1="101" x2="88" y2="101" stroke="${a}" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="81" y="12" width="10" height="10" rx="1.5" transform="rotate(45 86 17)" fill="${a}"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="شعار ختم المكتبة">
      <polygon points="38,14 82,14 106,38 106,82 82,106 38,106 14,82 14,38" stroke="${p}" stroke-width="4.5" stroke-linejoin="round"/>
      <polygon points="42,22 78,22 98,42 98,78 78,98 42,98 22,78 22,42" stroke="${a}" stroke-width="1.5" stroke-linejoin="round" opacity="0.88"/>
      <rect x="56" y="29" width="8" height="8" rx="1" transform="rotate(45 60 33)" fill="${a}"/>
      <line x1="34" y1="62" x2="86" y2="62" stroke="${p}" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="34" y1="84" x2="86" y2="84" stroke="${p}" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="39" y="44" width="7" height="14" rx="1.5" fill="${p}"/>
      <rect x="49" y="41" width="7" height="17" rx="1.5" fill="${a}"/>
      <rect x="59" y="45" width="7" height="13" rx="1.5" fill="${p}"/>
      <rect x="69" y="42" width="11" height="16" rx="1.5" fill="${p}"/>
      <rect x="39" y="67" width="10" height="13" rx="1.5" fill="${p}"/>
      <rect x="52" y="65" width="7" height="15" rx="1.5" fill="${p}"/>
      <rect x="62" y="67" width="7" height="13" rx="1.5" fill="${p}"/>
      <g transform="rotate(-12 75 80)">
        <rect x="72" y="66" width="7" height="14" rx="1.5" fill="${a}"/>
      </g>
    </svg>`;
  }

  const PALETTES = [
    {
      id: 1,
      recommended: true,
      name: "مكتبة الزمرد والورق",
      en: "Emerald & Parchment",
      desc: "الأكثر هدوءاً وفخامةً؛ يستحضر رفوف المكتبات الكلاسيكية العريقة بلمسة عصرية ناعمة.",
      light: {
        bg: "#F7F3EB", card: "#FFFDF9", primary: "#163A32", secondary: "#5C4033",
        accent: "#B89352", ink: "#1C1917", muted: "#6B655E", border: "rgba(28,25,23,0.10)", btnText: "#FFFDF9"
      },
      dark: {
        bg: "#0F1A17", card: "#172722", primary: "#C9A769", secondary: "#7D5D4B",
        accent: "#C9A769", ink: "#F3EFE6", muted: "#A7B0AA", border: "rgba(243,239,230,0.12)", btnText: "#0F1A17"
      },
      lightSwatches: [
        { name: "ورق طبيعي", hex: "#F7F3EB" },
        { name: "بطاقة كريمية", hex: "#FFFDF9" },
        { name: "أخضر زمردي", hex: "#163A32" },
        { name: "خشب الجوز", hex: "#5C4033" },
        { name: "نحاس عتيق", hex: "#B89352" },
        { name: "حبر النص", hex: "#1C1917" },
        { name: "رمادي دافئ", hex: "#6B655E" }
      ],
      darkSwatches: [
        { name: "خلفية ليلية", hex: "#0F1A17" },
        { name: "بطاقة داكنة", hex: "#172722" },
        { name: "ذهبي دافئ", hex: "#C9A769" },
        { name: "نص عاجي", hex: "#F3EFE6" },
        { name: "نص ثانوي", hex: "#A7B0AA" }
      ]
    },
    {
      id: 2,
      recommended: false,
      name: "طين الأندلس والخشب",
      en: "Terracotta & Cedar",
      desc: "دافئ ومجتمعي وأقرب للبيوت والمكتبات المنزلية؛ يبرز روح القهوة والورق والألفة العربية.",
      light: {
        bg: "#F6F1EA", card: "#FBF8F3", primary: "#2D1E17", secondary: "#A44A34",
        accent: "#7C7A52", ink: "#231A15", muted: "#756860", border: "rgba(35,26,21,0.10)", btnText: "#FBF8F3"
      },
      dark: {
        bg: "#18120F", card: "#241B16", primary: "#CF745B", secondary: "#8E8B5F",
        accent: "#CF745B", ink: "#F4ECE4", muted: "#AEA197", border: "rgba(244,236,228,0.12)", btnText: "#18120F"
      },
      lightSwatches: [
        { name: "رملي دافئ", hex: "#F6F1EA" },
        { name: "بطاقة عاجية", hex: "#FBF8F3" },
        { name: "إسبريسو عميق", hex: "#2D1E17" },
        { name: "طين أندلسي", hex: "#A44A34" },
        { name: "زيتوني هادئ", hex: "#7C7A52" },
        { name: "حبر بني", hex: "#231A15" },
        { name: "رمادي رملي", hex: "#756860" }
      ],
      darkSwatches: [
        { name: "خلفية كاكاو", hex: "#18120F" },
        { name: "بطاقة داكنة", hex: "#241B16" },
        { name: "طين مضيء", hex: "#CF745B" },
        { name: "نص رملي", hex: "#F4ECE4" },
        { name: "نص ثانوي", hex: "#AEA197" }
      ]
    },
    {
      id: 3,
      recommended: false,
      name: "حبر الليل والعنبر",
      en: "Midnight Ink & Amber",
      desc: "وقار أكاديمي وثقافي رفيع؛ مثالي لتعزيز ثقة المكتبات العامة والمستقلة والمراجع العلمية.",
      light: {
        bg: "#F5F3EE", card: "#FCFBF8", primary: "#1A2738", secondary: "#6B2737",
        accent: "#C48B3B", ink: "#181C22", muted: "#656C75", border: "rgba(24,28,34,0.10)", btnText: "#FCFBF8"
      },
      dark: {
        bg: "#10161F", card: "#1A2331", primary: "#D9A154", secondary: "#924255",
        accent: "#D9A154", ink: "#F1EFEA", muted: "#9EA6B2", border: "rgba(241,239,234,0.12)", btnText: "#10161F"
      },
      lightSwatches: [
        { name: "مرمر دافئ", hex: "#F5F3EE" },
        { name: "بطاقة صافية", hex: "#FCFBF8" },
        { name: "حبر ليلي", hex: "#1A2738" },
        { name: "عنابي مجلّد", hex: "#6B2737" },
        { name: "عنبر ذهبي", hex: "#C48B3B" },
        { name: "حبر النص", hex: "#181C22" },
        { name: "رمادي صخري", hex: "#656C75" }
      ],
      darkSwatches: [
        { name: "خلفية سماء ليلية", hex: "#10161F" },
        { name: "بطاقة كحلية", hex: "#1A2331" },
        { name: "عنبر دافئ", hex: "#D9A154" },
        { name: "نص أبيض دافئ", hex: "#F1EFEA" },
        { name: "نص ثانوي", hex: "#9EA6B2" }
      ]
    }
  ];

  const FONTS = [
    {
      id: 1,
      recommended: true,
      shortName: "Amiri + IBM Plex",
      name: "الأدبي المعاصر",
      display: "'Amiri', Georgia, serif",
      body: "'IBM Plex Sans Arabic', system-ui, sans-serif",
      enDisplay: "'Cormorant Garamond', Georgia, serif",
      arSpec: "Amiri (عناوين أدبية) + IBM Plex Sans Arabic (واجهة)",
      enSpec: "Cormorant Garamond + IBM Plex Sans",
      desc: "التوازن المثالي بين شاعرية خط النسخ الأدبي (أميري) ودقة ووضوح الخط الرقمي الحديث في الأزرار والقوائم."
    },
    {
      id: 2,
      recommended: false,
      shortName: "Readex Pro + Tajawal",
      name: "الهندسي العصري",
      display: "'Readex Pro', system-ui, sans-serif",
      body: "'Tajawal', system-ui, sans-serif",
      enDisplay: "'Plus Jakarta Sans', system-ui, sans-serif",
      arSpec: "Readex Pro (عناوين) + Tajawal (نصوص وواجهة)",
      enSpec: "Plus Jakarta Sans",
      desc: "طابع تقني شبابي وأنيق للغاية، مريح في التصفح السريع على شاشات الجوال مع حضور واضح في العناوين."
    },
    {
      id: 3,
      recommended: false,
      shortName: "Noto Naskh + Noto Sans",
      name: "الكلاسيكي المتزن",
      display: "'Noto Naskh Arabic', Georgia, serif",
      body: "'Noto Sans Arabic', system-ui, sans-serif",
      enDisplay: "'Playfair Display', Georgia, serif",
      arSpec: "Noto Naskh Arabic (عناوين) + Noto Sans Arabic (نصوص)",
      enSpec: "Playfair Display + Inter",
      desc: "أقرب لروح دور النشر والمطبوعات الكلاسيكية الرصينة مع توافق ممتاز عبر مختلف الأنظمة والأجهزة."
    }
  ];

  const LOGOS = [
    {
      id: 1,
      recommended: true,
      name: "القوس والرفوف",
      en: "The Arch & Shelves",
      mockup: "assets/logos/logo-mockup-1-arch-shelves.png",
      desc: "قوس عربي مدبب مبسّط يحتضن رفاً واحداً وثلاثة كتب يميل أحدها برفق بزاوية 14° في إشارة شاعرية لحركة الاستعارة وتنقل الكتب بين القراء.",
      points: [
        { title: "الرمزية", text: "يجمع بين هوية المكتبة العربية وفكرة التبادل والحركة الحية." },
        { title: "الأيقونة", text: "واضح ومتماثل للغاية كأيقونة تطبيق حتى عند مقاس 32px." },
        { title: "الشخصية", text: "فخم، هادئ، معماري، وقابل للطباعة بالبصمة الذهبية." }
      ]
    },
    {
      id: 2,
      recommended: false,
      name: "الراء والصفحات",
      en: "The Flowing Raa & Pages",
      mockup: "assets/logos/logo-mockup-2-raa-pages.png",
      desc: "انسيابية حرف الراء العربي تتداخل مع خطوط متدرجة تمثّل الصفحات المفتوحة وطبقات الرفوف المتتالية بأسلوب حروفي معاصر.",
      points: [
        { title: "الرمزية", text: "يرتبط مباشرة بأول حرف في اسم «رفوف» مع دلالة التقليب والاطلاع." },
        { title: "الأيقونة", text: "عضوي ودافئ وحركي يبرز وسط أيقونات التطبيقات الهندسية." },
        { title: "الشخصية", text: "أدبي، فني، حداثي، ويلائم الفواصل والعلامات الورقية." }
      ]
    },
    {
      id: 3,
      recommended: false,
      name: "ختم المكتبة",
      en: "The Library Seal (Ex Libris)",
      mockup: "assets/logos/logo-mockup-3-library-seal.png",
      desc: "إطار مثمّن هندسي مستوحى من أختام «من مكتبة فلان» التراثية، يضم رفين متوازنين وإيقاعاً من الكتب تتوجه نقطة ماسية عربية.",
      points: [
        { title: "الرمزية", text: "يعزّز شعور الثقة والملكية التشاركية بين أصحاب المكتبات." },
        { title: "الأيقونة", text: "ممتاز كختم توثيق رقمي للمكتبات المعتمدة وعلى الأكياس والتغليف." },
        { title: "الشخصية", text: "تراثي أصيل، رصين، أكاديمي، ويليق بالمكتبات المستقلة والعامة." }
      ]
    }
  ];

  const TAGLINES = [
    {
      id: 1,
      text: "لكل كتاب قارئ جديد، ولكل مكتبة باب مفتوح.",
      hint: "يجمع بين رسالتَي الإعارة والمشاركة المجتمعية"
    },
    {
      id: 2,
      text: "رفوفٌ تُقرِّب الكتب، وتجمع القلوب.",
      hint: "دافئ وعاطفي يناسب حملات الإطلاق"
    },
    {
      id: 3,
      text: "أعرْ كتاباً، وافتح نافذةً للثقافة.",
      hint: "مباشر وملهم لأصحاب المكتبات الشخصية"
    }
  ];

  global.RUFOOF_DATA = { PALETTES, FONTS, LOGOS, TAGLINES, getLogoSVG };
})(window);
