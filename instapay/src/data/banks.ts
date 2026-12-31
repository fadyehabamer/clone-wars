/* The banks listed on instapay.eg on 31 December 2026, familiar names first. */
const files = import.meta.glob<string>('../assets/banks/*.webp', { eager: true, import: 'default' })

const rows: [id: string, en: string, ar: string][] = [
  ['nbe', 'National Bank of Egypt (NBE)', 'البنك الأهلي المصري'],
  ['banque-misr', 'Banque Misr', 'بنك مصر'],
  ['cib', 'CIB', 'البنك التجاري الدولي'],
  ['banque-du-caire', 'Banque du Caire', 'بنك القاهرة'],
  ['qnb', 'QNB', 'بنك قطر الوطني'],
  ['alexbank', 'AlexBank', 'بنك الإسكندرية'],
  ['hsbc', 'HSBC', 'إتش إس بي سي'],
  ['aaib', 'Arab African International Bank', 'البنك العربي الأفريقي الدولي'],
  ['faisal', 'Faisal Islamic Bank of Egypt', 'بنك فيصل الإسلامي المصري'],
  ['adib', 'Abu Dhabi Islamic Bank (ADIB)', 'مصرف أبوظبي الإسلامي'],
  ['fab', 'FABMISR', 'بنك أبوظبي الأول مصر'],
  ['credit-agricole', 'Crédit Agricole', 'كريدي أجريكول'],
  ['hdb', 'Housing and Development Bank', 'بنك التعمير والإسكان'],
  ['emirates-nbd', 'Emirates NBD', 'بنك الإمارات دبي الوطني'],
  ['attijariwafa', 'Attijariwafa Bank', 'التجاري وفا بنك'],
  ['nbk', 'National Bank of Kuwait (NBK)', 'بنك الكويت الوطني'],
  ['arab-bank', 'Arab Bank', 'البنك العربي'],
  ['adcb', 'Abu Dhabi Commercial Bank (ADCB)', 'بنك أبوظبي التجاري'],
  ['suez-canal', 'Suez Canal Bank', 'بنك قناة السويس'],
  ['united-bank', 'The United Bank', 'المصرف المتحد'],
  ['albaraka', 'Al Baraka Bank', 'بنك البركة'],
  ['egbank', 'EGBank', 'البنك المصري الخليجي'],
  ['ebank', 'EBank', 'البنك المصري لتنمية الصادرات'],
  ['saib', 'saib', 'بنك الشركة المصرفية العربية الدولية'],
  ['mashreq', 'Mashreq', 'بنك المشرق'],
  ['ai-bank', 'aiBANK', 'بنك الاستثمار العربي'],
  ['aib', 'Arab International Bank', 'المصرف العربي الدولي'],
  ['abk', 'Al Ahli Bank of Kuwait (ABK)', 'البنك الأهلي الكويتي'],
  ['ahli-united', 'Ahli United Bank', 'البنك الأهلي المتحد'],
  ['ealb', 'Egyptian Arab Land Bank', 'البنك العقاري المصري العربي'],
  ['citi', 'Citibank', 'سيتي بنك'],
]

export const banks = rows.map(([id, en, ar]) => ({ id, name: { ar, en }, logo: files[`../assets/banks/${id}.webp`] }))

/** Folds the spellings people mix up (أ إ آ ا, ة ه, ى ي), so a search finds the bank either way. */
export const fold = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064b-\u0655]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim()

export function findBanks(query: string) {
  const words = fold(query).split(/\s+/).filter(Boolean)
  return banks.filter((bank) => {
    const text = fold(`${bank.name.ar} ${bank.name.en} ${bank.id}`)
    return words.every((word) => text.includes(word))
  })
}
