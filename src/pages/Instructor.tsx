import { author } from '../site'
import { External, Github, Globe, Linkedin, Medium } from '../components/Icons'

const strengths = [
  { t: 'DevOps in production', d: 'Builds CI/CD pipelines and AWS cloud infrastructure at Sysco LABS, on a platform that takes apps from code to production. Jenkins, ECS Fargate, EC2, Terraform.' },
  { t: 'Site reliability', d: 'SRE intern at Choreo Labs (formerly WSO2). Shipped two full-stack tools to production.' },
  { t: 'Open source', d: 'Contributor to the Kubernetes Python client, Podman, sktime and Apache Camel.' },
  { t: 'Teaching', d: 'Teaching assistant for 2.5 years at the University of Peradeniya. Writes tech blogs on Medium.' },
]

const links = [
  { href: author.links.linkedin, label: 'LinkedIn', icon: <Linkedin /> },
  { href: author.links.medium, label: 'Medium', icon: <Medium /> },
  { href: author.links.github, label: 'GitHub', icon: <Github /> },
  { href: author.links.web, label: 'chalaka.online', icon: <Globe /> },
]

export default function Instructor() {
  return (
    <div className="container page">
      <section className="author">
        <div className="author-photo">
          <img src={author.photo} alt={author.name} />
        </div>
        <div className="author-body">
          <span className="eyebrow">Your instructor</span>
          <h1>{author.name}</h1>
          <p className="author-role">{author.role}</p>
          <p className="lead">
            First Class Computer Engineering graduate from the University of Peradeniya (GPA 3.971). I built this course the way I wish I had learned Linux: short, practical, and focused on what you actually type on a server.
          </p>
          <div className="author-links">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="btn btn-ghost">
                {l.icon} {l.label} <External width={13} height={13} />
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="block">
        <div className="strengths">
          {strengths.map((s) => (
            <div className="strength" key={s.t}>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
