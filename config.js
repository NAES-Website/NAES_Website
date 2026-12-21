// =========================================================================
// StoryPaws v4 Configuration
// Update checkout URLs, Sentry DSN, and optional Supabase keys below.
// =========================================================================
window.STORYPAWS_CONFIG = {
  brandName: "StoryPaws",
  tagline: "Science of Reading • English Reading Fundamentals",
  standardBadge: "Backed by the NAES Structured Literacy Standard",
  supportEmail: "support@storypawsreading.com",
  release: "storypaws@5.0.0",
  freeLessonsCount: 10,

  // Regional pricing & checkout links (India, Australia, New Zealand, Global)
  checkout: {
    defaultRegion: "IN",
    regional: {
      IN: {
        code: "IN",
        shortLabel: "India (₹)",
        name: "India",
        freePrice: "₹0",
        price: "₹499/mo",
        monthlyAmount: "₹499",
        annual: "₹2,999/yr",
        savings: "Save 50%",
        framework: "CBSE, ICSE & IB Early Years",
        coachingNote: "Includes parent coaching on common sound transfers (/v/ vs /w/, /th/, and crisp short vowels).",
        paymentText: "UPI, GPay, PhonePe, Paytm & RuPay",
        badges: ["upi", "gpay", "phonepe", "paytm", "rupay"],
        url: "https://YOUR-INDIA-CHECKOUT-LINK"
      },
      AU: {
        code: "AU",
        shortLabel: "Australia (A$)",
        name: "Australia",
        freePrice: "A$0",
        price: "A$19/mo",
        monthlyAmount: "A$19",
        annual: "A$99/yr",
        savings: "Save 56%",
        framework: "Science of Reading & InitiaLit Aligned",
        coachingNote: "Complements Australian InitiaLit phonics with clear phoneme audio and gentle accent notes.",
        paymentText: "PayID, Apple Pay, Google Pay, Afterpay & Zip",
        badges: ["payid", "applePay", "googlePay", "afterpay", "zip"],
        url: "https://YOUR-AUSTRALIA-CHECKOUT-LINK"
      },
      NZ: {
        code: "NZ",
        shortLabel: "New Zealand (NZ$)",
        name: "New Zealand",
        freePrice: "NZ$0",
        price: "NZ$21/mo",
        monthlyAmount: "NZ$21",
        annual: "NZ$109/yr",
        savings: "Save 56%",
        framework: "Better Start Literacy (BSLA) Aligned",
        coachingNote: "Supports NZ Structured Literacy (BSLA) with friendly guidance on short-vowel & rhotic-r accents.",
        paymentText: "PayID, Apple Pay, Google Pay, Afterpay & Zip",
        badges: ["payid", "applePay", "googlePay", "afterpay", "zip"],
        url: "https://YOUR-NZ-CHECKOUT-LINK"
      },
      GLOBAL: {
        code: "GLOBAL",
        shortLabel: "Global ($)",
        name: "Global (USD)",
        freePrice: "$0",
        price: "$19/mo",
        monthlyAmount: "$19",
        annual: "$99/yr",
        savings: "Save 56%",
        framework: "Science of Reading & Structured Literacy",
        coachingNote: "Works for families worldwide across all 6 animal decoding worlds.",
        paymentText: "Visa, Mastercard, Apple Pay, Google Pay & PayPal",
        badges: ["visa", "mastercard", "applePay", "googlePay", "paypal"],
        url: "https://YOUR-GLOBAL-CHECKOUT-LINK"
      }
    }
  },

  // Sentry Production Monitoring (paste your DSN to activate live reporting)
  sentry: {
    dsn: "",
    environment: "production",
    release: "storypaws@5.0.0",
    tracesSampleRate: 0.25
  },

  // Pre-recorded studio MP3 pack (set studioBaseUrl when Azure/OpenAI/ElevenLabs MP3s are uploaded)
  audio: {
    studioBaseUrl: "",
    preferStudioMp3: false
  },

  // Supabase cloud sync (NAES-APP — Row-Level Security enabled)
  supabase: {
    url: "https://jfoujcqbvfkpuzpdvqxe.supabase.co",
    anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impmb3VqY3FidmZrcHV6cGR2cXhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQxMjY0OTMsImV4cCI6MjA4OTcwMjQ5M30.rqKM5rB9EThys0PxFwwwr1OhLaPGd6QdCfAAaQDdi44"
  }
};

// Backwards-compatible alias
window.NAES_CONFIG = window.STORYPAWS_CONFIG;
