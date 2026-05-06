import React, { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext();

export const useSettings = () => useContext(SettingsContext);

// Translations Dictionary
const translations = {
    en: {
        settings: "Settings",
        general: "General",
        security: "Security",
        appTheme: "App Theme",
        selectTheme: "Select your preferred visual style",
        notifications: "Notifications",
        receiveUpdates: "Receive updates and alerts",
        language: "Language",
        chooseLanguage: "Choose your preferred language",
        soundVibration: "Sound & Vibration",
        enableSound: "Enable haptic feedback and sounds",
        about: "About LegacyLock",
        developedBy: "Developed by LegacyLock Inc. Securing your digital afterlife.",
        helpSupport: "Help & Support",
        masterPin: "Master PIN",
        changePin: "Change PIN",
        resetPin: "Reset your high-security PIN",
        biometricAuth: "Biometric Auth",
        useBiometric: "Use Fingerprint / Face ID",
        autoLockTimer: "Auto-Lock Timer",
        lockAfter: "Lock app after inactivity",
        intrusionAlert: "Intrusion Alert",
        notifyFailed: "Notify on wrong attempts",
        dataManagement: "Data Management",
        backupData: "Backup Data",
        restoreData: "Restore Data",
        dangerZone: "Danger Zone",
        securelySignOut: "Securely sign out from all connected devices",
        logoutAll: "Logout All Devices",
        dashboard: "Dashboard",
        vault: "Vault",
        will: "Digital Will",
        contacts: "Trusted Contacts",
        admin: "Admin",
        mildLight: "Mild (Light)",
        darkCyber: "Dark Cyber",
        systemDefault: "System Default",
        seconds: "Seconds",
        minute: "Minute",
        minutes: "Minutes",
        changePassword: "Change Password",
        currentPassword: "Current Password",
        newPassword: "New Password",
        confirmPassword: "Confirm Password",
        saveChanges: "Save Changes",
        cancel: "Cancel",
        appLock: "App Lock"
    },
    hi: {
        settings: "सेटिंग्स",
        general: "सामान्य",
        security: "सुरक्षा",
        appTheme: "ऐप थीम",
        selectTheme: "अपनी पसंदीदा शैली चुनें",
        notifications: "सूचनाएं",
        receiveUpdates: "अपडेट और अलर्ट प्राप्त करें",
        language: "भाषा",
        chooseLanguage: "अपनी पसंद की भाषा चुनें",
        soundVibration: "ध्वनि और कंपन",
        enableSound: "ध्वनि और हैप्टिक फीडबैक सक्षम करें",
        about: "LegacyLock के बारे में",
        developedBy: "LegacyLock Inc. द्वारा विकसित। आपके डिजिटल जीवन को सुरक्षित करना।",
        helpSupport: "सहायता और समर्थन",
        masterPin: "मास्टर पिन",
        changePin: "पिन बदलें",
        resetPin: "अपना उच्च-सुरक्षा पिन रीसेट करें",
        biometricAuth: "बायोमेट्रिक प्रमाणीकरण",
        useBiometric: "फिंगरप्रिंट / फेस आईडी का उपयोग करें",
        autoLockTimer: "ऑटो-लॉक टाइमर",
        lockAfter: "निष्क्रियता के बाद ऐप लॉक करें",
        intrusionAlert: "घुसपैठ की चेतावनी",
        notifyFailed: "गलत प्रयासों पर सूचित करें",
        dataManagement: "डेटा प्रबंधन",
        backupData: "डेटा का बैकअप लें",
        restoreData: "डेटा पुनर्स्थापित करें",
        dangerZone: "खतरे का क्षेत्र",
        securelySignOut: "सभी कनेक्टेड डिवाइस से सुरक्षित रूप से साइन आउट करें",
        logoutAll: "सभी डिवाइस से लॉग आउट करें",
        dashboard: "डैशबोर्ड",
        vault: "वॉल्ट",
        will: "डिजिटल वसीयत",
        contacts: "विश्वसनीय संपर्क",
        admin: "एडमिन",
        mildLight: "हल्का (Light)",
        darkCyber: "डार्क साइबर",
        systemDefault: "सिस्टम डिफ़ॉल्ट",
        seconds: "सेकंड",
        minute: "मिनट",
        minutes: "मिनट",
        changePassword: "पासवर्ड बदलें",
        currentPassword: "वर्तमान पासवर्ड",
        newPassword: "नया पासवर्ड",
        confirmPassword: "पासवर्ड की पुष्टि करें",
        saveChanges: "परिवर्तन सहेजें",
        cancel: "रद्द करें",
        appLock: "ऐप लॉक"
    },
    ta: {
        settings: "அமைப்புகள்",
        general: "பொது",
        security: "பாதுகாப்பு",
        appTheme: "செயலி தீம்",
        selectTheme: "விருப்பமான பாணியைத் தேர்ந்தெடுக்கவும்",
        notifications: "அறிவிப்புகள்",
        receiveUpdates: "புதுப்பிப்புகள் மற்றும் எச்சரிக்கைகளைப் பெறுங்கள்",
        language: "மொழி",
        chooseLanguage: "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",
        soundVibration: "ஒலி & அதிர்வு",
        enableSound: "ஒலி மற்றும் அதிர்வுகளை இயக்கவும்",
        about: "லெகசி லாக் பற்றி",
        developedBy: "LegacyLock இன்க் மூலம் உருவாக்கப்பட்டது. உங்கள் டிஜிட்டல் வாழ்க்கையைப் பாதுகாக்கிறது.",
        helpSupport: "உதவி & ஆதரவு",
        masterPin: "முதன்மை பின்",
        changePin: "பின்னை மாற்றவும்",
        resetPin: "உங்கள் உயர் பாதுகாப்பு பின்னை மீட்டமைக்கவும்",
        biometricAuth: "பயோமெட்ரிக் அங்கீகாரம்",
        useBiometric: "கைரேகை / முக அடையாளத்தைப் பயன்படுத்தவும்",
        autoLockTimer: "தானியங்கி பூட்டு",
        lockAfter: "செயல்படாத பிறகு பயன்பாட்டைப் பூட்டவும்",
        intrusionAlert: "ஊடுருவல் எச்சரிக்கை",
        notifyFailed: "தவறான முயற்சிகளில் அறிவிக்கவும்",
        dataManagement: "தரவு மேலாண்மை",
        backupData: "தரவு காப்புப்பிரதி",
        restoreData: "தரவை மீட்டமைக்கவும்",
        dangerZone: "ஆபத்து மண்டலம்",
        securelySignOut: "அனைத்து சாதனங்களிலிருந்தும் பாதுகாப்பாக வெளியேறவும்",
        logoutAll: "எல்லா சாதனங்களிலிருந்தும் வெளியேறு",
        dashboard: "முகப்பு",
        vault: "பெட்டகம்",
        will: "டிஜிட்டல் உயில்",
        contacts: "நம்பகமான தொடர்புகள்",
        admin: "நிர்வாகி",
        mildLight: "லேசான (Light)",
        darkCyber: "டார்க் சைபர்",
        systemDefault: "கணினி இயல்புநிலை",
        seconds: "விநாடிகள்",
        minute: "நிமிடம்",
        minutes: "நிமிடங்கள்",
        changePassword: "கடவுச்சொல்லை மாற்றவும்",
        currentPassword: "தற்போதைய கடவுச்சொல்",
        newPassword: "புதிய கடவுச்சொல்",
        confirmPassword: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
        saveChanges: "மாற்றங்களைச் சேமிக்கவும்",
        cancel: "ரத்துசெய்",
        appLock: "செயலி பூட்டு"
    }
};

// Theme Definitions
const themes = {
    light: {
        '--bg-main': '#F5EFE6',
        '--bg-secondary': '#E8DFCA',
        '--primary-blue': '#6D94C5',
        '--soft-blue': '#CBDCEB',
        '--text-main': '#2D3748',
        '--text-muted': '#526071',
        '--glass-surface': 'rgba(255, 255, 255, 0.65)',
        '--charcoal-glass': 'rgba(255, 255, 255, 0.85)',
        '--glass-border': 'rgba(109, 148, 197, 0.3)',
        '--charcoal-border': 'rgba(109, 148, 197, 0.2)',
        '--glass-highlight': 'rgba(255, 255, 255, 0.8)',
        '--neon-violet': '#5A7EA6',
        '--neon-cyan-dim': 'rgba(109, 148, 197, 0.2)',
        '--shadow-pro': '0 10px 30px -10px rgba(109, 148, 197, 0.15)',
        '--card-bg': '#ffffff'
    },
    dark: {
        '--bg-main': '#050507',
        '--bg-secondary': '#0a0e17',
        '--primary-blue': '#00f0ff',
        '--soft-blue': 'rgba(0, 240, 255, 0.2)',
        '--text-main': '#f9fafb',
        '--text-muted': '#9ca3af',
        '--glass-surface': 'rgba(10, 14, 23, 0.85)',
        '--charcoal-glass': 'rgba(17, 24, 39, 0.7)',
        '--glass-border': 'rgba(255, 255, 255, 0.08)',
        '--charcoal-border': 'rgba(55, 65, 81, 0.5)',
        '--glass-highlight': 'rgba(255, 255, 255, 0.05)',
        '--neon-violet': '#bc13fe',
        '--neon-cyan-dim': 'rgba(0, 240, 255, 0.2)',
        '--shadow-pro': '0 10px 30px -10px rgba(0, 0, 0, 0.8)',
        '--card-bg': 'rgba(17, 24, 39, 0.7)'
    }
};

export const SettingsProvider = ({ children }) => {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');

    // Apply Theme
    useEffect(() => {
        const root = document.documentElement;
        const selectedTheme = theme === 'system'
            ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
            : theme;

        const themeVars = themes[selectedTheme];

        // Safety check if theme exists
        if (themeVars) {
            Object.keys(themeVars).forEach(key => {
                root.style.setProperty(key, themeVars[key]);
            });
        }

        localStorage.setItem('theme', theme);
    }, [theme]);

    // Save Language
    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    // Translate helper
    const t = (key) => {
        return translations[language]?.[key] || key;
    };

    const value = {
        theme,
        setTheme,
        language,
        setLanguage,
        t
    };

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
};
