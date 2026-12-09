import { ArrowUpRight, Github } from 'lucide-react';
import { notFound } from 'next/navigation';
import { ImageGallery } from '@/components/image-gallery';
import { ContactCta, PageIntro, SectionHeading, WorkLink } from '@/components/site-content';
import { ProjectArtwork, ProjectCard } from '@/components/project-work';
import { StructuredData } from '@/components/structured-data';
import { disciplines, profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { pageMeta, siteOrigin } from '@/lib/site';

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: RouteProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMeta(project.title, project.description, `/projects/${slug}`);
}

export default async function ProjectPage({ params }: RouteProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const category = disciplines.find((entry) => entry.key === project.category);
  const gallery = project.gallery || (project.cover ? [project.cover] : []);
  const related = projects.filter((item) => item.id !== project.id && item.category === project.category).slice(0, 3);
  const tools = [...(project.technologies || []), ...(project.tools || [])];

  return <>
    <PageIntro tone={project.category} kicker={[category?.name, project.type].filter(Boolean).join(' / ')} title={project.title} detail={project.description}>
      <div className="page-actions"><WorkLink href="/projects">All projects</WorkLink>
        {project.liveUrl && <a className="button" href={project.liveUrl}>Live project <ArrowUpRight size={17} aria-hidden /></a>}
        {project.repositoryUrl && <a className="button button-outline" href={project.repositoryUrl}><Github size={17} aria-hidden /> Source on GitHub</a>}
      </div>
    </PageIntro>
    <section className="wrap section case-overview">
      <div><SectionHeading title="Overview" /><p className="lede">{project.overview}</p>
        {project.date && <p className="eyebrow" style={{ marginTop: '1.25rem' }}>{project.date}</p>}
        {tools.length > 0 && <ul className="pills case-pills">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>}
        {project.features?.length ? <><h3 className="subheading">{project.category === 'design' ? 'Deliverables' : 'Key features'}</h3><ul className="detail-list">{project.features.map((item) => <li key={item}>{item}</li>)}</ul></> : null}
        {project.attribution && <p className="attribution">{project.attribution}</p>}
      </div>
      {!gallery.length && <ProjectArtwork project={project} />}
      {gallery.length > 0 && <ImageGallery images={gallery} title={`${project.title} gallery`} />}
    </section>
    {project.sections?.length ? <section className="section section-band"><div className="wrap case-sections">{project.sections.map(({ title, text }) => <article key={title} data-scroll-reveal=""><h2>{title}</h2><p>{text}</p></article>)}</div></section> : null}
    {related.length > 0 && <section className="wrap section"><SectionHeading title="Related projects" action={category && <WorkLink href={category.href}>View {category.name}</WorkLink>} /><div className="project-grid">{related.map((item) => <ProjectCard key={item.id} project={item} />)}</div></section>}
    <ContactCta />
    <StructuredData data={{
      '@context': 'https://schema.org',
      '@type': project.type === 'Academic research' ? 'ScholarlyArticle' : 'CreativeWork',
      name: project.title,
      description: project.description,
      ...(project.type !== 'Illustrative CAD Concept' && { author: { '@type': 'Person', name: profile.name } }),
      ...(siteOrigin && { url: `${siteOrigin}/projects/${slug}`, ...(project.cover && { image: new URL(project.cover.src, siteOrigin).href }) }),
      ...(project.date && { datePublished: project.date }),
    }} />
  </>;
}
