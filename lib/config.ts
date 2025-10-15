// Dream Auto Fix - Configuration
export const config = {
  site: {
    name: 'Dream Auto Fix',
    description: 'Dream Auto Fix - Service auto profesional în București. Reparații motor, revizii, schimb ulei, diagnosticare și multe altele.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://dreamautofix.ro',
  },
  contact: {
    phone: process.env.NEXT_PUBLIC_PHONE || '0727034384',
    email: process.env.NEXT_PUBLIC_EMAIL || 'contact@dreamautofix.ro',
    address: process.env.NEXT_PUBLIC_ADDRESS || 'Bulevardul Iuliu Maniu 564, București 061129',
  },
  social: {
    facebook: 'https://facebook.com/dreamautofix',
    instagram: 'https://instagram.com/dreamautofix',
    youtube: 'https://youtube.com/@dreamautofix',
  },
  googleMaps: {
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.877893678587!2d25.9812026!3d44.4356669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b2016af774532b%3A0x6a96031708c3ab39!2sDream%20auto%20fix!5e0!3m2!1sen!2sro!4v1760523582828!5m2!1sen!2sro',
  },
  business: {
    workingHours: {
      weekdays: '08:00 - 18:00',
      saturday: '08:00 - 14:00',
      sunday: 'Închis',
    },
    services: [
      'Reparații motor',
      'Revizii tehnice',
      'Schimb ulei',
      'Diagnosticare',
      'Service frâne',
      'Service climatizare',
      'Service rapid',
    ],
  },
}
