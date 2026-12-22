export const AGENT_TOOL_CATEGORIES = [
  'All',
  'Content & Social',
  'Lead Gen & Follow-Up',
  'CMAs & Planning',
  'Photo & Print',
]

export const AGENT_TOOLS = [
  {
    slug: 'ai-prompts',
    name: 'AI Prompt Builder',
    category: 'Content & Social',
    summary:
      'Build Fair-Housing-aware prompts across 14 real estate categories and launch directly into Gemini, ChatGPT, or Claude.',
    status: 'live',
    batch: 1,
  },
  {
    slug: 'image-enhancer',
    name: 'Image Enhancer',
    category: 'Photo & Print',
    summary:
      'Browser-based headshot & listing photo optimizer with lighting fixes, presets, crop/reframe, and MLS/social export sizes.',
    status: 'live',
    batch: 1,
  },
  {
    slug: 'testimonial-generator',
    name: 'Testimonial Graphic Generator',
    category: 'Photo & Print',
    summary:
      'Turn client reviews from Google or Zillow into branded KW social graphics (IG Post, Square, Story, FB) with QR & EHO options.',
    status: 'live',
    batch: 1,
  },
  {
    slug: 'listing-qr-code',
    name: 'Listing QR Code Generator',
    category: 'Photo & Print',
    summary:
      'Generate branded, print-ready PNG QR codes for yard signs, flyers, and open house sheets linked to any listing URL.',
    status: 'live',
    batch: 1,
  },
  {
    slug: 'review-request',
    name: 'Review Request Creator',
    category: 'Lead Gen & Follow-Up',
    summary:
      'Create multi-touch post-closing 5-star review sequences with QR codes and copy-ready KW Command SmartPlan exports.',
    status: 'live',
    batch: 1,
  },
  {
    slug: 'paid-ad-generator',
    name: 'Paid Ad Generator',
    category: 'Content & Social',
    summary:
      'Plug-and-play Meta/Facebook and Google ad copy library auto-filled with your listing, open house, or neighborhood details.',
    status: 'live',
    batch: 1,
  },
  {
    slug: 'smart-plan-creator',
    name: 'SmartPlan Creator',
    category: 'Lead Gen & Follow-Up',
    summary:
      'Build multi-touch KW Command follow-up sequences for buyers, sellers, FSBOs, relocation, investors, and luxury leads.',
    status: 'live',
    batch: 2,
  },
  {
    slug: 'farming-campaign',
    name: 'Farming Campaign Creator',
    category: 'Lead Gen & Follow-Up',
    summary:
      'Generate 11 geographic farming campaigns across postcards, letters, emails, social posts, and a 12-month drip calendar.',
    status: 'live',
    batch: 2,
  },
  {
    slug: 'cma-generator',
    name: 'CMA Generator',
    category: 'CMAs & Planning',
    summary:
      'Build Seller & Buyer CMAs with MLS CSV or portal copy-paste import, adjustments, Seller Net Sheet, and printable report.',
    status: 'live',
    batch: 2,
  },
  {
    slug: 'business-plan-builder',
    name: 'Business Plan Builder',
    category: 'CMAs & Planning',
    summary:
      '6-step annual GCI goal, activity, budget, hiring, monthly roadmap, and weekly accountability scorecard planner.',
    status: 'live',
    batch: 2,
  },
  {
    slug: 'local-content',
    name: 'Local Content Generator',
    category: 'Content & Social',
    summary:
      'Create hyper-local neighborhood spotlights, Top 5 lists, and hidden gems powered by free live OpenStreetMap local place lookup.',
    status: 'live',
    batch: 3,
  },
  {
    slug: 'real-estate-news',
    name: 'Real Estate News Content',
    category: 'Content & Social',
    summary:
      'Pull live industry & local real estate news plus mortgage rates and turn articles into branded social posts and email updates.',
    status: 'live',
    batch: 3,
  },
  {
    slug: 'monthly-social',
    name: 'Monthly Social Content',
    category: 'Content & Social',
    summary:
      'Ready-to-post monthly social media calendar auto-personalized with your city, brokerage, local coffee shop, and nonprofit.',
    status: 'live',
    batch: 3,
  },
  {
    slug: 'monthly-newsletter',
    name: 'Monthly Newsletter Editor',
    category: 'Content & Social',
    summary:
      'Customize monthly client newsletters with local area highlights, selectable feature topics, live inline editing, and HTML copy.',
    status: 'live',
    batch: 3,
  },
]

export const LEADERSHIP_TOOLS = [
  {
    slug: 'retention-graphics',
    name: 'Retention Graphics (Birthdays & Anniversaries)',
    category: 'Retention & Culture',
    summary:
      'Bulk-generate branded 1080×1080 or HD Birthday and Anniversary graphics for your office roster and download as a ZIP.',
    status: 'live',
    batch: 4,
  },
  {
    slug: 'sponsor-congratulations',
    name: 'Sponsor Thank-You Generator',
    category: 'Growth & Recruiting',
    summary:
      'Create branded Square/Story/Wide sponsor thank-you PNGs, formatted emails (Gmail/Outlook links), and social captions.',
    status: 'live',
    batch: 4,
  },
  {
    slug: 'recruiting-calculator',
    name: 'Recruiting Take-Home Calculator',
    category: 'Growth & Recruiting',
    summary:
      'Compare agent take-home pay at KWRP vs. Compass, REAL, RE/MAX, C21, and Coldwell Banker with customizable cap & fee inputs.',
    status: 'live',
    batch: 4,
  },
  {
    slug: 'profit-share',
    name: 'KW Profit Share & Wealth Building',
    category: 'Growth & Recruiting',
    summary:
      'Interactive Profit Share vs. Rev Share calculator, office track record view, and multilingual recruiting presentation page.',
    status: 'live',
    batch: 4,
  },
  {
    slug: 'open-house-hub',
    name: 'Open House Hub Manager',
    category: 'Office Operations',
    summary:
      'Weekly office open house board with map view, host sign-up coverage requests, calendar links, and Top Hosts leaderboard.',
    status: 'live',
    batch: 4,
  },
  {
    slug: 'career-night-kit',
    name: 'Career Night Kit Builder',
    category: 'Growth & Recruiting',
    summary:
      'Generate a complete Career Night bundle: Attendee Packet PDF, 16:9 PowerPoint deck, Print Pack PDF, RSVP page, and timeline.',
    status: 'live',
    batch: 4,
  },
]

export const RESOURCE_LINKS = [
  { label: 'FAQs & Office Codes', href: '/portal/faqs', group: 'KWRP Office', internal: true },
  { label: 'KWRP Forms Library (18)', href: '/portal/forms', group: 'KWRP Office', internal: true },
  { label: 'Just Getting Started', href: '/portal/getting-started', group: 'KWRP Office', internal: true },
  { label: 'Marketing, Logos & Rules', href: '/portal/marketing', group: 'KWRP Office', internal: true },
  { label: 'BULK Mail Program', href: '/portal/bulk-mail', group: 'KWRP Office', internal: true },
  { label: 'TREND TALK Market Reports', href: '/portal/trend-talk', group: 'KWRP Office', internal: true },
  { label: 'Conference Rooms', href: '/portal/conference-rooms', group: 'KWRP Office', internal: true },
  { label: 'Leadership Team & ALC', href: '/about', group: 'KWRP Office', internal: true },
  { label: 'Training Calendar', href: 'https://calendar.google.com/calendar/u/0/embed?src=training.kwrp@gmail.com&ctz=America/New_York', group: 'KWRP Office' },
  { label: 'Agent Roster', href: 'https://docs.google.com/spreadsheets/d/1Ki3QICYGwAKQa15opbC17aw7LDa9fBCHaF8PD8Xz9yY/edit#gid=1429366163', group: 'KWRP Office' },
  { label: 'OH Dibs (Open Houses)', href: 'https://kwcherokee.ohdibs.com/', group: 'KWRP Office' },
  { label: 'Opportunity Agent Guide (PDF)', href: '/downloads/Opportunity-Agent-Guide.pdf', group: 'KWRP Office', internal: true },
  { label: 'KW Command', href: 'https://console.command.kw.com/login', group: 'KW Systems' },
  { label: 'Brokerbot (KWRP AI Assistant)', href: 'https://app.brokerbot.ai/kw-partners/chat', group: 'KW Systems' },
  { label: 'KW Answers', href: 'https://answers.kw.com/hc/en-us', group: 'KW Systems' },
  { label: 'FMLS', href: 'https://firstmls.com/', group: 'MLS & Transaction' },
  { label: 'GAMLS', href: 'https://www.gamls.com/', group: 'MLS & Transaction' },
  { label: 'GAR Website', href: 'https://garealtor.com/', group: 'MLS & Transaction' },
  { label: 'GSCCCA', href: 'https://www.gsccca.org/', group: 'MLS & Transaction' },
  { label: 'Earnnest', href: 'https://earnnest.com/', group: 'MLS & Transaction' },
  { label: 'ShowingTime', href: 'https://www.showingtime.com/', group: 'MLS & Transaction' },
  { label: 'TCPA & DNC Guidelines', href: '/portal/marketing/tcpa', group: 'Compliance', internal: true },
  { label: 'National Do Not Call Registry', href: 'https://www.donotcall.gov/', group: 'Compliance' },
  { label: 'KW Communities', href: 'https://thrive.kw.com/communities/', group: 'KW Ecosystem' },
  { label: 'KW Profit Share', href: 'https://thrive.kw.com/culture/profit-share/', group: 'KW Ecosystem' },
  { label: 'KW Cares', href: 'https://www.kwcares.org/', group: 'KW Ecosystem' },
  { label: 'KW BOLD', href: 'https://na.eventscloud.com/889325', group: 'KW Ecosystem' },
  { label: 'Keller Home Loans', href: 'https://www.kwlends.com/', group: 'KW Ecosystem' },
  { label: 'Mega Agent Camp', href: 'https://events.kw.com/', group: 'KW Ecosystem' },
]

export function getAgentTool(slug) {
  return AGENT_TOOLS.find((t) => t.slug === slug) || null
}

export function getLeadershipTool(slug) {
  return LEADERSHIP_TOOLS.find((t) => t.slug === slug) || null
}
