import { useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, ChevronDown, Github, Linkedin, Mail, Phone } from 'lucide-react';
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
    <section id="contact" className="wrap block-section">
      <h2>Get in touch<span>.</span></h2>
      <p>I’m looking for software development opportunities. Email me about a role or a project you’d like to build together.</p>
      <div className="actions">
        <a className="link" href={'mailto:' + profile.email}><Mail /> {profile.email}</a>
        <a className="link" href={'tel:' + profile.phone.replaceAll(' ', '')}><Phone /> {profile.phone}</a>
        <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
        <a className="link" href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub</a>
      </div>
      <details>
        <summary>Write a message <ChevronDown /></summary>
        <form onSubmit={compose}>
          <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Message<textarea name="message" rows={4} required maxLength={1200} /></label>
          <button className="btn primary">Open email draft <ArrowUpRight /></button>
          {draft && <p role="status">Send the draft in your email app. If it didn’t open, email {profile.email} directly.</p>}
        </form>
      </details>
      <footer>
        <a className="link" href={profile.github + '/MyPortfolio'} target="_blank" rel="noreferrer">
          Portfolio source <ArrowUpRight />
        </a>
        <a className="link" href="#about">Back to top <ArrowUp /></a>
      </footer>
    </section>
  );
}
