export const contactInfo = {
  name: 'M. DONGMO Junior',
  location: 'Douala, Cameroun',
  email: 'dongmojunior010@gmail.com',
  phones: [
    {
      label: 'Téléphone principal',
      displayNumber: '672 40 92 80',
      number: '672409280',
      internationalNumber: '+237672409280',
    },
    {
      label: 'Deuxième contact',
      displayNumber: '698 64 07 95',
      number: '698640795',
      internationalNumber: '+237698640795',
    },
  ],
  whatsapp: {
    number: '237672409280',
    displayNumber: '672 40 92 80',
    message:
      "Bonjour Junior, je vous contacte depuis votre portfolio. J'aimerais échanger avec vous au sujet de...",
  },
  socialLinks: {
    github: 'https://github.com/DONGMO-JUNIOR',
    instagram: '',
    linkedin: '',
    facebook: '',
    tiktok: '',
  },
} as const;

export const whatsappHref = (): string =>
  `https://wa.me/${contactInfo.whatsapp.number}?text=${encodeURIComponent(contactInfo.whatsapp.message)}`;

export const configuredSocialLinks = Object.entries(contactInfo.socialLinks)
  .filter(([, url]) => url.trim().length > 0)
  .map(([network, url]) => ({
    network: network === 'github' ? 'GitHub' : network.charAt(0).toUpperCase() + network.slice(1),
    url,
  }));
