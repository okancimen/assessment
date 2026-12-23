// Single source of truth for PISA 2025 scores. Read tables from here instead of
// hard-coding them: earlier posts published the PISA 2022 averages (Singapore
// 575, Japan 536, OECD 472) as if they were the 2025 results.
//
// Source: OECD, PISA 2025 Results (Volume I), table I.1, released 8 September
// 2026. The next cycle is PISA 2029 (the programme is now four-yearly).

export type PisaSubject = 'math' | 'reading' | 'science'

export interface PisaCountry {
  /** English name as used by the OECD */
  name: string
  /** Turkish name */
  tr: string
  math: number | null
  reading: number | null
  science: number | null
  oecd?: true
  /** One or more PISA sampling standards were not met (* in OECD tables) */
  caution?: true
}

export const PISA_2025_OECD_AVERAGE = { math: 463, reading: 461, science: 482 } as const

export const PISA_2025: PisaCountry[] = [
  { name: "B-S-J-Z (China)", tr: "Çin (B-S-J-Z)", math: 612, reading: 527, science: 597 },
  { name: "Singapore", tr: "Singapur", math: 563, reading: 535, science: 560 },
  { name: "Macao (China)", tr: "Makao (Çin)", math: 549, reading: 501, science: 541 },
  { name: "Chinese Taipei", tr: "Tayvan (Çin Taipei)", math: 546, reading: 508, science: 540 },
  { name: "Japan", tr: "Japonya", math: 525, reading: 503, science: 538, oecd: true },
  { name: "Estonia", tr: "Estonya", math: 508, reading: 499, science: 527, oecd: true },
  { name: "Korea", tr: "Güney Kore", math: 522, reading: 501, science: 526, oecd: true },
  { name: "United Kingdom", tr: "Birleşik Krallık", math: 488, reading: 494, science: 511, oecd: true },
  { name: "Canada", tr: "Kanada", math: 485, reading: 490, science: 510, oecd: true, caution: true },
  { name: "New Zealand", tr: "Yeni Zelanda", math: 480, reading: 497, science: 509, oecd: true, caution: true },
  { name: "Australia", tr: "Avustralya", math: 478, reading: 491, science: 509, oecd: true },
  { name: "Finland", tr: "Finlandiya", math: 469, reading: 474, science: 504, oecd: true },
  { name: "United States", tr: "ABD", math: 463, reading: 490, science: 502, oecd: true, caution: true },
  { name: "Switzerland", tr: "İsviçre", math: 499, reading: 470, science: 501, oecd: true },
  { name: "Ireland", tr: "İrlanda", math: 480, reading: 500, science: 500, oecd: true },
  { name: "Austria", tr: "Avusturya", math: 477, reading: 467, science: 497, oecd: true },
  { name: "Hong Kong (China)", tr: "Hong Kong (Çin)", math: 522, reading: 480, science: 496 },
  { name: "Poland", tr: "Polonya", math: 484, reading: 482, science: 495, oecd: true },
  { name: "Türkiye", tr: "Türkiye", math: 462, reading: 472, science: 494, oecd: true },
  { name: "Czechia", tr: "Çekya", math: 477, reading: 468, science: 490, oecd: true },
  { name: "Belgium", tr: "Belçika", math: 480, reading: 466, science: 490, oecd: true },
  { name: "Lithuania", tr: "Litvanya", math: 470, reading: 464, science: 488, oecd: true },
  { name: "Germany", tr: "Almanya", math: 464, reading: 465, science: 486, oecd: true },
  { name: "Netherlands", tr: "Hollanda", math: 483, reading: 441, science: 485, oecd: true, caution: true },
  { name: "Sweden", tr: "İsveç", math: 464, reading: 466, science: 485, oecd: true },
  { name: "Slovenia", tr: "Slovenya", math: 460, reading: 445, science: 484, oecd: true },
  { name: "France", tr: "Fransa", math: 458, reading: 456, science: 483, oecd: true },
  { name: "Italy", tr: "İtalya", math: 468, reading: 474, science: 483, oecd: true },
  { name: "Portugal", tr: "Portekiz", math: 460, reading: 462, science: 482, oecd: true },
  { name: "Hungary", tr: "Macaristan", math: 459, reading: 452, science: 480, oecd: true },
  { name: "Denmark", tr: "Danimarka", math: 471, reading: 460, science: 478, oecd: true },
  { name: "Spain", tr: "İspanya", math: 457, reading: 451, science: 477, oecd: true },
  { name: "Croatia", tr: "Hırvatistan", math: 455, reading: 453, science: 476 },
  { name: "Slovak Republic", tr: "Slovakya", math: 469, reading: 448, science: 475, oecd: true },
  { name: "Luxembourg", tr: "Lüksemburg", math: 458, reading: 443, science: 474, oecd: true },
  { name: "Norway", tr: "Norveç", math: 452, reading: 453, science: 470, oecd: true, caution: true },
  { name: "Latvia", tr: "Letonya", math: 460, reading: 430, science: 468, oecd: true },
  { name: "United Arab Emirates", tr: "Birleşik Arap Emirlikleri", math: 453, reading: 433, science: 458 },
  { name: "Viet Nam", tr: "Vietnam", math: 443, reading: 392, science: 457 },
  { name: "Malta", tr: "Malta", math: 439, reading: 415, science: 453 },
  { name: "Ukrainian regions (17 of 27)", tr: "Ukrayna (27 bölgeden 17’si)", math: 431, reading: 418, science: 448 },
  { name: "Uruguay", tr: "Uruguay", math: 405, reading: 423, science: 445 },
  { name: "Chile", tr: "Şili", math: 403, reading: 436, science: 442, oecd: true },
  { name: "Israel", tr: "İsrail", math: 433, reading: 436, science: 442, oecd: true },
  { name: "Iceland", tr: "İzlanda", math: 450, reading: 422, science: 441, oecd: true },
  { name: "Brunei Darussalam", tr: "Brunei", math: 435, reading: 426, science: 439 },
  { name: "Mauritius", tr: "Mauritius", math: 407, reading: 405, science: 438 },
  { name: "Uzbekistan", tr: "Özbekistan", math: null, reading: null, science: 438 },
  { name: "Montenegro", tr: "Karadağ", math: 411, reading: 418, science: 435 },
  { name: "Albania", tr: "Arnavutluk", math: 433, reading: 408, science: 435, caution: true },
  { name: "Qatar", tr: "Katar", math: 416, reading: 418, science: 434 },
  { name: "Greece", tr: "Yunanistan", math: 424, reading: 423, science: 434, oecd: true },
  { name: "Thailand", tr: "Tayland", math: 407, reading: 392, science: 432 },
  { name: "Serbia", tr: "Sırbistan", math: 417, reading: 415, science: 429 },
  { name: "Romania", tr: "Romanya", math: 419, reading: 413, science: 425 },
  { name: "Mongolia", tr: "Moğolistan", math: 419, reading: 374, science: 424 },
  { name: "Costa Rica", tr: "Kosta Rika", math: 387, reading: 416, science: 424, oecd: true },
  { name: "Georgia", tr: "Gürcistan", math: 416, reading: 384, science: 422 },
  { name: "Moldova", tr: "Moldova", math: 410, reading: 404, science: 422 },
  { name: "Bulgaria", tr: "Bulgaristan", math: 405, reading: 387, science: 421 },
  { name: "Kazakhstan", tr: "Kazakistan", math: 414, reading: 385, science: 420 },
  { name: "Malaysia", tr: "Malezya", math: 397, reading: 393, science: 419 },
  { name: "Colombia", tr: "Kolombiya", math: 381, reading: 399, science: 414, oecd: true },
  { name: "Mexico", tr: "Meksika", math: 388, reading: 408, science: 414, oecd: true },
  { name: "Saudi Arabia", tr: "Suudi Arabistan", math: 390, reading: 387, science: 413 },
  { name: "Cyprus", tr: "Kıbrıs", math: 412, reading: 379, science: 411 },
  { name: "Azerbaijan", tr: "Azerbaycan", math: 422, reading: 374, science: 409 },
  { name: "Brazil", tr: "Brezilya", math: 377, reading: 408, science: 409 },
  { name: "Jordan", tr: "Ürdün", math: 388, reading: 363, science: 407 },
  { name: "Peru", tr: "Peru", math: 382, reading: 390, science: 406 },
  { name: "Ecuador", tr: "Ekvador", math: 366, reading: 385, science: 393 },
  { name: "Argentina", tr: "Arjantin", math: 367, reading: 389, science: 393 },
  { name: "Indonesia", tr: "Endonezya", math: 364, reading: 365, science: 389 },
  { name: "El Salvador", tr: "El Salvador", math: 346, reading: 366, science: 385 },
  { name: "Cambodia", tr: "Kamboçya", math: 366, reading: 347, science: 382 },
  { name: "North Macedonia", tr: "Kuzey Makedonya", math: 380, reading: 357, science: 378 },
  { name: "Philippines", tr: "Filipinler", math: 371, reading: 367, science: 373 },
  { name: "Lebanon", tr: "Lübnan", math: 377, reading: 331, science: 372 },
  { name: "Armenia", tr: "Ermenistan", math: 376, reading: 348, science: 369 },
  { name: "Kyrgyzstan", tr: "Kırgızistan", math: 364, reading: 344, science: 363 },
  { name: "Dominican Republic", tr: "Dominik Cumhuriyeti", math: 339, reading: 346, science: 361 },
  { name: "Palestinian Authority", tr: "Filistin", math: 354, reading: 350, science: 359 },
  { name: "Morocco", tr: "Fas", math: 355, reading: 321, science: 358 },
  { name: "Kosovo", tr: "Kosova", math: 350, reading: 340, science: 357 },
  { name: "Paraguay", tr: "Paraguay", math: 334, reading: 352, science: 355 },
  { name: "Kurdistan Region (Iraq)", tr: "Kürdistan Bölgesi (Irak)", math: 339, reading: 312, science: 352 },
  { name: "Guatemala", tr: "Guatemala", math: 334, reading: 337, science: 351 },
  { name: "Zambia", tr: "Zambiya", math: 314, reading: 325, science: 337 },
  { name: "Kenya", tr: "Kenya", math: 326, reading: 320, science: 335 },
  { name: "Dushanbe (Tajikistan)", tr: "Duşanbe (Tacikistan)", math: 382, reading: 368, science: 334 },
  { name: "Rwanda", tr: "Ruanda", math: 312, reading: 301, science: 317 },
]

/** Position by mean score; countries with equal scores share a position. */
export function pisaRank(country: PisaCountry, subject: PisaSubject): number | null {
  const score = country[subject]
  if (score === null) return null
  return 1 + PISA_2025.filter((c) => (c[subject] ?? 0) > score).length
}

export function pisaSortedBy(subject: PisaSubject): PisaCountry[] {
  return PISA_2025.filter((c) => c[subject] !== null).sort((a, b) => b[subject]! - a[subject]!)
}
