import type { Category } from './profile';
import { designProjects } from './design-projects';
import { mechanicalConcepts } from './mechanical-concepts';
import { softwareProjects } from './software-projects';

export type ProjectImage = { src: string; alt: string; width: number; height: number };
export type ProjectType = 'Professional project' | 'Academic research' | 'Personal project' | 'Illustrative CAD Concept';

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: Category;
  type?: ProjectType;
  description: string;
  overview: string;
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  technologies?: string[];
  tools?: string[];
  features?: string[];
  sections?: { title: string; text: string }[];
  date?: string;
  liveUrl?: string;
  repositoryUrl?: string;
  attribution?: string;
  designCategories?: string[];
  featured?: boolean;
};

export const hospitalProject: Project = {
  id: 'mech-01',
  slug: 'energy-analysis-of-a-hospital',
  title: 'Energy Analysis of a Hospital',
  category: 'mechanical',
  type: 'Academic research',
  description: 'Final-year research into hospital energy use, equipment performance and opportunities to reduce waste.',
  overview: 'This final-year project focused on how a hospital uses energy and where efficiency might be improved. The research brings together energy consumption, equipment performance and the practical requirements of a healthcare facility.',
  tools: ['Energy analysis', 'Equipment performance'],
  featured: true,
  sections: [
    { title: 'Research background and problem', text: 'A hospital needs reliable energy for patient care and day-to-day operations. Investigating where energy is used and where it may be wasted can help identify improvements while preserving service continuity.' },
    { title: 'Research objectives', text: 'Assess energy consumption, investigate potential sources of energy wastage, evaluate the energy performance of equipment and consider measures that could improve efficiency.' },
    { title: 'Consumption and equipment assessment', text: 'The study focused on energy use, equipment energy performance and potential wastage. The underlying dataset, measurement period and assessment method were unavailable for this case study.' },
    { title: 'Efficiency opportunities and recommendations', text: 'Equipment performance and operating practices are potential areas to investigate when planning efficiency improvements. The original recommendations and measured results are unavailable for this case study.' },
  ],
};

export const projects: Project[] = [hospitalProject, ...softwareProjects, ...designProjects, ...mechanicalConcepts];
export const concepts = mechanicalConcepts;
