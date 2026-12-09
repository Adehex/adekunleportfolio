import Image from 'next/image';
import { Competencies, ContactCta, DownloadCv, PageIntro, SectionHeading, WorkLink } from '@/components/site-content';
import { disciplines, education, profile, skillGroups } from '@/data/profile';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta('About', 'Get to know Adekunle Akinyosoye, a Lagos-based mechanical engineer, software engineer and graphic designer.', '/about');

export default function AboutPage() {
  return <>
    <PageIntro kicker="About me" title="Adekunle Akinyosoye" detail={profile.tagline}><div className="page-actions"><DownloadCv /></div></PageIntro>
    <section className="wrap section split-section about-story">
      <div>
        <SectionHeading title="My professional journey" />
        <div className="prose" data-scroll-reveal="">
          <p>I’m a multidisciplinary professional with a background in Mechanical Engineering and a passion for technology and visual design.</p>
          <p>I graduated from {education.school} with a {education.degree}. My engineering work has given me practical experience in machine maintenance, equipment inspection, automotive diagnostics, fleet operations and technical problem-solving.</p>
          <p>I also develop websites and applications, and create visual identities and materials that help businesses communicate clearly.</p>
        </div>
        <WorkLink href="/experience">Explore my experience</WorkLink>
      </div>
      {profile.portrait && <figure className="about-portrait" data-scroll-reveal=""><Image src={profile.portrait} fill alt="Portrait of Adekunle Akinyosoye" sizes="(max-width: 720px) 90vw, 490px" /></figure>}
    </section>
    <section className="section section-band"><div className="wrap split-section">
      <div><SectionHeading title="How I work" /><p className="lede">I start by understanding the problem and who it affects. Then I use technical analysis and design to make the solution practical and easy to use.</p><h3 className="subheading">Career interests</h3><p className="lede">Equipment reliability, energy efficiency, business software and visual identity.</p></div>
      <div className="profile-note" data-scroll-reveal=""><p className="eyebrow"><span /> Education</p><h3>{education.school}</h3><p>{education.degree}</p><p>{education.location} · {education.graduation}</p><p>National Youth Service Corps completed.</p></div>
    </div></section>
    <section className="wrap section"><SectionHeading title="Areas of expertise" /><div className="expertise-links">{disciplines.map((item) => <WorkLink key={item.key} href={item.href}>{item.name}</WorkLink>)}</div></section>
    <section className="wrap section compact-top"><SectionHeading title="Technical skills" /><Competencies groups={skillGroups} /></section>
    <ContactCta />
  </>;
}
