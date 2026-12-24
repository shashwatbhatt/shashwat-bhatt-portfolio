import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/content';

export const metadata: Metadata = {
  title: 'Projects — Shashwat Bhatt',
  description: 'Selected products and projects Shashwat Bhatt has helped shape, including Rise Relay, a playful alarm app in progress.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return <main id="top">
    <header className="topbar"><a className="brand" href="/">SB<span>.</span></a><nav><a href="/#about">About</a><a href="/projects" aria-current="page">Projects</a><a href="/#experience">Experience</a><a href="/#contact">Contact</a></nav><a className="nav-cta" href="/#contact">Let’s talk <ArrowUpRight size={15}/></a></header>
    <section className="projects-page-hero wrap">
      <a className="text-link back-link" href="/"><ArrowLeft size={15}/> Back to home</a>
      <div className="section-label">PROJECTS / SELECTED WORK</div>
      <h1>Products I’ve helped shape.<br/><em>And one I’m building.</em></h1>
      <p>A growing collection of product work across fintech, SaaS, marketplaces, and a new consumer app built from a familiar morning routine.</p>
    </section>
    <section className="section projects-section projects-index-section">
      <div className="wrap">
        <div className="project-index-heading"><div className="section-label">A WORK IN PROGRESS</div><p>Rise Relay is the first personal build here. I’ll add more projects and deeper case studies over time.</p></div>
        <div className="project-grid">
          {projects.map((project, index) => {
            const card = <article className={`project-card card-${(index % 6) + 1}`}>
              <div className="card-top"><span>{String(index + 1).padStart(2, '0')}</span>{project.name === 'Rise Relay' && <ArrowUpRight size={18}/>}</div>
              <div className="project-art" aria-hidden="true">{project.image ? <img src={project.image} alt=""/> : <><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><span>{project.name.split(' ').map((word) => word[0]).join('').slice(0, 3)}</span></>}</div>
              <div className="project-info"><div className="project-tag">{project.tag}</div><h2>{project.name}</h2><p>{project.summary}</p></div>
            </article>;
            return project.name === 'Rise Relay'
              ? <a className="project-card-link" href="/projects/rise-relay" key={project.name} aria-label="Read the Rise Relay project story">{card}</a>
              : <div key={project.name}>{card}</div>;
          })}
        </div>
      </div>
    </section>
    <section className="projects-next wrap"><p>More projects are on the way.</p><a className="text-link" href="/#contact">Want to talk about a product problem? <ArrowUpRight size={15}/></a></section>
    <footer className="footer wrap"><a className="brand" href="/">SB<span>.</span></a><span>© {new Date().getFullYear()} Shashwat Bhatt</span><a href="#top">Back to top ↑</a></footer>
  </main>;
}
