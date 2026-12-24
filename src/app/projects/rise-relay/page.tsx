import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Rise Relay — Shashwat Bhatt',
  description: 'The story behind Rise Relay: a playful alarm app that turns one wake-up time into a configurable sequence of reminders.',
  alternates: { canonical: '/projects/rise-relay' },
};

export default function RiseRelayProjectPage() {
  return <main id="top">
    <header className="topbar"><a className="brand" href="/">SB<span>.</span></a><nav><a href="/#about">About</a><a href="/projects" aria-current="page">Projects</a><a href="/#experience">Experience</a><a href="/#contact">Contact</a></nav><a className="nav-cta" href="/#contact">Let’s talk <ArrowUpRight size={15}/></a></header>
    <article className="case-page wrap">
      <a className="text-link back-link" href="/projects"><ArrowLeft size={15}/> All projects</a>
      <div className="case-hero">
        <div className="section-label">PERSONAL BUILD · IN PROGRESS</div>
        <h1>Rise Relay<span className="accent">.</span></h1>
        <p className="case-deck">One wake-up time. A whole relay of reminders.</p>
        <p className="case-intro">A playful alarm app idea born from a very familiar habit: setting several alarms by hand because one didn’t feel like enough.</p>
        <a className="button button-dark" href="https://github.com/shashwatbhatt/rise-relay" target="_blank" rel="noreferrer">Explore the code <Github size={16}/><ArrowUpRight size={15}/></a>
      </div>
      <div className="case-sequence" aria-label="Example alarm sequence: 5:45, 5:50, 5:55, then 6 AM">
        <span>Set one time</span><strong>6:00 AM</strong><i>↓</i><span>Rise Relay builds the relay</span>
        <div className="case-times"><b>5:45</b><b>5:50</b><b>5:55</b><b className="case-main-time">6:00</b></div>
      </div>
      <section className="case-story">
        <div><div className="section-label">THE EVERYDAY FRICTION</div><h2>How many times have we done this?</h2></div>
        <div><p>You need to be up at six. The night before, you open your clock app and add 5:45, 5:50, 5:55, and 6:00—then double-check that each one is on the right days.</p><p>It works, but it’s repetitive setup for a pattern people already know they want. Rise Relay turns that pattern into one decision: choose your real wake-up time, then decide how the reminders should lead up to it.</p></div>
      </section>
      <section className="case-story case-story-alt">
        <div><div className="section-label">THE PRODUCT IDEA</div><h2>One alarm plan. Your rhythm.</h2></div>
        <div><p>People can place nudges before the main alarm, after it as backups, or on both sides. They choose the gap, the number of reminders, and the days the plan repeats.</p><ul><li>One-time or selected-day schedules</li><li>Configurable relay direction, spacing, and count</li><li>Per-alarm snooze, sound, and wake-up challenges</li><li>Local scheduling with platform-specific permission guidance</li></ul></div>
      </section>
      <section className="case-story">
        <div><div className="section-label">BUILDING IT</div><h2>Designing for a groggy moment.</h2></div>
        <div><p>The first-use tour explains the relay in about 30 seconds, then hands off to the alarm editor. The next-ring summary, visible delivery warnings, and test alert are there to answer the more important question: “What will happen, and can I count on it?”</p><p>Rise Relay is being built in Flutter as one cross-platform app. The repository is public and the product is still in progress; native alarm behavior needs device-level validation before a store release.</p></div>
      </section>
      <section className="case-end"><p>Have a thought about making mornings a little easier?</p><a className="text-link" href="/#contact">Get in touch <ArrowUpRight size={15}/></a><a className="text-link" href="/projects">Browse more projects <ArrowUpRight size={15}/></a></section>
    </article>
    <footer className="footer wrap"><a className="brand" href="/">SB<span>.</span></a><span>© {new Date().getFullYear()} Shashwat Bhatt</span><a href="#top">Back to top ↑</a></footer>
  </main>;
}
