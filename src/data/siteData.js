export const company = {
  name: 'Transit Consultancy',
  shortBrand: 'Transit',
  brandTag: 'Consultancy',
  legalName: 'Transit Consultancy Services (SMC-Private Limited)',
  tagline: 'Your Trusted Gateway to Global Opportunities',
  subTagline: 'Bridging Your Ambition with the World',
  phoneDisplay: '+92 324 3101963',
  phoneHref: 'tel:+923243101963',
  whatsappHref: 'https://wa.me/923243101963',
  email: 'info@transitconsultancyservices.com',
  emailHref: 'mailto:info@transitconsultancyservices.com',
  address: 'Office No. 44, 1st Floor, Kohinoor Plaza, Faisalabad, Pakistan',
  shortAddress: 'Kohinoor Plaza, Faisalabad',
  mapsUrl: 'https://maps.google.com/?q=Kohinoor+Plaza+Faisalabad',
  hours: 'Monday – Saturday: 11:00 AM – 8:00 PM',
  hoursShort: '11:00 AM – 8:00 PM',
  closedDay: 'Sunday: Closed',
  socials: [
    { name: 'Facebook', href: 'https://www.facebook.com/transitvisaconsultancy', key: 'facebook' },
    { name: 'Instagram', href: 'https://www.instagram.com/transitconsultancyservices', key: 'instagram' },
    { name: 'WhatsApp', href: 'https://wa.me/923243101963', key: 'whatsapp' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@transit_consultancy', key: 'tiktok' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/transit-consultancy-services', key: 'linkedin' }
  ],
  disclaimer:
    'Transit Consultancy provides consultancy, information, and application guidance. Final decisions regarding visas, immigration, admissions, work permits, and entry are made by the relevant authorities, institutions, embassies, or government departments.'
}

export const marqueeItems = [
  { text: 'Welcome to Transit Consultancy Services in Faisalabad!', tone: 'plain' },
  { text: 'Work Permits • Study Visas • Visit Visas', tone: 'cyan' },
  { text: '1500+ Successful Visa Applications', tone: 'amber' },
  { text: '45+ Global Destinations Covered', tone: 'indigo' },
  { text: '99% Client Satisfaction & Guidance Ratio', tone: 'emerald' },
  { text: 'Mon – Sat: 11:00 AM – 8:00 PM (PKT)', tone: 'plain' },
  { text: 'Direct Call / WhatsApp: +92 324 3101963', tone: 'cyan', href: 'tel:+923243101963' }
]

export const stats = [
  { value: '1500+', label: 'Number of Visas', color: 'cyan' },
  { value: '45+', label: 'Countries Served', color: 'amber' },
  { value: '99%', label: 'Success Ratio', color: 'cyan' },
  { value: '500+', label: 'Happy Clients', color: 'amber' }
]

export const trustBadges = [
  { label: 'SMC-Private Limited', icon: 'shield', color: 'cyan' },
  { label: 'Work Permit Specialists', icon: 'briefcase', color: 'amber' },
  { label: 'Study Abroad Advisors', icon: 'graduation', color: 'cyan' },
  { label: 'Document Guidance', icon: 'fileCheck', color: 'amber' },
  { label: '45+ Global Destinations', icon: 'globe', color: 'cyan' },
  { label: 'Profile Assessment', icon: 'award', color: 'amber' }
]

export const heroShowcaseTabs = [
  {
    id: 'work',
    label: 'Work Permits',
    image: '/images/showcase-work.jpg',
    badge: '40 Countries',
    title: 'International Career & Work Pathways',
    subtitle: 'Canada, USA, UK, Germany, Sweden, Spain, Australia, UAE & more.',
    highlights: ['Employer & permit pathway clarity', 'Complete document checklist', 'Transparent step-by-step support'],
    serviceValue: 'Work Permit Guidance'
  },
  {
    id: 'study',
    label: 'Study Visas',
    image: '/images/showcase-study.jpg',
    badge: '33 Destinations',
    title: 'Global University Admissions & Study Visas',
    subtitle: 'UK, Canada, USA, Australia, Germany, Finland, Sweden, Malta & more.',
    highlights: ['University & course shortlisting', 'SOP & admission file review', 'Embassy interview readiness'],
    serviceValue: 'Study Visa & Admissions'
  },
  {
    id: 'visit',
    label: 'Visit Visas',
    image: '/images/showcase-visit.jpg',
    badge: '39 Countries',
    title: 'Tourist, Business & Family Travel Visas',
    subtitle: 'UK, Canada, USA, Schengen Europe, UAE, Saudi Arabia, Malaysia & more.',
    highlights: ['Travel itinerary & cover letter', 'Financial & tie documentation', 'Fast, organized filing support'],
    serviceValue: 'Visit / Tourist Visa'
  }
]

export const corePillars = [
  {
    title: 'Work Permit Guidance',
    tag: 'Career Abroad',
    tagBg: 'bg-amber-100 text-amber-900 border-amber-200',
    iconBg: 'bg-amber-50 text-amber-500 border-amber-100',
    accentText: 'text-amber-600',
    icon: 'briefcase',
    description:
      'Build your career beyond borders with structured guidance on international work permit requirements, skill matching, and accurate application procedures.',
    linkLabel: 'Explore Work Permits',
    tabTarget: 'work'
  },
  {
    title: 'Study Visa & Admissions',
    tag: 'Higher Education',
    tagBg: 'bg-cyan-100 text-cyan-900 border-cyan-200',
    iconBg: 'bg-cyan-50 text-[#00BDE0] border-cyan-100',
    accentText: 'text-[#00BDE0]',
    icon: 'graduation',
    description:
      'Invest in your education and shape your future. Receive guidance on destination selection, university admission files, and study visa preparation.',
    linkLabel: 'Explore Study Visas',
    tabTarget: 'study'
  },
  {
    title: 'Visit & Tourist Visas',
    tag: 'Global Travel',
    tagBg: 'bg-sky-100 text-sky-900 border-sky-200',
    iconBg: 'bg-sky-50 text-sky-500 border-sky-100',
    accentText: 'text-sky-600',
    icon: 'plane',
    description:
      'Plan international tourism, business visits, or family trips with confidence through verified checklists, itinerary planning, and embassy submission guidance.',
    linkLabel: 'Explore Visit Visas',
    tabTarget: 'visit'
  },
  {
    title: 'Documentation & Assessment',
    tag: 'End-to-End Support',
    tagBg: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    accentText: 'text-emerald-600',
    icon: 'fileCheck',
    description:
      'Every applicant profile is unique. We evaluate your qualifications, travel history, and goals to recommend suitable destinations with zero guesswork.',
    linkLabel: 'Book Profile Assessment',
    tabTarget: 'modal'
  }
]

export const visaCategories = {
  work: {
    id: 'work',
    label: 'Work Permit',
    badge: 'WORK PERMIT',
    heading: 'International Career Opportunities',
    tagline: 'Build Your Career Beyond Borders',
    description:
      'Explore work permit opportunities across Europe, Canada, USA, UK, Australia, the Gulf, and Eurasia with tailored guidance based on your qualifications and career goals.',
    ctaTitle: 'Ready to Explore Your Work Options?',
    ctaSubtitle:
      'Get professional guidance based on your profile, preferred destination, and long-term career goals.',
    ctaButton: 'Book a Work Consultation',
    countries: [
      { code: 'CA', flag: '🇨🇦', name: 'Canada', region: 'North America', highlight: 'LMIA & Skilled Worker', description: 'Discover Canadian work permit pathways and receive guidance tailored to your professional profile.' },
      { code: 'US', flag: '🇺🇸', name: 'USA', region: 'North America', highlight: 'H-1B & Employment Visas', description: 'Understand US employer-sponsored work categories, documentation, and interview preparation.' },
      { code: 'UK', flag: '🇬🇧', name: 'United Kingdom', region: 'Europe', highlight: 'Skilled Worker & Care', description: 'Explore UK Skilled Worker and sponsored employment routes with structured file preparation.' },
      { code: 'DE', flag: '🇩🇪', name: 'Germany', region: 'Europe', highlight: 'EU Blue Card & Opportunity', description: 'Navigate German skilled worker, Opportunity Card, and vocational employment pathways.' },
      { code: 'FR', flag: '🇫🇷', name: 'France', region: 'Europe', highlight: 'Talent Passport & Work', description: 'Explore employment permits and long-stay work authorization across France.' },
      { code: 'IT', flag: '🇮🇹', name: 'Italy', region: 'Europe', highlight: 'Decreto Flussi & Seasonal', description: 'Understand Italian work quota categories, nulla osta steps, and embassy filing.' },
      { code: 'ES', flag: '🇪🇸', name: 'Spain', region: 'Europe', highlight: 'Schengen Work Routes', description: 'Explore selected Spanish work opportunities and receive clear guidance on permit requirements.' },
      { code: 'PT', flag: '🇵🇹', name: 'Portugal', region: 'Europe', highlight: 'Job Seeker & D-Visas', description: 'Discover Portuguese employment and D-category work residency pathways.' },
      { code: 'NL', flag: '🇳🇱', name: 'Netherlands', region: 'Europe', highlight: 'Highly Skilled Migrant', description: 'Explore Dutch knowledge migrant and technical career opportunities.' },
      { code: 'SE', flag: '🇸🇪', name: 'Sweden', region: 'Europe', highlight: 'EU High-Demand Roles', description: 'Explore international career opportunities in Sweden with structured professional guidance.' },
      { code: 'FI', flag: '🇫🇮', name: 'Finland', region: 'Europe', highlight: 'Specialist & Tech Permits', description: 'Understand Finnish residence permits for employed persons and tech specialists.' },
      { code: 'NO', flag: '🇳🇴', name: 'Norway', region: 'Europe', highlight: 'Skilled & Maritime Roles', description: 'Explore Norwegian skilled worker permit requirements and documentation checklists.' },
      { code: 'DK', flag: '🇩🇰', name: 'Denmark', region: 'Europe', highlight: 'Positive List & Pay Limit', description: 'Review Danish shortage-list work schemes and application documentation.' },
      { code: 'IE', flag: '🇮🇪', name: 'Ireland', region: 'Europe', highlight: 'Critical Skills Permit', description: 'Explore Ireland’s Critical Skills and General Employment Permit pathways.' },
      { code: 'AT', flag: '🇦🇹', name: 'Austria', region: 'Europe', highlight: 'Red-White-Red Card', description: 'Discover Austria’s points-based Red-White-Red skilled employment routes.' },
      { code: 'BE', flag: '🇧🇪', name: 'Belgium', region: 'Europe', highlight: 'Single Permit Europe', description: 'Understand Belgium’s regional work authorization and single permit process.' },
      { code: 'CH', flag: '🇨🇭', name: 'Switzerland', region: 'Europe', highlight: 'Specialized Professionals', description: 'Explore Swiss employer-sponsored specialist work permit requirements.' },
      { code: 'PL', flag: '🇵🇱', name: 'Poland', region: 'Europe', highlight: 'Type A & Logistics Roles', description: 'Explore Polish work permits across logistics, manufacturing, and skilled trades.' },
      { code: 'RO', flag: '🇷🇴', name: 'Romania', region: 'Europe', highlight: 'Construction & Hospitality', description: 'Discover EU work opportunities in Romania with full visa checklist guidance.' },
      { code: 'HR', flag: '🇭🇷', name: 'Croatia', region: 'Europe', highlight: 'Schengen Tourism & Trades', description: 'Explore Croatian residence and work permits across hospitality and construction.' },
      { code: 'GR', flag: '🇬🇷', name: 'Greece', region: 'Europe', highlight: 'Hospitality & Agriculture', description: 'Understand seasonal and skilled work visa requirements in Greece.' },
      { code: 'HU', flag: '🇭🇺', name: 'Hungary', region: 'Europe', highlight: 'Industrial & Skilled Work', description: 'Explore Hungarian work residence permits and embassy submission steps.' },
      { code: 'CZ', flag: '🇨🇿', name: 'Czech Republic', region: 'Europe', highlight: 'Employee Card EU', description: 'Discover Czech Employee Card pathways for technical and industrial roles.' },
      { code: 'MT', flag: '🇲🇹', name: 'Malta', region: 'Europe', highlight: 'Single Permit & Services', description: 'Explore Malta’s English-speaking European employment opportunities.' },
      { code: 'CY', flag: '🇨🇾', name: 'Cyprus', region: 'Europe', highlight: 'Hospitality & Services', description: 'Discover employment pathways in Cyprus and receive clear guidance on the process.' },
      { code: 'SK', flag: '🇸🇰', name: 'Slovakia', region: 'Europe', highlight: 'Automotive & Logistics', description: 'Explore Slovak temporary residence permits for employment.' },
      { code: 'LT', flag: '🇱🇹', name: 'Lithuania', region: 'Europe', highlight: 'Transport & Tech Roles', description: 'Understand Lithuanian national D-visa and work permit procedures.' },
      { code: 'LV', flag: '🇱🇻', name: 'Latvia', region: 'Europe', highlight: 'Baltic Skilled Sectors', description: 'Explore Latvian work sponsorship and residence permit documentation.' },
      { code: 'BG', flag: '🇧🇬', name: 'Bulgaria', region: 'Europe', highlight: 'Schengen & Industrial', description: 'Discover Bulgarian single work and residence permit options.' },
      { code: 'RS', flag: '🇷🇸', name: 'Serbia', region: 'Europe', highlight: 'Construction & Trades', description: 'Explore employment opportunities in Serbia and relevant application requirements.' },
      { code: 'BY', flag: '🇧🇾', name: 'Belarus', region: 'Europe', highlight: 'Skilled & General Labor', description: 'Explore available work opportunities in Belarus and application steps.' },
      { code: 'AU', flag: '🇦🇺', name: 'Australia', region: 'Oceania', highlight: 'Skills in Demand (482)', description: 'Navigate Australian employer-sponsored and skilled migration pathways.' },
      { code: 'NZ', flag: '🇳🇿', name: 'New Zealand', region: 'Oceania', highlight: 'Accredited Employer (AEWV)', description: 'Explore international career opportunities in New Zealand based on your skills.' },
      { code: 'AE', flag: '🇦🇪', name: 'UAE', region: 'Middle East', highlight: 'Corporate & Skilled Roles', description: 'Explore UAE employment visa procedures, attestation, and relocation support.' },
      { code: 'QA', flag: '🇶🇦', name: 'Qatar', region: 'Middle East', highlight: 'Engineering & Hospitality', description: 'Discover employment opportunities in Qatar and required documentation.' },
      { code: 'SA', flag: '🇸🇦', name: 'Saudi Arabia', region: 'Middle East', highlight: 'Vision 2030 Projects', description: 'Understand Saudi work visa stamping, Enjaz, and degree attestation guidance.' },
      { code: 'TR', flag: '🇹🇷', name: 'Turkey', region: 'Eurasia', highlight: 'Tourism & Industry', description: 'Explore work opportunities in Turkey and relevant permit requirements.' },
      { code: 'RU', flag: '🇷🇺', name: 'Russia', region: 'Eurasia', highlight: 'Technical & Logistics', description: 'Discover employment opportunities in Russia and the work permit process.' },
      { code: 'UZ', flag: '🇺🇿', name: 'Uzbekistan', region: 'Central Asia', highlight: 'Regional Growth Sectors', description: 'Discover potential career opportunities and professional application guidance.' },
      { code: 'KG', flag: '🇰🇬', name: 'Kyrgyzstan', region: 'Central Asia', highlight: 'Commercial & Trade', description: 'Explore international employment opportunities and documentation checklists.' }
    ]
  },
  study: {
    id: 'study',
    label: 'Study Visa',
    badge: 'STUDY VISA',
    heading: 'Education Without Borders',
    tagline: 'Invest in Your Education. Shape Your Future.',
    description:
      'Choosing where to study shapes your future. Explore top universities across Europe, UK, Canada, USA, Australia, and Eurasia with complete admission and visa guidance.',
    ctaTitle: 'Ready to Plan Your Education Abroad?',
    ctaSubtitle:
      'Discover international education opportunities and receive guidance on destinations, study pathways, documentation, and visa applications.',
    ctaButton: 'Book a Study Consultation',
    countries: [
      { code: 'UK', flag: '🇬🇧', name: 'United Kingdom', region: 'Europe', highlight: 'Russell Group & 1-Yr Masters', description: 'Apply to leading UK universities with CAS file review and Student Route visa guidance.' },
      { code: 'CA', flag: '🇨🇦', name: 'Canada', region: 'North America', highlight: 'PGWP & College Diplomas', description: 'Explore Canadian universities and colleges with study permit and SOP guidance.' },
      { code: 'US', flag: '🇺🇸', name: 'USA', region: 'North America', highlight: 'F-1 University Pathways', description: 'Discover diverse academic opportunities across accredited US universities and I-20 prep.' },
      { code: 'AU', flag: '🇦🇺', name: 'Australia', region: 'Oceania', highlight: 'Subclass 500 & Scholarships', description: 'Explore Group of Eight and regional Australian universities with GTE/GS review.' },
      { code: 'NZ', flag: '🇳🇿', name: 'New Zealand', region: 'Oceania', highlight: 'Post-Study Work Rights', description: 'Discover globally ranked New Zealand institutions in a safe, welcoming environment.' },
      { code: 'DE', flag: '🇩🇪', name: 'Germany', region: 'Europe', highlight: 'Low / Zero Tuition Public', description: 'Explore German public universities, blocked account steps, and APS/embassy guidance.' },
      { code: 'FR', flag: '🇫🇷', name: 'France', region: 'Europe', highlight: 'Business & Engineering', description: 'Apply to prestigious French Grandes Écoles and English-taught degree programs.' },
      { code: 'IT', flag: '🇮🇹', name: 'Italy', region: 'Europe', highlight: 'Need-Based Scholarships', description: 'Explore Italian public universities with regional DSU scholarship guidance.' },
      { code: 'ES', flag: '🇪🇸', name: 'Spain', region: 'Europe', highlight: 'Business & Hospitality', description: 'Discover vibrant English and Spanish university programs across Madrid and Barcelona.' },
      { code: 'IE', flag: '🇮🇪', name: 'Ireland', region: 'Europe', highlight: 'Tech & Pharma Hub', description: 'Study in Europe’s English-speaking tech capital with post-study stay-back pathways.' },
      { code: 'NL', flag: '🇳🇱', name: 'Netherlands', region: 'Europe', highlight: 'Research & Applied Sciences', description: 'Explore over 2,000 English-taught bachelor’s and master’s programs in Holland.' },
      { code: 'FI', flag: '🇫🇮', name: 'Finland', region: 'Europe', highlight: 'Nordic Higher Education', description: 'Discover study opportunities in Finland’s internationally recognized education system.' },
      { code: 'SE', flag: '🇸🇪', name: 'Sweden', region: 'Europe', highlight: 'Research & Tech Degrees', description: 'Explore Swedish innovation-focused universities aligned with your career goals.' },
      { code: 'NO', flag: '🇳🇴', name: 'Norway', region: 'Europe', highlight: 'Nordic Academic Excellence', description: 'Explore specialized master’s and research programs across Norway.' },
      { code: 'DK', flag: '🇩🇰', name: 'Denmark', region: 'Europe', highlight: 'IT, Design & Business', description: 'Discover modern problem-based learning programs at Danish universities.' },
      { code: 'AT', flag: '🇦🇹', name: 'Austria', region: 'Europe', highlight: 'Affordable EU Tuition', description: 'Explore Vienna and Graz academic pathways with low semester tuition.' },
      { code: 'BE', flag: '🇧🇪', name: 'Belgium', region: 'Europe', highlight: 'EU Capital Universities', description: 'Discover international programs in Brussels, Ghent, and Leuven.' },
      { code: 'CH', flag: '🇨🇭', name: 'Switzerland', region: 'Europe', highlight: 'Hospitality & Finance', description: 'Explore world-renowned Swiss hospitality management and business schools.' },
      { code: 'PL', flag: '🇵🇱', name: 'Poland', region: 'Europe', highlight: 'Budget-Friendly EU Degrees', description: 'Study Medicine, Engineering, or IT in English in Poland with Schengen access.' },
      { code: 'HU', flag: '🇭🇺', name: 'Hungary', region: 'Europe', highlight: 'Stipendium & Medical', description: 'Explore Hungarian medical and engineering universities with scholarship options.' },
      { code: 'CZ', flag: '🇨🇿', name: 'Czech Republic', region: 'Europe', highlight: 'Central Europe Universities', description: 'Discover Prague and Brno English-taught degree programs and student visas.' },
      { code: 'MT', flag: '🇲🇹', name: 'Malta', region: 'Europe', highlight: 'English-Taught EU Degrees', description: 'Explore international education opportunities in Malta with Schengen travel access.' },
      { code: 'CY', flag: '🇨🇾', name: 'North & South Cyprus', region: 'Europe', highlight: 'Flexible Intakes', description: 'Explore accessible international education options in both North and South Cyprus.' },
      { code: 'GR', flag: '🇬🇷', name: 'Greece', region: 'Europe', highlight: 'Maritime & Business', description: 'Discover English-taught undergraduate and postgraduate programs in Athens.' },
      { code: 'PT', flag: '🇵🇹', name: 'Portugal', region: 'Europe', highlight: 'Welcoming EU Campuses', description: 'Explore Portuguese universities in Lisbon and Porto with student residency support.' },
      { code: 'LT', flag: '🇱🇹', name: 'Lithuania', region: 'Europe', highlight: 'Baltic Tech & Aviation', description: 'Discover affordable EU degrees in IT, aviation, and business in Lithuania.' },
      { code: 'LV', flag: '🇱🇻', name: 'Latvia', region: 'Europe', highlight: 'EU Engineering & Business', description: 'Explore accredited English-taught programs in Riga with fast admission timelines.' },
      { code: 'TR', flag: '🇹🇷', name: 'Turkey', region: 'Eurasia', highlight: 'Public & Private Universities', description: 'Discover educational opportunities across Turkey’s top universities.' },
      { code: 'RU', flag: '🇷🇺', name: 'Russia', region: 'Eurasia', highlight: 'Medical & Engineering', description: 'Explore recognized international MBBS and engineering programs in Russia.' },
      { code: 'UZ', flag: '🇺🇿', name: 'Uzbekistan', region: 'Central Asia', highlight: 'Affordable Medical Programs', description: 'Discover accessible medical and international academic pathways in Uzbekistan.' },
      { code: 'KG', flag: '🇰🇬', name: 'Kyrgyzstan', region: 'Central Asia', highlight: 'MBBS & Health Sciences', description: 'Explore recognized MBBS and health science study options in Kyrgyzstan.' },
      { code: 'MY', flag: '🇲🇾', name: 'Malaysia', region: 'Southeast Asia', highlight: 'Twinning & Dual Degrees', description: 'Study UK/Australian branch campus degrees in Malaysia at lower living costs.' },
      { code: 'AE', flag: '🇦🇪', name: 'UAE', region: 'Middle East', highlight: 'Dubai Global Campuses', description: 'Explore international university campuses in Dubai with student visa support.' }
    ]
  },
  visit: {
    id: 'visit',
    label: 'Visit Visa',
    badge: 'VISIT VISA',
    heading: 'Your Journey Begins Here',
    tagline: 'Discover New Destinations',
    description:
      'Plan your tourist, business, or family visit across Europe (Schengen), UK, USA, Canada, Australia, the Gulf, and Asia with clean, well-organized documentation.',
    ctaTitle: 'Planning Your Next International Trip?',
    ctaSubtitle:
      'Plan your journey with professional visit visa consultancy and organized guidance on documentation and application requirements.',
    ctaButton: 'Start Your Visit Consultation',
    countries: [
      { code: 'UK', flag: '🇬🇧', name: 'United Kingdom', region: 'Europe', highlight: 'Standard Visitor Visa', description: 'Prepare a thorough UK Standard Visitor file with sponsor, financial, and tie proofs.' },
      { code: 'CA', flag: '🇨🇦', name: 'Canada', region: 'North America', highlight: 'TRV & Family Super Visa', description: 'Get complete guidance for Canadian visitor visas, invitations, and biometrics.' },
      { code: 'US', flag: '🇺🇸', name: 'USA', region: 'North America', highlight: 'B1/B2 Visitor Guidance', description: 'Explore visit opportunities in the USA and prepare thoroughly for your DS-160 & interview.' },
      { code: 'AU', flag: '🇦🇺', name: 'Australia', region: 'Oceania', highlight: 'Visitor Subclass 600', description: 'Organized tourist and family visit file preparation for Australian immigration.' },
      { code: 'NZ', flag: '🇳🇿', name: 'New Zealand', region: 'Oceania', highlight: 'Tourist & Family Visits', description: 'Plan your scenic journey to New Zealand with clear visitor visa guidance.' },
      { code: 'FR', flag: '🇫🇷', name: 'France', region: 'Europe', highlight: 'Schengen Tourist Visa', description: 'Prepare your Schengen short-stay file for Paris and across Europe.' },
      { code: 'IT', flag: '🇮🇹', name: 'Italy', region: 'Europe', highlight: 'Schengen Leisure & Business', description: 'Explore Rome, Venice, and Milan with complete Schengen travel documentation.' },
      { code: 'ES', flag: '🇪🇸', name: 'Spain', region: 'Europe', highlight: 'Schengen Holiday & Trade', description: 'Structured BLS/embassy itinerary and bank document guidance for Spain.' },
      { code: 'DE', flag: '🇩🇪', name: 'Germany', region: 'Europe', highlight: 'Business & Family Visit', description: 'Prepare trade-fair, business, or family invitation Schengen files for Germany.' },
      { code: 'CH', flag: '🇨🇭', name: 'Switzerland', region: 'Europe', highlight: 'Alpine Schengen Travel', description: 'Plan your Swiss holiday with organized hotel, flight, and insurance checklists.' },
      { code: 'NL', flag: '🇳🇱', name: 'Netherlands', region: 'Europe', highlight: 'Schengen Short-Stay', description: 'Guidance for Amsterdam tourism, corporate meetings, and family visits.' },
      { code: 'PT', flag: '🇵🇹', name: 'Portugal', region: 'Europe', highlight: 'Coastal Schengen Travel', description: 'Explore Lisbon and Porto with clear Schengen tourist visa preparation.' },
      { code: 'GR', flag: '🇬🇷', name: 'Greece', region: 'Europe', highlight: 'Island & Heritage Travel', description: 'Plan your Greek Mediterranean trip with complete Schengen documentation.' },
      { code: 'AT', flag: '🇦🇹', name: 'Austria', region: 'Europe', highlight: 'Vienna Cultural Visits', description: 'Explore Austria’s heritage cities with organized Schengen application review.' },
      { code: 'BE', flag: '🇧🇪', name: 'Belgium', region: 'Europe', highlight: 'EU Business & Tourism', description: 'Visit Brussels, Bruges, and Antwerp with clean supporting travel files.' },
      { code: 'SE', flag: '🇸🇪', name: 'Sweden', region: 'Europe', highlight: 'Nordic Family & Tourism', description: 'Guidance for visiting family or touring Stockholm and Scandinavia.' },
      { code: 'NO', flag: '🇳🇴', name: 'Norway', region: 'Europe', highlight: 'Fjord & Scenic Travel', description: 'Prepare your Norwegian Schengen file for breathtaking Nordic travel.' },
      { code: 'DK', flag: '🇩🇰', name: 'Denmark', region: 'Europe', highlight: 'Copenhagen Short-Stay', description: 'Complete tourist and business visit documentation support for Denmark.' },
      { code: 'FI', flag: '🇫🇮', name: 'Finland', region: 'Europe', highlight: 'Lapland & Helsinki Travel', description: 'Plan your Finnish Schengen visit with verified travel insurance and itineraries.' },
      { code: 'MT', flag: '🇲🇹', name: 'Malta', region: 'Europe', highlight: 'Mediterranean Schengen', description: 'Explore historic Malta with full short-stay Schengen visa advisory.' },
      { code: 'CY', flag: '🇨🇾', name: 'Cyprus', region: 'Europe', highlight: 'Island Holiday Visas', description: 'Discover Cyprus’s beaches and resorts with guided visit visa filing.' },
      { code: 'PL', flag: '🇵🇱', name: 'Poland', region: 'Europe', highlight: 'Business & City Breaks', description: 'Prepare business or tourist Schengen files for Warsaw and Krakow.' },
      { code: 'HU', flag: '🇭🇺', name: 'Hungary', region: 'Europe', highlight: 'Budapest Schengen Travel', description: 'Plan your trip to Budapest with accurate Schengen documentation checklists.' },
      { code: 'CZ', flag: '🇨🇿', name: 'Czech Republic', region: 'Europe', highlight: 'Prague Heritage Travel', description: 'Explore Prague and Central Europe with structured visitor visa guidance.' },
      { code: 'HR', flag: '🇭🇷', name: 'Croatia', region: 'Europe', highlight: 'Adriatic Schengen Coast', description: 'Visit Dubrovnik and Split with complete Schengen tourist visa support.' },
      { code: 'TR', flag: '🇹🇷', name: 'Turkey', region: 'Eurasia', highlight: 'Sticker & E-Visa Support', description: 'Explore Istanbul, Cappadocia, and Antalya with smooth visa preparation.' },
      { code: 'AE', flag: '🇦🇪', name: 'UAE', region: 'Middle East', highlight: '30/60-Day Tourist Visas', description: 'Fast assistance for Dubai and Abu Dhabi tourist and family visit visas.' },
      { code: 'SA', flag: '🇸🇦', name: 'Saudi Arabia', region: 'Middle East', highlight: 'Tourist & Family Visits', description: 'Explore travel, family, and cultural visit opportunities in Saudi Arabia.' },
      { code: 'QA', flag: '🇶🇦', name: 'Qatar', region: 'Middle East', highlight: 'Hayya & Tourist Travel', description: 'Explore Doha’s landmarks, business events, and family visit pathways.' },
      { code: 'BH', flag: '🇧🇭', name: 'Bahrain', region: 'Middle East', highlight: 'Business & Tourism', description: 'Explore visit opportunities and understand the relevant Bahrain visa process.' },
      { code: 'MY', flag: '🇲🇾', name: 'Malaysia', region: 'Southeast Asia', highlight: 'E-Visa & Tourism', description: 'Discover Malaysia and plan your international travel with organized support.' },
      { code: 'SG', flag: '🇸🇬', name: 'Singapore', region: 'Southeast Asia', highlight: 'City & Corporate Travel', description: 'Discover Singapore’s modern attractions and world-class travel experience.' },
      { code: 'TH', flag: '🇹🇭', name: 'Thailand', region: 'Southeast Asia', highlight: 'Holiday & Medical Travel', description: 'Plan your journey to Bangkok, Phuket, and Thailand’s top destinations.' },
      { code: 'ID', flag: '🇮🇩', name: 'Indonesia', region: 'Southeast Asia', highlight: 'Leisure & Business Travel', description: 'Explore Indonesia’s destinations, Bali resorts, and scenic travel experiences.' },
      { code: 'AZ', flag: '🇦🇿', name: 'Azerbaijan', region: 'Caucasus', highlight: 'Fast E-Visa Guidance', description: 'Discover Baku and Azerbaijan’s unique travel and business opportunities.' },
      { code: 'UZ', flag: '🇺🇿', name: 'Uzbekistan', region: 'Central Asia', highlight: 'Silk Road Heritage', description: 'Explore the cultural, architectural, and historical cities of Uzbekistan.' },
      { code: 'LK', flag: '🇱🇰', name: 'Sri Lanka', region: 'South Asia', highlight: 'ETA & Holiday Travel', description: 'Explore Sri Lanka’s diverse landscapes, beaches, culture, and destinations.' },
      { code: 'TJ', flag: '🇹🇯', name: 'Tajikistan', region: 'Central Asia', highlight: 'Scenic Mountain Travel', description: 'Discover Tajikistan and explore its unique regional travel experiences.' },
      { code: 'RU', flag: '🇷🇺', name: 'Russia', region: 'Eurasia', highlight: 'E-Visa & Sticker Visas', description: 'Explore Moscow and St. Petersburg as rich international travel destinations.' }
    ]
  }
}

export const whyChooseUs = [
  {
    number: '01',
    title: 'Professional Guidance',
    badge: 'Advisory',
    description: 'Clear and structured guidance for your selected work, study, or visit visa pathway.',
    color: 'cyan'
  },
  {
    number: '02',
    title: 'Personalized Approach',
    badge: 'Tailored',
    description: 'Advice based on your individual academic qualifications, work experience, and goals.',
    color: 'amber'
  },
  {
    number: '03',
    title: 'Clear Communication',
    badge: 'Transparent',
    description: 'Simple, honest, and transparent information at every stage of the consultancy process.',
    color: 'emerald'
  },
  {
    number: '04',
    title: 'Multiple Destinations',
    badge: '45+ Countries',
    description: 'Explore work permit, study visa, and visit visa opportunities across Europe, Asia, and North America.',
    color: 'sky'
  },
  {
    number: '05',
    title: 'Documentation Guidance',
    badge: 'Verified Checklists',
    description: 'Understand the exact supporting documents, translations, and financial proofs required.',
    color: 'amber'
  },
  {
    number: '06',
    title: 'Client-Centered Service',
    badge: 'Dedicated Support',
    description: 'Our consultancy approach is focused on your readiness, clarity, and peace of mind.',
    color: 'cyan'
  }
]

export const processSteps = [
  {
    step: '01',
    title: 'DISCOVER',
    description: 'Tell us about your goals, educational or work background, and preferred destination.'
  },
  {
    step: '02',
    title: 'ASSESS',
    description: 'Our advisors evaluate your individual profile against current pathway criteria.'
  },
  {
    step: '03',
    title: 'EXPLORE',
    description: 'Review suitable international destinations and realistic visa options together.'
  },
  {
    step: '04',
    title: 'PREPARE',
    description: 'Organize supporting documents, statements, and forms using verified checklists.'
  },
  {
    step: '05',
    title: 'PROCEED',
    description: 'Move forward with your application submission and interview prep with confidence.'
  }
]

export const guaranteeChecklist = [
  'Registered SMC-Private Limited Visa Consultancy in Faisalabad',
  'Dedicated Case Evaluation Before Starting Any Application',
  'Country-Specific Document & Financial Checklist Review',
  'Direct Phone, Office & WhatsApp Communication (Mon–Sat)',
  'Honest, Policy-Compliant Guidance With Zero False Promises'
]

export const testimonials = [
  {
    initials: 'AH',
    name: 'Ahmed Hassan',
    role: 'Work Permit Client • Canada Pathway',
    avatarBg: 'bg-cyan-50 text-[#0A3366]',
    quote:
      'Transit Consultancy walked me through every document required for my international work permit file. Their team at Kohinoor Plaza explained each step clearly without any hidden surprises.'
  },
  {
    initials: 'ZA',
    name: 'Zainab Ali',
    role: 'Study Visa Applicant • Finland',
    avatarBg: 'bg-amber-50 text-[#0A3366]',
    quote:
      'From shortlisting universities in Finland to preparing my financial statements and statement of purpose, their advisors made a stressful process completely organized and calm.'
  },
  {
    initials: 'UK',
    name: 'Usman Khalid',
    role: 'Family Visit Visa • Malaysia & Turkey',
    avatarBg: 'bg-sky-50 text-[#0A3366]',
    quote:
      'Very responsive on WhatsApp and thorough with travel itineraries and supporting papers. My family trip planning went smoothly thanks to their timely guidance.'
  }
]

export const faqs = [
  {
    category: 'Consultancy Services',
    icon: 'globe',
    iconClass: 'bg-cyan-50 text-[#00BDE0] border-cyan-100',
    question: 'What does Transit Consultancy do?',
    answer:
      'Transit Consultancy Services (SMC-Private Limited) provides professional, structured guidance for Work Permits, Study Visas, and Visit Visas across 45+ international destinations from our office in Faisalabad, Pakistan.',
    linkText: 'Explore Our Services',
    linkTo: '/services'
  },
  {
    category: 'Profile Assessment',
    icon: 'userCheck',
    iconClass: 'bg-amber-50 text-amber-600 border-amber-100',
    question: 'Can I discuss my profile before starting an application?',
    answer:
      'Yes! We encourage an initial profile assessment where our advisors review your qualifications, work experience, budget, and preferred country before recommending the most suitable visa pathway.',
    linkText: 'Request Profile Assessment',
    action: 'modal'
  },
  {
    category: 'Documentation',
    icon: 'fileCheck',
    iconClass: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    question: 'Do you provide complete documentation guidance?',
    answer:
      'Absolutely. We provide destination-specific checklists and review your academic transcripts, employment letters, bank statements, SOPs, and travel itineraries so your file is complete and well-organized.',
    linkText: 'View Our 5-Step Process',
    linkTo: '/services'
  },
  {
    category: 'Destinations',
    icon: 'mapPin',
    iconClass: 'bg-sky-50 text-sky-600 border-sky-100',
    question: 'Which countries can I choose from?',
    answer:
      'We guide applicants for 45+ destinations including Canada, New Zealand, Sweden, Finland, Spain, Cyprus, Turkey, Qatar, USA, Malta, Saudi Arabia, Malaysia, Singapore, Thailand, and more.',
    linkText: 'Browse All Destinations',
    linkTo: '/destinations'
  },
  {
    category: 'Visa Policy',
    icon: 'shield',
    iconClass: 'bg-rose-50 text-rose-500 border-rose-100',
    question: 'Does Transit Consultancy guarantee visa approval?',
    answer:
      'No ethical consultancy can guarantee a visa. We provide honest profile evaluation and compliant documentation guidance, while final visa, work permit, or admission decisions rest solely with embassies and authorities.',
    linkText: 'Read Official Disclaimer',
    linkTo: '/privacy-policy'
  },
  {
    category: 'Getting Started',
    icon: 'clock',
    iconClass: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    question: 'How can I start my consultation?',
    answer:
      'Visit us at Office No. 44, 1st Floor, Kohinoor Plaza, Faisalabad (Mon–Sat, 11:00 AM – 8:00 PM), call or WhatsApp +92 324 3101963, or click Book Appointment anywhere on our website.',
    linkText: 'Contact Our Team',
    linkTo: '/contact'
  }
]

export const guides = [
  {
    id: 'work-permit-checklist',
    category: 'Work Permits',
    badgeClass: 'bg-amber-100 text-amber-900',
    readTime: '5 min read',
    image: '/images/showcase-work.jpg',
    title: 'Essential Documents Checklist for International Work Permit Applications',
    summary:
      'Learn how to organize your passport validity, attested degrees, experience letters, and police clearance before applying for European or North American work permits.',
    sections: [
      'Applying for an international work permit requires accuracy and early document verification. Missing attestations or inconsistent employment dates are among the most common reasons files face delays.',
      'Start by ensuring your passport has at least 12–18 months of remaining validity. Gather original academic certificates, transcripts, and relevant trade diplomas, and verify whether MOFA or HEC attestation is required for your target destination.',
      'Prepare detailed experience letters on company letterhead specifying your job title, dates of employment, and core responsibilities. Maintain a clean, up-to-date CV formatted for the destination market (such as Europass for Sweden, Spain, or Cyprus).',
      'Finally, book an initial assessment with our Faisalabad advisors so we can review your specific country checklist before you submit.'
    ]
  },
  {
    id: 'study-abroad-finland-sweden',
    category: 'Study Visas',
    badgeClass: 'bg-cyan-100 text-cyan-900',
    readTime: '6 min read',
    image: '/images/showcase-study.jpg',
    title: 'How to Choose the Right Study Destination: Europe, North America & Eurasia',
    summary:
      'Compare tuition structures, intake timelines, English-taught programs, and post-study options across Finland, Sweden, Malta, USA, Turkey, and Cyprus.',
    sections: [
      'Selecting a study destination involves balancing academic quality, tuition budget, living expenses, and long-term career goals.',
      'Nordic countries like Finland and Sweden offer globally ranked English-taught bachelor’s and master’s programs with strong research environments. Meanwhile, Malta, Cyprus, and Turkey provide accessible entry requirements and multiple intakes per year.',
      'For students targeting medical or technical programs on a streamlined budget, Russia, Uzbekistan, and Kyrgyzstan remain popular accredited pathways, while the USA offers unmatched institutional variety.',
      'Before choosing, compare application deadlines (often 4–6 months ahead of intake), English language test requirements (IELTS/TOEFL/PTE), and bank statement maintenance rules.'
    ]
  },
  {
    id: 'visit-visa-strong-file',
    category: 'Visit Visas',
    badgeClass: 'bg-sky-100 text-sky-900',
    readTime: '4 min read',
    image: '/images/showcase-visit.jpg',
    title: '5 Keys to Preparing a Strong Tourist & Visit Visa Application',
    summary:
      'Understand what consular officers look for in travel itineraries, home-country ties, employment verification, and financial statements.',
    sections: [
      'Whether you are applying for Malaysia, Singapore, Thailand, Azerbaijan, Saudi Arabia, or the USA, a strong visit visa file tells a clear, consistent story about your trip.',
      'First, clearly define the purpose and realistic duration of your visit with a day-by-day travel itinerary and confirmed accommodation plans.',
      'Second, demonstrate strong ties to Pakistan—such as ongoing employment letters, business registration (NTN/Chamber membership), family ties, or property documents.',
      'Third, present healthy, explainable bank statements showing regular income rather than sudden unexplained deposits right before filing. Honest, consistent forms always perform best.'
    ]
  },
  {
    id: 'usa-interview-prep',
    category: 'Interview Prep',
    badgeClass: 'bg-emerald-100 text-emerald-900',
    readTime: '5 min read',
    image: '/images/showcase-study.jpg',
    title: 'Preparing Confidently for Embassy & Consular Visa Interviews',
    summary:
      'Practical tips on answering questions concisely about your study plan, sponsor finances, work background, and return plans.',
    sections: [
      'For destinations like the USA (F-1 study or B1/B2 visit visas), your in-person consular interview is just as important as your DS-160 form.',
      'Know every detail of your own application: your exact university name, course curriculum, who is sponsoring your expenses, and why you selected that specific country.',
      'Keep answers direct, honest, and conversational—avoid memorized scripts. Dress professionally, bring neatly tabbed original supporting documents, and arrive early at your scheduled slot.'
    ]
  },
  {
    id: 'bank-statement-guide',
    category: 'Documentation',
    badgeClass: 'bg-amber-100 text-amber-900',
    readTime: '4 min read',
    image: '/images/showcase-work.jpg',
    title: 'Understanding Financial Proof & Bank Statement Requirements',
    summary:
      'Avoid common financial documentation mistakes by learning about closing balances, account maintenance certificates, and sponsor affidavits.',
    sections: [
      'Almost every study and visit visa category requires verifiable proof that you can comfortably fund your travel, tuition, and living expenses.',
      'Typically, embassies ask for 3 to 6 months of stamped bank statements accompanied by an official Account Maintenance Certificate signed by the bank manager.',
      'If a parent or immediate family member is sponsoring your study abroad journey, pair their bank statements with an affidavit of support, relationship proof (FRC/B-Form), and proof of their income source.'
    ]
  },
  {
    id: 'global-work-trends-2026',
    category: 'Global Mobility',
    badgeClass: 'bg-indigo-100 text-indigo-900',
    readTime: '5 min read',
    image: '/images/showcase-visit.jpg',
    title: 'Emerging International Destinations for Skilled Workers & Travelers',
    summary:
      'A closer look at growing demand across Central Asia, the Balkans, the Gulf, and Northern Europe for skilled talent and tourism.',
    sections: [
      'Beyond traditional hubs like Canada and New Zealand, countries across Europe and Central Asia—including Serbia, Spain, Cyprus, Uzbekistan, and Qatar—continue to open structured mobility channels.',
      'Each country has distinct permit quotas, employer sponsorship rules, and embassy processing timelines. Doing your research early ensures you target destinations that truly match your skill set.',
      'Reach out to our Faisalabad office for a transparent one-on-one evaluation of current openings and realistic timelines.'
    ]
  }
]

export const globalRegions = [
  {
    region: 'Canada & North America',
    count: 'High-Demand Pathways',
    color: 'cyan',
    countries: 'Canada • United States',
    description:
      'Dedicated advisory for skilled work permit options, F-1 academic admissions, and B1/B2 travel documentation.'
  },
  {
    region: 'Europe & Schengen',
    count: '10+ Destinations',
    color: 'amber',
    countries: 'Sweden • Finland • Spain • Malta • Cyprus • Serbia • Belarus • Russia',
    description:
      'Guidance for Nordic higher education, English-taught EU degrees, and European skilled employment pathways.'
  },
  {
    region: 'Middle East & Asia',
    count: '15+ Destinations',
    color: 'emerald',
    countries: 'Qatar • Saudi Arabia • Turkey • Malaysia • Singapore • Thailand • Azerbaijan • Uzbekistan • Kyrgyzstan',
    description:
      'Fast, structured support for Gulf work opportunities, medical & regional study visas, and popular Asian travel.'
  }
]
