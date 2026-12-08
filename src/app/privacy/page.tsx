import { PageIntro } from '@/components/site-content';
import { profile } from '@/data/profile';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta('Privacy Policy', 'How this portfolio handles contact messages, theme preferences and service providers.', '/privacy');

export default function PrivacyPage() {
  return <>
    <PageIntro kicker="Website" title="Privacy Policy" />
    <section className="wrap section privacy-copy prose">
      <h2>Contact messages</h2><p>When you get in touch, I use the contact details and message you provide to respond to your inquiry. The website form sends your message through Resend when online delivery is enabled. The direct email option opens your email app.</p>
      <h2>Website operation</h2><p>The website stores your theme choice in your browser. The hosting provider may process basic connection details to serve and protect the site. The contact form uses a short-lived rate-limit counter associated with a hashed connection identifier.</p>
      <h2>External links</h2><p>Links to other websites and messaging services are governed by the privacy policies of those services.</p>
      <h2>Privacy questions</h2><p>You can send questions about your information to <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
    </section>
  </>;
}
