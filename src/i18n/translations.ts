export type Locale = "en" | "km";

export const locales: Locale[] = ["en", "km"];

export const translations = {
  en: {
    nav: {
      skipToContent: "Skip to main content",
      primaryLabel: "Primary",
      home: "Home",
      about: "About",
      explore: "Explore",
      contactCta: "Get in touch",
      toggleMenu: "Toggle menu",
    },
    theme: {
      toggle: "Toggle color theme",
      switchToDark: "Switch to dark theme",
      switchToLight: "Switch to light theme",
    },
    language: {
      toggle: "Switch to Khmer",
    },
    home: {
      status: "Open to opportunities",
      greeting: "Hi, I'm",
      exploreCta: "Explore my work",
      contactCta: "Get in touch",
      focusItems: [
        {
          label: "Frontend & UI",
          detail: "React, Next.js, Vue & Nuxt",
        },
        {
          label: "Backend & Architecture",
          detail: "Spring Boot, REST APIs & Microservices",
        },
        {
          label: "DevOps & Deployment",
          detail: "Docker, Linux, VPS & CI/CD",
        },
      ],
    },
    about: {
      eyebrow: "01 / Profile",
      heading: "About Me",
      subtitle: "Background, contact details, and academic foundation.",
      contactHeading: "Contact & Links",
      location: "Location",
      email: "Email",
      phone: "Phone",
      education: "Education",
      reveal: "Click to reveal",
      copy: "Copy",
      copied: "Copied",
    },
    explore: {
      eyebrow: "02 / Capabilities",
      heading: "Explore",
      subtitle: "Core technical stack, notable milestones, and certifications.",
      skills: "Technical Stack",
      allCategories: "All",
      frontend: "Frontend",
      backend: "Backend",
      architecture: "Architecture",
      databases: "Databases",
      tools: "Tools",
      achievements: "Achievements & Projects",
      certificates: "Certificates",
    },
    footer: {
      rights: "All rights reserved.",
      backToTop: "Back to top",
    },
  },
  km: {
    nav: {
      skipToContent: "រំលងទៅខ្លឹមសារចម្បង",
      primaryLabel: "ការរុករកចម្បង",
      home: "ទំព័រដើម",
      about: "អំពីខ្ញុំ",
      explore: "ស្វែងយល់",
      contactCta: "ទំនាក់ទំនងមកខ្ញុំ",
      toggleMenu: "ប្តូរម៉ឺនុយ",
    },
    theme: {
      toggle: "ប្តូរផ្ទៃពណ៌",
      switchToDark: "ប្តូរទៅម៉ូតងងឹត",
      switchToLight: "ប្តូរទៅម៉ូតភ្លឺ",
    },
    language: {
      toggle: "ប្តូរទៅភាសាអង់គ្លេស",
    },
    home: {
      status: "បើកទទួលឱកាសការងារ",
      greeting: "សួស្តី ខ្ញុំឈ្មោះ",
      exploreCta: "មើលការងាររបស់ខ្ញុំ",
      contactCta: "ទំនាក់ទំនងមកខ្ញុំ",
      focusItems: [
        {
          label: "ផ្នែកខាងមុខ និង UI",
          detail: "React, Next.js, Vue និង Nuxt",
        },
        {
          label: "ផ្នែកខាងក្រោយ និងស្ថាបត្យកម្ម",
          detail: "Spring Boot, REST APIs និង Microservices",
        },
        {
          label: "DevOps និងការដាក់ឱ្យដំណើរការ",
          detail: "Docker, Linux, VPS និង CI/CD",
        },
      ],
    },
    about: {
      eyebrow: "០១ / ប្រវត្តិរូប",
      heading: "អំពីខ្ញុំ",
      subtitle: "ប្រវត្តិសង្ខេប ព័ត៌មានទំនាក់ទំនង និងការសិក្សា។",
      contactHeading: "ទំនាក់ទំនង និងតំណភ្ជាប់",
      location: "ទីតាំង",
      email: "អ៊ីមែល",
      phone: "លេខទូរស័ព្ទ",
      education: "ការសិក្សា",
      reveal: "ចុចដើម្បីមើល",
      copy: "ចម្លង",
      copied: "បានចម្លង",
    },
    explore: {
      eyebrow: "០២ / សមត្ថភាព",
      heading: "ស្វែងយល់",
      subtitle: "បច្ចេកវិទ្យាស្នូល សមិទ្ធផល និងវិញ្ញាបនបត្រ។",
      skills: "ជំនាញបច្ចេកវិទ្យា",
      allCategories: "ទាំងអស់",
      frontend: "ផ្នែកខាងមុខ",
      backend: "ផ្នែកខាងក្រោយ",
      architecture: "ស្ថាបត្យកម្ម",
      databases: "មូលដ្ឋានទិន្នន័យ",
      tools: "ឧបករណ៍",
      achievements: "សមិទ្ធផល និងគម្រោង",
      certificates: "វិញ្ញាបនបត្រ",
    },
    footer: {
      rights: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
      backToTop: "ត្រឡប់ទៅខាងលើ",
    },
  },
} as const;

export type Dictionary = (typeof translations)[Locale];
