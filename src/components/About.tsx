import { ArrowUpRight, Download } from 'lucide-react';
import portrait from '../assets/images/mario_seelam_portrait.webp';
import { codingProfiles } from '../data';

export default function About() {
  return (
    <section id="about" className="wrap block-section about" aria-labelledby="about-title">
      <div className="portrait" data-reveal>
        <img src={portrait} alt="Illustrated portrait of Mario Seelam" width="768" height="768" loading="lazy" />
        <span aria-hidden="true">&lt;/&gt;</span>
      </div>
      <div className="story" data-reveal>
        <h2 id="about-title"><small aria-hidden="true">01</small>About me<span>.</span></h2>
        <p>I’m Mario, a Computer Science student at <a href="#timeline">PVPSIT</a>, on track to graduate in 2028. I’m looking for my first role as a software developer.</p>
        <p>I built <a href="#traffic">Traffic IQ</a> to put road conditions, tolls and food stops on one map. For our <a href="#rice">rice yield project</a>, my lab team compared nine models using data from 2,338 fields.</p>
        <div id="coding-profiles">
          <p>I also solve competitive programming problems in C++ and earned five stars for problem solving on HackerRank.</p>
          <div className="actions">
            {codingProfiles.map(([label, url]) => (
              <a className="link" href={url} key={url} target="_blank" rel="noreferrer">{label} <ArrowUpRight /></a>
            ))}
          </div>
        </div>
        <a className="btn" href={import.meta.env.BASE_URL + 'resume.pdf'} download="Mario-Seelam-Resume.pdf">Download resume <Download /></a>
      </div>
    </section>
  );
}
