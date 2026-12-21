window.NAES_CONFIG = {
  brandName: "NAES — The North American English Standard",
  tagline: "Learn to Read with Structured Literacy (Aligned with the Ontario Curriculum)",
  supportEmail: "hello@your-naes-domain.com",
  freeLessonsCount: 10,
  checkout: {
    globalMonthly: "https://YOUR-CHECKOUT-LINK/monthly",
    globalAnnual: "https://YOUR-CHECKOUT-LINK/annual",
    globalLifetime: "https://YOUR-CHECKOUT-LINK/lifetime",
    regional: {
      IN: { label: "India (INR · UPI / Card)", price: "₹499/mo", annual: "₹2,999/yr", methods: "UPI, Paytm, RuPay, Visa/MC", url: "https://YOUR-INDIA-CHECKOUT-LINK" },
      ID: { label: "Indonesia (IDR · QRIS / E-Wallet)", price: "Rp 79.000/mo", annual: "Rp 499.000/yr", methods: "QRIS, GoPay, OVO, DANA, Card", url: "https://YOUR-INDONESIA-CHECKOUT-LINK" },
      CN: { label: "China (CNY · Alipay / WeChat Pay)", price: "¥39/mo", annual: "¥249/yr", methods: "Alipay, WeChat Pay, UnionPay", url: "https://YOUR-CHINA-CHECKOUT-LINK" },
      TR: { label: "Turkey (TRY · Local Card)", price: "₺179/mo", annual: "₺1.199/yr", methods: "Visa/MC, Troy, Local Wallets", url: "https://YOUR-TURKEY-CHECKOUT-LINK" },
      EG: { label: "Egypt (EGP · Card / Fawry)", price: "EGP 249/mo", annual: "EGP 1.499/yr", methods: "Visa/MC, Meeza, Fawry", url: "https://YOUR-EGYPT-CHECKOUT-LINK" },
      GLOBAL: { label: "International (USD)", price: "$19/mo", annual: "$99/yr", methods: "Visa, Mastercard, Apple Pay, Google Pay, PayPal", url: "https://YOUR-CHECKOUT-LINK/monthly" }
    }
  },
  supabase: { url: "", anonKey: "" }
};
