// Multi-language support for Al Forqan Quran School Registration System
const translations = {
    en: {
        // Header and Navigation
        schoolName: "Al Forqan Quran School - Registration Forum",
        register: "Register",
        viewQueue: "View Queue",
        admin: "Admin",
        logout: "Logout",
        
        // Form Section
        registrationForm: "Student Registration Form",
        studentInfo: "Student Information",
        studentFullName: "Student's Full Name",
        studentFullNamePlaceholder: "Enter student's full name",
        age: "Age",
        agePlaceholder: "Enter child's age",
        quranReadingLevel: "Quran Reading Level",
        selectQuranLevel: "Select Quran reading level",
        
        // Reading Levels
        levelBeginner: "Beginner (Starting from alphabet)",
        levelKnowsLittle: "Knows a little (Can read less than half a Juz)",
        levelKnowsBitMore: "Knows a bit more (Can read more than half a Juz)",
        levelCanOverJuz: "Can read over a Juz",
        levelCanReadQuran: "Can read the Quran",
        
        // Parent Information
        parentInfo: "Parent/Guardian Information",
        parentFullName: "Parent's Full Name",
        parentFullNamePlaceholder: "Enter parent's full name",
        telephone: "Telephone",
        telephonePlaceholder: "Enter phone number",
        email: "Email",
        emailPlaceholder: "Enter email address",
        
        // Additional Information
        additionalInfo: "Additional Information",
        allergies: "Any Allergies?",
        allergiesPlaceholder: "Please list any allergies or medical conditions",
        teacherNotes: "Anything teachers should know?",
        teacherNotesPlaceholder: "Any special needs, learning preferences, or important information",
        
        // Payment Agreement
        paymentAgreement: "Payment Agreement:",
        paymentText: "I understand that if payments are not made on time, my child may lose their place in program. I acknowledge and agree to these terms.",
        
        // Buttons
        submitRegistration: "Submit Registration",
        approve: "Approve",
        remove: "Remove",
        exportData: "Export Data",
        clearQueue: "Clear Queue",
        close: "Close",
        
        // Success Modal
        registrationSuccessful: "Registration Successful!",
        studentAdded: "Your student has been added to registration queue.",
        queuePosition: "Queue Position:",
        
        // Queue Display
        studentRegistrationQueue: "Student Registration Queue",
        noRegistrations: "No registrations in the queue yet.",
        parent: "Parent",
        
        // Admin Panel
        protectedAdminPanel: "Protected Admin Panel",
        adminPanel: "Admin Panel",
        
        // Statistics
        totalRegistrations: "Total Registrations",
        pending: "Pending",
        approved: "Approved",
        
        // Validation
        requiredField: "This field is required",
        validEmail: "Please enter a valid email address",
        validPhone: "Please enter a valid phone number",
        ageRange: "Age must be between 3 and 18",
        paymentTerms: "You must agree to the payment terms",
        
        // Other
        loading: "Loading...",
        incorrectPassword: "Incorrect password. Access denied.",
        loggedOut: "Logged out successfully",
        enterAdminPassword: "Enter admin password:",
        confirmRemove: "Are you sure you want to remove this registration?",
        confirmClearQueue: "Are you sure you want to clear the entire queue? This action cannot be undone."
    },
    
    sv: {
        // Header and Navigation
        schoolName: "Al Forqan Quran Skola - Registreringsforum",
        register: "Registrera",
        viewQueue: "Visa Kö",
        admin: "Admin",
        logout: "Logga ut",
        
        // Form Section
        registrationForm: "Elevregistreringsformulär",
        studentInfo: "Elevinformation",
        studentFullName: "Elevens Fullständiga Namn",
        studentFullNamePlaceholder: "Ange elevens fullständiga namn",
        age: "Ålder",
        agePlaceholder: "Ange barnets ålder",
        quranReadingLevel: "Koranläsningsnivå",
        selectQuranLevel: "Välj Koranläsningsnivå",
        
        // Reading Levels
        levelBeginner: "Nybörjare (Börjar med alfabetet)",
        levelKnowsLittle: "Känner lite (Kan läsa mindre än halva en Juz)",
        levelKnowsBitMore: "Känner mer (Kan läsa mer än halva en Juz)",
        levelCanOverJuz: "Kan läsa över en Juz",
        levelCanReadQuran: "Kan läsa Koranen",
        
        // Parent Information
        parentInfo: "Förälder/Vårdnadshavareinformation",
        parentFullName: "Förälders Fullständiga Namn",
        parentFullNamePlaceholder: "Ange förälders fullständiga namn",
        telephone: "Telefon",
        telephonePlaceholder: "Ange telefonnummer",
        email: "E-post",
        emailPlaceholder: "Ange e-postadress",
        
        // Additional Information
        additionalInfo: "Ytterligare Information",
        allergies: "Några Allergier?",
        allergiesPlaceholder: "Vänligen lista några allergier eller medicinska tillstånd",
        teacherNotes: "Något lärare bör veta?",
        teacherNotesPlaceholder: "Några särskilda behov, läspläxor eller viktig information",
        
        // Payment Agreement
        paymentAgreement: "Betalningsavtal:",
        paymentText: "Jag förstår att om betalningar inte görs i tid, kan mitt barn förlora sin plats i programmet. Jag erkänner och godkänner dessa villkor.",
        
        // Buttons
        submitRegistration: "Skicka Registrering",
        approve: "Godkänn",
        remove: "Ta bort",
        exportData: "Exportera Data",
        clearQueue: "Rensa Kö",
        close: "Stäng",
        
        // Success Modal
        registrationSuccessful: "Registrering Lyckades!",
        studentAdded: "Din elev har lagts till i registreringskön.",
        queuePosition: "Köposition:",
        
        // Queue Display
        studentRegistrationQueue: "Elevregistreringskö",
        noRegistrations: "Inga registreringar i kön än.",
        parent: "Förälder",
        
        // Admin Panel
        protectedAdminPanel: "Skyddad Adminpanel",
        adminPanel: "Adminpanel",
        
        // Statistics
        totalRegistrations: "Totala Registreringar",
        pending: "Väntande",
        approved: "Godkända",
        
        // Validation
        requiredField: "Detta fält är obligatoriskt",
        validEmail: "Vänligen ange en giltig e-postadress",
        validPhone: "Vänligen ange ett giltigt telefonnummer",
        ageRange: "Ålder måste vara mellan 3 och 18",
        paymentTerms: "Du måste godkänna betalningsvillkoren",
        
        // Other
        loading: "Laddar...",
        incorrectPassword: "Felaktigt lösenord. Åtkomst nekad.",
        loggedOut: "Utloggad framgångsrikt",
        enterAdminPassword: "Ange admin-lösenord:",
        confirmRemove: "Är du säker på att du vill ta bort den här registreringen?",
        confirmClearQueue: "Är du säker på att du vill rensa hela kön? Denna åtgärd kan inte ångras."
    },
    
    ar: {
        // Header and Navigation
        schoolName: "مدرسة الفرقان للقرآن الكريم - منتدى التسجيل",
        register: "تسجيل",
        viewQueue: "عرض الطابور",
        admin: "المدير",
        logout: "تسجيل الخروج",
        
        // Form Section
        registrationForm: "نموذج تسجيل الطالب",
        studentInfo: "معلومات الطالب",
        studentFullName: "الاسم الكامل للطالب",
        studentFullNamePlaceholder: "أدخل الاسم الكامل للطالب",
        age: "العمر",
        agePlaceholder: "أدخل عمر الطفل",
        quranReadingLevel: "مستوى قراءة القرآن",
        selectQuranLevel: "اختر مستوى قراءة القرآن",
        
        // Reading Levels
        levelBeginner: "مبتدئ (يبدأ بالحروف الأبجدية)",
        levelKnowsLittle: "يعرف قليلاً (يمكنه قراءة أقل من نصف جزء)",
        levelKnowsBitMore: "يعرف أكثر (يمكنه قراءة أكثر من نصف جزء)",
        levelCanOverJuz: "يمكنه قراءة أكثر من جزء",
        levelCanReadQuran: "يمكنه قراءة القرآن",
        
        // Parent Information
        parentInfo: "معلومات ولي الأمر/الوصي",
        parentFullName: "الاسم الكامل لولي الأمر",
        parentFullNamePlaceholder: "أدخل الاسم الكامل لولي الأمر",
        telephone: "الهاتف",
        telephonePlaceholder: "أدخل رقم الهاتف",
        email: "البريد الإلكتروني",
        emailPlaceholder: "أدخل عنوان البريد الإلكتروني",
        
        // Additional Information
        additionalInfo: "معلومات إضافية",
        allergies: "هل هناك أي حساسية؟",
        allergiesPlaceholder: "يرجى ذكر أي حساسية أو حالات طبية",
        teacherNotes: "هل هناك شيء يجب على المعلمين معرفته؟",
        teacherNotesPlaceholder: "أي احتياجات خاصة، تفضيلات تعلم، أو معلومات مهمة",
        
        // Payment Agreement
        paymentAgreement: "اتفاقية الدفع:",
        paymentText: "أفهم أنه إذا لم يتم دفع الرسوم في الوقت المحدد، قد يفقد طفلي مكانه في البرنامج. أقر وأوافق على هذه الشروط.",
        
        // Buttons
        submitRegistration: "إرسال التسجيل",
        approve: "موافقة",
        remove: "حذف",
        exportData: "تصدير البيانات",
        clearQueue: "مسح الطابور",
        close: "إغلاق",
        
        // Success Modal
        registrationSuccessful: "تم التسجيل بنجاح!",
        studentAdded: "تمت إضافة طالبك إلى قائمة الانتظار.",
        queuePosition: "موضع في الطابور:",
        
        // Queue Display
        studentRegistrationQueue: "طابور تسجيل الطلاب",
        noRegistrations: "لا توجد تسجيلات في الطابور حتى الآن.",
        parent: "ولي الأمر",
        
        // Admin Panel
        protectedAdminPanel: "لوحة تحكم محمية",
        adminPanel: "لوحة التحكم",
        
        // Statistics
        totalRegistrations: "إجمالي التسجيلات",
        pending: "في الانتظار",
        approved: "موافق عليه",
        
        // Validation
        requiredField: "هذا الحقل مطلوب",
        validEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح",
        validPhone: "يرجى إدخال رقم هاتف صحيح",
        ageRange: "يجب أن يكون العمر بين 3 و 18",
        paymentTerms: "يجب الموافقة على شروط الدفع",
        
        // Other
        loading: "جاري التحميل...",
        incorrectPassword: "كلمة مرور غير صحيحة. الوصول مرفوض.",
        loggedOut: "تم تسجيل الخروج بنجاح",
        enterAdminPassword: "أدخل كلمة مرور المدير:",
        confirmRemove: "هل أنت متأكد من أنك تريد حذف هذا التسجيل؟",
        confirmClearQueue: "هل أنت متأكد من أنك تريد مسح الطابور بأكمله؟ لا يمكن التراجع عن هذا الإجراء."
    }
};

// Language management class
class LanguageManager {
    constructor() {
        this.currentLang = localStorage.getItem('selectedLanguage') || 'en';
        this.translations = translations;
    }
    
    setLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('selectedLanguage', lang);
            this.updatePageLanguage();
            this.updateDirection(lang);
        }
    }
    
    getCurrentLanguage() {
        return this.currentLang;
    }
    
    t(key) {
        return this.translations[this.currentLang][key] || this.translations['en'][key] || key;
    }
    
    updatePageLanguage() {
        // Update all elements with data-translate attribute
        document.querySelectorAll('[data-translate]').forEach(element => {
            const key = element.getAttribute('data-translate');
            element.textContent = this.t(key);
        });
        
        // Update placeholders
        document.querySelectorAll('[data-placeholder]').forEach(element => {
            const key = element.getAttribute('data-placeholder');
            element.placeholder = this.t(key);
        });
        
        // Update titles
        document.querySelectorAll('[data-title]').forEach(element => {
            const key = element.getAttribute('data-title');
            element.title = this.t(key);
        });
    }
    
    updateDirection(lang) {
        // Set text direction for RTL languages (Arabic)
        if (lang === 'ar') {
            document.documentElement.setAttribute('dir', 'rtl');
            document.body.classList.add('rtl');
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            document.body.classList.remove('rtl');
        }
    }
}

// Initialize language manager
window.languageManager = new LanguageManager();
