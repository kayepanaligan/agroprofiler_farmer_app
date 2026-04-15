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

  // Settings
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
    didntReceiveCode: "Didn't receive code?",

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

    // Theme Settings
    themeSettings: 'Theme Settings',
    fontSize: 'Font Size',
    fontSizeSmall: 'Small',
    fontSizeMedium: 'Medium',
    fontSizeLarge: 'Large',
    fontSizeXLarge: 'Extra Large',
    fontSizeChanged: 'Font size updated',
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

    // Theme Settings
    themeSettings: 'Settings ng Tema',
    fontSize: 'Laki ng Font',
    fontSizeSmall: 'Maliit',
    fontSizeMedium: 'Katamtaman',
    fontSizeLarge: 'Malaki',
    fontSizeXLarge: 'Napakalaki',
    fontSizeChanged: 'Na-update ang laki ng font',
  },

  bis: {
    // Common
    home: 'Home',
    farms: 'Mga Uma',
    allocations: 'Mga Aloksyon',
    profile: 'Profile',
    reports: 'Mga Report',
    settings: 'Settings',
    logout: 'Mag-logout',
    language: 'Pinulongan',
    save: 'I-save',
    cancel: 'Kanselahon',
    loading: 'Naglo-load...',
    error: 'Error',
    retry: 'Sulayi pag-usab',
    navigation: 'Navegasyon',
    account: 'Account',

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

    // Theme Settings
    themeSettings: 'Settings sa Tema',
    fontSize: 'Gidak-on sa Font',
    fontSizeSmall: 'Gamay',
    fontSizeMedium: 'Katunga',
    fontSizeLarge: 'Dako',
    fontSizeXLarge: 'Dako kaayo',
    fontSizeChanged: 'Na-update ang gidak-on sa font',
  },
};
