'use client';

import { ArrowRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeProvider, useTheme } from 'next-themes';
import { useRef, type ReactNode } from 'react';
import { disciplines } from '@/data/profile';

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Contact', href: '/contact' },
];

export function Providers({ children }: { children: ReactNode }) {
  return <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem disableTransitionOnChange>{children}</ThemeProvider>;
}

function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  return <button type="button" className="icon-button theme-button" onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')} aria-label="Toggle light or dark theme">
    <Sun size={17} className="theme-sun" aria-hidden />
    <Moon size={17} className="theme-moon" aria-hidden />
  </button>;
}

export function SiteHeader() {
  const pathname = usePathname();
  const expertise = useRef<HTMLDetailsElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const active = (href: string) => href === '/' ? pathname === href : pathname === href || pathname.startsWith(href + '/');
  const navLink = ({ label, href }: (typeof navigation)[number], mobile = false) => (
    <Link key={href} href={href} prefetch={false} aria-current={active(href) ? 'page' : undefined} onClick={() => { if (mobile) drawer.current?.close(); }}>{label}</Link>
  );
  const close = () => drawer.current?.close();

  return <header className="site-header">
    <div className="wrap nav-row">
      <Link className="wordmark" href="/" prefetch={false} aria-label="Adekunle, home">ADEKUNLE<span>.</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.slice(0, 2).map((item) => navLink(item))}
        <details ref={expertise} className="expertise-menu" onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }} onKeyDown={(event) => {
          if (event.key === 'Escape' && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector('summary')?.focus();
          }
        }}>
          <summary className={disciplines.some(({ href }) => active(href)) ? 'active' : undefined}>Expertise <ChevronDown size={13} aria-hidden /></summary>
          <div className="expertise-panel">{disciplines.map(({ key, name, href }) => <Link key={key} href={href} prefetch={false} aria-current={active(href) ? 'page' : undefined} onClick={() => { if (expertise.current) expertise.current.open = false; }}>{name}<ArrowRight size={14} aria-hidden /></Link>)}</div>
        </details>
        {navigation.slice(2).map((item) => navLink(item))}
      </nav>
      <div className="nav-actions">
        <ThemeButton />
        <Link className="button button-small nav-cta" href="/contact">Let’s Talk <ArrowRight size={15} aria-hidden /></Link>
        <button ref={mobileTrigger} type="button" className="icon-button mobile-trigger" onClick={() => drawer.current?.showModal()} aria-haspopup="dialog" aria-controls="mobile-menu" aria-label="Open navigation"><Menu aria-hidden size={20} /></button>
      </div>
    </div>
    <dialog className="nav-drawer" id="mobile-menu" ref={drawer} aria-labelledby="mobile-menu-title" onClose={() => mobileTrigger.current?.focus()} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <div className="drawer-content">
        <div className="drawer-head"><span className="wordmark" id="mobile-menu-title">ADEKUNLE<span>.</span></span><button className="icon-button" type="button" onClick={close} aria-label="Close navigation"><X size={20} aria-hidden /></button></div>
        <nav aria-label="Mobile navigation">
          {navigation.slice(0, 2).map((item) => navLink(item, true))}
          <div className="drawer-disciplines">
            <span className="eyebrow">Expertise</span>
            {disciplines.map(({ key, name, href }) => <Link key={key} href={href} aria-current={active(href) ? 'page' : undefined} onClick={close}>{name}</Link>)}
          </div>
          {navigation.slice(2).map((item) => navLink(item, true))}
        </nav>
      </div>
    </dialog>
  </header>;
}
