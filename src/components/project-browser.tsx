'use client';

import { Search } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useState, type ReactNode } from 'react';
import { disciplines, type Category } from '@/data/profile';
import type { Project } from '@/data/projects';

const ImageGallery = dynamic(() => import('./image-gallery').then((module) => module.ImageGallery));

type Entry = { project: Project; card: ReactNode };

export function ProjectBrowser({ entries, design = false, searchable = true }: { entries: Entry[]; design?: boolean; searchable?: boolean }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const categoryTabs = disciplines.map(({ key, name }) => ({ key, name }));
  const designTabs = [...new Set(entries.flatMap(({ project }) => project.designCategories || []))].sort().map((name) => ({ key: name, name }));
  const tabs = [{ key: 'all', name: 'All' }, ...(design ? designTabs : categoryTabs)];
  const search = query.trim().toLocaleLowerCase();
  const matching = entries.filter(({ project }) => {
    const inCategory = filter === 'all' || (design ? project.designCategories?.includes(filter) : project.category === (filter as Category));
    const categoryName = disciplines.find(({ key }) => key === project.category)?.name;
    return inCategory && [project.title, project.description, categoryName, project.type, ...(project.technologies || []), ...(project.tools || []), ...(project.designCategories || [])].join(' ').toLocaleLowerCase().includes(search);
  });
  const covers = design ? matching.flatMap(({ project }) => project.cover ? [project.cover] : []) : [];

  return <div className="project-browser">
    <div className="browser-controls">
      <div className="filters" role="group" aria-label={design ? 'Design categories' : 'Project categories'}>
        {tabs.map(({ key, name }) => <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{name}</button>)}
      </div>
      {searchable && <label className="search"><Search size={17} aria-hidden /><span className="sr-only">Search projects</span><input type="search" placeholder="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} /></label>}
      {covers.length > 0 && <ImageGallery key={matching.map(({ project }) => project.id).join(',')} images={covers} title="Selected design work gallery" triggerLabel="Open image viewer" />}
    </div>
    <p className="sr-only" role="status">{matching.length} {matching.length === 1 ? 'project' : 'projects'} found.</p>
    <div className={`project-grid ${design ? 'design-grid' : ''}`}>
      {matching.map(({ project, card }) => <div key={project.id}>{card}</div>)}
    </div>
    {matching.length === 0 && <div className="empty-state"><h3>No projects match your selection.</h3><button type="button" onClick={() => { setFilter('all'); setQuery(''); }}>Clear filters</button></div>}
  </div>;
}
