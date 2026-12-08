import Link from 'next/link';
import { PageIntro, WorkLink } from '@/components/site-content';

export default function NotFound() {
  return <PageIntro kicker="404" title="Page not found" detail="The page may have moved. You can return home or browse the portfolio.">
    <div className="page-actions"><Link className="button" href="/">Back to home</Link><WorkLink href="/projects">Explore projects</WorkLink></div>
  </PageIntro>;
}
