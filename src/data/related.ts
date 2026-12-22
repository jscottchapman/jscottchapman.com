import { servicePages } from './services';

export function servicesForProject(slug: string) {
  return servicePages.filter(service => service.examples.some(example => example.project === slug));
}

export function servicesForEntry(data: { projects: string[]; services?: string[] }) {
  const { projects, services } = data;
  if (services !== undefined) return servicePages.filter(service => services.includes(service.slug));
  const related = new Set(projects.flatMap(servicesForProject));
  return servicePages.filter(service => related.has(service));
}
