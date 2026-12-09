import { DisciplineHero, ServiceList } from '@/components/discipline-page';
import { ImageGallery } from '@/components/image-gallery';
import { ProjectCard } from '@/components/project-work';
import { Competencies, ContactCta, DownloadCv, SectionHeading, Timeline, WorkLink } from '@/components/site-content';
import { disciplines, education, skillGroups } from '@/data/profile';
import { concepts, hospitalProject } from '@/data/projects';
import { pageMeta } from '@/lib/site';

const discipline = disciplines[0];
export const metadata = pageMeta(discipline.name, 'Mechanical engineering work in fleet maintenance, equipment inspection, automotive diagnostics and hospital energy analysis.', discipline.href);

export default function MechanicalPage() {
  const drawings = concepts.flatMap((project) => project.cover ? [project.cover] : []);
  return <>
    <DisciplineHero discipline={discipline}><DownloadCv>Download Engineering CV</DownloadCv></DisciplineHero>
    <ServiceList title="Engineering practice" discipline={discipline} />
    <section className="wrap section split-section research-feature">
      <div><SectionHeading kicker="Academic research" title="Energy Analysis of a Hospital" /><p className="lede" data-scroll-reveal="">{hospitalProject.description}</p><WorkLink href={`/projects/${hospitalProject.slug}`}>Read the case study</WorkLink></div>
      <ProjectCard project={hospitalProject} />
    </section>
    <section className="section section-band"><div className="wrap">
      <SectionHeading kicker="Illustrative CAD Concepts" title="Mechanical Design Gallery" detail="Three drawings created for CAD practice. Open any drawing to inspect its geometry." />
      <ImageGallery images={drawings} title="Illustrative CAD Concepts" />
      <div className="concept-notes">{concepts.map((project) => <article key={project.id} data-scroll-reveal=""><h3>{project.title}</h3><p>{project.description}</p><WorkLink href={`/projects/${project.slug}`}>Drawing details</WorkLink></article>)}</div>
    </div></section>
    <section className="wrap section"><SectionHeading title="Engineering experience" action={<WorkLink href="/experience">Experience and education</WorkLink>} /><Timeline /></section>
    <section className="section section-band"><div className="wrap split-section">
      <div><SectionHeading title="Tools and competencies" /><Competencies groups={[skillGroups[0]]} /></div>
      <div><SectionHeading title="Education & service" /><div className="profile-note" data-scroll-reveal=""><h3>{education.school}</h3><p>{education.degree}</p><p>{education.location} · Graduated {education.graduation}</p><p>National Youth Service Corps completed.</p><DownloadCv>Download Engineering CV</DownloadCv></div></div>
    </div></section>
    <ContactCta />
  </>;
}
