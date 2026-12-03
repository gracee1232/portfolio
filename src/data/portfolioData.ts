export interface ExperienceProject {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  contribution: string;
  editing: string;
  aspect: "16/10" | "4/5" | "3/2";
  aspectLabel: string;
  mediaSrc?: string;
  mediaType?: "image" | "video";
  placeholderTitle: string;
  placeholderInstruction: string;
}

export interface InstagramReel {
  id: string;
  number: string;
  title: string;
  url: string;
  videoSrc?: string;
  coverSrc?: string;
  placeholderTitle: string;
  placeholderInstruction: string;
}

export interface GalleryItem {
  id: string;
  index: string;
  title: string;
  category:
    | "Promotional Frames"
    | "Instagram Reel Covers"
    | "Behind the Scenes"
    | "Business Content"
    | "Personal Experiments"
    | "Visual References";
  proportion: "4/5" | "16/9" | "1/1" | "3/4";
  sizeClass: "large-portrait" | "wide-cinematic" | "supporting-square" | "supporting-portrait";
  aspectLabel: string;
  mediaSrc?: string;
  mediaType?: "image" | "video";
  placeholderTitle: string;
  placeholderInstruction: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

/**
 * CENTRALIZED PORTFOLIO CONTENT
 * Replace any mediaSrc with a path in /public/assets/ (e.g. "/assets/my-photo.jpg")
 * without touching component code.
 */
export const portfolioData = {
  brand: {
    name: "Gracee Patidar",
    wordmark: "GRACEE PATIDAR",
    location: "Indore, India",
    email: "patidargracee@gmail.com",
    instagramProfileUrl: "https://www.instagram.com/graciiecore/",
    instagramHandle: "@graciiecore",
    year: "2026",
  },

  hero: {
    roles: [
      "SOCIAL MEDIA EXECUTIVE",
      "CONTENT CREATOR",
      "VIDEO CONTENT SPECIALIST",
    ],
    headlineLine1: "Creating Content.",
    headlineLine2: "Capturing Attention.",
    intro: "Capturing brand moments and creating visual stories through content.",
    primaryCta: "EXPLORE MY WORK",
    secondaryCta: "LET'S CONNECT",
    portraitSrc: "/assets/WhatsApp Image 2026-12-01 at 16.51.41.jpeg",
    portraitTitle: "Gracee Patidar — Editorial Portrait",
    portraitAspectLabel: "4:5 PORTRAIT",
    portraitInstruction: "Upload a high-resolution vertical portrait of Gracee",
    pageNumber: "01 / 07",
  },

  about: {
    heading: "A little about me.",
    paragraphs: [
      "I'm Gracee, an aspiring Social Media Executive and Content Creator based in Indore, India. I enjoy exploring visual storytelling, identifying creative content opportunities, and capturing moments that help businesses present their brands.",
      "Through promotional video shoots across different business categories, I've gained practical experience in on-location shooting and content capture. Alongside this, I started building my own presence on Instagram, where my content received over 130,000 views within my first 30 days.",
      "I'm continuously learning, experimenting, and developing my understanding of social media and digital content.",
    ],
    location: "Indore, India",
    focus: "Video Shooting · Content Capture · Visual Storytelling",
    profilePhotoSrc: "/assets/WhatsApp Image 2026-12-01 at 16.51.42 (1).jpeg",
    profilePhotoTitle: "Gracee Patidar — Candid Portrait",
    profileAspectLabel: "3:4 PORTRAIT",
    profilePhotoInstruction: "Upload a natural editorial photograph of Gracee",
  },

  experience: {
    heading: "Experience in the frame.",
    supportingText:
      "Four paid promotional shoots. Different industries. One creative perspective.",
    projects: [
      {
        id: "computer-retail",
        number: "01",
        title: "Computer Retail",
        category: "Retail / Technology",
        description: "Promotional video shoot for a computer business.",
        contribution: "Video shooting and content capture.",
        editing: "Handled by the company.",
        aspect: "4/5",
        aspectLabel: "4:5 REEL",
        mediaSrc: "/assets/WhatsApp Video 2026-12-01 at 16.56.14.mp4",
        mediaType: "video",
        placeholderTitle: "01 — Computer Retail",
        placeholderInstruction: "Upload raw shoot frame or promotional video clip",
      },
      {
        id: "fashion-apparel",
        number: "02",
        title: "Fashion & Apparel",
        category: "Fashion / Retail",
        description: "Promotional content shoot for a clothing store.",
        contribution: "Video shooting and content capture.",
        editing: "Handled by the company.",
        aspect: "4/5",
        aspectLabel: "4:5 REEL",
        mediaSrc: "/assets/WhatsApp Video 2026-12-03 at 12.58.23.mp4",
        mediaType: "video",
        placeholderTitle: "02 — Fashion & Apparel",
        placeholderInstruction: "Upload clothing store shoot photograph or video",
      },
      {
        id: "solar-energy",
        number: "03",
        title: "Solar Energy",
        category: "Renewable Energy",
        description: "Promotional video shoot for a solar energy business.",
        contribution: "Video shooting and content capture.",
        editing: "Handled by the company.",
        aspect: "4/5",
        aspectLabel: "4:5 REEL",
        mediaSrc: "/assets/WhatsApp Video 2026-12-01 at 16.52.05.mp4",
        mediaType: "video",
        placeholderTitle: "03 — Solar Energy",
        placeholderInstruction: "Upload on-location solar business shoot media",
      },
      {
        id: "business-promotion",
        number: "04",
        title: "Business Promotion",
        category: "Commercial Shoot",
        description: "Promotional video shoot for another business.",
        contribution: "Video shooting and content capture.",
        editing: "Handled by the company.",
        aspect: "4/5",
        aspectLabel: "4:5 REEL",
        mediaSrc: "/assets/WhatsApp Video 2026-12-01 at 16.52.17.mp4",
        mediaType: "video",
        placeholderTitle: "04 — Business Promotion",
        placeholderInstruction: "Upload promotional shoot photograph or video",
      },
    ] as ExperienceProject[],
  },

  instagram: {
    eyebrow: "INSTAGRAM ACHIEVEMENT",
    bigNumber: "130K+",
    label: "TOTAL VIEWS",
    timeframe: "FIRST 30 DAYS",
    supportingText:
      "Achieved within my first 30 days of building my personal public Instagram account.",
    screenshots: [
      {
        id: "ig-screenshot-1",
        title: "Instagram Profile — @graciiecore",
        aspectLabel: "9:19 MOBILE SCREENSHOT",
        instruction: "Personal public Instagram account showing 1.3L views in 30 days",
        src: "/assets/instagram-profile-graciiecore.jpg",
      },
      {
        id: "ig-screenshot-2",
        title: "Instagram Insights — 144K+ Views (30 Days)",
        aspectLabel: "9:19 MOBILE SCREENSHOT",
        instruction: "Personal account reel performance",
        src: "/assets/WhatsApp Image 2026-12-03 at 12.52.00.jpeg",
      },
    ],
    reels: [
      {
        id: "reel-1",
        number: "01",
        title: "Instagram Reel 01",
        url: "https://www.instagram.com/reel/DUzuk5WiNpR/?psln=MTQwOHExODR1ZmlsNg==",
        videoSrc: "/assets/WhatsApp Video 2026-12-01 at 16.52.05.mp4",
        coverSrc: "",
        placeholderTitle: "Reel 01",
        placeholderInstruction: "Upload 4:5 Reel cover or click Play Reel",
      },
      {
        id: "reel-2",
        number: "02",
        title: "Instagram Reel 02",
        url: "https://www.instagram.com/reel/DWGHH_3iITb/?exln=cDV1Z2VpcW9hM2Jm",
        videoSrc: "/assets/WhatsApp Video 2026-12-01 at 16.52.17.mp4",
        coverSrc: "",
        placeholderTitle: "Reel 02",
        placeholderInstruction: "Upload 4:5 Reel cover or click Play Reel",
      },
      {
        id: "reel-3",
        number: "03",
        title: "Instagram Reel 03",
        url: "https://www.instagram.com/reel/DgW9Yvkxhv0/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
        videoSrc: "/assets/WhatsApp Video 2026-12-01 at 16.56.14.mp4",
        coverSrc: "",
        placeholderTitle: "Reel 03",
        placeholderInstruction: "Upload 4:5 Reel cover or click Play Reel",
      },
      {
        id: "reel-4",
        number: "04",
        title: "Instagram Reel 04",
        url: "https://www.instagram.com/reel/DgZmnkTosML/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
        coverSrc: "",
        placeholderTitle: "Reel 04 Cover",
        placeholderInstruction: "Upload 4:5 Reel cover or click Play Reel",
      },
    ] as InstagramReel[],
  },

  gallery: {
    heading: "Things I've captured.",
    items: [
      {
        id: "gal-1",
        index: "01",
        title: "Behind the Camera — Arch Mirror Study",
        category: "Behind the Scenes",
        proportion: "4/5",
        sizeClass: "large-portrait",
        aspectLabel: "4:5 PORTRAIT",
        mediaSrc: "/assets/WhatsApp Image 2026-12-01 at 16.51.42.jpeg",
        mediaType: "image",
        placeholderTitle: "Arch Mirror Study",
        placeholderInstruction: "Upload high-res 4:5 behind-the-scenes portrait",
      },
      {
        id: "gal-2",
        index: "02",
        title: "Warm Interior — Mirror Frame",
        category: "Personal Experiments",
        proportion: "4/5",
        sizeClass: "supporting-square",
        aspectLabel: "4:5 PORTRAIT",
        mediaSrc: "/assets/WhatsApp Image 2026-12-02 at 12.36.56.jpeg",
        mediaType: "image",
        placeholderTitle: "Warm Interior Portrait",
        placeholderInstruction: "Upload 4:5 personal content frame",
      },
      {
        id: "gal-3",
        index: "03",
        title: "Slate Studio — Creator Capture",
        category: "Visual References",
        proportion: "4/5",
        sizeClass: "supporting-portrait",
        aspectLabel: "4:5 PORTRAIT",
        mediaSrc: "/assets/WhatsApp Image 2026-12-02 at 12.36.57.jpeg",
        mediaType: "image",
        placeholderTitle: "Slate Studio Frame",
        placeholderInstruction: "Upload 4:5 visual direction portrait",
      },
      {
        id: "gal-4",
        index: "04",
        title: "Outdoor Location — Candid Moment",
        category: "Behind the Scenes",
        proportion: "4/5",
        sizeClass: "large-portrait",
        aspectLabel: "4:5 PORTRAIT",
        mediaSrc: "/assets/WhatsApp Image 2026-12-02 at 12.36.58.jpeg",
        mediaType: "image",
        placeholderTitle: "Outdoor Candid Frame",
        placeholderInstruction: "Upload 4:5 outdoor location photograph",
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
