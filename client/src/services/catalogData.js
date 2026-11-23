// Client-side Finolex Catalog & Store configuration
// Pre-seeded with 100% accurate data from BODHILIGHTNING Price List
// List Price w.e.f. 13 Nov 2026

const WIRE_COLORS = ["Red", "Black", "Yellow", "Blue", "Green"];
const SINGLE_COLOR = ["Single Colour"];

export const DEFAULT_CATALOG = [
  // --- 1. FR GOLD (90 MTR) --- [Page 3]
  { id: "fr-gold-0.75-90", category: "FR Gold", length: "90 MTR", size: "0.75 SQ.MM", price: 2035, colors: WIRE_COLORS },
  { id: "fr-gold-1.0-90", category: "FR Gold", length: "90 MTR", size: "1.0 SQ.MM", price: 2755, colors: WIRE_COLORS },
  { id: "fr-gold-1.5-90", category: "FR Gold", length: "90 MTR", size: "1.5 SQ.MM", price: 4055, colors: WIRE_COLORS },
  { id: "fr-gold-2.5-90", category: "FR Gold", length: "90 MTR", size: "2.5 SQ.MM", price: 6435, colors: WIRE_COLORS },
  { id: "fr-gold-4.0-90", category: "FR Gold", length: "90 MTR", size: "4.0 SQ.MM", price: 9460, colors: WIRE_COLORS },
  { id: "fr-gold-6.0-90", category: "FR Gold", length: "90 MTR", size: "6.0 SQ.MM", price: 14195, colors: WIRE_COLORS },

  // --- 2. FR SILVER (45 MTR, 90 MTR, 180 MTR) --- [Page 4]
  // 45 MTR
  { id: "fr-silver-1.0-45", category: "FR Silver", length: "45 MTR", size: "1.0 SQ.MM", price: 1210, colors: WIRE_COLORS },
  { id: "fr-silver-1.5-45", category: "FR Silver", length: "45 MTR", size: "1.5 SQ.MM", price: 1790, colors: WIRE_COLORS },
  { id: "fr-silver-2.5-45", category: "FR Silver", length: "45 MTR", size: "2.5 SQ.MM", price: 2950, colors: WIRE_COLORS },
  { id: "fr-silver-4.0-45", category: "FR Silver", length: "45 MTR", size: "4.0 SQ.MM", price: 4485, colors: WIRE_COLORS },
  { id: "fr-silver-6.0-45", category: "FR Silver", length: "45 MTR", size: "6.0 SQ.MM", price: 6820, colors: WIRE_COLORS },
  // 90 MTR
  { id: "fr-silver-0.75-90", category: "FR Silver", length: "90 MTR", size: "0.75 SQ.MM", price: 1950, colors: WIRE_COLORS },
  { id: "fr-silver-1.0-90", category: "FR Silver", length: "90 MTR", size: "1.0 SQ.MM", price: 2465, colors: WIRE_COLORS },
  { id: "fr-silver-1.5-90", category: "FR Silver", length: "90 MTR", size: "1.5 SQ.MM", price: 3620, colors: WIRE_COLORS },
  { id: "fr-silver-2.5-90", category: "FR Silver", length: "90 MTR", size: "2.5 SQ.MM", price: 5905, colors: WIRE_COLORS },
  { id: "fr-silver-4.0-90", category: "FR Silver", length: "90 MTR", size: "4.0 SQ.MM", price: 8970, colors: WIRE_COLORS },
  { id: "fr-silver-6.0-90", category: "FR Silver", length: "90 MTR", size: "6.0 SQ.MM", price: 13620, colors: WIRE_COLORS },
  // 180 MTR
  { id: "fr-silver-0.75-180", category: "FR Silver", length: "180 MTR", size: "0.75 SQ.MM", price: 3685, colors: WIRE_COLORS },
  { id: "fr-silver-1.0-180", category: "FR Silver", length: "180 MTR", size: "1.0 SQ.MM", price: 4820, colors: WIRE_COLORS },
  { id: "fr-silver-1.5-180", category: "FR Silver", length: "180 MTR", size: "1.5 SQ.MM", price: 6990, colors: WIRE_COLORS },
  { id: "fr-silver-2.5-180", category: "FR Silver", length: "180 MTR", size: "2.5 SQ.MM", price: 11535, colors: WIRE_COLORS },
  { id: "fr-silver-4.0-180", category: "FR Silver", length: "180 MTR", size: "4.0 SQ.MM", price: 18000, colors: WIRE_COLORS },
  { id: "fr-silver-6.0-180", category: "FR Silver", length: "180 MTR", size: "6.0 SQ.MM", price: 27035, colors: WIRE_COLORS },

  // --- 3. FRLSH (90 MTR, 180 MTR) --- [Page 6]
  // 90 MTR
  { id: "frlsh-0.75-90", category: "FRLSH", length: "90 MTR", size: "0.75 SQ.MM", price: 1980, colors: SINGLE_COLOR },
  { id: "frlsh-1.0-90", category: "FRLSH", length: "90 MTR", size: "1.0 SQ.MM", price: 2500, colors: SINGLE_COLOR },
  { id: "frlsh-1.5-90", category: "FRLSH", length: "90 MTR", size: "1.5 SQ.MM", price: 3675, colors: SINGLE_COLOR },
  { id: "frlsh-2.5-90", category: "FRLSH", length: "90 MTR", size: "2.5 SQ.MM", price: 5995, colors: SINGLE_COLOR },
  { id: "frlsh-4.0-90", category: "FRLSH", length: "90 MTR", size: "4.0 SQ.MM", price: 9105, colors: SINGLE_COLOR },
  { id: "frlsh-6.0-90", category: "FRLSH", length: "90 MTR", size: "6.0 SQ.MM", price: 13825, colors: SINGLE_COLOR },
  // 180 MTR
  { id: "frlsh-0.75-180", category: "FRLSH", length: "180 MTR", size: "0.75 SQ.MM", price: 3725, colors: SINGLE_COLOR },
  { id: "frlsh-1.0-180", category: "FRLSH", length: "180 MTR", size: "1.0 SQ.MM", price: 4870, colors: SINGLE_COLOR },
  { id: "frlsh-1.5-180", category: "FRLSH", length: "180 MTR", size: "1.5 SQ.MM", price: 7060, colors: SINGLE_COLOR },
  { id: "frlsh-2.5-180", category: "FRLSH", length: "180 MTR", size: "2.5 SQ.MM", price: 11650, colors: SINGLE_COLOR },
  { id: "frlsh-4.0-180", category: "FRLSH", length: "180 MTR", size: "4.0 SQ.MM", price: 18180, colors: SINGLE_COLOR },
  { id: "frlsh-6.0-180", category: "FRLSH", length: "180 MTR", size: "6.0 SQ.MM", price: 27305, colors: SINGLE_COLOR },

  // --- 4. FINOULTRA (90 MTR) --- [Page 3]
  { id: "finoultra-0.75-90", category: "Finoultra", length: "90 MTR", size: "0.75 SQ.MM", price: 2030, colors: SINGLE_COLOR },
  { id: "finoultra-1.0-90", category: "Finoultra", length: "90 MTR", size: "1.0 SQ.MM", price: 2620, colors: SINGLE_COLOR },
  { id: "finoultra-1.5-90", category: "Finoultra", length: "90 MTR", size: "1.5 SQ.MM", price: 3680, colors: SINGLE_COLOR },
  { id: "finoultra-2.5-90", category: "Finoultra", length: "90 MTR", size: "2.5 SQ.MM", price: 5970, colors: SINGLE_COLOR },
  { id: "finoultra-4.0-90", category: "Finoultra", length: "90 MTR", size: "4.0 SQ.MM", price: 9495, colors: SINGLE_COLOR },
  { id: "finoultra-6.0-90", category: "Finoultra", length: "90 MTR", size: "6.0 SQ.MM", price: 14080, colors: SINGLE_COLOR },

  // --- 5. 300/200 MTR FR --- [Page 5]
  { id: "fr-300-0.75", category: "300/200 Mtr FR", length: "300 MTR", size: "0.75 SQ.MM", price: 6265, colors: SINGLE_COLOR },
  { id: "fr-300-1.0", category: "300/200 Mtr FR", length: "300 MTR", size: "1.0 SQ.MM", price: 8200, colors: SINGLE_COLOR },
  { id: "fr-300-1.5", category: "300/200 Mtr FR", length: "300 MTR", size: "1.5 SQ.MM", price: 11885, colors: SINGLE_COLOR },
  { id: "fr-300-2.5", category: "300/200 Mtr FR", length: "300 MTR", size: "2.5 SQ.MM", price: 19615, colors: SINGLE_COLOR },
  { id: "fr-200-4.0", category: "300/200 Mtr FR", length: "200 MTR", size: "4.0 SQ.MM", price: 20395, colors: SINGLE_COLOR },
  { id: "fr-200-6.0", category: "300/200 Mtr FR", length: "200 MTR", size: "6.0 SQ.MM", price: 30645, colors: SINGLE_COLOR },

  // --- 6. 300/200 MTR FRLSH --- [Page 7]
  { id: "frlsh-300-0.75", category: "300/200 Mtr FRLSH", length: "300 MTR", size: "0.75 SQ.MM", price: 6330, colors: SINGLE_COLOR },
  { id: "frlsh-300-1.0", category: "300/200 Mtr FRLSH", length: "300 MTR", size: "1.0 SQ.MM", price: 8280, colors: SINGLE_COLOR },
  { id: "frlsh-300-1.5", category: "300/200 Mtr FRLSH", length: "300 MTR", size: "1.5 SQ.MM", price: 12005, colors: SINGLE_COLOR },
  { id: "frlsh-300-2.5", category: "300/200 Mtr FRLSH", length: "300 MTR", size: "2.5 SQ.MM", price: 19810, colors: SINGLE_COLOR },
  { id: "frlsh-200-4.0", category: "300/200 Mtr FRLSH", length: "200 MTR", size: "4.0 SQ.MM", price: 20600, colors: SINGLE_COLOR },
  { id: "frlsh-200-6.0", category: "300/200 Mtr FRLSH", length: "200 MTR", size: "6.0 SQ.MM", price: 30950, colors: SINGLE_COLOR },

  // --- 7. MULTI CORE 100 MTR - SINGLE CORE FR --- [Page 8]
  { id: "mc-sc-fr-0.5", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "0.5 SQ.MM", price: 1325, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-0.75", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "0.75 SQ.MM", price: 1910, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-1.0", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "1.0 SQ.MM", price: 2430, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-1.5", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "1.5 SQ.MM", price: 3510, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-2.5", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "2.5 SQ.MM", price: 5850, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-4.0", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "4.0 SQ.MM", price: 9260, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-6.0", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "6.0 SQ.MM", price: 13850, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-10", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "10 SQ.MM", price: 23650, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-16", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "16 SQ.MM", price: 36365, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-25", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "25 SQ.MM", price: 58990, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-35", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "35 SQ.MM", price: 81610, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-50", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "50 SQ.MM", price: 116420, colors: SINGLE_COLOR },

  // --- 8. MULTI CORE 100 MTR - SINGLE CORE FRLSH --- [Page 8]
  { id: "mc-sc-frlsh-0.5", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "0.5 SQ.MM", price: 1345, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-0.75", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "0.75 SQ.MM", price: 1940, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-1.0", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "1.0 SQ.MM", price: 2465, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-1.5", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "1.5 SQ.MM", price: 3565, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-2.5", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "2.5 SQ.MM", price: 5940, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-4.0", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "4.0 SQ.MM", price: 9400, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-6.0", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "6.0 SQ.MM", price: 14060, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-10", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "10 SQ.MM", price: 24005, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-16", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "16 SQ.MM", price: 36910, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-25", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "25 SQ.MM", price: 59875, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-35", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "35 SQ.MM", price: 82835, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-50", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "50 SQ.MM", price: 118165, colors: SINGLE_COLOR },

  // --- 9. MULTI CORE 100 MTR - TWO CORE --- [Page 9]
  { id: "mc-2c-0.5", category: "Multi Core (2 Core)", length: "100 MTR", size: "0.5 SQ.MM", price: 3360, colors: SINGLE_COLOR },
  { id: "mc-2c-0.75", category: "Multi Core (2 Core)", length: "100 MTR", size: "0.75 SQ.MM", price: 4665, colors: SINGLE_COLOR },
  { id: "mc-2c-1.0", category: "Multi Core (2 Core)", length: "100 MTR", size: "1.0 SQ.MM", price: 5830, colors: SINGLE_COLOR },
  { id: "mc-2c-1.5", category: "Multi Core (2 Core)", length: "100 MTR", size: "1.5 SQ.MM", price: 7880, colors: SINGLE_COLOR },
  { id: "mc-2c-2.5", category: "Multi Core (2 Core)", length: "100 MTR", size: "2.5 SQ.MM", price: 12985, colors: SINGLE_COLOR },
  { id: "mc-2c-4.0", category: "Multi Core (2 Core)", length: "100 MTR", size: "4.0 SQ.MM", price: 20345, colors: SINGLE_COLOR },

  // --- 10. MULTI CORE 100 MTR - THREE CORE --- [Page 9]
  { id: "mc-3c-0.5", category: "Multi Core (3 Core)", length: "100 MTR", size: "0.5 SQ.MM", price: 4655, colors: SINGLE_COLOR },
  { id: "mc-3c-0.75", category: "Multi Core (3 Core)", length: "100 MTR", size: "0.75 SQ.MM", price: 6410, colors: SINGLE_COLOR },
  { id: "mc-3c-1.0", category: "Multi Core (3 Core)", length: "100 MTR", size: "1.0 SQ.MM", price: 8135, colors: SINGLE_COLOR },
  { id: "mc-3c-1.5", category: "Multi Core (3 Core)", length: "100 MTR", size: "1.5 SQ.MM", price: 11225, colors: SINGLE_COLOR },
  { id: "mc-3c-2.5", category: "Multi Core (3 Core)", length: "100 MTR", size: "2.5 SQ.MM", price: 18265, colors: SINGLE_COLOR },
  { id: "mc-3c-4.0", category: "Multi Core (3 Core)", length: "100 MTR", size: "4.0 SQ.MM", price: 28995, colors: SINGLE_COLOR },

  // --- 11. MULTI CORE 100 MTR - FOUR CORE --- [Page 9]
  { id: "mc-4c-0.5", category: "Multi Core (4 Core)", length: "100 MTR", size: "0.5 SQ.MM", price: 5945, colors: SINGLE_COLOR },
  { id: "mc-4c-0.75", category: "Multi Core (4 Core)", length: "100 MTR", size: "0.75 SQ.MM", price: 8260, colors: SINGLE_COLOR },
  { id: "mc-4c-1.0", category: "Multi Core (4 Core)", length: "100 MTR", size: "1.0 SQ.MM", price: 10480, colors: SINGLE_COLOR },
  { id: "mc-4c-1.5", category: "Multi Core (4 Core)", length: "100 MTR", size: "1.5 SQ.MM", price: 15040, colors: SINGLE_COLOR },
  { id: "mc-4c-2.5", category: "Multi Core (4 Core)", length: "100 MTR", size: "2.5 SQ.MM", price: 24395, colors: SINGLE_COLOR },
  { id: "mc-4c-4.0", category: "Multi Core (4 Core)", length: "100 MTR", size: "4.0 SQ.MM", price: 38325, colors: SINGLE_COLOR },

  // --- 12. MULTI CORE 100 MTR - SIX CORE --- [Page 9]
  { id: "mc-6c-0.5", category: "Multi Core (6 Core)", length: "100 MTR", size: "0.5 SQ.MM", price: 8860, colors: SINGLE_COLOR },
  { id: "mc-6c-0.75", category: "Multi Core (6 Core)", length: "100 MTR", size: "0.75 SQ.MM", price: 12550, colors: SINGLE_COLOR },
  { id: "mc-6c-1.0", category: "Multi Core (6 Core)", length: "100 MTR", size: "1.0 SQ.MM", price: 16320, colors: SINGLE_COLOR },
  { id: "mc-6c-1.5", category: "Multi Core (6 Core)", length: "100 MTR", size: "1.5 SQ.MM", price: 22710, colors: SINGLE_COLOR },
  { id: "mc-6c-2.5", category: "Multi Core (6 Core)", length: "100 MTR", size: "2.5 SQ.MM", price: 36580, colors: SINGLE_COLOR },
  { id: "mc-6c-4.0", category: "Multi Core (6 Core)", length: "100 MTR", size: "4.0 SQ.MM", price: 57515, colors: SINGLE_COLOR },

  // --- 13. SOLAR DC CABLE (100 MTR) --- [Page 23]
  { id: "solar-2.5-100", category: "Solar DC Cable", length: "100 MTR", size: "2.5 SQ.MM", price: 6055, colors: SINGLE_COLOR },
  { id: "solar-4.0-100", category: "Solar DC Cable", length: "100 MTR", size: "4.0 SQ.MM", price: 9430, colors: SINGLE_COLOR },
  { id: "solar-6.0-100", category: "Solar DC Cable", length: "100 MTR", size: "6.0 SQ.MM", price: 13795, colors: SINGLE_COLOR },

  // --- 14. CCTV CABLE --- [Page 14]
  { id: "cctv-rg59-3+1-90", category: "CCTV Cable", length: "90 MTR", size: "RG59 (3+1)", price: 4375, colors: SINGLE_COLOR },
  { id: "cctv-rg59-3+1-305", category: "CCTV Cable", length: "305 MTR", size: "RG59 (3+1)", price: 14826, colors: SINGLE_COLOR },
  { id: "cctv-genz-3+1-90", category: "CCTV Cable", length: "90 MTR", size: "GENZ 3+1", price: 2490, colors: SINGLE_COLOR },
  { id: "cctv-genz-3+1-180", category: "CCTV Cable", length: "180 MTR", size: "GENZ 3+1", price: 4900, colors: SINGLE_COLOR },
  { id: "cctv-rg59-4+1-90", category: "CCTV Cable", length: "90 MTR", size: "RG59 (4+1)", price: 4815, colors: SINGLE_COLOR },
  { id: "cctv-rg59-4+1-305", category: "CCTV Cable", length: "305 MTR", size: "RG59 (4+1)", price: 16318, colors: SINGLE_COLOR },
  { id: "cctv-genz-4+1-90", category: "CCTV Cable", length: "90 MTR", size: "GENZ 4+1", price: 2810, colors: SINGLE_COLOR },
  { id: "cctv-genz-4+1-180", category: "CCTV Cable", length: "180 MTR", size: "GENZ 4+1", price: 5560, colors: SINGLE_COLOR },

  // --- 15. SUB/FLAT 3-CORE --- [Page 19] (Prices divided by 100 for per-meter rate)
  { id: "subflat-1.5", category: "Sub/Flat 3-Core", length: "1 MTR", size: "1.5 SQ.MM (PVC)", price: 125.90, colors: SINGLE_COLOR },
  { id: "subflat-2.5", category: "Sub/Flat 3-Core", length: "1 MTR", size: "2.5 SQ.MM (PVC)", price: 198.85, colors: SINGLE_COLOR },
  { id: "subflat-4.0", category: "Sub/Flat 3-Core", length: "1 MTR", size: "4.0 SQ.MM (PVC)", price: 284.60, colors: SINGLE_COLOR },
  { id: "subflat-6.0", category: "Sub/Flat 3-Core", length: "1 MTR", size: "6.0 SQ.MM (PVC)", price: 422.65, colors: SINGLE_COLOR },
  { id: "subflat-10", category: "Sub/Flat 3-Core", length: "1 MTR", size: "10 SQ.MM (PVC)", price: 775.80, colors: SINGLE_COLOR },
  { id: "subflat-16", category: "Sub/Flat 3-Core", length: "1 MTR", size: "16 SQ.MM (PVC)", price: 1221.45, colors: SINGLE_COLOR },

  // --- 16. TELEPHONE CABLE (90 MTR) --- [Page 15]
  { id: "tel-1p-0.4-90", category: "Telephone Cable", length: "90 MTR", size: "1 PAIR (0.4 SQ.MM)", price: 825, colors: SINGLE_COLOR },
  { id: "tel-1p-0.5-90", category: "Telephone Cable", length: "90 MTR", size: "1 PAIR (0.5 SQ.MM)", price: 1240, colors: SINGLE_COLOR },
  { id: "tel-2p-0.4-90", category: "Telephone Cable", length: "90 MTR", size: "2 PAIR (0.4 SQ.MM)", price: 1535, colors: SINGLE_COLOR },
  { id: "tel-2p-0.5-90", category: "Telephone Cable", length: "90 MTR", size: "2 PAIR (0.5 SQ.MM)", price: 2220, colors: SINGLE_COLOR },
  { id: "tel-3p-0.4-90", category: "Telephone Cable", length: "90 MTR", size: "3 PAIR (0.4 SQ.MM)", price: 2230, colors: SINGLE_COLOR },
  { id: "tel-3p-0.5-90", category: "Telephone Cable", length: "90 MTR", size: "3 PAIR (0.5 SQ.MM)", price: 3255, colors: SINGLE_COLOR },
  { id: "tel-4p-0.4-90", category: "Telephone Cable", length: "90 MTR", size: "4 PAIR (0.4 SQ.MM)", price: 2885, colors: SINGLE_COLOR },
  { id: "tel-4p-0.5-90", category: "Telephone Cable", length: "90 MTR", size: "4 PAIR (0.5 SQ.MM)", price: 4300, colors: SINGLE_COLOR },
  { id: "tel-5p-0.4-90", category: "Telephone Cable", length: "90 MTR", size: "5 PAIR (0.4 SQ.MM)", price: 3565, colors: SINGLE_COLOR },
  { id: "tel-5p-0.5-90", category: "Telephone Cable", length: "90 MTR", size: "5 PAIR (0.5 SQ.MM)", price: 5365, colors: SINGLE_COLOR },
  { id: "tel-10p-0.4-90", category: "Telephone Cable", length: "90 MTR", size: "10 PAIR (0.4 SQ.MM)", price: 7575, colors: SINGLE_COLOR },
  { id: "tel-10p-0.5-90", category: "Telephone Cable", length: "90 MTR", size: "10 PAIR (0.5 SQ.MM)", price: 11040, colors: SINGLE_COLOR },

  // --- 17. COAXIAL CABLES (JELLY) --- [Page 13]
  { id: "coax-rg59cu-100", category: "Coaxial Cable (Jelly)", length: "100 MTR", size: "RG-59 CU", price: 2305, colors: SINGLE_COLOR },
  { id: "coax-rg59cu-305", category: "Coaxial Cable (Jelly)", length: "305 MTR", size: "RG-59 CU", price: 7030, colors: SINGLE_COLOR },
  { id: "coax-rg6cu-100", category: "Coaxial Cable (Jelly)", length: "100 MTR", size: "RG-6 CU", price: 3235, colors: SINGLE_COLOR },
  { id: "coax-rg6cu-305", category: "Coaxial Cable (Jelly)", length: "305 MTR", size: "RG-6 CU", price: 9867, colors: SINGLE_COLOR },
  { id: "coax-rg11cu-100", category: "Coaxial Cable (Jelly)", length: "100 MTR", size: "RG-11 CU", price: 7460, colors: SINGLE_COLOR },
  { id: "coax-rg11cu-305", category: "Coaxial Cable (Jelly)", length: "305 MTR", size: "RG-11 CU", price: 22753, colors: SINGLE_COLOR },
  { id: "coax-rg6ccs-100", category: "Coaxial Cable (Jelly)", length: "100 MTR", size: "RG-6 CCS", price: 1760, colors: SINGLE_COLOR },
  { id: "coax-rg6ccs-90eco", category: "Coaxial Cable (Jelly)", length: "90M Eco Light", size: "RG-6 CCS", price: 1390, colors: SINGLE_COLOR },
  { id: "coax-rg6ccs-305", category: "Coaxial Cable (Jelly)", length: "305 MTR", size: "RG-6 CCS", price: 5368, colors: SINGLE_COLOR },
  { id: "coax-rg11ccs-100", category: "Coaxial Cable (Jelly)", length: "100 MTR", size: "RG-11 CCS", price: 3440, colors: SINGLE_COLOR },
  { id: "coax-rg11ccs-305", category: "Coaxial Cable (Jelly)", length: "305 MTR", size: "RG-11 CCS", price: 10492, colors: SINGLE_COLOR },
  { id: "coax-rg11cca-100", category: "Coaxial Cable (Jelly)", length: "100 MTR", size: "RG-11 CCA", price: 3950, colors: SINGLE_COLOR },
  { id: "coax-rg11cca-305", category: "Coaxial Cable (Jelly)", length: "305 MTR", size: "RG-11 CCA", price: 12048, colors: SINGLE_COLOR },

  // --- 18. UTP LAN CABLE (305 MTR) --- [Page 16]
  { id: "lan-cat6-305", category: "UTP LAN Cable", length: "305 MTR", size: "CAT6 4P", price: 17370, colors: SINGLE_COLOR },
  { id: "lan-cat5-305", category: "UTP LAN Cable", length: "305 MTR", size: "CAT5 4P", price: 13485, colors: SINGLE_COLOR },

  // --- 19. SPEAKER CABLES (100 MTR) --- [Page 17]
  { id: "spk-0.5-100", category: "Speaker Cable", length: "100 MTR", size: "0.5 SQ.MM", price: 2665, colors: SINGLE_COLOR },
  { id: "spk-0.75-100", category: "Speaker Cable", length: "100 MTR", size: "0.75 SQ.MM", price: 3885, colors: SINGLE_COLOR },
  { id: "spk-1.0-100", category: "Speaker Cable", length: "100 MTR", size: "1.0 SQ.MM", price: 4755, colors: SINGLE_COLOR },
  { id: "spk-1.5-100", category: "Speaker Cable", length: "100 MTR", size: "1.5 SQ.MM", price: 7135, colors: SINGLE_COLOR },
  { id: "spk-2.0-100", category: "Speaker Cable", length: "100 MTR", size: "2.0 SQ.MM", price: 11145, colors: SINGLE_COLOR },
  { id: "spk-2.5-100", category: "Speaker Cable", length: "100 MTR", size: "2.5 SQ.MM", price: 11880, colors: SINGLE_COLOR }
];

export const STORE_INFO = {
  name: "BODHILIGHTNING",
  location: "Perambalur",
  phone: "8940027894",
  whatsappPhone: "918940027894",
  priceListDate: "13 Nov 2026",
  gstPercentage: 18
};
