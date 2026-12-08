import { Github } from 'lucide-react';
import { DisciplineHero, ServiceList } from '@/components/discipline-page';
import { ProjectCard } from '@/components/project-work';
import { Competencies, ContactCta, SectionHeading } from '@/components/site-content';
import { disciplines, profile, softwareStack } from '@/data/profile';
import { softwareProjects } from '@/data/software-projects';
import { pageMeta } from '@/lib/site';

const discipline = disciplines[1];
export const metadata = pageMeta(discipline.name, 'Web development, applications and public software projects by Adekunle Akinyosoye.', discipline.href);

export default function SoftwarePage() {
  return <>
    <DisciplineHero discipline={discipline}><a className="button button-outline" href={profile.github}><Github size={17} aria-hidden /> View GitHub</a></DisciplineHero>
    <section className="wrap section"><SectionHeading kicker="Development" title="Software Projects" /><div className="project-grid">{softwareProjects.map((project) => <ProjectCard key={project.id} project={project} />)}</div></section>
    <section className="wrap section compact-top"><SectionHeading title="Technical stack" /><Competencies groups={softwareStack} /></section>
    <ServiceList title="Development services" discipline={discipline} />
    <ContactCta />
  </>;
}
