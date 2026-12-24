import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/content';

export const metadata: Metadata = {
  title: 'Projects — Shashwat Bhatt',
  description: 'Selected products and projects Shashwat Bhatt has helped shape, including Rise Relay, a playful alarm app in progress.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  const personalProjects = projects.filter((project) => project.group === 'personal');
  const companyProjects = projects.filter((project) => project.group === 'company');
  const renderProject = (project: (typeof projects)[number], index: number) => {
    const card = <article className={`project-card card-${(index % 6) + 1}`}>
      <div className="card-top"><span>{String(index + 1).padStart(2, '0')}</span>{project.name === 'Rise Relay' && <ArrowUpRight size={18}/>}</div>
      <div className="project-art" aria-hidden="true">{project.image ? <img src={project.image} alt=""/> : <><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><span>{project.name.split(' ').map((word) => word[0]).join('').slice(0, 3)}</span></>}</div>
      <div className="project-info"><div className="project-tag">{project.tag}</div><h2>{project.name}</h2><p>{project.summary}</p></div>
    </article>;

    return project.name === 'Rise Relay'
      ? <a className="project-card-link" href="/projects/rise-relay" key={project.name} aria-label="Read the Rise Relay project story">{card}</a>
      : <div key={project.name}>{card}</div>;
  };

  return <main id="top">
    <header className="topbar"><a className="brand" href="/">SB<span>.</span></a><nav><a href="/#about">About</a><a href="/projects" aria-current="page">Projects</a><a href="/#experience">Experience</a><a href="/#contact">Contact</a></nav><a className="nav-cta" href="/#contact">Let’s talk <ArrowUpRight size={15}/></a></header>
    <section className="projects-page-hero wrap">
      <a className="text-link back-link" href="/"><ArrowLeft size={15}/> Back to home</a>
      <div className="section-label">PROJECTS / SELECTED WORK</div>
      <h1>Things I’m building.<br/><em>And products built with teams.</em></h1>
      <p>Personal projects sit alongside selected product work from the companies and teams I’ve been part of.</p>
    </section>
    <section className="section projects-section projects-index-section">
      <div className="wrap">
        <div className="project-group">
          <div className="project-group-heading"><div><div className="section-label">01 / PERSONAL PROJECTS</div><h2>Things I’m building for myself.</h2></div><p>Independent ideas, experiments, and products I’m bringing to life.</p></div>
          <div className="project-grid personal-project-grid">{personalProjects.map((project) => renderProject(project, projects.indexOf(project)))}</div>
        </div>
        <div className="project-group company-project-group">
          <div className="project-group-heading"><div><div className="section-label">02 / COMPANY & TEAM WORK</div><h2>Products I’ve shaped with teams.</h2></div><p>Selected work from companies I’ve worked for, and products I’ve co-built with a team.</p></div>
          <div className="project-grid">{companyProjects.map((project) => renderProject(project, projects.indexOf(project)))}</div>
        </div>
      </div>
    </section>
    <section className="projects-next wrap"><p>More projects are on the way.</p><a className="text-link" href="/#contact">Want to talk about a product problem? <ArrowUpRight size={15}/></a></section>
    <footer className="footer wrap"><a className="brand" href="/">SB<span>.</span></a><span>© {new Date().getFullYear()} Shashwat Bhatt</span><a href="#top">Back to top ↑</a></footer>
  </main>;
}
