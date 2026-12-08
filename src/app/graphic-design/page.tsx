import { DisciplineHero, ServiceList } from '@/components/discipline-page';
import { ProjectBrowser } from '@/components/project-browser';
import { ProjectCard } from '@/components/project-work';
import { ContactCta, SectionHeading } from '@/components/site-content';
import { designProjects } from '@/data/design-projects';
import { disciplines } from '@/data/profile';
import { pageMeta } from '@/lib/site';

const discipline = disciplines[2];
export const metadata = pageMeta(discipline.name, 'Explore brand identities, packaging, flyers, billboards and digital design by Adekunle Akinyosoye.', discipline.href);

export default function DesignPage() {
  return <>
    <DisciplineHero discipline={discipline}><a href="#design-work" className="button">Explore designs</a></DisciplineHero>
    <section className="wrap section" id="design-work">
      <SectionHeading kicker="Design portfolio" title="Selected Design Work" />
      <ProjectBrowser design entries={designProjects.map((project) => ({ project, card: <ProjectCard project={project} /> }))} />
    </section>
    <ServiceList title="Creative services" discipline={discipline} />
    <ContactCta />
  </>;
}
