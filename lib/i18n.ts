export interface Language {
  code: string
  name: string
  nativeName: string
  flag: string
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", nativeName: "हिंदी", flag: "🇮🇳" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", flag: "🇧🇩" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", flag: "🇮🇳" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", flag: "🇮🇳" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", flag: "🇮🇳" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", flag: "🇮🇳" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", flag: "🇮🇳" },
  { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ", flag: "🇮🇳" },
]

export type TranslationKey =
  | "common.welcome"
  | "common.loading"
  | "common.error"
  | "common.retry"
  | "common.save"
  | "common.cancel"
  | "common.continue"
  | "common.back"
  | "nav.home"
  | "nav.student"
  | "nav.teacher"
  | "nav.settings"
  | "student.dashboard"
  | "student.progress"
  | "student.achievements"
  | "student.lessons"
  | "student.grade"
  | "student.score"
  | "student.stars"
  | "student.badges"
  | "teacher.dashboard"
  | "teacher.students"
  | "teacher.analytics"
  | "teacher.reports"
  | "teacher.classOverview"
  | "games.circuit.title"
  | "games.circuit.description"
  | "games.plantGrowth.title"
  | "games.plantGrowth.description"
  | "games.waterCycle.title"
  | "games.waterCycle.description"
  | "games.fractions.title"
  | "games.fractions.description"
  | "sync.online"
  | "sync.offline"
  | "sync.syncNow"
  | "sync.upToDate"
  | "sync.ready"
  | "sync.failed"
  | "sync.allUpToDate"
  | "sync.pending"
  | "sync.items"
   | "sync.progress"
  | "sync.progressRecords"
  | "sync.gameSessions"
  | "sync.status"
  | "sync.synchronizing"
  | "sync.inProgress"
  | "sync.errorMessage"
  | "sync.sessions"
  | "sync.cached"
  | "sync.syncing"
  | "sync.lastSync"
  | "settings.language"
  | "settings.audio"
  | "settings.notifications"

export const translations: Record<string, Record<TranslationKey, string>> = {
  en: {
    "common.welcome": "Welcome",
    "common.loading": "Loading...",
    "common.error": "Error",
    "common.retry": "Retry",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.continue": "Continue",
    "common.back": "Back",
    "nav.home": "Home",
    "nav.student": "Student",
    "nav.teacher": "Teacher",
    "nav.settings": "Settings",
    "student.dashboard": "Student Dashboard",
    "student.progress": "Progress",
    "student.achievements": "Achievements",
    "student.lessons": "Lessons",
    "student.grade": "Grade",
    "student.score": "Score",
    "student.stars": "Stars",
    "student.badges": "Badges",
    "teacher.dashboard": "Teacher Dashboard",
    "teacher.students": "Students",
    "teacher.analytics": "Analytics",
    "teacher.reports": "Reports",
    "teacher.classOverview": "Class Overview",
    "games.circuit.title": "Circuit Builder",
    "games.circuit.description": "Learn about electricity by building circuits",
    "games.plantGrowth.title": "Plant Growth",
    "games.plantGrowth.description": "Discover how plants grow and what they need",
    "games.waterCycle.title": "Water Cycle",
    "games.waterCycle.description": "Explore how water moves through our environment",
    "games.fractions.title": "Fraction Fun",
    "games.fractions.description": "Master fractions through interactive puzzles",
    "sync.online": "Online",
    "sync.offline": "Offline",
  "sync.syncNow": "Sync Now",
  "sync.upToDate": "Up to date",
  "sync.ready": "Ready to sync",
  "sync.failed": "Sync failed",
  "sync.allUpToDate": "All data is synchronized and up to date.",
  "sync.pending": "Pending Sync",
  "sync.items": "items",
  "sync.progressRecords": "progress records",
  "sync.gameSessions": "game sessions",
  "sync.status": "Status",
  "sync.synchronizing": "Synchronizing",
  "sync.inProgress": "In progress...",
  "sync.errorMessage": "Sync failed. Check your internet connection and try again.",
  "sync.sessions": "Sessions",
  "sync.cached": "Cached",
  "sync.progress": "Progress",
  "sync.syncing": "Syncing...",
  "sync.lastSync": "Last sync",
    "settings.language": "Language",
    "settings.audio": "Audio",
    "settings.notifications": "Notifications",
  },
  hi: {
    "common.welcome": "स्वागत",
    "common.loading": "लोड हो रहा है...",
    "common.error": "त्रुटि",
    "common.retry": "पुनः प्रयास",
    "common.save": "सेव करें",
    "common.cancel": "रद्द करें",
    "common.continue": "जारी रखें",
    "common.back": "वापस",
    "nav.home": "होम",
    "nav.student": "छात्र",
    "nav.teacher": "शिक्षक",
    "nav.settings": "सेटिंग्स",
    "student.dashboard": "छात्र डैशबोर्ड",
    "student.progress": "प्रगति",
    "student.achievements": "उपलब्धियां",
    "student.lessons": "पाठ",
    "student.grade": "कक्षा",
    "student.score": "स्कोर",
    "student.stars": "सितारे",
    "student.badges": "बैज",
    "teacher.dashboard": "शिक्षक डैशबोर्ड",
    "teacher.students": "छात्र",
    "teacher.analytics": "विश्लेषण",
    "teacher.reports": "रिपोर्ट",
    "teacher.classOverview": "कक्षा अवलोकन",
    "games.circuit.title": "सर्किट बिल्डर",
    "games.circuit.description": "सर्किट बनाकर बिजली के बारे में सीखें",
    "games.plantGrowth.title": "पौधे की वृद्धि",
    "games.plantGrowth.description": "जानें कि पौधे कैसे बढ़ते हैं और उन्हें क्या चाहिए",
    "games.waterCycle.title": "जल चक्र",
    "games.waterCycle.description": "देखें कि पानी हमारे वातावरण में कैसे घूमता है",
    "games.fractions.title": "भिन्न मज़ा",
    "games.fractions.description": "इंटरैक्टिव पहेलियों के माध्यम से भिन्न में महारत हासिल करें",
    "sync.online": "ऑनलाइन",
    "sync.offline": "ऑफलाइन",
  "sync.syncNow": "सिंक करें",
  "sync.upToDate": "अप टू डेट",
  "sync.ready": "सिंक करने के लिए तैयार",
  "sync.failed": "सिंक विफल",
  "sync.allUpToDate": "सभी डेटा सिंक्रनाइज़ और अप टू डेट है।",
  "sync.pending": "लम्बित सिंक",
  "sync.items": "आइटम",
  "sync.progressRecords": "प्रगति रिकॉर्ड",
  "sync.gameSessions": "गेम सेशन",
  "sync.status": "स्थिति",
  "sync.synchronizing": "सिंक हो रहा है",
  "sync.inProgress": "प्रगति में...",
  "sync.errorMessage": "सिंक विफल। अपना इंटरनेट कनेक्शन जांचें और पुनः प्रयास करें।",
  "sync.sessions": "सत्र",
  "sync.cached": "कैश्ड",
  "sync.progress": "प्रगति",
  "sync.syncing": "सिंक हो रहा है...",
  "sync.lastSync": "अंतिम सिंक",
    "settings.language": "भाषा",
    "settings.audio": "ऑडियो",
    "settings.notifications": "सूचनाएं",
  },
  or: {
    "common.welcome": "ସ୍ୱାଗତ",
    "common.loading": "ଲୋଡ୍ ହେଉଛି...",
    "common.error": "ତ୍ରୁଟି",
    "common.retry": "ପୁନର୍ଯ୍ୟାତ୍ନ",
    "common.save": "ସଞ୍ଚୟ",
    "common.cancel": "ବାତିଲ୍",
    "common.continue": "ଚାଲୁ ରଖନ୍ତୁ",
    "common.back": "ପଛକୁ",
    "nav.home": "ବାଡି",
    "nav.student": "ଛାତ୍ର",
    "nav.teacher": "ଶିକ୍ଷକ",
    "nav.settings": "ସେଟିଂସ୍",
    "student.dashboard": "ଛାତ୍ର ଡ୍ୟାସବୋର୍ଡ",
    "student.progress": "ପ୍ରଗତି",
    "student.achievements": "ସଫଳତା",
    "student.lessons": "ପାଠ",
    "student.grade": "ଶ୍ରେଣୀ",
    "student.score": "ସ୍କୋର",
    "student.stars": "ତାରା",
    "student.badges": "ବ୍ୟାଜ",
    "teacher.dashboard": "ଶିକ୍ଷକ ଡ୍ୟାସବୋର୍ଡ",
    "teacher.students": "ଛାତ୍ର",
    "teacher.analytics": "ବିଶ୍ଲେଷଣ",
    "teacher.reports": "ରିପୋର୍ଟ",
    "teacher.classOverview": "କକ୍ଷା ଅବଲୋକନ",
    "games.circuit.title": "ସର୍କିଟ ନିର୍ମାତା",
    "games.circuit.description": "ସର୍କିଟ ତିଆରି କରି ବିଦ୍ୟୁତ ବିଷୟରେ ଜାଣନ୍ତୁ",
    "games.plantGrowth.title": "ଗଛ ବୃଦ୍ଧି",
    "games.plantGrowth.description": "ଜାଣନ୍ତୁ କିପରି ଗଛ ବୃଦ୍ଧି ପାଉଛନ୍ତି",
    "games.waterCycle.title": "ଜଳ ଚକ୍ର",
    "games.waterCycle.description": "ଜାଣନ୍ତୁ କିପରି ପାଣି ଚଲିଥାଏ",
    "games.fractions.title": "ଭିନ୍ନ ମଜା",
    "games.fractions.description": "ଇଣ୍ଟରାକ୍ଟିଭ୍ ପଜଲ୍ ମାଧ୍ୟମରେ ଭିନ୍ନ ଶିଖନ୍ତୁ",
    "sync.online": "ଅନଲାଇନ୍",
    "sync.offline": "ଅଫଲାଇନ୍",
    "sync.syncNow": "ସିଙ୍କ୍ କରନ୍ତୁ",
    "sync.upToDate": "ଅପ୍ ଟୁ ଡେଟ୍",
    "sync.ready": "ସିଙ୍କ୍ ପାଇଁ ତୟାର",
    "sync.failed": "ସିଙ୍କ୍ ବିଫଳ",
    "sync.allUpToDate": "ସମସ୍ତ ତଥ୍ୟ ସିଙ୍କ୍ ହୋଇଛି",
    "sync.pending": "ଲମ୍ବିତ ସିଙ୍କ୍",
    "sync.items": "ଆଇଟମ୍",
    "sync.progressRecords": "ପ୍ରଗତି ରେକର୍ଡ",
    "sync.gameSessions": "ଗେମ୍ ସେସନ୍",
    "sync.status": "ସ୍ଥିତି",
    "sync.synchronizing": "ସିଙ୍କ୍ ହେଉଛି",
    "sync.inProgress": "ଚାଲିଛି...",
    "sync.errorMessage": "ସିଙ୍କ୍ ବିଫଳ। ଇଣ୍ଟରନେଟ୍ ଯୋଗାଯୋଗ ଯାଞ୍ଚ କରନ୍ତୁ।",
    "sync.sessions": "ସେସନ୍",
    "sync.cached": "କ୍ୟାଶ୍ ହୋଇଛି",
    "sync.progress": "ପ୍ରଗତି",
    "sync.syncing": "ସିଙ୍କ୍ ହେଉଛି...",
    "sync.lastSync": "ଶେଷ ସିଙ୍କ୍",
    "settings.language": "ଭାଷା",
    "settings.audio": "ଆଡିଓ",
    "settings.notifications": "ସୂଚନା",
  },
  // Additional languages would be added here
}

export class I18nManager {
  private currentLanguage = "en"
  private fallbackLanguage = "en"

  constructor() {
    this.loadLanguageFromStorage()
  }

  private loadLanguageFromStorage() {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("rural-stem-language")
      if (saved && this.isLanguageSupported(saved)) {
        this.currentLanguage = saved
      } else {
        // Detect browser language
        const browserLang = navigator.language.split("-")[0]
        if (this.isLanguageSupported(browserLang)) {
          this.currentLanguage = browserLang
        }
      }
    }
  }

  private isLanguageSupported(lang: string): boolean {
    return SUPPORTED_LANGUAGES.some((l) => l.code === lang)
  }

  setLanguage(languageCode: string) {
    if (this.isLanguageSupported(languageCode)) {
      this.currentLanguage = languageCode
      if (typeof window !== "undefined") {
        localStorage.setItem("rural-stem-language", languageCode)
        // Trigger language change event
        window.dispatchEvent(
          new CustomEvent("languageChanged", {
            detail: { language: languageCode },
          }),
        )
      }
    }
  }

  getCurrentLanguage(): string {
    return this.currentLanguage
  }

  translate(key: TranslationKey): string {
    const currentTranslations = translations[this.currentLanguage]
    const fallbackTranslations = translations[this.fallbackLanguage]

    return currentTranslations?.[key] || fallbackTranslations?.[key] || key
  }

  getLanguageInfo(code: string): Language | undefined {
    return SUPPORTED_LANGUAGES.find((lang) => lang.code === code)
  }

  getAllLanguages(): Language[] {
    return SUPPORTED_LANGUAGES
  }
}

export const i18n = new I18nManager()
