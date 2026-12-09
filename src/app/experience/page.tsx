import { Competencies, ContactCta, DownloadCv, PageIntro, SectionHeading, Timeline } from '@/components/site-content';
import { education, skillGroups } from '@/data/profile';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta('Experience & Education', 'Professional experience in fleet operations, mechanical engineering, automotive maintenance and engineering education.', '/experience');

export default function ExperiencePage() {
  return <>
    <PageIntro kicker="Career" title="Experience & Education" detail="My path through vehicle maintenance, facility inspections and fleet operations."><div className="page-actions"><DownloadCv /></div></PageIntro>
    <section className="wrap section"><SectionHeading title="Professional experience" /><Timeline /></section>
    <section className="section section-band"><div className="wrap split-section">
      <div><SectionHeading title="Education" /><div className="profile-note" data-scroll-reveal=""><p className="eyebrow">{education.graduation}</p><h3>{education.school}</h3><p>{education.degree}</p><p>{education.location}</p></div></div>
      <div><SectionHeading title="Professional development" /><div className="profile-note" data-scroll-reveal=""><p className="eyebrow">Completed</p><h3>National Youth Service Corps</h3><p>National service in Nigeria.</p></div></div>
    </div></section>
    <section className="wrap section"><SectionHeading title="Technical competencies" /><Competencies groups={skillGroups} /></section>
    <ContactCta />
  </>;
}
