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
        <p>I’m Mario, a Computer Science student at <a href="#timeline">PVPSIT</a>. I expect to graduate in 2028. My projects combine web development, machine learning and data structures.</p>
        <p>I built <a href="#traffic">Traffic IQ</a> to help drivers plan city trips and <a href="#startup">StartupGen AI</a> to help founders research ideas. For <a href="#rice">Rice Yield Predictor</a>, I compared nine models to see how well they forecast a harvest.</p>
        <div id="coding-profiles">
          <p>I practice trees, graphs, sorting and searching in C++. I earned five stars for problem solving on HackerRank.</p>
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
