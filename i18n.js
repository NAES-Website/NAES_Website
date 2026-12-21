// =========================================================================
// StoryPaws v5 — Built-in 7-Language ESL Translation Engine ($0/mo)
// Keeps target phonics words & stories in 100% pure English while translating
// parent UI, coaching tips, and optional kid voice prompts!
// Languages: en, hi, id, zh, tr, ar (RTL), es
// =========================================================================
(function () {
  var STORAGE_LANG = "storypaws_lang_v5";

  var LANGS = [
    { code: "en", label: "English", speech: "en-US", rtl: false },
    { code: "hi", label: "हिन्दी (Hindi)", speech: "hi-IN", rtl: false },
    { code: "id", label: "Bahasa Indonesia", speech: "id-ID", rtl: false },
    { code: "zh", label: "中文 (Chinese)", speech: "zh-CN", rtl: false },
    { code: "tr", label: "Türkçe (Turkish)", speech: "tr-TR", rtl: false },
    { code: "ar", label: "العربية (Arabic)", speech: "ar-SA", rtl: true },
    { code: "es", label: "Español (Spanish)", speech: "es-ES", rtl: false }
  ];

  var STRINGS = {
    en: {
      navWorlds: "6 Animal Worlds",
      navPricing: "Pricing",
      navMap: "Adventure Map",
      navLogin: "Parent Login",
      navStart: "Start Free →",
      heroHeadline: "Joyful reading adventures built for little ears.",
      heroCtaFree: "Start Lessons 1–10 Free →",
      heroCtaWorlds: "Explore 6 Worlds",
      heroNoCard: "No card required for Lessons 1–10",
      parentGuide: "Parent Guide",
      hideParentGuide: "Hide Guide",
      parentZone: "Parent Zone",
      printVault: "Earned Printables",
      dailyWarmup: "Daily 2-Minute Sound Warmup",
      hearBtn: "Hear Instructions",
      nextBtn: "Next Step →",
      backBtn: "← Back",
      finishBtn: "Celebrate & Save →",
      step1Title: "Tap Every Sound & Word!",
      step1Prompt: "Tap each big letter tile to hear its crisp sound. Then tap every word below!",
      step2Title: "Listen & Catch the Word!",
      step2Prompt: "Tap Listen, then tap the matching word card!",
      step3Title: "Say It Out Loud!",
      step3Prompt: "Tap the orange microphone button and read each word clearly.",
      step4Title: "Read the Mini-Story & Quiz!",
      step4Prompt: "Listen and read along with the story, then answer the question using the speaker buttons.",
      step5Title: "Awesome Reading Star!",
      step5Prompt: "You unlocked your reward sheet and two collectible trading cards!",
      greatJob: "Awesome job!",
      tryAgain: "Good try! Listen closely and try once more.",
      listenWord: "Listen to Word",
      readStory: "Read Story",
      slowEcho: "Slow Echo",
      printRewardBtn: "Print My Earned Sheet & 2 Cards",
      nextLessonBtn: "Start Next Lesson →",
      backToMap: "← Adventure Map",
      parentGateTitle: "Grown-Up Check",
      parentGateDesc: "Ask a parent or guardian to answer this quick math question to continue.",
      parentGateWrong: "Not quite—ask a grown-up to try again!",
      parentGateConfirm: "Unlock",
      consentLabel: "I am a parent or legal guardian consenting to create this child-safe reading profile (zero ads, no audio stored).",
      createAccount: "Create Free Family Account",
      signInTab: "Sign In",
      magicLinkTab: "Magic Link",
      guestBtn: "Try Lessons 1–10 as Guest",
      worldTips: {
        1: "Tap one finger per crisp sound, then slide smoothly to blend. Avoid adding 'uh' after consonants (say /t/, not 'tuh').",
        2: "Chant the rhyming ending together like an echo, then swap only the starting sound to read faster.",
        3: "Peel off the prefix or suffix first, read the root word, then snap both parts back together.",
        4: "Spot the vowel team, silent-e, or Pushy R BEFORE reading so the child never guesses.",
        5: "Play I SPY—cover half the word to spot a smaller chunk inside, then blend both chunks.",
        6: "Let your child choose which animal strategy unlocks the word and explain why it works!"
      }
    },
    hi: {
      navWorlds: "6 जानवरों की दुनिया",
      navPricing: "कीमतें",
      navMap: "एडवेंचर मैप",
      navLogin: "पैरेंट लॉगिन",
      navStart: "मुफ़्त शुरू करें →",
      heroHeadline: "नन्हे कानों के लिए मज़ेदार इंग्लिश रीडिंग।",
      heroCtaFree: "पाठ 1–10 मुफ़्त शुरू करें →",
      heroCtaWorlds: "6 दुनिया देखें",
      heroNoCard: "पाठ 1–10 के लिए कार्ड की ज़रूरत नहीं",
      parentGuide: "अभिभावक गाइड",
      hideParentGuide: "गाइड छुपाएँ",
      parentZone: "पैरेंट ज़ोन",
      printVault: "जीते हुए प्रिंटआउट्स",
      dailyWarmup: "रोज़ाना 2-मिनट साउंड वार्मअप",
      hearBtn: "निर्देश सुनें",
      nextBtn: "आगे बढ़ें →",
      backBtn: "← पीछे",
      finishBtn: "जश्न मनाएँ और सेव करें →",
      step1Title: "हर आवाज़ और शब्द पर टैप करें!",
      step1Prompt: "हर बड़े अक्षर पर टैप करके उसकी साफ़ आवाज़ सुनें, फिर नीचे सभी शब्द सुनें!",
      step2Title: "सुनें और सही शब्द पकड़ें!",
      step2Prompt: "सुनें बटन दबाएँ और सही इंग्लिश शब्द चुनें!",
      step3Title: "ज़ोर से बोलकर दिखाएँ!",
      step3Prompt: "ऑरेंज माइक बटन दबाएँ और हर शब्द साफ़ बोलें।",
      step4Title: "छोटी कहानी और क्विज़!",
      step4Prompt: "कहानी सुनें और साथ में पढ़ें, फिर सवाल का सही जवाब चुनें।",
      step5Title: "शाबाश! सुपर रीडर स्टार!",
      step5Prompt: "आपने अपनी रिवॉर्ड शीट और 2 कलेक्टिबल कार्ड जीत लिए हैं!",
      greatJob: "बहुत बढ़िया!",
      tryAgain: "अच्छी कोशिश! ध्यान से सुनकर फिर कोशिश करें।",
      listenWord: "शब्द सुनें",
      readStory: "कहानी सुनें",
      slowEcho: "धीरे-धीरे सुनें",
      printRewardBtn: "मेरी शीट और 2 कार्ड प्रिंट करें",
      nextLessonBtn: "अगला पाठ शुरू करें →",
      backToMap: "← एडवेंचर मैप",
      parentGateTitle: "अभिभावक जाँच",
      parentGateDesc: "आगे बढ़ने के लिए किसी बड़े से इस आसान सवाल का जवाब पूछें।",
      parentGateWrong: "सही नहीं—कृपया किसी बड़े से फिर कोशिश करने को कहें।",
      parentGateConfirm: "खोलें",
      consentLabel: "मैं माता-पिता या अभिभावक हूँ और बच्चे की सुरक्षित रीडिंग प्रोफ़ाइल बनाने की अनुमति देता/देती हूँ।",
      createAccount: "मुफ़्त फ़ैमिली अकाउंट बनाएँ",
      signInTab: "साइन इन",
      magicLinkTab: "मैजिक लिंक",
      guestBtn: "अतिथि के रूप में पाठ 1–10 आज़माएँ",
      worldTips: {
        1: "हर साफ़ आवाज़ के लिए एक उंगली टैप करें। /v/ (ऊपर के दाँत होंठ पर) और /w/ (गोल होंठ) में फ़र्क़ रखें।",
        2: "तुकबंदी वाले हिस्से को एक साथ गूँज की तरह दोहराएँ, फिर बस पहला अक्षर बदलकर पढ़ें।",
        3: "पहले prefix या suffix हटाएँ, मूल शब्द पढ़ें, फिर दोनों को जोड़कर बोलें।",
        4: "पढ़ने से पहले vowel team या silent-e पहचानें ताकि बच्चा अंदाज़ा न लगाए।",
        5: "बड़े शब्द को दो छोटे टुकड़ों में बाँटें और फिर दोनों को मिलाकर पढ़ें।",
        6: "बच्चे को खुद चुनने दें कि कौन-सी ट्रिक काम करेगी और पूछें क्यों!"
      }
    },
    id: {
      navWorlds: "6 Dunia Hewan",
      navPricing: "Harga",
      navMap: "Peta Petualangan",
      navLogin: "Login Orang Tua",
      navStart: "Mulai Gratis →",
      heroHeadline: "Petualangan membaca seru untuk si kecil.",
      heroCtaFree: "Coba Pelajaran 1–10 Gratis →",
      heroCtaWorlds: "Jelajahi 6 Dunia",
      heroNoCard: "Tanpa kartu kredit untuk Pelajaran 1–10",
      parentGuide: "Panduan Orang Tua",
      hideParentGuide: "Tutup Panduan",
      parentZone: "Area Orang Tua",
      printVault: "Lembar Cetak Hadiah",
      dailyWarmup: "Pemanasan Bunyi 2 Menit",
      hearBtn: "Dengar Petunjuk",
      nextBtn: "Langkah Berikutnya →",
      backBtn: "← Kembali",
      finishBtn: "Rayakan & Simpan →",
      step1Title: "Ketuk Setiap Bunyi & Kata!",
      step1Prompt: "Ketuk setiap kotak huruf untuk mendengar bunyinya, lalu ketuk semua kata!",
      step2Title: "Dengar & Tangkap Katanya!",
      step2Prompt: "Tekan dengar, lalu pilih kartu kata yang cocok!",
      step3Title: "Ucapkan Dengan Lantang!",
      step3Prompt: "Tekan tombol mikrofon oranye dan ucapkan setiap kata dengan jelas.",
      step4Title: "Baca Cerita Mini & Kuis!",
      step4Prompt: "Dengarkan dan ikuti ceritanya, lalu jawab kuis dengan tombol speaker.",
      step5Title: "Bintang Membaca Hebat!",
      step5Prompt: "Kamu berhasil membuka lembar hadiah dan 2 kartu koleksi!",
      greatJob: "Bagus sekali!",
      tryAgain: "Hampir benar! Dengar lagi dan coba sekali lagi.",
      listenWord: "Dengar Kata",
      readStory: "Baca Cerita",
      slowEcho: "Mode Lambat",
      printRewardBtn: "Cetak Lembar & 2 Kartu Saya",
      nextLessonBtn: "Pelajaran Berikutnya →",
      backToMap: "← Peta Petualangan",
      parentGateTitle: "Verifikasi Orang Tua",
      parentGateDesc: "Minta orang dewasa menjawab soal hitungan singkat ini untuk melanjutkan.",
      parentGateWrong: "Belum tepat—minta orang dewasa mencoba lagi!",
      parentGateConfirm: "Buka",
      consentLabel: "Saya adalah orang tua/wali yang menyetujui pembuatan profil belajar anak yang aman ini.",
      createAccount: "Buat Akun Keluarga Gratis",
      signInTab: "Masuk",
      magicLinkTab: "Tautan Ajaib",
      guestBtn: "Coba Pelajaran 1–10 sebagai Tamu",
      worldTips: {
        1: "Ketuk satu jari untuk setiap bunyi huruf yang jelas, lalu gabungkan menjadi kata utuh.",
        2: "Ulangi akhiran berima bersama seperti gema, lalu ganti bunyi awalnya saja.",
        3: "Pisahkan awalan/akhiran terlebih dahulu, baca kata dasar, lalu satukan kembali.",
        4: "Cari pasangan vokal atau silent-e sebelum membaca agar anak tidak menebak.",
        5: "Bagi kata panjang menjadi dua potongan kecil yang mudah dibaca.",
        6: "Biarkan anak memilih strategi hewan yang tepat dan menjelaskan alasannya!"
      }
    },
    zh: {
      navWorlds: "6大动物世界",
      navPricing: "价格",
      navMap: "冒险地图",
      navLogin: "家长登录",
      navStart: "免费开始 →",
      heroHeadline: "专为小小耳朵打造的快乐英语阅读冒险。",
      heroCtaFree: "免费体验第1–10课 →",
      heroCtaWorlds: "探索6大世界",
      heroNoCard: "第1–10课无需绑定银行卡",
      parentGuide: "家长指南",
      hideParentGuide: "隐藏指南",
      parentZone: "家长专区",
      printVault: "已解锁打印奖励",
      dailyWarmup: "每日2分钟拼读热身",
      hearBtn: "听取说明",
      nextBtn: "下一步 →",
      backBtn: "← 返回",
      finishBtn: "庆祝并保存 →",
      step1Title: "点击每个音素和单词！",
      step1Prompt: "点击每个大字母方块听纯正发音，再点击下面的全部单词！",
      step2Title: "听音选词小游戏！",
      step2Prompt: "点击播放听单词，再选出正确的单词卡片！",
      step3Title: "大声读出来！",
      step3Prompt: "点击橙色麦克风按钮，清晰地读出每个单词。",
      step4Title: "迷你故事与小测验！",
      step4Prompt: "跟着语音朗读小故事，然后点击喇叭按钮完成小测验。",
      step5Title: "太棒了！阅读小明星！",
      step5Prompt: "你已解锁专属奖励纸和2张动物收藏卡！",
      greatJob: "读得真棒！",
      tryAgain: "再试一次！仔细听发音再说一遍。",
      listenWord: "听单词",
      readStory: "朗读故事",
      slowEcho: "慢速跟读",
      printRewardBtn: "打印我的奖励纸和2张卡片",
      nextLessonBtn: "开始下一课 →",
      backToMap: "← 冒险地图",
      parentGateTitle: "家长验证",
      parentGateDesc: "请家长回答这道简单的乘法题以继续。",
      parentGateWrong: "不太对哦，请家长再试一次！",
      parentGateConfirm: "解锁",
      consentLabel: "本人为家长或法定监护人，同意创建此无广告的儿童安全阅读档案。",
      createAccount: "创建免费家庭账号",
      signInTab: "登录",
      magicLinkTab: "邮件快捷登录",
      guestBtn: "访客体验第1–10课",
      worldTips: {
        1: "每读一个清脆的音素就点一根手指，再连贯滑读拼出单词。",
        2: "像回声一样齐读押韵词尾，只替换开头辅音练习快速解码。",
        3: "先剥离前缀或后缀，读出词根，再把两部分拼合起来。",
        4: "朗读前先找出元音组合或静音e，避免孩子看图猜词。",
        5: "把长单词拆成两个熟悉的小块，再连贯读出。",
        6: "让孩子自己选择动物策略并说出为什么这样拼读！"
      }
    },
    tr: {
      navWorlds: "6 Hayvan Dünyası",
      navPricing: "Fiyatlar",
      navMap: "Macera Haritası",
      navLogin: "Veli Girişi",
      navStart: "Ücretsiz Başla →",
      heroHeadline: "Küçük kulaklar için neşeli İngilizce okuma macerası.",
      heroCtaFree: "1–10. Dersleri Ücretsiz Dene →",
      heroCtaWorlds: "6 Dünyayı Keşfet",
      heroNoCard: "1–10. dersler için kart gerekmez",
      parentGuide: "Veli Rehberi",
      hideParentGuide: "Rehberi Gizle",
      parentZone: "Veli Alanı",
      printVault: "Kazanılan Çıktılar",
      dailyWarmup: "Günlük 2 Dakika Ses Isınması",
      hearBtn: "Talimatı Dinle",
      nextBtn: "Sonraki Adım →",
      backBtn: "← Geri",
      finishBtn: "Kutla ve Kaydet →",
      step1Title: "Her Sese ve Kelimeye Dokun!",
      step1Prompt: "Her ses kartına dokunarak net sesini dinle, sonra tüm kelimeleri dinle!",
      step2Title: "Dinle ve Kelimeyi Yakala!",
      step2Prompt: "Kelimeyi dinle ve doğru kelime kartına dokun!",
      step3Title: "Yüksek Sesle Söyle!",
      step3Prompt: "Turuncu mikrofon düğmesine dokun ve her kelimeyi net söyle.",
      step4Title: "Mini Hikâye ve Test!",
      step4Prompt: "Hikâyeyi dinleyip takip et, ardından hoparlör düğmeleriyle testi çöz.",
      step5Title: "Harika Okuma Yıldızı!",
      step5Prompt: "Ödül sayfan ve 2 koleksiyon kartın açıldı!",
      greatJob: "Harika iş!",
      tryAgain: "Güzel deneme! Dikkatlice dinleyip tekrar dene.",
      listenWord: "Kelimeyi Dinle",
      readStory: "Hikâyeyi Oku",
      slowEcho: "Yavaş Tekrar",
      printRewardBtn: "Ödül Sayfamı ve 2 Kartı Yazdır",
      nextLessonBtn: "Sonraki Derse Başla →",
      backToMap: "← Macera Haritası",
      parentGateTitle: "Yetişkin Kontrolü",
      parentGateDesc: "Devam etmek için bir yetişkinden bu basit soruyu yanıtlamasını isteyin.",
      parentGateWrong: "Tam değil—lütfen tekrar deneyin!",
      parentGateConfirm: "Aç",
      consentLabel: "Bu reklamsız, güvenli çocuk okuma profilini oluşturmaya onay veren veli/vasiyim.",
      createAccount: "Ücretsiz Aile Hesabı Oluştur",
      signInTab: "Giriş Yap",
      magicLinkTab: "Sihirli Bağlantı",
      guestBtn: "Misafir Olarak 1–10. Dersleri Dene",
      worldTips: {
        1: "Her net ses için bir parmak dokunun, ardından kelimeyi akıcı birleştirin.",
        2: "Kafiyeli sonları yankı gibi tekrarlayın, yalnızca ilk sesi değiştirin.",
        3: "Önce ön eki veya son eki ayırın, kök kelimeyi okuyup tekrar birleştirin.",
        4: "Okumadan önce ünlü çiftini veya sessiz-e harfini bulun.",
        5: "Uzun kelimeleri iki küçük parçaya bölüp birleştirerek okuyun.",
        6: "Çocuğun doğru hayvan stratejisini kendisinin seçmesini destekleyin!"
      }
    },
    ar: {
      navWorlds: "٦ عوالم للحيوانات",
      navPricing: "الأسعار",
      navMap: "خريطة المغامرة",
      navLogin: "دخول ولي الأمر",
      navStart: "ابدأ مجاناً ←",
      heroHeadline: "مغامرات ممتعة لتعلّم قراءة الإنجليزية للصغار.",
      heroCtaFree: "جرّب الدروس ١–١٠ مجاناً ←",
      heroCtaWorlds: "استكشف العوالم الستة",
      heroNoCard: "لا حاجة لبطاقة للدروس ١–١٠",
      parentGuide: "دليل ولي الأمر",
      hideParentGuide: "إخفاء الدليل",
      parentZone: "منطقة ولي الأمر",
      printVault: "أوراق الطباعة المكتسبة",
      dailyWarmup: "إحماء يومي للأصوات (دقيقتان)",
      hearBtn: "استمع للتعليمات",
      nextBtn: "الخطوة التالية ←",
      backBtn: "→ رجوع",
      finishBtn: "احتفل واحفظ ←",
      step1Title: "اضغط على كل صوت وكلمة!",
      step1Prompt: "اضغط على كل مربع حرف للاستماع إلى الصوت الصحيح، ثم استمع لكل الكلمات!",
      step2Title: "استمع واختر الكلمة!",
      step2Prompt: "اضغط للاستماع ثم اختر البطاقة المطابقة!",
      step3Title: "انطقها بصوت عالٍ!",
      step3Prompt: "اضغط زر الميكروفون البرتقالي واقرأ كل كلمة بوضوح.",
      step4Title: "القصة القصيرة والاختبار!",
      step4Prompt: "استمع واقرأ مع القصة، ثم أجب عن السؤال باستخدام أزرار الصوت.",
      step5Title: "رائع! نجم القراءة!",
      step5Prompt: "لقد فتحت ورقة المكافأة وبطاقتي الجمع الخاصتين بك!",
      greatJob: "عمل رائع!",
      tryAgain: "محاولة جيدة! استمع جيداً وحاول مرة أخرى.",
      listenWord: "استمع للكلمة",
      readStory: "اقرأ القصة",
      slowEcho: "قراءة بطيئة",
      printRewardBtn: "اطبع ورقتي وبطاقتيّ",
      nextLessonBtn: "ابدأ الدرس التالي ←",
      backToMap: "→ خريطة المغامرة",
      parentGateTitle: "تحقق ولي الأمر",
      parentGateDesc: "اطلب من أحد الوالدين الإجابة عن هذا السؤال البسيط للمتابعة.",
      parentGateWrong: "إجابة غير صحيحة، حاول مرة أخرى!",
      parentGateConfirm: "فتح",
      consentLabel: "أنا ولي الأمر وأوافق على إنشاء ملف قراءة آمن وخالٍ من الإعلانات للطفل.",
      createAccount: "إنشاء حساب عائلي مجاني",
      signInTab: "تسجيل الدخول",
      magicLinkTab: "رابط سريع",
      guestBtn: "جرّب الدروس ١–١٠ كضيف",
      worldTips: {
        1: "انقر بإصبع واحد لكل صوت واضح ثم ادمج الأصوات بسلاسة.",
        2: "رددوا النهايات المتقافية معاً مثل الصدى، ثم بدّلوا الصوت الأول فقط.",
        3: "افصل البادئة أو اللاحقة أولاً، اقرأ الجذر ثم ادمجهما.",
        4: "ابحث عن أزواج الحروف المتحركة أو e الصامتة قبل القراءة.",
        5: "قسّم الكلمات الطويلة إلى جزأين سهلين ثم ادمجهما.",
        6: "دع الطفل يختار الاستراتيجية المناسبة ويشرح سبب نجاحها!"
      }
    },
    es: {
      navWorlds: "6 Mundos Animales",
      navPricing: "Precios",
      navMap: "Mapa de Aventuras",
      navLogin: "Acceso Familias",
      navStart: "Empezar Gratis →",
      heroHeadline: "Aventuras alegres para aprender a leer inglés.",
      heroCtaFree: "Prueba Lecciones 1–10 Gratis →",
      heroCtaWorlds: "Explora 6 Mundos",
      heroNoCard: "Sin tarjeta para las lecciones 1–10",
      parentGuide: "Guía para Padres",
      hideParentGuide: "Ocultar Guía",
      parentZone: "Zona de Padres",
      printVault: "Imprimibles Ganados",
      dailyWarmup: "Calentamiento Diario (2 min)",
      hearBtn: "Escuchar Instrucciones",
      nextBtn: "Siguiente Paso →",
      backBtn: "← Atrás",
      finishBtn: "Celebrar y Guardar →",
      step1Title: "¡Toca Cada Sonido y Palabra!",
      step1Prompt: "Toca cada ficha para escuchar su sonido puro y luego escucha todas las palabras.",
      step2Title: "¡Escucha y Atrapa la Palabra!",
      step2Prompt: "Pulsa escuchar y toca la tarjeta que coincide.",
      step3Title: "¡Dilo en Voz Alta!",
      step3Prompt: "Toca el botón naranja del micrófono y lee cada palabra con claridad.",
      step4Title: "¡Mini-Cuento y Quiz!",
      step4Prompt: "Escucha y sigue el cuento, luego responde usando los botones de audio.",
      step5Title: "¡Estrella de la Lectura!",
      step5Prompt: "¡Desbloqueaste tu hoja de premio y 2 tarjetas coleccionables!",
      greatJob: "¡Excelente trabajo!",
      tryAgain: "¡Buen intento! Escucha otra vez e inténtalo de nuevo.",
      listenWord: "Escuchar Palabra",
      readStory: "Leer Cuento",
      slowEcho: "Eco Lento",
      printRewardBtn: "Imprimir Mi Hoja y 2 Tarjetas",
      nextLessonBtn: "Siguiente Lección →",
      backToMap: "← Mapa de Aventuras",
      parentGateTitle: "Control para Adultos",
      parentGateDesc: "Pide a un adulto que resuelva esta multiplicación rápida para continuar.",
      parentGateWrong: "No es correcto—pide a un adulto que lo intente otra vez.",
      parentGateConfirm: "Desbloquear",
      consentLabel: "Soy padre, madre o tutor y autorizo crear este perfil infantil seguro y sin anuncios.",
      createAccount: "Crear Cuenta Familiar Gratis",
      signInTab: "Iniciar Sesión",
      magicLinkTab: "Enlace Mágico",
      guestBtn: "Probar Lecciones 1–10 como Invitado",
      worldTips: {
        1: "Toca un dedo por cada sonido puro y desliza suavemente para combinar la palabra.",
        2: "Repitan juntos la rima final como un eco y cambien solo el sonido inicial.",
        3: "Separen primero el prefijo o sufijo, lean la raíz y vuelvan a unirlos.",
        4: "Identifiquen las parejas vocales o la e silenciosa antes de leer.",
        5: "Dividan las palabras largas en dos bloques familiares y únanlos.",
        6: "¡Deja que tu hijo elija qué estrategia animal usar y explique por qué!"
      }
    }
  };

  function getLang() {
    try {
      var saved = localStorage.getItem(STORAGE_LANG);
      if (saved && STRINGS[saved]) return saved;
    } catch (e) {}
    return "en";
  }

  function isRtl(code) {
    var lang = code || getLang();
    var meta = LANGS.filter(function (l) { return l.code === lang; })[0];
    return Boolean(meta && meta.rtl);
  }

  function getSpeechLang(code) {
    var lang = code || getLang();
    var meta = LANGS.filter(function (l) { return l.code === lang; })[0];
    return (meta && meta.speech) || "en-US";
  }

  function applyDirection(code) {
    document.documentElement.dir = isRtl(code) ? "rtl" : "ltr";
    document.documentElement.setAttribute("data-lang", code);
  }

  function setLang(code) {
    var next = STRINGS[code] ? code : "en";
    try { localStorage.setItem(STORAGE_LANG, next); } catch (e) {}
    applyDirection(next);
    if (window.STORYPAWS_GATEKEEPER && typeof window.STORYPAWS_GATEKEEPER.setUiLang === "function") {
      window.STORYPAWS_GATEKEEPER.setUiLang(next);
    }
    return next;
  }

  function t(key, fallback) {
    var lang = getLang();
    var dict = STRINGS[lang] || STRINGS.en;
    if (dict && dict[key] !== undefined) return dict[key];
    if (STRINGS.en[key] !== undefined) return STRINGS.en[key];
    return fallback || key;
  }

  function getWorldTip(worldId) {
    var lang = getLang();
    var dict = STRINGS[lang] || STRINGS.en;
    return (dict.worldTips && dict.worldTips[worldId]) || STRINGS.en.worldTips[worldId] || "";
  }

  function renderSwitcher(container, onChange) {
    if (!container) return;
    var cur = getLang();
    var select = document.createElement("select");
    select.className = "lang-select";
    select.setAttribute("aria-label", "Choose interface language");
    select.innerHTML = LANGS.map(function (l) {
      return '<option value="' + l.code + '"' + (l.code === cur ? " selected" : "") + ">" + l.label + "</option>";
    }).join("");
    select.onchange = function () {
      var next = setLang(select.value);
      if (typeof onChange === "function") onChange(next);
    };
    container.innerHTML = "";
    container.appendChild(select);
  }

  applyDirection(getLang());

  window.STORYPAWS_I18N = {
    LANGS: LANGS,
    getLang: getLang,
    setLang: setLang,
    t: t,
    getWorldTip: getWorldTip,
    getSpeechLang: getSpeechLang,
    isRtl: isRtl,
    renderSwitcher: renderSwitcher
  };
})();
