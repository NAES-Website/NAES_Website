window.STORYPAWS_CONFIG = {
  brandName: "StoryPaws",
  tagline: "Joyful Science-of-Reading Adventures for Ages 4–9",
  standardBadge: "Backed by the NAES Structured Literacy Standard",
  supportEmail: "support@storypawsreading.com",
  release: "storypaws@4.0.0",
  freeLessonsCount: 10,
  checkout: {
    defaultRegion: "IN",
    regional: {
      IN: { code: "IN", shortLabel: "India (₹)", name: "India", freePrice: "₹0", price: "₹499/mo", monthlyAmount: "₹499", annual: "₹2,999/yr", savings: "Save 50%", framework: "CBSE, ICSE & IB Early Years", coachingNote: "Includes parent coaching on common sound transfers (/v/ vs /w/, /th/, and crisp short vowels).", paymentText: "UPI, GPay, PhonePe, Paytm & RuPay", badges: ["upi", "gpay", "phonepe", "paytm", "rupay"], heroKey: "heroIndia", url: "https://YOUR-INDIA-CHECKOUT-LINK" },
      AU: { code: "AU", shortLabel: "Australia (A$)", name: "Australia", freePrice: "A$0", price: "A$19/mo", monthlyAmount: "A$19", annual: "A$99/yr", savings: "Save 56%", framework: "Science of Reading & InitiaLit Aligned", coachingNote: "Complements Australian InitiaLit phonics with clear phoneme audio and gentle accent notes.", paymentText: "PayID, Apple Pay, Google Pay, Afterpay & Zip", badges: ["payid", "applePay", "googlePay", "afterpay", "zip"], heroKey: "heroOceania", url: "https://YOUR-AUSTRALIA-CHECKOUT-LINK" },
      NZ: { code: "NZ", shortLabel: "New Zealand (NZ$)", name: "New Zealand", freePrice: "NZ$0", price: "NZ$21/mo", monthlyAmount: "NZ$21", annual: "NZ$109/yr", savings: "Save 56%", framework: "Better Start Literacy (BSLA) Aligned", coachingNote: "Supports NZ Structured Literacy (BSLA) with friendly guidance on short-vowel & rhotic-r accents.", paymentText: "PayID, Apple Pay, Google Pay, Afterpay & Zip", badges: ["payid", "applePay", "googlePay", "afterpay", "zip"], heroKey: "heroOceania", url: "https://YOUR-NZ-CHECKOUT-LINK" },
      GLOBAL: { code: "GLOBAL", shortLabel: "Global ($)", name: "Global (USD)", freePrice: "$0", price: "$19/mo", monthlyAmount: "$19", annual: "$99/yr", savings: "Save 56%", framework: "Science of Reading & Structured Literacy", coachingNote: "Works for families worldwide across all 6 animal decoding worlds.", paymentText: "Visa, Mastercard, Apple Pay, Google Pay & PayPal", badges: ["visa", "mastercard", "applePay", "googlePay", "paypal"], heroKey: "heroOceania", url: "https://YOUR-GLOBAL-CHECKOUT-LINK" }
    }
  },
  sentry: { dsn: "", environment: "production", release: "storypaws@4.0.0", tracesSampleRate: 0.25 },
  supabase: { url: "", anonKey: "" }
};
window.NAES_CONFIG = window.STORYPAWS_CONFIG;
