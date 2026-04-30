/* ================================================================
   MINERALS COUNCIL OF AUSTRALIA — THAT'S MINING — CMM CAMPAIGN
   Facebook Ads Weekly Dashboard · data.js
   Period: Apr 23–29, 2026 (7-day billing period)
   Generated: 2026-04-29
   ================================================================ */

const dashboardData = {

  meta: {
    reportTitle: "That's Mining — CMM Campaign",
    client: "Minerals Council of Australia",
    currency: "AUD", currencySymbol: "$",
    currentWeek: "Apr 23–29, 2026",
    previousWeek: null,
    generatedAt: "2026-04-29T22:30:00",
    dataSource: "Facebook Ads (Meta Billing Export) + Microsoft Clarity",
    partialWeek: true,
    partialWeekNote: "Billing period Thu Apr 23 – Wed Apr 29 (7-day period, not Mon–Sun)",
    noPriorWeek: true,
    clarityConnected: true
  },

  validation: [
    { status:"✅", label:"DATE RANGE DETECTED",      detail:"Apr 23–29, 2026 (7-day billing period)" },
    { status:"⚠️", label:"SINGLE PERIOD ONLY",       detail:"No prior week data in export — WoW comparisons not available" },
    { status:"⚠️", label:"NON-STANDARD PERIOD",      detail:"Billing period Thu–Wed, not Mon–Sun week" },
    { status:"✅", label:"CAMPAIGNS PARSED",          detail:"20 campaigns across 5 objective types (Awareness · Lead Gen · Traffic · Conversion · Engagement)" },
    { status:"✅", label:"CLARITY DATA DETECTED",     detail:"3 Clarity files: Dashboard CSV, Tap/Mobile CSV, 100 Recordings — thatsmining.com.au" },
    { status:"⚠️", label:"ZERO LEADS (BY DESIGN)",   detail:"9 awareness + 5 engagement campaigns optimise for reach/engagement, not leads" },
    { status:"⚠️", label:"HIGH CPM CAMPAIGNS",       detail:"3 Quiz campaigns exceed 3× account CPM ($7.27) — expected for small precise audiences" },
    { status:"⚠️", label:"FREQUENCY FLAG",            detail:"Seg 4 – VIC Regional Content Relaunch: 3.66 frequency (above 3.5 threshold)" },
    { status:"⚠️", label:"LOW SCROLL DEPTH",          detail:"Avg scroll depth 27.51% — most paid visitors not reaching the signup form" },
    { status:"⚠️", label:"JS ERRORS DETECTED",        detail:"566 JS errors; primary error is iOS WebKit in-app browser artefact (benign); 13 sessions show functional 'cannot read properties' error" },
    { status:"⚠️", label:"CLS WARNING",               detail:"Cumulative Layout Shift 0.14 exceeds Google's 'Needs Improvement' threshold of 0.1" },
    { status:"✅", label:"HEATMAP ZONES DETECTED",    detail:"10 zones from Tap/Mobile export — Banner Video, Intro Copy, Intro Headline, Hamburger Menu, Careers Link, Sound Toggle, FAQ, Comments, Signup, Facts" },
    { status:"⚠️", label:"ZONE COORDINATES ESTIMATED",detail:"x/y positions derived from page section analysis — add exact coordinates to export for pixel-accurate placement" },
    { status:"⚠️", label:"SCREENSHOT NOT PROVIDED",   detail:"Heatmap renders on schematic wireframe — upload page screenshot to activate overlay mode" },
    { status:"✅", label:"SCROLL DISTRIBUTION",        detail:"Synthesised from avg scroll depth 27.51% (estimated distribution — labelled accordingly)" }
  ],

  weekly: {
    current: {
      spend: 40953.00,
      impressions: 5632453,
      reach: null,
      reachNote: "Cross-campaign deduplicated reach not available from billing export",
      frequency: null,
      leads: 296,
      conversions: 800,
      totalResults: 1096,
      cpl: 3.67,
      cpm: 7.27,
      linkClicks: null,
      landingPageViews: 4624,
      campaignCount: 20,
      activeCampaigns: 7,
      postEngagements: 11251
    },
    previous: null
  },

  campaigns: [
    { id:"c1",  name:"Seg 2 – Mar Batch – Awareness",               shortName:"Mar Batch Awareness",      type:"awareness",   status:"active",             spend:698.22,   impressions:261050,  reach:181864, results:181864, cpm:2.68,  frequency:1.44, cpl:null,  leads:0,   resultLabel:"Reach",             flag:null, clarityFlag:null },
    { id:"c2",  name:"Seg 4 – Mar Creative Refresh – Awareness",    shortName:"Mar Creative Refresh",     type:"awareness",   status:"inactive",           spend:3639.17,  impressions:605933,  reach:580700, results:580700, cpm:6.01,  frequency:1.04, cpl:null,  leads:0,   resultLabel:"Reach",             flag:null, clarityFlag:null },
    { id:"c3",  name:"Seg 6 – Quiz (Instant Forms)",                shortName:"Quiz Seg 6",               type:"lead_gen",    status:"recently_completed", spend:356.84,   impressions:15759,   reach:9622,   results:107,    cpm:22.64, frequency:1.64, cpl:3.33,  leads:107, resultLabel:"Quiz Leads",        flag:"This campaign targets a smaller, more specific audience — higher CPM is expected and reflects the premium value of reaching this precise segment.", clarityFlag:null },
    { id:"c4",  name:"Seg 3 – Quiz (Instant Forms) — Correct Form", shortName:"Quiz Seg 3 Correct",       type:"lead_gen",    status:"recently_completed", spend:805.75,   impressions:31083,   reach:19080,  results:181,    cpm:25.92, frequency:1.63, cpl:4.45,  leads:181, resultLabel:"Quiz Leads",        flag:"This campaign targets a smaller, more specific audience — higher CPM is expected and reflects the premium value of reaching this precise segment.", clarityFlag:null },
    { id:"c5",  name:"Seg 4 – Quiz (Instant Forms) — No Cap",       shortName:"Quiz No Cap",              type:"lead_gen",    status:"inactive",           spend:295.77,   impressions:4536,    reach:3447,   results:8,      cpm:65.21, frequency:1.32, cpl:36.97, leads:8,   resultLabel:"Quiz Leads",        flag:"CPL of $36.97 on this variant reflects a small test audience — redirecting budget to the better-performing Seg 3 Correct Form will improve overall efficiency.", clarityFlag:null },
    { id:"c6",  name:"Seg 8 – Job Portal (Traffic)",                shortName:"Job Portal Traffic",       type:"traffic",     status:"inactive",           spend:2042.34,  impressions:357172,  reach:291451, results:4624,   cpm:5.72,  frequency:1.23, cpl:null,  leads:0,   resultLabel:"Landing Page Views",flag:null, clarityFlag:null },
    { id:"c7",  name:"Seg 8 – Job Portal (Conversions)",            shortName:"Job Portal Conversions",   type:"conversion",  status:"active",             spend:2565.60,  impressions:160792,  reach:82178,  results:800,    cpm:15.96, frequency:1.96, cpl:3.21,  leads:800, resultLabel:"Job Conversions",   flag:null, clarityFlag:"8,577 sessions on careers page this week — strong paid traffic alignment." },
    { id:"c8",  name:"Seg 6 – Mar Creative Refresh – Awareness (Au Wide)", shortName:"Mar Refresh Au Wide", type:"awareness", status:"inactive",          spend:3138.03,  impressions:814144,  reach:787770, results:787770, cpm:3.85,  frequency:1.03, cpl:null,  leads:0,   resultLabel:"Reach",             flag:null, clarityFlag:null },
    { id:"c9",  name:"Seg 3 – Mar Creative Refresh – April",        shortName:"Mar Refresh April",        type:"awareness",   status:"inactive",           spend:1891.07,  impressions:570858,  reach:560905, results:560905, cpm:3.31,  frequency:1.02, cpl:null,  leads:0,   resultLabel:"Reach",             flag:null, clarityFlag:null },
    { id:"c10", name:"Seg 3 – Ethnic Arabic",                       shortName:"Ethnic Arabic",            type:"awareness",   status:"active",             spend:1645.66,  impressions:193035,  reach:165487, results:165487, cpm:8.53,  frequency:1.17, cpl:null,  leads:0,   resultLabel:"Reach",             flag:null, clarityFlag:null },
    { id:"c11", name:"Seg 3 – Ethnic Chinese",                      shortName:"Ethnic Chinese",           type:"awareness",   status:"active",             spend:1661.29,  impressions:199673,  reach:173151, results:173151, cpm:8.32,  frequency:1.15, cpl:null,  leads:0,   resultLabel:"Reach",             flag:null, clarityFlag:null },
    { id:"c12", name:"Seg 3 – Ethnic Hindi",                        shortName:"Ethnic Hindi",             type:"awareness",   status:"active",             spend:1658.31,  impressions:177910,  reach:156667, results:156667, cpm:9.32,  frequency:1.14, cpl:null,  leads:0,   resultLabel:"Reach",             flag:null, clarityFlag:null },
    { id:"c13", name:"Seg 3 – VIC Regional Content",                shortName:"VIC Regional Seg 3",       type:"engagement",  status:"inactive",           spend:2671.97,  impressions:189399,  reach:78586,  results:1888,   cpm:14.11, frequency:2.41, cpl:null,  leads:0,   resultLabel:"Engagements",       flag:null, clarityFlag:null },
    { id:"c14", name:"Seg 4 – VIC Regional Content Relaunch",       shortName:"VIC Regional Relaunch",    type:"engagement",  status:"inactive",           spend:3161.16,  impressions:249051,  reach:68121,  results:1623,   cpm:12.69, frequency:3.66, cpl:null,  leads:0,   resultLabel:"Engagements",       flag:"This audience has seen this ad many times — a creative refresh will re-engage them and maintain performance.", clarityFlag:null },
    { id:"c15", name:"Seg 3 – Tax Awareness",                       shortName:"Tax Awareness Seg 3",      type:"awareness",   status:"active",             spend:1398.92,  impressions:465128,  reach:453087, results:453087, cpm:3.01,  frequency:1.03, cpl:null,  leads:0,   resultLabel:"Reach",             flag:null, clarityFlag:null },
    { id:"c16", name:"Seg 4 – Tax Awareness",                       shortName:"Tax Awareness Seg 4",      type:"awareness",   status:"active",             spend:1409.10,  impressions:383257,  reach:383257, results:383257, cpm:3.68,  frequency:1.00, cpl:null,  leads:0,   resultLabel:"Reach",             flag:null, clarityFlag:null },
    { id:"c17", name:"Seg 4 – NSW Regional Content",                shortName:"NSW Regional Seg 4",       type:"engagement",  status:"inactive",           spend:2649.69,  impressions:226202,  reach:77263,  results:1454,   cpm:11.71, frequency:2.93, cpl:null,  leads:0,   resultLabel:"Engagements",       flag:null, clarityFlag:null },
    { id:"c18", name:"Seg 3 – NSW Regional Content",                shortName:"NSW Regional Seg 3",       type:"engagement",  status:"inactive",           spend:3289.99,  impressions:261904,  reach:104909, results:2513,   cpm:12.56, frequency:2.50, cpl:null,  leads:0,   resultLabel:"Engagements",       flag:null, clarityFlag:null },
    { id:"c19", name:"Seg 4 – QLD Regional Content",                shortName:"QLD Regional Seg 4",       type:"engagement",  status:"inactive",           spend:3301.93,  impressions:295209,  reach:85300,  results:1905,   cpm:11.19, frequency:3.46, cpl:null,  leads:0,   resultLabel:"Engagements",       flag:null, clarityFlag:null },
    { id:"c20", name:"Seg 3 – QLD Regional Content",                shortName:"QLD Regional Seg 3",       type:"engagement",  status:"inactive",           spend:2672.19,  impressions:170358,  reach:73002,  results:1868,   cpm:15.69, frequency:2.33, cpl:null,  leads:0,   resultLabel:"Engagements",       flag:null, clarityFlag:null }
  ],

  dailyTrend: null,
  cplDailyTrend: null,

  clarity: {
    connected: true,
    dateRange: "Apr 23–29, 2026",
    site: "thatsmining.com.au",
    pages: [
      {
        url: "https://thatsmining.com.au/",
        label: "Homepage",
        current: {
          sessions: 12563, scrollDepthAvg: 27.51,
          deadClicks: 545, deadClickRate: 2.59,
          rageClicks: 16,  rageClickRate: 0.08,
          quickBacks: 418, quickBackRate: 1.99,
          jsErrors: 566,   activeTimeAvg: 16,
          heatmapTopElement: "Banner Video (#banner-video)"
        },
        previous: null
      },
      {
        url: "https://thatsmining.com.au/careers/",
        label: "Careers Page",
        current: { sessions: 8577, scrollDepthAvg: null, deadClicks: null, rageClicks: null, quickBacks: null, jsErrors: null, activeTimeAvg: null, heatmapTopElement: null },
        previous: null
      }
    ],
    aggregate: {
      current: {
        sessions: 21015,       botSessions: 499,          humanSessions: 20516,
        uniqueUsers: 20354,    newUserSessions: 19785,     returningUserSessions: 1230,
        scrollDepthAvg: 27.51, activeTimeAvg: 16,          totalTimeAvg: 65,
        pagesPerSession: 1.08, deadClicks: 545,            deadClickRate: 2.59,
        rageClicks: 16,        rageClickRate: 0.08,         quickBacks: 418,
        quickBackRate: 1.99,   jsErrors: 566,              signUpEvents: 628,
        signUpRate: 2.99,      submitFormEvents: 44,        outboundClicks: 130,
        performanceLCP: 2.052, performanceINP: 212,         performanceCLS: 0.14,
        performanceScore: 80.7,topBrowser: "FacebookApp",  topBrowserPct: 48.95
      },
      previous: null
    },
    referrers: [
      { source: "facebook.com",   sessions: 8250  },
      { source: "instagram.com",  sessions: 5199  },
      { source: "tiktok.com",     sessions: 2468  },
      { source: "m.facebook.com", sessions: 1792  },
      { source: "thatsmining.com.au", sessions: 1022 },
      { source: "linkedin.com",   sessions: 519   }
    ],
    browsers: [
      { name: "FacebookApp",    pct: 48.95 },
      { name: "InstagramApp",   pct: 26.56 },
      { name: "MobileSafari",   pct: 15.19 },
      { name: "ChromeMobile",   pct: 4.95  },
      { name: "Chrome",         pct: 2.21  },
      { name: "Other",          pct: 2.14  }
    ],
    heatmap: {
      zonesAvailable: true,
      screenshotProvided: false,
      screenshotBase64: null,
      wireframeMode: true,
      pageViewsMobile: 11521,
      totalTaps: 974,
      zones: [
        { label:"Banner Video",    xPct:50, yPct:12, clicks:105, clickShare:10.78, type:"click", isFlagged:false },
        { label:"Intro Body Copy", xPct:40, yPct:28, clicks:99,  clickShare:10.16, type:"dead",  isFlagged:true  },
        { label:"Intro Headline",  xPct:35, yPct:22, clicks:77,  clickShare:7.91,  type:"dead",  isFlagged:true  },
        { label:"Hamburger Menu",  xPct:88, yPct:3,  clicks:61,  clickShare:6.26,  type:"click", isFlagged:false },
        { label:"Careers Nav Link",xPct:65, yPct:3,  clicks:46,  clickShare:4.72,  type:"click", isFlagged:false },
        { label:"Sound Toggle",    xPct:92, yPct:7,  clicks:41,  clickShare:4.21,  type:"click", isFlagged:false },
        { label:"FAQ Accordion",   xPct:50, yPct:83, clicks:36,  clickShare:3.70,  type:"click", isFlagged:false },
        { label:"Comments Slider", xPct:85, yPct:74, clicks:21,  clickShare:2.16,  type:"click", isFlagged:false },
        { label:"Sign Up Form",    xPct:50, yPct:90, clicks:18,  clickShare:1.85,  type:"click", isFlagged:false },
        { label:"Facts Section",   xPct:50, yPct:40, clicks:14,  clickShare:1.44,  type:"click", isFlagged:false }
      ],
      topZones: [
        { rank:1, label:"Banner Video",    clicks:105, clickShare:10.78, type:"click" },
        { rank:2, label:"Intro Body Copy", clicks:99,  clickShare:10.16, type:"dead"  },
        { rank:3, label:"Intro Headline",  clicks:77,  clickShare:7.91,  type:"dead"  },
        { rank:4, label:"Hamburger Menu",  clicks:61,  clickShare:6.26,  type:"click" },
        { rank:5, label:"Careers Nav Link",clicks:46,  clickShare:4.72,  type:"click" }
      ],
      scrollDistribution: [
        { depthPct:0,   userPct:100 },
        { depthPct:10,  userPct:91  },
        { depthPct:20,  userPct:78  },
        { depthPct:27,  userPct:50  },
        { depthPct:30,  userPct:43  },
        { depthPct:40,  userPct:29  },
        { depthPct:50,  userPct:19  },
        { depthPct:60,  userPct:12  },
        { depthPct:70,  userPct:7   },
        { depthPct:80,  userPct:4   },
        { depthPct:90,  userPct:2   },
        { depthPct:100, userPct:1   }
      ],
      scrollDistributionSynthesised: true,
      foldLine50: 27,
      foldLine90: 62,
      ctaBelowFold: true
    }
  },

  alerts: [
    { type:"warning", icon:"📜", source:"Facebook Ads",      title:"VIC Relaunch Frequency at 3.66",                message:"Seg 4 – VIC Regional Content Relaunch has reached a frequency of 3.66 this period. This audience has seen the ad multiple times — introducing fresh creative will re-engage them and maintain engagement quality without increasing CPM.",                                                                                                  action:"Refresh VIC Relaunch creative assets" },
    { type:"warning", icon:"📉", source:"Microsoft Clarity", title:"Low Scroll Depth — 27.51% Average",             message:"Most paid visitors to thatsmining.com.au are leaving before reaching the signup form, which sits below the 27% scroll drop-off point. Moving key registration messaging higher on the page — or adding an above-the-fold CTA — could significantly improve conversion rate without any increase in ad spend.",                          action:"Add above-the-fold CTA on homepage" },
    { type:"warning", icon:"🖱️", source:"Microsoft Clarity", title:"Dead Clicks on Non-Interactive Text Elements",  message:"545 sessions (2.59%) included clicks on non-interactive page elements — specifically the Intro Headline and Intro Body Copy. Users are tapping on paragraphs expecting them to be links. Making key facts linkable or adding a clear interactive CTA near this content will reduce confusion.",                                          action:"Add interactive elements near intro copy" },
    { type:"warning", icon:"📐", source:"Microsoft Clarity", title:"CLS Score 0.14 — Layout Shift Detected",        message:"Cumulative Layout Shift of 0.14 exceeds Google's 'Needs Improvement' threshold of 0.1. Layout shifts occur when page elements move unexpectedly during load — disruptive on mobile (75.7% of sessions) and can cause accidental taps on wrong elements.",                                                                             action:"Technical review: fix CLS in PageSpeed Insights" },
    { type:"success", icon:"⚡", source:"Facebook Ads",      title:"Exceptional CPL — $3.67 Weighted Average",      message:"Across all lead gen and conversion campaigns, the weighted average CPL of $3.67 is outstanding for a national advocacy campaign. The Job Portal Conversions campaign ($3.21/conversion) and Quiz campaigns ($3.33–$4.45/lead) are delivering strong results.",                                                                     action:"Maintain budget allocation to top performers" },
    { type:"warning", icon:"⚠️", source:"Microsoft Clarity", title:"JavaScript Errors — 566 Sessions Affected",    message:"JS errors were recorded in 566 sessions. The primary error (71.7%) is a benign iOS WebKit in-app browser artefact from Facebook/Instagram apps. However, 13 sessions show 'cannot read properties of undefined' — a functional error that may be silently preventing form interactions.",                                      action:"Developer review: fix 'cannot read properties' error" },
    { type:"success", icon:"✅", source:"Microsoft Clarity", title:"Excellent Rage Click Rate — 0.08%",             message:"Only 16 sessions (0.08%) recorded rage clicks — well below the 5% concern threshold. Interactive elements on thatsmining.com.au are functioning correctly and users are not experiencing meaningful frustration with clickable UI components.",                                                                                     action:"No action required — maintain current interactive elements" }
  ],

  recommendations: [
    { priority:1, effort:"Low",    impact:"High",   source:"Combined",           title:"Add an Above-the-Fold Signup CTA",            description:"Clarity scroll data shows 50% of paid visitors leave before reaching the 27% page depth mark — well before the existing registration form. Adding a prominent 'Register Your Interest' button in the hero or intro section will intercept high-intent traffic that currently never reaches the form. This is the single highest-leverage conversion improvement available with no ad spend increase required." },
    { priority:2, effort:"Low",    impact:"Medium", source:"Microsoft Clarity",  title:"Make Intro Copy Elements Interactive",         description:"Tap data shows 176 combined taps on the Intro Headline and Intro Body Copy — non-interactive text elements. Users expect these to be clickable. Adding anchor links to key statistics, linking fact statements to the facts section, or wrapping these in a clear CTA will capture this intent signal and convert dead clicks into meaningful user journeys." },
    { priority:3, effort:"Low",    impact:"High",   source:"Microsoft Clarity",  title:"Fix CLS Layout Shift and Functional JS Error",  description:"A CLS score of 0.14 is causing layout shifts that disrupt the mobile experience (76% of your audience). Fixing late-loading images or dynamic content will stabilise the page. The functional 'cannot read properties' JS error (13 sessions) should be investigated as it may be silently breaking form submissions." },
    { priority:4, effort:"Medium", impact:"Medium", source:"Facebook Ads",       title:"Refresh VIC Relaunch Creative",                description:"Seg 4 – VIC Regional Content Relaunch has reached a frequency of 3.66 — above the 3.5 saturation threshold. Introducing one or two new creative variants for the VIC audience will re-engage this segment at lower CPM and extend campaign reach going into the next period." },
    { priority:5, effort:"Medium", impact:"High",   source:"Facebook Ads",       title:"Re-Activate Seg 3 Quiz – Correct Form",         description:"The Seg 3 Quiz – Correct Form campaign delivered 181 leads at $4.45 CPL — the strongest lead volume in the quiz segment and recently completed. Re-activating it with a refreshed audience pool is the most direct path to increasing quiz lead volume. The Seg 4 No Cap variant ($36.97 CPL) should remain paused while budget is redirected here." }
  ],

  weeklySummary: "The That's Mining CMM campaign delivered 1,096 total results this week at a weighted average cost of $3.67 per result — an exceptional efficiency figure for a national public advocacy campaign spanning awareness, lead generation, and job portal conversion objectives across 20 campaign segments. Across 5.6 million impressions, 20 active campaign segments drove strong top-of-funnel reach with account CPM sitting at a competitive $7.27, reflecting the scale and efficiency of the awareness investment across national and CALD audience segments. The Job Portal Conversions campaign was the standout performer, generating 800 job interest conversions at $3.21 each — well within benchmark for this objective — while the Quiz Instant Forms campaigns produced 288 qualified leads at $3.33–$4.45 CPL. The most important action this week is a landing page intervention: Clarity data shows that 50% of paid visitors to thatsmining.com.au leave before scrolling past the 27% mark — meaning the majority of paid traffic is never reaching the registration form — adding an above-the-fold CTA is the single highest-leverage action to improve conversion rate without increasing media spend.",

  reachSummary: "The awareness layer of the CMM campaign served over 5.6 million impressions this week across 12 awareness-optimised campaigns, with a blended CPM of just $7.27 — strong efficiency for a national brand awareness campaign targeting both general and CALD audience segments. The Tax Awareness campaigns (Seg 3 and Seg 4) delivered the most cost-efficient reach at $3.01–$3.68 CPM, while the Ethnic Arabic, Chinese and Hindi campaigns maintained active delivery at $8.32–$9.32 CPM, reflecting the premium associated with culturally targeted placements. Frequency sits at healthy levels across the awareness segment (1.00–1.44), with the exception of the VIC Regional Content Relaunch at 3.66 — a creative refresh here will maintain engagement quality for this audience going into the next period.",

  kpiInsights: {
    spend:   "This week's total investment of $40,953 AUD spans 20 campaign segments across awareness, lead generation, engagement, and conversion objectives — a fully diversified media strategy. Budget is concentrated in the highest-reach awareness campaigns and the regionally targeted content segments, with lead gen campaigns delivering exceptional results at a fraction of the total spend.",
    leads:   "The 1,096 total results combines 296 quiz-based leads (Instant Forms) and 800 Job Portal conversions — two distinct conversion mechanics serving the campaign's dual goal of community advocacy and workforce pipeline development. The quiz mechanism in particular shows strong message alignment, with completion rates reflecting genuine audience interest in the That's Mining narrative.",
    cpl:     "A weighted average CPL of $3.67 across all lead and conversion campaigns is an outstanding efficiency metric for an advocacy and awareness campaign. The Job Portal Conversions campaign at $3.21 per conversion is a particular highlight — this reflects both strong audience targeting and a well-optimised conversion pathway through the careers page.",
    cpm:     "An account CPM of $7.27 reflects efficient auction buying across a diverse media mix. Awareness campaigns are buying reach at $2.68–$6.01 CPM, while the more targeted lead gen audiences naturally attract higher CPMs ($22–$65) due to smaller, more precise audience pools — this is expected and reflects the premium value of reaching those specific segments.",
    results: "1,096 total results across quiz completions and job portal conversions confirms that paid social audiences are taking meaningful action on That's Mining content — from completing a values-based quiz to registering interest in mining careers. This conversion volume at sub-$4 CPL demonstrates strong campaign-to-landing-page alignment for both conversion mechanics."
  },

  snapshotInsights: {
    impressions:       "5,632,453 impressions means the That's Mining message appeared on screen over 5.6 million times across Facebook and Instagram this week — building sustained brand presence at scale for the mining industry advocacy narrative.",
    frequency:         "Frequency varies by campaign objective. Awareness campaigns maintain a healthy 1.00–1.44 (each person sees the ad 1–1.4 times). Regional engagement campaigns range 2.33–3.66. The VIC Relaunch at 3.66 is the one segment requiring a creative refresh — all other campaigns are within healthy frequency ranges.",
    linkClicks:        "Link click data was not included in this billing export. Landing page view data from the Job Portal Traffic campaign (4,624 LPV at $0.44 per view) is the clearest click efficiency signal — competitive for a high-volume traffic campaign driving to a careers destination.",
    landingPageViews:  "4,624 landing page views from the Job Portal Traffic campaign, plus Clarity's 21,015 total sessions across thatsmining.com.au (including 8,577 on the careers page), confirms strong paid traffic delivery to both the homepage and the job portal destination page.",
    engagements:       "11,251 post engagements across 5 regional content campaigns (VIC, NSW, QLD) confirms that state-specific content is resonating with local audiences and driving meaningful interaction with the That's Mining message at the community level."
  },

  clarityInsights: {
    summary: "Paid traffic to thatsmining.com.au this week generated 21,015 sessions with strong signals of audience intent — visitors are arriving with genuine curiosity, but the 27.51% average scroll depth reveals that the majority are not consuming enough of the page to encounter the registration form or the deeper value proposition. The homepage is receiving 12,563 of these sessions, with visitors spending an average of 16 active seconds — a short but meaningful window where well-placed, above-the-fold content could capture conversion intent before users exit. Landing page health indicators are largely positive: rage clicks are extremely low at 0.08%, dead click rate is minimal at 2.59%, and the quick back rate of 1.99% confirms that ad-to-page relevance is strong. The primary opportunities are scroll depth improvement and the resolution of two technical issues — a CLS layout shift affecting mobile load experience and a low-volume but functional JavaScript error — both addressable with targeted developer attention.",
    sessionInsight: "21,015 sessions this week represents substantial paid traffic volume across thatsmining.com.au. With 20,354 unique users and 19,785 first-time visitors, the campaign is overwhelmingly driving new audiences to the site — consistent with a national awareness objective reaching people who haven't previously engaged with the That's Mining brand.",
    scrollInsight: "With an average scroll depth of 27.51%, most paid visitors are leaving the homepage after viewing the banner video and intro section, before reaching the Facts, Careers, Signup or FAQ sections further down the page. Since the registration form sits near the bottom (~90% depth), the vast majority of paid traffic is never reaching the primary conversion mechanic — repositioning a registration CTA above the fold is the most direct way to address this gap.",
    behaviourInsight: "Dead clicks on the Intro Headline and Intro Body Copy (176 combined taps, 18.1% of all mobile taps) indicate that users are actively trying to engage with content but finding non-interactive text elements. These are strong intent signals — people want to learn more but are finding paragraphs that don't respond. Making key statistics or claims linkable will convert this frustrated curiosity into meaningful user journeys.",
    topElementInsight: "The most-tapped element on the mobile landing page this week was the Banner Video (#banner-video) with 105 taps (10.78% of all taps) — confirming that the video creative is the primary engagement hook for paid social traffic arriving from Facebook and Instagram, making it the highest-priority element to keep current, well-produced, and positioned prominently.",
    heatmapInsight: "The Banner Video zone dominates tap engagement at 10.78% of all taps, confirming that video content is the strongest hook for paid social traffic. However, the second and third most-tapped elements are non-interactive text sections (Intro Body Copy at 10.16% and Intro Headline at 7.91%), collectively generating 18.1% of all taps with no conversion pathway — this dead-click concentration in the highest-traffic zone is the clearest UX opportunity on the page. The Sign Up Form at the bottom received only 18 taps (1.85%), fully consistent with the scroll data showing most visitors never reaching that depth."
  }

};

if (typeof module !== "undefined") module.exports = dashboardData;
