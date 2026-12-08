import { PageIntro, ContactCta, SectionHeading } from '@/components/site-content';
import { ProjectBrowser } from '@/components/project-browser';
import { ProjectCard } from '@/components/project-work';
import { projects } from '@/data/projects';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta('Projects', 'Browse engineering research, software projects and graphic design case studies from Adekunle Akinyosoye.', '/projects');

export default function ProjectsPage() {
  return <>
    <PageIntro kicker="Portfolio" title="Projects" detail="A collection of engineering research, software applications, visual design and illustrative CAD concepts." />
    <section className="wrap section">
      <SectionHeading title="Browse the work" />
      <ProjectBrowser entries={projects.map((project) => ({ project, card: <ProjectCard project={project} /> }))} />
    </section>
    <ContactCta />
  </>;
}
