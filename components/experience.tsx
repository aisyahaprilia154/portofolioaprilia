import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolio, type TimelineEntry } from "../content/portfolio";
import { ModelGallery } from "./model-gallery";
import { TimelineReveal } from "./timeline-reveal";
import { ExperiencePhoto } from "./experience-photo";

function Timeline({ entries, compact = false }: { entries: TimelineEntry[]; compact?: boolean }) {
  return (
    <ol className={compact ? "timeline timeline-compact" : "timeline"}>
      {entries.map(entry => (
        <li key={entry.id}>
          <TimelineReveal>
            <article className="timeline-row" id={"experience-" + entry.id}>

              <div className={entry.photos?.length ? "timeline-card has-album" : entry.photo ? "timeline-card has-photo" : "timeline-card"}>
                <div className="timeline-content">
                <div className="timeline-heading">
                  <h3>{entry.role}{compact ? " · " + entry.organization : ""}</h3>
                  {entry.kind && <span>{entry.kind}</span>}
                </div>
                {entry.organization && <p className="timeline-organization">{entry.organization}</p>}
                {entry.unit && <p className="timeline-unit">{entry.unit}</p>}
                {entry.location && <p className="timeline-location">{entry.location}</p>}
                {entry.contributions?.length === 1 && <p className="timeline-story">{entry.contributions[0]}</p>}
                {entry.contributions && entry.contributions.length > 1 &&
                  <ul className="timeline-story">{entry.contributions.map(line => <li key={line}>{line}</li>)}</ul>}
                {!!entry.skills?.length &&
                  <ul className="timeline-skills">{entry.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>}
                {!!entry.links?.length && <div className="timeline-links">
                  {entry.links.map(link => <Link key={link.url} href={link.url}>
                    {link.label}<ArrowUpRight size={15} aria-hidden="true"/>
                  </Link>)}
                </div>}
                </div>
                {(entry.photo || entry.photos?.length) && <ExperiencePhoto src={entry.photo} photos={entry.photos} title={entry.organization + " · " + entry.role}/>}
              </div>
            </article>
          </TimelineReveal>
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  const funding = portfolio.experience.filter(entry => entry.group === "funding");
  const teaching = portfolio.experience.filter(entry => entry.group === "teaching");
  const industry = portfolio.experience.filter(entry => entry.group === "industry");
  const community = portfolio.experience.filter(entry => entry.group === "community");
  return (
    <>
      {!!portfolio.experience.length && <section id="pengalaman" className="career" aria-labelledby="career-heading">
        <div className="career-inner">
          <TimelineReveal>
            <header className="career-heading">
              <p className="about-label">Experience & leadership</p>
              <h2 id="career-heading">Where I've <em>contributed.</em></h2>
              <p>Building software, running a fashion business, and working alongside communities.</p>
            </header>
          </TimelineReveal>
          {!!industry.length && <Timeline entries={industry}/>}
          {!!teaching.length && <>
            <h2 className="career-group">Teaching & tutoring</h2>
            <Timeline entries={teaching}/>
          </>}
          {!!community.length && <>
            <h2 className="career-group">Leadership & community</h2>
            <Timeline entries={community}/>
          </>}
        </div>
      </section>}
      {!!funding.length && <section id="funding-impact" className="career funding-history" aria-labelledby="funding-heading">
        <div className="career-inner">
          <TimelineReveal>
            <header className="career-heading">
              <p className="about-label">Funding &amp; impact</p>
              <h2 id="funding-heading">Ideas backed.<br/><em>Communities supported.</em></h2>
              <p>Lolos Pendanaan DPPM BIMA · Mahasiswa Berdampak · Program Aksara Mahasiswa 2026</p>
            </header>
          </TimelineReveal>
          <Timeline entries={funding}/>
        </div>
      </section>}
      {!!portfolio.speaking.length && <section id="panggung" className="career stage-history" aria-labelledby="stage-heading">
        <div className="career-inner">
          <TimelineReveal>
            <header className="career-heading">
              <p className="about-label">On stage</p>
              <h2 id="stage-heading">MC, moderator &amp; <em>speaker.</em></h2>
            </header>
          </TimelineReveal>
          <Timeline entries={portfolio.speaking} compact/>
        </div>
      </section>}
      <ModelGallery />
      <section className="shell creative-services" aria-labelledby="affiliate-heading">
        <p className="about-label">Beyond the frame</p>
        <h2 id="affiliate-heading">Affiliate <em>content.</em></h2>
        <p>Beauty and fashion content with a personal point of view.</p>
        <Link href="#kontak">Discuss a collaboration <ArrowUpRight size={17}/></Link>
      </section>
    </>
  );
}

export function Certifications() {
  if (!portfolio.certifications.length) return null;
  return (
    <section id="sertifikasi" className="section shell split-section ruled" aria-labelledby="cert-heading">
      <h2 id="cert-heading">Certifications</h2>
      <div>{portfolio.certifications.map(cert => (
        <article className="credential certificate-entry" key={cert.title}>
          <p className="eyebrow">{cert.issuer}</p>
          <h3>{cert.title}</h3>
          {cert.issued && <p>Issued {cert.issued}{cert.expired && <> · <strong>Expired {cert.expired}</strong></>}</p>}
          {cert.detail && <p>{cert.detail}</p>}
          {cert.credentialId && <p className="credential-id">Credential ID {cert.credentialId}</p>}
          {cert.photo && <div className="certificate-photo"><ExperiencePhoto src={cert.photo} title={cert.title}/></div>}
        </article>
      ))}</div>
    </section>
  );
}
