import { getCollection } from 'astro:content';
import { profile } from '../config/profile';

const pages = [
  { title: 'Home', url: '/', text: 'Java backend engineer technical lead Spring Boot distributed systems' },
  { title: 'About Me', url: '/about/', text: 'About professional background and engineering' },
  { title: 'Professional Experience', url: '/experience/', text: `Experience roles responsibilities ${profile.experience} ${profile.companies.map(({ name }) => name).join(' ')}` },
  { title: 'Technical Expertise', url: '/expertise/', text: 'Java Spring Boot Kafka Redis MySQL AWS Kubernetes' },
  { title: 'Engineering Projects', url: '/projects/', text: 'Planned backend engineering projects' },
  { title: 'System Design', url: '/system-design/', text: 'System design' },
  { title: 'Engineering Case Studies', url: '/case-studies/', text: 'Engineering architecture case studies' },
  { title: 'API Playground', url: '/api/', text: 'OpenAPI Postman API examples' },
  { title: 'Résumé', url: '/resume/', text: 'Résumé placeholder' },
  { title: 'Contact', url: '/contact/', text: 'Contact email GitHub LinkedIn' },
];

export async function GET() {
  const projects = await getCollection('projects');
  const blog = await getCollection('blog', ({ data }) => !data.draft);
  const knowledge = await getCollection('knowledge', ({ data }) => !data.draft);
  const content = [
    ...pages,
    ...projects.map(({ id, data }) => ({ title: data.title, url: `/projects/${id}/`, text: `${data.description} ${data.status} ${data.stack.join(' ')}` })),
    ...[...blog, ...knowledge].map(({ id, collection, data, body }) => ({ title: data.title, url: `/${collection}/${id}/`, text: `${data.description} ${data.category} ${data.tags.join(' ')} ${body}` })),
  ];
  return new Response(JSON.stringify(content), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
