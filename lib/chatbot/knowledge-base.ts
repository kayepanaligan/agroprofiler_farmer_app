// Chatbot knowledge base and response logic for AgroProfiler
// Supports English, Tagalog, and Bisaya

import { Language } from '../i18n/translations';

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface KnowledgeEntry {
  keywords: string[];
  responses: Record<Language, string>;
}

// Knowledge base with AgroProfiler-specific information
const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    keywords: ['what is', 'agroprofiler', 'about', 'system', 'ano ang', 'unsay', 'tungkol'],
    responses: {
      en: `AgroProfiler is a comprehensive farmer self-service portal designed to help farmers manage their agricultural activities. Here's what you can do:\n\n🌾 Register and manage your farms\n📦 Track allocations and distributions\n📊 Submit crop reports\n👤 Manage your profile\n📱 Access your identity QR code\n\nThe system helps the Department of Agriculture plan, monitor, and distribute assistance more effectively.`,
      tl: `Ang AgroProfiler ay isang komprehensibong farmer self-service portal na dinisenyo upang matulungan ang mga magsasaka na pamahalaan ang kanilang mga aktibidad sa agrikultura. Narito ang mga magagawa mo:\n\n🌾 Magrehistro at pamahalaan ang iyong mga sakahan\n📦 Subaybayan ang mga aloksyon at distribusyon\n📊 Magsumite ng mga ulat sa pananim\n👤 Pamahalaan ang iyong profile\n📱 I-access ang iyong identity QR code\n\nAng sistema ay tumutulong sa Kagawaran ng Agrikultura na magplano, magmonitor, at magbigay ng tulong nang mas epektibo.`,
      bis: `Ang AgroProfiler kay usa ka komprehensibo nga farmer self-service portal nga gi-disign aron matabangan ang mga mag-uuma sa pagdumala sa ilang mga aktibidad sa agrikultura. Ania ang imong mahimo:\n\n🌾 Mag-register ug dumala sa imong mga uma\n📦 Sunda ang mga aloksyon ug distribusyon\n📊 Magsumite og mga report sa tanom\n👤 Dumala sa imong profile\n📱 I-access ang imong identity QR code\n\nAng sistema makatabang sa Departamento sa Agrikultura sa pagplano, pag-monitor, ug paghatag og tabang nga mas epektibo.`,
    },
  },
  {
    keywords: ['register', 'signup', 'sign up', 'how to', 'magparehistro', 'pag-register', 'unsaon'],
    responses: {
      en: `To register for AgroProfiler:\n\n1️⃣ Visit your local agriculture office or authorized registration center\n2️⃣ Bring valid ID and proof of farming activity\n3️⃣ Provide your mobile number for OTP verification\n4️⃣ Complete the registration form with your personal and farm details\n5️⃣ Give informed consent for data collection\n6️⃣ Receive your LFID (Local Farmer ID) and QR code\n\nOnce registered, you can log in using your mobile number and OTP. Your technician or facilitator can assist you with the process.`,
      tl: `Upang magrehistro para sa AgroProfiler:\n\n1️⃣ Bisitahin ang inyong lokal na tanggapan ng agrikultura o awtorisadong sentro ng pagpaparehistro\n2️⃣ Magdala ng wastong ID at patunay ng aktibidad sa pagsasaka\n3️⃣ Ibigay ang iyong numero ng mobile para sa OTP verification\n4️⃣ Kumpletuhin ang form ng pagpaparehistro na may iyong personal at detalye ng sakahan\n5️⃣ Magbigay ng informed consent para sa pag-collection ng data\n6️⃣ Tanggapin ang iyong LFID (Local Farmer ID) at QR code\n\nKapag nakarehistro na, maaari kang mag-login gamit ang iyong numero ng mobile at OTP. Ang iyong tekniko o facilitator ay maaaring tumulong sa iyo sa proseso.`,
      bis: `Aron mag-register para sa AgroProfiler:\n\n1️⃣ Bisitaha ang inyong lokal nga opisina sa agrikultura o awtorisado nga sentro sa pag-register\n2️⃣ Pagdala og valid ID ug proof sa farming activity\n3️⃣ Ihatag ang imong numero sa mobile para sa OTP verification\n4️⃣ Kumpletoha ang form sa pag-register nga adunay imong personal ug detalye sa uma\n5️⃣ Maghatag og informed consent para sa pag-collect sa data\n6️⃣ Dawata ang imong LFID (Local Farmer ID) ug QR code\n\nKung naka-register na, mahimo kang mag-login gamit ang imong numero sa mobile ug OTP. Ang imong tekniko o facilitator makatabang kanimo sa proseso.`,
    },
  },
  {
    keywords: ['eligibility', 'qualify', 'qualified', 'eligibile', 'karapat-dapat', 'qualification', 'qualipikado'],
    responses: {
      en: `To check your eligibility for programs and allocations:\n\n✅ Go to the Profile tab\n✅ Review your "Eligibility Attributes" section\n✅ Check the Allocations tab to see programs you qualify for\n\nEligibility is based on:\n• Farm registration status\n• Crop type and land area\n• Geographic location\n• Program-specific requirements\n\nIf you believe you qualify for a program but don't see it, contact your local agriculture office or assigned technician.`,
      tl: `Upang suriin ang iyong karapat-dapat para sa mga programa at aloksyon:\n\n✅ Pumunta sa Profile tab\n✅ Suriin ang "Eligibility Attributes" section\n✅ Tingnan ang Allocations tab para makita ang mga programa na kwalipikado ka\n\nAng karapat-dapat ay batay sa:\n• Kalagayan ng pagpaparehistro ng sakahan\n• Uri ng pananim at lawak ng lupa\n• Lokasyong heograpiko\n• Mga kinakailangan ng partikular na programa\n\nKung naniniwala ka na kwalipikado ka para sa isang programa ngunit hindi mo ito nakikita, makipag-ugnayan sa iyong lokal na tanggapan ng agrikultura o itinalagang tekniko.`,
      bis: `Aron susihon ang imong qualification para sa mga programa ug aloksyon:\n\n✅ Adto sa Profile tab\n✅ Susiha ang "Eligibility Attributes" section\n✅ Tan-awa ang Allocations tab aron makita ang mga programa nga ikaw qualified\n\nAng qualification base sa:\n• Status sa pag-register sa uma\n• Tipo sa tanom ug langkob sa yuta\n• Heograpikal nga lokasyon\n• Mga requirement sa partikular nga programa\n\nKung ingon nimo qualified ka para sa usa ka programa apan wala nako nakita, kontaka ang imong lokal nga opisina sa agrikultura o assigned technician.`,
    },
  },
  {
    keywords: ['allocation', 'track', 'distribution', 'receive', 'aloksyon', 'subaybay', 'distribusyon'],
    responses: {
      en: `To track your allocations:\n\n📦 Open the Allocations tab\n📦 You'll see three categories:\n   • Eligible - Programs you qualify for\n   • Pending - Scheduled but not yet received\n   • Received - Your distribution history\n\nEach allocation shows:\n• Program name and type\n• Quantity and description\n• Scheduled date and location\n• Assigned technician\n\nIf you have questions about a specific allocation, contact the technician listed or visit the distribution point on the scheduled date.`,
      tl: `Upang subaybayan ang iyong mga aloksyon:\n\n📦 Buksan ang Allocations tab\n📦 Makikita mo ang tatlong kategorya:\n   • Eligible - Mga programa na kwalipikado ka\n   • Pending - Naka-iskedyul ngunit hindi pa natatanggap\n   • Received - Iyong kasaysayan ng distribusyon\n\nBawat aloksyon ay nagpapakita ng:\n• Pangalan at uri ng programa\n• Dami at deskripsyon\n• Naka-iskedyul na petsa at lokasyon\n• Itinalagang tekniko\n\nKung may mga tanong ka tungkol sa isang partikular na aloksyon, makipag-ugnayan sa nakalistang tekniko o bisitahin ang distribution point sa naka-iskedyul na petsa.`,
      bis: `Aron sundan ang imong mga aloksyon:\n\n📦 Ablihi ang Allocations tab\n📦 Makita nimo ang tulo ka kategorya:\n   • Eligible - Mga programa nga ikaw qualified\n   • Pending - Naka-iskedyul pero wala pa nadawat\n   • Received - Imong kasaysayan sa distribusyon\n\nAng matag aloksyon nagpakita sa:\n• Ngalan ug tipo sa programa\n• Kantidad ug deskripsyon\n• Naka-iskedyul nga petsa ug lokasyon\n• Assigned technician\n\nKung adunay mga pangutana ka bahin sa usa ka partikular nga aloksyon, kontaka ang technician nga gilista o bisitaha ang distribution point sa naka-iskedyul nga petsa.`,
    },
  },
  {
    keywords: ['update', 'profile', 'change', 'edit', 'update', 'baguhin', 'usba', 'edit'],
    responses: {
      en: `To update your profile information:\n\n👤 Go to the Profile tab\n👤 Your current information is displayed:\n   • Personal details (name, mobile number)\n   • Location (barangay, municipality, province)\n   • Eligibility attributes\n\n⚠️ Important: Profile updates must be done through your local agriculture office or assigned technician. This ensures data accuracy and verification.\n\nContact your technician if you need to:\n• Change your mobile number\n• Update farm details\n• Modify location information\n• Add new parcels or crops`,
      tl: `Upang i-update ang iyong impormasyon sa profile:\n\n👤 Pumunta sa Profile tab\n👤 Ang iyong kasalukuyang impormasyon ay ipinapakita:\n   • Mga personal na detalye (pangalan, numero ng mobile)\n   • Lokasyon (barangay, munisipalidad, lalawigan)\n   • Mga katangian ng karapat-dapat\n\n⚠️ Mahalaga: Ang mga update sa profile ay dapat gawin sa pamamagitan ng inyong lokal na tanggapan ng agrikultura o itinalagang tekniko. Tinitiyak nito ang katumpakan at pagpapatunay ng data.\n\nMakipag-ugnayan sa iyong tekniko kung kailangan mong:\n• Baguhin ang iyong numero ng mobile\n• I-update ang mga detalye ng sakahan\n• Baguhin ang impormasyon ng lokasyon\n• Magdagdag ng mga bagong parcel o pananim`,
      bis: `Aron i-update ang imong impormasyon sa profile:\n\n👤 Adto sa Profile tab\n👤 Ang imong kasamtangang impormasyon gipakita:\n   • Mga personal nga detalye (ngalan, numero sa mobile)\n   • Lokasyon (barangay, munisipalidad, lalawigan)\n   • Mga attribute sa qualification\n\n⚠️ Importante: Ang mga update sa profile kinahanglan buhaton pinaagi sa inyong lokal nga opisina sa agrikultura o assigned technician. Gisirado niini ang katukma ug verification sa data.\n\nKontaka ang imong technician kung kinahanglan nimo:\n• Usba ang imong numero sa mobile\n• I-update ang mga detalye sa uma\n• Usba ang impormasyon sa lokasyon\n• Magdagdag og bag-ong parcel o tanom`,
    },
  },
  {
    keywords: ['report', 'crop', 'submit', 'harvest', 'ulat', 'tanom', 'magsumite', 'ani'],
    responses: {
      en: `To submit a crop report:\n\n📊 Go to the Reports tab\n📊 Tap "Submit Report"\n📊 Fill in the required information:\n   • Farm and parcel selection\n   • Crop type and variety\n   • Planting and harvest dates\n   • Area cultivated\n   • Production volume\n   • Any issues or observations\n\n📝 Tips for accurate reporting:\n• Report regularly (monthly or per season)\n• Include photos if possible\n• Note any pest or disease issues\n• Record weather-related impacts\n\nYour reports help the government plan better support programs and assistance distribution.`,
      tl: `Upang magsumite ng ulat sa pananim:\n\n📊 Pumunta sa Reports tab\n📊 I-tap ang "Submit Report"\n📊 Punan ang kinakailangang impormasyon:\n   • Pagpili ng sakahan at parcel\n   • Uri at variety ng pananim\n   • Mga petsa ng pagtatanim at pag-aani\n   • Lawak na nilinang\n   • Dami ng produksyon\n   • Anumang isyu o obserbasyon\n\n📝 Mga tip para sa tamang pag-uulat:\n• Mag-ulat nang regular (buwanan o bawat season)\n• Maglagay ng mga litrato kung posible\n• Tandaan ang anumang isyu sa pest o sakit\n• I-record ang mga epekto ng panahon\n\nAng iyong mga ulat ay tumutulong sa pamahalaan na magplano ng mas mahusay na mga programa ng suporta at distribusyon ng tulong.`,
      bis: `Aron magsumite og report sa tanom:\n\n📊 Adto sa Reports tab\n📊 I-tap ang "Submit Report"\n📊 Punoa ang gikinahanglan nga impormasyon:\n   • Pagpili sa uma ug parcel\n   • Tipo ug variety sa tanom\n   • Mga petsa sa pagtanom ug pag-ani\n   • Langkob nga gi-cultivate\n   • Dami sa produksyon\n   • Bisang unsang isyu o obserbasyon\n\n📝 Mga tip para sa tukma nga pag-report:\n• Mag-report og regular (matag bulan o matag season)\n• Maglagay og mga litrato kung posible\n• Hinumdomi ang bisang unsang isyu sa pest o sakit\n• I-record ang mga epekto sa panahon\n\nAng imong mga report makatabang sa gobyerno sa pagplano og mas maayo nga mga programa sa suporta ug distribusyon sa tabang.`,
    },
  },
  {
    keywords: ['contact', 'support', 'help', 'technician', 'tulong', 'tabang', 'tekniko'],
    responses: {
      en: `For support and assistance:\n\n📞 Contact Options:\n• Your assigned technician (shown in Allocations)\n• Local agriculture office in your municipality\n• Provincial DA office\n\n💡 When contacting support:\n• Have your LFID ready\n• Specify your barangay and municipality\n• Describe your issue clearly\n• Mention any error messages\n\n🏢 Office Hours:\nMonday to Friday: 8:00 AM - 5:00 PM\n\nFor urgent concerns about allocations or distributions, visit your local agriculture office directly.`,
      tl: `Para sa suporta at tulong:\n\n📞 Mga Opsyon sa Pagkontak:\n• Ang iyong itinalagang tekniko (ipinapakita sa Allocations)\n• Lokal na tanggapan ng agrikultura sa iyong munisipalidad\n• Provincial DA office\n\n💡 Kapag nakikipag-ugnayan sa suporta:\n• Maghanda ng iyong LFID\n• Tukuyin ang iyong barangay at munisipalidad\n• Ilarawan ang iyong isyu nang malinaw\n• Banggitin ang anumang error messages\n\n🏢 Oras ng Opisina:\nLunes hanggang Biyernes: 8:00 AM - 5:00 PM\n\nPara sa mga urgenteng concern tungkol sa mga aloksyon o distribusyon, direktang bumisita sa inyong lokal na tanggapan ng agrikultura.`,
      bis: `Para sa suporta ug tabang:\n\n📞 Mga Opsyon sa Pagkontak:\n• Ang imong assigned technician (gipakita sa Allocations)\n• Lokal nga opisina sa agrikultura sa imong munisipalidad\n• Provincial DA office\n\n💡 Kung makigkontak sa suporta:\n• Andama ang imong LFID\n• I-specify ang imong barangay ug munisipalidad\n• Ilarawan ang imong isyu nga klaro\n• Hisguti ang bisan unsang error messages\n\n🏢 Oras sa Opisina:\nLunes hangtod Biyernes: 8:00 AM - 5:00 PM\n\nPara sa mga urgent nga concern bahin sa mga aloksyon o distribusyon, direkta nga bisitaha ang inyong lokal nga opisina sa agrikultura.`,
    },
  },
  {
    keywords: ['qr', 'code', 'identity', 'scan', 'qr code', 'identity'],
    responses: {
      en: `About your QR Code:\n\n📱 Your QR code is your digital farmer ID\n📱 Found in the Profile tab\n📱 Used for:\n   • Identity verification at distribution points\n   • Farm and parcel identification\n   • Quick access to your records\n\n🔒 Security:\n• Only share with authorized personnel\n• Do not share screenshots publicly\n• Report lost or compromised QR codes to your technician\n\nTo view your QR code:\n1. Go to Profile tab\n2. Find the "Identity QR Code" section\n3. Tap to enlarge or share when needed`,
      tl: `Tungkol sa iyong QR Code:\n\n📱 Ang iyong QR code ay ang iyong digital farmer ID\n📱 Matatagpuan sa Profile tab\n📱 Ginagamit para sa:\n   • Pagpapatunay ng pagkakakilanlan sa mga distribution point\n   • Pagkakilanlan ng sakahan at parcel\n   • Mabilis na access sa iyong mga record\n\n🔒 Seguridad:\n• Ibahagi lamang sa awtorisadong tauhan\n• Huwag mag-share ng screenshots sa publiko\n• Iulat ang nawala o kompromisadong QR code sa iyong tekniko\n\nUpang makita ang iyong QR code:\n1. Pumunta sa Profile tab\n2. Hanapin ang "Identity QR Code" section\n3. I-tap para palakihin o ibahagi kapag kinakailangan`,
      bis: `Bahin sa imong QR Code:\n\n📱 Ang imong QR code kay imong digital farmer ID\n📱 Makita sa Profile tab\n📱 Gigamit para sa:\n   • Pag-verify sa pagkakilanlan sa mga distribution point\n   • Pagkakilanlan sa uma ug parcel\n   • Dali nga access sa imong mga record\n\n🔒 Seguridad:\n• I-share lamang sa awtorisado nga personnel\n• Ayaw pag-share og screenshots sa publiko\n• I-report ang nawala o kompromisado nga QR code sa imong technician\n\nAron makita ang imong QR code:\n1. Adto sa Profile tab\n2. Pangitaa ang "Identity QR Code" section\n3. I-tap para padakoa o i-share kung gikinahanglan`,
    },
  },
  {
    keywords: ['consent', 'data', 'privacy', 'pahintulot', 'data', 'privacy'],
    responses: {
      en: `About Data Consent and Privacy:\n\n🔐 Your consent is required for:\n• Collecting and storing your personal information\n• Using farm data for agricultural planning\n• Sharing data with authorized government agencies\n• Distribution of assistance and programs\n\n📋 Your rights:\n• View your consent status in Profile\n• Know how your data is used\n• Request information about data sharing\n• Withdraw consent (may affect program participation)\n\n🛡️ Data protection:\n• Information is stored securely\n• Only shared with authorized entities\n• Used only for agricultural purposes\n• Protected under data privacy laws\n\nYour consent status is shown in the Profile section under "Informed Consent".`,
      tl: `Tungkol sa Data Consent at Privacy:\n\n🔐 Ang iyong pahintulot ay kinakailangan para sa:\n• Pag-collect at pag-store ng iyong personal na impormasyon\n• Paggamit ng data ng sakahan para sa agricultural planning\n• Pag-share ng data sa awtorisadong mga ahensya ng pamahalaan\n• Distribusyon ng tulong at mga programa\n\n📋 Ang iyong mga karapatan:\n• Tingnan ang iyong status ng consent sa Profile\n• Malaman kung paano ginagamit ang iyong data\n• Humiling ng impormasyon tungkol sa pag-share ng data\n• Hinala ang consent (maaaring makaapekto sa pakikilahok sa programa)\n\n🛡️ Proteksyon ng data:\n• Ang impormasyon ay naka-store nang secure\n• Ibinabahagi lamang sa awtorisadong entities\n• Ginagamit lamang para sa mga layunin sa agrikultura\n• Protektado sa ilalim ng mga batas sa privacy ng data\n\nAng iyong status ng consent ay ipinapakita sa Profile section sa ilalim ng "Informed Consent".`,
      bis: `Bahin sa Data Consent ug Privacy:\n\n🔐 Ang imong consent gikinahanglan para sa:\n• Pag-collect ug pag-store sa imong personal nga impormasyon\n• Paggamit sa data sa uma para sa agricultural planning\n• Pag-share sa data sa awtorisado nga mga ahensya sa gobyerno\n• Distribusyon sa tabang ug mga programa\n\n📋 Ang imong mga katungod:\n• Tan-awa ang imong status sa consent sa Profile\n• Mahibal-an kung giunsa ang paggamit sa imong data\n• Mangayo og impormasyon bahin sa pag-share sa data\n• Withdraw consent (mahimong makaapekto sa participation sa programa)\n\n🛡️ Proteksyon sa data:\n• Ang impormasyon gi-store nga secure\n• Gi-share lamang sa awtorisado nga entities\n• Gigamit lamang para sa mga purpose sa agrikultura\n• Protektado ubos sa mga balaod sa privacy sa data\n\nAng imong status sa consent gipakita sa Profile section ubos sa "Informed Consent".`,
    },
  },
];

// Default response when no match is found
const DEFAULT_RESPONSES: Record<Language, string> = {
  en: `I'm sorry, I didn't understand that. I can only help with questions about AgroProfiler, such as:\n\n• What is AgroProfiler?\n• How to register?\n• How to check eligibility?\n• How to track allocations?\n• How to submit reports?\n• How to update profile?\n• How to contact support?\n\nPlease try asking about one of these topics, or use the quick question buttons below.`,
  tl: `Paumanhin, hindi ko naintindihan iyon. Maaari lamang akong tumulong sa mga tanong tungkol sa AgroProfiler, tulad ng:\n\n• Ano ang AgroProfiler?\n• Paano magparehistro?\n• Paano suriin ang karapat-dapat?\n• Paano subaybayan ang mga aloksyon?\n• Paano magsumite ng mga ulat?\n• Paano i-update ang profile?\n• Paano makipag-ugnayan sa suporta?\n\nSubukang magtanong tungkol sa isa sa mga paksa na ito, o gamitin ang mga mabilis na tanong sa baba.`,
  bis: `Pasensya na, wala ko kasabot ana. Makatabang ra ko sa mga pangutana bahin sa AgroProfiler, sama sa:\n\n• Unsa ang AgroProfiler?\n• Unsaon pag-register?\n• Unsaon pagsusi sa qualification?\n• Unsaon pagsunda sa mga aloksyon?\n• Unsaon pagsumite sa mga report?\n• Unsaon pag-update sa profile?\n• Unsaon pagkontak sa support?\n\nSulayi pagpangutana bahin sa usa niining mga topic-a, o gamita ang mga dali nga pangutana sa ubos.`,
};

// Function to find the best response based on user input
export function getBotResponse(userInput: string, language: Language): string {
  const input = userInput.toLowerCase();
  
  // Search for matching keywords
  for (const entry of KNOWLEDGE_BASE) {
    const matched = entry.keywords.some(keyword => 
      input.includes(keyword.toLowerCase())
    );
    
    if (matched) {
      return entry.responses[language];
    }
  }
  
  // Return default response if no match found
  return DEFAULT_RESPONSES[language];
}

// Quick questions for suggestion buttons
export function getQuickQuestions(language: Language): string[] {
  const questions: Record<Language, string[]> = {
    en: [
      'What is AgroProfiler?',
      'How do I register?',
      'Check my eligibility',
      'Track my allocation',
      'Update my profile',
      'Contact support',
    ],
    tl: [
      'Ano ang AgroProfiler?',
      'Paano magparehistro?',
      'Suriin ang aking karapat-dapat',
      'Subaybayan ang aking aloksyon',
      'I-update ang aking profile',
      'Makipag-ugnayan sa support',
    ],
    bis: [
      'Unsa ang AgroProfiler?',
      'Unsaon pag-register?',
      'Susiha ang akong qualification',
      'Sunda ang akong aloksyon',
      'I-update ang akong profile',
      'Kontaka ang support',
    ],
  };
  
  return questions[language];
}
