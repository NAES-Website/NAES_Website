// =========================================================================
// StoryPaws v8 Configuration
// Linked Gmail Support: rleasa@gmail.com
// Webhook Endpoint: Supabase Edge Function (Stripe + Razorpay)
// =========================================================================
window.STORYPAWS_CONFIG = {
  brandName: "StoryPaws",
  tagline: "Science of Reading • English Reading Fundamentals",
  standardBadge: "Backed by the NAES Structured Literacy Standard",
  supportEmail: "rleasa@gmail.com",
  webhookUrl: "https://jfoujcqbvfkpuzpdvqxe.supabase.co/functions/v1/storypaws-webhook-ops",
  release: "storypaws@8.0.0",
  freeLessonsCount: 10,

  // Regional pricing & checkout links (India, Australia, New Zealand, Indonesia, Turkey, Global)
  checkout: {
    defaultRegion: "GLOBAL",
    regional: {
      IN: {
        code: "IN",
        provider: "razorpay",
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
        paymentText: "UPI, GPay, PhonePe, Paytm & RuPay (via Razorpay)",
        badges: ["upi", "gpay", "phonepe", "paytm", "rupay"],
        url: "https://YOUR-INDIA-CHECKOUT-LINK"
      },
      AU: {
        code: "AU",
        provider: "stripe",
        shortLabel: "Australia (A$)",
        name: "Australia",
        freePrice: "A$0",
        price: "A$19/mo",
        monthlyAmount: "A$19",
        annual: "A$99/yr",
        savings: "Save 56%",
        tutorAnchor: "vs A$60–A$90/hr private literacy tutoring",
        framework: "Science of Reading & InitiaLit Aligned",
        coachingNote: "Complements Australian InitiaLit phonics with clear phoneme audio and gentle accent notes.",
        paymentText: "PayID, Apple Pay, Google Pay, Afterpay & Zip (via Stripe)",
        badges: ["payid", "applePay", "googlePay", "afterpay", "zip"],
        url: "https://YOUR-AUSTRALIA-CHECKOUT-LINK"
      },
      NZ: {
        code: "NZ",
        provider: "stripe",
        shortLabel: "New Zealand (NZ$)",
        name: "New Zealand",
        freePrice: "NZ$0",
        price: "NZ$21/mo",
        monthlyAmount: "NZ$21",
        annual: "NZ$109/yr",
        savings: "Save 56%",
        tutorAnchor: "vs NZ$65–NZ$95/hr private literacy tutoring",
        framework: "Better Start Literacy (BSLA) Aligned",
        coachingNote: "Supports NZ Structured Literacy (BSLA) with friendly guidance on short-vowel & rhotic-r accents.",
        paymentText: "Apple Pay, Google Pay, Visa, Mastercard, Afterpay & Zip (via Stripe)",
        badges: ["applePay", "googlePay", "afterpay", "zip"],
        url: "https://YOUR-NZ-CHECKOUT-LINK"
      },
      ID: {
        code: "ID",
        provider: "midtrans_or_stripe",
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
        paymentText: "QRIS, GoPay, OVO, DANA, Visa & Mastercard",
        badges: ["visa", "mastercard"],
        url: "https://YOUR-INDONESIA-CHECKOUT-LINK"
      },
      TR: {
        code: "TR",
        provider: "iyzico_or_stripe",
        shortLabel: "Turkey (₺)",
        name: "Turkey",
        freePrice: "₺0",
        price: "₺199/mo",
        monthlyAmount: "₺199",
        annual: "₺1.199/yr",
        savings: "Save 50%",
        tutorAnchor: "vs ₺2.500–₺5.000/ay private English lessons",
        framework: "MEB & Cambridge Young Learners Aligned",
        coachingNote: "Helps Turkish learners master English /th/, /w/ vs /v/, and short vs long vowels.",
        paymentText: "Troy, Visa, Mastercard, Apple Pay & Google Pay",
        badges: ["visa", "mastercard"],
        url: "https://YOUR-TURKEY-CHECKOUT-LINK"
      },
      GLOBAL: {
        code: "GLOBAL",
        provider: "stripe",
        shortLabel: "Global ($)",
        name: "Global (USD)",
        freePrice: "$0",
        price: "$19/mo",
        monthlyAmount: "$19",
        annual: "$99/yr",
        savings: "Save 56%",
        tutorAnchor: "vs $50–$80/hr reading tutoring",
        framework: "Science of Reading & Structured Literacy",
        coachingNote: "Works for families worldwide across all 6 animal decoding worlds.",
        paymentText: "Visa, Mastercard, Apple Pay, Google Pay & PayPal (via Stripe)",
        badges: ["visa", "mastercard", "applePay", "googlePay", "paypal"],
        url: "https://YOUR-GLOBAL-CHECKOUT-LINK"
      }
    }
  },

  // Sentry Production Monitoring (paste your DSN to activate live reporting)
  sentry: {
    dsn: "",
    environment: "production",
    release: "storypaws@8.0.0",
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