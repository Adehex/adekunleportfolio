import { ArrowRight, ArrowUp, ArrowUpRight, Code2, Download, Github, Linkedin, Mail, MapPin, PenTool, Settings2 } from 'lucide-react';
import Link from 'next/link';
import { type Category, disciplines, experience, profile } from '@/data/profile';
import type { ReactNode } from 'react';

export const disciplineIcons = { mechanical: Settings2, software: Code2, design: PenTool };

export function SocialLinks() {
  return <div className="socials">
    <a href={profile.github} aria-label="GitHub"><Github size={18} aria-hidden /></a>
    <a href={profile.linkedin} aria-label="LinkedIn"><Linkedin size={18} aria-hidden /></a>
    <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} aria-hidden /></a>
  </div>;
}

export function DownloadCv({ children = 'Download CV' }: { children?: ReactNode }) {
  if (!profile.cv) return null;
  return <a className="button button-outline" href={profile.cv} download><Download size={17} aria-hidden /> {children}</a>;
}

export function SectionHeading({ kicker, title, detail, action }: { kicker?: string; title: string; detail?: string; action?: ReactNode }) {
  return <div className="section-heading" data-scroll-reveal=""><div>{kicker && <p className="eyebrow"><span /> {kicker}</p>}<h2>{title}</h2>{detail && <p className="lede">{detail}</p>}</div>{action}</div>;
}

export function PageIntro({ kicker, title, detail, tone, children }: { kicker: string; title: string; detail?: string; tone?: Category; children?: ReactNode }) {
  return <section className={`page-intro ${tone ? `page-intro-${tone}` : ''}`}>
    <span className="grid-reflection" aria-hidden="true" />
    <div className="wrap enter"><p className="eyebrow"><span /> {kicker}</p><h1>{title}</h1>{detail && <p className="lede">{detail}</p>}{children}</div>
  </section>;
}

export function Timeline({ compact = false }: { compact?: boolean }) {
  return <ol className="timeline">
    {experience.map((item) => <li key={item.company} data-scroll-reveal="">
      <p className="eyebrow timeline-date">{item.period}</p>
      <div><h3>{item.company}</h3><p className="timeline-role">{item.role}</p>
      {!compact && <ul>{item.duties.map((duty) => <li key={duty}>{duty}</li>)}</ul>}</div>
    </li>)}
  </ol>;
}

export function Competencies({ groups }: { groups: { title: string; items: readonly string[] }[] }) {
  return <div className="competencies">{groups.map(({ title, items }) => <article key={title} data-scroll-reveal=""><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>;
}

export function ContactCta() {
  return <section className="wrap section"><div className="contact-cta" data-scroll-reveal="">
    <div><p className="eyebrow"><span /> Get in touch</p><h2>Great Ideas Deserve Great Execution.</h2><p>Whether it’s an engineering opportunity, a digital product or a creative project, I’m open to meaningful conversations and collaborations.</p></div>
    <div className="cta-actions"><Link className="button" href="/contact">Let’s Talk <ArrowUpRight size={17} aria-hidden /></Link><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
  </div></section>;
}

export function Footer() {
  return <footer className="footer"><div className="wrap">
    <div className="footer-grid">
      <div><Link className="wordmark" href="/">ADEKUNLE<span>.</span></Link><p>Engineered with precision. Built with purpose. Designed with creativity.</p><SocialLinks /></div>
      <nav aria-label="Portfolio links"><h2>Portfolio</h2><Link href="/about">About</Link><Link href="/projects">Projects</Link><Link href="/experience">Experience</Link><Link href="/contact">Contact</Link></nav>
      <nav aria-label="Areas of expertise"><h2>Expertise</h2>{disciplines.map(({ key, href, name }) => <Link key={key} href={href}>{name}</Link>)}</nav>
      <div><h2>Contact</h2><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.phoneLink}>{profile.phone}</a><p><MapPin size={14} aria-hidden /> {profile.location}</p></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><Link href="/privacy">Privacy Policy</Link><a href="#top">Back to top <ArrowUp size={15} aria-hidden /></a></div>
  </div></footer>;
}

export function WorkLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={16} aria-hidden /></Link>;
}
