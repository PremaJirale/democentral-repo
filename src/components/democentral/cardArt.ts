// Card pictures, copied exactly from the ART list in DemoCentral_18_demos.html.
// Design-only (not data). Keyed by demo slug.
//
// They are kept as SVG text, the same as in the HTML, and shown with dangerouslySetInnerHTML.
// That is safe here because this text is our own fixed code, never typed in by a visitor.

const S = '<svg viewBox="0 0 395 190" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'

export const CARD_ART: Record<string, string> = {
  'vision-count-ai':
    S +
    '<g fill="#b3c8e3" stroke="#1f5fbf" stroke-width="2"><rect x="75" y="55" width="70" height="98" rx="6" fill="none"/><path d="M82 150v-50a28 28 0 0156 0v50z"/><rect x="161" y="38" width="70" height="115" rx="6" fill="none"/><path d="M168 150v-70a28 28 0 0156 0v70z"/><rect x="247" y="62" width="70" height="91" rx="6" fill="none"/><path d="M254 150v-44a28 28 0 0156 0v44z"/></g></svg>',
  'vision-inspect-ai':
    S +
    '<rect x="111" y="54" width="82" height="82" rx="6" fill="none" stroke="#3f7a1f" stroke-width="2.5"/><rect x="118" y="61" width="68" height="68" rx="5" fill="#b3c8e3"/><rect x="110" y="30" width="42" height="18" rx="4" fill="#3f7a1f"/><text x="131" y="43" fill="#fff" font-size="10" font-weight="700" text-anchor="middle" font-family="Inter">Pass</text><rect x="199" y="54" width="82" height="82" rx="6" fill="none" stroke="#ea7a2c" stroke-width="2.5"/><rect x="206" y="61" width="68" height="68" rx="5" fill="#b3c8e3"/><path d="M228 102l22-12" stroke="#d63c31" stroke-width="3" stroke-linecap="round"/><rect x="198" y="30" width="54" height="18" rx="4" fill="#ea7a2c"/><text x="225" y="43" fill="#2a1200" font-size="10" font-weight="700" text-anchor="middle" font-family="Inter">Review</text></svg>',
  'spatial-iq-ai':
    S +
    '<path d="M110 140l88-40 88 40-88 40z" fill="#b3c8e3" opacity=".6"/><path d="M110 140V70l88-40 88 40v70" fill="none" stroke="#1f5fbf" stroke-width="2"/><path d="M198 30v110" stroke="#1f5fbf" stroke-width="2" stroke-dasharray="4 4"/><path d="M96 70v70M90 70h12M90 140h12" stroke="#d63c31" stroke-width="2"/><rect x="292" y="92" width="58" height="20" rx="4" fill="#1f5fbf"/><text x="321" y="106" fill="#fff" font-size="10" font-weight="700" text-anchor="middle" font-family="Inter">480 m²</text></svg>',
  'arch-plan-ai':
    S +
    '<rect x="70" y="40" width="110" height="110" rx="4" fill="#fff" stroke="#9aa5b5" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M80 50h90v90H80zM80 95h45v45M125 50v30" fill="none" stroke="#9aa5b5" stroke-width="2"/><path d="M190 95h24M206 87l8 8-8 8" fill="none" stroke="#1f5fbf" stroke-width="2.5" stroke-linecap="round"/><rect x="224" y="40" width="110" height="110" rx="4" fill="#e5edf7" stroke="#1f5fbf" stroke-width="2"/><path d="M234 50h90v90h-90zM234 95h45v45M279 50v30" fill="none" stroke="#1f5fbf" stroke-width="2.5"/><circle cx="234" cy="50" r="3" fill="#d63c31"/><circle cx="324" cy="140" r="3" fill="#d63c31"/></svg>',
  'safety-ppe-detection':
    S +
    '<circle cx="160" cy="78" r="18" fill="#b3c8e3"/><path d="M138 72a22 20 0 0144 0z" fill="#f2b705"/><path d="M130 160v-40a30 26 0 0160 0v40z" fill="#ea7a2c"/><path d="M146 112v48M174 112v48" stroke="#f2b705" stroke-width="4"/><rect x="118" y="48" width="84" height="120" rx="6" fill="none" stroke="#3f7a1f" stroke-width="2.5"/><g transform="translate(232 70)"><rect width="110" height="26" rx="5" fill="#fff" stroke="#3f7a1f"/><text x="12" y="17" font-size="11" font-family="Inter" fill="#1a1a1a">Helmet ✓</text><rect y="36" width="110" height="26" rx="5" fill="#fff" stroke="#3f7a1f"/><text x="12" y="53" font-size="11" font-family="Inter" fill="#1a1a1a">Vest ✓</text></g></svg>',
  'intrusion-detection-system':
    S +
    '<rect x="60" y="34" width="275" height="122" rx="8" fill="#dfe6ef" stroke="#1f5fbf" stroke-width="2"/><path d="M200 34v122" stroke="#d63c31" stroke-width="2.5" stroke-dasharray="6 5"/><rect x="200" y="34" width="135" height="122" fill="#d63c31" opacity=".08"/><circle cx="252" cy="88" r="10" fill="#14180f"/><path d="M238 140v-22a14 14 0 0128 0v22z" fill="#14180f"/><rect x="226" y="68" width="52" height="82" fill="none" stroke="#d63c31" stroke-width="2.5"/><rect x="214" y="44" width="76" height="18" rx="4" fill="#d63c31"/><text x="252" y="57" fill="#fff" font-size="10" font-weight="700" text-anchor="middle" font-family="Inter">Restricted</text><circle cx="78" cy="50" r="5" fill="#d63c31"/></svg>',
  'predictive-maintenance':
    S +
    '<path d="M68 70h250" stroke="#d63c31" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M68 150l40-10 28 6 34-14 38 2 32-14 40-22 38-20v108H68z" fill="#ea7a2c" opacity=".18"/><path d="M68 150l40-10 28 6 34-14 38 2 32-14 40-22 38-20" fill="none" stroke="#ea7a2c" stroke-width="3" stroke-linejoin="round"/><circle cx="318" cy="68" r="12" fill="#d63c31" opacity=".25"/><circle cx="318" cy="68" r="7" fill="#d63c31"/></svg>',
  'intelligent-document-automation':
    S +
    '<rect x="64" y="38" width="96" height="116" rx="6" fill="#fff" style="filter:drop-shadow(0 4px 8px rgba(0,0,0,.12))"/><rect x="76" y="50" width="44" height="5" rx="2" fill="#3f7a1f"/><rect x="76" y="65" width="72" height="4" fill="#dfe3dc"/><rect x="76" y="76" width="72" height="12" rx="2" fill="#c9daf2" stroke="#1f5fbf"/><rect x="76" y="96" width="72" height="4" fill="#dfe3dc"/><rect x="76" y="108" width="72" height="12" rx="2" fill="#c9daf2" stroke="#1f5fbf"/><path d="M178 96h30M200 88l8 8-8 8" fill="none" stroke="#3f7a1f" stroke-width="2.5" stroke-linecap="round"/><g fill="#fff" stroke="#3f7a1f" stroke-width="1.5"><rect x="228" y="48" width="102" height="24" rx="3"/><rect x="228" y="82" width="102" height="24" rx="3"/><rect x="228" y="116" width="102" height="24" rx="3"/></g></svg>',
  'ai-search-engine':
    S +
    '<rect x="62" y="46" width="270" height="40" rx="20" fill="#fff" style="filter:drop-shadow(0 3px 6px rgba(0,0,0,.08))"/><circle cx="83" cy="65" r="5" fill="none" stroke="#3f7a1f" stroke-width="2"/><path d="M87 69l4 4" stroke="#3f7a1f" stroke-width="2"/><text x="99" y="70" font-family="Inter" font-size="13" fill="#1a1a1a">Where is the refund policy?</text><rect x="62" y="96" width="270" height="48" rx="10" fill="#fff" style="filter:drop-shadow(0 3px 6px rgba(0,0,0,.08))"/><rect x="74" y="110" width="172" height="6" rx="3" fill="#3f7a1f"/><rect x="74" y="122" width="246" height="4" rx="2" fill="#dcdcdc"/><rect x="74" y="131" width="198" height="4" rx="2" fill="#dcdcdc"/></svg>',
  'cash-flow-ai-agents':
    S +
    '<g fill="#f2b705"><rect x="80" y="110" width="26" height="40" rx="3" opacity=".55"/><rect x="116" y="92" width="26" height="58" rx="3" opacity=".7"/><rect x="152" y="78" width="26" height="72" rx="3" opacity=".85"/><rect x="188" y="60" width="26" height="90" rx="3"/></g><path d="M80 150h140" stroke="#14180f" stroke-width="1.5"/><circle cx="290" cy="80" r="30" fill="#fff" stroke="#f2b705" stroke-width="2.5"/><rect x="276" y="70" width="28" height="22" rx="6" fill="#14180f"/><circle cx="285" cy="81" r="3" fill="#f2b705"/><circle cx="295" cy="81" r="3" fill="#f2b705"/><path d="M290 64v6" stroke="#14180f" stroke-width="2"/><path d="M226 100l34-12" stroke="#f2b705" stroke-width="2" stroke-dasharray="4 4"/></svg>',
  'fin-research-ai-agents':
    S +
    '<rect x="64" y="40" width="150" height="110" rx="8" fill="#fff" style="filter:drop-shadow(0 3px 6px rgba(0,0,0,.08))"/><path d="M80 126l24-20 20 10 26-30 26 14 22-24" fill="none" stroke="#3f7a1f" stroke-width="2.5" stroke-linejoin="round"/><rect x="80" y="54" width="60" height="6" rx="3" fill="#14180f"/><circle cx="276" cy="86" r="34" fill="none" stroke="#f2b705" stroke-width="5"/><path d="M300 110l26 26" stroke="#f2b705" stroke-width="7" stroke-linecap="round"/><rect x="258" y="76" width="36" height="5" rx="2" fill="#14180f"/><rect x="258" y="88" width="26" height="5" rx="2" fill="#9aa5b5"/></svg>',
  'support-genie-ai':
    S +
    '<rect x="66" y="44" width="160" height="40" rx="12" fill="#fff" style="filter:drop-shadow(0 3px 6px rgba(0,0,0,.08))"/><text x="80" y="69" font-family="Inter" font-size="12" fill="#1a1a1a">My order has not arrived</text><rect x="170" y="98" width="160" height="48" rx="12" fill="#d63c31"/><rect x="184" y="112" width="120" height="6" rx="3" fill="#fff"/><rect x="184" y="126" width="90" height="6" rx="3" fill="#fff" opacity=".7"/><circle cx="345" cy="122" r="11" fill="#14180f"/><circle cx="341" cy="121" r="2" fill="#fff"/><circle cx="349" cy="121" r="2" fill="#fff"/></svg>',
  'agri-know-ai-assistant':
    S +
    '<path d="M90 150c0-50 30-80 70-90-10 40-30 70-70 90z" fill="#3f7a1f" opacity=".8"/><path d="M90 150c20-30 40-55 70-90" stroke="#2c5714" stroke-width="2" fill="none"/><rect x="186" y="50" width="150" height="38" rx="12" fill="#fff" style="filter:drop-shadow(0 3px 6px rgba(0,0,0,.08))"/><text x="200" y="74" font-family="Inter" font-size="12" fill="#1a1a1a">Best time to sow wheat?</text><rect x="186" y="100" width="150" height="44" rx="12" fill="#3f7a1f"/><rect x="200" y="114" width="110" height="6" rx="3" fill="#fff"/><rect x="200" y="127" width="80" height="6" rx="3" fill="#fff" opacity=".7"/></svg>',
  'smart-agro-advisor':
    S +
    '<path d="M50 150c60-24 120-24 180 0s120 24 180 0v40H50z" fill="#3f7a1f" opacity=".25"/><g stroke="#3f7a1f" stroke-width="3" stroke-linecap="round"><path d="M110 150v-40M150 150v-50M190 150v-36"/></g><g fill="#3f7a1f"><ellipse cx="102" cy="112" rx="10" ry="5" transform="rotate(-30 102 112)"/><ellipse cx="158" cy="100" rx="10" ry="5" transform="rotate(30 158 100)"/><ellipse cx="182" cy="116" rx="10" ry="5" transform="rotate(-30 182 116)"/></g><circle cx="300" cy="62" r="20" fill="#f2b705"/><rect x="246" y="98" width="100" height="40" rx="8" fill="#fff" stroke="#ea7a2c" stroke-width="1.5"/><text x="296" y="116" text-anchor="middle" font-family="Inter" font-size="10" fill="#5b6157">Recommended</text><text x="296" y="130" text-anchor="middle" font-family="Inter" font-size="11" font-weight="700" fill="#1a1a1a">Irrigate today</text></svg>',
  'veg-intel-ai':
    S +
    '<g transform="translate(118 40)"><rect width="160" height="110" rx="6" fill="#d9e6cc"/><rect x="0" y="0" width="80" height="55" fill="#3f7a1f" opacity=".75"/><rect x="80" y="0" width="80" height="55" fill="#f2b705" opacity=".55"/><rect x="0" y="55" width="80" height="55" fill="#3f7a1f" opacity=".45"/><rect x="80" y="55" width="80" height="55" fill="#d63c31" opacity=".5"/><path d="M80 0v110M0 55h160" stroke="#fff" stroke-width="2"/></g><g transform="translate(300 34) rotate(20)"><rect x="-6" y="-6" width="12" height="12" fill="#1f5fbf"/><rect x="-26" y="-3" width="16" height="6" fill="#9aa5b5"/><rect x="10" y="-3" width="16" height="6" fill="#9aa5b5"/></g><path d="M292 46l-30 30" stroke="#1f5fbf" stroke-width="1.5" stroke-dasharray="4 4"/></svg>',
  'shield-sms-ai':
    S +
    '<rect x="150" y="30" width="96" height="140" rx="14" fill="#fff" stroke="#14180f" stroke-width="2"/><rect x="162" y="54" width="72" height="26" rx="8" fill="#e6e8e3"/><rect x="162" y="90" width="72" height="26" rx="8" fill="#fbe3e1" stroke="#d63c31"/><path d="M190 99l12 10M202 99l-12 10" stroke="#d63c31" stroke-width="2.5" stroke-linecap="round"/><path d="M290 70l34 12v24c0 22-16 34-34 40-18-6-34-18-34-40V82z" fill="#ea7a2c" opacity=".9"/><path d="M276 104l10 10 18-20" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  'care-roster-ai':
    S +
    '<rect x="80" y="36" width="236" height="120" rx="8" fill="#fff" style="filter:drop-shadow(0 3px 6px rgba(0,0,0,.08))"/><rect x="80" y="36" width="236" height="24" rx="8" fill="#ea7a2c"/><g fill="#fde9de"><rect x="94" y="72" width="40" height="18" rx="4"/><rect x="142" y="72" width="40" height="18" rx="4"/><rect x="238" y="72" width="40" height="18" rx="4"/><rect x="94" y="100" width="40" height="18" rx="4"/><rect x="190" y="100" width="40" height="18" rx="4"/><rect x="142" y="128" width="40" height="18" rx="4"/><rect x="238" y="128" width="40" height="18" rx="4"/></g><g fill="#3f7a1f"><rect x="190" y="72" width="40" height="18" rx="4"/><rect x="142" y="100" width="40" height="18" rx="4"/><rect x="238" y="100" width="40" height="18" rx="4"/><rect x="94" y="128" width="40" height="18" rx="4"/><rect x="190" y="128" width="40" height="18" rx="4"/></g></svg>',
  'health-intel-ai':
    S +
    '<rect x="70" y="40" width="110" height="110" rx="10" fill="#fff" style="filter:drop-shadow(0 3px 6px rgba(0,0,0,.08))"/><path d="M114 70h22v18h18v22h-18v18h-22v-18H96V88h18z" fill="#d63c31"/><path d="M200 95h170" stroke="#e3c4c1" stroke-width="2"/><path d="M200 95h40l12-30 16 60 14-44 10 14h78" fill="none" stroke="#d63c31" stroke-width="3" stroke-linejoin="round"/></svg>',
}
