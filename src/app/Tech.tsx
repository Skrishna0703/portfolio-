import {
  Braces,
  Cloud,
  CreditCard,
  FileCode2,
  KeyRound,
  Sparkles,
} from "lucide-react"
import type { ComponentType, CSSProperties, SVGProps } from "react"
import {
  siClerk,
  siCss,
  siExpress,
  siFirebase,
  siFramer,
  siGit,
  siGithub,
  siGoogle,
  siHtml5,
  siJavascript,
  siKeras,
  siMongodb,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siPytorch,
  siRazorpay,
  siReact,
  siRender,
  siScikitlearn,
  siSocketdotio,
  siStreamlit,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siVercel,
  siVite,
  type SimpleIcon,
} from "simple-icons"

type LogoEntry = {
  icon?: SimpleIcon
  fallback?: ComponentType<SVGProps<SVGSVGElement>>
  color?: string
}

function LinkedInBrandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
    </svg>
  )
}

const logos: Record<string, LogoEntry> = {
  HTML: { icon: siHtml5 },
  HTML5: { icon: siHtml5 },
  CSS: { icon: siCss },
  CSS3: { icon: siCss },
  JavaScript: { icon: siJavascript },
  TypeScript: { icon: siTypescript },
  "React.js": { icon: siReact },
  React: { icon: siReact },
  "Next.js": { icon: siNextdotjs },
  "Tailwind CSS": { icon: siTailwindcss },
  "Vite.js": { icon: siVite },
  Vite: { icon: siVite },
  "Framer Motion": { icon: siFramer },
  "Node.js": { icon: siNodedotjs },
  "Express.js": { icon: siExpress },
  "Socket.IO": { icon: siSocketdotio },
  MongoDB: { icon: siMongodb },
  PostgreSQL: { icon: siPostgresql },
  Firebase: { icon: siFirebase },
  Prisma: { icon: siPrisma },
  Python: { icon: siPython },
  TensorFlow: { icon: siTensorflow },
  Keras: { icon: siKeras },
  PyTorch: { icon: siPytorch },
  "Scikit-learn": { icon: siScikitlearn },
  "Google Gemini API": { icon: siGoogle },
  Git: { icon: siGit },
  GitHub: { icon: siGithub },
  LinkedIn: { fallback: LinkedInBrandIcon, color: "0A66C2" },
  Postman: { icon: siPostman },
  Vercel: { icon: siVercel },
  Netlify: { icon: siNetlify },
  Render: { icon: siRender },
  Streamlit: { icon: siStreamlit },
  Razorpay: { icon: siRazorpay },
  Clerk: { icon: siClerk },
  "REST APIs": { fallback: Braces, color: "B87555" },
  API: { fallback: Braces, color: "B87555" },
  "API Integration": { fallback: Braces, color: "B87555" },
  "OpenWeatherMap API": { fallback: Cloud, color: "F2A340" },
  "JWT Authentication": { fallback: KeyRound, color: "D63AFF" },
  JWT: { fallback: KeyRound, color: "D63AFF" },
  Web3Forms: { fallback: FileCode2, color: "B87555" },
  PyPDF2: { fallback: FileCode2, color: "B87555" },
  "python-docx": { fallback: FileCode2, color: "3776AB" },
  ReportLab: { fallback: FileCode2, color: "B87555" },
  Lottie: { fallback: Sparkles, color: "00DDB3" },
  "Machine Learning": { fallback: Sparkles, color: "85836A" },
  "Deep Learning": { fallback: Sparkles, color: "85836A" },
  "MongoDB Atlas": { icon: siMongodb },
  Payment: { fallback: CreditCard, color: "0C2451" },
}

export function TechLogo({ name, size = 22 }: { name: string; size?: number }) {
  const entry = logos[name] ?? { fallback: Braces, color: "795B48" }
  if (entry.icon) {
    return (
      <svg
        aria-label={`${name} logo`}
        className="tech-logo"
        height={size}
        role="img"
        viewBox="0 0 24 24"
        width={size}
      >
        <path d={entry.icon.path} fill={`#${entry.icon.hex}`} />
      </svg>
    )
  }
  const Fallback = entry.fallback ?? Braces
  return (
    <Fallback
      aria-label={`${name} technology symbol`}
      className="tech-logo"
      color={`#${entry.color}`}
      height={size}
      role="img"
      width={size}
    />
  )
}

export function TechBadge({
  name,
  compact = false,
}: {
  name: string
  compact?: boolean
}) {
  return (
    <span
      className={`tech-badge ${compact ? "tech-badge-compact" : ""}`}
      title={name}
    >
      <TechLogo name={name} size={compact ? 14 : 18} />
      <span>{name}</span>
    </span>
  )
}

export function TechCard({
  name,
  category,
}: {
  name: string
  category: string
}) {
  return (
    <div className="tech-card" tabIndex={0}>
      <span className="tech-card-icon">
        <TechLogo name={name} size={28} />
      </span>
      <span>
        <strong>{name}</strong>
        <small>{category}</small>
      </span>
    </div>
  )
}

export function TechnologyItem({
  name,
  decorative = false,
}: {
  name: string
  decorative?: boolean
}) {
  return (
    <span
      className="technology-marquee-item"
      role="listitem"
      title={name}
      aria-hidden={decorative || undefined}
    >
      <span className="technology-marquee-logo" aria-hidden="true">
        <TechLogo name={name} size={21} />
      </span>
      <span>{name}</span>
    </span>
  )
}

export function TechnologyMarquee({
  items,
  direction,
}: {
  items: string[]
  direction: "left-to-right" | "right-to-left"
}) {
  const sequence = (hidden = false) => (
    <div className="technology-marquee-sequence" role="list" aria-hidden={hidden}>
      {items.map((name) => (
        <TechnologyItem key={`${hidden ? "copy-" : ""}${name}`} name={name} />
      ))}
      {items.map((name) => (
        <TechnologyItem decorative key={`fill-${name}`} name={name} />
      ))}
    </div>
  )

  return (
    <div className="technology-marquee">
      <div className="technology-marquee-mask">
        <div
          className="technology-marquee-track"
          data-direction={direction}
          aria-live="off"
          style={{
            "--technology-marquee-duration": `${items.length * 4.5}s`,
          } as CSSProperties}
        >
          {sequence()}
          {sequence(true)}
        </div>
      </div>
    </div>
  )
}
