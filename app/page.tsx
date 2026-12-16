import type { Metadata } from 'next';
import Image from 'next/image';
import {
  SiCloudflareworkers,
  SiDotnet,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiReactrouter,
  SiTypescript,
} from 'react-icons/si';
import { TbBrandAzure, TbBrandCSharp, TbDatabase } from 'react-icons/tb';
import PortfolioFrame from './portfolio-frame';
import PaperStack from './paper-stack';
import { sheets } from './sheets';
import { projects, site } from './site';

const { github, linkedin, email } = site;
const newTab = { target: '_blank', rel: 'noopener noreferrer' };
const technologyIcons = {
  'React Router': SiReactrouter,
  'Cloudflare Workers': SiCloudflareworkers,
  D1: TbDatabase,
  'Next.js': SiNextdotjs,
  React: SiReact,
  NestJS: SiNestjs,
  'Node.js': SiNodedotjs,
  PostgreSQL: SiPostgresql,
  TypeScript: SiTypescript,
  'C#': TbBrandCSharp,
  '.NET': SiDotnet,
  Azure: TbBrandAzure,
};
const title = `${site.name} - ${site.jobTitle} in Belgrade`;
const preview = {
  url: '/portfolio.jpg',
  width: 1200,
  height: 630,
  alt: `${site.name} - ${site.jobTitle}, with blue crochet lettering above a mountain range`,
};

export const metadata: Metadata = {
  title,
  alternates: { canonical: site.url },
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  openGraph: {
    type: 'profile',
    siteName: site.name,
    title,
    description: site.description,
    url: site.url,
    images: [preview],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: site.description,
    images: [preview],
  },
};

const profile = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${site.url}#profile`,
  url: site.url,
  name: title,
  description: site.description,
  inLanguage: 'en',
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${site.url}#website`,
    name: site.name,
    url: site.url,
  },
  mainEntity: {
    '@type': 'Person',
    '@id': `${site.url}#person`,
    name: site.name,
    jobTitle: site.jobTitle,
    url: site.url,
    sameAs: [github, linkedin],
    homeLocation: { '@type': 'City', name: 'Belgrade, Serbia' },
    worksFor: { '@type': 'Organization', name: site.employer },
    knowsAbout: sheets.flatMap(({ tools }) => tools),
  },
  mentions: projects.map(({ name, description, url }) => ({
    '@type': 'CreativeWork',
    name,
    description,
    url,
  })),
};

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden='true'
      width='20'
      height='20'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.8'
    >
      <path d={down ? 'M12 3v17m-7-7 7 7 7-7' : 'M5 19 19 5M5 5h14v14'} />
    </svg>
  );
}

function GitHubLink() {
  return (
    <a href={github} className='social-link' aria-label='GitHub' {...newTab}>
      <svg
        aria-hidden='true'
        width='22'
        height='22'
        viewBox='0 0 24 24'
        fill='currentColor'
      >
        <path d='M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.07c-3.06.67-3.71-1.3-3.71-1.3-.5-1.27-1.22-1.61-1.22-1.61-.99-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.47-2.45-.28-5.02-1.22-5.02-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.03 1.12a10.5 10.5 0 0 1 5.5 0c2.1-1.42 3.02-1.12 3.02-1.12.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1.01.75 2.04v3.04c0 .3.2.64.76.53A11 11 0 0 0 12 1Z' />
      </svg>
      <span>GitHub</span> <Arrow />
    </a>
  );
}

function LinkedInLink() {
  return (
    <a href={linkedin} className='social-link' aria-label='LinkedIn' {...newTab}>
      <svg
        aria-hidden='true'
        width='22'
        height='22'
        viewBox='0 0 24 24'
        fill='currentColor'
      >
        <path
          fillRule='evenodd'
          d='M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM4.3 9.5h3.4V20H4.3ZM10 9.5h3.3v1.4a3.7 3.7 0 0 1 3.3-1.7c3.1 0 3.9 2 3.9 4.8v6h-3.4v-5.4c0-1.4-.2-2.5-1.7-2.5s-2 1.1-2 2.5V20H10Z'
        />
      </svg>
      <span>LinkedIn</span> <Arrow />
    </a>
  );
}

function MainContent() {
  return (
    <main>
      <PaperStack>
        <div className='intro'>
          <h1 className='label'>
            <span className='sr-only'>{site.name} - </span>
            {site.jobTitle}
          </h1>
          <div className='embroidery'>
            <Image
              src='/dalibor.webp'
              width={1392}
              height={372}
              alt=''
              unoptimized
              preload
            />
            <Image
              src='/popovic.webp'
              width={1584}
              height={432}
              alt=''
              unoptimized
              preload
            />
          </div>
          <p className='summary'>
            I build web applications <br/> from the
            database to the interface.
          </p>
          <div className='actions'>
            <a className='keycap primary' href='#work'>
              View work
              <svg
                aria-hidden='true'
                width='21'
                height='21'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinejoin='round'
                strokeLinecap='round'
              >
                <path d='M21 5v9H4m5-5-5 5 5 5' />
              </svg>
            </a>
            <GitHubLink />
          </div>
        </div>
      </PaperStack>

      <section
        className='wrap section'
        id='work'
        aria-labelledby='work-title'
        tabIndex={-1}
      >
        <p className='label'>Projects</p>
        <h2 id='work-title'>
          Selected work<span>.</span>
        </h2>
        {projects.map((project, index) => (
          <details key={project.name} name='projects'>
            <summary>
              <h3>
                <span className='keycap' aria-hidden='true'>
                  0{index + 1}
                </span>
                <span>{project.name}</span>
                <span className='category'>{project.category}</span>
              </h3>
            </summary>
            <div className='project-body'>
              <p>{project.description}</p>
              <ul className='mono' aria-label='Technologies'>
                {project.stack.map((technology) => {
                  const Icon = technologyIcons[technology];
                  return (
                    <li key={technology}>
                      <Icon aria-hidden='true' size={20} />
                      {technology}
                    </li>
                  );
                })}
              </ul>
              {project.url && (
                <a className='store' href={project.url} {...newTab}>
                  <Image
                    src='/badge-shopify-app-store-dark.svg'
                    width={166}
                    height={44}
                    alt={`${project.name} on the Shopify App Store`}
                    unoptimized
                  />
                </a>
              )}
            </div>
          </details>
        ))}
      </section>

      <section
        className='wrap section'
        id='experience'
        aria-labelledby='experience-title'
        tabIndex={-1}
      >
        <p className='label'>7+ years in development</p>
        <h2 id='experience-title'>
          Experience<span>.</span>
        </h2>
        <article>
          <p className='mono'>
            <time dateTime='2021-03'>Mar 2021</time> — Present
          </p>
          <div>
            <h3>{site.employer}</h3>
            <p className='role'>{site.jobTitle}</p>
            <p>
              I build and maintain web applications, REST APIs and Shopify apps.
              My work spans customer support, EV charging, and inventory and
              order management for furniture stores.
            </p>
          </div>
        </article>
        <article>
          <p className='mono'>
            <time dateTime='2019-03'>Mar 2019</time> —{' '}
            <time dateTime='2021-03'>Mar 2021</time>
          </p>
          <div>
            <h3>Freelance</h3>
            <p className='role'>Web Developer</p>
            <p>
              I developed responsive landing pages and online stores with a
              focus on speed and usability.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}

export default function Home() {
  return (
    <PortfolioFrame contactIcon={<Arrow down />}>
      <link rel='describedby' href='/llms.txt' />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, '\\u003c'),
        }}
      />
      <MainContent />
      <footer id='contact' aria-labelledby='contact-title' tabIndex={-1}>
        <div className='wrap section'>
          <p className='label'>Contact</p>
          <h2 id='contact-title'>
            Get in touch<span>.</span>
          </h2>
          <a className='email' href={`mailto:${email}`} {...newTab}>
            {email} <Arrow />
          </a>
          <div className='footer-links'>
            <GitHubLink />
            <LinkedInLink />
            <a href='#overview'>
              Back to top <Arrow down />
            </a>
          </div>
        </div>
      </footer>
    </PortfolioFrame>
  );
}
