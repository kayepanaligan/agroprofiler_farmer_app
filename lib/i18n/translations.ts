// Translation strings for the AgroProfiler Farmer App
// Supported languages: English, Tagalog, Bisaya

export type Language = 'en' | 'tl' | 'bis';

export interface Translations {
  // Common
  home: string;
  farms: string;
  allocations: string;
  profile: string;
  reports: string;
  settings: string;
  logout: string;
  language: string;
  save: string;
  cancel: string;
  loading: string;
  error: string;
  retry: string;
  navigation: string;
  account: string;

  // Splash Screen
  splashTagline: string;
  splashLoading: string;
  splashVersion: string;

  // Login
  loginTitle: string;
  loginSubtitle: string;
  mobileNumber: string;
  mobileNumberPlaceholder: string;
  requestOTP: string;
  verifyOTP: string;
  verificationCode: string;
  codeSentTo: string;
  numberMustBeRegistered: string;
  verifying: string;
  verify: string;
  resendCode: string;
  didntReceiveCode: string;

  // Login Consent
  loginConsentTitle: string;
  loginConsentDescription: string;
  loginConsentAgree: string;
  loginConsentRequired: string;
  loginConsentMustAgree: string;
  loginConsentPoint1: string;
  loginConsentPoint2: string;
  loginConsentPoint3: string;
  loginConsentPoint4: string;
  loginConsentPoint5: string;

  // Home
  welcomeBack: string;
  totalFarms: string;
  totalArea: string;
  pendingAllocations: string;
  quickActions: string;
  myFarms: string;
  myProfile: string;
  recentActivity: string;
  noRecentActivity: string;

  // Farms
  myFarmsTitle: string;
  totalFarmsLabel: string;
  totalParcels: string;
  totalAreaLabel: string;
  farmProfile: string;
  farmCode: string;
  barangay: string;
  municipality: string;
  province: string;
  landArea: string;
  farmType: string;
  landOwnership: string;
  soilType: string;
  irrigationType: string;
  parcelDetails: string;
  parcelCode: string;
  crop: string;
  area: string;
  plantingDate: string;
  expectedHarvest: string;
  coordinates: string;
  showQRCode: string;
  hideQRCode: string;

  // Allocations
  myAllocationsTitle: string;
  total: string;
  eligible: string;
  eligibleToReceive: string;
  pending: string;
  yetToReceive: string;
  received: string;
  receivedHistory: string;
  scheduled: string;
  quantity: string;
  scheduledDate: string;
  distributionPoint: string;
  technician: string;
  releasedBy: string;
  releasedDate: string;
  programName: string;
  source: string;
  notes: string;
  noAllocations: string;

  // Profile
  myProfileTitle: string;
  identityQRCode: string;
  personalInformation: string;
  firstName: string;
  lastName: string;
  registered: string;
  location: string;
  eligibilityAttributes: string;
  informedConsent: string;
  consentGranted: string;
  consentWithdrawn: string;
  consentPending: string;
  consentWarning: string;
  consentStatement: string;
  consentStatementText: string;
  dateConsented: string;
  facilitatedBy: string;
  method: string;
  status: string;
  notRecorded: string;
  readOnly: string;

  // Reports
  myReportsTitle: string;
  submitReport: string;
  noReports: string;

  // Chatbot
  chatbot: string;
  chatbotTitle: string;
  chatbotSubtitle: string;
  chatbotPlaceholder: string;
  send: string;
  welcomeMessage: string;
  typingIndicator: string;
  agroprofilerInfo: string;
  quickQuestions: string;
  whatIsAgroprofiler: string;
  howToRegister: string;
  checkEligibility: string;
  trackAllocation: string;
  updateProfile: string;
  contactSupport: string;

  // Notifications
  notifications: string;
  notificationsTitle: string;
  notificationsEmpty: string;
  notificationsEmptySubtitle: string;
  markAsRead: string;
  markAllAsRead: string;
  justNow: string;
  minutesAgo: string;
  hoursAgo: string;
  daysAgo: string;

  // Settings
  settingsTitle: string;
  settingsSubtitle: string;
  appearanceSection: string;
  languageSettings: string;
  selectLanguage: string;
  english: string;
  tagalog: string;
  bisaya: string;
  languageChanged: string;
  themeSettings: string;
  fontSize: string;
  fontSizeSmall: string;
  fontSizeMedium: string;
  fontSizeLarge: string;
  fontSizeXLarge: string;
  fontSizeChanged: string;

  // About
  aboutTitle: string;
  aboutSubtitle: string;
  aboutDescription: string;
  visionTitle: string;
  visionText: string;
  missionTitle: string;
  missionText: string;
  goalsTitle: string;
  goal1: string;
  goal2: string;
  goal3: string;
  goal4: string;
  goal5: string;
  developedBy: string;
  version: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Common
    home: 'Home',
    farms: 'Farms',
    allocations: 'Allocations',
    profile: 'Profile',
    reports: 'Reports',
    settings: 'Settings',
    logout: 'Logout',
    language: 'Language',
    save: 'Save',
    cancel: 'Cancel',
    loading: 'Loading...',
    error: 'Error',
    retry: 'Retry',
    navigation: 'Navigation',
    account: 'Account',

    // Splash Screen
    splashTagline: 'Farmer Self-Service Portal',
    splashLoading: 'Loading...',
    splashVersion: 'v1.0',

    // Login
    loginTitle: 'AgroProfiler',
    loginSubtitle: 'Farmer Self-Service Portal',
    mobileNumber: 'Mobile Number',
    mobileNumberPlaceholder: '+639171234567',
    requestOTP: 'Request OTP',
    verifyOTP: 'Verify OTP',
    verificationCode: 'Verification Code',
    codeSentTo: '6-digit code sent to',
    numberMustBeRegistered: 'Number must be registered in the system',
    verifying: 'Verifying...',
    verify: 'Verify',
    resendCode: 'Resend Code',
    didntReceiveCode: 'Didn\'t receive code?',
    
    // Login Consent
    loginConsentTitle: 'Informed Consent',
    loginConsentDescription: 'Please read and agree before continuing',
    loginConsentAgree: 'I agree to the terms',
    loginConsentRequired: 'Consent Required',
    loginConsentMustAgree: 'You must agree to the informed consent before logging in',
    loginConsentPoint1: 'I voluntarily agree to participate in the AgroProfiler system',
    loginConsentPoint2: 'I understand that my personal and farm data will be collected for agricultural planning',
    loginConsentPoint3: 'I consent to the use of my data for research, policy making, and program implementation',
    loginConsentPoint4: 'I understand that my information will be kept confidential and secure',
    loginConsentPoint5: 'I can withdraw my consent at any time by contacting the Department of Agriculture',
    
    // Home
    welcomeBack: 'Welcome back',
    totalFarms: 'Total Farms',
    totalArea: 'Total Area',
    pendingAllocations: 'Pending Allocations',
    quickActions: 'Quick Actions',
    myFarms: 'My Farms',
    myProfile: 'My Profile',
    recentActivity: 'Recent Activity',
    noRecentActivity: 'No recent activity',

    // Farms
    myFarmsTitle: 'My Farms',
    totalFarmsLabel: 'Total Farms',
    totalParcels: 'Total Parcels',
    totalAreaLabel: 'Total Area',
    farmProfile: 'FARM PROFILE',
    farmCode: 'Farm Code (FID)',
    barangay: 'Barangay',
    municipality: 'Municipality',
    province: 'Province',
    landArea: 'Land Area',
    farmType: 'Farm Type',
    landOwnership: 'Land Ownership',
    soilType: 'Soil Type',
    irrigationType: 'Irrigation Type',
    parcelDetails: 'PARCEL DETAILS',
    parcelCode: 'Parcel Code',
    crop: 'Crop',
    area: 'Area',
    plantingDate: 'Planting Date',
    expectedHarvest: 'Expected Harvest',
    coordinates: 'Coordinates',
    showQRCode: 'Show QR Code',
    hideQRCode: 'Hide QR Code',

    // Allocations
    myAllocationsTitle: 'My Allocations',
    total: 'Total',
    eligible: 'Eligible',
    eligibleToReceive: 'to Receive',
    pending: 'Pending',
    yetToReceive: 'Yet to Receive',
    received: 'Received',
    receivedHistory: 'History',
    scheduled: 'Scheduled',
    quantity: 'Quantity',
    scheduledDate: 'Scheduled',
    distributionPoint: 'Distribution Point',
    technician: 'Technician',
    releasedBy: 'Released by',
    releasedDate: 'Released',
    programName: 'Program',
    source: 'Source',
    notes: 'Notes',
    noAllocations: 'No allocations yet',

    // Profile
    myProfileTitle: 'My Profile',
    identityQRCode: 'Identity QR Code',
    personalInformation: 'Personal Information',
    firstName: 'First Name',
    lastName: 'Last Name',
    registered: 'Registered',
    location: 'Location',
    eligibilityAttributes: 'Eligibility Attributes',
    informedConsent: 'Informed Consent',
    consentGranted: 'Consent Granted',
    consentWithdrawn: 'Consent Withdrawn',
    consentPending: 'Consent Pending',
    consentWarning: 'Consent must be provided to participate in allocation programs and for full registration.',
    consentStatement: 'DATA CONSENT STATEMENT',
    consentStatementText: 'I understand and agree that my personal information, farm details, crop data, and participation in agricultural programs may be collected, stored, and used by the Department of Agriculture and authorized government agencies for the purpose of agricultural planning, monitoring, and assistance distribution. My data may be shared with authorized agencies when required by law or for program delivery.',
    dateConsented: 'Date Consented',
    facilitatedBy: 'Facilitated By',
    method: 'Method',
    status: 'Status',
    notRecorded: 'Not Recorded',
    readOnly: 'This record is read-only and cannot be edited on this device.',

    // Reports
    myReportsTitle: 'My Reports',
    submitReport: 'Submit Report',
    noReports: 'No reports yet',

    // Chatbot
    chatbot: 'Chatbot',
    chatbotTitle: 'AgroProfiler Assistant',
    chatbotSubtitle: 'Ask me anything about AgroProfiler',
    chatbotPlaceholder: 'Type your question...',
    send: 'Send',
    welcomeMessage: 'Hello! 👋 I\'m your AgroProfiler assistant. I can help you with questions about farm registration, allocations, reports, and more. How can I help you today?',
    typingIndicator: 'Typing...',
    agroprofilerInfo: 'About AgroProfiler',
    quickQuestions: 'Quick Questions',
    whatIsAgroprofiler: 'What is AgroProfiler?',
    howToRegister: 'How do I register?',
    checkEligibility: 'Check my eligibility',
    trackAllocation: 'Track my allocation',
    updateProfile: 'Update my profile',
    contactSupport: 'Contact support',

    // Settings
    languageSettings: 'Language Settings',
    selectLanguage: 'Select Language',
    english: 'English',
    tagalog: 'Tagalog',
    bisaya: 'Bisaya',
    languageChanged: 'Language changed successfully',

    // Notifications
    notifications: 'Notifications',
    notificationsTitle: 'Notifications',
    notificationsEmpty: 'No notifications yet',
    notificationsEmptySubtitle: 'You\'re all caught up!',
    markAsRead: 'Mark as read',
    markAllAsRead: 'Mark all as read',
    justNow: 'Just now',
    minutesAgo: 'min ago',
    hoursAgo: 'hr ago',
    daysAgo: 'days ago',

    // Theme Settings
    themeSettings: 'Theme Settings',
    settingsTitle: 'Settings',
    settingsSubtitle: 'Customize your app experience',
    appearanceSection: 'Appearance',
    fontSize: 'Font Size',
    fontSizeSmall: 'Small',
    fontSizeMedium: 'Medium',
    fontSizeLarge: 'Large',
    fontSizeXLarge: 'Extra Large',
    fontSizeChanged: 'Font size updated',

    // About
    aboutTitle: 'About AgroProfiler',
    aboutSubtitle: 'Farmer Self-Service Portal',
    aboutDescription: 'AgroProfiler is a comprehensive agricultural management system developed by the Department of Agriculture to streamline farmer registration, farm profiling, allocation distribution, and agricultural program monitoring. It serves as a centralized platform for managing farmer data and ensuring efficient delivery of agricultural services and support.',
    visionTitle: 'Vision',
    visionText: 'To become the leading digital platform for agricultural data management and service delivery, empowering Filipino farmers with timely access to resources, information, and government support programs.',
    missionTitle: 'Mission',
    missionText: 'To provide a unified, accessible, and secure system that facilitates accurate farmer registration, efficient resource allocation, transparent distribution of agricultural inputs, and data-driven decision making for sustainable agricultural development.',
    goalsTitle: 'Goals',
    goal1: 'Digitize and centralize farmer registration and farm profiling processes',
    goal2: 'Ensure transparent and efficient distribution of agricultural inputs and allocations',
    goal3: 'Enable data-driven policy making and agricultural program planning',
    goal4: 'Improve accessibility of government agricultural services to farmers',
    goal5: 'Support sustainable agricultural development through accurate data collection and monitoring',
    developedBy: 'Developed by Department of Agriculture',
    version: 'Version 1.0',
  },

  tl: {
    // Common
    home: 'Home',
    farms: 'Mga Sakahan',
    allocations: 'Mga Aloksyon',
    profile: 'Profile',
    reports: 'Mga Ulat',
    settings: 'Settings',
    logout: 'Mag-logout',
    language: 'Wika',
    save: 'I-save',
    cancel: 'Kanselahin',
    loading: 'Naglo-load...',
    error: 'Error',
    retry: 'Subukan muli',
    navigation: 'Navegasyon',
    account: 'Account',

    // Splash Screen
    splashTagline: 'Portal ng Self-Service para sa Magsasaka',
    splashLoading: 'Naglo-load...',
    splashVersion: 'v1.0',

    // Login
    loginTitle: 'AgroProfiler',
    loginSubtitle: 'Farmer Self-Service Portal',
    mobileNumber: 'Numero ng Mobile',
    mobileNumberPlaceholder: '+639171234567',
    requestOTP: 'Humiling ng OTP',
    verifyOTP: 'I-verify ang OTP',
    verificationCode: 'Code ng Pagpapatunay',
    codeSentTo: '6-digit code na ipinadala sa',
    numberMustBeRegistered: 'Ang numero ay dapat nakarehistro sa sistema',
    verifying: 'Nagve-verify...',
    verify: 'I-verify',
    resendCode: 'I-resend ang Code',
    didntReceiveCode: 'Hindi nakatanggap ng code?',

    // Login Consent
    loginConsentTitle: 'Informed Consent',
    loginConsentDescription: 'Basahin at payagan bago magpatuloy',
    loginConsentAgree: 'Sumasang-ayon ako sa mga tuntunin',
    loginConsentRequired: 'Kailangan ng Pahintulot',
    loginConsentMustAgree: 'Dapat kang sumang-ayon sa informed consent bago mag-login',
    loginConsentPoint1: 'Kusang loob akong sumasang-ayon na makilahok sa sistemang AgroProfiler',
    loginConsentPoint2: 'Nauunawaan ko na ang aking personal at farm data ay mangongolekta para sa agricultural planning',
    loginConsentPoint3: 'Sumasang-ayon ako sa paggamit ng aking data para sa pananaliksik, policy making, at program implementation',
    loginConsentPoint4: 'Nauunawaan ko na ang aking impormasyon ay mananatiling kumpidensyal at secure',
    loginConsentPoint5: 'Maaari kong bawiin ang aking pahintulot anumang oras sa pamamagitan ng pakikipag-ugnayan sa Department of Agriculture',

    // Home
    welcomeBack: 'Maligayang pagbabalik',
    totalFarms: 'Kabuuang Sakahan',
    totalArea: 'Kabuuang Lawak',
    pendingAllocations: 'Nakabinbing Aloksyon',
    quickActions: 'Mabilis na Aksyon',
    myFarms: 'Aking mga Sakahan',
    myProfile: 'Aking Profile',
    recentActivity: 'Kamakailang Aktibidad',
    noRecentActivity: 'Walang kamakailang aktibidad',

    // Farms
    myFarmsTitle: 'Aking mga Sakahan',
    totalFarmsLabel: 'Kabuuang Sakahan',
    totalParcels: 'Kabuuang Parcel',
    totalAreaLabel: 'Kabuuang Lawak',
    farmProfile: 'PROFILE NG SAKAHAN',
    farmCode: 'Code ng Sakahan (FID)',
    barangay: 'Barangay',
    municipality: 'Munisipalidad',
    province: 'Lalawigan',
    landArea: 'Lawak ng Lupa',
    farmType: 'Uri ng Sakahan',
    landOwnership: 'Pagmamay-ari ng Lupa',
    soilType: 'Uri ng Lupa',
    irrigationType: 'Uri ng Irigasyon',
    parcelDetails: 'DETALYE NG PARCEL',
    parcelCode: 'Code ng Parcel',
    crop: 'Pananim',
    area: 'Lawak',
    plantingDate: 'Petsa ng Pagtatanim',
    expectedHarvest: 'Inaasahang Ani',
    coordinates: 'Mga Coordinate',
    showQRCode: 'Ipakita ang QR Code',
    hideQRCode: 'Itago ang QR Code',

    // Allocations
    myAllocationsTitle: 'Aking mga Aloksyon',
    total: 'Kabuuan',
    eligible: 'Karapat-dapat',
    eligibleToReceive: 'na Tumanggap',
    pending: 'Nakabinbin',
    yetToReceive: 'Hindi pa Natatanggap',
    received: 'Natanggap',
    receivedHistory: 'Kasaysayan',
    scheduled: 'Naka-iskedyul',
    quantity: 'Dami',
    scheduledDate: 'Naka-iskedyul',
    distributionPoint: 'Punto ng Distribusyon',
    technician: 'Tekniko',
    releasedBy: 'Inilabas ni',
    releasedDate: 'Inilabas',
    programName: 'Programa',
    source: 'Pinagmulan',
    notes: 'Mga Tala',
    noAllocations: 'Wala pang aloksyon',

    // Profile
    myProfileTitle: 'Aking Profile',
    identityQRCode: 'QR Code ng Pagkakakilanlan',
    personalInformation: 'Personal na Impormasyon',
    firstName: 'Pangalan',
    lastName: 'Apelyido',
    registered: 'Nakarehistro',
    location: 'Lokasyon',
    eligibilityAttributes: 'Mga Katangian ng Karapat-dapat',
    informedConsent: 'Informed Consent',
    consentGranted: 'Binigyan ng Pahintulot',
    consentWithdrawn: 'Hinala ang Pahintulot',
    consentPending: 'Nakabinbing Pahintulot',
    consentWarning: 'Ang pahintulot ay kailangan upang makilahok sa mga programa ng aloksyon at para sa buong rehistro.',
    consentStatement: 'PAHAYAG NG PAGPAPAHINTULOT SA DATA',
    consentStatementText: 'Nauunawaan at pinapayagan ko na ang aking personal na impormasyon, detalye ng sakahan, data ng pananim, at pakikilahok sa mga programang pang-agrikultura ay maaaring kolektahin, iimbak, at gamitin ng Kagawaran ng Agrikultura at mga awtorisadong ahensya ng pamahalaan para sa layunin ng pagpaplano sa agrikultura, pagmamanman, at distribusyon ng tulong. Ang aking data ay maaaring ibahagi sa mga awtorisadong ahensya kapag kinakailangan ng batas o para sa paghahatid ng programa.',
    dateConsented: 'Petsa ng Pahintulot',
    facilitatedBy: 'Pinasilidad ni',
    method: 'Pamamaraan',
    status: 'Katayuan',
    notRecorded: 'Hindi Nakatala',
    readOnly: 'Ang rekord na ito ay read-only at hindi maaaring i-edit sa device na ito.',

    // Reports
    myReportsTitle: 'Aking mga Ulat',
    submitReport: 'Magsumite ng Ulat',
    noReports: 'Wala pang ulat',

    // Chatbot
    chatbot: 'Chatbot',
    chatbotTitle: 'AgroProfiler Assistant',
    chatbotSubtitle: 'Magtanong tungkol sa AgroProfiler',
    chatbotPlaceholder: 'Mag-type ng tanong...',
    send: 'Ipadala',
    welcomeMessage: 'Kumusta! 👋 Ako ang iyong AgroProfiler assistant. Matutulungan kitang magtanong tungkol sa pagpaparehistro ng sakahan, mga aloksyon, ulat, at higit pa. Paano kita matutulungan?',
    typingIndicator: 'Nagta-type...',
    agroprofilerInfo: 'Tungkol sa AgroProfiler',
    quickQuestions: 'Mga Mabilis na Tanong',
    whatIsAgroprofiler: 'Ano ang AgroProfiler?',
    howToRegister: 'Paano magparehistro?',
    checkEligibility: 'Suriin ang aking karapat-dapat',
    trackAllocation: 'Subaybayan ang aking aloksyon',
    updateProfile: 'I-update ang aking profile',
    contactSupport: 'Makipag-ugnayan sa support',

    // Settings
    languageSettings: 'Settings ng Wika',
    selectLanguage: 'Pumili ng Wika',
    english: 'English',
    tagalog: 'Tagalog',
    bisaya: 'Bisaya',
    languageChanged: 'Matagumpay na nabago ang wika',

    // Notifications
    notifications: 'Mga Abiso',
    notificationsTitle: 'Mga Abiso',
    notificationsEmpty: 'Wala pang abiso',
    notificationsEmptySubtitle: 'Walang bagong update!',
    markAsRead: 'Markahan bilang nabasa',
    markAllAsRead: 'Markahan lahat bilang nabasa',
    justNow: 'Kaka lang',
    minutesAgo: 'min ang nakalipas',
    hoursAgo: 'hr ang nakalipas',
    daysAgo: 'araw ang nakalipas',

    // Theme Settings
    themeSettings: 'Settings ng Tema',
    settingsTitle: 'Settings',
    settingsSubtitle: 'I-customize ang iyong karanasan sa app',
    appearanceSection: 'Hitsura',
    fontSize: 'Laki ng Font',
    fontSizeSmall: 'Maliit',
    fontSizeMedium: 'Katamtaman',
    fontSizeLarge: 'Malaki',
    fontSizeXLarge: 'Napakalaki',
    fontSizeChanged: 'Na-update ang laki ng font',

    // About
    aboutTitle: 'Tungkol sa AgroProfiler',
    aboutSubtitle: 'Portal ng Self-Service para sa Magsasaka',
    aboutDescription: 'Ang AgroProfiler ay isang komprehensibong sistema sa pamamahala ng agrikultura na binuo ng Kagawaran ng Agrikultura upang i-streamline ang pagpaparehistro ng magsasaka, pagpiprofile ng sakahan, distribusyon ng aloksyon, at pagmamanman ng programang pang-agrikultura. Nagsisilbi itong sentralisadong platform para sa pamamahala ng data ng magsasaka at pagtiyak ng mahusay na paghahatid ng mga serbisyo at suporta sa agrikultura.',
    visionTitle: 'Pananaw',
    visionText: 'Maging nangungunang digital platform para sa pamamahala ng data sa agrikultura at paghahatid ng serbisyo, na nagbibigay-kapangyarihan sa mga magsasakang Pilipino na may retas na access sa mga resources, impormasyon, at mga programa ng suporta mula sa gobyerno.',
    missionTitle: 'Misyon',
    missionText: 'Magbigay ng nagkakaisa, accessible, at secure na sistema na nagpapadali ng tumpak na pagpaparehistro ng magsasaka, mahusay na alokasyon ng resources, transparent na distribusyon ng mga input sa agrikultura, at data-driven na paggawa ng desisyon para sa sustainable na pag-unlad ng agrikultura.',
    goalsTitle: 'Mga Layunin',
    goal1: 'I-digitize at i-centralize ang mga proseso ng pagpaparehistro ng magsasaka at pagpiprofile ng sakahan',
    goal2: 'Siguraduhin ang transparent at mahusay na distribusyon ng mga input sa agrikultura at aloksyon',
    goal3: 'Paganahin ang data-driven na paggawa ng patakaran at pagpaplano ng programang pang-agrikultura',
    goal4: 'Pagbutihin ang accessibility ng mga serbisyo sa agrikultura ng gobyerno para sa mga magsasaka',
    goal5: 'Suportahan ang sustainable na pag-unlad ng agrikultura sa pamamagitan ng tumpak na koleksyon ng data at pagmamanman',
    developedBy: 'Binuo ng Kagawaran ng Agrikultura',
    version: 'Bersyon 1.0',
  },

  bis: {
    // Common
    home: 'Home',
    farms: 'Mga Uma',
    allocations: 'Mga Aloksyon',
    profile: 'Profile',
    reports: 'Mga Ulat',
    settings: 'Settings',
    logout: 'Mag-logout',
    language: 'Pinulongan',
    save: 'I-save',
    cancel: 'Kanselahon',
    loading: 'Nag-load...',
    error: 'Error',
    retry: 'Sulayi pag-usab',
    navigation: 'Nabigasyon',
    account: 'Account',

    // Splash Screen
    splashTagline: 'Portal sa Self-Service para sa Mag-uuma',
    splashLoading: 'Nag-load...',
    splashVersion: 'v1.0',

    // Login
    loginTitle: 'AgroProfiler',
    loginSubtitle: 'Farmer Self-Service Portal',
    mobileNumber: 'Numero sa Mobile',
    mobileNumberPlaceholder: '+639171234567',
    requestOTP: 'Hangyoa ang OTP',
    verifyOTP: 'I-verify ang OTP',
    verificationCode: 'Code sa Pagpamatood',
    codeSentTo: '6-digit code nga gipadala sa',
    numberMustBeRegistered: 'Ang numero kinahanglang naka-register sa sistema',
    verifying: 'Nag-verify...',
    verify: 'I-verify',
    resendCode: 'I-resend ang Code',
    didntReceiveCode: 'Wala makadawat og code?',

    // Login Consent
    loginConsentTitle: 'Informed Consent',
    loginConsentDescription: 'Basaha ug tugoti sa dili magpadayon',
    loginConsentAgree: 'Mosang-uyon ko sa mga termino',
    loginConsentRequired: 'Kinahanglan og Tugot',
    loginConsentMustAgree: 'Kinahanglan ka nga mosang-uyon sa informed consent sa dili pa mag-login',
    loginConsentPoint1: 'Kusog ko nga mosang-uyon nga apil sa sistemang AgroProfiler',
    loginConsentPoint2: 'Nasabtan nako nga ang akong personal ug farm data kolektahon para sa agricultural planning',
    loginConsentPoint3: 'Mosang-uyon ko sa paggamit sa akong data para sa research, policy making, ug program implementation',
    loginConsentPoint4: 'Nasabtan nako nga ang akong impormasyon magpabilin nga confidential ug secure',
    loginConsentPoint5: 'Makawagtang ko sa akong consent bisan unsang orasa pinaagi sa pagkontak sa Department of Agriculture',

    // Home
    welcomeBack: 'Maayong pagbalik',
    totalFarms: 'Tibuok nga Uma',
    totalArea: 'Tibuok nga Langkob',
    pendingAllocations: 'Nagpaabot nga Aloksyon',
    quickActions: 'Dali nga Aksyon',
    myFarms: 'Ako mga Uma',
    myProfile: 'Ako Profile',
    recentActivity: 'Bag-o nga Aktibidad',
    noRecentActivity: 'Walay bag-o nga aktibidad',

    // Farms
    myFarmsTitle: 'Ako mga Uma',
    totalFarmsLabel: 'Tibuok nga Uma',
    totalParcels: 'Tibuok nga Parcel',
    totalAreaLabel: 'Tibuok nga Langkob',
    farmProfile: 'PROFILE SA UMA',
    farmCode: 'Code sa Uma (FID)',
    barangay: 'Barangay',
    municipality: 'Munisipalidad',
    province: 'Lalawigan',
    landArea: 'Langkob sa Yuta',
    farmType: 'Tipo sa Uma',
    landOwnership: 'Panag-iya sa Yuta',
    soilType: 'Tipo sa Yuta',
    irrigationType: 'Tipo sa Irigasyon',
    parcelDetails: 'DETALYE SA PARCEL',
    parcelCode: 'Code sa Parcel',
    crop: 'Tanom',
    area: 'Langkob',
    plantingDate: 'Petsa sa Pagtanom',
    expectedHarvest: 'Gilauman nga Ani',
    coordinates: 'Mga Coordinate',
    showQRCode: 'Ipakita ang QR Code',
    hideQRCode: 'Tagoa ang QR Code',

    // Allocations
    myAllocationsTitle: 'Ako mga Aloksyon',
    total: 'Tibuok',
    eligible: 'Qualipikado',
    eligibleToReceive: 'nga Makadawat',
    pending: 'Nagpaabot',
    yetToReceive: 'Wala pa Makadawat',
    received: 'Nakadawat',
    receivedHistory: 'Kasaysayan',
    scheduled: 'Naka-iskedyul',
    quantity: 'Kantidad',
    scheduledDate: 'Naka-iskedyul',
    distributionPoint: 'Punto sa Distribusyon',
    technician: 'Tekniko',
    releasedBy: 'Gipagawas ni',
    releasedDate: 'Gipagawas',
    programName: 'Programa',
    source: 'Ginikanan',
    notes: 'Mga Nota',
    noAllocations: 'Wala pay aloksyon',

    // Profile
    myProfileTitle: 'Ako Profile',
    identityQRCode: 'QR Code sa Pagkakilanlan',
    personalInformation: 'Personal nga Impormasyon',
    firstName: 'Ngalan',
    lastName: 'Apelyido',
    registered: 'Naka-register',
    location: 'Lokasyon',
    eligibilityAttributes: 'Mga Atributo sa Qualipikasyon',
    informedConsent: 'Informed Consent',
    consentGranted: 'Gihatagan ang Pahimangno',
    consentWithdrawn: 'Gikuha ang Pahimangno',
    consentPending: 'Nagpaabot nga Pahimangno',
    consentWarning: 'Ang pahimangno kinahanglan aron makalahok sa mga programa sa aloksyon ug para sa tibuok nga rehistro.',
    consentStatement: 'PAGYAGBAM SA PAGPAHIMANGNO SA DATA',
    consentStatementText: 'Nasabtan ug tugotan ko nga ang akong personal nga impormasyon, detalye sa uma, data sa tanom, ug paglahok sa mga programang pang-agrikultura mahimong kolektahon, iimbak, ug gamiton sa Departamento sa Agrikultura ug mga awtorisado nga ahensya sa gobyerno para sa katuyoan sa pagplano sa agrikultura, pag-monitor, ug distribusyon sa tabang. Ang akong data mahimong ipaambit sa mga awtorisado nga ahensya kung gikinahanglan sa balaod o para sa paghatud sa programa.',
    dateConsented: 'Petsa sa Pahimangno',
    facilitatedBy: 'Gipasilidad ni',
    method: 'Pamaagi',
    status: 'Estado',
    notRecorded: 'Wala Narekord',
    readOnly: 'Kini nga rekord mao ang read-only ug dili mahimong i-edit niini nga device.',

    // Reports
    myReportsTitle: 'Ako mga Report',
    submitReport: 'Magsumite og Report',
    noReports: 'Wala pay report',

    // Chatbot
    chatbot: 'Chatbot',
    chatbotTitle: 'AgroProfiler Assistant',
    chatbotSubtitle: 'Magpangutana bahin sa AgroProfiler',
    chatbotPlaceholder: 'Mag-type og pangutana...',
    send: 'Ipadala',
    welcomeMessage: 'Maayong adlaw! 👋 Ako ang imong AgroProfiler assistant. Matabangan tika magpangutana bahin sa pag-register sa uma, mga aloksyon, report, ug uban pa. Unsaon tika pagtabang?',
    typingIndicator: 'Nagta-type...',
    agroprofilerInfo: 'Bahin sa AgroProfiler',
    quickQuestions: 'Mga Dali nga Pangutana',
    whatIsAgroprofiler: 'Unsa ang AgroProfiler?',
    howToRegister: 'Unsaon pag-register?',
    checkEligibility: 'Susiha ang akong qualification',
    trackAllocation: 'Sunda ang akong aloksyon',
    updateProfile: 'I-update ang akong profile',
    contactSupport: 'Kontaka ang support',

    // Settings
    languageSettings: 'Settings sa Pinulongan',
    selectLanguage: 'Pilia ang Pinulongan',
    english: 'English',
    tagalog: 'Tagalog',
    bisaya: 'Bisaya',
    languageChanged: 'Malampuson nga nabag-o ang pinulongan',

    // Notifications
    notifications: 'Mga Abiso',
    notificationsTitle: 'Mga Abiso',
    notificationsEmpty: 'Wala pay abiso',
    notificationsEmptySubtitle: 'Wala bay bagong update!',
    markAsRead: 'Markahi bilang nabasa',
    markAllAsRead: 'Markahi tanan bilang nabasa',
    justNow: 'Kadi lang',
    minutesAgo: 'min ang nakalabay',
    hoursAgo: 'hr ang nakalabay',
    daysAgo: 'kaadlaw ang nakalabay',

    // Theme Settings
    themeSettings: 'Settings sa Tema',
    settingsTitle: 'Settings',
    settingsSubtitle: 'I-customize ang imong kasinatian sa app',
    appearanceSection: 'Panagway',
    fontSize: 'Gidak-on sa Font',
    fontSizeSmall: 'Gamay',
    fontSizeMedium: 'Katunga',
    fontSizeLarge: 'Dako',
    fontSizeXLarge: 'Dako kaayo',
    fontSizeChanged: 'Na-update ang gidak-on sa font',

    // About
    aboutTitle: 'Bahin sa AgroProfiler',
    aboutSubtitle: 'Portal sa Self-Service para sa Mag-uuma',
    aboutDescription: 'Ang AgroProfiler usa ka komprehensibong sistema sa pamamahala sa agrikultura nga gihimo sa Departamento sa Agrikultura aron i-streamline ang pag-register sa mag-uuma, pag-profile sa uma, distribusyon sa aloksyon, ug pag-monitor sa programang pang-agrikultura. Nagsilbi kini nga sentralisadong platform para sa pamamahala sa data sa mag-uuma ug pagsiguro sa episyente nga paghatud sa mga serbisyo ug suporta sa agrikultura.',
    visionTitle: 'Pangandoy',
    visionText: 'Mahimong nangungunang digital platform para sa pamamahala sa data sa agrikultura ug paghatud sa serbisyo, nga naghatag-gahum sa mga mag-uuma nga Pilipino nga adunay tukma nga access sa mga resources, impormasyon, ug mga programa sa suporta gikan sa gobyerno.',
    missionTitle: 'Misyon',
    missionText: 'Maghatag sa nagkahiusa, accessible, ug secure nga sistema nga nagpasayon sa tukma nga pag-register sa mag-uuma, episyente nga alokasyon sa resources, transparent nga distribusyon sa mga input sa agrikultura, ug data-driven nga paghimo sa desisyon para sa sustainable nga pag-uswag sa agrikultura.',
    goalsTitle: 'Mga Tinguha',
    goal1: 'I-digitize ug i-centralize ang mga proseso sa pag-register sa mag-uuma ug pag-profile sa uma',
    goal2: 'Pagsiguro sa transparent ug episyente nga distribusyon sa mga input sa agrikultura ug aloksyon',
    goal3: 'Pag-enable sa data-driven nga paghimo sa palisiya ug pagplano sa programang pang-agrikultura',
    goal4: 'Pagpaayo sa accessibility sa mga serbisyo sa agrikultura sa gobyerno para sa mga mag-uuma',
    goal5: 'Pagsuporta sa sustainable nga pag-uswag sa agrikultura pinaagi sa tukma nga koleksyon sa data ug pag-monitor',
    developedBy: 'Gihimo sa Departamento sa Agrikultura',
    version: 'Bersyon 1.0',
  },
};
