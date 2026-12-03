import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Award,
  ArrowUpRight,
  Download,
  FileText,
  Mail,
  Phone,
} from "lucide-react";
import { Link } from "react-router";
import { siHackerrank } from "simple-icons";
import { Header } from "./Navigation";
import {
  achievements,
  certifications,
  contactInfo,
  education,
  experiences,
  portfolioAssets,
  projects,
  researchPublications,
  skillMarqueeRows,
  type Project,
  type ResearchPublication,
} from "./data";
import { TechBadge, TechLogo, TechnologyMarquee } from "./Tech";
import {
  ButtonLink,
  Eyebrow,
  PlaceholderImage,
  SectionIntro,
  Tag,
  Title,
} from "./ui";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const achievementArtwork: Record<string, { src: string; alt: string }[]> = {
  "dsa-problems-solved": [
    { src: "/images/leetcode.jpeg", alt: "LeetCode logo" },
  ],
  "gssoc-project-admin": [
    {
      src: "/images/exprience/girlscriptsoc_logo.jpeg",
      alt: "GirlScript Summer of Code logo",
    },
  ],
  "sih-internal-round": [{ src: "/images/SIH.jpeg", alt: "Smart India Hackathon logo" }],
  "google-cloud-arcade-trooper": [
    { src: "/images/Google%20cloud.png", alt: "Google Cloud logo" },
  ],
  "acciobuild-2026": [{ src: "/images/Acciojob.png", alt: "AccioJob logo" }],
  "site-craft": [{ src: "/images/vamint.jpeg", alt: "VAMINT Club logo" }],
  "gdg-solution-challenge": [
    {
      src: "/images/GDG%20on%20Campus%20Solution%20Challenge.jpeg",
      alt: "GDG on Campus Solution Challenge logo",
    },
    { src: "/images/Hack%202%20Skill.jpeg", alt: "Hack2skill logo" },
  ],
  "ai-mental-wellness-companion": [
    { src: "/images/bolt.png", alt: "Bolt Hackathon artwork" },
  ],
  "gen-ai-academy": [
    { src: "/images/Google%20cloud.png", alt: "Google Cloud logo" },
    { src: "/images/Hack%202%20Skill.jpeg", alt: "Hack2skill logo" },
  ],
};

function Hero() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 18 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 18 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);
  const heading = [
    ["Building", "digital"],
    ["experiences"],
    ["that", "solve"],
    ["real", "problems."],
  ];
  const heroTech = [
    ["React.js", "float-react"],
    ["TypeScript", "float-typescript"],
    ["Node.js", "float-node"],
    ["Python", "float-python"],
  ];

  function parallax(event: React.MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={reveal}
          transition={{ duration: 0.6 }}
        >
          <Eyebrow>Hello, I’m Shrikrishna</Eyebrow>
          <Title as="h1">
            <span className="hero-heading-lines">
              {heading.map((line, lineIndex) => (
                <span
                  className={`hero-heading-line ${
                    lineIndex >= 2 ? "accent-line" : ""
                  }`}
                  key={line.join("-")}
                >
                  {line.map((word, wordIndex) => (
                    <motion.span
                      initial={reduceMotion ? false : { opacity: 0, y: 38 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.08 + (lineIndex * 2 + wordIndex) * 0.065,
                        duration: 0.55,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      key={word}
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              ))}
            </span>
          </Title>
        </motion.div>
        <motion.div
          className="hero-intro"
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={reveal}
          transition={{ duration: 0.6, delay: 0.12 }}
        >
          <p className="hero-name">Shrikrishna Sutar</p>
          <p className="hero-role">
            Full Stack Developer <span>·</span> AI & Data Science Enthusiast
          </p>
          <p className="hero-description">
            I build modern web applications and intelligent solutions by
            combining creative frontend experiences, reliable backend systems
            and practical AI technologies.
          </p>
          <div className="button-row">
            <ButtonLink to="/#projects">
              Explore my work <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink to="#" variant="outline">
              Resume pending
            </ButtonLink>
            <ButtonLink to="/#contact" variant="text">
              Let’s connect <ArrowDown size={16} />
            </ButtonLink>
          </div>
        </motion.div>
      </div>
      <motion.div
        className="hero-visual"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        onMouseMove={parallax}
        onMouseLeave={() => {
          pointerX.set(0);
          pointerY.set(0);
        }}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
      >
        <div className="profile-frame">
          <PlaceholderImage
            label="Profile photo"
            src={portfolioAssets.profilePhoto}
            tall
          />
        </div>
        {heroTech.map(([name, position], index) => (
          <motion.span
            animate={
              reduceMotion ? undefined : { y: [0, index % 2 ? 5 : -5, 0] }
            }
            className={`floating-tech ${position}`}
            key={name}
            transition={{
              duration: 3.4 + index * 0.35,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <TechLogo name={name} size={21} />
            <small>{name}</small>
          </motion.span>
        ))}
        <div className="hero-index">
          <span>Portfolio</span>
          <strong>01</strong>
        </div>
      </motion.div>
      <motion.a
        className="scroll-indicator"
        href="#about"
        animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <span>Scroll to explore</span>
        <ArrowDown size={15} />
      </motion.a>
    </section>
  );
}

const aboutTickerPhrases = [
  "FULL STACK DEVELOPMENT",
  "MERN STACK",
  "AI & DATA SCIENCE",
  "PROBLEM SOLVING",
  "OPEN SOURCE",
];

function AboutTicker({
  direction = "right-to-left",
}: {
  direction?: "right-to-left" | "left-to-right";
}) {
  const renderSequence = (hidden = false) => (
    <div className="about-ticker-sequence" aria-hidden={hidden || undefined}>
      {Array.from({ length: 3 }, (_, repeat) =>
        aboutTickerPhrases.map((phrase) => (
          <span
            className="about-ticker-phrase"
            key={`${repeat}-${phrase}`}
            aria-hidden={hidden || repeat > 0 || undefined}
          >
            {phrase}
            <span className="about-ticker-dot" aria-hidden="true" />
          </span>
        )),
      )}
    </div>
  );

  return (
    <aside className="about-ticker" aria-label="Professional highlights">
      <div className="about-ticker-viewport">
        <div className="about-ticker-track" data-direction={direction}>
          {renderSequence()}
          {renderSequence(true)}
        </div>
      </div>
    </aside>
  );
}

function About() {
  return (
    <section className="section section-about" id="about">
      <div className="about-layout">
        <SectionIntro label="01 · ABOUT" title="A little about me." />
        <div className="about-copy">
          <p className="lead">
            I’m an AI & Data Science engineering student building at the
            intersection of thoughtful interfaces, dependable systems and
            intelligent technology.
          </p>
          <p>
            My interests span the full product journey—from shaping responsive
            frontend experiences and backend architecture to working with
            databases, APIs and practical machine learning. I’m equally
            motivated by problem solving and the open-source communities that
            make technology better.
          </p>
          <div className="interest-list" aria-label="Professional interests">
            {[
              "Full Stack Development",
              "MERN Stack",
              "AI & Machine Learning",
              "Problem Solving",
              "Open Source",
            ].map((interest) => (
              <span key={interest}>{interest}</span>
            ))}
          </div>
        </div>
      </div>
      <AboutTicker />
    </section>
  );
}

function Skills() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="section section-dark skills-section" id="skills">
      <motion.div
        className="skills-intro-reveal"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: reduceMotion ? 0.01 : 0.55, ease: "easeOut" }}
      >
        <SectionIntro
        label="02 · Technical practice"
        title="Technologies I work with."
        copy="A versatile toolkit for designing, developing and delivering complete digital products."
          light
        />
      </motion.div>
      <div className="technology-marquee-rows">
        {skillMarqueeRows.map((row, index) => (
          <article className="technology-marquee-row" key={row.title}>
            <div className="technology-marquee-heading">
              <span className="technology-marquee-number" aria-hidden="true">
                0{index + 1}
              </span>
              <h3>{row.title}</h3>
              <span className="technology-marquee-rule" aria-hidden="true" />
            </div>
            <TechnologyMarquee items={row.items} direction={row.direction} />
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  reduceMotion,
}: {
  project: Project;
  index: number;
  reduceMotion: boolean;
}) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [2, -2]), {
    stiffness: 180,
    damping: 22,
    mass: 0.35,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-2, 2]), {
    stiffness: 180,
    damping: 22,
    mass: 0.35,
  });
  const screenshot =
    (portfolioAssets.projectScreenshots as Record<string, string[]>)[project.slug]?.[0];
  const detailPath = "/projects/" + project.slug;

  function movePointer(event: ReactPointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));

    event.currentTarget.style.setProperty("--pointer-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${y * 100}%`);
    event.currentTarget.style.setProperty("--image-shift-x", `${(x - 0.5) * -5}px`);
    event.currentTarget.style.setProperty("--image-shift-y", `${(y - 0.5) * -4}px`);
    pointerX.set(x - 0.5);
    pointerY.set(y - 0.5);
  }

  function resetPointer(event: ReactPointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--pointer-x", "50%");
    event.currentTarget.style.setProperty("--pointer-y", "40%");
    event.currentTarget.style.setProperty("--image-shift-x", "0px");
    event.currentTarget.style.setProperty("--image-shift-y", "0px");
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.article
      className="project-card-shell"
      key={project.slug}
      initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        delay: reduceMotion ? 0 : (index % 3) * 0.075,
        duration: reduceMotion ? 0.01 : 0.55,
        ease: "easeOut",
      }}
    >
      <motion.div
        className="project-card"
        data-accent={project.accent}
        onPointerMove={movePointer}
        onPointerLeave={resetPointer}
        style={{
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
          transformPerspective: 1100,
          transformStyle: "preserve-3d",
        }}
      >
      <Link
        className="project-image-link"
        to={detailPath}
        aria-label={"Read more about " + project.title}
      >
        {screenshot ? (
          <img
            className="project-image"
            src={screenshot}
            alt={project.shortTitle + " project screenshot"}
            loading="lazy"
          />
        ) : (
          <div
            className={"project-visual-fallback accent-" + project.accent}
            role="img"
            aria-label={project.shortTitle + " " + project.category + " visual"}
          >
            <span>{project.category}</span>
            <strong>{project.shortTitle}</strong>
            <i aria-hidden="true" />
          </div>
        )}
        {project.status && <span className="project-status-badge">{project.status}</span>}
      </Link>

      <div className="project-card-body">
        <span className="project-card-watermark" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className="card-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-card-description">{project.description}</p>
        {project.features.length > 0 && <ul className="project-card-features" aria-label={`${project.shortTitle} features`}>
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>}
        <div className="tag-list compact tech-badge-list">
          {project.stack.map((item) => (
            <TechBadge compact key={item} name={item} />
          ))}
        </div>
        <div className="project-actions">
          {project.liveUrl && (
            <a
              className="project-action"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"Open " + project.title + " live demo in a new tab"}
            >
              Live Demo <ArrowRight size={13} />
            </a>
          )}
          {project.githubUrl && (
            <a
              className="project-action"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"Open " + project.title + " GitHub repository in a new tab"}
            >
              GitHub <ArrowRight size={13} />
            </a>
          )}
          <Link
            className="project-action project-action-detail"
            to={detailPath}
          >
            Case study <ArrowRight size={13} />
          </Link>
        </div>
      </div>
      </motion.div>
    </motion.article>
  );
}

function Projects() {
  const reduceMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const orbY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const orbYReverse = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      className="section projects-section"
      id="projects"
      ref={sectionRef}
    >
      <motion.span
        className="project-background-orb project-background-orb-one"
        aria-hidden="true"
        style={{ y: reduceMotion ? 0 : orbY }}
      />
      {!reduceMotion && (
        <motion.span
          className="project-background-orb project-background-orb-two"
          aria-hidden="true"
          style={{ y: orbYReverse }}
        />
      )}
      <motion.div
        className="section-heading-row project-section-heading"
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0.01 : 0.65, ease: "easeOut" }}
      >
        <div className="section-intro project-heading-copy">
          <Eyebrow light>03 · Selected Projects</Eyebrow>
          <Title light>
            Work built with <span className="project-heading-gradient">purpose.</span>
          </Title>
          <p className="intro-copy text-sand">
            A collection of applications, experiments and solutions I've built.
          </p>
          <span className="project-heading-mark" aria-hidden="true" />
        </div>
        <span className="project-count">
          {String(projects.length).padStart(2, "0")} projects
        </span>
      </motion.div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard
            index={index}
            key={project.slug}
            project={project}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
    </section>
  );
}
function Education() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="section education-section" id="education">
      <SectionIntro
        label="04 · Education"
        title="Education & academic journey."
      />

      <div className="education-timeline">
        <span className="education-timeline-line" aria-hidden="true" />
        {education.map((item, index) => (
          <motion.article
            className={`education-timeline-item ${index % 2 ? "is-right" : "is-left"}`}
            initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            key={item.slug}
            transition={{ delay: reduceMotion ? 0 : index * 0.08, duration: reduceMotion ? 0.01 : 0.5 }}
            viewport={{ once: true, amount: 0.2 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="education-card">
              <span className="education-sequence">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="education-period">{item.period}</p>
              <h3>{item.qualification}</h3>
              <p className="education-institution">{item.institution}</p>
              <p className="education-board">{item.board}</p>
              <div className="education-status"><Tag>{item.status}</Tag></div>

              <div className="education-card-logos">
                {item.institutionLogo && (
                  <div className="education-logo">
                    <img
                      src={item.institutionLogo}
                      alt={`${item.institution} logo`}
                      loading="lazy"
                    />
                  </div>
                )}
                {item.universityLogo && (
                  <div className="education-logo">
                    <img
                      src={item.universityLogo}
                      alt={`${item.board} logo`}
                      loading="lazy"
                    />
                  </div>
                )}
              </div>

              <ButtonLink to={`/education/${item.slug}`} variant="text">
                View academic details <ArrowRight size={15} />
              </ButtonLink>
            </div>
            <span className="education-timeline-node" aria-hidden="true">
              <span />
            </span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const reduceMotion = useReducedMotion();
  const internships = experiences.filter((item) => item.type === "Internship");
  const featuredExperience = internships[0];
  const supportingExperiences = internships.slice(1);
  const contributions = experiences.filter(
    (item) => item.type === "Open Source Contribution",
  );

  return (
    <section className="section section-dark career-section" id="experience">
      <div className="section-intro experience-intro">
        <Eyebrow light>05 / Experience &amp; Contribution</Eyebrow>
        <Title>
          Experience that shapes{" "}
          <span className="experience-title-accent">the work.</span>
        </Title>
        <p className="intro-copy">
          Professional experiences, internships and open-source contributions
          that have shaped my development journey.
        </p>
      </div>

      {featuredExperience && (
        <motion.article
          className="career-featured"
          initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.5 }}
        >
          <div className="career-feature-topline">
            <span>01 / Featured experience</span>
            <span>{featuredExperience.type}</span>
          </div>
          <div className="career-feature-heading">
            <div className="career-feature-identity">
              {featuredExperience.organizationLogo && (
                <span className="career-feature-logo">
                  <img
                    src={featuredExperience.organizationLogo}
                    alt={featuredExperience.organization + " logo"}
                  />
                </span>
              )}
              <div>
                <p>{featuredExperience.organization}</p>
                <h3>{featuredExperience.role}</h3>
              </div>
            </div>
            <div className="career-feature-meta">
              <span>{featuredExperience.date}</span>
              {featuredExperience.location && <span>{featuredExperience.location}</span>}
              {featuredExperience.duration && <span>{featuredExperience.duration}</span>}
            </div>
          </div>
          <p className="career-feature-description">{featuredExperience.description}</p>
          <ul className="career-card-responsibilities">
            {featuredExperience.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
          </ul>
          <div className="career-tags">
            {featuredExperience.keywords.map((keyword) => (
              <span key={keyword}>{keyword}</span>
            ))}
          </div>
          <Link className="career-detail-link" to={"/experience/" + featuredExperience.slug}>
            Explore this experience <ArrowRight size={16} />
          </Link>
          <span className="career-feature-watermark" aria-hidden="true">01</span>
        </motion.article>
      )}

      <div className="career-supporting-grid">
        {supportingExperiences.map((item, index) => (
          <motion.article
            className={"career-card career-card-" + (index + 1)}
            key={item.slug}
            initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ delay: reduceMotion ? 0 : index * 0.08, duration: reduceMotion ? 0.01 : 0.42 }}
          >
            <div className="career-card-topline">
              <span>{String(index + 2).padStart(2, "0")}</span>
              <span>{item.type}</span>
            </div>
            <div className="career-card-identity">
              {item.organizationLogo && (
                <span className="career-card-logo">
                  <img src={item.organizationLogo} alt={item.organization + " logo"} />
                </span>
              )}
              <div>
                <p>{item.organization}</p>
                <h3>{item.role}</h3>
              </div>
            </div>
            <div className="career-card-meta">
              <span>{item.date}</span>
              {item.duration && <span>{item.duration}</span>}
              {item.location && <span>{item.location}</span>}
            </div>
            <p className="career-card-description">{item.description}</p>
            <ul className="career-card-responsibilities">
              {item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
            </ul>
            <div className="career-tags">
              {item.keywords.map((keyword) => (
                <span key={keyword}>{keyword}</span>
              ))}
            </div>
            <Link className="career-detail-link" to={"/experience/" + item.slug}>
              View experience <ArrowRight size={15} />
            </Link>
          </motion.article>
        ))}
      </div>

      {contributions.map((item) => {
        return (
          <motion.article
            className="career-contribution"
            key={item.slug}
            initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.45 }}
          >
            <div className="career-contribution-brand">
              <span className="career-contribution-number" aria-hidden="true">04</span>
              {item.organizationLogo && (
                <img src={item.organizationLogo} alt={item.organization + " logo"} />
              )}
              <span>Open source</span>
            </div>
            <div className="career-contribution-content">
              <div className="career-contribution-topline">
                <span>Community contribution</span>
                <span>{item.date}</span>
              </div>
              <h3>{item.organization}</h3>
              <p className="career-contribution-role">{item.role}</p>
              <p className="career-contribution-description">{item.description}</p>
              <ul className="career-responsibilities">
                {item.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
              <div className="career-tags">
                {item.keywords.map((keyword) => (
                  <span key={keyword}>{keyword}</span>
                ))}
              </div>
              <Link className="career-detail-link" to={"/experience/" + item.slug}>
                View contribution details <ArrowRight size={15} />
              </Link>
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}

function ResearchPublicationCard({
  publication,
  index,
  reduceMotion,
}: {
  publication: ResearchPublication;
  index: number;
  reduceMotion: boolean;
}) {
  return (
    <motion.article
      className="research-publication-card"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: reduceMotion ? 0 : index * 0.1, duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
    >
      <div className="research-card-topline">
        <span className="research-card-index"><FileText size={17} aria-hidden="true" /> {String(index + 1).padStart(2, "0")}</span>
        <span className="research-card-category">Research paper</span>
      </div>
      <h3>{publication.title}</h3>
      <div className="research-card-journal">
        <span>Journal</span>
        <div className="research-card-publisher">
          <img src={publication.publisherLogo} alt={`${publication.publisherName} logo`} loading="lazy" />
          <div>
            <p>{publication.journal}</p>
            <small>{publication.publisherName}</small>
          </div>
        </div>
      </div>
      <div className="research-card-publication-meta">
        <div><span>Publication</span><p>{publication.publication}</p></div>
        {publication.published && <div><span>Published</span><p>{publication.published}</p></div>}
      </div>
      <div className="research-card-authors">
        <span>Authors</span>
        <p>{publication.authors.join(" · ")}</p>
      </div>
      <p className="research-card-description">{publication.description}</p>
      {(publication.context || publication.reportedResult) && <p className="research-card-note">
        <span>{publication.context ? "Conference presentation" : "Result reported in the paper"}</span>
        {publication.context ?? publication.reportedResult}
      </p>}
      <div className="research-card-topics" aria-label="Research topics">
        {publication.topics.map((topic) => <span key={topic}>{topic}</span>)}
      </div>
      <div className="research-card-actions">
        <a
          className="research-card-link"
          href={publication.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Read ${publication.title} research paper (opens in a new tab)`}
        >
          <span>Read Research Paper</span><ArrowUpRight size={17} aria-hidden="true" />
        </a>
        {publication.publicationUrl && <a className="research-card-link research-card-link-secondary" href={publication.publicationUrl} target="_blank" rel="noopener noreferrer">
          <span>{publication.doi ? "Publisher Page" : "Publisher PDF"}</span><ArrowUpRight size={17} aria-hidden="true" />
        </a>}
        {publication.doi && <a className="research-card-doi" href={`https://doi.org/${publication.doi}`} target="_blank" rel="noopener noreferrer" aria-label={`Open DOI ${publication.doi}`}>
          DOI: {publication.doi}
        </a>}
      </div>
      <span className="research-card-watermark" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
    </motion.article>
  );
}

function ResearchPublications() {
  const reduceMotion = useReducedMotion() ?? false;
  return (
    <section className="section research-section" id="research">
      <SectionIntro
        label="06 / Research & Publications"
        title="Research that moves ideas forward."
        copy="Exploring practical solutions through research, experimentation, and applied technology."
      />
      <div className="research-publications-grid">
        {researchPublications.map((publication, index) => <ResearchPublicationCard
          index={index}
          key={publication.slug}
          publication={publication}
          reduceMotion={reduceMotion}
        />)}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="section" id="achievements">
      <SectionIntro
        label="07 · Milestones"
        title="Achievements that mark the journey."
      />
      <div className="achievement-grid">
        {achievements.map((achievement, index) => {
          const number = String(index + 1).padStart(2, "0");
          const visualAssets = achievementArtwork[achievement.slug] ?? [];
          return (
            <article
              className={`achievement-card ${index % 2 ? "achievement-card-reverse" : ""}`}
              key={achievement.slug}
            >
              <div className="achievement-content">
                <span className="achievement-label">
                  {number}, {achievement.category}
                </span>
                <h3 className="achievement-title">{achievement.title}</h3>
                <div className="achievement-meta-tags">
                  <span>{achievement.organization}</span>
                  <span>{achievement.year}</span>
                  <span>{achievement.category}</span>
                </div>
                <p className="achievement-description">
                  {achievement.description}
                </p>
                <div className="achievement-keywords">
                  {achievement.keywords.map((keyword) => (
                    <span key={keyword}>{keyword}</span>
                  ))}
                </div>
                {achievement.proofUrl ? (
                  <a
                    className="proof-status"
                    href={achievement.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View certificate <ArrowRight size={13} />
                  </a>
                ) : (
                  <span className="proof-status">Certificate not provided</span>
                )}
              </div>
              <div className="achievement-visual">
                <span className="achievement-visual-number" aria-hidden="true">
                  {number}
                </span>
                <span className="achievement-visual-orbit" aria-hidden="true" />
                <div
                  className={`achievement-visual-branding ${visualAssets.length > 1 ? "is-multiple" : ""}`}
                >
                  {visualAssets.map((asset) => (
                    <span className="achievement-visual-brand" key={asset.src}>
                      <img
                        src={asset.src}
                        alt={asset.alt}
                        loading="lazy"
                        width="210"
                        height="140"
                      />
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Certifications() {
  const midpoint = Math.ceil(certifications.length / 2);
  const rows = [certifications.slice(0, midpoint), certifications.slice(midpoint)];

  return (
    <section className="section certifications-section" id="certifications">
      <SectionIntro
        label="08 · Certifications & learning"
        title="A growing record of focused learning."
        copy="Practical experience, recognized through the certificates and learning records collected along the way."
      />
      <div className="certification-marquee" aria-label="Certificates">
        {rows.map((row, rowIndex) => {
          const trackItems = row.length > 0 ? [...row, ...row] : [];
          return (
            <div
              className={`certification-marquee-row row-${rowIndex + 1}`}
              key={rowIndex}
            >
              <div
                className="certification-track"
                style={{ "--track-duration": `${Math.max(30, row.length * 12)}s` } as CSSProperties}
              >
                {trackItems.map((certificate, itemIndex) => {
                  const isDuplicate = itemIndex >= row.length;
                  return (
                    <article
                      className="certification-card"
                      key={`${certificate.slug}-${itemIndex}`}
                      aria-hidden={isDuplicate || undefined}
                    >
                      <a
                        className="certificate-preview"
                        href={certificate.filePath}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={isDuplicate ? -1 : undefined}
                        aria-label={`Open original ${certificate.fileType.toUpperCase()} certificate: ${certificate.title}`}
                      >
                        <img
                          src={certificate.previewPath}
                          alt={`${certificate.title} certificate preview`}
                          loading="lazy"
                        />
                      </a>
                      <div className="certification-card-top">
                        <span className="certification-logos" aria-hidden="true">
                          {certificate.issuerLogos?.length ? (
                            certificate.issuerLogos.map((logo) => (
                              <span className="certification-icon" key={logo}>
                                <img src={logo} alt="" />
                              </span>
                            ))
                          ) : certificate.issuer === "HackerRank" ? (
                            <span className="certification-icon">
                              <svg height="22" viewBox="0 0 24 24" width="22">
                                <path d={siHackerrank.path} fill="#00EA64" />
                              </svg>
                            </span>
                          ) : (
                            <span className="certification-icon"><Award size={21} /></span>
                          )}
                        </span>
                        <span className="certification-category">
                          {certificate.category}
                        </span>
                      </div>
                      <p className="certification-issuer-name">{certificate.issuer}</p>
                      <h3>{certificate.title}</h3>
                      {certificate.date && (
                        <p className="certification-date">
                          <span>{certificate.dateLabel}</span>
                          <time>{certificate.date}</time>
                        </p>
                      )}
                      <div className="certification-actions">
                        <a
                          className="certification-link"
                          href={certificate.filePath}
                          target="_blank"
                          rel="noreferrer"
                          tabIndex={isDuplicate ? -1 : undefined}
                        >
                          View Certificate <ArrowRight size={15} />
                        </a>
                        <a
                          className="certification-download"
                          href={certificate.filePath}
                          download
                          tabIndex={isDuplicate ? -1 : undefined}
                          aria-label={`Download original certificate: ${certificate.title}`}
                        >
                          <Download size={15} />
                          <span>Download</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const contactCards = [
    {
      label: "Email",
      value: contactInfo.email,
      description:
        "Drop me an email for opportunities, collaborations, or project discussions.",
      href: `mailto:${contactInfo.email}`,
      icon: <Mail size={21} />,
      external: false,
    },
    {
      label: "Phone",
      value: contactInfo.phone,
      description:
        "Feel free to call me for professional discussions and opportunities.",
      href: contactInfo.phoneLink,
      icon: <Phone size={21} />,
      external: false,
    },
    {
      label: "LinkedIn",
      value: contactInfo.linkedinName,
      description: "Connect with me and explore my professional journey.",
      href: contactInfo.linkedin,
      icon: <TechLogo name="LinkedIn" size={21} />,
      external: true,
    },
    {
      label: "GitHub",
      value: contactInfo.githubUsername,
      description:
        "Explore my projects, repositories, and open-source contributions.",
      href: contactInfo.github,
      icon: <TechLogo name="GitHub" size={21} />,
      external: true,
    },
  ];
  return (
    <motion.section
      className="section contact-section"
      id="contact"
      initial={{ opacity: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.65 }}
    >
      <div className="contact-eyebrow">
        <span aria-hidden="true" /> Let&apos;s connect
      </div>
      <div className="contact-shell">
        <div className="contact-intro">
          <span className="contact-overline">Open to opportunities</span>
          <h2 className="contact-title">
            Let&apos;s build something
            <span>meaningful together.</span>
          </h2>
          <p className="contact-description">
            I&apos;m always open to exciting opportunities, collaborations, and
            discussions around software development, full-stack engineering,
            and innovative technologies. Have an idea or opportunity? Let&apos;s
            connect.
          </p>
          <a className="contact-cta" href={`mailto:${contactInfo.email}`}>
            <Mail size={17} /> Send Me an Email <ArrowRight size={16} />
          </a>
        </div>
        <div className="contact-cards">
          {contactCards.map((contact) => (
            <a
              className="contact-card"
              href={contact.href}
              key={contact.label}
              target={contact.external ? "_blank" : undefined}
              rel={contact.external ? "noreferrer" : undefined}
              aria-label={`${contact.label}: ${contact.value}`}
            >
              <span className="contact-card-icon">{contact.icon}</span>
              <span className="contact-card-copy">
                <strong>{contact.label}</strong>
                <span className="contact-card-value">{contact.value}</span>
                <span className="contact-card-description">
                  {contact.description}
                </span>
              </span>
              <ArrowRight className="contact-card-arrow" size={16} />
            </a>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <span className="brand-mark">SS</span>
        <strong>{contactInfo.shortName}</strong>
      </div>
      <p className="footer-credit">Designed &amp; Developed by {contactInfo.shortName}</p>
      <nav className="footer-links" aria-label="Contact and social links">
        <a href={contactInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><TechLogo name="GitHub" size={18} /></a>
        <a href={contactInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><TechLogo name="LinkedIn" size={18} /></a>
        <a href={`mailto:${contactInfo.email}`} aria-label={`Email ${contactInfo.name}`}><Mail size={18} /></a>
        <a href={contactInfo.phoneLink} aria-label={`Call ${contactInfo.name}`}><Phone size={18} /></a>
        <a className="footer-home-link" href="/#home">Back to top</a>
      </nav>
      <p className="footer-copyright">&copy; {new Date().getFullYear()} {contactInfo.name}. All rights reserved.</p>
    </footer>
  );
}

export function Home() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash)
      requestAnimationFrame(() =>
        document.querySelector(hash)?.scrollIntoView(),
      );
  }, []);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <ResearchPublications />
        <Achievements />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
