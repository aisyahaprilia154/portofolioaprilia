import Image from "next/image";
import { ExperiencePhoto } from "../components/experience-photo";
import { About } from "../components/about";
import { Gallery } from "../components/gallery";
import { Expertise } from "../components/expertise";
import "@fontsource-variable/fraunces/wght-italic.css";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Experience, Certifications } from "../components/experience";
import { profileSections, portfolio } from "../content/portfolio";
import { ContactAction, HeroScene } from "../components/interactions";
import { Navigation } from "../components/navigation";

export default function Home() {
  const featured = portfolio.projects.filter(({ featured }) => featured);
  return (
    <>
      <Navigation />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <HeroScene title={portfolio.nickname + " Putri"} portrait={
            <Image src={portfolio.portrait} alt={"Portrait of " + portfolio.nickname} width={1122} height={971} preload sizes="(max-width: 900px) 120vw, 70vw" />
          }>
            <h1 id="hero-title">{portfolio.name}</h1>
            <p className="hero-role">{portfolio.headline}</p>
          </HeroScene>
        </section>

        <section id="proyek" className="section shell" aria-labelledby="project-heading">
          <div className="section-heading">
            <h2 id="project-heading">Selected <em>work</em></h2>
            <Link className="archive-link" href="#pengalaman">All projects <ArrowUpRight size={19} aria-hidden="true"/></Link>
          </div>
          <Gallery projects={featured.length ? featured : portfolio.projects} />
        </section>

        <Expertise groups={portfolio.skills} />

        <About />

        <Experience />

        {profileSections.filter(({ entries }) => entries.length).map(({ id, title, entries }) => (
          <section key={id} id={id} className="section shell split-section ruled" aria-labelledby={id + "-heading"}>
            <h2 id={id + "-heading"}>{title}</h2>
            <div>{entries.map((entry) => <article key={entry.title} className="credential">
              {entry.period && <span className="eyebrow">{entry.period}</span>}
              <h3>{entry.title}</h3>
              {entry.detail && <p>{entry.detail}</p>}
              {entry.source && <a className="text-link" href={entry.source.url}>{entry.source.label}</a>}
              {entry.certificate && <a className="text-link" href={entry.certificate}>View certificate</a>}
              {entry.photo && <div className="training-photo"><ExperiencePhoto src={entry.photo} title={entry.title}/></div>}
            </article>)}</div>
          </section>
        ))}

        <Certifications />

        <section id="kontak" className="contact-finale" aria-labelledby="contact-heading">
          <div className="shell">
            <p className="about-label">Have something in mind?</p>
            <h2 id="contact-heading">Let's make<br/><em>it happen.</em></h2>
            <div className="contact-finale-bottom">
              <div>
                <p className="contact-invitation">For event hosting, creative collaborations,<br/>modelling, or a conversation about technology.</p>
                <ContactAction />
              </div>
              <div className="contact-destinations">
                {portfolio.email && <a href={"mailto:" + portfolio.email}>Email <ArrowUpRight size={20}/></a>}
                {portfolio.social.map(link => <a key={link.url} href={link.url}>{link.label}<ArrowUpRight size={20}/></a>)}
                <a href="#main">Back to top <ArrowUpRight size={20}/></a>
              </div>
            </div>
            <div className="contact-signature"><span>APRILIA</span><span>Technology. Stage. Style.</span></div>
          </div>
        </section>
      </main>
    </>
  );
}
