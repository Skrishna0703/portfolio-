import { useCallback, useEffect, useMemo, useState } from "react"
import {
  Activity, ArrowDown, ArrowUpRight, Clock3, GitCommitHorizontal, GitFork,
  GitPullRequest, RefreshCw, Star, UsersRound, CircleDot,
} from "lucide-react"
import { siGithub } from "simple-icons"
import { useReducedMotion } from "motion/react"

const API = "https://api.github.com/repos/Skrishna0703/Food-Del"
const REPO = "https://github.com/Skrishna0703/Food-Del"
const CACHE_KEY = "food-del-github-dashboard-v1"
const CACHE_TTL = 5 * 60 * 1000
const PAGE_SIZE = 100

type GitHubUser = { login: string; avatar_url: string; html_url: string }
type Repo = {
  full_name: string; private: boolean; description: string | null; html_url: string
  stargazers_count: number; forks_count: number; open_issues_count: number
  default_branch: string; updated_at: string
}
type Pull = {
  number: number; title: string; state: "open" | "closed"; merged_at: string | null
  created_at: string; updated_at: string; html_url: string; user: GitHubUser | null
}
type Fork = { full_name: string; html_url: string; created_at: string; owner: GitHubUser }
type Contributor = GitHubUser & { contributions: number }
type Commit = {
  sha: string; html_url: string; commit: { message: string; author: { name: string; date: string } | null }
  author: GitHubUser | null
}
type Issue = { number: number; state: "open" | "closed"; pull_request?: unknown }
type PageResult<T> = { items: T[]; complete: boolean; remaining?: string }
type DashboardData = {
  repo: Repo; contributors: PageResult<Contributor>; forks: PageResult<Fork>
  pulls: PageResult<Pull>; commits: PageResult<Commit>; commitTotal: number | null
  issues: PageResult<Issue>; personalCommits: PageResult<Commit>
  personalIssues: PageResult<Issue>; refreshedAt: string
}
type ListState = "all" | "open" | "merged" | "closed"

class GitHubRequestError extends Error {
  remaining?: string
  constructor(message: string, remaining?: string) { super(message); this.remaining = remaining }
}

async function getPage<T>(url: string): Promise<{ items: T[]; next: string | null; last: string | null; remaining?: string }> {
  const response = await fetch(url, { headers: { Accept: "application/vnd.github+json" } })
  const remaining = response.headers.get("x-ratelimit-remaining") ?? undefined
  if (!response.ok) {
    const detail = response.status === 403 && remaining === "0"
      ? "GitHub's public API rate limit has been reached. Please try again later."
      : response.status === 404 ? "The public Food-Del repository could not be found."
        : `GitHub API request failed (${response.status}). Please refresh to try again.`
    throw new GitHubRequestError(detail, remaining)
  }
  const payload = await response.json() as T[]
  const links = response.headers.get("link") ?? ""
  const findLink = (rel: string) => links.match(new RegExp(`<([^>]+)>;\\s*rel="${rel}"`))?.[1] ?? null
  return { items: payload, next: findLink("next"), last: findLink("last"), remaining }
}

async function getObject<T>(url: string): Promise<T> {
  const response = await fetch(url, { headers: { Accept: "application/vnd.github+json" } })
  if (!response.ok) {
    const remaining = response.headers.get("x-ratelimit-remaining") ?? undefined
    throw new GitHubRequestError(response.status === 403 && remaining === "0"
      ? "GitHub's public API rate limit has been reached. Please try again later."
      : `GitHub API request failed (${response.status}). Please refresh to try again.`, remaining)
  }
  return response.json() as Promise<T>
}

async function getAll<T>(url: string, maxPages = 20): Promise<PageResult<T>> {
  let next: string | null = url
  const items: T[] = []
  let pages = 0
  let remaining: string | undefined
  while (next && pages < maxPages) {
    const page: { items: T[]; next: string | null; last: string | null; remaining?: string } = await getPage<T>(next as string)
    items.push(...page.items)
    next = page.next
    remaining = page.remaining
    pages += 1
  }
  return { items, complete: next === null, remaining }
}

async function getCommitTotal(): Promise<number | null> {
  const page = await getPage<Commit>(`${API}/commits?per_page=1`)
  if (!page.last) return page.items.length ? 1 : 0
  const lastPage = Number(new URL(page.last).searchParams.get("page"))
  return Number.isFinite(lastPage) ? lastPage * 1 : null
}

async function loadDashboard(): Promise<DashboardData> {
  const [repo, contributors, forks, pulls, commits, commitTotal, issues, personalCommits, personalIssues] = await Promise.all([
    getObject<Repo>(API),
    getAll<Contributor>(`${API}/contributors?per_page=${PAGE_SIZE}`),
    getAll<Fork>(`${API}/forks?sort=newest&per_page=${PAGE_SIZE}`, 10),
    getAll<Pull>(`${API}/pulls?state=all&sort=updated&direction=desc&per_page=${PAGE_SIZE}`, 20),
    getAll<Commit>(`${API}/commits?per_page=${PAGE_SIZE}`, 10),
    getCommitTotal(),
    getAll<Issue>(`${API}/issues?state=all&per_page=${PAGE_SIZE}`, 20),
    getAll<Commit>(`${API}/commits?author=Skrishna0703&per_page=${PAGE_SIZE}`, 10),
    getAll<Issue>(`${API}/issues?creator=Skrishna0703&state=all&per_page=${PAGE_SIZE}`, 10),
  ])
  return { repo, contributors, forks, pulls, commits, commitTotal, issues, personalCommits, personalIssues, refreshedAt: new Date().toISOString() }
}

function readCache(): DashboardData | null {
  try {
    const value = sessionStorage.getItem(CACHE_KEY)
    if (!value) return null
    const parsed = JSON.parse(value) as DashboardData
    return Date.now() - new Date(parsed.refreshedAt).getTime() < CACHE_TTL ? parsed : null
  } catch { return null }
}

function number(value: number | null | undefined) {
  return value == null ? "—" : new Intl.NumberFormat("en-US").format(value)
}

function date(value: string | null | undefined) {
  if (!value) return "Date unavailable"
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value))
}

function StateBadge({ state }: { state: "open" | "merged" | "closed" }) {
  return <span className={`gh-state gh-state-${state}`}>{state}</span>
}

function Metric({ icon: Icon, label, value, note }: { icon: typeof Star; label: string; value: number | null; note?: string }) {
  const reducedMotion = useReducedMotion() ?? false
  const [shown, setShown] = useState(value ?? 0)
  useEffect(() => {
    if (value === null) return
    if (reducedMotion) { setShown(value); return }
    const start = performance.now()
    let frame = 0
    const animate = (now: number) => {
      const progress = Math.min((now - start) / 520, 1)
      setShown(Math.round(value * (1 - (1 - progress) ** 3)))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [value, reducedMotion])
  return <article className="gh-metric-card">
    <span className="gh-metric-icon"><Icon size={17} aria-hidden="true" /></span>
    <span className="gh-metric-label">{label}</span>
    <strong>{value === null ? "—" : number(shown)}</strong>
    {note && <small>{note}</small>}
  </article>
}

function LoadMore({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return <button className="gh-load-more" type="button" onClick={onClick} disabled={disabled}>Load more <ArrowDown size={14} /></button>
}

export function GitHubDashboard() {
  const [data, setData] = useState<DashboardData | null>(() => readCache())
  const [loading, setLoading] = useState(() => readCache() === null)
  const [error, setError] = useState("")
  const [filter, setFilter] = useState<ListState>("all")
  const [prLimit, setPrLimit] = useState(8)
  const [forkLimit, setForkLimit] = useState(6)
  const [commitLimit, setCommitLimit] = useState(8)

  const refresh = useCallback(async (force = false) => {
    if (!force) {
      const cached = readCache()
      if (cached) { setData(cached); setLoading(false); return }
    }
    setLoading(true)
    setError("")
    try {
      const fresh = await loadDashboard()
      setData(fresh)
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(fresh))
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to load GitHub analytics.")
    } finally { setLoading(false) }
  }, [])

  useEffect(() => { void refresh() }, [refresh])

  const pullCounts = useMemo(() => {
    const pulls = data?.pulls.items
    if (!pulls || !data?.pulls.complete) return { all: null, open: null, merged: null, closed: null }
    return {
      all: pulls.length,
      open: pulls.filter((pull) => pull.state === "open").length,
      merged: pulls.filter((pull) => pull.merged_at !== null).length,
      closed: pulls.filter((pull) => pull.state === "closed" && !pull.merged_at).length,
    }
  }, [data])
  const issueStats = useMemo(() => {
    if (!data) return { open: null, closed: null }
    const issues = data.issues.items.filter((issue) => !issue.pull_request)
    return {
      open: data.issues.complete ? issues.filter((issue) => issue.state === "open").length : null,
      closed: data.issues.complete ? issues.filter((issue) => issue.state === "closed").length : null,
    }
  }, [data])
  const filteredPulls = useMemo(() => (data?.pulls.items ?? []).filter((pull) => {
    if (filter === "all") return true
    if (filter === "merged") return pull.merged_at !== null
    return pull.state === filter
  }), [data, filter])

  const personalVerified = Boolean(data && data.personalCommits.complete && data.pulls.complete && data.personalIssues.complete)
  const personalPulls = data?.pulls.items.filter((pull) => pull.user?.login.toLowerCase() === "skrishna0703") ?? []
  const mergedPersonalPulls = personalPulls.filter((pull) => pull.merged_at)
  const personalNonPrIssues = data?.personalIssues.items.filter((issue) => !issue.pull_request) ?? []
  const mergeRate = pullCounts.all ? Math.round(((pullCounts.merged ?? 0) / pullCounts.all) * 100) : null
  const lastRefreshed = data ? new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(data.refreshedAt)) : ""

  return <section className="gh-dashboard case-section experience-detail-section" aria-labelledby="gh-dashboard-title">
    <div className="gh-dashboard-inner">
      <div className="gh-dashboard-intro">
        <span className="gh-eyebrow">GITHUB REPOSITORY / LIVE ANALYTICS</span>
        <div className="gh-repo-hero gh-reveal">
          <div className="gh-repo-hero-copy">
            <div className="gh-repo-identity"><BrandGitHubIcon /><strong>{data?.repo.full_name ?? "Skrishna0703 / Food-Del"}</strong><span className="gh-public-label">{data ? (data.repo.private ? "PRIVATE" : "PUBLIC") : "GITHUB"}</span><span className={`gh-live-label${data ? "" : error ? " gh-live-error" : " gh-live-pending"}`}><i /> {data ? "LIVE" : error ? "UNAVAILABLE" : "CONNECTING"}</span></div>
            <h2 id="gh-dashboard-title">Food-Del <span>repository analytics.</span></h2>
            <p>A full-stack food delivery platform with a modern user interface, backend, and admin dashboard, described in the repository README. Repository-wide activity is shown separately from verified activity by your GitHub account.</p>
          </div>
          <div className="gh-repo-hero-actions">
            <div className="gh-refresh-meta"><span>{loading ? "Refreshing GitHub data" : lastRefreshed ? `Updated ${lastRefreshed}` : "Waiting for GitHub data"}</span><button type="button" onClick={() => void refresh(true)} disabled={loading} aria-label="Refresh GitHub analytics"><RefreshCw size={15} className={loading ? "gh-spinning" : ""} /></button></div>
            <a className="gh-repo-button" href={REPO} target="_blank" rel="noopener noreferrer"><BrandGitHubIcon /> View repository <ArrowUpRight size={15} /></a>
          </div>
          <span className="gh-repo-hero-mark" aria-hidden="true">GH</span>
        </div>
      </div>


      {error && <div className="gh-error" role="status"><p>{error}</p><button type="button" onClick={() => void refresh(true)}>Retry</button></div>}
      {!data && loading && <div className="gh-metrics-grid" aria-label="Loading repository metrics">{Array.from({ length: 8 }, (_, index) => <div className="gh-skeleton" key={index} />)}</div>}

      {data && <>
        <div className="gh-metrics-grid">
          <Metric icon={Star} label="Stars" value={data.repo.stargazers_count} />
          <Metric icon={GitFork} label="Forks" value={data.repo.forks_count} />
          <Metric icon={UsersRound} label="Contributors" value={data.contributors.complete ? data.contributors.items.length : null} note="GitHub contributors endpoint" />
          <Metric icon={GitCommitHorizontal} label="Commits" value={data.commitTotal} note="Default branch · GitHub pagination" />
          <Metric icon={GitPullRequest} label="Pull requests" value={pullCounts.all} />
          <Metric icon={GitPullRequest} label="Open PRs" value={pullCounts.open} />
          <Metric icon={GitPullRequest} label="Merged PRs" value={pullCounts.merged} />
          <Metric icon={CircleDot} label="Open issues" value={issueStats.open} note="Excludes pull requests" />
        </div>

        <div className="gh-analytics-grid">
          <section className="gh-panel gh-pr-panel" aria-labelledby="gh-pr-title">
            <div className="gh-panel-heading"><div><span className="gh-panel-kicker">REVIEW ACTIVITY</span><h3 id="gh-pr-title">Pull requests</h3></div><span className="gh-panel-total">{number(pullCounts.all)} total</span></div>
            <div className="gh-pr-summary"><span><b>{number(pullCounts.open)}</b> open</span><span><b>{number(pullCounts.merged)}</b> merged</span><span><b>{number(pullCounts.closed)}</b> closed</span><span><b>{mergeRate == null ? "—" : `${mergeRate}%`}</b> merge rate</span></div>
            <div className="gh-filter-tabs" role="group" aria-label="Filter pull requests">{(["all", "open", "merged", "closed"] as ListState[]).map((state) => <button key={state} type="button" aria-pressed={filter === state} onClick={() => { setFilter(state); setPrLimit(8) }}>{state}</button>)}</div>
            <div className="gh-activity-list">
              {filteredPulls.slice(0, prLimit).map((pull) => <a className="gh-activity-row" key={pull.number} href={pull.html_url} target="_blank" rel="noopener noreferrer">
                {pull.user && <img className="gh-pr-avatar" src={pull.user.avatar_url} alt="" loading="lazy" />}
                <div className="gh-activity-main"><strong>#{pull.number} · {pull.title}</strong><span>{pull.user?.login ?? "Deleted or unavailable account"} · opened {date(pull.created_at)} · updated {date(pull.updated_at)}</span></div>
                <StateBadge state={pull.merged_at ? "merged" : pull.state} /><ArrowUpRight size={15} />
              </a>)}
              {!filteredPulls.length && <p className="gh-empty">No pull requests are available for this filter.</p>}
            </div>
            {prLimit < filteredPulls.length && <LoadMore onClick={() => setPrLimit((value) => value + 8)} />}
            {!data.pulls.complete && <p className="gh-limitation">The GitHub API pagination safety limit was reached; totals and this list may be partial.</p>}
          </section>

          <section className="gh-panel gh-contributor-panel" aria-labelledby="gh-contributors-title">
            <div className="gh-panel-heading"><div><span className="gh-panel-kicker">REPOSITORY CONTRIBUTORS</span><h3 id="gh-contributors-title">Leaderboard</h3></div><span className="gh-panel-total">{data.contributors.complete ? data.contributors.items.length : `${data.contributors.items.length}+`}</span></div>
            <div className="gh-contributor-list">
              {data.contributors.items.slice(0, 10).map((person, index) => <a className="gh-contributor-row" key={person.login} href={person.html_url} target="_blank" rel="noopener noreferrer">
                <span className="gh-rank">{String(index + 1).padStart(2, "0")}</span><img src={person.avatar_url} alt="" loading="lazy" /><span className="gh-contributor-name">{person.login}</span><strong>{number(person.contributions)} <small>contributions</small></strong><ArrowUpRight size={14} />
              </a>)}
              {!data.contributors.items.length && <p className="gh-empty">GitHub did not return contributor records.</p>}
            </div>
            <p className="gh-limitation">Ranked by GitHub’s contributor API, which reports commits on the repository’s default branch and can omit accounts or cap results.</p>
          </section>
        </div>

        <div className="gh-analytics-grid gh-activity-grid">
          <section className="gh-panel" aria-labelledby="gh-forks-title">
            <div className="gh-panel-heading"><div><span className="gh-panel-kicker">COMMUNITY</span><h3 id="gh-forks-title">Recent forks</h3></div><span className="gh-panel-total">{number(data.repo.forks_count)} total</span></div>
            <div className="gh-activity-list">
              {data.forks.items.slice(0, forkLimit).map((fork) => <a className="gh-activity-row gh-fork-row" key={fork.full_name} href={fork.html_url} target="_blank" rel="noopener noreferrer">
                <img src={fork.owner.avatar_url} alt="" loading="lazy" /><div className="gh-activity-main"><strong>{fork.full_name}</strong><span>{fork.owner.login} · forked {date(fork.created_at)}</span></div><ArrowUpRight size={15} />
              </a>)}
              {!data.forks.items.length && <p className="gh-empty">No public forks were returned.</p>}
            </div>
            {forkLimit < data.forks.items.length && <LoadMore onClick={() => setForkLimit((value) => value + 6)} />}
            {!data.forks.complete && <button className="gh-load-more" type="button" onClick={() => void refresh(true)}>Refresh fork list <RefreshCw size={13} /></button>}
          </section>

          <section className="gh-panel" aria-labelledby="gh-commits-title">
            <div className="gh-panel-heading"><div><span className="gh-panel-kicker">LATEST CHANGES</span><h3 id="gh-commits-title">Recent commits</h3></div><span className="gh-panel-total">{number(data.commitTotal)} total</span></div>
            <div className="gh-activity-list">
              {data.commits.items.slice(0, commitLimit).map((commit) => <a className="gh-commit-row" key={commit.sha} href={commit.html_url} target="_blank" rel="noopener noreferrer">
                <span className="gh-commit-icon"><GitCommitHorizontal size={17} /></span><div className="gh-activity-main"><strong>{commit.commit.message.split("\n")[0]}</strong><span>{commit.commit.author?.name ?? "Author name unavailable"}{commit.author ? ` · @${commit.author.login}` : " · GitHub account unavailable"} · {date(commit.commit.author?.date)} · <code>{commit.sha.slice(0, 7)}</code></span></div><ArrowUpRight size={15} />
              </a>)}
              {!data.commits.items.length && <p className="gh-empty">No commits were returned for the default branch.</p>}
            </div>
            {commitLimit < data.commits.items.length && <LoadMore onClick={() => setCommitLimit((value) => value + 8)} />}
            {!data.commits.complete && <p className="gh-limitation">Showing the most recent fetched commits. The displayed total uses the GitHub pagination link and can be approximate for very large histories.</p>}
          </section>
        </div>

        <section className="gh-personal-panel" aria-labelledby="gh-personal-title">
          <div className="gh-personal-heading"><span className="gh-panel-kicker">ACCOUNT-ATTRIBUTED ACTIVITY</span><h3 id="gh-personal-title">Verified contributions by Skrishna0703</h3><p>These counts are matched to the GitHub account returned by GitHub. They are distinct from repository-wide totals and do not by themselves establish which work was part of GSSoC.</p></div>
          {!personalVerified ? <div className="gh-personal-unavailable">Personal contribution data could not be independently verified because one or more GitHub activity requests were incomplete.</div> : <div className="gh-personal-metrics">
            <div><strong>{number(data.personalCommits.items.length)}</strong><span>Authored commits{!data.personalCommits.complete ? " (partial)" : ""}</span></div>
            <div><strong>{number(personalPulls.length)}</strong><span>Created pull requests</span></div>
            <div><strong>{number(mergedPersonalPulls.length)}</strong><span>Merged pull requests</span></div>
            <div><strong>{number(personalNonPrIssues.length)}</strong><span>Created issues</span></div>
          </div>}
        </section>

        <div className="gh-data-note"><Activity size={15} /><span>Live public GitHub REST API data · Pull requests are fetched with <code>state=all</code>; merged requests are identified by <code>merged_at</code>. Closed issue counts are available in the API response but shown in the issue breakdown below.</span></div>
        <div className="gh-issue-strip"><span><CircleDot size={15} /> Issue breakdown (PRs excluded)</span><strong>{number(issueStats.open)} open</strong><strong>{number(issueStats.closed)} closed</strong></div>
        <p className="gh-refresh-footnote"><Clock3 size={13} /> Cached in this browser session for five minutes. Data may be unavailable when GitHub rate limits or public API errors occur.</p>
      </>}
    </div>
  </section>
}

function BrandGitHubIcon() {
  return <svg className="gh-brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={siGithub.path} /></svg>
}
