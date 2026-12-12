import { sheets } from '../sheets';
import { projects, site } from '../site';

export function GET() {
  const technologies = sheets
    .slice(1)
    .map(({ title, tools }) => `- ${title}: ${tools.join(', ')}`)
    .join('\n');
  const projectLinks = projects
    .filter(({ url }) => url)
    .map(({ name, url, category }) => `- [${name}](${url}): ${category}.`)
    .join('\n');

  const text = `# ${site.name} - ${site.jobTitle}

> ${site.description}

Technology stack:

${technologies}

## Portfolio

- [Overview](${site.url}): Introduction and technology stack.
- [Selected work](${site.url}#work): ${projects.map(({ name }) => name).join(', ')}.
- [Experience](${site.url}#experience): Full-stack development at ${site.employer} and earlier freelance work.
- [Contact](${site.url}#contact): Email and professional profiles.

## External links

- [GitHub](${site.github}): Public repositories.
- [LinkedIn](${site.linkedin}): Professional profile.
${projectLinks}
`;

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
