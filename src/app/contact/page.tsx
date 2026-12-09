import { ArrowUpRight, Github, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import { PageIntro } from '@/components/site-content';
import { profile } from '@/data/profile';
import { deliveryConfigured } from '@/lib/contact-server';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta('Contact', 'Contact Adekunle Akinyosoye about engineering opportunities, software projects and graphic design in Lagos, Nigeria.', '/contact');
export const dynamic = 'force-dynamic';

const methods = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Phone', value: profile.phone, href: profile.phoneLink, icon: Phone },
  { label: 'WhatsApp', value: 'Start a conversation', href: profile.whatsapp, icon: MessageCircle },
  { label: 'LinkedIn', value: 'Adekunle Akinyosoye', href: profile.linkedin, icon: Linkedin },
  { label: 'GitHub', value: '@Adehex', href: profile.github, icon: Github },
];

export default function ContactPage() {
  return <>
    <PageIntro kicker="Contact" title="Let’s Build Something Meaningful." detail="Tell me about the role, project or collaboration you have in mind." />
    <section className="wrap section contact-grid">
      <div className="contact-methods" data-scroll-reveal=""><h2>Contact details</h2><p className="contact-location"><MapPin size={16} aria-hidden /> {profile.location}</p>
        {methods.map(({ label, value, href, icon: Icon }) => <a key={label} href={href}><Icon size={20} aria-hidden /><div><span>{label}</span><strong>{value}</strong></div><ArrowUpRight size={16} aria-hidden /></a>)}
      </div>
      <ContactForm online={deliveryConfigured()} />
    </section>
  </>;
}
