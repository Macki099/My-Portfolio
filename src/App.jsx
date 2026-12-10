import { useState } from "react";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import "./App.css";
import PixelMe from "./PixelMe.jsx";
import Music from "./Music.jsx";
import { Resume, useRoute } from "./Resume.jsx";

/* ============ EDIT YOUR CONTENT HERE ============ */
const DATA = {
  first: "Miguel Salvador",
  last: "Mayor",
  role: "Cloud, DevOps, & full-stack developer",
  status: "Open to Junior cloud, Junior DevOps roles, and full-stack development roles.",
  intro:
    "I’m a Computer Engineering graduate and AWS re/Start Scholar passionate about building scalable cloud infrastructure and full-stack applications. I enjoy combining software development, cloud technologies, and problem-solving to turn ideas into practical solutions.",
  photo: "/images/photo.jpg",
  email: "Miguelsalvadormayor@gmail.com",
  social: [
    { label: "GitHub", href: "https://github.com/Macki099", icon: FaGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/miguel-salvador-mayor-a1172a2ba/", icon: FaLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/migsmayor9", icon: FaFacebook },
  ],
  about: [
    "I’m a Computer Engineering graduate from Colegio de Muntinlupa, graduating Cum Laude. My background combines software development, IT service management, and cloud computing, with hands-on experience supporting Cloud Services operations during my internship at SolarWinds.",
    "Through the AWS re/Start program, I’ve developed a foundation in AWS services, cloud architecture, networking, Linux, and infrastructure management. I’m also expanding my full-stack development skills with React, JavaScript, backend technologies, and database management. I’m passionate about building applications that are not only functional but also scalable, reliable, and maintainable.",
  ],
  skills: [
    "AWS", "EC2", "S3", "IAM", "VPC", "Lambda", "CloudFormation", "Linux", "Networking",
    "React", "JavaScript", "Java", "Python", "HTML & CSS", "Node.js", "REST APIs",
    "Oracle SQL", "MongoDB", "Git & GitHub", "Postman",
  ],
  experience: [
    { role: "ITSM Intern", place: "SolarWinds", years: "June 2025 – August 2025" },
    { role: "AWS re/Start Scholar", place: "Edukasyon.PH / Amazon Web Services", years: "Aug 2026 - Oct 2026" },
    { role: "BS Computer Engineering – Cum Laude", place: "Colegio de Muntinlupa", years: "2022 – 2026" },
  ],

  /* ---------- CERTIFICATIONS ----------
     status: "completed"   -> shows under "Earned"
             "in-progress" -> shows under "In progress"
     date:   issue date for completed, target date for in-progress
     link:   optional credential URL (leave "" to hide the button)
     progress: optional 0–100, only used for in-progress
  ------------------------------------- */
  certifications: [
    {
      name: "Network Security",
      issuer: "ISC2",
      status: "completed",
      date: "Issued Mar 2024",
      credentialId: "J3UXZPDK3Q5P",
      link: "https://www.coursera.org/account/accomplishments/verify/J3UXZPDK3Q5P",
    },
    {
      name: "Introduction to Cyber Attacks",
      issuer: "New York University",
      status: "completed",
      date: "Issued Mar 2024",
      link: "https://www.coursera.org/account/accomplishments/verify/XVD3BVT2TCWT",
    },
    {
      name: "Lean Six Sigma White Belt Certification",
      issuer: "PAREF-Southridge School",
      status: "completed",
      date: "Issued May 2024",
      credentialId: "XVD3BVT2TCWT",
      link: "https://media.licdn.com/dms/image/v2/D4D2DAQEFqIptLs1bKQ/profile-treasury-document-images_1280/B4DZYLexYsHAAY-/1/1743949339547?e=1796256000&v=beta&t=DGWHByS3emVJ1LmWkDouiuc4HKkpQ3fIPujVYfmg-6s",
    },
    {
      name: "Information security",
      issuer: "The Open University",
      status: "completed",
      date: "Issued Jan 2025",
      link: "https://www.open.edu/openlearn/science-maths-technology/information-security/content-section-0",
    },
    {
      name: "Learning ITIL®",
      issuer: "LinkedIn Learning",
      status: "completed",
      date: "Issued Jun 2025",
      link: "https://media.licdn.com/dms/image/v2/D4D2DAQEuk7SPPd0dTQ/profile-treasury-document-images_1280/B4DZdbpS.lGkAY-/1/1749589243486?e=1796256000&v=beta&t=x7-299-R2XtFaOh9v_XUQ6TxqqvO4Bs6p3T6sI81heA",
    },
    {
      name: "Intro to Service Management with ITIL® 4",
      issuer: "LinkedIn Learning",
      status: "completed",
      date: "Issued Jun 2025",
      link: "https://media.licdn.com/dms/image/v2/D4D2DAQFXqxKXnHRYlA/profile-treasury-document-images_1280/B4DZfxFuEpHAAU-/1/1752096499584?e=1796256000&v=beta&t=olBaRnwadtUfQRMFd0mpBFHwQXefu54awjWoKuARpuo",
    },
    {
      name: "Python Projects",
      issuer: "LinkedIn Learning",
      status: "completed",
      date: "Issued Jun 2025",
      link: "https://media.licdn.com/dms/image/v2/D4D2DAQFkvytCPvasRQ/profile-treasury-document-cover-images_1920/B4DZfxFT9nG8BM-/0/1752096393632?e=1795946400&v=beta&t=gwnxPmnXEWePxofFQSuiLFGhc8tO6qNkq7mSCsM3Ryk",
    },
    {
      name: "AWS Certified Cloud Practitioner (CLF-C02) Cert Prep: 1 Cloud Concepts",
      issuer: "LinkedIn Learning",
      status: "completed",
      date: "Issued Jul 2025",
      link: "https://media.licdn.com/dms/image/v2/D4D2DAQFaV9MNHZ7puA/profile-treasury-document-images_1280/B4DZfxGILvGYAc-/1/1752096606269?e=1796256000&v=beta&t=FnK_mf54kKyo82dvJlOtCvXRYjajG1us8uVDPfDE5gI",
    },
    {
      name: "AWS Certified Cloud Practitioner (CLF-C02) Cert Prep: 2 Security and Compliance",
      issuer: "LinkedIn Learning",
      status: "completed",
      date: "Issued Jul 2025",
      link: "https://media.licdn.com/dms/image/v2/D4D2DAQGULjkdOqRxkQ/profile-treasury-document-cover-images_800/B4DZfxGVKxHABA-/0/1752096659528?e=1795946400&v=beta&t=2Ayj8Gusg6oeosmeuIvwQsx2taINIhK7qyBPS0nYiHU",
    },
    {
      name: "AWS Certified Cloud Practitioner (CLF-C02) Cert Prep: 3 Cloud Technology and Services",
      issuer: "LinkedIn Learning",
      status: "completed",
      date: "Issued Jul 2025",
      link: "https://media.licdn.com/dms/image/v2/D4D2DAQH92Ogv4JkWdQ/profile-treasury-document-images_1280/B4DZfxGeqtH4AU-/1/1752096698502?e=1796256000&v=beta&t=9dOzXjlXX_L5G-p4FCqIKIfcpFN_-sO5Y70d4Hyv2Ac",
    },
    {
      name: "AWS Certified Cloud Practitioner (CLF-C02) Cert Prep: 4 Billing, Pricing, And Support",
      issuer: "LinkedIn Learning",
      status: "completed",
      date: "Issued Jul 2025",
      link: "https://media.licdn.com/dms/image/v2/D4D2DAQFV408SlUJkCg/profile-treasury-document-images_1280/B4DZgO6BukH8Ag-/1/1752596750921?e=1796256000&v=beta&t=hD9P1Lla-jTtRQJ5Y9SLzhAz6Hin_u3RR_TZ4J62Dbg",
    },
    {
      name: "SQL Practice: Basic Queries",
      issuer: "LinkedIn Learning",
      status: "completed",
      date: "Issued Jul 2025",
      link: "https://media.licdn.com/dms/image/v2/D4D2DAQG33xnx5lyMsQ/profile-treasury-document-cover-images_1920/B4DZgOZDQ5HwBM-/0/1752588107741?e=1795946400&v=beta&t=B5BAjY6Iil1IodKtzAL7bh92irMQYuNw5m9wGw81WYI",
    },
    {
      name: "SQL Practice: Intermediate Queries",
      issuer: "LinkedIn Learning",
      status: "completed",
      date: "Issued Jul 2025",
      link: "https://media.licdn.com/dms/image/v2/D4D2DAQEfEr8w-5jsoA/profile-treasury-document-cover-images_1920/B4DZgOhwr5GkBM-/0/1752590390083?e=1795946400&v=beta&t=KAo4stLMZgYHnvEo2po_T2IXQxrv4z_N8XOgZ9IbCac",
    },
    {
      name: "Security Operations (SecOps) Essentials: Detecting and Responding to Security Threats",
      issuer: "LinkedIn Learning",
      status: "completed",
      date: "Issued Jul 2025",
      link: "https://media.licdn.com/dms/image/v2/D4D2DAQGfamIosrW54g/profile-treasury-document-images_1280/B4DZgOwOAiGgAU-/1/1752594179852?e=1796256000&v=beta&t=C44R6O6hhquqCS-R8JDH2Ki8Kph9ZoF63ZHV1i8gVDo",
    },
    {
      name: "Career Essentials in Cybersecurity by Microsoft and LinkedIn",
      issuer: "Microsoft",
      status: "completed",
      date: "Issued Jul 2025",
      link: "https://media.licdn.com/dms/image/v2/D4D2DAQECM5OEEgA0tA/profile-treasury-document-cover-images_800/B4DZhDCwqQGsA8-/0/1753471455687?e=1795946400&v=beta&t=urhRQ8R3XV-0fy1PMV2o6SHErNB-SDumqwLvNxBpgG8",
    },
    {
      name: "Prompt Design in Vertex AI Skill Badge",
      issuer: "Google",
      status: "completed",
      date: "Issued Jun 2026",
      link: "https://www.credly.com/badges/d9922d37-cd18-4ccf-8208-f9215863816c/linked_in_profile",
    },
    {
      name: "AWS re/Start Graduate",
      issuer: "Amazon Web Services (AWS)",
      status: "completed",
      date: "Issued Nov 2026",
      link: "https://www.credly.com/badges/4581c08d-18e0-47de-ab4b-966edd02471b/linked_in_profile",
    },
  ],

  /* ---------- PROJECTS ----------
     For a project that is still being built, add:
       status: "in-progress",
       progress: 40,        // 0–100
     Delete those two lines when it's finished.
  ------------------------------------- */
  projects: [
    {
      title: "PhycoSense: Real-Time Algae Monitoring and Preventive System Integrating Random Forest Algorithm and Proportional Integral Derivative Control",
      year: 2026,
      tags: ["Web app", "Machine Learning", "Programming"],
      summary:
        "A real-time algae monitoring and preventive system that integrates a Random Forest algorithm with Proportional Integral Derivative control.",
      stack: ["Flask", "React.js", "MongoDB", "REST APIs", "Embedded Systems", "Machine Learning", "ESP32S3"],
      link: "https://www.phycosense.app/",
      photos: ["https://github.com/Macki099/PychoSense"],
    },
    {
      title: "Python Projects",
      year: 2026,
      tags: ["Programming"],
      summary:
        "A Summary of Python codes that are required for the completion of the AWS re/Start program.",
      stack: ["Python Language"],
      link: "https://github.com/Macki099/AWS-re-Start-Python-.git",
    },
    {
      title: "Designing and Deploying a Secure AWS VPC Infrastructure",
      year: 2026,
      tags: ["AWS Cloud"],
      summary:
        "Design and deploy a secure, scalable AWS network infrastructure using Amazon VPC. The architecture includes public and private subnets across multiple Availability Zones, Internet Gateway, NAT Gateway, and EC2 instances to demonstrate secure network connectivity, traffic isolation, and cloud infrastructure management.",
      stack: ["Amazon VPC", "Amazon EC2", "Linux", "VPC Peering", "Security Groups", "NAT Gateway", "Internet Gateway", "Subnets", "Route Tables"],
      link: "https://github.com/Macki099/aws-vpc-infrastructure",
    },
    {
      title: "CloudTask: Serverless Full-Stack Task Management Application",
      year: 2026,
      tags: ["AWS Cloud"],
      status: "in-progress",
      progress: 90,
      summary:
        "Develop and deploy a serverless full-stack task management application that allows users to register, authenticate, create, update, retrieve, and delete tasks. Integrate AWS Lambda, API Gateway, and DynamoDB for backend services, with Amazon S3 and CloudFront for frontend hosting and content delivery.",
      stack: ["React.js", "JavaScript", "Node.js", "AWS Lambda", "API Gateway", "DynamoDB", "Amazon S3", "CloudFront", "Amazon Cognito"],
      link: "https://github.com/Macki099/cloudtask-serverless",
    },
    {
      title: "Automating AWS Infrastructure Deployment Using CloudFormation and CI/CD",
      year: 2026,
      tags: ["AWS Cloud"],
      status: "in-progress",
      progress: 10,
      summary:
        "Build an automated cloud deployment pipeline using AWS CloudFormation and GitHub Actions. Provision AWS infrastructure through reusable Infrastructure as Code templates and automate application testing and deployment to EC2 instances whenever changes are pushed to GitHub. Implement monitoring and secure IAM permissions to demonstrate practical DevOps workflows.",
      stack: ["AWS CloudFormation", "Amazon EC2", "AWS IAM", "Amazon CloudWatch", "GitHub Actions", "Git", "Linux", "Bash", "Python"],
      link: "https://github.com/Macki099/aws-cicd-automation",
    },
  ],
};
/* ================================================= */

// Set to true if you want the certification dropdowns to start expanded
const CERTS_OPEN_BY_DEFAULT = false;

function Header({ theme, toggle }) {
  return (
    <header>
      <div className="wrap">
        <nav aria-label="Main">
          <a className="logo" href="#top">
            {DATA.first} {DATA.last}
          </a>
          <div className="links">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
            <a className="theme" href="#resume">
              View Resume
            </a>
            <button
              className="theme"
              onClick={toggle}
              aria-label="Switch between light and dark theme"
            >
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <div className="wrap hero" id="top">
      <div className="status">
        <span className="dot" aria-hidden="true"></span>
        {DATA.status}
      </div>
      <h1>
        <span>{DATA.first}</span>
        <span className="second">{DATA.last}</span>
      </h1>
      <p className="lead">
        <strong>{DATA.role}.</strong> {DATA.intro}
      </p>
      <div className="cta">
        <a className="btn primary" href="#work">
          See my work
        </a>
        <a className="btn" href={"mailto:" + DATA.email}>
          Email me
        </a>
      </div>
    </div>
  );
}

function Work() {
  const allTags = ["All", ...new Set(DATA.projects.flatMap((p) => p.tags))];
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);
  const shown = DATA.projects.filter((p) => filter === "All" || p.tags.includes(filter));

  return (
    <section id="work">
      <div className="wrap">
        <h2>Projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {allTags.map((t) => (
            <button
              key={t}
              className="chip"
              aria-pressed={filter === t}
              onClick={() => {
                setFilter(t);
                setOpen(null);
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <div>
          {shown.map((p) => {
            const isOpen = open === p.title;
            const inProgress = p.status === "in-progress";
            return (
              <div key={p.title} className={"project" + (isOpen ? " open" : "")}>
                <button
                  className="row"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : p.title)}
                >
                  <span className="title">
                    {p.title}
                    {inProgress && (
                      <span className="wip">
                        In progress
                        {typeof p.progress === "number" && " · " + p.progress + "%"}
                      </span>
                    )}
                  </span>
                  <span className="year">{p.year}</span>
                  <span className="plus" aria-hidden="true">+</span>
                  {inProgress && typeof p.progress === "number" && (
                    <span
                      className="bar proj-bar"
                      role="progressbar"
                      aria-label={p.title + " progress"}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={p.progress}
                    >
                      <span style={{ width: p.progress + "%" }} />
                    </span>
                  )}
                </button>
                <div className="detail">
                  <p>{p.summary}</p>
                  <div className="tags">
                    {p.stack.map((s) => (
                      <span className="tag" key={s}>{s}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-btn">
                      View project
                    </a>
                    {p.photos && p.photos.length > 0 && (
                      <a href={p.photos[0]} target="_blank" rel="noopener noreferrer" className="project-btn secondary">
                        See photos
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const showPhoto = DATA.photo && !photoFailed;

  return (
    <section id="about">
      <div className="wrap about">
        <div>
          <h2>About me</h2>
          {DATA.about.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
        </div>
        <div>
          <figure className="photo">
            {showPhoto ? (
              <img
                src={DATA.photo}
                alt={"Portrait of " + DATA.first + " " + DATA.last}
                onError={() => setPhotoFailed(true)}
              />
            ) : (
              <div className="photo-fallback" aria-hidden="true">
                {DATA.first[0]}{DATA.last[0]}
              </div>
            )}
          </figure>
          <div className="card">
            <h3>Skills</h3>
            <ul className="skills">
              {DATA.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3>Experience</h3>
            <ul className="xp">
              {DATA.experience.map((e) => (
                <li key={e.role}>
                  <b>{e.role}</b>
                  <small>
                    {e.place}, {e.years}
                  </small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function CertList({ title, items, ongoing }) {
  const [open, setOpen] = useState(CERTS_OPEN_BY_DEFAULT);
  if (items.length === 0) return null;
  const listId = "certs-" + title.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={"cert-group" + (open ? " open" : "")}>
      <button
        className="cert-toggle"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(!open)}
      >
        <span className="cert-title">{title}</span>
        <span className="count">{items.length}</span>
        <span className="plus" aria-hidden="true">+</span>
      </button>
      <ul id={listId} className="cert-list" hidden={!open}>
        {items.map((c) => (
          <li key={c.name} className="cert">
            <b>{c.name}</b>
            <span className="issuer">{c.issuer}</span>
            {c.date && <small>{c.date}</small>}
            {c.credentialId && <small>Credential ID: {c.credentialId}</small>}
            {ongoing && typeof c.progress === "number" && (
              <div
                className="bar"
                role="progressbar"
                aria-label={c.name + " progress"}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={c.progress}
              >
                <span style={{ width: c.progress + "%" }} />
              </div>
            )}
            {c.link && (
              <a href={c.link} target="_blank" rel="noopener noreferrer">
                View credential
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Certifications() {
  const certs = DATA.certifications || [];
  const earned = certs.filter((c) => c.status === "completed");
  const ongoing = certs.filter((c) => c.status === "in-progress");
  if (certs.length === 0) return null;

  return (
    <section id="certifications">
      <div className="wrap">
        <h2>Certifications</h2>
        <div className="certs">
          <CertList title="Earned" items={earned} />
          <CertList title="In progress" items={ongoing} ongoing />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2>Have a project in mind? Let’s talk.</h2>
        <a className="mail" href={"mailto:" + DATA.email}>
          {DATA.email}
        </a>
        <div className="social">
          {DATA.social.map((s) => {
            const Icon = s.icon;
            return (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {Icon && <Icon aria-hidden="true" />}
                {s.label}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const isResume = useRoute();
  const [theme, setTheme] = useState(
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  );

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <>
      <Header theme={theme} toggle={toggle} />
      <PixelMe name={DATA.first} />
      <Music />
      <main>
        {isResume ? (
          <Resume name={DATA.first + " " + DATA.last} />
        ) : (
          <>
            <Hero />
            <Work />
            <About />
            <Certifications />
            <Contact />
          </>
        )}
      </main>
      <footer>
        <div className="wrap">
          © {new Date().getFullYear()} {DATA.first} {DATA.last}
        </div>
      </footer>
    </>
  );
}