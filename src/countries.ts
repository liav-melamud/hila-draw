/** Countries where the animals in the app live. Flags are emoji, so they work offline. */

export type Continent = 'asia' | 'africa' | 'europe' | 'northAmerica' | 'southAmerica' | 'oceania' | 'antarctica'

export interface Country {
  code: string
  name: string
  flag: string
  continent: Continent
  /** One sentence about the country, for a child. */
  about: string
}

export const continentNames: Record<Continent, string> = {
  asia: 'אסיה',
  africa: 'אפריקה',
  europe: 'אירופה',
  northAmerica: 'צפון אמריקה',
  southAmerica: 'דרום אמריקה',
  oceania: 'אוקיאניה',
  antarctica: 'אנטארקטיקה',
}

export const countries: Country[] = [
  { code: 'IL', name: 'ישראל', flag: '🇮🇱', continent: 'asia', about: 'המדינה שלנו! יש בה מדבר, ים, הרים וחרמון עם שלג.' },
  { code: 'CN', name: 'סין', flag: '🇨🇳', continent: 'asia', about: 'המדינה עם הכי הרבה אנשים בעולם, ויש בה את החומה הסינית הארוכה.' },
  { code: 'IN', name: 'הודו', flag: '🇮🇳', continent: 'asia', about: 'מדינה ענקית וחמה, עם ג׳ונגלים והרי ההימלאיה.' },
  { code: 'JP', name: 'יפן', flag: '🇯🇵', continent: 'asia', about: 'מדינה של איים, עם הר געש מושלג בשם פוג׳י.' },
  { code: 'KE', name: 'קניה', flag: '🇰🇪', continent: 'africa', about: 'מדינה באפריקה עם סוואנה רחבה, שבה חיות גדולות מסתובבות חופשי.' },
  { code: 'EG', name: 'מצרים', flag: '🇪🇬', continent: 'africa', about: 'השכנה שלנו בדרום, עם הפירמידות ונהר הנילוס.' },
  { code: 'MG', name: 'מדגסקר', flag: '🇲🇬', continent: 'africa', about: 'אי גדול ליד אפריקה. הרבה מהחיות שלו לא חיות בשום מקום אחר.' },
  { code: 'RU', name: 'רוסיה', flag: '🇷🇺', continent: 'europe', about: 'המדינה הכי גדולה בעולם, עם יערות ענקיים וחורף קר מאוד.' },
  { code: 'NO', name: 'נורווגיה', flag: '🇳🇴', continent: 'europe', about: 'מדינה קרה בצפון, עם מפרצים ארוכים בין הרים.' },
  { code: 'CA', name: 'קנדה', flag: '🇨🇦', continent: 'northAmerica', about: 'מדינה ענקית עם המון יערות ואגמים. על הדגל שלה יש עלה של עץ אדר.' },
  { code: 'MX', name: 'מקסיקו', flag: '🇲🇽', continent: 'northAmerica', about: 'מדינה חמה וצבעונית, עם מדבריות, ג׳ונגלים ופירמידות עתיקות.' },
  { code: 'BR', name: 'ברזיל', flag: '🇧🇷', continent: 'southAmerica', about: 'יש בה את יער הגשם של האמזונס, היער הגדול בעולם.' },
  { code: 'AU', name: 'אוסטרליה', flag: '🇦🇺', continent: 'oceania', about: 'מדינה שהיא גם יבשת שלמה! יש בה חיות שאין בשום מקום אחר.' },
  { code: 'NZ', name: 'ניו זילנד', flag: '🇳🇿', continent: 'oceania', about: 'שני איים רחוקים באוקיינוס, עם הרים ירוקים והמון כבשים.' },
  { code: 'AQ', name: 'אנטארקטיקה', flag: '🇦🇶', continent: 'antarctica', about: 'זו לא מדינה אלא יבשת של קרח בקצה הדרומי של העולם. אף אחד לא גר שם קבוע.' },
]

export const countryByCode = (code?: string) => countries.find((c) => c.code === code)
