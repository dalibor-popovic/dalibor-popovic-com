export const site = {
  url: 'https://daliborpopovic.com/',
  name: 'Dalibor Popovic',
  jobTitle: 'Full-Stack Developer',
  employer: 'Sirius Solutions',
  description:
    'Dalibor Popovic is a full-stack developer in Belgrade, Serbia, building web applications and Shopify apps with C#, .NET, Node.js, React, and TypeScript.',
  github: 'https://github.com/dalibor-popovic',
  linkedin: 'https://www.linkedin.com/in/dalibor-popovic-76603b2a4/',
  email: 'dalibor.popovic64@gmail.com',
};

export const projects = [
  {
    name: 'MustHave Upsell',
    category: 'Shopify app',
    stack: ['React Router', 'Cloudflare Workers', 'D1'] as const,
    description:
      'I built and published a Shopify app that lets merchants offer related products on product pages, in popups, after checkout and on the thank-you page.',
    url: 'https://apps.shopify.com/musthave-upsell',
  },
  {
    name: 'Aviation Classroom Booking',
    category: 'Booking platform',
    stack: ['Next.js', 'NestJS', 'PostgreSQL'] as const,
    description:
      'I built a scheduling platform for an Austrian aviation company. Staff and clients use it to book classrooms for pilot training sessions.',
  },
  {
    name: 'Help Desk CRM',
    category: 'Shopify app',
    stack: ['React', 'TypeScript', 'C#', '.NET', 'Azure'] as const,
    description:
      'At Sirius Solutions, I develop and maintain the customer support interface for a Shopify help desk app.',
  },
  {
    name: 'EV Charges',
    category: 'Electric mobility',
    stack: ['React', 'TypeScript', 'Azure'] as const,
    description:
      'I built reporting and advertising tools for an EV charging and navigation platform, including interfaces for managing real-time data.',
  },
];
