export const LANDING = {
  brand: 'Refai',
  skipLink: 'Skip to content',
  stickyCta: 'Get Free Access',
  header: {
    login: 'Member login',
    phone: '1300 623 590',
    phoneHref: 'tel:+611300623590',
    phoneLabel: 'Call us on 1300 623 590',
  },
  meta: {
    title: 'Mortgage Reduction Mastermind | Free Portal for Australian Homeowners',
    description:
      'Join the free Mortgage Reduction Mastermind for Australian homeowners. Get calculators, training and a community to cut interest and own your home sooner.',
    ogAlt: 'Mortgage Reduction Mastermind, a free portal to help Australian homeowners pay off their mortgage sooner',
  },
  assets: {
    logo: {
      src: '/mastermind-logo.webp',
      alt: 'Mortgage Reduction Mastermind by Refai',
      width: 377,
      height: 240,
    },
    portal: {
      src: '/portal-dashboard.webp',
      srcSet: '/portal-dashboard-sm.webp 640w, /portal-dashboard.webp 1024w',
      sizes: '(min-width: 1120px) 960px, calc(100vw - 5rem)',
      alt: 'The Mortgage Reduction Mastermind portal dashboard, with cards for the community, budgeting tools, mortgage and retirement calculators, health check, video training, resource library and live broker Q&A calls',
      width: 1024,
      height: 655,
    },
  },
  hero: {
    // Scarcity claims must be true under Australian Consumer Law; edit or remove if spots are not actually capped.
    scarcity: 'Limited founding member spots',
    eyebrow: 'FREE MEMBERSHIP · FOR AUSTRALIAN HOMEOWNERS',
    headline: 'Join the Mastermind: Discover Strategies That Could Help You Pay Off Your Mortgage Sooner',
    headlineHighlight: 'Pay Off Your Mortgage Sooner',
    cta: 'Join The Mortgage Reduction Mastermind',
    subheadline:
      'Join the Mortgage Reduction Mastermind: a free online portal with the tools, training and community everyday homeowners use to cut interest, take control of their budget and own their home sooner.',
    trust: 'Free forever · Australian broker-led · Monthly live Q&A',
  },
  modal: {
    eyebrow: 'Free membership',
    heading: 'Get your free Mastermind access',
    subtext: "Enter your details and we'll email your login details straight to your inbox.",
    closeLabel: 'Close',
  },
  form: {
    firstNameLabel: 'First name',
    emailLabel: 'Email',
    mobileLabel: 'Mobile',
    mobileHint: 'for live call reminders',
    submit: 'Get My Free Access →',
    micro: '100% free. No credit card. No obligation. Unsubscribe any time.',
    pending: 'Sending…',
    error: 'Something went wrong. Please try again.',
    success: "You're in. Taking you to the next step…",
    honeypotLabel: 'Company website',
    source: 'mortgage-mastermind',
    validation: {
      nameRequired: 'Please enter your first name.',
      nameShort: 'Please enter at least 2 characters.',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      mobileInvalid: 'Please enter an Australian mobile number, like 0412 345 678.',
    },
  },
  problem: {
    heading: 'Does This Sound Familiar?',
    items: [
      { text: 'You make every repayment on time, but the balance barely seems to move.' },
      { text: "Rate rises have squeezed your budget and you're not sure where the money goes each month." },
      {
        before:
          "You've heard about offset accounts, extra repayments and refinancing, but no one has shown you what actually works for ",
        emphasis: 'your',
        after: ' loan.',
      },
      { text: "You'd love to retire debt-free, but right now that feels a long way off." },
    ],
    paragraph:
      "You're not doing anything wrong. Most of us were simply never taught how mortgages really work — and the standard loan is set up to keep you paying for as long as possible.",
    goodNewsLead: 'The good news:',
    goodNews:
      ' small, smart changes made early can save you tens of thousands in interest and take years off your loan. The Mastermind shows you how.',
  },
  features: {
    heading: 'Everything You Need to Accelerate Your Mortgage — In One Place',
    subheading: 'The moment you join, you unlock instant access to:',
    items: [
      {
        icon: 'community',
        image: '/features/community.webp',
        tone: 'cyan',
        title: 'Mortgage Reduction Community',
        text: 'Connect with homeowners on the same mission. Share wins, ask questions and stay motivated with people who get it.',
      },
      {
        icon: 'cash',
        image: '/features/budgeting-tools.webp',
        tone: 'green',
        title: 'Budgeting Tools',
        text: 'See exactly where your money goes and find the hidden dollars you can redirect onto your loan — without giving up the things you love.',
      },
      {
        icon: 'strategy',
        image: '/features/mortgage-calculators.webp',
        tone: 'gold',
        title: 'Mortgage Calculators',
        text: 'Run the numbers on extra repayments, offset accounts, repayment frequency and refinancing. See how much interest and time you could save in seconds.',
      },
      {
        icon: 'retirement',
        image: '/features/retirement-calculators.webp',
        tone: 'purple',
        title: 'Retirement Calculators',
        text: "Find out how being mortgage-free sooner changes your retirement — and what it takes to get there.",
      },
      {
        icon: 'health',
        image: '/features/health-check.webp',
        tone: 'red',
        title: 'Mortgage Health Check',
        text: 'Answer a few quick questions and find out whether your loan is still working for you, or quietly costing you more than it should.',
      },
      {
        icon: 'video',
        image: '/features/video-training.webp',
        tone: 'teal',
        title: 'Video Training Series',
        text: 'Short, plain-English lessons that walk you step by step through the strategies that move the needle. Watch at your own pace, on any device.',
      },
      {
        icon: 'library',
        image: '/features/resource-library.webp',
        tone: 'cyan',
        title: 'Resource Library',
        text: 'A growing collection of eBooks, checklists and guides you can download and keep — from "Preparing to Refinance" to "Building Your Mortgage Payoff Plan".',
      },
      {
        icon: 'chat',
        image: '/features/live-broker-qa.webp',
        tone: 'green',
        title: 'Monthly Live Broker Q&A Calls',
        text: "Bring your questions and get straight answers from an experienced mortgage broker, live. Can't make it? Catch the replay in the portal.",
      },
      {
        icon: 'spark',
        tone: 'gold',
        title: 'And Much More',
        text: 'New tools, training and resources are added regularly — all included in your free membership.',
      },
    ],
    cta: 'Yes! Give Me Free Access →',
  },
  steps: {
    heading: 'Get Started in 3 Simple Steps',
    items: [
      {
        title: 'Join free.',
        text: 'Get instant access. Enter your name, email and phone number, then verify your account.',
      },
      {
        title: 'Discover new strategies.',
        text: 'Get inspiration and ideas for strategies that could help you pay off your mortgage faster.',
      },
      {
        title: 'Ask your broker.',
        text: "Take what you've learned to your broker or financial adviser and see whether it suits your situation.",
      },
    ],
  },
  audience: {
    heading: 'The Mastermind Is For You If…',
    items: [
      'You own your home (or are about to) and want to pay it off faster',
      "You're feeling the pinch of higher rates and want a smarter plan",
      "You're an investor wanting to get more from your property loans",
      "You're thinking about retirement and want to arrive there debt-free",
      "You're tired of guesswork and want clear, trusted guidance",
    ],
  },
  host: {
    heading: "Who's Behind the Mastermind?",
    carouselLabel: 'Team photos',
    // AI-generated placeholder headshots. Replace with real team photos before launch.
    photos: [1, 2, 3, 4, 5, 6, 7].map((n) => ({
      src: `/team/headshot-${n}.webp`,
      alt: `Team member photo ${n} (placeholder)`,
    })),
    paragraphs: [
      "Hi, I'm [Name], founder of [Business Name] and a mortgage broker with [X] years' experience helping Australian families buy, refinance and pay off their homes.",
      'After watching too many hardworking clients stay stuck on the 30-year treadmill, I created the Mortgage Reduction Mastermind to give everyone — not just my clients — the tools and know-how to take back control of their mortgage.',
    ],
    badges: ['MFAA', 'FBAA'],
  },
  testimonials: {
    heading: 'What Our Members Are Saying',
  },
  faq: {
    heading: 'Frequently asked questions',
    items: [
      {
        question: 'Is it really free?',
        answer: 'Yes. Membership is completely free — no credit card, no hidden fees and no catch.',
      },
      {
        question: 'Do I need to be a client to join?',
        answer:
          'No. The Mastermind is open to any homeowner or soon-to-be homeowner, whoever your lender or broker is.',
      },
      {
        question: "I'm not good with numbers. Is this for me?",
        answer: 'Absolutely. Everything is explained in plain English, and the calculators do the maths for you.',
      },
      {
        question: 'Will I be pressured to refinance or buy anything?',
        answer:
          "No. Our goal is to educate and empower you. If you ever want personal help with your loan, we're here — but that's entirely up to you.",
      },
      {
        question: 'How much time does it take?',
        answer:
          'As little or as much as you like. Many members start with a 10-minute health check and a single training video.',
      },
    ],
  },
  finalCta: {
    heading: "Your Mortgage Doesn't Have to Take 30 Years",
    headingHighlight: '30 Years',
    text: 'Every month you wait is another month of interest paid to the bank. Join the Mortgage Reduction Mastermind today and start building your plan to become mortgage-free sooner.',
    cta: "Join the Mastermind — It's Free →",
    psLead: 'P.S.',
    ps: "It costs nothing to join, and the Mortgage Health Check alone could show you savings you didn't know were there. Grab your free access now — your future self will thank you.",
  },
  footer: {
    disclaimer:
      'The information in the Mortgage Reduction Mastermind is general in nature and does not take into account your objectives, financial situation or needs. Consider whether it is appropriate for you and seek personal advice before making any financial decision. Calculator results are estimates only. [Business Name] [Australian Credit Licence / Credit Representative number].',
    privacy: 'Privacy Policy',
    terms: 'Terms',
    copyright: '© [Year] [Business Name]',
  },
  thankYou: {
    title: "You're In! Check Your Inbox | Mortgage Reduction Mastermind",
    description: 'Your Mortgage Reduction Mastermind login details are on their way.',
    heading: "You're In! Check Your Inbox",
    steps: [
      'Check your email for login details.',
      'Add us to your contacts.',
      'The next live broker Q&A is [DATE].',
    ],
  },
  privacy: {
    title: 'Privacy Policy | Mortgage Reduction Mastermind',
    description: 'Placeholder privacy policy for the Mortgage Reduction Mastermind.',
    heading: 'Privacy Policy',
    paragraphs: [
      'This is a placeholder Privacy Policy for [Business Name]. Replace it with your real policy before you publish the Mastermind.',
      'The published policy should explain what the opt-in form collects (first name, email and, if provided, mobile number), why you collect it, who you share it with, and how someone can unsubscribe or ask for their information to be deleted.',
    ],
  },
  terms: {
    title: 'Terms | Mortgage Reduction Mastermind',
    description: 'Placeholder terms for the Mortgage Reduction Mastermind.',
    heading: 'Terms',
    paragraphs: [
      'These are placeholder terms for [Business Name]. Replace them with your real terms before you publish the Mastermind.',
      'The published terms should cover membership of the free Mortgage Reduction Mastermind, acceptable use of the portal, and the general-information nature of the education and calculators.',
    ],
  },
};
