import { ArrowDownRight, ArrowUpRight, MapPin, ScanLine } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Competencies, ContactCta, disciplineIcons, DownloadCv, SectionHeading, SocialLinks, Timeline, WorkLink } from '@/components/site-content';
import { ProjectBrowser } from '@/components/project-browser';
import { ProjectCard } from '@/components/project-work';
import { disciplines, education, profile, skillGroups } from '@/data/profile';
import { projects } from '@/data/projects';
import { pageMeta, siteDescription } from '@/lib/site';

export const metadata = {
  ...pageMeta('Engineering, Software & Design', siteDescription, '/'),
  title: { absolute: 'Adekunle Akinyosoye | Engineering, Software & Design' },
};

export default function Home() {
  const featured = projects.filter((project) => project.featured);

  return <>
    <section className="home-hero">
      <div className="wrap hero-inner">
        <div className="hero-copy enter">
          <p className="eyebrow hero-identity"><span /> Hello, I’m Adekunle Akinyosoye.</p>
          <h1><span>One Mind.</span><span>Three Disciplines.</span><span className="hero-accent">Endless Possibilities.</span></h1>
          <p className="lede">I am a multidisciplinary professional combining mechanical engineering, software development and visual design to create practical, innovative and impactful solutions.</p>
          <div className="hero-actions"><Link className="button" href="/projects">Explore My Work <ArrowUpRight size={18} aria-hidden /></Link><DownloadCv /></div>
          <div className="hero-social"><SocialLinks /><span><MapPin size={14} aria-hidden /> {profile.location}</span></div>
        </div>
        <figure className="hero-portrait">
          <div className="portrait-frame">
            {profile.portrait ? <Image src={profile.portrait} alt="Portrait of Adekunle Akinyosoye" fill loading="eager" fetchPriority="high" sizes="(max-width: 720px) 92vw, (max-width: 1100px) 43vw, 500px" /> : <div className="portrait-monogram" aria-hidden="true"><span>AA</span><ScanLine size={25} /></div>}
            <span className="frame-corner top-left" aria-hidden="true" /><span className="frame-corner bottom-right" aria-hidden="true" />
          </div>
          <figcaption><span>Engineering / Software / Design</span><ArrowDownRight size={15} aria-hidden /></figcaption>
        </figure>
      </div>
    </section>

    <section className="wrap section" id="expertise">
      <SectionHeading kicker="Expertise" title="Three ways I solve problems." />
      <div className="expertise-grid">
        {disciplines.map((discipline, index) => {
          const Icon = disciplineIcons[discipline.key];
          return <Link className={`discipline-card discipline-card-${discipline.key}`} key={discipline.key} href={discipline.href}>
            <div className="discipline-visual" aria-hidden="true"><span className="discipline-number">0{index + 1}</span><div className="discipline-symbol"><Icon strokeWidth={1.15} size={47} /></div><ArrowUpRight className="discipline-arrow" size={20} /></div>
            <div className="discipline-copy"><h3>{discipline.name}</h3><p>{discipline.summary}</p><ul className="pills">{discipline.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>
          </Link>;
        })}
      </div>
    </section>

    <section className="section section-band"><div className="wrap">
      <SectionHeading kicker="Selected work" title="Featured Projects" action={<WorkLink href="/projects">View all projects</WorkLink>} />
      <ProjectBrowser entries={featured.map((project) => ({ project, card: <ProjectCard project={project} /> }))} searchable={false} />
    </div></section>

    <section className="wrap section split-section">
      <div><SectionHeading kicker="About me" title={profile.tagline} /><p className="lede">Engineering shapes how I analyse a problem. Software lets me build tools that address it. Graphic design helps me make the result clear and useful to the people it’s for.</p><WorkLink href="/about">More about me</WorkLink></div>
      <div className="profile-note"><span className="eyebrow"><span /> Education</span><h3>{education.school}</h3><p>{education.degree}</p><p className="eyebrow">{education.graduation}</p></div>
    </section>

    <section className="section section-band"><div className="wrap"><SectionHeading kicker="Career" title="Experience & Education" action={<WorkLink href="/experience">View full experience</WorkLink>} /><Timeline compact /></div></section>
    <section className="wrap section"><SectionHeading kicker="Skills" title="Tools and competencies" /><Competencies groups={skillGroups} /></section>
    <ContactCta />
  </>;
}
