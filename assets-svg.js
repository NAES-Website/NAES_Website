// =========================================================================
// StoryPaws v4 Cohesive 2D Vector Asset Library (Instant Load, Zero Emojis)
// - 6 custom 2D storybook animal mascots
// - 13 crisp SVG payment badges (UPI, GPay, PhonePe, Paytm, RuPay, PayID,
//   Apple Pay, Google Pay, Afterpay, Zip, Visa, Mastercard, PayPal)
// - Accessible UI icons
// =========================================================================
(function () {
  var mascots = {
    tiger: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tiger Tones mascot">' +
      '<rect width="120" height="120" rx="24" fill="#FFF0EC"/>' +
      '<circle cx="29" cy="34" r="14" fill="#FF8A5B" stroke="#13294B" stroke-width="3"/>' +
      '<circle cx="29" cy="34" r="7" fill="#FFD1BD"/>' +
      '<circle cx="91" cy="34" r="14" fill="#FF8A5B" stroke="#13294B" stroke-width="3"/>' +
      '<circle cx="91" cy="34" r="7" fill="#FFD1BD"/>' +
      '<ellipse cx="60" cy="68" rx="34" ry="30" fill="#FF7F50" stroke="#13294B" stroke-width="3"/>' +
      '<path d="M52 40l4 10 4-10 4 10 4-10" fill="none" stroke="#13294B" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M28 66h10M82 66h10M30 74h9M81 74h9" stroke="#13294B" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="60" cy="77" rx="18" ry="13" fill="#FFF9F0"/>' +
      '<circle cx="46" cy="61" r="4.5" fill="#13294B"/><circle cx="47.5" cy="59.5" r="1.5" fill="#FFFFFF"/>' +
      '<circle cx="74" cy="61" r="4.5" fill="#13294B"/><circle cx="75.5" cy="59.5" r="1.5" fill="#FFFFFF"/>' +
      '<path d="M55 71c0-3 10-3 10 0 0 3-5 6-5 6s-5-3-5-6z" fill="#13294B"/>' +
      '<path d="M52 80q8 7 16 0" fill="none" stroke="#13294B" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M35 92q25 14 50 0l-6 14q-19 8-38 0z" fill="#38BDF8" stroke="#13294B" stroke-width="2.5"/>' +
      '<circle cx="22" cy="92" r="6" fill="#FF6B4A"/><circle cx="38" cy="106" r="5" fill="#38BDF8"/><circle cx="96" cy="92" r="6" fill="#F5B700"/>' +
      '<circle cx="92" cy="18" r="2.5" fill="#F5B700"/><circle cx="102" cy="24" r="2" fill="#FF6B4A"/>' +
      '</svg>',

    elephant: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Elephant Echoes mascot">' +
      '<rect width="120" height="120" rx="24" fill="#E0F4FD"/>' +
      '<ellipse cx="26" cy="60" rx="20" ry="26" fill="#38BDF8" stroke="#13294B" stroke-width="3"/>' +
      '<ellipse cx="28" cy="60" rx="11" ry="16" fill="#FFC0B2"/>' +
      '<ellipse cx="94" cy="60" rx="20" ry="26" fill="#38BDF8" stroke="#13294B" stroke-width="3"/>' +
      '<ellipse cx="92" cy="60" rx="11" ry="16" fill="#FFC0B2"/>' +
      '<circle cx="60" cy="60" r="29" fill="#5ECBF9" stroke="#13294B" stroke-width="3"/>' +
      '<circle cx="48" cy="54" r="4.2" fill="#13294B"/><circle cx="49.5" cy="52.5" r="1.4" fill="#FFFFFF"/>' +
      '<circle cx="72" cy="54" r="4.2" fill="#13294B"/><circle cx="73.5" cy="52.5" r="1.4" fill="#FFFFFF"/>' +
      '<ellipse cx="42" cy="64" rx="5" ry="3" fill="#FF9E8A" opacity="0.7"/>' +
      '<ellipse cx="78" cy="64" rx="5" ry="3" fill="#FF9E8A" opacity="0.7"/>' +
      '<path d="M53 68c-2 15-1 28 11 28 7 0 9-6 6-10" fill="#5ECBF9" stroke="#13294B" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M98 22q10 10 0 20M105 16q16 16 0 32" fill="none" stroke="#F5B700" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M56 31q4-8 8 0" fill="none" stroke="#13294B" stroke-width="2.5" stroke-linecap="round"/>' +
      '</svg>',

    monkey: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Monkey Morphs mascot">' +
      '<rect width="120" height="120" rx="24" fill="#E7F9F1"/>' +
      '<circle cx="25" cy="56" r="13" fill="#9C6644" stroke="#13294B" stroke-width="3"/>' +
      '<circle cx="25" cy="56" r="7" fill="#F2CFA8"/>' +
      '<circle cx="95" cy="56" r="13" fill="#9C6644" stroke="#13294B" stroke-width="3"/>' +
      '<circle cx="95" cy="56" r="7" fill="#F2CFA8"/>' +
      '<circle cx="60" cy="54" r="30" fill="#9C6644" stroke="#13294B" stroke-width="3"/>' +
      '<path d="M40 50c0-11 20-12 20-2 0-10 20-9 20 2 0 15-9 26-20 26s-20-11-20-26z" fill="#F2CFA8"/>' +
      '<circle cx="49" cy="50" r="4" fill="#13294B"/><circle cx="50.5" cy="48.5" r="1.4" fill="#FFFFFF"/>' +
      '<circle cx="71" cy="50" r="4" fill="#13294B"/><circle cx="72.5" cy="48.5" r="1.4" fill="#FFFFFF"/>' +
      '<path d="M51 64q9 8 18 0" fill="none" stroke="#13294B" stroke-width="2.8" stroke-linecap="round"/>' +
      '<rect x="28" y="84" width="32" height="22" rx="6" fill="#FF6B4A" stroke="#13294B" stroke-width="2.5"/>' +
      '<circle cx="60" cy="95" r="5" fill="#FF6B4A"/>' +
      '<rect x="60" y="84" width="32" height="22" rx="6" fill="#10B981" stroke="#13294B" stroke-width="2.5"/>' +
      '<circle cx="60" cy="95" r="5" fill="#FF6B4A"/>' +
      '<path d="M56 24q6-9 10 0" fill="none" stroke="#13294B" stroke-width="2.8" stroke-linecap="round"/>' +
      '</svg>',

    peacock: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Peacock Pitches mascot">' +
      '<rect width="120" height="120" rx="24" fill="#FFF7DB"/>' +
      '<g stroke="#13294B" stroke-width="2">' +
      '<ellipse cx="60" cy="36" rx="11" ry="21" fill="#10B981"/>' +
      '<ellipse cx="38" cy="46" rx="11" ry="20" transform="rotate(-32 38 46)" fill="#0D9488"/>' +
      '<ellipse cx="82" cy="46" rx="11" ry="20" transform="rotate(32 82 46)" fill="#0D9488"/>' +
      '<ellipse cx="26" cy="68" rx="10" ry="18" transform="rotate(-62 26 68)" fill="#10B981"/>' +
      '<ellipse cx="94" cy="68" rx="10" ry="18" transform="rotate(62 94 68)" fill="#10B981"/>' +
      '</g>' +
      '<circle cx="60" cy="25" r="5" fill="#F5B700"/><circle cx="32" cy="36" r="4.5" fill="#F5B700"/><circle cx="88" cy="36" r="4.5" fill="#F5B700"/>' +
      '<circle cx="18" cy="62" r="4" fill="#38BDF8"/><circle cx="102" cy="62" r="4" fill="#38BDF8"/>' +
      '<ellipse cx="60" cy="84" rx="21" ry="22" fill="#0284C7" stroke="#13294B" stroke-width="3"/>' +
      '<circle cx="60" cy="59" r="17" fill="#0EA5E9" stroke="#13294B" stroke-width="3"/>' +
      '<circle cx="53" cy="56" r="3.4" fill="#13294B"/><circle cx="54" cy="55" r="1.2" fill="#FFFFFF"/>' +
      '<circle cx="67" cy="56" r="3.4" fill="#13294B"/><circle cx="68" cy="55" r="1.2" fill="#FFFFFF"/>' +
      '<polygon points="55,62 65,62 60,70" fill="#F5B700" stroke="#13294B" stroke-width="2"/>' +
      '<path d="M54 43l-3-8M60 42v-9M66 43l3-8" stroke="#13294B" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="51" cy="34" r="2.2" fill="#F5B700"/><circle cx="60" cy="32" r="2.2" fill="#FF6B4A"/><circle cx="69" cy="34" r="2.2" fill="#F5B700"/>' +
      '</svg>',

    panda: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Panda Puzzles mascot">' +
      '<rect width="120" height="120" rx="24" fill="#E7F9F1"/>' +
      '<circle cx="32" cy="34" r="13" fill="#13294B"/>' +
      '<circle cx="88" cy="34" r="13" fill="#13294B"/>' +
      '<ellipse cx="60" cy="64" rx="34" ry="31" fill="#FFFFFF" stroke="#13294B" stroke-width="3"/>' +
      '<ellipse cx="44" cy="58" rx="9" ry="11" transform="rotate(-12 44 58)" fill="#13294B"/>' +
      '<ellipse cx="76" cy="58" rx="9" ry="11" transform="rotate(12 76 58)" fill="#13294B"/>' +
      '<circle cx="45" cy="58" r="3.5" fill="#FFFFFF"/><circle cx="46" cy="57" r="1.4" fill="#13294B"/>' +
      '<path d="M71 58q5-5 10 0" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>' +
      '<ellipse cx="60" cy="70" rx="5" ry="3.5" fill="#13294B"/>' +
      '<path d="M53 77q7 6 14 0" fill="none" stroke="#13294B" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M35 89q25 13 50 0l-5 13q-20 8-40 0z" fill="#FF6B4A" stroke="#13294B" stroke-width="2.5"/>' +
      '<circle cx="42" cy="58" r="15" fill="rgba(56,189,248,0.18)" stroke="#B45309" stroke-width="3.5"/>' +
      '<line x1="30" y1="69" x2="18" y2="82" stroke="#B45309" stroke-width="5" stroke-linecap="round"/>' +
      '</svg>',

    dragon: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dragon Decisions mascot">' +
      '<rect width="120" height="120" rx="24" fill="#FFF0EC"/>' +
      '<path d="M22 66L10 54l16-4z" fill="#FF8A5B" stroke="#13294B" stroke-width="2.5"/>' +
      '<path d="M98 66l12-12-16-4z" fill="#FF8A5B" stroke="#13294B" stroke-width="2.5"/>' +
      '<path d="M40 32l-4-14 14 8zM80 32l4-14-14 8z" fill="#F5B700" stroke="#13294B" stroke-width="2.5"/>' +
      '<ellipse cx="60" cy="58" rx="30" ry="27" fill="#34D399" stroke="#13294B" stroke-width="3"/>' +
      '<circle cx="47" cy="54" r="9.5" fill="rgba(255,255,255,0.6)" stroke="#13294B" stroke-width="2.8"/>' +
      '<circle cx="73" cy="54" r="9.5" fill="rgba(255,255,255,0.6)" stroke="#13294B" stroke-width="2.8"/>' +
      '<line x1="56.5" y1="54" x2="63.5" y2="54" stroke="#13294B" stroke-width="2.8"/>' +
      '<circle cx="47" cy="54" r="3.4" fill="#13294B"/><circle cx="73" cy="54" r="3.4" fill="#13294B"/>' +
      '<path d="M51 70q9 7 18 0" fill="none" stroke="#13294B" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M32 82l28 8 28-8v22l-28 8-28-8z" fill="#F5B700" stroke="#13294B" stroke-width="2.5"/>' +
      '<line x1="60" y1="90" x2="60" y2="112" stroke="#13294B" stroke-width="2.2"/>' +
      '<circle cx="60" cy="18" r="3" fill="#F5B700"/><circle cx="24" cy="24" r="2.4" fill="#FF6B4A"/><circle cx="96" cy="24" r="2.4" fill="#38BDF8"/>' +
      '</svg>'
  };

  var payments = {
    upi: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="UPI"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><text x="45" y="23.5" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="14.5" font-weight="800" font-style="italic" fill="#13294B">UPI</text><polygon points="67,10 77,18 67,26" fill="#097939"/><polygon points="73,10 83,18 73,26" fill="#FF6B00" opacity="0.92"/></svg>',
    gpay: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GPay"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><circle cx="30" cy="18" r="7.5" fill="none" stroke="#4285F4" stroke-width="3" stroke-dasharray="12 36" stroke-dashoffset="-2"/><circle cx="30" cy="18" r="7.5" fill="none" stroke="#EA4335" stroke-width="3" stroke-dasharray="12 36" stroke-dashoffset="10"/><circle cx="30" cy="18" r="7.5" fill="none" stroke="#FBBC05" stroke-width="3" stroke-dasharray="11 36" stroke-dashoffset="22"/><circle cx="30" cy="18" r="7.5" fill="none" stroke="#34A853" stroke-width="3" stroke-dasharray="11 36" stroke-dashoffset="33"/><rect x="30" y="16.5" width="8" height="3" rx="1" fill="#4285F4"/><text x="64" y="23" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="13.5" font-weight="700" fill="#3C4043">GPay</text></svg>',
    phonepe: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PhonePe"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><circle cx="22" cy="18" r="9.5" fill="#5F259F"/><text x="22" y="22.5" text-anchor="middle" font-family="Arial,sans-serif" font-size="11.5" font-weight="800" fill="#FFFFFF">P</text><text x="66" y="23" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="12.5" font-weight="700" fill="#5F259F">PhonePe</text></svg>',
    paytm: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Paytm"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><text x="56" y="23.5" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="14.5" font-weight="800"><tspan fill="#002E6E">Pay</tspan><tspan fill="#00BAF2">tm</tspan></text></svg>',
    rupay: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RuPay"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><text x="45" y="23" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="13.5" font-weight="800" font-style="italic" fill="#1B3C73">RuPay</text><polygon points="74,11 82,18 74,25" fill="#F37021"/><polygon points="79,11 87,18 79,25" fill="#008053"/></svg>',
    payid: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PayID"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><rect x="17" y="10.5" width="15" height="15" rx="3.5" fill="#13294B"/><circle cx="24.5" cy="18" r="3" fill="#10B981"/><text x="64" y="23" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="13.5" font-weight="800" fill="#13294B">PayID</text></svg>',
    applePay: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Apple Pay"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><text x="56" y="23" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="13" font-weight="700" fill="#111827">Apple Pay</text></svg>',
    googlePay: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Google Pay"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><text x="56" y="22.5" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="12.5" font-weight="700"><tspan fill="#4285F4">G</tspan><tspan fill="#EA4335">o</tspan><tspan fill="#FBBC05">o</tspan><tspan fill="#4285F4">g</tspan><tspan fill="#34A853">l</tspan><tspan fill="#EA4335">e</tspan><tspan fill="#3C4043"> Pay</tspan></text></svg>',
    afterpay: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Afterpay"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#B2FCE4" stroke="#8CEBD0" stroke-width="1.5"/><text x="51" y="22.5" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="12.5" font-weight="800" fill="#000000">afterpay</text><path d="M84 14l4.5 2.5L84 19m5-2.5L84.5 19 89 21.5" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    zip: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zip"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><polygon points="40,11 72,11 68,25 36,25" fill="#AA8FFF" opacity="0.28"/><text x="56" y="23.5" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="16" font-weight="900" font-style="italic" fill="#1B0E3F">zip</text></svg>',
    visa: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Visa"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><text x="56" y="24" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="16" font-weight="900" font-style="italic" fill="#1434CB" letter-spacing="1">VISA</text></svg>',
    mastercard: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mastercard"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><circle cx="48" cy="18" r="9" fill="#EB001B"/><circle cx="64" cy="18" r="9" fill="#F79E1B" opacity="0.88"/></svg>',
    paypal: '<svg viewBox="0 0 112 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PayPal"><rect x="0.75" y="0.75" width="110.5" height="34.5" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><text x="56" y="23" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="13.5" font-weight="800" font-style="italic"><tspan fill="#003087">Pay</tspan><tspan fill="#0079C1">Pal</tspan></text></svg>'
  };

  var icons = {
    paw: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="6.5" cy="9.5" r="2.1"/><circle cx="10.2" cy="6.2" r="2.1"/><circle cx="14.4" cy="6.2" r="2.1"/><circle cx="17.8" cy="9.7" r="2.1"/><path d="M12 11.4c-3.1 0-5.8 2.4-5.8 5.1 0 1.9 1.4 3.1 3.3 3.1.9 0 1.7-.3 2.5-.3s1.6.3 2.5.3c1.9 0 3.3-1.2 3.3-3.1 0-2.7-2.7-5.1-5.8-5.1z"/></svg>',
    sound: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.5a9.5 9.5 0 0 1 0 13"/></svg>',
    mic: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>',
    mute: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
    play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    lock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    flame: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 4-2 5-2 9a2 2 0 0 0 4 0c0-2-1-3-1-5 3 2 5 5.5 5 9a6 6 0 1 1-12 0c0-4 2.5-8 6-13z"/></svg>',
    shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z"/><polyline points="9 12 11 14 15 10"/></svg>',
    star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
    menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    arrowDown: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="6 13 12 19 18 13"/></svg>'
  };

  var logoUid = 0;

  function buildLogoMark(uid) {
    var bgId = "spBg" + uid;
    var shineId = "spSh" + uid;
    return '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="' + bgId + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#FF8C5A"/>' +
          '<stop offset="52%" stop-color="#FF5A36"/>' +
          '<stop offset="100%" stop-color="#DF3E20"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + shineId + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
          '<stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.30"/>' +
          '<stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Signature rounded squircle emblem with subtle rim
      '<rect x="1" y="1" width="62" height="62" rx="18" fill="url(#' + bgId + ')"/>' +
      '<rect x="2.5" y="2.5" width="59" height="59" rx="16.5" fill="none" stroke="#FFF9F0" stroke-opacity="0.28" stroke-width="1.5"/>' +
      '<path d="M18 2.5h28a15.5 15.5 0 0 1 15.5 15.5v9c-14 7-35 7-59 0v-9A15.5 15.5 0 0 1 18 2.5z" fill="url(#' + shineId + ')"/>' +
      // 4 sculpted paw-toe pads arcing above the open storybook
      '<ellipse cx="17.5" cy="26.5" rx="4.6" ry="5.9" transform="rotate(-24 17.5 26.5)" fill="#FFF9F0"/>' +
      '<ellipse cx="26.8" cy="18.2" rx="4.8" ry="6.4" transform="rotate(-9 26.8 18.2)" fill="#FFF9F0"/>' +
      '<ellipse cx="37.2" cy="18.2" rx="4.8" ry="6.4" transform="rotate(9 37.2 18.2)" fill="#FFF9F0"/>' +
      '<ellipse cx="46.5" cy="26.5" rx="4.6" ry="5.9" transform="rotate(24 46.5 26.5)" fill="#FFF9F0"/>' +
      // Golden 4-point sparkle star above the center spine
      '<path d="M32 7.5l1.35 3.15 3.15 1.35-3.15 1.35L32 16.5l-1.35-3.15-3.15-1.35 3.15-1.35z" fill="#FFD166"/>' +
      // Golden book cover base
      '<path d="M10.5 38.5c6.5-3 14.5-2.8 21.5 1.5 7-4.3 15-4.5 21.5-1.5 1.3.6 2 1.8 2 3.1v10.2c0 1.7-1.7 2.8-3.3 2.1-6.5-2.8-13.7-2.4-20.2 1.4-6.5-3.8-13.7-4.2-20.2-1.4-1.6.7-3.3-.4-3.3-2.1V41.6c0-1.3.7-2.5 2-3.1z" fill="#F5B700"/>' +
      // Open cream storybook pages forming the central paw pad
      '<path d="M12.5 36.2c6.2-2.6 13.4-2.2 19.5 1.9 6.1-4.1 13.3-4.5 19.5-1.9 1.1.5 1.8 1.5 1.8 2.7v9.4c0 1.2-1.2 2-2.3 1.5-6.1-2.5-13-2.2-19 1.6-6-3.8-12.9-4.1-19-1.6-1.1.5-2.3-.3-2.3-1.5v-9.4c0-1.2.7-2.2 1.8-2.7z" fill="#FFF9F0"/>' +
      // Subtle navy spine crease + golden bookmark ribbon
      '<path d="M32 38.1v13.2" stroke="#13294B" stroke-opacity="0.22" stroke-width="1.9" stroke-linecap="round"/>' +
      '<path d="M37.5 35.6h5v8.2l-2.5-2-2.5 2z" fill="#F5B700"/>' +
      // Gentle page-text accents
      '<path d="M16.5 41.2c3.8-1 7.6-.8 11 .8M16.5 45.2c3.2-.8 6.4-.6 9.2.6" stroke="#13294B" stroke-opacity="0.16" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M47.5 45.2c-3.2-.8-6.4-.6-9.2.6" stroke="#13294B" stroke-opacity="0.16" stroke-width="1.6" stroke-linecap="round"/>' +
    '</svg>';
  }

  function renderBrandLogo(subtitle) {
    logoUid += 1;
    var uid = logoUid;
    var swId = "spSw" + uid;
    var subHtml = subtitle ? '<span class="brand-sub">' + subtitle + '</span>' : '';
    return '<span class="brand-emblem" aria-hidden="true">' + buildLogoMark(uid) + '</span>' +
      '<span class="brand-lockup">' +
        '<span class="brand-wordmark">' +
          '<span class="brand-story">Story</span><span class="brand-paws">Paws</span>' +
          '<svg class="brand-swoosh" viewBox="0 0 112 10" preserveAspectRatio="none" aria-hidden="true">' +
            '<defs><linearGradient id="' + swId + '" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#F5B700"/><stop offset="100%" stop-color="#FF5A36"/></linearGradient></defs>' +
            '<path d="M2 7.5C32 1.2 78 1.2 110 6.8" fill="none" stroke="url(#' + swId + ')" stroke-width="3.2" stroke-linecap="round"/>' +
          '</svg>' +
        '</span>' +
        subHtml +
      '</span>';
  }

  function renderSiteFooter() {
    return '<div class="container">' +
      '<div class="footer-evidence-grid" aria-label="Curriculum origins and reading research">' +
        '<section class="footer-card">' +
          '<span class="pill pill-coral" style="align-self:flex-start;">Curriculum Origins</span>' +
          '<h3>Where Our Lessons Come From</h3>' +
          '<p>Built from Canadian elementary Structured Literacy classroom practice and the Ontario Language Curriculum, adapted into 100 playful, 10-minute home lessons backed by the NAES Structured Literacy Standard.</p>' +
        '</section>' +
        '<section class="footer-card">' +
          '<span class="pill pill-sky" style="align-self:flex-start;">Science of Reading</span>' +
          '<h3>The Curriculum We Use</h3>' +
          '<p>Explicit systematic synthetic phonics, sound-to-letter mapping, morphology (prefixes &amp; suffixes), and syllable decoding across 6 animal worlds—teaching children to read every word accurately without guessing.</p>' +
        '</section>' +
        '<section class="footer-card">' +
          '<span class="pill pill-emerald" style="align-self:flex-start;">Published Research</span>' +
          '<h3>Data Showing It Works</h3>' +
          '<ul class="evidence-list">' +
            '<li><span class="evidence-stat">+5 Months</span><span>Average extra reading progress per year from systematic phonics <em>(Education Endowment Foundation Toolkit)</em>.</span></li>' +
            '<li><span class="evidence-stat">~95%</span><span>Of children can reach grade-level reading with explicit Structured Literacy <em>(OHRC Right to Read Inquiry, 2022)</em>.</span></li>' +
            '<li><span class="evidence-stat">0.41–0.74</span><span>Verified early-grade reading effect size for systematic phonics <em>(U.S. National Reading Panel meta-analysis)</em>.</span></li>' +
          '</ul>' +
        '</section>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<div class="footer-brand">' +
          '<span class="brand" style="pointer-events:none;">' + renderBrandLogo("") + '</span>' +
          '<span class="pill pill-navy">Backed by the NAES Structured Literacy Standard</span>' +
        '</div>' +
        '<nav class="footer-links" aria-label="Footer navigation">' +
          '<a href="index.html">Home</a>' +
          '<a href="dashboard.html">Storybook Zoo</a>' +
          '<a href="partners.html">Partners &amp; Schools</a>' +
          '<a href="phonics-india.html">India</a>' +
          '<a href="phonics-china.html">China</a>' +
          '<a href="belajar-membaca-indonesia.html">Indonesia</a>' +
          '<a href="ingles-brasil.html">Brazil</a>' +
          '<a href="ingles-mexico.html">Mexico</a>' +
          '<a href="english-reading-south-asia-africa.html">PK / NG / BD / ET</a>' +
          '<a href="login.html">Parent Login</a>' +
          '<a href="privacy.html">Privacy Policy</a>' +
          '<a href="terms.html">Terms of Service</a>' +
          '<a href="mailto:rleasa@gmail.com">rleasa@gmail.com</a>' +
        '</nav>' +
      '</div>' +
    '</div>';
  }

  window.STORYPAWS_ASSETS = {
    mascots: mascots,
    payments: payments,
    icons: icons,
    renderBrandLogo: renderBrandLogo,
    renderSiteFooter: renderSiteFooter,
    renderPaymentBadges: function (keys) {
      return (keys || []).map(function (k) {
        return '<span class="pay-badge">' + (payments[k] || "") + '</span>';
      }).join("");
    }
  };
})();