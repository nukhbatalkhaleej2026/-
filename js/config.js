/**
 * ملف إعدادات موقع نخبة الخليج
 * ---------------------------------------------------
 * من هنا تقدر تعدل كل حاجة في الموقع من غير ما تلمس صفحات الـ HTML:
 * 1. اسم الشركة والشعار واللوجو
 * 2. أرقام التواصل وروابط السوشيال ميديا
 * 3. الخدمات (الاسم، الوصف، الصور، المميزات)
 * 4. معرض الأعمال
 */

const siteConfig = {
    // --- [1] الهوية ---
    companyName: "نخبة الخليج",
    tagline: "للخدمات المنزلية والمقاولات العامة",
    // اللوجو: استبدل الملف images/logo.jpg بلوجو الشركة (بنفس الاسم) أو حط رابط صورة هنا
    logoUrl: "https://i.postimg.cc/pXXS7j75/Gemini-Generated-Image-npsu1nnpsu1nnpsu.jpg",

    // --- [2] بيانات التواصل ---
    // ⚠️ الرقم ده رقم الشركة القديمة، غيّره برقم نخبة الخليج
    phone: "+966503067672",
    whatsapp: "+9665383492016",
    location: "المملكة العربية السعودية",
    social: {
        // حط روابط حسابات نخبة الخليج هنا، وأي رابط فاضي أيقونته بتختفي تلقائياً
        instagram: "",
        tiktok: "",
        snapchat: ""
    },

    // --- [3] الخدمات ---
    services: [
      {
            id: "floor-tiles",
            name: "بلاط الأرضيات ",
            description: "تشكيلة عصرية من أجود أنواع بلاط وبورسلين الأرضيات بلمسات فنية تضفي فخامة واتساعاً على منزلك، متوفر بمقاسات 60×60 والمقاسات الكبيرة.",
            image1: "https://i.postimg.cc/GH57QBcV/Whats-App-Image-2026-12-08-at-11-29-30-PM-(2).jpg",
            image2: "https://i.postimg.cc/T527kg58/Whats-App-Image-2026-12-08-at-11-29-29-PM-(1).jpg",
            features: ["مقاسات 60×60 و 60×120 وأكبر", "مقاومة عالية للخدش والاحتكاك", "تصاميم عصرية تناسب الصالات والغرف"]
        },
         {
            id: "bathroom-tiles",
            name: "بلاط الحمامات العصري",
            description: "حوّل حمامك إلى مساحة من الراحة والأناقة مع تشكيلة بلاط الحوائط والأرضيات المقاومة للرطوبة والانزلاق، متاحة بمقاسات 60×60 وأكبر.",
            image1: "https://i.postimg.cc/XrHmG2hW/Whats-App-Image-2026-12-09-at-7-31-01-PM-(1).jpg",
            image2: "https://i.postimg.cc/7J4X57nT/Whats-App-Image-2026-12-08-at-11-24-29-PM-(1).jpg",
            features: ["متوفر بمقاسات 60×60 والمقاسات الكبيرة", "سطح مانع للانزلاق ومقاوم للرطوبة", "سهل التنظيف ويحافظ على لمعانه"]
        },
        {
            id: "courtyard-tiles",
            name: "بلاط الأحواش والمداخل الخارجية",
            description: "تشكيلة قوية ومتينة مصممة خصيصاً لأحواش الفلل والمداخل والممرات الخارجية، تتحمل الشمس المباشرة والسيارات والانزلاق، ومتوفرة بمقاسات 60×60 والمقاسات الأكبر.",
            image1: "https://i.postimg.cc/nMsn2mZH/Whats-App-Image-2026-12-08-at-11-21-28-PM-(1).jpg",
            image2: "https://i.postimg.cc/vD1GhnMH/Whats-App-Image-2026-12-08-at-11-21-27-PM.jpg",
            features: ["مقاسات 60×60 والمقاسات الكبيرة", "مقاوم للانزلاق ويتحمل حركة السيارات", "ثبات عالي أمام الشمس والعوامل الجوية"]
        },
        {
            id: "pool-tiles",
            name: "بلاط المسابح والواجهات المائية",
            description: "بلاط مسابح متخصص يتحمل ضغط المياه والكلور وأشعة الشمس بألوان زاهية تمنح المسبح مظهراً كريستالياً جذاباً، بمقاسات 60×60 ومقاسات متعددة.",
            image1: "https://i.postimg.cc/t7RBGdJc/Whats-App-Image-2026-12-08-at-11-30-50-PM.jpg",
            image2: "https://i.postimg.cc/Jt7pC30d/Whats-App-Image-2026-12-08-at-11-30-51-PM.jpg",
            features: ["مقاسات 60×60 والمقاسات الكبيرة", "مقاومة فائقة للكلور والأملاح", "ثبات عالي للألوان تحت الماء والشمس"]
        },
        {
            id: "sink-tiles",
            name: "بلاط وديكورات المغاسل",
            description: "لمسات ديكورية راقية لمنطقة المغاسل تجمع بين الفخامة والعملية، بتصاميم مقاومة للبقع والمياه ومتوفرة بمقاسات 60×60 وأكبر لتركيب بدون فواصل كثيرة.",
            image1:  "https://i.postimg.cc/V5HWy330/Whats-App-Image-2026-12-08-at-11-47-56-PM.jpg",
            image2:  "https://i.postimg.cc/WtfwRQQJ/Whats-App-Image-2026-12-08-at-11-47-57-PM-(1).jpg",
            features: ["متوفر بمقاسات 60×60 وأكبر", "مقاوم للبقع والمنظفات الكيميائية", "تصاميم ديكورية تبرز جمال المغسلة"]
        },
        {
            id: "floor-marble",
            name: "رخام الأرضيات الطبيعي والصناعي",
            description: "فخامة الرخام الأصيل بألواح كبيرة وعروق طبيعية ساحرة تمنح أرضيات القصور والفلل والمنازل طابعاً ملكياً، بمقاسات تبدأ من 60×60 وحتى الألواح العملاقة.",
            image1: "https://i.postimg.cc/ykZ9MWmj/Whats-App-Image-2026-12-08-at-11-45-50-PM.jpg",
            image2: "https://i.postimg.cc/ykZ9MWmj/Whats-App-Image-2026-12-08-at-11-45-50-PM.jpg",
            features: ["مقاسات 60×60 وألواح كبيرة (Slab)", "لمعان طبيعي يدوم لسنوات طويلة", "صلابة عالية وتحمل للأوزان الثقيلة"]
        },
        {
            id: "water-leak",
            name: "كشف وإصلاح تسربات المياه",
            description: "نحدد مكان التسريب بدقة بأجهزة كشف إلكترونية حديثة، ونصلحه من غير تكسير عشوائي، مع ضمان مكتوب على الشغل.",
            image1: "https://i.postimg.cc/tYSLzHhS/IMG-20260415-WA0056(1).jpg",
            image2: "https://i.postimg.cc/cr9VcNQX/IMG-20260415-WA0059.jpg",
            features: ["كشف إلكتروني دقيق بدون تكسير", "إصلاح فوري في نفس الزيارة", "ضمان مكتوب على الخدمة"]
        },
        {
            id: "insulation",
            name: "العزل المائي والحراري",
            description: "نحمي الأسطح والخزانات من الرطوبة والتسريب، ونخفف حرارة الصيف عن بيتك بمواد عزل معتمدة تقلل فاتورة الكهرباء.",
            image1: "https://i.postimg.cc/4n5CmcnZ/IMG-20260415-WA0089.jpg",
            image2: "https://i.postimg.cc/HVZftCQ6/IMG-20260415-WA0058.jpg",
            features: ["عزل أسطح مائي وحراري", "عزل خزانات علوية وأرضية", "توفير ملموس في استهلاك الكهرباء"]
        },
        
        {
            id: "cleaning",
            name: "تنظيف المنازل والشقق",
            description: "تنظيف عميق وشامل للفلل والشقق والمكاتب بفريق مدرّب ومعدات احترافية، من الأرضيات للكنب والسجاد.",
            image1: "https://i.postimg.cc/kBX085tf/IMG-20260415-WA0069.jpg",
            image2: "https://i.postimg.cc/w7TCJBsw-/IMG-20260415-WA0068.jpg",
            features: ["غسيل كنب وسجاد وموكيت", "جلي وتلميع البلاط والرخام", "تعقيم كامل للمكان"]
        },
       
        {
            id: "restoration",
            name: "الترميم والصيانة العامة",
            description: "نعيد للمباني والفلل القديمة قوتها وشكلها، من معالجة الشروخ والتصدعات لحد تجديد الواجهات بالكامل.",
            image1: "https://i.postimg.cc/dLtbd0Tj/IMG-20260415-WA0073.jpg",
            image2: "https://i.postimg.cc/2V8sv5Bw/IMG-20260415-WA0072.jpg",
            features: ["ترميم إنشائي", "معالجة الشروخ والتصدعات", "تجديد الواجهات"]
        },
   
    ],

    // --- [4] معرض الأعمال ---
    gallery: [
      { category: "floor-tiles", image: "https://i.postimg.cc/tsSw-ZrfY/Gemini-Generated-Image-msu3nemsu3nemsu3.jpg", title: " " },
         { category: "floor-tiles", image: "https://i.postimg.cc/bD27jQmJ/Whats-App-Image-2026-12-09-at-7-31-01-PM.jpg", title: " " },
       { category: "floor-tiles", image: "https://i.postimg.cc/XrHmG2hW/Whats-App-Image-2026-12-09-at-7-31-01-PM-(1).jpg", title: " " },
        { category: "floor-tiles", image: "https://i.postimg.cc/GH57QBcV/Whats-App-Image-2026-12-08-at-11-29-30-PM-(2).jpg", title: " " },
        { category: "floor-tiles", image: "https://i.postimg.cc/T527kg58/Whats-App-Image-2026-12-08-at-11-29-29-PM-(1).jpg", title: " " },
        { category: "bathroom-tiles", image: "https://i.postimg.cc/7J4X57nT/Whats-App-Image-2026-12-08-at-11-24-29-PM-(1).jpg", title: " " },
        { category: "bathroom-tiles", image: "https://i.postimg.cc/PvHKCZQp/Whats-App-Image-2026-12-08-at-11-24-29-PM.jpg", title: " " },
        //--{ category: "courtyard-tiles", image: "https://i.postimg.cc/nMsn2mZH/Whats-App-Image-2026-12-08-at-11-21-28-PM-(1).jpg", title: " " },
       //-- { category: "courtyard-tiles", image: "https://i.postimg.cc/vD1GhnMH/Whats-App-Image-2026-12-08-at-11-21-27-PM.jpg", title: " " },
       //-- { category: "pool-tiles", image: "https://i.postimg.cc/t7RBGdJc/Whats-App-Image-2026-12-08-at-11-30-50-PM.jpg", title: " " },
        { category: "pool-tiles", image: "https://i.postimg.cc/Jt7pC30d/Whats-App-Image-2026-12-08-at-11-30-51-PM.jpg", title: " " },
        { category: "sink-tiles", image: "https://i.postimg.cc/V5HWy330/Whats-App-Image-2026-12-08-at-11-47-56-PM.jpg", title: " " },
        { category: "sink-tiles", image: "https://i.postimg.cc/WtfwRQQJ/Whats-App-Image-2026-12-08-at-11-47-57-PM-(1).jpg", title: " " },
        { category: "floor-marble", image: "https://i.postimg.cc/ykZ9MWmj/Whats-App-Image-2026-12-08-at-11-45-50-PM.jpg", title: " " },
        { category: "water-leak", image: "https://i.postimg.cc/tYSLzHhS/IMG-20260415-WA0056(1).jpg", title: " " },
        { category: "water-leak", image: "https://i.postimg.cc/cr9VcNQX/IMG-20260415-WA0059.jpg", title: " " },
        { category: "insulation", image: "https://i.postimg.cc/4n5CmcnZ/IMG-20260415-WA0089.jpg", title: " " },
        { category: "insulation", image: "https://i.postimg.cc/HVZftCQ6/IMG-20260415-WA0058.jpg", title: " " },
        { category: "cleaning", image: "https://i.postimg.cc/kBX085tf/IMG-20260415-WA0069.jpg", title: " " },
        { category: "cleaning", image: "https://i.postimg.cc/w7TCJBsw-/IMG-20260415-WA0068.jpg", title: " " },
        { category: "restoration", image: "https://i.postimg.cc/dLtbd0Tj/IMG-20260415-WA0073.jpg", title: " " },
        { category: "restoration", image: "https://i.postimg.cc/2V8sv5Bw/IMG-20260415-WA0072.jpg", title: " " },


       // --- { category: "video", video: "", title: "  " }
    ]
};
