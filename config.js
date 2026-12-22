// =========================================================================
// StoryPaws v8 Configuration
// Linked Gmail Support: support@storypawsreading.com
// Webhook Endpoint: Supabase Edge Function (Stripe + Razorpay)
// =========================================================================
window.STORYPAWS_CONFIG = {
  brandName: "StoryPaws",
  tagline: "Science of Reading • English Reading Fundamentals",
  standardBadge: "Backed by the NAES Structured Literacy Standard",
  supportEmail: "support@storypawsreading.com",
  webhookUrl: "https://jfoujcqbvfkpuzpdvqxe.supabase.co/functions/v1/storypaws-webhook-ops",
  release: "storypaws@8.6.1",
  freeLessonsCount: 10,

  // Top 10 Most Populous Stripe-Supported Countries (~4.7B people)
  // Note: #9 Russia (RUB) is blocked by Stripe/Visa/Mastercard sanctions on Canadian accounts,
  // so slot #10 is Mexico (#11 globally, #10 Stripe-payable).
  checkout: {
    defaultRegion: "US",
    regional: {
      IN: {
        code: "IN",
        provider: "stripe",
        shortLabel: "India (₹)",
        name: "India",
        freePrice: "₹0",
        price: "₹499/mo",
        monthlyAmount: "₹499",
        annual: "₹2,999/yr",
        savings: "Save 50%",
        tutorAnchor: "vs ₹3,500–₹6,000/mo private phonics tuition",
        framework: "CBSE, ICSE & IB Early Years",
        coachingNote: "Includes parent coaching on common sound transfers (/v/ vs /w/, /th/, and crisp short vowels).",
        paymentText: "Visa, Mastercard, Apple Pay & Google Pay (via Stripe)",
        badges: ["visa", "mastercard", "applePay", "googlePay"],
        url: "https://buy.stripe.com/bJe3cx1TAdKHbtr2Uq5kk03"
      },
      CN: {
        code: "CN",
        provider: "stripe",
        shortLabel: "China (¥)",
        name: "China",
        freePrice: "¥0",
        price: "¥39/mo",
        monthlyAmount: "¥39",
        annual: "¥299/yr",
        savings: "Save 36%",
        tutorAnchor: "vs ¥800–¥2,000/mo private English phonics classes",
        framework: "Science of Reading & International Phonics",
        coachingNote: "Guides Mandarin & Cantonese learners on English /th/, /r/ vs /l/, short vowels, and final consonants.",
        paymentText: "Visa, Mastercard, Apple Pay & Google Pay (via Stripe)",
        badges: ["visa", "mastercard", "applePay", "googlePay"],
        url: "https://buy.stripe.com/aFa7sN2XEgWTgNL9iO5kk06"
      },
      US: {
        code: "US",
        provider: "stripe",
        shortLabel: "USA ($)",
        name: "United States",
        freePrice: "$0",
        price: "$19/mo",
        monthlyAmount: "$19",
        annual: "$99/yr",
        savings: "Save 56%",
        tutorAnchor: "vs $50–$80/hr reading tutoring",
        framework: "Science of Reading & Structured Literacy",
        coachingNote: "Explicit synthetic phonics for beginning & ESL readers across all 6 animal decoding worlds.",
        paymentText: "Visa, Mastercard, Apple Pay & Google Pay (via Stripe)",
        badges: ["visa", "mastercard", "applePay", "googlePay"],
        url: "https://buy.stripe.com/8x228t41I6if0ONamS5kk00"
      },
      ID: {
        code: "ID",
        provider: "stripe",
        shortLabel: "Indonesia (Rp)",
        name: "Indonesia",
        freePrice: "Rp 0",
        price: "Rp 79.000/mo",
        monthlyAmount: "Rp 79.000",
        annual: "Rp 499.000/yr",
        savings: "Save 47%",
        tutorAnchor: "vs Rp 500.000–1.500.000/bln English phonics courses",
        framework: "Kurikulum Merdeka & Early English Phonics",
        coachingNote: "Includes clear sound guides for English vowels, /th/, and consonant blends vs Bahasa Indonesia.",
        paymentText: "Visa, Mastercard, Apple Pay & Google Pay (via Stripe)",
        badges: ["visa", "mastercard", "applePay", "googlePay"],
        url: "https://buy.stripe.com/28E7sN1TAayvbtr3Yu5kk04"
      },
      PK: {
        code: "PK",
        provider: "stripe",
        shortLabel: "Pakistan (Rs)",
        name: "Pakistan",
        freePrice: "Rs 0",
        price: "Rs 999/mo",
        monthlyAmount: "Rs 999",
        annual: "Rs 5,999/yr",
        savings: "Save 50%",
        tutorAnchor: "vs Rs 8,000–Rs 20,000/mo private English tuition",
        framework: "Cambridge, Oxford & Early English Phonics",
        coachingNote: "Supports Urdu & regional-language speakers on /v/ vs /w/, /th/, and crisp English short vowels.",
        paymentText: "Visa, Mastercard, Apple Pay & Google Pay (via Stripe)",
        badges: ["visa", "mastercard", "applePay", "googlePay"],
        url: "https://buy.stripe.com/aFa14p69Q21Z0ON8eK5kk07"
      },
      NG: {
        code: "NG",
        provider: "stripe",
        shortLabel: "Nigeria (₦)",
        name: "Nigeria",
        freePrice: "₦0",
        price: "₦4,900/mo",
        monthlyAmount: "₦4,900",
        annual: "₦29,900/yr",
        savings: "Save 49%",
        tutorAnchor: "vs ₦30,000–₦80,000/mo private phonics coaching",
        framework: "British/International Early Literacy & Phonics",
        coachingNote: "Builds fast, confident decoding with gentle guidance on vowel length and consonant clusters.",
        paymentText: "Visa, Mastercard, Apple Pay & Google Pay (via Stripe)",
        badges: ["visa", "mastercard", "applePay", "googlePay"],
        url: "https://buy.stripe.com/cNi28t1TA0XVcxv3Yu5kk08"
      },
      BR: {
        code: "BR",
        provider: "stripe",
        shortLabel: "Brazil (R$)",
        name: "Brazil",
        freePrice: "R$0",
        price: "R$29/mo",
        monthlyAmount: "R$29",
        annual: "R$179/yr",
        savings: "Save 49%",
        tutorAnchor: "vs R$250–R$600/mês private English courses",
        framework: "Bilingual Early Years & Synthetic Phonics",
        coachingNote: "Helps Portuguese speakers master English /th/, final consonants, and short vs long vowels.",
        paymentText: "Visa, Mastercard, Apple Pay & Google Pay (via Stripe)",
        badges: ["visa", "mastercard", "applePay", "googlePay"],
        url: "https://buy.stripe.com/5kQ7sNfKq0XV0ON8eK5kk09"
      },
      BD: {
        code: "BD",
        provider: "stripe",
        shortLabel: "Bangladesh (৳)",
        name: "Bangladesh",
        freePrice: "৳0",
        price: "৳499/mo",
        monthlyAmount: "৳499",
        annual: "৳2,999/yr",
        savings: "Save 50%",
        tutorAnchor: "vs ৳3,000–৳8,000/mo private English coaching",
        framework: "English Medium & National Curriculum Phonics",
        coachingNote: "Guides Bengali speakers cleanly through /v/ vs /w/, /f/ vs /ph/, /s/ blends, and short vowels.",
        paymentText: "Visa, Mastercard, Apple Pay & Google Pay (via Stripe)",
        badges: ["visa", "mastercard", "applePay", "googlePay"],
        url: "https://buy.stripe.com/4gM28taq69ur5539iO5kk0a"
      },
      ET: {
        code: "ET",
        provider: "stripe",
        shortLabel: "Ethiopia (Br)",
        name: "Ethiopia",
        freePrice: "Br 0",
        price: "Br 499/mo",
        monthlyAmount: "Br 499",
        annual: "Br 2,999/yr",
        savings: "Save 50%",
        tutorAnchor: "vs Br 3,000–Br 7,000/mo private English tutoring",
        framework: "International & English-Medium Early Literacy",
        coachingNote: "Supports Amharic & Oromo speakers on English vowel pairs, /p/ vs /b/, and fluent decoding.",
        paymentText: "Visa, Mastercard, Apple Pay & Google Pay (via Stripe)",
        badges: ["visa", "mastercard", "applePay", "googlePay"],
        url: "https://buy.stripe.com/4gM00lcyeayveFDbqW5kk0b"
      },
      MX: {
        code: "MX",
        provider: "stripe",
        shortLabel: "Mexico (MX$)",
        name: "Mexico",
        freePrice: "MX$0",
        price: "MX$149/mo",
        monthlyAmount: "MX$149",
        annual: "MX$899/yr",
        savings: "Save 50%",
        tutorAnchor: "vs MX$1,200–MX$2,800/mes private English classes",
        framework: "Bilingual Phonics & Science of Reading",
        coachingNote: "Guides Spanish speakers on English short vowels, /v/ vs /b/, initial /s/ blends, and /th/.",
        paymentText: "Visa, Mastercard, Apple Pay & Google Pay (via Stripe)",
        badges: ["visa", "mastercard", "applePay", "googlePay"],
        url: "https://buy.stripe.com/28E5kF55M0XVgNL2Uq5kk0c"
      }
    }
  },

  // Sentry Production Monitoring (live project: education-yir/storypaws-web)
  sentry: {
    dsn: "https://740bbcb19ca503be5c3e22637927b974@o4512640440860672.ingest.us.sentry.io/4512640447741952",
    environment: "production",
    release: "storypaws@8.6.1",
    tracesSampleRate: 0.25
  },

  // Pre-recorded studio MP3 pack (set studioBaseUrl when Azure/OpenAI/ElevenLabs MP3s are uploaded)
  audio: {
    studioBaseUrl: "",
    preferStudioMp3: false
  },

  // Supabase cloud sync & autonomous ops telemetry (NAES-APP — Row-Level Security enabled)
  supabase: {
    url: "https://jfoujcqbvfkpuzpdvqxe.supabase.co",
    anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impmb3VqY3FidmZrcHV6cGR2cXhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQxMjY0OTMsImV4cCI6MjA4OTcwMjQ5M30.rqKM5rB9EThys0PxFwwwr1OhLaPGd6QdCfAAaQDdi44"
  }
};

// Backwards-compatible alias
window.NAES_CONFIG = window.STORYPAWS_CONFIG;