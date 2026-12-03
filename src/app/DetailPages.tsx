import { PdfPreview } from "./PdfPreview"
import { useEffect, useState, useRef } from "react"
import type { ReactNode } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
// import HTMLFlipBook from "react-pageflip"
// import { Document, Page as PdfPage, pdfjs } from "react-pdf"

import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Database,
  ExternalLink,
  Code2,
  Layers3,
  Maximize2,
  Server,
  Sparkles,
  X,
  FileText,
  Monitor,

  UserRound,
  Coins,
  Wallet,
  ChartNoAxesCombined,
  LayoutDashboard,
    Utensils,
  ShoppingCart,
  ShieldCheck,
  CreditCard,
   HeartHandshake,
  Palette,
  Compass,
   FileSearch,
  Brain,
  BriefcaseBusiness,
  Target,
  FilePenLine,
  FileDown,
} from "lucide-react"

import {

  MessageCircle,
  Sprout,
  ScanSearch,
  CloudSun,
  TriangleAlert,
  TrendingUp,
  Map,
  MapPin,
  Users,
  Search,
Image as ImageIcon,
  MonitorSmartphone,
  RefreshCw,

  History,
  Smartphone,
  Bot,
} from "lucide-react"

import {
  Eye,
  EyeOff,
} from "lucide-react"

import { Link, useParams } from "react-router"
import { Header } from "./Navigation"
import {
  beAcademicRecord,
  education,
  experiences,
  portfolioAssets,
  projectPeriods,
  projects,
  type DiplomaSemesterRecord,
  type DiplomaCertificate,
  type DiplomaSummary,
  type EducationYear,
} from "./data"

import { TechBadge, TechLogo } from "./Tech"

import {
  ButtonLink,
  Eyebrow,
  PlaceholderImage,
  SectionIntro,
  Tag,
  Title,
} from "./ui"


function NotFound({ type }: { type: string }) {
  useEffect(() => {
    document.title = `${type} not found Â· Shrikrishna Sutar`
  }, [type])
  return (
    <>
      <Header />
      <main className="not-found">
        <Eyebrow>404 Â· {type}</Eyebrow>
        <Title>That page isnâ€™t in the portfolio.</Title>
        <p>The requested entry may have moved or is not available.</p>
        <ButtonLink to="/">Return home</ButtonLink>
      </main>
    </>
  )
}

const featureIconMap = {
  chatbot: MessageCircle,
  crop: Sprout,
  disease: ScanSearch,
  weather: CloudSun,
  disaster: TriangleAlert,
  market: TrendingUp,
  soil: Map,
  testing: MapPin,
  connect: Users,
  search: Search,
  dashboard: MonitorSmartphone,
  refresh: RefreshCw,
 image: ImageIcon,
  coins: Coins,
  "user-round": UserRound,
  "credit-card": CreditCard,
  "cloud-sun": CloudSun,
  monitor: Monitor,
   history: History,
  smartphone: Smartphone,
  bot: Bot,
   wallet: Wallet,
  "chart-no-axes-combined": ChartNoAxesCombined,
    utensils: Utensils,
  "layout-dashboard": LayoutDashboard,
  "shopping-cart": ShoppingCart,
  "shield-check": ShieldCheck,
    "heart-handshake": HeartHandshake,
  palette: Palette,
  compass: Compass,
  "file-search": FileSearch,
  brain: Brain,
  "briefcase-business": BriefcaseBusiness,
  target: Target,
  "file-pen-line": FilePenLine,
  "file-down": FileDown,


  default: Sparkles,
}

function ProjectScreenshotGallery({ title, images }: { title: string; images: string[] }) {
  const [active, setActive] = useState<number | null>(null)
  if (!images.length) return null
  return <>
    <div className="project-gallery-grid">
      {images.map((image, index) => <button className="project-gallery-item" key={image} type="button" onClick={() => setActive(index)} aria-label={`View screenshot ${index + 1} of ${title}`}>
        <img src={image} alt={`${title} screenshot ${index + 1}`} loading="lazy" />
        <span>Screenshot {String(index + 1).padStart(2, "0")} <Maximize2 size={15} /></span>
      </button>)}
    </div>
    <AnimatePresence>
      {active !== null && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={`${title} screenshot preview`} onClick={() => setActive(null)}>
        <button className="lightbox-close" type="button" onClick={() => setActive(null)} aria-label="Close screenshot preview"><X /></button>
        <div className="project-lightbox-content" onClick={(event) => event.stopPropagation()}>
          <img src={images[active]} alt={`${title} screenshot ${active + 1}`} />
          <p>{title} · Screenshot {String(active + 1).padStart(2, "0")}</p>
        </div>
      </motion.div>}
    </AnimatePresence>
  </>
}

function formatProjectPeriodDate(value: string) {
  if (value === "Present") return value
  const [year, month] = value.split("-").map(Number)
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(year, month - 1, 1))
}

function ProjectJourneyCard({
  number,
  category,
  badge,
  title,
  children,
}: {
  number: number
  category: string
  badge?: string
  title: string
  children: ReactNode
}) {
  const formattedNumber = String(number).padStart(2, "0")
  return <article className="project-journey-card">
    <div className="project-journey-card-topline">
      <span>{category}</span>
      {badge && <span className="project-journey-card-badge">{badge}</span>}
    </div>
    <h3>{title}</h3>
    <div className="project-journey-card-content">{children}</div>
    <span className="project-journey-card-number" aria-hidden="true">{formattedNumber}</span>
  </article>
}

export function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  const reduceMotion = useReducedMotion() ?? false
  useEffect(() => {
    if (project) document.title = `${project.title} · Shrikrishna Sutar`
    window.scrollTo(0, 0)
  }, [project])
  if (!project) return <NotFound type="Project" />

  const screenshotMap = portfolioAssets.projectScreenshots as Record<string, string[]>
  const screenshots = screenshotMap[project.slug] ?? []
  const index = projects.indexOf(project)
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 2)
  const projectPeriod = projectPeriods.find((period) => period.projectSlug === project.slug)
  const displayedStatus = projectPeriod?.end === "Present" ? "Ongoing" : project.status
  const hasTimeline = Boolean(projectPeriod?.start || projectPeriod?.end || project.startDate || project.endDate)
  const timelineEvents = projectPeriod
    ? [
        { label: "START", date: formatProjectPeriodDate(projectPeriod.start), title: "Project started" },
        projectPeriod.end === "Present"
          ? { label: "CURRENT", date: "Present", title: "Ongoing" }
          : { label: "END", date: formatProjectPeriodDate(projectPeriod.end), title: "Project period end" },
      ]
    : [
        ...(project.startDate ? [{ label: "START", date: project.startDate, title: "Project started" }] : []),
        ...(project.endDate ? [{ label: "END", date: project.endDate, title: "Project period end" }] : []),
      ]
  const hasChallenges = Boolean(project.challenges?.length)
  const hasOutcomes = Boolean(project.results?.length || project.learnings?.length)
  const showJourney = hasTimeline || hasChallenges || hasOutcomes
  const journeyCardKinds = [
    ...(hasTimeline ? ["timeline"] : []),
    ...(hasChallenges ? ["challenges"] : []),
    ...(hasOutcomes ? ["outcomes"] : []),
  ]
  const journeyCardNumber = (kind: string) => journeyCardKinds.indexOf(kind) + 1
  const periodBadge = projectPeriod
    ? `${formatProjectPeriodDate(projectPeriod.start)} – ${formatProjectPeriodDate(projectPeriod.end)}`
    : undefined
  const revealProps = reduceMotion ? {} : {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.45 },
  }

  return <>
    <Header />
    <motion.main className="project-detail-page" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.35 }}>
      <nav className="project-breadcrumb" aria-label="Breadcrumb">
        <Link to="/#projects"><ArrowLeft size={15} /> All projects</Link><span aria-hidden="true">/</span><span>{project.shortTitle}</span>
      </nav>

      <section className="project-hero">
        <div className="project-hero-copy">
          <Eyebrow>{String(index + 1).padStart(2, "0")} / {project.category}</Eyebrow>
          <Title as="h1">{project.title}</Title>
          <p>{project.description}</p>
          <div className="project-hero-actions">
            {project.liveUrl && <ButtonLink to={project.liveUrl} external><ExternalLink size={16} /> Live Demo</ButtonLink>}
            {project.githubUrl && <ButtonLink to={project.githubUrl} variant="outline" external><Code2 size={16} /> GitHub Repository</ButtonLink>}
          </div>
          <div className="project-hero-meta">{project.stack.slice(0, 3).map((technology) => <span key={technology}>{technology}</span>)}{displayedStatus && <span>{displayedStatus}</span>}</div>
        </div>
        {screenshots[0] && <motion.figure className="project-hero-visual" initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.55 }}>
          <img src={screenshots[0]} alt={`${project.title} interface preview`} /><figcaption>{project.shortTitle} · Project preview</figcaption>
        </motion.figure>}
      </section>

      {screenshots.length > 0 && <motion.section className="case-section project-section" {...revealProps}>
        <SectionIntro label="01 / Screenshots" title="The project, in view." />
        <ProjectScreenshotGallery title={project.shortTitle} images={screenshots} />
      </motion.section>}

      <motion.section className="case-section section-sand project-overview" {...revealProps}>
        <SectionIntro label="02 / Project overview" title="Purpose and context." />
        <div className="project-overview-copy"><p>{project.description}</p>
          {project.problemStatement && <div><span>PROBLEM STATEMENT</span><p>{project.problemStatement}</p></div>}
          {project.solution && <div><span>SOLUTION</span><p>{project.solution}</p></div>}
          {project.objective && <div><span>PROJECT OBJECTIVE</span><p>{project.objective}</p></div>}
        </div>
      </motion.section>

      {project.architecture && project.architecture.length > 0 && <motion.section className="case-section project-section" {...revealProps}>
        <SectionIntro label="03 / System architecture" title="How the platform is structured." />
        <div className="project-workflow">{project.architecture.map((step, i) => <article className="project-workflow-step" key={`${i}-${step}`}>
          <span>{String(i + 1).padStart(2, "0")}</span><p>{step}</p>{i < project.architecture!.length - 1 && <ArrowRight aria-hidden="true" />}
        </article>)}</div>
      </motion.section>}

      {project.workflow.length > 0 && <motion.section className="case-section project-section" {...revealProps}>
        <SectionIntro label={project.architecture?.length ? "04 / Workflow" : "03 / Workflow"} title="How the experience connects." />
        <div className="project-workflow">{project.workflow.map((step, i) => <article className="project-workflow-step" key={`${i}-${step}`}>
          <span>{String(i + 1).padStart(2, "0")}</span><p>{step}</p>{i < project.workflow.length - 1 && <ArrowRight aria-hidden="true" />}
        </article>)}</div>
        {project.workflowImage && <figure className="project-workflow-image"><img src={project.workflowImage} alt={`${project.title} workflow diagram`} loading="lazy" /></figure>}
      </motion.section>}

      {project.stack.length > 0 && <motion.section className="case-section section-sand project-section" {...revealProps}>
        <SectionIntro label={project.architecture?.length ? "05 / Technology" : "04 / Technology"} title="Tools behind the experience." />
        <div className="project-tech-grid">{project.stack.map((technology, i) => <div className="project-tech-item" key={technology}><span>{String(i + 1).padStart(2, "0")}</span><TechLogo name={technology} size={23} /><strong>{technology}</strong></div>)}</div>
      </motion.section>}

      {project.features.length > 0 && <motion.section className="case-section project-section" {...revealProps}>
        <SectionIntro label={project.architecture?.length ? "06 / Features" : "05 / Features"} title="What the project delivers." />
        <div className="project-feature-list">{project.features.map((feature, i) => {
          const iconName = project.featureIcons?.[i]
          const Icon = iconName && iconName in featureIconMap ? featureIconMap[iconName as keyof typeof featureIconMap] : null
          const description = project.featureDescriptions?.[i]
          return <article className="project-feature" key={`${i}-${feature}`}><span>{String(i + 1).padStart(2, "0")}</span><div>{Icon && <Icon size={19} aria-hidden="true" />}<h3>{feature}</h3>{description && <p>{description}</p>}</div></article>
        })}</div>
      </motion.section>}

      {showJourney && <motion.section className="case-section section-sand project-journey" {...revealProps}>
        <SectionIntro label={project.architecture?.length ? "07 / Development journey" : "06 / Development journey"} title="The work behind the project." />
        <div className="project-journey-grid">
          {hasTimeline && <ProjectJourneyCard number={journeyCardNumber("timeline")} category={project.category} badge={displayedStatus ?? periodBadge} title="Development period"><div className="project-date-timeline">
            <motion.span className="project-date-timeline-line" aria-hidden="true" initial={reduceMotion ? false : { scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }} />
            {timelineEvents.map((event, eventIndex) => <motion.div className={`project-date-event ${event.label === "CURRENT" ? "is-current" : ""}`} key={`${event.label}-${event.date}`} initial={reduceMotion ? false : { opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ delay: reduceMotion ? 0 : eventIndex * 0.1, duration: reduceMotion ? 0 : 0.35 }}>
              <span className="project-date-event-marker" aria-hidden="true" />
              <div><small>{event.label}</small><strong>{event.date}</strong><p>{event.title}</p></div>
            </motion.div>)}
          </div></ProjectJourneyCard>}
          {hasChallenges && <ProjectJourneyCard number={journeyCardNumber("challenges")} category={project.category} badge={String(project.challenges?.length ?? 0)} title="Problem solving"><div className="project-challenges">{project.challenges?.map((challenge, i) => <div key={`${i}-${challenge}`}><p>{challenge}</p>{project.solutions?.[i] && <p className="project-solution">{project.solutions[i]}</p>}</div>)}</div></ProjectJourneyCard>}
          {hasOutcomes && <ProjectJourneyCard number={journeyCardNumber("outcomes")} category={project.category} badge={String((project.results?.length ?? 0) + (project.learnings?.length ?? 0))} title="Outcomes"><div className="project-journey-outcomes">{project.results?.map((result, i) => <p key={`result-${i}`}>{result}</p>)}{project.learnings?.map((learning, i) => <p className="project-learning" key={`learning-${i}`}>{learning}</p>)}</div></ProjectJourneyCard>}
        </div>
      </motion.section>}

      {related.length > 0 && <section className="case-section project-related-section">
        <div className="project-related-heading"><SectionIntro label="Continue exploring" title="More selected projects." /><Link to="/#projects">All projects <ArrowRight size={15} /></Link></div>
        <div className="project-related-grid">{related.map((item) => {
          const image = screenshotMap[item.slug]?.[0]
          return <Link className="project-related-card" to={`/projects/${item.slug}`} key={item.slug}>{image && <img src={image} alt={`${item.shortTitle} project preview`} loading="lazy" />}<span>{item.category}</span><h3>{item.shortTitle}</h3><p>{item.description}</p><b>View project <ArrowRight size={14} /></b></Link>
        })}</div>
      </section>}

      <nav className="case-pagination" aria-label="Project pagination">
        <Link to={`/projects/${previous.slug}`}><ChevronLeft /><span>Previous project<small>{previous.shortTitle}</small></span></Link>
        <Link to={`/projects/${next.slug}`}><span>Next project<small>{next.shortTitle}</small></span><ChevronRight /></Link>
      </nav>
    </motion.main>
  </>
}

function getYearMetrics(year: EducationYear) {
  return [
    {
      label: "Marks obtained",
      value:
        year.obtainedMarks === null
          ? ""
          : year.obtainedMarks.toLocaleString("en-IN"),
    },
    {
      label: "Total marks",
      value:
        year.totalMarks === null ? "" : year.totalMarks.toLocaleString("en-IN"),
    },
    { label: "Percentage", value: year.percentage },
    { label: "SGPA", value: year.sgpa },
    { label: "CGPA", value: year.cgpa },
  ].filter((metric) => metric.value)
}

function DiplomaAcademicTimeline({
  semesters,
  summary,
  certificate,
  boardLogo,
  reduceMotion,
}: {
  semesters: DiplomaSemesterRecord[]
  summary: DiplomaSummary
  certificate?: DiplomaCertificate
  boardLogo?: string
  reduceMotion: boolean
}) {
  return (
    <div className="diploma-academic-record">
      <div className="diploma-semester-grid" aria-label="Diploma semester results">
        {semesters.map((semester, index) => (
          <motion.article
            className={`diploma-semester-card ${semester.status === "EX" ? "is-exempt" : ""}`}
            key={semester.number}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.38, delay: reduceMotion ? 0 : index * 0.06 }}
            whileHover={reduceMotion ? undefined : { y: -3 }}
          >
            {semester.marksheetImage ? (
              <a className="diploma-certificate-preview" href={semester.marksheetImage} target="_blank" rel="noopener noreferrer" aria-label={`Open original ${semester.marksheetLabel ?? `semester ${semester.number}`} marksheet`}>
                <img src={semester.marksheetImage} alt={`MSBTE ${semester.marksheetLabel ?? `semester ${semester.number}`} marksheet preview`} loading="lazy" />
              </a>
            ) : (
              <div className="diploma-certificate-preview diploma-certificate-empty" aria-label="No individual marksheet image available">
                <span>{String(semester.number).padStart(2, "0")}</span>
              </div>
            )}
            <div className="diploma-semester-brand-row">
              <div className="diploma-board-mark">
                {boardLogo && <img src={boardLogo} alt="" loading="lazy" />}
              </div>
              <span className="diploma-semester-badge">{semester.status === "EX" ? "EXEMPTION" : "MSBTE MARKSHEET"}</span>
            </div>
            <div className="diploma-semester-title-row">
              <div>
                <span className="diploma-semester-index">DIPLOMA SEMESTER {String(semester.number).padStart(2, "0")}</span>
                <h3>Semester {semester.number}</h3>
              </div>
              {semester.status && <strong className="diploma-ex-status">{semester.status}</strong>}
            </div>
            <div className="diploma-semester-details">
              <div><span>Examination</span><strong>{semester.examinationSession}</strong></div>
              {semester.obtainedMarks !== undefined && semester.maximumMarks !== undefined && (
                <>
                  <div><span>Marks</span><strong>{semester.obtainedMarks} / {semester.maximumMarks}</strong></div>
                  <div><span>Percentage</span><strong className="diploma-card-percentage">{semester.percentage}</strong></div>
                </>
              )}
              <div className="diploma-card-credits"><span>Credits</span><strong>{semester.credits}</strong></div>
            </div>
            {semester.marksheetImage && (
              <a className="diploma-marksheet-link" href={semester.marksheetImage} target="_blank" rel="noopener noreferrer">
                <span>{semester.marksheetLabel ?? "View Marksheet"}<ExternalLink size={15} aria-hidden="true" /></span>
              </a>
            )}
          </motion.article>
        ))}
        {certificate && (
          <motion.article
            className="diploma-semester-card diploma-certificate-card"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.38, delay: reduceMotion ? 0 : semesters.length * 0.06 }}
            whileHover={reduceMotion ? undefined : { y: -3 }}
          >
            <a className="diploma-certificate-preview" href={certificate.image} target="_blank" rel="noopener noreferrer" aria-label="Open original Diploma in Computer Technology certificate">
              <img src={certificate.image} alt="Diploma in Computer Technology certificate" loading="lazy" />
            </a>
            <div className="diploma-semester-brand-row">
              <div className="diploma-board-mark">{boardLogo && <img src={boardLogo} alt="" loading="lazy" />}</div>
              <span className="diploma-semester-badge">DIPLOMA CERTIFICATE</span>
            </div>
            <div className="diploma-semester-title-row">
              <div>
                <span className="diploma-semester-index">QUALIFICATION AWARDED</span>
                <h3>Diploma in Computer Technology</h3>
              </div>
            </div>
            <div className="diploma-semester-details diploma-certificate-details">
              <div><span>Completion date</span><strong>{certificate.completionDate}</strong></div>
            </div>
            <div className="diploma-certificate-actions">
              <a href={certificate.image} target="_blank" rel="noopener noreferrer">View Certificate <ExternalLink size={14} aria-hidden="true" /></a>
              <a href={certificate.image} download="diploma-in-computer-technology-certificate.jpg">Download <FileDown size={15} aria-hidden="true" /></a>
            </div>
          </motion.article>
        )}
      </div>

      <motion.aside
        className="diploma-aggregate-summary"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reduceMotion ? 0.01 : 0.4 }}
      >
        <div className="diploma-summary-heading">
          <span>Final aggregate · separate from semester results</span>
          <h3>Diploma academic summary</h3>
        </div>
        <div className="diploma-summary-metrics">
          <div><span>Aggregate marks</span><strong>{summary.aggregateMarks}</strong></div>
          <div><span>Overall percentage</span><strong>{summary.overallPercentage}</strong></div>
          <div><span>Total credits acquired</span><strong>{summary.totalCredits}</strong></div>
          <div><span>Final classification</span><strong>{summary.classification}</strong></div>
        </div>
      </motion.aside>
    </div>
  )
}

export function EducationDetail() {
  const { slug } = useParams()
  const item = education.find((entry) => entry.slug === slug)
  const reduceMotion = useReducedMotion() ?? false

  const [selectedYear, setSelectedYear] = useState(0)
  const [previewOpen, setPreviewOpen] = useState(
    Boolean(item?.marksheetPdf || item?.academicYears?.[0]?.pdf),
  )

  useEffect(() => {
    if (item) {
      document.title = `${item.qualification} Â· Shrikrishna Sutar`
    }

    window.scrollTo(0, 0)
    setSelectedYear(0)
    setPreviewOpen(Boolean(item?.marksheetPdf || item?.academicYears?.[0]?.pdf))
  }, [item])

  if (!item) return <NotFound type="Education record" />

  const isDegree = item.slug === "be"
  const isDiploma = item.slug === "diploma-computer-technology"
  const isSsc = item.slug === "ssc"

  const years = item.academicYears ?? []
  const diplomaSemesters = item.diplomaSemesters ?? []
  const selectedRecord = years[selectedYear]
  const selectedYearMetrics = selectedRecord
    ? getYearMetrics(selectedRecord)
    : []
  const educationIndex = education.indexOf(item)
  const previousEducation = education[educationIndex - 1]
  const nextEducation = education[educationIndex + 1]
  const performanceMetrics = isDegree
    ? [
        { label: "Final CGPA", value: beAcademicRecord.cgpa },
        { label: "Fourth-year SGPA", value: beAcademicRecord.fourthYearSgpa },
        {
          label: "Recorded semesters",
          value: String(beAcademicRecord.semesters.length).padStart(2, "0"),
        },
        { label: "Study period", value: item.period },
      ]
    : isDiploma
      ? [
          { label: "Overall result", value: item.status },
          { label: "Semester results shown", value: String(diplomaSemesters.length) },
          { label: "Study period", value: item.period },
        ]
    : isSsc && item.sscResult
      ? [
          { label: "Examination", value: item.sscResult.examination },
          { label: "Total marks", value: item.sscResult.totalMarks },
          { label: "Percentage", value: item.sscResult.percentage },
          { label: "Result", value: item.sscResult.result },
        ]
      : [
          { label: "Overall result", value: item.status },
          { label: "Qualification", value: item.qualification },
          { label: "Study period", value: item.period },
        ]

  const pdfTitle = isSsc
    ? "SSC Marksheet"
    : `${selectedRecord?.title ?? "Academic"} Marksheet`

  return (
    <>
      <Header />

      <motion.main
        className="education-detail-page"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0.01 : 0.45 }}
      >
        <nav className="education-breadcrumb" aria-label="Education navigation">
          <Link to="/#education">
            <ArrowLeft size={15} />
            Back to Education
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{item.qualification}</span>
        </nav>
        {/* Academic Hero */}
        <section className="academic-hero education-academic-hero">
          <div className="education-academic-copy">
            <Eyebrow>Academic profile</Eyebrow>
            <Title as="h1">{item.qualification}</Title>

            <p className="education-institution-name">{item.institution}</p>
            <p className="education-board-name">{item.board}</p>

            <div className="button-row">
              <Tag>{item.status}</Tag>
              <Tag>{item.period}</Tag>
            </div>
          </div>

          <div className="academic-logos education-academic-logos">
            {item.institutionLogo && (
              <div className="academic-logo">
                <small className="academic-logo-kind">
                  {isSsc ? "School" : "Institution"}
                </small>
                <img
                  src={item.institutionLogo}
                  alt={`${item.institution} logo`}
                  loading="lazy"
                />
                <small className="academic-logo-label">
                  {item.institution}
                </small>
              </div>
            )}

            {item.universityLogo && (
              <div className="academic-logo">
                <small className="academic-logo-kind">
                  {isSsc ? "Board" : isDiploma ? "Technical board" : "University"}
                </small>
                <img
                  src={item.universityLogo}
                  alt={`${item.board} logo`}
                  loading="lazy"
                />
                <small className="academic-logo-label">
                  {item.board}
                </small>
              </div>
            )}
          </div>
        </section>

        <section className="education-performance-strip" aria-label="Academic performance summary">
          {performanceMetrics
            .filter((metric) => metric.value)
            .map((metric) => (
              <div key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
        </section>

        {/* BE and Diploma Records */}
        {(isDegree || isDiploma) && (
          <section className="case-section">
            <SectionIntro
              label="Academic performance"
              title={isDegree ? "Your academic journey, year by year." : "Your diploma, semester by semester."}
              copy={
                isDegree
                  ? "Explore your BE performance and original semester marksheets."
                  : "Explore each verified MSBTE semester result and its original marksheet."
              }
            />

            {isDiploma && item.diplomaSummary ? (
              <DiplomaAcademicTimeline
                semesters={diplomaSemesters}
                summary={item.diplomaSummary}
                certificate={item.diplomaCertificate}
                boardLogo={item.universityLogo}
                reduceMotion={reduceMotion}
              />
            ) : (
              <>
            <div className="academic-year-grid">
              {years.map((year, index) => (
                <motion.button
                  type="button"
                  key={year.title}
                  className={`academic-year-card ${
                    selectedYear === index ? "active" : ""
                  }`}
                  onClick={() => {
                    setSelectedYear(index)
                    setPreviewOpen(Boolean(year.pdf))
                  }}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0.01 : 0.35,
                    delay: reduceMotion ? 0 : index * 0.06,
                  }}
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                  aria-pressed={selectedYear === index}
                >
                  <div className="year-card-top">
                    <span className="year-number">
                      0{index + 1}
                    </span>
                    <FileText size={21} />
                  </div>

                  <h3>{year.title}</h3>
                  <p>{year.semesters}</p>

                  {getYearMetrics(year).length > 0 && (
                    <div className="year-card-metrics">
                      {getYearMetrics(year).map((metric) => (
                        <div key={metric.label}>
                          <span>{metric.label}</span>
                          <strong>{metric.value}</strong>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="year-card-footer">
                    <span>
                      {selectedYear === index
                        ? "Currently selected"
                        : "View academic record"}
                    </span>
                    <ChevronRight size={18} />
                  </div>
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {selectedRecord && (
                <motion.div
                  key={selectedRecord.title}
                  className="selected-year-panel"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.3 }}
                >
                  {/* Selected Year Heading */}
                  <div className="selected-year-heading">
                    <div>
                      <Eyebrow>Academic year</Eyebrow>
                      <h3>{selectedRecord.title}</h3>
                      <p>{selectedRecord.semesters}</p>
                    </div>

                    <Tag>
                      {selectedRecord.pdf
                        ? "Original marksheet"
                        : "PDF pending"}
                    </Tag>
                  </div>

                  {/* Academic Metrics */}
                  {selectedYearMetrics.length > 0 && (
                    <div className="year-detail-metrics">
                      {selectedYearMetrics.map((metric) => (
                        <div key={metric.label}>
                          <span>{metric.label}</span>
                          <strong>{metric.value}</strong>
                        </div>
                      ))}
                    </div>
                  )}


                  {/* PDF Actions */}
                  {selectedRecord.pdf ? (
                    <div className="marksheet-toolbar">
                      <button
                        type="button"
                        className="preview-marksheet-btn"
                        onClick={() =>
                          setPreviewOpen((previous) => !previous)
                        }
                        aria-expanded={previewOpen}
                      >
                        {previewOpen ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}

                        {previewOpen
                          ? "Close Preview"
                          : "Preview Marksheet"}

                        <ChevronRight
                          size={17}
                          className={
                            previewOpen ? "preview-chevron-open" : ""
                          }
                        />
                      </button>

                      <a
                        href={selectedRecord.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="open-pdf-btn"
                      >
                        <ExternalLink size={17} />
                        Open in New Tab
                      </a>
                    </div>
                  ) : (
                    <p className="marksheet-pending">
                      Marksheet PDF will be available soon.
                    </p>
                  )}

                  {/* Custom Animated PDF Preview */}
                  <AnimatePresence initial={false}>
                    {previewOpen && selectedRecord.pdf && (
                      <motion.div
                        key={selectedRecord.pdf}
                        initial={{
                          opacity: 0,
                          height: 0,
                          y: 20,
                        }}
                        animate={{
                          opacity: 1,
                          height: "auto",
                          y: 0,
                        }}
                        exit={{
                          opacity: 0,
                          height: 0,
                          y: 15,
                        }}
                        transition={{
                          duration: reduceMotion ? 0.01 : 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ overflow: "hidden" }}
                      >
                        <PdfPreview
                          pdfUrl={selectedRecord.pdf}
                          title={pdfTitle}
                        downloadOriginal
                        showOriginalFilename
                        reduceMotion={reduceMotion}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
              </>
            )}
          </section>
        )}

        {/* SSC Record */}
        {isSsc && (
          <section className="case-section">
            <SectionIntro
              label="SSC academic record"
              title="Secondary School Certificate."
              copy="March 2018 examination results from New English School, Tulshi."
            />

            {item.sscResult && (
              <motion.article
                className="ssc-result-card"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.4 }}
              >
                <div className="ssc-result-heading">
                  <div>
                    <Eyebrow>SSC / Class 10 · {item.sscResult.examination}</Eyebrow>
                    <h2>{item.sscResult.schoolName}</h2>
                    <p>{item.board}</p>
                  </div>
                  <span className="ssc-pass-badge"><Check size={15} aria-hidden="true" /> {item.sscResult.result}</span>
                </div>

                <div className="ssc-overall-result">
                  <div><span>Overall percentage</span><strong>{item.sscResult.percentage}</strong></div>
                  <div><span>Total marks</span><strong>{item.sscResult.totalMarks}</strong></div>
                </div>

                <div className="ssc-subject-results">
                  <div className="ssc-subject-heading">
                    <div><span>Examination marks</span><h3>Subject-wise results</h3></div>
                    <span>Obtained / Maximum</span>
                  </div>
                  <div className="ssc-subject-table-wrap">
                    <table className="ssc-subject-table">
                      <thead><tr><th scope="col">Subject</th><th scope="col">Marks</th></tr></thead>
                      <tbody>
                        {item.sscResult.subjects.map((subject) => (
                          <tr key={subject.name}>
                            <th scope="row">{subject.name}</th>
                            <td>{subject.obtainedMarks} / {subject.maximumMarks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="ssc-grade-results">
                  <div><span>Separate grade-based subjects</span><h3>Additional subjects</h3></div>
                  <ul>
                    {item.sscResult.gradeSubjects.map((subject) => (
                      <li key={subject.name}><span>{subject.name}</span><strong>{subject.grade}</strong></li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            )}

            {item.marksheetPdf ? (
              <>
                <div className="marksheet-toolbar">
                  <button
                    type="button"
                    className="preview-marksheet-btn"
                    onClick={() =>
                      setPreviewOpen((previous) => !previous)
                    }
                    aria-expanded={previewOpen}
                  >
                    {previewOpen ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}

                    {previewOpen
                      ? "Close Preview"
                      : "Preview SSC Marksheet"}

                    <ChevronRight
                      size={17}
                      className={
                        previewOpen ? "preview-chevron-open" : ""
                      }
                    />
                  </button>

                  <a
                    href={item.marksheetPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="open-pdf-btn"
                  >
                    <ExternalLink size={17} />
                    Open in New Tab
                  </a>
                </div>

                {/* Custom SSC PDF Preview */}
                <AnimatePresence initial={false}>
                  {previewOpen && (
                    <motion.div
                      key={item.marksheetPdf}
                      initial={{
                        opacity: 0,
                        height: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        height: "auto",
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                        y: 15,
                      }}
                      transition={{
                        duration: reduceMotion ? 0.01 : 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ overflow: "hidden" }}
                    >
                      <PdfPreview
                        pdfUrl={item.marksheetPdf}
                        title="SSC Marksheet"
                        downloadOriginal
                        showOriginalFilename
                        reduceMotion={reduceMotion}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <p className="marksheet-pending">
                SSC marksheet PDF will be available soon.
              </p>
            )}
          </section>
        )}
        <nav className="education-pagination" aria-label="Other education records">
          {previousEducation ? (
            <Link to={`/education/${previousEducation.slug}`}>
              <ChevronLeft size={18} />
              <span>
                Previous record
                <small>{previousEducation.qualification}</small>
              </span>
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
          {nextEducation && (
            <Link to={`/education/${nextEducation.slug}`}>
              <span>
                Next record
                <small>{nextEducation.qualification}</small>
              </span>
              <ChevronRight size={18} />
            </Link>
          )}
        </nav>
      </motion.main>
    </>
  )
}


export function ExperienceDetail() {
  const { slug } = useParams()
  const item = experiences.find((entry) => entry.slug === slug)
  const reduceMotion = useReducedMotion() ?? false
  useEffect(() => {
    if (item) document.title = `${item.role} at ${item.organization} · Shrikrishna Sutar`
    window.scrollTo(0, 0)
  }, [item])
  if (!item) return <NotFound type="Experience" />

  const isContribution = item.type === "Open Source Contribution"
  const revealProps = reduceMotion ? {} : {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.42 },
  }

  return <>
    <Header />
    <motion.main className="experience-detail-page" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.35 }}>
      <nav className="experience-detail-breadcrumb" aria-label="Breadcrumb">
        <a href="/#experience"><ArrowLeft size={15} /> Experience & contributions</a><span aria-hidden="true">/</span><span>{item.organization}</span>
      </nav>
      <motion.section className="experience-hero experience-detail-hero" {...(reduceMotion ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45 } })}>
        <div className="experience-detail-copy">
          <Eyebrow>{item.type} / {item.date}</Eyebrow>
          <Title as="h1">{item.role}</Title>
          <p className="experience-org">{item.organization}</p>
          <p className="experience-detail-description">{item.description}</p>
          <div className="experience-detail-metadata">
            {item.date && <div><span>{isContribution ? "YEAR" : "DURATION"}</span><strong>{isContribution ? item.date : item.duration ? `${item.date} · ${item.duration}` : item.date}</strong></div>}
            {item.location && <div><span>LOCATION</span><strong>{item.location}</strong></div>}
            <div><span>TYPE</span><strong>{item.type}</strong></div>
          </div>
        </div>
        <div className="experience-detail-logo">
          {item.organizationLogo ? <img src={item.organizationLogo} alt={`${item.organization} logo`} /> : <span>{item.organization}</span>}
          <small>ORGANIZATION</small>
        </div>
      </motion.section>
      {item.responsibilities.length > 0 && <motion.section className="case-section experience-detail-section" {...revealProps}>
        <SectionIntro label="01 / Responsibilities" title={isContribution ? "Contribution and responsibilities." : "How I contributed."} />
        <ul className="experience-detail-responsibilities">{item.responsibilities.map((responsibility) => <li key={responsibility}><Check size={17} aria-hidden="true" /><span>{responsibility}</span></li>)}</ul>
      </motion.section>}
      {item.keywords.length > 0 && <motion.section className="case-section section-sand experience-detail-section" {...revealProps}>
        <SectionIntro label="02 / Skills and technologies" title="Relevant skills." />
        <div className="tag-list tech-badge-list experience-detail-keywords">{item.keywords.map((keyword) => <TechBadge compact key={keyword} name={keyword} />)}</div>
      </motion.section>}
      {item.certificate && <motion.section className="case-section experience-detail-section" {...revealProps}>
        <SectionIntro label="03 / Supporting document" title={isContribution ? "Contribution certificate." : "Internship certificate."} />
        {item.certificate.toLowerCase().endsWith(".pdf") ? <PdfPreview pdfUrl={item.certificate} title={`${item.organization} certificate`} /> : <a className="experience-certificate" href={item.certificate} target="_blank" rel="noopener noreferrer"><img src={item.certificate} alt={`${item.organization} supporting document`} /></a>}
      </motion.section>}
      <nav className="experience-detail-pagination" aria-label="Experience navigation"><a href="/#experience"><ArrowLeft size={16} /> Back to experience</a></nav>
    </motion.main>
  </>
}
