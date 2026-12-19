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
  { code: 'ID', name: 'אינדונזיה', flag: '🇮🇩', continent: 'asia', about: 'מדינה של אלפי איים חמים, מלאה ביערות גשם והרי געש.' },
  { code: 'NP', name: 'נפאל', flag: '🇳🇵', continent: 'asia', about: 'מדינה קטנה בהרים, ויש בה את ההר הכי גבוה בעולם: האוורסט. הדגל שלה הוא היחיד שאינו מלבן!' },
  { code: 'PH', name: 'הפיליפינים', flag: '🇵🇭', continent: 'asia', about: 'מדינה של יותר מ-7,000 איים באוקיינוס השקט.' },
  { code: 'CD', name: 'קונגו', flag: '🇨🇩', continent: 'africa', about: 'מדינה גדולה באמצע אפריקה, עם יער גשם ענק ונהר רחב.' },
  { code: 'TZ', name: 'טנזניה', flag: '🇹🇿', continent: 'africa', about: 'יש בה את ההר הכי גבוה באפריקה, הקילימנג׳רו, עם שלג על הפסגה.' },
  { code: 'ZA', name: 'דרום אפריקה', flag: '🇿🇦', continent: 'africa', about: 'המדינה בקצה הדרומי של אפריקה, שם נפגשים שני אוקיינוסים.' },
  { code: 'GB', name: 'בריטניה', flag: '🇬🇧', continent: 'europe', about: 'מדינה על אי, עם מלך, אוטובוסים אדומים בשתי קומות והרבה גשם.' },
  { code: 'FR', name: 'צרפת', flag: '🇫🇷', continent: 'europe', about: 'יש בה את מגדל אייפל בפריז, ואופים בה המון באגטים וקרואסונים.' },
  { code: 'ES', name: 'ספרד', flag: '🇪🇸', continent: 'europe', about: 'מדינה חמה ושמשית עם חופים, ריקודי פלמנקו ופאייה.' },
  { code: 'DE', name: 'גרמניה', flag: '🇩🇪', continent: 'europe', about: 'מדינה באמצע אירופה, עם יערות, טירות ומכוניות.' },
  { code: 'IT', name: 'איטליה', flag: '🇮🇹', continent: 'europe', about: 'מדינה בצורת מגף! משם הגיעו הפיצה והספגטי.' },
  { code: 'NL', name: 'הולנד', flag: '🇳🇱', continent: 'europe', about: 'מדינה שטוחה עם תעלות מים, טחנות רוח, צבעונים והמון אופניים.' },
  { code: 'CH', name: 'שווייץ', flag: '🇨🇭', continent: 'europe', about: 'מדינה של הרים מושלגים (האלפים), שוקולד ושעונים. הדגל שלה מרובע!' },
  { code: 'IS', name: 'איסלנד', flag: '🇮🇸', continent: 'europe', about: 'אי קר בצפון, עם הרי געש, מעיינות חמים וקרחונים.' },
  { code: 'GR', name: 'יוון', flag: '🇬🇷', continent: 'europe', about: 'מדינה עם המון איים בים התיכון, וסיפורים עתיקים על אלים וגיבורים.' },
  { code: 'US', name: 'ארצות הברית', flag: '🇺🇸', continent: 'northAmerica', about: 'מדינה ענקית עם 50 מדינות קטנות בתוכה. על הדגל יש 50 כוכבים.' },
  { code: 'GL', name: 'גרינלנד', flag: '🇬🇱', continent: 'northAmerica', about: 'האי הכי גדול בעולם, ורובו מכוסה בקרח.' },
  { code: 'CU', name: 'קובה', flag: '🇨🇺', continent: 'northAmerica', about: 'אי חם בים הקריבי, עם חופים לבנים ומכוניות ישנות וצבעוניות.' },
  { code: 'CR', name: 'קוסטה ריקה', flag: '🇨🇷', continent: 'northAmerica', about: 'מדינה קטנה ומלאה ביערות גשם, הרי געש וחיות צבעוניות.' },
  { code: 'CO', name: 'קולומביה', flag: '🇨🇴', continent: 'southAmerica', about: 'מדינה עם המון סוגים של ציפורים, יותר מכמעט כל מקום אחר בעולם.' },
  { code: 'PE', name: 'פרו', flag: '🇵🇪', continent: 'southAmerica', about: 'מדינה בהרי האנדים, עם עיר עתיקה על פסגת הר: מאצ׳ו פיצ׳ו.' },
  { code: 'EC', name: 'אקוודור', flag: '🇪🇨', continent: 'southAmerica', about: 'השם שלה אומר "קו המשווה", הקו שעובר באמצע כדור הארץ. יש לה גם את איי גלפגוס.' },
  { code: 'AR', name: 'ארגנטינה', flag: '🇦🇷', continent: 'southAmerica', about: 'מדינה ארוכה עם מישורים רחבים, קרחונים, וכדורגל!' },
  { code: 'FJ', name: 'פיג׳י', flag: '🇫🇯', continent: 'oceania', about: 'איים קטנים וחמים באמצע האוקיינוס השקט, עם שוניות אלמוגים.' },
  { code: 'AQ', name: 'אנטארקטיקה', flag: '🇦🇶', continent: 'antarctica', about: 'זו לא מדינה אלא יבשת של קרח בקצה הדרומי של העולם. אף אחד לא גר שם קבוע.' },
]

export const countryByCode = (code?: string) => countries.find((c) => c.code === code)
