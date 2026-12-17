// רשימת הסיורים בפורטל. להוספת סיור: להוסיף שורה. kind: "audio" (הדרכה קולית), "intro" (חשיפה), "summary" (סיכום נושא), "guide" (מדריך כיס).
const TOURS = [
  { folder: "warsaw", kind: "audio", title: "שואת יהודי ורשא", place: "ורשה, פולין", summary: "מבוא ו־7 תחנות, מבית הכנסת נוז'יק עד האומשלאגפלאץ.", cover: "warsaw/images/station_4_ghetto_heroes_monument_polin.png" },
  { folder: "warsaw-choose", kind: "intro", title: "שלושה מסלולים, בחירה אחת", place: "ורשה, פולין", summary: "סרטון ותמונות להשוואה בין שלושה מסלולי אדריכלות.", cover: "https://commons.wikimedia.org/wiki/Special:FilePath/Plac_Zamkowy_w_Warszawie_2020d.jpg?width=640" },
  { folder: "polin", kind: "intro", title: "מוזיאון POLIN: בין שבר לתקווה", place: "ורשה, פולין", summary: "סרטון, קומיקס וגלריה על המוזיאון לתולדות יהודי פולין.", cover: "polin/comic/p1.jpg" },
  { folder: "warsaw-sketch", kind: "guide", title: "ורשה לרושמים", place: "ורשה, פולין", summary: "מדריך כיס לאורבן סקטצ׳ינג: סרט, רילס, תחנות ולוח לסוף מרץ.", cover: "warsaw-sketch/cover.svg" },
  { folder: "warsaw-library", kind: "summary", title: "ספריית ורשה", place: "ורשה, פולין", summary: "סיכומי קריאה: היסטוריה, רישום, סוף מרץ, קולינריה ושווקים.", cover: "warsaw-library/cover.svg" }
];
