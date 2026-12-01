export interface ExperienceProject {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  contribution: string;
  editing: string;
  aspect: "16/10" | "4/5" | "4/3";
  mediaSrc?: string;
  mediaType?: "image" | "video";
  placeholderLabel: string;
  placeholderInstruction: string;
}

export interface InstagramReel {
  id: string;
  number: string;
  title: string;
  url: string;
  coverSrc?: string;
  placeholderLabel: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Promotional Frames"
    | "Instagram Reel Covers"
    | "Behind the Scenes"
    | "Business Content"
    | "Personal Experiments"
    | "Visual References";
  proportion: "4/5" | "3/4" | "16/9" | "1/1";
  mediaSrc?: string;
  mediaType?: "image" | "video";
  placeholderLabel: string;
  placeholderHint: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

/**
 * CENTRALIZED PORTFOLIO CONTENT
 * Update your profile photo, project images/videos, Instagram URL,
 * and gallery items here without touching any component code.
 */
export const portfolioData = {
  brand: {
    name: "Gracee Patidar",
    wordmark: "GRACEE PATIDAR",
    roleLine: "SOCIAL MEDIA EXECUTIVE · CONTENT CREATOR · INDORE, INDIA",
    location: "Indore, India",
    email: "patidargracee@gmail.com",
    instagramProfileUrl: "https://www.instagram.com/graciiecore/",
    instagramHandlePlaceholder: "@graciiecore",
    year: "2026",
  },

  hero: {
    eyebrow: "SOCIAL MEDIA EXECUTIVE · CONTENT CREATOR · INDORE, INDIA",
    headlineLine1: "Creating Content.",
    headlineLine2: "Capturing Attention.",
    description:
      "I create visual stories, capture brand moments, and explore the creative possibilities of social media.",
    primaryCta: "EXPLORE MY WORK",
    secondaryCta: "LET'S CONNECT",
    portraitSrc: "/assets/portrait-rooftop.jpg",
    portraitLabel: "Gracee Patidar — Editorial Portrait",
    portraitInstruction: "Add a 4:5 vertical portrait in src/data/portfolioData.ts or preview locally",
  },

  about: {
    heading: "A little about me.",
    paragraphs: [
      "I'm Gracee, an aspiring Social Media Executive and Content Creator based in Indore, India. I enjoy exploring visual storytelling, identifying creative content opportunities, and capturing moments that help businesses present their brands.",
      "Through promotional video shoots across different business categories, I've gained practical experience in on-location shooting and content capture. Alongside this, I started building my own presence on Instagram, where my content received over 130,000 views within my first 30 days.",
      "I'm continuously learning, experimenting, and developing my understanding of social media and digital content.",
    ],
    location: "Indore, India",
    focus: "Video Shooting, Content Creation & Visual Storytelling",
    profilePhotoSrc: "/assets/portrait-indoor.jpg",
    profilePhotoLabel: "Gracee Patidar — Profile Portrait",
    profilePhotoInstruction: "Upload a clean 3:4 portrait photograph of Gracee",
  },

  experience: {
    heading: "Experience in the frame.",
    supportingText:
      "Four paid promotional shoots. Different industries. One creative perspective.",
    projects: [
      {
        id: "computer-retail",
        number: "01",
        title: "COMPUTER RETAIL",
        category: "Retail / Technology",
        description: "Promotional video shoot for a computer business.",
        contribution: "Video shooting and content capture.",
        editing: "Handled by the company.",
        aspect: "16/10",
        mediaSrc: "",
        mediaType: "image",
        placeholderLabel: "01 — Computer Retail Shoot",
        placeholderInstruction: "Replace with raw frame or shoot still (16:10)",
      },
      {
        id: "fashion-apparel",
        number: "02",
        title: "FASHION & APPAREL",
        category: "Fashion / Retail",
        description: "Promotional content shoot for a clothing store.",
        contribution: "Video shooting and content capture.",
        editing: "Handled by the company.",
        aspect: "4/5",
        mediaSrc: "/assets/fashion-zudio.jpg",
        mediaType: "image",
        placeholderLabel: "02 — Fashion & Apparel Shoot",
        placeholderInstruction: "Replace with clothing store frame or clip (4:5)",
      },
      {
        id: "solar-energy",
        number: "03",
        title: "SOLAR ENERGY",
        category: "Renewable Energy",
        description: "Promotional video shoot for a solar energy business.",
        contribution: "Video shooting and content capture.",
        editing: "Handled by the company.",
        aspect: "4/3",
        mediaSrc: "",
        mediaType: "image",
        placeholderLabel: "03 — Solar Energy Shoot",
        placeholderInstruction: "Replace with on-site solar installation frame (4:3)",
      },
      {
        id: "brand-promotion",
        number: "04",
        title: "BRAND PROMOTION",
        category: "Business Promotion",
        description: "Promotional video shoot for another business.",
        contribution: "Video shooting and content capture.",
        editing: "Handled by the company.",
        aspect: "16/10",
        mediaSrc: "/assets/work-laptop.jpg",
        mediaType: "image",
        placeholderLabel: "04 — Brand Promotion Shoot",
        placeholderInstruction: "Replace with promotional shoot frame or video (16:10)",
      },
    ] as ExperienceProject[],
  },

  instagram: {
    eyebrow: "INSTAGRAM JOURNEY",
    bigNumber: "130K+",
    label: "TOTAL VIEWS",
    timeframe: "FIRST 30 DAYS",
    supportingText:
      "Achieved within my first 30 days of building my personal public Instagram account.",
    screenshots: [
      {
        id: "ig-screenshot-1",
        label: "@graciiecore Profile & 30-Day Views",
        hint: "30-day views summary screenshot",
        src: "/assets/instagram-profile-graciiecore.jpg",
      },
      {
        id: "ig-screenshot-2",
        label: "1.3L Views Dashboard Highlight",
        hint: "Personal account reel performance",
        src: "/assets/dashboard-130k.jpg",
      },
    ],
    reels: [
      {
        id: "reel-1",
        number: "01",
        title: "Instagram Reel 01",
        url: "https://www.instagram.com/reel/DUzuk5WiNpR/?psln=MTQwOHExODR1ZmlsNg==",
        coverSrc: "/assets/reel-group-1.jpg",
        placeholderLabel: "Reel 01 Cover",
      },
      {
        id: "reel-2",
        number: "02",
        title: "Instagram Reel 02",
        url: "https://www.instagram.com/reel/DWGHH_3iITb/?exln=cDV1Z2VpcW9hM2Jm",
        coverSrc: "/assets/reel-group-2.jpg",
        placeholderLabel: "Reel 02 Cover",
      },
      {
        id: "reel-3",
        number: "03",
        title: "Instagram Reel 03",
        url: "https://www.instagram.com/reel/DgW9Yvkxhv0/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
        coverSrc: "/assets/reel-trio-3.jpg",
        placeholderLabel: "Reel 03 Cover",
      },
      {
        id: "reel-4",
        number: "04",
        title: "Instagram Reel 04",
        url: "https://www.instagram.com/reel/DgZmnkTosML/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
        coverSrc: "/assets/portrait-blue.jpg",
        placeholderLabel: "Reel 04 Cover",
      },
    ] as InstagramReel[],
  },

  gallery: {
    heading: "Things I've captured.",
    items: [
      {
        id: "gal-1",
        title: "Apparel Store Collection Frame",
        category: "Promotional Frames",
        proportion: "4/5",
        mediaSrc: "/assets/fashion-zudio.jpg",
        mediaType: "image",
        placeholderLabel: "Promotional Video Frame",
        placeholderHint: "Upload 4:5 promotional shoot frame",
      },
      {
        id: "gal-2",
        title: "Vertical Reel Cover Study",
        category: "Instagram Reel Covers",
        proportion: "3/4",
        mediaSrc: "/assets/portrait-blue.jpg",
        mediaType: "image",
        placeholderLabel: "Instagram Reel Cover",
        placeholderHint: "Upload 3:4 reel cover composition",
      },
      {
        id: "gal-3",
        title: "Workday Reel & Behind the Scenes",
        category: "Behind the Scenes",
        proportion: "16/9",
        mediaSrc: "/assets/work-laptop.jpg",
        mediaType: "image",
        placeholderLabel: "Behind-the-Scenes Shot",
        placeholderHint: "Upload 16:9 BTS shoot moment",
      },
      {
        id: "gal-4",
        title: "Editorial Lifestyle Frame",
        category: "Business Content",
        proportion: "1/1",
        mediaSrc: "/assets/portrait-pink.jpg",
        mediaType: "image",
        placeholderLabel: "Business Content Frame",
        placeholderHint: "Upload 1:1 business shoot still",
      },
      {
        id: "gal-5",
        title: "Short-Form Hook Experiment",
        category: "Personal Experiments",
        proportion: "4/5",
        mediaSrc: "/assets/reel-trio-3.jpg",
        mediaType: "image",
        placeholderLabel: "Personal Content Experiment",
        placeholderHint: "Upload 4:5 personal reel still",
      },
      {
        id: "gal-6",
        title: "Golden Hour Architectural Portrait",
        category: "Visual References",
        proportion: "16/9",
        mediaSrc: "/assets/portrait-rooftop.jpg",
        mediaType: "image",
        placeholderLabel: "Creative Visual Reference",
        placeholderHint: "Upload 16:9 visual direction frame",
      },
    ] as GalleryItem[],
  },

  skills: {
    heading: "What I bring to the frame.",
    items: [
      {
        number: "01",
        name: "Video Shooting",
        note: "On-location framing, steady movement, and purposeful subject capture.",
      },
      {
        number: "02",
        name: "Content Creation",
        note: "Translating everyday spaces and brand moments into engaging visual stories.",
      },
      {
        number: "03",
        name: "Visual Storytelling",
        note: "Structuring sequences that communicate clarity, mood, and intent.",
      },
      {
        number: "04",
        name: "Content Ideation",
        note: "Spotting relatable angles, hooks, and repeatable short-form concepts.",
      },
      {
        number: "05",
        name: "Instagram Content",
        note: "Understanding vertical pacing, reel rhythm, and audience curiosity.",
      },
      {
        number: "06",
        name: "Trend Research",
        note: "Observing evolving social formats and cultural cues with creative restraint.",
      },
    ],
  },

  process: {
    heading: "From an idea to a frame.",
    steps: [
      {
        number: "01",
        title: "RESEARCH",
        description: "Explore the brand, audience, and content direction.",
      },
      {
        number: "02",
        title: "IDEATION",
        description: "Identify creative concepts and content opportunities.",
      },
      {
        number: "03",
        title: "PLANNING",
        description: "Establish the shooting approach and visual direction.",
      },
      {
        number: "04",
        title: "SHOOTING",
        description: "Capture footage and relevant visual moments.",
      },
      {
        number: "05",
        title: "REVIEW",
        description: "Review the captured material and content requirements.",
      },
    ] as ProcessStep[],
  },

  contact: {
    headlineLine1: "Have a story to tell?",
    headlineLine2: "Let's capture it.",
    ctaLabel: "GET IN TOUCH",
  },
};
