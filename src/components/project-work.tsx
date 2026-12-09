import { Activity, ArrowUpRight, Braces, ImageIcon, Layers3 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { disciplines } from '@/data/profile';
import type { Project } from '@/data/projects';

export function ProjectArtwork({ project }: { project: Project }) {
  if (project.cover) {
    return <div className={`project-art project-art-image project-art-${project.category}`}>
      <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(max-width: 620px) 95vw, (max-width: 1023px) 48vw, 390px" />
    </div>;
  }
  const Icon = { mechanical: Activity, software: Braces, design: ImageIcon }[project.category];
  return <div className={`project-art project-art-symbol project-art-${project.category}`} aria-hidden="true">
    <div className="art-ring"><div><Icon size={58} strokeWidth={1.15} /></div></div>
    <Layers3 size={15} className="art-corner" />
  </div>;
}

export function ProjectCard({ project }: { project: Project }) {
  const category = disciplines.find(({ key }) => key === project.category);
  const skills = [...(project.technologies || []), ...(project.tools || [])].slice(0, 3);
  return <article className="project-card" data-scroll-reveal="">
    <Link href={`/projects/${project.slug}`} className="project-card-link">
      <ProjectArtwork project={project} />
      <div className="project-card-copy">
        <p className="eyebrow">{category?.name}{project.type && <><span className="meta-divider" />{project.type}</>}</p>
        <div className="project-card-title"><h3>{project.title}</h3><ArrowUpRight size={20} aria-hidden /></div>
        <p>{project.description}</p>
        {skills.length > 0 && <ul className="pills" aria-label="Technologies and tools">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>}
      </div>
    </Link>
  </article>;
}
