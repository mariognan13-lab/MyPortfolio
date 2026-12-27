import { useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { profile } from '../data';

export default function Contact() {
  const [draft, setDraft] = useState(false);

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent('Portfolio inquiry from ' + fields.get('name'));
    const body = encodeURIComponent(fields.get('message') + '\n\n' + fields.get('name') + '\n' + fields.get('email'));
    window.location.href = 'mailto:' + profile.email + '?subject=' + subject + '&body=' + body;
    setDraft(true);
  }

  return (
    <section id="contact" className="wrap block-section" aria-labelledby="contact-heading">
      <div className="contact-layout">
        <div data-reveal>
          <h2 id="contact-heading"><small aria-hidden="true">06</small>Get in touch<span>.</span></h2>
          <p>I’m looking for software development opportunities. Have a role or a project in mind? I’d love to hear about it.</p>
          <a className="link email" href={'mailto:' + profile.email}><Mail /> {profile.email}</a>
          <a className="link" href={'tel:' + profile.phone.replaceAll(' ', '')}><Phone /> {profile.phone}</a>
          <div className="actions">
            <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ArrowUpRight /></a>
            <a className="link" href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub <ArrowUpRight /></a>
          </div>
        </div>
        <form onSubmit={compose} aria-labelledby="message-heading" data-reveal>
          <h3 id="message-heading">Write a message</h3>
          <div className="sender">
            <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          </div>
          <label>Message<textarea name="message" rows={4} required maxLength={1200} /></label>
          <button type="submit" className="btn primary">Open email draft <ArrowUpRight /></button>
          {draft && <p role="status">Send the draft in your email app. If it didn’t open, email {profile.email} directly.</p>}
        </form>
      </div>
      <footer>
        <a className="link" href={profile.github + '/MyPortfolio'} target="_blank" rel="noreferrer">
          Portfolio source <ArrowUpRight />
        </a>
        <a className="link" href="#hero">Back to top <ArrowUp /></a>
      </footer>
    </section>
  );
}
