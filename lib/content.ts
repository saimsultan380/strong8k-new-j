/**
 * Complete, 100% verbatim source of truth from content.md.
 * Zero lines omitted, shortened, summarized, or invented.
 */

import { WHATSAPP_LINKS } from "./whatsapp";

export const PLACEHOLDER_LINKS = {
  plan1Month: WHATSAPP_LINKS.plan1Month,
  plan3Months: WHATSAPP_LINKS.plan3Months,
  plan6Months: WHATSAPP_LINKS.plan6Months,
  plan12Months: WHATSAPP_LINKS.plan12Months,
  buyNow: WHATSAPP_LINKS.buyNow,
  freeTrial: WHATSAPP_LINKS.freeTrial,
  contact: WHATSAPP_LINKS.contact,
  whatsapp: WHATSAPP_LINKS.whatsapp,
  resellerContact: WHATSAPP_LINKS.resellerContact,
  installationGuide: "/strong-8k-iptv-installation/",
} as const;

export const SITE_CONTENT = {
  seo: {
    title: "Strong 8K IPTV: Buy Strong 8K Panel Subscription - Get 8K HD",
    description:
      "Buy Premium Strong 8K IPTV. Get Strong 8K subscriptions, Strong 8K free trial, 8K reseller panel & compatible devices for live TV, sports, movies and series",
  },

  nav: {
    items: [
      { label: "Overview", href: "#overview" },
      { label: "Pricing", href: "#pricing" },
      { label: "Entertainment", href: "#entertainment" },
      { label: "Features", href: "#features" },
      { label: "Devices", href: "#devices" },
      { label: "Reseller", href: "#reseller" },
      { label: "FAQ", href: "#faq" },
    ],
  },

  hero: {
    heading:
      "Strong 8K IPTV: Buy Strong 8K Panel Subscription - Get 8K Strong at a Discounted Price",
    paragraphs: [
      "Discover a better way to enjoy online entertainment with Strong 8K IPTV. Our Strong 8K service makes streaming simple, with an easy setup and flexible IPTV subscription options.",
      "Explore the world of 8K IPTV and find a streaming solution that suits your needs.",
      "Whether you are exploring Strong IPTV or looking for a reliable Strong 8K panel, enjoy access to live TV channels, movies, sports, news, and series. Stream on your favourite devices, including Smart TVs, Amazon Firestick, Android TV boxes, Windows, smartphones, tablets, iPhone, iPad, and more.",
    ],
    officialCallout:
      "Buy Strong8K IPTV subscription from our official Strong 8K website!",
    primaryCta: {
      label: "View 8K Subscription Plans",
      href: "#pricing",
    },
    secondaryCta: {
      label: "Request Strong 8K Free Trial",
      href: WHATSAPP_LINKS.freeTrial,
    },
  },

  providerOverview: {
    index: "01",
    heading:
      "Best Strong 8K IPTV Provider to Buy Premium 8K IPTV Streaming",
    paragraph:
      "Choose Strong 8K IPTV for a simple and convenient streaming experience. Get started with a flexible subscription, easy setup, discounted prices and helpful customer support. Our Strong IPTV service makes entertainment accessible across popular streaming devices.",
    bullets: [
      "Easy subscription and activation process",
      "Live TV, movies, sports, and series",
      "Support for multiple streaming devices",
      "Helpful installation guidance",
      "Flexible subscription options",
    ],
    closingLine:
      "Choose Strong 8K and get started today at the best discounted rates!",
    contactCta: {
      label: "Contact Us",
      href: PLACEHOLDER_LINKS.contact,
      isPlaceholder: false,
    },
    whatsappCta: {
      label: "WhatsApp Us",
      href: PLACEHOLDER_LINKS.whatsapp,
      isPlaceholder: false,
    },
  },

  whatIsStrong: {
    index: "03",
    heading: "What Is Strong 8K IPTV and How Does It Work?",
    paragraphs: [
      "Strong 8K IPTV, also known as Strong8K, is an internet-based streaming service to watch live TV, sports, movies, and series on compatible devices. Instead of traditional cable or satellite, Strong IPTV delivers entertainment over the internet through a supported IPTV app.",
      "Choose a suitable subscription, follow the setup instructions, and start streaming.",
    ],
    subheading: "What's Included with 8K Strong?",
    tableHeaders: {
      feature: "Feature",
      details: "Details",
    },
    rows: [
      {
        feature: "Entertainment",
        details: "Live TV channels, sports, movies, and TV series",
      },
      {
        feature: "Content Library",
        details:
          "Access to available entertainment based on your subscription",
      },
      {
        feature: "Device Compatibility",
        details:
          "Smart TVs, Firestick, Android TV, Android Boxes, iPhone, iPad, and more",
      },
      {
        feature: "Easy Setup",
        details: "Simple installation guidance and login configuration",
      },
      {
        feature: "Streaming Quality",
        details:
          "Available picture quality depends on the content, device, and internet connection",
      },
      {
        feature: "Customer Support",
        details:
          "Assistance with installation, activation, and common setup questions",
      },
      {
        feature: "Strong 8K Panel",
        details:
          "Reseller opportunities and account management options, subject to availability",
      },
    ],
    closingQuestion: "Ready to explore Strong 8K IPTV?",
    closingPrompt:
      "Choose a suitable subscription and discover a convenient way to enjoy your favourite entertainment.",
  },

  entertainment: {
    index: "04",
    heading:
      "Explore Live Sports, Movies, TV Channels & On-Demand Entertainment with Strong 8K IPTV",
    intro:
      "Discover a wide range of entertainment categories with Strong 8K IPTV. Explore live sports, popular TV channels, movies, series, news, children's programmes, and international entertainment in one convenient streaming experience.",
    categories: [
      {
        number: "01",
        title: "1. Live Sports & Major Sporting Events",
        description:
          "Explore popular sports, including football, cricket, boxing, UFC and MMA, Formula 1, motorsport, rugby, tennis, basketball, golf, darts, and athletics. Well-known sports broadcasters include Sky Sports, TNT Sports, BBC Sport, ITV Sport, Eurosport, ESPN, beIN Sports, and DAZN.",
        placeholderTag: "Live Sports Broadcast Feed (16:9)",
      },
      {
        number: "02",
        title: "2. Movies & TV Series",
        description:
          "Browse movies and series across popular genres, including action, comedy, drama, horror, thriller, romance, documentary, and science fiction. Choose from available titles and supported streaming qualities.",
        placeholderTag: "Cinema & Series Catalogue Screen (16:9)",
      },
      {
        number: "03",
        title: "3. On-Demand Movies & Complete Series",
        description:
          "Explore available on-demand entertainment, including films, TV shows, complete series, and box sets. Browse by genre or title and discover content to suit your viewing preferences.",
        placeholderTag: "On-Demand Box Sets View (16:9)",
      },
      {
        number: "04",
        title: "4. Entertainment & Lifestyle Channels",
        description:
          "Enjoy a variety of entertainment, reality, documentaries, and lifestyle programming. Popular channel examples include BBC One, ITV1, Channel 4, E4, Sky Atlantic, Sky Witness, Comedy Central, Discovery Channel, National Geographic, TLC, and MTV.",
        placeholderTag: "Entertainment & Documentary Guide (16:9)",
      },
      {
        number: "05",
        title: "5. News & Current Affairs",
        description:
          "Keep up with national and international news, current affairs, and business updates through well-known broadcasters such as BBC News, Sky News, CNN, Al Jazeera, Euronews, and CNBC.",
        placeholderTag: "24-Hour News Broadcast Desk (16:9)",
      },
      {
        number: "06",
        title: "6. Children's & Family Entertainment",
        description:
          "Find family-friendly programmes, cartoons, educational shows, and children's entertainment. Popular channel examples include CBeebies, CBBC, Cartoon Network, Nickelodeon, Disney Channel, and Nick Jr.",
        placeholderTag: "Family & Children's Hub (16:9)",
      },
      {
        number: "07",
        title: "7. International Channels & Programmes",
        description:
          "Explore international entertainment, regional television, foreign-language programmes, music, and cultural content from different countries, subject to channel availability.",
        placeholderTag: "International Regional Directory (16:9)",
      },
      {
        number: "08",
        title: "8. Popular Streaming & Digital Entertainment Platforms",
        description:
          "Discover well-known streaming services such as Netflix, Amazon Prime Video, Disney+, Apple TV+, Paramount+, Max, and NOW. These are independent platforms and require their own access or subscription unless explicitly included in a verified package.",
        placeholderTag: "Digital Platforms Reference Notice (16:9)",
        isDisclaimerItem: true,
      },
    ],
  },

  keyFeatures: {
    index: "05",
    heading:
      "Why Choose Strong 8K IPTV? 8 Key Features That Enhance Your Streaming Experience",
    intro:
      "Discover the features that make Strong 8K IPTV a convenient entertainment choice. From flexible subscription plans to device compatibility and helpful support, explore the key benefits below.",
    features: [
      {
        id: "library",
        title: "1. Extensive Entertainment Library",
        description:
          "Explore a wide range of available live TV channels, movies, and TV series across different entertainment categories.",
        span: "lg:col-span-6",
      },
      {
        id: "quality",
        title: "2. HD, Full HD & 4K Streaming",
        description:
          "Enjoy available HD, Full HD, and 4K content, depending on your device, internet connection, and content availability.",
        span: "lg:col-span-6",
      },
      {
        id: "antifreeze",
        title: "3. Anti-Freeze Technology",
        description:
          "Enjoy smoother playback with anti-freeze technology designed to help reduce buffering and interruptions during streaming.",
        span: "lg:col-span-5",
        featured: true,
      },
      {
        id: "epg",
        title: "4. EPG & 7-Day Catch-Up",
        description:
          "Use the Electronic Programme Guide (EPG) to check programme schedules and revisit supported broadcasts with 7-day catch-up.",
        span: "lg:col-span-7",
      },
      {
        id: "setup",
        title: "5. Easy Installation & Setup",
        description:
          "Follow straightforward installation guidance to configure Strong 8K IPTV on compatible devices without complicated setup steps.",
        span: "lg:col-span-4",
      },
      {
        id: "plans",
        title: "6. Flexible 8K IPTV Subscription Plans",
        description:
          "Choose a 1, 3, 6, or 12-month subscription to suit your viewing preferences and budget.",
        span: "lg:col-span-4",
      },
      {
        id: "devices",
        title: "7. Multi-Device Compatibility",
        description:
          "Watch on supported Firestick, Android, Smart TV, and other compatible devices, subject to your subscription's connection limits.",
        span: "lg:col-span-4",
      },
      {
        id: "support",
        title: "8. Helpful Customer Support",
        description:
          "Get assistance with installation, login details, and common technical issues whenever you need help.",
        span: "lg:col-span-12",
      },
    ],
  },

  pricingPlans: {
    index: "02",
    heading: "Choose Your Strong 8K IPTV Subscription Plan at Cheap Rates",
    intro:
      "Enjoy more entertainment with an 8K IPTV subscription that suits your budget and viewing needs. Choose from flexible 1, 3, 6, or 12-month options. Every plan includes access to available entertainment, compatible device support, easy setup guidance, and customer assistance. Select your preferred duration and get started today.",
    subheading: "Strong 8K IPTV Subscription Plans",
    discountPercent: 15,
    plans: [
      {
        id: "1-month",
        duration: "1 MONTH",
        tiers: {
          standard: {
            originalPrice: "£10",
            discountedPrice: "£8.50",
            saveLabel: "Save £1.50",
            href: WHATSAPP_LINKS.standard1Month,
          },
          premium: {
            originalPrice: "£15",
            discountedPrice: "£12.75",
            saveLabel: "Save £2.25",
            href: WHATSAPP_LINKS.premium1Month,
          },
        },
        featured: false,
        features: [
          "One account with one active stream",
          "Live TV channels and entertainment",
          "Movies, sports, and TV series",
          "Smart TV and Firestick compatibility",
          "Android, iOS, and tablet support",
          "HD, Full HD, and 4K where supported",
          "Easy installation and setup guidance",
          "Customer support and activation assistance",
        ],
        ctaLabel: "Claim 15% Off",
        note: "Activation after payment confirmation",
      },
      {
        id: "3-months",
        duration: "3 MONTHS",
        tiers: {
          standard: {
            originalPrice: "£20",
            discountedPrice: "£17",
            saveLabel: "Save £3",
            href: WHATSAPP_LINKS.standard3Months,
          },
          premium: {
            originalPrice: "£30",
            discountedPrice: "£25.50",
            saveLabel: "Save £4.50",
            href: WHATSAPP_LINKS.premium3Months,
          },
        },
        featured: false,
        features: [
          "One account with one active stream",
          "Live TV channels and entertainment",
          "Movies, sports, and TV series",
          "Smart TV and Firestick compatibility",
          "Android, iOS, and tablet support",
          "HD, Full HD, and 4K where supported",
          "Easy installation and setup guidance",
          "Customer support and activation assistance",
        ],
        ctaLabel: "Claim 15% Off",
        note: "Activation after payment confirmation",
      },
      {
        id: "6-months",
        duration: "6 MONTHS",
        tiers: {
          standard: {
            originalPrice: "£30",
            discountedPrice: "£25.50",
            saveLabel: "Save £4.50",
            href: WHATSAPP_LINKS.standard6Months,
          },
          premium: {
            originalPrice: "£50",
            discountedPrice: "£42.50",
            saveLabel: "Save £7.50",
            href: WHATSAPP_LINKS.premium6Months,
          },
        },
        featured: false,
        features: [
          "One account with one active stream",
          "Live TV channels and entertainment",
          "Movies, sports, and TV series",
          "Smart TV and Firestick compatibility",
          "Android, iOS, and tablet support",
          "HD, Full HD, and 4K where supported",
          "Easy installation and setup guidance",
          "Customer support and activation assistance",
        ],
        ctaLabel: "Claim 15% Off",
        note: "Activation after payment confirmation",
      },
      {
        id: "12-months",
        duration: "12 MONTHS",
        tiers: {
          standard: {
            originalPrice: "£50",
            discountedPrice: "£42.50",
            saveLabel: "Save £7.50",
            href: WHATSAPP_LINKS.standard12Months,
          },
          premium: {
            originalPrice: "£80",
            discountedPrice: "£68",
            saveLabel: "Save £12",
            href: WHATSAPP_LINKS.premium12Months,
          },
        },
        featured: true,
        features: [
          "One account with one active stream",
          "Live TV channels and entertainment",
          "Movies, sports, and TV series",
          "Smart TV and Firestick compatibility",
          "Android, iOS, and tablet support",
          "HD, Full HD, and 4K where supported",
          "Easy installation and setup guidance",
          "Customer support and activation assistance",
        ],
        ctaLabel: "Get Best 8K Deal",
        note: "Activation after payment confirmation",
      },
    ],
    readyBanner: {
      heading: "Ready to Start Streaming with Strong 8K?",
      paragraph:
        "Choose your preferred Strong 8K IPTV plan and enjoy a premium IPTV subscription experience. Select your plan today and take the next step towards convenient online entertainment.",
      primaryCta: {
        label: "BUY STRONG 8K IPTV NOW",
        href: PLACEHOLDER_LINKS.buyNow,
        isPlaceholder: false,
      },
      secondaryCta: {
        label: "View 8K Strong Pricing Plans",
        href: "#pricing-grid",
      },
    },
  },

  priceComparison: {
    index: "06",
    heading: "Compare Strong 8K IPTV Subscription Prices in the UK",
    intro:
      "Find the right Strng 8K IPTV subscription for your entertainment needs and budget. Whether you prefer a flexible monthly option or longer access, our subscription choices make it easy to compare prices and choose the right duration. Explore all four options and enjoy better monthly value with longer subscriptions.",
    headers: {
      subscription: "Subscription",
      price: "Price",
      monthlyEquivalent: "Monthly Equivalent",
      suitableFor: "Suitable For",
    },
    rows: [
      {
        subscription: "1 Month",
        price: "£10",
        monthlyEquivalent: "£10.00/month",
        suitableFor: "New users who want a flexible starting option.",
      },
      {
        subscription: "3 Months",
        price: "£20",
        monthlyEquivalent: "£6.67/month",
        suitableFor: "Regular viewers looking for better monthly value.",
      },
      {
        subscription: "6 Months",
        price: "£30",
        monthlyEquivalent: "£5.00/month",
        suitableFor: "Users who prefer longer subscription periods.",
      },
      {
        subscription: "12 Months",
        price: "£50",
        monthlyEquivalent: "£4.17/month",
        suitableFor: "Long-term users looking for the lowest monthly cost.",
        featured: true,
      },
    ],
    valueCallout: {
      heading: "Get More Value with the Strong 8K 12-Month Plan",
      paragraph:
        "The Strong 8K IPTV 12-month subscription offers the lowest monthly equivalent at just £4.17 per month. At £50 for the full year, you save £70 compared with purchasing twelve separate £10 monthly subscriptions. It is a cost-effective choice for users who prefer longer-term access.",
      ctaLabel: "View Subscription Plans",
      ctaHref: "#pricing",
    },
  },

  freeTrial: {
    index: "07",
    heading: "Try Strong 8K IPTV Free Trial for 24 Hours",
    intro:
      "Not sure if Strong 8K IPTV is right for you? Start with our Strong 8K Free Trial and explore the service before choosing a subscription. Get 24-hour access with no credit card required and experience the available entertainment for yourself.",
    listHeading: "What You Get with the 24-Hour Free Trial:",
    items: [
      {
        title: "24-Hour Access:",
        detail: "Explore the service for a full day.",
      },
      {
        title: "No Credit Card Required:",
        detail: "Request your trial without entering card details.",
      },
      {
        title: "Live TV & Entertainment:",
        detail: "Explore available channels, movies, sports, and series.",
      },
      {
        title: "Device Compatibility:",
        detail: "Test the service on your supported streaming device.",
      },
      {
        title: "Easy Setup:",
        detail:
          "Receive login details and straightforward installation guidance.",
      },
      {
        title: "No Purchase Commitment:",
        detail: "Evaluate the service before choosing a paid subscription.",
      },
    ],
    closingCtaLabel: "Request your 24-hour IPTV trial today!",
    closingCtaHref: PLACEHOLDER_LINKS.freeTrial,
  },

  activationSteps: {
    index: "08",
    heading: "How to Activate Your Strong 8K IPTV Subscription",
    intro:
      "Get started with Strong 8K IPTV in four simple steps. Follow the process below to choose your subscription, receive your details, and set up your preferred streaming device.",
    steps: [
      {
        number: "01",
        title: "Step 1: Choose Your Subscription",
        description:
          "Explore the available Strong 8K IPTV plans and select the subscription duration that suits your budget and viewing needs.",
      },
      {
        number: "02",
        title: "Step 2: Complete Your Payment",
        description:
          "Choose an available payment method and complete your order to begin the subscription activation process.",
      },
      {
        number: "03",
        title: "Step 3: Receive Your Login Details",
        description:
          "After payment confirmation, receive your subscription credentials and follow the provided instructions to configure your IPTV player.",
      },
      {
        number: "04",
        title: "Step 4: Start Streaming",
        description:
          "Open your configured IPTV application, enter your login details, and enjoy available entertainment on your compatible device.",
      },
    ],
    contactCta: {
      label: "Contact Us",
      href: PLACEHOLDER_LINKS.contact,
      isPlaceholder: false,
    },
    trialCta: {
      label: "Request 8K Free Trial",
      href: PLACEHOLDER_LINKS.freeTrial,
      isPlaceholder: false,
    },
  },

  compatibleDevices: {
    index: "09",
    heading: "Strong 8K IPTV Compatible Devices and Supported Platforms",
    intro:
      "Enjoy a flexible streaming experience with 8K Strong IPTV across a range of compatible devices. Whether you prefer watching on a Smart TV, Firestick, Android device, streaming box, or Apple device, explore the supported options below and find the right way to access your entertainment.",
    devices: [
      {
        platform: "Firestick / Fire TV",
        models:
          "Amazon Fire TV Stick, Fire TV Stick 4K, Fire TV Stick 4K Max, Fire TV Cube",
      },
      {
        platform: "Android Devices",
        models:
          "Samsung Galaxy, OnePlus, Xiaomi, Oppo, Huawei, Android smartphones and tablets",
      },
      {
        platform: "Android Box",
        models:
          "NVIDIA Shield TV, Xiaomi Mi Box, Google TV devices, H96 Max, X96 Mini",
      },
      {
        platform: "Smart TV",
        models:
          "Samsung, LG, Sony, Hisense, Philips, TCL and other supported Smart TV models",
      },
      {
        platform: "Roku Devices",
        models:
          "Roku Express, Roku Streaming Stick, Roku Ultra and Roku TV, subject to available Roku apps or supported casting options",
      },
      {
        platform: "iPhone / iOS Devices",
        models:
          "iPhone, iPad, iPod touch and Apple TV, where a compatible player is available",
      },
      {
        platform: "macOS / Windows",
        models:
          "Windows 10, Windows 11, Microsoft Surface, MacBook and iMac",
      },
      {
        platform: "STB / MAG Box",
        models: "MAG 322, MAG 420, MAG 524, Formuler Z8, Formuler Z10",
      },
      {
        platform: "Enigma2",
        models: "Dreambox, Vu+ Duo, Zgemma, Octagon, Gigablue",
      },
    ],
    guideCta: {
      label: "View Installation Guide",
      href: PLACEHOLDER_LINKS.installationGuide,
      isPlaceholder: false,
    },
    trialCta: {
      label: "Get a 24-hour Free Trial",
      href: PLACEHOLDER_LINKS.freeTrial,
      isPlaceholder: false,
    },
  },

  compatiblePlayers: {
    index: "10",
    heading: "Best IPTV Players Compatible with Strong 8K IPTV",
    intro:
      "Choose a suitable IPTV player to enjoy your Strong 8K IPTV subscription on your preferred device. Explore popular player options, compare their features, and find an application that makes streaming, playlist management, and content navigation simple.",
    headers: {
      platforms: "Platforms",
      players: "Recommended IPTV Players",
    },
    rows: [
      {
        platform: "Firestick / Fire TV",
        players:
          "TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator, XCIPTV",
      },
      {
        platform: "Android TV / Boxes",
        players:
          "TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator, Perfect Player, XCIPTV",
      },
      {
        platform: "Samsung / LG Smart TVs",
        players:
          "IBO Player, IBO Pro Player, SmartOne IPTV, Hot IPTV, Bob Player, Smart IPTV, SET IPTV, SS IPTV",
      },
      {
        platform: "iOS Apps",
        players:
          "Smarters Player Lite, IPlayTV, IPTVX, UHF IPTV, GSE Smart IPTV",
      },
      {
        platform: "Apple TV Apps",
        players: "Smarters Player Lite, IPTVX, UHF IPTV, IPlayTV",
      },
      {
        platform: "Windows Apps",
        players: "IPTV Smarters Pro, VLC Media Player, Kodi, IPTVnator",
      },
      {
        platform: "macOS Apps",
        players: "IPTV Smarters Pro, VLC Media Player, Kodi, IBO Player",
      },
      {
        platform: "Roku Devices",
        players:
          "Check the Roku Channel Store for available compatible IPTV applications. App availability is more limited than on Android and Fire TV.",
        isNote: true,
      },
      {
        platform: "MAG / STB Devices",
        players:
          "Built-in MAG portal or supported middleware player, depending on the device and provider configuration",
        isNote: true,
      },
      {
        platform: "Formuler Devices",
        players:
          "MyTVOnline 2, MyTVOnline 3, depending on the Formuler model",
        isNote: true,
      },
      {
        platform: "Enigma2 Devices",
        players:
          "Built-in media player or compatible IPTV plugins, depending on the receiver and firmware",
        isNote: true,
      },
    ],
  },

  resellerPanel: {
    index: "11",
    heading: "Become a Strong 8K IPTV Reseller with Your Own Reseller Panel",
    paragraph:
      "Start your own IPTV reselling business with the Strong 8K reseller panel. Manage customer subscriptions, handle orders, and grow your client base with a straightforward reseller solution. Whether you are exploring the Strong 8K panel for the first time or looking to become a Strong IPTV reseller, our Strong 8K reseller opportunity offers a convenient way to get started. Explore the 8K reseller options and take the next step towards building your own IPTV business.",
    ctaLine: "Contact us to learn more about the Strong 8K reseller panel.",
    ctaHref: PLACEHOLDER_LINKS.resellerContact,
  },

  faq: {
    index: "12",
    heading: "Frequently Asked Questions",
    items: [
      {
        id: "faq-1",
        question: "1. What is Strong 8K IPTV?",
        answer:
          "Strong 8K IPTV is an internet-based television streaming service that provides access to available live TV channels, sports, movies, and TV series through compatible devices and an IPTV player.",
      },
      {
        id: "faq-2",
        question: "2. How can I get a Strong 8K IPTV subscription in the UK?",
        answer:
          "Choose your preferred Strong 8K IPTV subscription plan, select the duration that suits your budget, and complete the order. You can then follow the provided instructions to receive your login details and set up your device.",
      },
      {
        id: "faq-3",
        question: "3. Does Strong 8K IPTV offer a free trial?",
        answer:
          "Yes, you can request a Strong 8K free trial for 24 hours without providing credit card details. It gives you an opportunity to explore the available channels and streaming experience before purchasing a subscription.",
      },
      {
        id: "faq-4",
        question: "4. What sports can I watch with Strong 8K IPTV?",
        answer:
          "Depending on channel availability, you can explore football, cricket, boxing, UFC, Formula 1, rugby, tennis, basketball, golf, and other sporting events. Available coverage depends on the channels included in your package.",
      },
      {
        id: "faq-5",
        question: "5. Does Strong 8K IPTV include movies and TV series?",
        answer:
          "Strong 8K IPTV offers access to available on-demand entertainment, including movies and TV series across different genres. The selection depends on the content library included with your subscription.",
      },
      {
        id: "faq-6",
        question: "6. Which TV channels are available with Strong 8K IPTV?",
        answer:
          "The available channel selection may include sports, entertainment, news, documentaries, children's programmes, and international content. Check the current channel list before subscribing to confirm your preferred channels.",
      },
      {
        id: "faq-7",
        question: "7. Which devices are compatible with Strong 8K IPTV?",
        answer:
          "Strong 8K IPTV can be configured on supported devices, which may include Amazon Firestick, Android TV, Android boxes, Smart TVs, smartphones, tablets, and other compatible platforms. Check device compatibility before ordering.",
      },
      {
        id: "faq-8",
        question: "8. Which IPTV player should I use with Strong 8K IPTV?",
        answer:
          "Choose an IPTV player that supports your device and the login format supplied with your subscription. Popular player options include IPTV Smarters, TiviMate, and XCIPTV, subject to device and service compatibility.",
      },
      {
        id: "faq-9",
        question: "9. How do I install and activate Strong 8K IPTV?",
        answer:
          "Install a compatible IPTV player on your device, open the application, and enter the login credentials provided after your order. Follow the installation guide to complete the configuration and start streaming.",
      },
      {
        id: "faq-10",
        question: "10. Does Strong 8K IPTV support HD, Full HD, and 4K?",
        answer:
          "Available streaming quality may include HD, Full HD, and 4K, depending on the channel or video, your device, and your internet connection. A compatible display and sufficient bandwidth are also important.",
      },
      {
        id: "faq-11",
        question: "11. What is the Strong 8K reseller panel?",
        answer:
          "The Strong 8K reseller panel is intended for people interested in reselling IPTV subscriptions. Depending on the panel's features, resellers may be able to manage customer accounts, subscriptions, and orders. Contact us to confirm reseller options and panel access.",
      },
      {
        id: "faq-12",
        question: "12. How can I become a Strong 8K IPTV reseller?",
        answer:
          "To become a Strong 8K reseller, contact our team to ask about reseller packages, panel features, pricing, and account setup. You can explore the available options and find out how to get started as a Strong IPTV reseller.",
      },
    ],
  },

  closingCta: {
    index: "13",
    heading: "Make Strong 8K IPTV Your Next Entertainment Choice",
    paragraph:
      "Bring live TV, sports, movies, and series together with Strong 8K IPTV. Explore flexible subscription plans, check device compatibility, and discover an easier way to enjoy your favourite entertainment. Whether you want to try our Strong 8K free trial or choose a longer subscription, find the option that suits your viewing needs.",
    subline:
      "Explore Strong 8K IPTV Today and Choose Your Preferred Subscription Plan.",
    plansCta: {
      label: "VIEW SUBSCRIPTION PLANS",
      href: "#pricing",
    },
    trialCta: {
      label: "REQUEST FREE TRIAL",
      href: WHATSAPP_LINKS.freeTrial,
    },
    contactCta: {
      label: "CONTACT US",
      href: PLACEHOLDER_LINKS.contact,
      isPlaceholder: false,
    },
  },
} as const;
