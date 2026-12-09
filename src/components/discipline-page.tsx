import { ArrowUpRight, Check } from 'lucide-react';
import { type Discipline } from '@/data/profile';
import { PageIntro, SectionHeading, disciplineIcons } from './site-content';
import type { ReactNode } from 'react';

export function DisciplineHero({ discipline, children }: { discipline: Discipline; children?: ReactNode }) {
  const Icon = disciplineIcons[discipline.key];
  return <PageIntro kicker={discipline.name} title={discipline.headline} detail={discipline.intro} tone={discipline.key}>
    <div className="page-actions">{children}</div>
    <div className="discipline-hero-diagram" aria-hidden="true"><div><Icon size={98} strokeWidth={0.8} /></div><ArrowUpRight size={20} /></div>
  </PageIntro>;
}

export function ServiceList({ title, discipline }: { title: string; discipline: Discipline }) {
  return <section className="section section-band"><div className="wrap">
    <SectionHeading title={title} />
    <ul className="service-list">{discipline.services.map((service) => <li key={service} data-scroll-reveal=""><Check size={17} aria-hidden /> {service}</li>)}</ul>
  </div></section>;
}
