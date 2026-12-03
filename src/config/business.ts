export interface BusinessConfig {
  name: string;
  city: string;
  region: string;
  tagline: string;
  announcement: string;
  description: string;
  address: {
    line1: string;
    line2: string;
    note: string;
  };
  hours: {
    days: string;
    shortDays: string;
    time: string;
  };
  phone: string;
  email: string;
  /**
   * Set to a valid international phone number without '+' or spaces (e.g. '919876543210')
   * to enable direct WhatsApp chat links. Leave empty to show the demo notification.
   */
  whatsappNumber: '917078817866';
  whatsappPrefilledMessage: string;
  mapsUrl: string;
  social: {
    instagramLabel: string;
    instagramHandle: string;
    instagramUrl: string;
  };
}

export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'The Pahadi Brew',
  city: 'Dehradun',
  region: 'Uttarakhand',
  tagline: 'A Little Mountain Magic in Every Cup',
  announcement: 'Freshly brewed, locally loved.',
  description:
    'Independent mountain café concept set in the foothills of Dehradun, Uttarakhand.',
  address: {
    line1: 'Plot 14, Old Rajpur Road, Foothill Lane',
    line2: 'Dehradun, Uttarakhand 248009',
    note: 'Concept Location',
  },
  hours: {
    days: 'Monday – Sunday',
    shortDays: 'Mon – Sun',
    time: '8:00 AM – 10:00 PM',
  },
  phone: '+91 70788 17866',
  email: 'hello@thepahadibrew.example',
  whatsappNumber: '',
  whatsappPrefilledMessage: 'Hi, I would like to know more about The Pahadi Brew.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Old+Rajpur+Road+Dehradun+Uttarakhand+248009',
  social: {
    instagramLabel: 'Instagram',
    instagramHandle: '@thepahadibrew.dehradun',
    instagramUrl: '',
  },
};

export function getWhatsAppHref(config: BusinessConfig = BUSINESS_CONFIG): string | null {
  const digits = config.whatsappNumber.replace(/\D/g, '');
  if (!digits || /^0+$/.test(digits)) {
    return null;
  }
  const encoded = encodeURIComponent(config.whatsappPrefilledMessage);
  return `<a href="https://wa.me/${digits}?text=${encoded}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>`;
}
