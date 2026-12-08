import type { Project } from './projects';

export const softwareProjects: Project[] = [
  {
    id: 'software-01',
    slug: 'followwatch',
    title: 'FollowWatch',
    category: 'software',
    description: 'An application designed to track changes in an X account’s follower list over time.',
    overview: 'FollowWatch is designed to compare follower snapshots and display additions, departures and audience trends. Its repository documents an official OAuth connection and a mock provider for local demonstrations.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Recharts', 'PostgreSQL', 'Prisma'],
    features: ['Follower snapshots and comparisons', 'Audience trend charts', 'Official X OAuth connection and local mock data'],
    repositoryUrl: 'https://github.com/Adehex/followwatch',
    sections: [
      { title: 'Problem', text: 'A follower total gives an account owner a count. Understanding how that audience changes requires a record of who joined or left between checks.' },
      { title: 'Approach', text: 'The application compares saved snapshots and charts changes across them. Access to the live follower list depends on the X API plan.' },
    ],
    featured: true,
  },
  {
    id: 'software-02',
    slug: 'the-light-music-institute',
    title: 'The Light Music Institute',
    category: 'software',
    description: 'A digital music academy platform with dedicated student, teacher and admin workflows.',
    overview: 'The public repository documents an early implementation of an academy platform. It brings together course browsing and enrollment, lesson progress and separate views for students, teachers and administrators.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Zod'],
    features: ['Course catalog and enrollment', 'Lesson completion tracking', 'Role-specific dashboards and workflows'],
    repositoryUrl: 'https://github.com/Adehex/timi',
    sections: [
      { title: 'Problem', text: 'A music academy needs to organize courses and lessons, track student progress and give staff access to the workflows they manage.' },
      { title: 'Approach', text: 'The application organizes these workflows around courses, modules and lessons, with dedicated dashboards for each role.' },
    ],
  },
  {
    id: 'software-03',
    slug: 'demic-structures',
    title: 'Demic Structures',
    category: 'software',
    description: 'A construction company website with an area for managing published content.',
    overview: 'The repository identifies Demic Structures as a construction company landing page. Its documentation describes a management interface for uploading photos and videos and publishing site updates.',
    technologies: ['React', 'Vite', 'Vercel Blob'],
    features: ['Construction company landing page', 'Photo and video uploads', 'Content publishing workflow'],
    repositoryUrl: 'https://github.com/Adehex/demic_structures',
    sections: [
      { title: 'Problem', text: 'A construction business needs a place to present its work and keep project media up to date.' },
      { title: 'Approach', text: 'The project pairs the public landing page with a management area and separate storage for published content and media.' },
    ],
  },
];
