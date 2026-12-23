export const siteConfig = {
  author: 'Ariel Caplan',
  title: 'Ariel Caplan',
  description: 'Making work with AI more playful, human, and empowering. Writing and talks by Ariel Caplan.',
  tagline: 'Making work with AI more playful, human, and empowering.',
  url: 'https://amcaplan.ninja',
  email: 'hello@amcaplan.ninja',
  social: {
    linkedin: 'https://www.linkedin.com/in/amcaplan/',
    github: 'https://github.com/amcaplan',
    speakerdeck: 'https://speakerdeck.com/amcaplan',
    twitter: 'https://x.com/amcaplan',
    twitterHandle: '@amcaplan',
  },
  booking: {
    consultation: {
      title: 'Free consultation',
      duration: '45 min',
      location: 'Google Meet',
      description: 'Exploring AI workflows, custom tools, or advisory for your team.',
      url: 'https://cal.com/arielcaplan/free-consultation',
      calLink: 'arielcaplan/free-consultation',
      eventPath: 'contact/book-free-consultation',
    },
    coffee: {
      title: 'Coffee chat',
      duration: '30 min',
      location: 'Google Meet',
      description: 'Casual chat about AI, developer tools, writing, or what you’re building.',
      url: 'https://cal.com/arielcaplan/coffee',
      calLink: 'arielcaplan/coffee',
      eventPath: 'contact/book-coffee-chat',
    },
  },
  web3forms: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '58eddcff-ccba-43a3-9080-b699f418ec5e',
  },
  analytics: {
    goatcounterEndpoint: 'https://amcaplan.goatcounter.com/count',
  },
} as const;

export const personJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.author,
  url: siteConfig.url,
  description: siteConfig.tagline,
  image: new URL('/images/headshot.jpg', siteConfig.url).href,
  sameAs: [
    siteConfig.social.linkedin,
    siteConfig.social.github,
    siteConfig.social.speakerdeck,
    siteConfig.social.twitter,
  ],
};
