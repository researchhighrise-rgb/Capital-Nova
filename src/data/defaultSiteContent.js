// Centralized default content for Capital Nova CMS.
// Every section maps 1:1 to a Firestore document in the `site_content` collection.
// When Firestore has no override (or is offline), these defaults power the entire site.

export const DEFAULT_SITE_CONTENT = {
  global: {
    siteTitle: "Capital Nova | SEBI Registered Research Analyst",
    brandPart1: "CAPITAL",
    brandPart2: "NOVA",
    logoUrl: "",
    sebiReg: "INH000009427",
    baslNo: "1155",
    bseEnlistment: "5543",
    headerCtaText: "Pay / Activate",
    headerCtaLink: "/payment",
    tickerLabel: "NSE/BSE LIVE",
    tickerItems: [
      { symbol: "NIFTY 50", value: "24,852.15", change: "+118.40", pct: "+0.48%", up: true },
      { symbol: "BANK NIFTY", value: "53,190.80", change: "+384.20", pct: "+0.73%", up: true },
      { symbol: "SENSEX", value: "81,560.40", change: "+320.10", pct: "+0.39%", up: true },
      { symbol: "FIN NIFTY", value: "24,120.55", change: "+142.10", pct: "+0.59%", up: true },
      { symbol: "MIDCP NIFTY", value: "13,240.90", change: "+108.30", pct: "+0.82%", up: true },
      { symbol: "INDIA VIX", value: "12.18", change: "-0.42", pct: "-3.33%", up: false },
      { symbol: "RELIANCE", value: "1,284.50", change: "+14.20", pct: "+1.12%", up: true },
      { symbol: "HDFCBANK", value: "1,745.00", change: "+18.80", pct: "+1.09%", up: true },
      { symbol: "INFY", value: "1,890.30", change: "-8.40", pct: "-0.44%", up: false },
    ],
    phonePrimary: "+91 90986 93674",
    phoneSecondary: "+91 98272 16004",
    whatsappNumber: "919098693674",
    whatsappTooltip: "WhatsApp Research Desk",
    whatsappMessage: "Hello Capital Nova Desk! I want to inquire about research services.",
    email: "support@capitalnova.com",
    address: "A-172 Kanak Avenue Colony, Lasudiya Mori, Indore (M.P.) 452010",
    deskHours: "Mon - Fri: 9:00 AM – 6:00 PM IST",
    responseTime: "Avg Response < 15m",
    twitterUrl: "#",
    linkedinUrl: "#",
    youtubeUrl: "#",
    telegramUrl: "#",
    footerDescription:
      "Empowering Indian retail market participants with institutional-grade quantitative research, disciplined risk management parameters, and transparent research execution.",
    footerBadgeLabel: "SEBI Registered Research Analyst",
    footerDisclosure:
      "Investment in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI, membership of BASL and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors. The securities quoted are for illustration only and are not recommendatory. Capital Nova does not manage client funds or offer guaranteed return schemes.",
    copyrightText: "Capital Nova. All Rights Reserved.",
    popupEnabled: true,
    popupBadge: "SEBI Reg. Research Analyst Desk",
    popupTitle: "Connect With Research Desk",
    popupSubtitle: "Speak directly with an accredited research strategist.",
    popupButtonText: "Connect With Research Desk",
    popupFooterNote: "SEBI Registered RA · INH000009427",
  },

  hero: {
    badgeText: "Trusted by Disciplined Market Participants",
    headlineStart: "Precision Market",
    headlineHighlight: "Transparent",
    headlineEnd: "Research Intelligence.",
    subtitle:
      "Replace emotional trading and guesswork with institutional-grade risk parameters, structured index analytics, and SEBI-regulated execution frameworks.",
    sebiBadgeLabel: "SEBI",
    sebiBadgeText: "Registered Research Analyst • INH000009427",
    rating: "4.9",
    ratingNote: "10+ Yrs Experience • BASL Enrolment #1155",
    primaryCtaText: "Explore Research Desk",
    primaryCtaLink: "/services",
    secondaryCtaText: "Verify SEBI Filing",
    secondaryCtaLink: "/investor",
    trustBadges: ["1:2 to 1:3+ R:R", "Zero Profit Sharing", "Official SMS Dispatch"],
    terminalTitle: "Live Research Radar",
    terminalBadge: "1:2.5+ R:R",
    terminalCtaText: "Explore Research Desks",
    terminalCtaLink: "/services",
    terminalFooterText: "SEBI Registered RA · INH000009427",
    heroBgImage: "",
    strategies: [
      {
        key: "index",
        label: "Index Options",
        type: "INDEX DERIVATIVES",
        instrument: "BANKNIFTY 52200 CE",
        category: "Intraday Momentum • VWAP Break",
        entry: "₹345 - ₹352",
        stopLoss: "₹295",
        target1: "₹440",
        target2: "₹530",
        riskReward: "1:2.5 R:R",
        confluence: 94,
        status: "TARGET 1 ACHIEVED (+27.5%)",
        indicators: ["VWAP Breakout", "+14.2% OI Buildup", "Block Sweep"],
        gain: "+₹4,250 / Lot",
        sparkline: "M 0 28 L 16 25 L 30 27 L 48 18 L 62 20 L 82 9 L 100 3",
      },
      {
        key: "equity",
        label: "Equity Cash",
        type: "EQUITY CASH & SWING",
        instrument: "BHARTIARTL (NSE)",
        category: "Positional Swing • 3-5 Days",
        entry: "₹1,620 - ₹1,630",
        stopLoss: "₹1,580",
        target1: "₹1,710",
        target2: "₹1,780",
        riskReward: "1:2.8 R:R",
        confluence: 91,
        status: "ACCUMULATION ZONE ACTIVE",
        indicators: ["20 EMA Support", "Sector Alpha", "Volume Spike"],
        gain: "+9.2% Expected",
        sparkline: "M 0 26 L 20 22 L 38 24 L 56 15 L 74 12 L 88 7 L 100 2",
      },
      {
        key: "stock_opt",
        label: "Stock Options",
        type: "STOCK DERIVATIVES",
        instrument: "RELIANCE 1300 CE",
        category: "Expiry Breakout • High Beta",
        entry: "₹28.5 - ₹29.5",
        stopLoss: "₹21.0",
        target1: "₹42.0",
        target2: "₹55.0",
        riskReward: "1:2.3 R:R",
        confluence: 88,
        status: "MOMENTUM BREAKOUT LIVE",
        indicators: ["Range Break", "Call Unwinding", "Delivery Surge"],
        gain: "+45.8% Target",
        sparkline: "M 0 29 L 18 27 L 34 21 L 52 22 L 70 11 L 86 8 L 100 2",
      },
    ],
  },

  stats: {
    eyebrow: "Platform Highlights",
    note: "Quantitative Benchmarks & Regulatory Assurance",
    items: [
      { value: "10+ Yrs", label: "Market Analysis Track Record", subtext: "Systematic index & equity models" },
      { value: "100%", label: "SEBI Compliance Standard", subtext: "Registration INH000009427" },
      { value: "1 : 2.5+", label: "Target Risk-to-Reward Ratio", subtext: "Pre-defined entry & stop loss" },
      { value: "< 5 Sec", label: "Direct Signal Broadcast", subtext: "Official verified SMS dispatch" },
    ],
  },

  servicesSection: {
    eyebrow: "Research Desks & Analyst Modules",
    headingStart: "Institutional Research For",
    headingHighlight: "Every Market Horizon.",
    subtitle:
      "A complete institutional-grade toolkit — formatted specifically for Indian retail traders seeking disciplined risk management.",
    ctaBannerTitle: "Need a customized institutional research desk?",
    ctaBannerDesc: "Speak directly with our senior research analysts regarding your portfolio scope.",
    primaryBtnText: "View All Desks",
    primaryBtnLink: "/services",
    secondaryBtnText: "Schedule Call",
    secondaryBtnLink: "/contact",
    defaultServices: [
      {
        id: "index-options",
        title: "Index Options Precision",
        shortDesc:
          "High-probability intraday signals on NIFTY & BANK NIFTY based on institutional order flow, volume profiles, and Greek shifts.",
        risk: "High Alpha (Defined Risk)",
        horizon: "Intraday (Exit by 3:15 PM)",
        rr: "1:2.4 R:R",
        category: "options",
      },
      {
        id: "equity-cash",
        title: "Equity Cash & Delivery",
        shortDesc:
          "Calculated swing and positional research for fundamental wealth growth. No leverage risk, pure multi-day upside setups.",
        risk: "Controlled / Low-Moderate",
        horizon: "2 - 15 Trading Days",
        rr: "1:2.8 R:R",
        category: "cash",
      },
      {
        id: "stock-options",
        title: "Stock Options Momentum",
        shortDesc:
          "Directional breakouts in high-beta F&O stocks with strict stop-losses and targeted multi-target profit booking strategies.",
        risk: "Dynamic Alpha",
        horizon: "1 - 3 Days (Expiry Aligned)",
        rr: "1:2.5 R:R",
        category: "options",
      },
      {
        id: "index-futures",
        title: "Index & Stock Futures",
        shortDesc:
          "Momentum tracking for directional derivative traders looking to capitalize on aggressive trend days and institutional block sweeps.",
        risk: "High Conviction",
        horizon: "Intraday & Positional",
        rr: "1:2.2 R:R",
        category: "futures",
      },
    ],
  },

  riskCalculator: {
    badge: "Interactive Risk Management Engine",
    headingStart: "Calculate Your",
    headingHighlight: "Position Sizing",
    headingEnd: "& Expected R:R",
    subtitle:
      "Professional trading is not about predicting the market; it is strictly about controlling downside risk. Simulate your optimal capital allocation according to institutional risk models.",
    principleText:
      "Capital Nova strictly enforces a maximum risk boundary of 2-3% per trade to guarantee capital resilience during drawdown periods.",
    minCapital: 25000,
    maxCapital: 1000000,
    stepCapital: 25000,
    defaultCapital: 150000,
  },

  aboutHome: {
    eyebrow: "The Capital Nova Methodology",
    headingStart: "Bridging The Gap Between",
    headingHighlight: "Raw Market Data & Structured Action.",
    subtitle:
      "Capital Nova was founded on one uncompromised premise: retail investors fail because they treat trading like a casino. We transform trading into a disciplined, data-backed business operation.",
    matrixEyebrow: "Comparison Overview",
    matrixTitle: "Why 90% of Retailers Bleed Capital vs How We Operate",
    matrixBadge: "Capital Preservation First",
    comparisonRows: [
      {
        parameter: "Decision Process",
        retail: "Tips, Telegram rumors & emotional bias",
        firm: "Institutional order flow, OI analysis & VWAP confluence",
      },
      {
        parameter: "Risk Management",
        retail: "No stop loss / averaging losing positions",
        firm: "Strict hard stop loss with 1:2 to 1:3 target risk-to-reward",
      },
      {
        parameter: "Trade Frequency",
        retail: "Overtrading 8-15 times daily out of boredom",
        firm: "1-2 selective, high-probability setups per session",
      },
      {
        parameter: "Regulatory Standing",
        retail: "Unregistered finfluencers & telegram channels",
        firm: "SEBI Registered Research Analyst (INH000009427)",
      },
    ],
    dossierBadge: "SEBI Registration INH000009427",
    dossierTitle: "Capital Nova",
    dossierRole: "Head Research Analyst & Strategist",
    dossierDesc:
      "Operating with 10+ years of deep institutional domain expertise in Indian equities, derivatives, and algorithmic market profile analysis. We focus exclusively on risk-adjusted alpha generation.",
    dossierTags: [
      { title: "Zero Profit Share", sub: "Fixed Fee Research" },
      { title: "No Demat Access", sub: "You Hold 100% Control" },
      { title: "No Assured Return", sub: "100% SEBI Compliant" },
    ],
    dossierLinkText: "Read Full Firm Credentials",
    pillars: [
      {
        title: "Mathematical Risk Boundaries",
        desc: "Every setup comes with an immutable Stop-Loss. If market structure invalidates the thesis, we exit instantly with minimal capital attrition.",
      },
      {
        title: "Derivatives Order Flow",
        desc: "Tracking Smart Money through Open Interest accumulation, Option Greeks shifts, and Put-Call Ratio inflection points.",
      },
      {
        title: "Unconditional Transparency",
        desc: "Publicly accessible complaints log, transparent compliance audits, and direct adherence to SEBI Research Analyst guidelines.",
      },
    ],
  },

  trustSection: {
    eyebrow: "Statutory Regulatory Accreditation",
    headingStart: "SEBI Authorized &",
    headingHighlight: "Regulated Entity",
    subtitle:
      "Operating under strict statutory oversight by the Securities and Exchange Board of India (SEBI) and BSE Administration & Supervision Ltd (BASL).",
    certEyebrow: "Official Certification of Registration",
    certTitle: "CAPITAL NOVA",
    certDesc: "Registered Research Analyst under SEBI (Research Analysts) Regulations, 2014.",
    pillars: [
      { text: "No Profit Sharing", sub: "Strict Fee Structure" },
      { text: "No Demat Control", sub: "You Retain 100% Funds" },
      { text: "No Assured Returns", sub: "Pure Research Truth" },
      { text: "Official Direct SMS", sub: "Zero Telegram Tips" },
    ],
    verifyBtnText: "Verify on Official SEBI Portal",
    verifyBtnUrl: "https://www.sebi.gov.in",
  },

  testimonials: {
    eyebrow: "Client Experiences",
    headingStart: "What Our",
    headingHighlight: "Clients Say",
    ratingLabel: "4.9 / 5 Average Rating",
    items: [
      {
        name: "Arjun Mehta",
        role: "Portfolio Investor",
        badge: "Verified Client",
        img: "https://i.pravatar.cc/150?u=arjun",
        text: "The Index Option calls are incredibly precise. I've been following Capital Nova's research for 2 years, and the risk management is top-notch.",
        rating: 5,
      },
      {
        name: "Sneha Kapoor",
        role: "Day Trader",
        badge: "Index & Swing Desk",
        img: "https://i.pravatar.cc/150?u=sneha",
        text: "Capital Nova changed how I look at market trends. Their institutional-grade analysis is far superior to regular telegram tips.",
        rating: 5,
      },
      {
        name: "Rahul Verma",
        role: "Equity Trader",
        badge: "Cash Research",
        img: "https://i.pravatar.cc/150?u=rahul",
        text: "Highly transparent service. Unlike others, they are honest about stop-losses, and their risk-reward management is genuinely institutional-grade.",
        rating: 5,
      },
    ],
  },

  payment: {
    eyebrow: "Authorized Corporate Payment Gateway",
    headingStart: "Secure Activation For",
    headingHighlight: "Institutional Research Desks.",
    subtitle:
      "All subscription payments are strictly routed through verified SEBI-compliant corporate bank accounts. We do not accept cash or personal account transfers under any circumstance.",
    qrImageUrl: "/img/upi-qr.png",
    upiId: "capitalnova.ra@validhdfc",
    upiFooterText: "GPay • PhonePe • Paytm • BHIM Verified",
    accountName: "CAPITAL NOVA",
    accountNumber: "50200116853029",
    ifsc: "HDFC0006155",
    bankName: "HDFC Bank, Nipaniya Branch",
    bankBadge: "SEBI Designated Account",
    complianceNotice:
      "After completing the transfer, please share the transaction reference / UTR via WhatsApp or Email along with your PAN card details to instantly trigger KYC verification and research desk activation.",
    heroTitle: "Corporate Payment Gateway",
    heroSubtitle: "SEBI Designated Accounts",
    heroImage: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=2070&auto=format&fit=crop",
    supportHeadline: "Need Immediate Payment Assistance?",
    supportSubtitle:
      "If you need an official tax invoice, company GST details, or help with NEFT/RTGS verification, reach out to our desk.",
    supportNote: "Strict SEBI compliance: All payments credited exclusively to CAPITAL NOVA corporate account.",
  },

  contactHome: {
    eyebrow: "Client Research Desk",
    headingStart: "Connect With Our",
    headingHighlight: "Research Strategists.",
    subtitle:
      "Have questions regarding research scope, risk parameters, or registration compliance? Reach out directly to our dedicated research analysts.",
    statusTitle: "Research Desk Active",
    formTitle: "Send Formal Research Inquiry",
    formSubtitle: "Directly routed to SEBI-registered analysts with priority SLA.",
    submitBtnText: "Dispatch to Research Desk",
  },

  aboutPage: {
    heroTitle: "About Capital Nova",
    heroSubtitle: "SEBI Registered Financial Intelligence",
    heroImage: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=2000",
    eyebrow: "Who We Are",
    headingStart: "Bridging the divide between",
    headingHighlight: "complex institutional data & retail execution.",
    narrative:
      "Founded with an uncompromising mission to professionalize Indian retail trading, Capital Nova provides equity cash, index derivatives, and stock option research services. Our methodology is rooted in quantitative order flow, mathematical risk parameters, and disciplined execution.",
    stat1Value: "10+ Years",
    stat1Label: "Capital Market Research Experience",
    stat2Value: "100% Regulated",
    stat2Label: "SEBI Registration INH000009427",
    analystImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800",
    analystRole: "Lead Research Analyst",
    analystName: "Capital Nova",
    analystSub: "BASL Enrolment Member #1155",
    philosophyTitle: "The Capital Nova Trading Philosophy",
    philosophySubtitle: "Our operational compass that dictates every single market recommendation.",
    philosophyPoints: [
      { title: "Capital Protection First", desc: "Preserving trading equity always precedes profit generation." },
      { title: "Selective Confluence", desc: "Quality setups over quantity—we ruthlessly eliminate overtrading." },
      { title: "Discipline Over Bias", desc: "Quantitative rules beat human greed and fear across market cycles." },
      { title: "Calculated Consistency", desc: "Long-term edge is engineered through process, never speculative luck." },
    ],
    processTitle: "How We Generate Research Calls",
    processSubtitle: "A rigorous 4-stage filter ensures that only institutional-quality trade setups make it to your screen.",
    processSteps: [
      { num: "01", title: "Market Regime Analysis", desc: "Assessing macro trend, volatility index (India VIX), and market breadth." },
      { num: "02", title: "High-Confluence Filter", desc: "Evaluating Open Interest clusters, VWAP support, and institutional block sweeps." },
      { num: "03", title: "Risk Boundary Definition", desc: "Determining immutable Stop-Loss and calculating minimum 1:2.4 R:R target." },
      { num: "04", title: "Encrypted Broadcast", desc: "Direct real-time SMS dispatch with precise entry parameters and updates." },
    ],
  },

  servicesPage: {
    heroTitle: "Institutional Research Desks",
    heroSubtitle: "SEBI Regulated Research Analyst Modules",
    heroImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop",
    bannerEyebrow: "Curated Quantitative Models",
    bannerTitle: "Select a Desk Aligned With Your Capital & Risk Horizon",
    bannerCta: "Need Recommendation? Ask Desk",
  },

  contactPage: {
    heroTitle: "Contact Research Desk",
    heroSubtitle: "Direct Access to SEBI Registered Analysts",
    heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    eyebrow: "Research Support",
    headingStart: "Let's Discuss Your",
    headingHighlight: "Trading Objectives.",
    subtitle:
      "Whether you need assistance choosing between derivative and cash equity research or require compliance documentation, our team is at your disposal.",
    formTitle: "Send Direct Message",
    formSubtitle: "Receive priority callback from a registered research analyst.",
    submitBtnText: "Send Research Inquiry",
  },

  investorCharter: {
    heroTitle: "Investor Charter",
    heroSubtitle: "Your Rights & Our Responsibilities under SEBI Regulations",
    heroImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop",
    vision: "Invest with knowledge & safety.",
    mission:
      "Every investor should be able to invest in right investment products based on their needs, manage and monitor them to meet their goals, access reports and enjoy financial wellness.",
    businessSubtitle:
      "Core operations and obligations of the Research Analyst with respect to retail market participants.",
    businessItems: [
      "To publish research report based on the research activities of the RA.",
      "To provide an independent unbiased view on securities.",
      "To offer unbiased recommendations, disclosing financial interests in recommended securities.",
      "To provide research recommendations, based on analysis of publicly available information and observations.",
      "To conduct an audit annually.",
      "To ensure that all advertisements are in adherence to the Advertisement Code for Research Analysts.",
      "To maintain records of interactions with all clients including prospective clients.",
    ],
    onboardingItems: [
      "Sharing of terms and conditions of research services.",
      "Completing mandatory KYC of fee paying clients.",
    ],
    ethicsItems: [
      "Disclose all material information for informed decisions.",
      "Disclose extent of Artificial Intelligence tools used.",
      "Treat all clients with honesty, integrity & no discrimination.",
      "Maintain high data privacy rights and full confidentiality.",
    ],
    levels: [
      {
        badge: "Level 01",
        title: "Reach Out to RA",
        desc: "Approach the concerned Research Analyst directly. Grievances will be addressed immediately, or definitely within 21 days of receipt.",
      },
      {
        badge: "Level 02",
        title: "SCORES 2.0 or RAASB",
        desc: "If not satisfied, file a complaint on SEBI's SCORES 2.0 portal or directly email RAASB for structured regulatory intervention.",
      },
      {
        badge: "Level 03",
        title: "SMARTODR Platform",
        desc: "Opt to file the complaint on the SMARTODR platform for resolutions driven through transparent online conciliation or arbitration.",
      },
    ],
    rights: [
      "Right to Privacy and Confidentiality",
      "Right to Transparent Practices and Fair Treatment",
      "Right to Adequate Information and Continuing Disclosures",
      "Right to Fair & True Advertisements",
      "Right to Awareness about Service Parameters and Turnaround Times",
      "Right to be Heard and have Satisfactory Grievance Redressal",
      "Right to Exit from Financial products or services according to agreed terms",
      "Right to access services in a suitable manner even if differently abled",
    ],
    dos: [
      "Always deal with SEBI Registered Research Analysts.",
      "Pay Research Analysts through secure banking channels only.",
      "Clear all doubts before acting on recommendations.",
      "Inform SEBI about RAs offering assured returns.",
    ],
    donts: [
      "Do not provide funds for investment to the Research Analyst.",
      "Don't fall prey to luring advertisements or market rumors.",
      "Do not get attracted to limited period discounts or gifts.",
      "Do not share trading/bank login credentials or passwords.",
    ],
  },

  complaints: {
    heroTitle: "Complaints Data & Audit",
    heroSubtitle: "Data & Monthly Trends",
    heroImage: "",
    lastUpdated: "Last Updated: March 2026",
    footnote:
      "* Resolved includes complaints which are closed within the specified timeframes as per SEBI regulations. # Pending includes complaints which are currently under review.",
    summaryRows: [
      { from: "Directly from Investors", pending: "NIL", received: "NIL", resolved: "NIL", total: "NIL", over3: "NIL", avg: "NIL" },
      { from: "SEBI Scores", pending: "NIL", received: "NIL", resolved: "NIL", total: "NIL", over3: "NIL", avg: "NIL" },
      { from: "Other Sources (If Any)", pending: "NIL", received: "NIL", resolved: "NIL", total: "NIL", over3: "NIL", avg: "NIL" },
    ],
    monthlyRows: [
      { month: "Feb-2025", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
      { month: "Mar-2025", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
      { month: "Apr-2025", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
      { month: "May-2025", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
      { month: "Jun-2025", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
      { month: "Jul-2025", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
      { month: "Aug-2025", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
      { month: "Sep-2025", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
      { month: "Oct-2025", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
      { month: "Nov-2025", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
    ],
    yearlyRows: [
      { year: "2022-2023", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
      { year: "2023-2024", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
      { year: "2024-2025", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
      { year: "2025-2026", cf: "NIL", received: "NIL", resolved: "NIL", pending: "NIL" },
    ],
    auditRows: [
      { year: "FY 2023-24", status: "N/A", remarks: "N/A", pdfUrl: "" },
      { year: "FY 2024-25", status: "N/A", remarks: "N/A", pdfUrl: "" },
      { year: "FY 2025-26", status: "Done", remarks: "Download", pdfUrl: "/Audit Report 2025-26.pdf" },
    ],
  },

  kyc: {
    heroTitle: "Client KYC & Agreement Portal",
    heroSubtitle: "Mandatory Statutory Onboarding under SEBI Guidelines",
    heroImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop",
    formTitle: "Identity Verification Details",
    formSubtitle: "SEBI Mandated Due Diligence Form",
    securityNote: "256-Bit SSL Encrypted Statutory Transmission",
  },

  alerts: {
    heroTitle: "Fraud Prevention & Impersonation Alert",
    heroSubtitle: "Protecting Retail Investors Against Illegitimate Scammers",
    heroImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    noticeBadge: "Critical Security Notice",
    heading: "Be Aware of Impersonation Frauds",
    bodyParagraphs: [
      "It has been brought to our attention that some fraudulent individuals and unauthorized Telegram channels are misusing our SEBI Registration Number (INH000009427), including our brand identity, PAN cards, and forged certificates to deceive retail traders with promises of guaranteed returns.",
      "Please be informed that these malicious entities are in no way connected to Capital Nova. We do not operate tip channels or promise assured returns.",
    ],
    quote:
      "Capital Nova disclaims all liability for transactions carried out on unauthorized personal UPI accounts, crypto addresses, or third-party apps.",
    protectionSteps: [
      {
        title: "Official SMS Communication Only",
        description:
          "Our service delivery is strictly via official SMS only. Capital Nova does not use WhatsApp, Telegram, or any other social media platforms for research tips.",
      },
      {
        title: "Verify SEBI Credentials",
        description:
          "Always verify our SEBI Registration details (INH000009427) directly on the SEBI official website before subscribing to any research service.",
      },
      {
        title: "Authorized Corporate Accounts",
        description:
          "We never authorize any individual to collect payments in personal UPI or bank accounts. All transactions must be made only through our official company channels.",
      },
    ],
    reportTitle: "Report Suspicious Activity",
    reportDesc:
      "If someone contacts you on Telegram or WhatsApp claiming to be Capital Nova and asks for money in personal accounts or offers profit sharing, report it immediately:",
    verifyNote: "Verify SEBI RA Status on: sebi.gov.in (INH000009427)",
  },

  disclaimer: {
    heroTitle: "Legal & Regulatory Disclaimer",
    heroSubtitle: "Mandatory Statutory Disclosures under SEBI Regulations",
    heroImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop",
    entityName: "Capital Nova",
    registrationText: "We are registered as a Research Analyst Entity under SEBI (Research Analyst) Regulations, 2014.",
    bseText: "We are also enlisted with BSE under the",
    debarredText:
      "The entity or its associates have not been debarred/suspended by SEBI or any other regulatory authority for accessing or dealing in the securities market.",
    termsSummary:
      "Detailed conditions of research reports and recommendations are formally structured in our Terms of Service document.",
    disseminationParagraphs: [
      "The information on this platform is derived from technical and fundamental data believed to be reliable. However, we do not warrant its complete accuracy or future outcome.",
      "Research material does not constitute an offer to buy or sell securities. It should not form the basis of any legal contract.",
      "Market movements are inherently probabilistic. Past performance or simulated backtests do not guarantee future performance.",
    ],
    riskParagraphs: [
      "Trading in derivatives (Options & Futures) and equity cash involves substantial market risk, including the possibility of capital depletion.",
      "Clients are encouraged to execute positions strictly within their allocated risk capital and never over-leverage accounts.",
    ],
    liabilityNote: "Capital Nova bears zero liability for individual execution delays, slippages, or broker outages.",
  },

  terms: {
    heroTitle: "Terms & Conditions",
    heroSubtitle: "Operational Framework of Research Services Provided by Capital Nova",
    heroImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop",
    disciplinaryParagraphs: [
      "No penalties or directions have been issued by SEBI under the SEBI Act against the Research Analyst relating to research services provided by Capital Nova.",
      "There are no pending material litigations, legal proceedings, or disciplinary investigations initiated by any regulatory authority against Capital Nova or its employees.",
    ],
    associatesText: "Currently, Capital Nova has",
    associatesHighlight: "Zero Associates.",
    disclosures: [
      "Capital Nova may have financial interest or beneficial ownership in recommended securities (disclosed at time of research report).",
      "No actual or potential conflicts of interest with issuers of products/securities.",
      "No compensation received from subject companies in the past 12 months.",
      "No investment banking, merchant banking, or brokerage services provided to subject companies in the past year.",
      "Capital Nova analysts have not served as an officer, director, or employee of the subject company.",
      "Capital Nova has not been engaged in market making activity for the subject company.",
    ],
    importantTerms: [
      {
        title: "No Demat / Trade Execution",
        desc: "Capital Nova never executes trades on your behalf. Never share bank or broker credentials or OTPs with any individual.",
      },
      {
        title: "No Profit Sharing",
        desc: "We operate strictly on fixed upfront subscription fees. We do not engage in profit-sharing, percentage cut, or PMA models.",
      },
      {
        title: "Official SMS Broadcast",
        desc: "Research recommendations are delivered via registered SMS/app channels only. We never provide tips via Telegram or personal WhatsApp.",
      },
    ],
  },

  refund: {
    heroTitle: "Refund & Cancellation Policy",
    heroSubtitle: "SEBI Mandated Fair Treatment & Refund Framework",
    heroImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop",
    philosophyParagraphs: [
      "Capital Nova is committed to providing objective, data-backed research. However, clients must recognize that we do not offer assured returns or a 100% win-rate guarantee on any research calls.",
      "If for any reason you have concerns regarding strategy delivery, you may contact our compliance officer to discuss risk alignment and execution parameters.",
    ],
    conditionsDesc:
      "Before subscribing to any research service, clients must ensure that the research alert frequency, risk profile, and recommended capital parameters match their investment profile.",
    conditionsNote: "Terms mapped under SEBI (Research Analysts) Regulations, 2014.",
    suspensionDesc: "Capital Nova maintains active SEBI registration (INH000009427).",
    suspensionHighlight:
      "In case of suspension or cancellation of SEBI registration for over 60 days, subscription fees shall be refunded to clients on a strict pro-rata basis for the unexpired period.",
    advanceFeesParagraphs: [
      "Advance fees are accepted only up to statutory periods specified by SEBI circulars (capped at one quarter).",
      "In case of premature termination initiated by the firm or client due to regulatory cause, proportionate unexpired fees shall be processed within 15 working days.",
    ],
    checklistItems: [
      "Confirm research subscription duration and instrument segment.",
      "Review SEBI Investor Charter and Complaints redressal.",
      "Acknowledge that market investments carry risk.",
      "Complete mandatory KYC & Risk Profiling.",
    ],
  },

  aml: {
    heroTitle: "Anti-Money Laundering (AML) Policy",
    heroSubtitle: "Frameworks and Verification Standards Aligned with PMLA, 2002",
    heroImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    frameworkParagraphs: [
      "Capital Nova adheres strictly to the Prevention of Money Laundering Act, 2002 (PMLA) and the rules and regulations issued by SEBI from time to time.",
      "Our internal policies and procedures are designed to prevent money laundering and terrorist financing, ensuring full compliance with regulatory norms.",
    ],
    cddDesc:
      "Before onboarding any client, we collect verifiable identity documents (PAN and Aadhaar) to ensure customer due diligence (CDD).",
    cddNote: "Mandatory KYC Verification for all fee-paying participants.",
    monitoringText:
      "All subscription payments must originate from verified bank accounts registered in the name of the client.",
    monitoringWarning:
      "Third-party payments or cash deposits are strictly prohibited and immediately flagged for audit.",
    retentionText:
      "Client onboarding records, KYC documents, and payment transaction logs are retained securely for a minimum period of 5 years as prescribed under SEBI guidelines.",
  },

  privacy: {
    heroTitle: "Privacy Policy",
    heroSubtitle: "Confidentiality & Information Security Standards",
    heroImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop",
    commitmentParagraphs: [
      "At Capital Nova, your personal information, mobile numbers, and transaction records are held in strict confidence. We never sell, lease, or monetize your contact details with external marketers, brokerages, or call centers.",
      "Information collected during subscription is solely utilized for regulatory KYC verification, delivery of research reports via official SMS, and compliance auditing.",
    ],
    securityTitle: "256-Bit SSL Protection",
    securityDesc:
      "All transactions and inquiries submitted through our platform are transmitted over high-grade SSL/TLS encrypted connections.",
    securityNote: "Compliant with IT Act, 2000 and SEBI Cybersecurity Guidelines.",
  },
};

export const SITE_CONTENT_KEYS = Object.keys(DEFAULT_SITE_CONTENT);
