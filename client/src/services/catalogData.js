// Client-side Finolex Catalog & Store configuration
// Pre-seeded with 100% accurate data from BODHILIGHTNING Price List
// List Price w.e.f. 01 Dec 2026

const WIRE_COLORS = ["Red", "Black", "Yellow", "Blue", "Green"];
const SINGLE_COLOR = ["Single Colour"];

export const DEFAULT_CATALOG = [
  // --- 1. FR GOLD (90 MTR) ---
  { id: "fr-gold-0.75-90", category: "FR Gold", length: "90 MTR", size: "0.75 SQ.MM", price: 1925, colors: WIRE_COLORS },
  { id: "fr-gold-1.0-90", category: "FR Gold", length: "90 MTR", size: "1.0 SQ.MM", price: 2605, colors: WIRE_COLORS },
  { id: "fr-gold-1.5-90", category: "FR Gold", length: "90 MTR", size: "1.5 SQ.MM", price: 3835, colors: WIRE_COLORS },
  { id: "fr-gold-2.5-90", category: "FR Gold", length: "90 MTR", size: "2.5 SQ.MM", price: 6085, colors: WIRE_COLORS },
  { id: "fr-gold-4.0-90", category: "FR Gold", length: "90 MTR", size: "4.0 SQ.MM", price: 8950, colors: WIRE_COLORS },
  { id: "fr-gold-6.0-90", category: "FR Gold", length: "90 MTR", size: "6.0 SQ.MM", price: 13425, colors: WIRE_COLORS },

  // --- 2. FR SILVER (45 MTR, 90 MTR, 180 MTR) ---
  // 45 MTR
  { id: "fr-silver-1.0-45", category: "FR Silver", length: "45 MTR", size: "1.0 SQ.MM", price: 1150, colors: WIRE_COLORS },
  { id: "fr-silver-1.5-45", category: "FR Silver", length: "45 MTR", size: "1.5 SQ.MM", price: 1695, colors: WIRE_COLORS },
  { id: "fr-silver-2.5-45", category: "FR Silver", length: "45 MTR", size: "2.5 SQ.MM", price: 2790, colors: WIRE_COLORS },
  { id: "fr-silver-4.0-45", category: "FR Silver", length: "45 MTR", size: "4.0 SQ.MM", price: 4285, colors: WIRE_COLORS },
  { id: "fr-silver-6.0-45", category: "FR Silver", length: "45 MTR", size: "6.0 SQ.MM", price: 6450, colors: WIRE_COLORS },
  // 90 MTR (0.75 SQ.MM blank in 01.12.2026 sheet; retained from 13 Nov 2026)
  { id: "fr-silver-0.75-90", category: "FR Silver", length: "90 MTR", size: "0.75 SQ.MM", price: 1950, colors: WIRE_COLORS },
  { id: "fr-silver-1.0-90", category: "FR Silver", length: "90 MTR", size: "1.0 SQ.MM", price: 2335, colors: WIRE_COLORS },
  { id: "fr-silver-1.5-90", category: "FR Silver", length: "90 MTR", size: "1.5 SQ.MM", price: 3425, colors: WIRE_COLORS },
  { id: "fr-silver-2.5-90", category: "FR Silver", length: "90 MTR", size: "2.5 SQ.MM", price: 5580, colors: WIRE_COLORS },
  { id: "fr-silver-4.0-90", category: "FR Silver", length: "90 MTR", size: "4.0 SQ.MM", price: 8485, colors: WIRE_COLORS },
  { id: "fr-silver-6.0-90", category: "FR Silver", length: "90 MTR", size: "6.0 SQ.MM", price: 12880, colors: WIRE_COLORS },
  // 180 MTR (0.75 SQ.MM blank in 01.12.2026 sheet; retained from 13 Nov 2026)
  { id: "fr-silver-0.75-180", category: "FR Silver", length: "180 MTR", size: "0.75 SQ.MM", price: 3685, colors: WIRE_COLORS },
  { id: "fr-silver-1.0-180", category: "FR Silver", length: "180 MTR", size: "1.0 SQ.MM", price: 4600, colors: WIRE_COLORS },
  { id: "fr-silver-1.5-180", category: "FR Silver", length: "180 MTR", size: "1.5 SQ.MM", price: 6655, colors: WIRE_COLORS },
  { id: "fr-silver-2.5-180", category: "FR Silver", length: "180 MTR", size: "2.5 SQ.MM", price: 10980, colors: WIRE_COLORS },
  { id: "fr-silver-4.0-180", category: "FR Silver", length: "180 MTR", size: "4.0 SQ.MM", price: 17110, colors: WIRE_COLORS },
  { id: "fr-silver-6.0-180", category: "FR Silver", length: "180 MTR", size: "6.0 SQ.MM", price: 25695, colors: WIRE_COLORS },

  // --- 3. FRLSH (90 MTR, 180 MTR) ---
  // 90 MTR (0.75 SQ.MM blank in 01.12.2026 sheet; retained from 13 Nov 2026)
  { id: "frlsh-0.75-90", category: "FRLSH", length: "90 MTR", size: "0.75 SQ.MM", price: 1980, colors: SINGLE_COLOR },
  { id: "frlsh-1.0-90", category: "FRLSH", length: "90 MTR", size: "1.0 SQ.MM", price: 2370, colors: SINGLE_COLOR },
  { id: "frlsh-1.5-90", category: "FRLSH", length: "90 MTR", size: "1.5 SQ.MM", price: 3475, colors: SINGLE_COLOR },
  { id: "frlsh-2.5-90", category: "FRLSH", length: "90 MTR", size: "2.5 SQ.MM", price: 5665, colors: SINGLE_COLOR },
  { id: "frlsh-4.0-90", category: "FRLSH", length: "90 MTR", size: "4.0 SQ.MM", price: 8610, colors: SINGLE_COLOR },
  { id: "frlsh-6.0-90", category: "FRLSH", length: "90 MTR", size: "6.0 SQ.MM", price: 13075, colors: SINGLE_COLOR },
  // 180 MTR (0.75 SQ.MM blank in 01.12.2026 sheet; retained from 13 Nov 2026)
  { id: "frlsh-0.75-180", category: "FRLSH", length: "180 MTR", size: "0.75 SQ.MM", price: 3725, colors: SINGLE_COLOR },
  { id: "frlsh-1.0-180", category: "FRLSH", length: "180 MTR", size: "1.0 SQ.MM", price: 4645, colors: SINGLE_COLOR },
  { id: "frlsh-1.5-180", category: "FRLSH", length: "180 MTR", size: "1.5 SQ.MM", price: 6720, colors: SINGLE_COLOR },
  { id: "frlsh-2.5-180", category: "FRLSH", length: "180 MTR", size: "2.5 SQ.MM", price: 11090, colors: SINGLE_COLOR },
  { id: "frlsh-4.0-180", category: "FRLSH", length: "180 MTR", size: "4.0 SQ.MM", price: 17280, colors: SINGLE_COLOR },
  { id: "frlsh-6.0-180", category: "FRLSH", length: "180 MTR", size: "6.0 SQ.MM", price: 25950, colors: SINGLE_COLOR },

  // --- 4. FINOULTRA (90 MTR) --- (0.75 SQ.MM blank in 01.12.2026 sheet; retained from 13 Nov 2026)
  { id: "finoultra-0.75-90", category: "Finoultra", length: "90 MTR", size: "0.75 SQ.MM", price: 2030, colors: SINGLE_COLOR },
  { id: "finoultra-1.0-90", category: "Finoultra", length: "90 MTR", size: "1.0 SQ.MM", price: 2480, colors: SINGLE_COLOR },
  { id: "finoultra-1.5-90", category: "Finoultra", length: "90 MTR", size: "1.5 SQ.MM", price: 3480, colors: SINGLE_COLOR },
  { id: "finoultra-2.5-90", category: "Finoultra", length: "90 MTR", size: "2.5 SQ.MM", price: 5645, colors: SINGLE_COLOR },
  { id: "finoultra-4.0-90", category: "Finoultra", length: "90 MTR", size: "4.0 SQ.MM", price: 8980, colors: SINGLE_COLOR },
  { id: "finoultra-6.0-90", category: "Finoultra", length: "90 MTR", size: "6.0 SQ.MM", price: 13320, colors: SINGLE_COLOR },

  // --- 5. 300/200 MTR FR --- (0.75 SQ.MM blank in 01.12.2026 sheet; retained from 13 Nov 2026)
  { id: "fr-300-0.75", category: "300/200 Mtr FR", length: "300 MTR", size: "0.75 SQ.MM", price: 6265, colors: SINGLE_COLOR },
  { id: "fr-300-1.0", category: "300/200 Mtr FR", length: "300 MTR", size: "1.0 SQ.MM", price: 7805, colors: SINGLE_COLOR },
  { id: "fr-300-1.5", category: "300/200 Mtr FR", length: "300 MTR", size: "1.5 SQ.MM", price: 11305, colors: SINGLE_COLOR },
  { id: "fr-300-2.5", category: "300/200 Mtr FR", length: "300 MTR", size: "2.5 SQ.MM", price: 18650, colors: SINGLE_COLOR },
  { id: "fr-200-4.0", category: "300/200 Mtr FR", length: "200 MTR", size: "4.0 SQ.MM", price: 19365, colors: SINGLE_COLOR },
  { id: "fr-200-6.0", category: "300/200 Mtr FR", length: "200 MTR", size: "6.0 SQ.MM", price: 29090, colors: SINGLE_COLOR },

  // --- 6. 300/200 MTR FRLSH --- (0.75 SQ.MM blank in 01.12.2026 sheet; retained from 13 Nov 2026)
  { id: "frlsh-300-0.75", category: "300/200 Mtr FRLSH", length: "300 MTR", size: "0.75 SQ.MM", price: 6330, colors: SINGLE_COLOR },
  { id: "frlsh-300-1.0", category: "300/200 Mtr FRLSH", length: "300 MTR", size: "1.0 SQ.MM", price: 7885, colors: SINGLE_COLOR },
  { id: "frlsh-300-1.5", category: "300/200 Mtr FRLSH", length: "300 MTR", size: "1.5 SQ.MM", price: 11530, colors: SINGLE_COLOR },
  { id: "frlsh-300-2.5", category: "300/200 Mtr FRLSH", length: "300 MTR", size: "2.5 SQ.MM", price: 18835, colors: SINGLE_COLOR },
  { id: "frlsh-200-4.0", category: "300/200 Mtr FRLSH", length: "200 MTR", size: "4.0 SQ.MM", price: 19560, colors: SINGLE_COLOR },
  { id: "frlsh-200-6.0", category: "300/200 Mtr FRLSH", length: "200 MTR", size: "6.0 SQ.MM", price: 29380, colors: SINGLE_COLOR },

  // --- 7. MULTI CORE 100 MTR - SINGLE CORE FR ---
  { id: "mc-sc-fr-0.5", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "0.5 SQ.MM", price: 1240, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-0.75", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "0.75 SQ.MM", price: 1790, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-1.0", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "1.0 SQ.MM", price: 2295, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-1.5", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "1.5 SQ.MM", price: 3320, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-2.5", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "2.5 SQ.MM", price: 5535, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-4.0", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "4.0 SQ.MM", price: 8770, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-6.0", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "6.0 SQ.MM", price: 13100, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-10", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "10 SQ.MM", price: 22375, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-16", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "16 SQ.MM", price: 34340, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-25", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "25 SQ.MM", price: 55835, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-35", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "35 SQ.MM", price: 77245, colors: SINGLE_COLOR },
  { id: "mc-sc-fr-50", category: "Multi Core (Single Core FR)", length: "100 MTR", size: "50 SQ.MM", price: 110190, colors: SINGLE_COLOR },

  // --- 8. MULTI CORE 100 MTR - SINGLE CORE FRLSH ---
  { id: "mc-sc-frlsh-0.5", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "0.5 SQ.MM", price: 1260, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-0.75", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "0.75 SQ.MM", price: 1815, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-1.0", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "1.0 SQ.MM", price: 2330, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-1.5", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "1.5 SQ.MM", price: 3370, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-2.5", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "2.5 SQ.MM", price: 5620, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-4.0", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "4.0 SQ.MM", price: 8900, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-6.0", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "6.0 SQ.MM", price: 13295, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-10", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "10 SQ.MM", price: 22710, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-16", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "16 SQ.MM", price: 34855, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-25", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "25 SQ.MM", price: 56675, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-35", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "35 SQ.MM", price: 78405, colors: SINGLE_COLOR },
  { id: "mc-sc-frlsh-50", category: "Multi Core (Single Core FRLSH)", length: "100 MTR", size: "50 SQ.MM", price: 111845, colors: SINGLE_COLOR },

  // --- 9. MULTI CORE 100 MTR - TWO CORE ---
  { id: "mc-2c-0.5", category: "Multi Core (2 Core)", length: "100 MTR", size: "0.5 SQ.MM", price: 3140, colors: SINGLE_COLOR },
  { id: "mc-2c-0.75", category: "Multi Core (2 Core)", length: "100 MTR", size: "0.75 SQ.MM", price: 4320, colors: SINGLE_COLOR },
  { id: "mc-2c-1.0", category: "Multi Core (2 Core)", length: "100 MTR", size: "1.0 SQ.MM", price: 5365, colors: SINGLE_COLOR },
  { id: "mc-2c-1.5", category: "Multi Core (2 Core)", length: "100 MTR", size: "1.5 SQ.MM", price: 7225, colors: SINGLE_COLOR },
  { id: "mc-2c-2.5", category: "Multi Core (2 Core)", length: "100 MTR", size: "2.5 SQ.MM", price: 11850, colors: SINGLE_COLOR },
  { id: "mc-2c-4.0", category: "Multi Core (2 Core)", length: "100 MTR", size: "4.0 SQ.MM", price: 18490, colors: SINGLE_COLOR },

  // --- 10. MULTI CORE 100 MTR - THREE CORE ---
  { id: "mc-3c-0.5", category: "Multi Core (3 Core)", length: "100 MTR", size: "0.5 SQ.MM", price: 4310, colors: SINGLE_COLOR },
  { id: "mc-3c-0.75", category: "Multi Core (3 Core)", length: "100 MTR", size: "0.75 SQ.MM", price: 5905, colors: SINGLE_COLOR },
  { id: "mc-3c-1.0", category: "Multi Core (3 Core)", length: "100 MTR", size: "1.0 SQ.MM", price: 7440, colors: SINGLE_COLOR },
  { id: "mc-3c-1.5", category: "Multi Core (3 Core)", length: "100 MTR", size: "1.5 SQ.MM", price: 10215, colors: SINGLE_COLOR },
  { id: "mc-3c-2.5", category: "Multi Core (3 Core)", length: "100 MTR", size: "2.5 SQ.MM", price: 16440, colors: SINGLE_COLOR },
  { id: "mc-3c-4.0", category: "Multi Core (3 Core)", length: "100 MTR", size: "4.0 SQ.MM", price: 26225, colors: SINGLE_COLOR },

  // --- 11. MULTI CORE 100 MTR - FOUR CORE ---
  { id: "mc-4c-0.5", category: "Multi Core (4 Core)", length: "100 MTR", size: "0.5 SQ.MM", price: 5490, colors: SINGLE_COLOR },
  { id: "mc-4c-0.75", category: "Multi Core (4 Core)", length: "100 MTR", size: "0.75 SQ.MM", price: 7555, colors: SINGLE_COLOR },
  { id: "mc-4c-1.0", category: "Multi Core (4 Core)", length: "100 MTR", size: "1.0 SQ.MM", price: 9550, colors: SINGLE_COLOR },
  { id: "mc-4c-1.5", category: "Multi Core (4 Core)", length: "100 MTR", size: "1.5 SQ.MM", price: 13610, colors: SINGLE_COLOR },
  { id: "mc-4c-2.5", category: "Multi Core (4 Core)", length: "100 MTR", size: "2.5 SQ.MM", price: 22125, colors: SINGLE_COLOR },
  { id: "mc-4c-4.0", category: "Multi Core (4 Core)", length: "100 MTR", size: "4.0 SQ.MM", price: 34110, colors: SINGLE_COLOR },

  // --- 12. MULTI CORE 100 MTR - SIX CORE ---
  { id: "mc-6c-0.5", category: "Multi Core (6 Core)", length: "100 MTR", size: "0.5 SQ.MM", price: 8155, colors: SINGLE_COLOR },
  { id: "mc-6c-0.75", category: "Multi Core (6 Core)", length: "100 MTR", size: "0.75 SQ.MM", price: 11480, colors: SINGLE_COLOR },
  { id: "mc-6c-1.0", category: "Multi Core (6 Core)", length: "100 MTR", size: "1.0 SQ.MM", price: 14920, colors: SINGLE_COLOR },
  { id: "mc-6c-1.5", category: "Multi Core (6 Core)", length: "100 MTR", size: "1.5 SQ.MM", price: 20650, colors: SINGLE_COLOR },
  { id: "mc-6c-2.5", category: "Multi Core (6 Core)", length: "100 MTR", size: "2.5 SQ.MM", price: 33035, colors: SINGLE_COLOR },
  { id: "mc-6c-4.0", category: "Multi Core (6 Core)", length: "100 MTR", size: "4.0 SQ.MM", price: 51870, colors: SINGLE_COLOR },

  // --- 13. SOLAR DC CABLE (100 MTR) ---
  { id: "solar-2.5-100", category: "Solar DC Cable", length: "100 MTR", size: "2.5 SQ.MM", price: 5790, colors: SINGLE_COLOR },
  { id: "solar-4.0-100", category: "Solar DC Cable", length: "100 MTR", size: "4.0 SQ.MM", price: 9005, colors: SINGLE_COLOR },
  { id: "solar-6.0-100", category: "Solar DC Cable", length: "100 MTR", size: "6.0 SQ.MM", price: 13155, colors: SINGLE_COLOR },

  // --- 14. CCTV CABLE --- (First/current price used for slash-separated values)
  { id: "cctv-rg59-3+1-90", category: "CCTV Cable", length: "90 MTR", size: "RG59 (3+1)", price: 4235, colors: SINGLE_COLOR },
  { id: "cctv-rg59-3+1-305", category: "CCTV Cable", length: "305 MTR", size: "RG59 (3+1)", price: 14345, colors: SINGLE_COLOR },
  { id: "cctv-genz-3+1-90", category: "CCTV Cable", length: "90 MTR", size: "GENZ 3+1", price: 2385, colors: SINGLE_COLOR },
  { id: "cctv-genz-3+1-180", category: "CCTV Cable", length: "180 MTR", size: "GENZ 3+1", price: 4700, colors: SINGLE_COLOR },
  { id: "cctv-rg59-4+1-90", category: "CCTV Cable", length: "90 MTR", size: "RG59 (4+1)", price: 4585, colors: SINGLE_COLOR },
  { id: "cctv-rg59-4+1-305", category: "CCTV Cable", length: "305 MTR", size: "RG59 (4+1)", price: 15545, colors: SINGLE_COLOR },
  { id: "cctv-genz-4+1-90", category: "CCTV Cable", length: "90 MTR", size: "GENZ 4+1", price: 2685, colors: SINGLE_COLOR },
  { id: "cctv-genz-4+1-180", category: "CCTV Cable", length: "180 MTR", size: "GENZ 4+1", price: 5305, colors: SINGLE_COLOR },

  // --- 15. SUB/FLAT 3-CORE --- (Per-meter rate)
  { id: "subflat-1.5", category: "Sub/Flat 3-Core", length: "1 MTR", size: "1.5 SQ.MM (PVC)", price: 122.40, colors: SINGLE_COLOR },
  { id: "subflat-2.5", category: "Sub/Flat 3-Core", length: "1 MTR", size: "2.5 SQ.MM (PVC)", price: 193.10, colors: SINGLE_COLOR },
  { id: "subflat-4.0", category: "Sub/Flat 3-Core", length: "1 MTR", size: "4.0 SQ.MM (PVC)", price: 277.50, colors: SINGLE_COLOR },
  { id: "subflat-6.0", category: "Sub/Flat 3-Core", length: "1 MTR", size: "6.0 SQ.MM (PVC)", price: 409.15, colors: SINGLE_COLOR },
  { id: "subflat-10", category: "Sub/Flat 3-Core", length: "1 MTR", size: "10 SQ.MM (PVC)", price: 750.20, colors: SINGLE_COLOR },
  { id: "subflat-16", category: "Sub/Flat 3-Core", length: "1 MTR", size: "16 SQ.MM (PVC)", price: 1181.35, colors: SINGLE_COLOR },

  // --- 16. TELEPHONE CABLE (90 MTR) ---
  { id: "tel-1p-0.4-90", category: "Telephone Cable", length: "90 MTR", size: "1 PAIR (0.4 SQ.MM)", price: 795, colors: SINGLE_COLOR },
  { id: "tel-1p-0.5-90", category: "Telephone Cable", length: "90 MTR", size: "1 PAIR (0.5 SQ.MM)", price: 1195, colors: SINGLE_COLOR },
  { id: "tel-2p-0.4-90", category: "Telephone Cable", length: "90 MTR", size: "2 PAIR (0.4 SQ.MM)", price: 1475, colors: SINGLE_COLOR },
  { id: "tel-2p-0.5-90", category: "Telephone Cable", length: "90 MTR", size: "2 PAIR (0.5 SQ.MM)", price: 2135, colors: SINGLE_COLOR },
  { id: "tel-3p-0.4-90", category: "Telephone Cable", length: "90 MTR", size: "3 PAIR (0.4 SQ.MM)", price: 2145, colors: SINGLE_COLOR },
  { id: "tel-3p-0.5-90", category: "Telephone Cable", length: "90 MTR", size: "3 PAIR (0.5 SQ.MM)", price: 3120, colors: SINGLE_COLOR },
  { id: "tel-4p-0.4-90", category: "Telephone Cable", length: "90 MTR", size: "4 PAIR (0.4 SQ.MM)", price: 2765, colors: SINGLE_COLOR },
  { id: "tel-4p-0.5-90", category: "Telephone Cable", length: "90 MTR", size: "4 PAIR (0.5 SQ.MM)", price: 4125, colors: SINGLE_COLOR },
  { id: "tel-5p-0.4-90", category: "Telephone Cable", length: "90 MTR", size: "5 PAIR (0.4 SQ.MM)", price: 3420, colors: SINGLE_COLOR },
  { id: "tel-5p-0.5-90", category: "Telephone Cable", length: "90 MTR", size: "5 PAIR (0.5 SQ.MM)", price: 5140, colors: SINGLE_COLOR },
  { id: "tel-10p-0.4-90", category: "Telephone Cable", length: "90 MTR", size: "10 PAIR (0.4 SQ.MM)", price: 7275, colors: SINGLE_COLOR },
  { id: "tel-10p-0.5-90", category: "Telephone Cable", length: "90 MTR", size: "10 PAIR (0.5 SQ.MM)", price: 10580, colors: SINGLE_COLOR },

  // --- 17. COAXIAL CABLES (JELLY) --- (First/current price used for slash-separated values)
  { id: "coax-rg59cu-100", category: "Coaxial Cable (Jelly)", length: "100 MTR", size: "RG-59 CU", price: 2350, colors: SINGLE_COLOR },
  { id: "coax-rg59cu-305", category: "Coaxial Cable (Jelly)", length: "305 MTR", size: "RG-59 CU", price: 7174, colors: SINGLE_COLOR },
  { id: "coax-rg6cu-100", category: "Coaxial Cable (Jelly)", length: "100 MTR", size: "RG-6 CU", price: 3260, colors: SINGLE_COLOR },
  { id: "coax-rg6cu-305", category: "Coaxial Cable (Jelly)", length: "305 MTR", size: "RG-6 CU", price: 9940, colors: SINGLE_COLOR },
  { id: "coax-rg11cu-100", category: "Coaxial Cable (Jelly)", length: "100 MTR", size: "RG-11 CU", price: 7605, colors: SINGLE_COLOR },
  { id: "coax-rg11cu-305", category: "Coaxial Cable (Jelly)", length: "305 MTR", size: "RG-11 CU", price: 23195, colors: SINGLE_COLOR },
  { id: "coax-rg6ccs-100", category: "Coaxial Cable (Jelly)", length: "100 MTR", size: "RG-6 CCS", price: 1845, colors: SINGLE_COLOR },
  { id: "coax-rg6ccs-90eco", category: "Coaxial Cable (Jelly)", length: "90M Eco Light", size: "RG-6 CCS", price: 1395, colors: SINGLE_COLOR },
  { id: "coax-rg6ccs-305", category: "Coaxial Cable (Jelly)", length: "305 MTR", size: "RG-6 CCS", price: 5624, colors: SINGLE_COLOR },
  { id: "coax-rg11ccs-100", category: "Coaxial Cable (Jelly)", length: "100 MTR", size: "RG-11 CCS", price: 3645, colors: SINGLE_COLOR },
  { id: "coax-rg11ccs-305", category: "Coaxial Cable (Jelly)", length: "305 MTR", size: "RG-11 CCS", price: 11110, colors: SINGLE_COLOR },
  { id: "coax-rg11cca-100", category: "Coaxial Cable (Jelly)", length: "100 MTR", size: "RG-11 CCA", price: 4225, colors: SINGLE_COLOR },
  { id: "coax-rg11cca-305", category: "Coaxial Cable (Jelly)", length: "305 MTR", size: "RG-11 CCA", price: 12892, colors: SINGLE_COLOR },

  // --- 18. UTP LAN CABLE (305 MTR) ---
  { id: "lan-cat6-305", category: "UTP LAN Cable", length: "305 MTR", size: "CAT6 4P", price: 16660, colors: SINGLE_COLOR },
  { id: "lan-cat5-305", category: "UTP LAN Cable", length: "305 MTR", size: "CAT5 4P", price: 12890, colors: SINGLE_COLOR },

  // --- 19. SPEAKER CABLES (100 MTR) --- (First/current price used for slash-separated values)
  { id: "spk-0.5-100", category: "Speaker Cable", length: "100 MTR", size: "0.5 SQ.MM", price: 2630, colors: SINGLE_COLOR },
  { id: "spk-0.75-100", category: "Speaker Cable", length: "100 MTR", size: "0.75 SQ.MM", price: 3840, colors: SINGLE_COLOR },
  { id: "spk-1.0-100", category: "Speaker Cable", length: "100 MTR", size: "1.0 SQ.MM", price: 4705, colors: SINGLE_COLOR },
  { id: "spk-1.5-100", category: "Speaker Cable", length: "100 MTR", size: "1.5 SQ.MM", price: 7045, colors: SINGLE_COLOR },
  { id: "spk-2.0-100", category: "Speaker Cable", length: "100 MTR", size: "2.0 SQ.MM", price: 10985, colors: SINGLE_COLOR },
  { id: "spk-2.5-100", category: "Speaker Cable", length: "100 MTR", size: "2.5 SQ.MM", price: 11710, colors: SINGLE_COLOR }
];

export const STORE_INFO = {
  name: "BODHILIGHTNING",
  location: "Perambalur",
  phone: "8940027894",
  whatsappPhone: "918940027894",
  priceListDate: "01 Dec 2026",
  gstPercentage: 18
};
