import { getCollection } from 'astro:content';

export async function entriesFor(project?: string) {
  const entries = await getCollection(
    'log',
    ({ data }) => !data.draft && (!project || data.projects.includes(project))
  );
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function dateLabel(date: Date, short = false) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: short ? 'short' : 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
