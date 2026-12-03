import { createBrowserRouter } from "react-router"
import { lazy } from "react"
import { Home } from "./Home"

const ProjectDetail = lazy(() => import("./DetailPages").then((module) => ({ default: module.ProjectDetail })))
const EducationDetail = lazy(() => import("./DetailPages").then((module) => ({ default: module.EducationDetail })))
const ExperienceDetail = lazy(() => import("./DetailPages").then((module) => ({ default: module.ExperienceDetail })))

export const router = createBrowserRouter([
  { path: "/", Component: Home },
  { path: "/projects/:slug", Component: ProjectDetail },
  { path: "/education/:slug", Component: EducationDetail },
  { path: "/experience/:slug", Component: ExperienceDetail },
  { path: "*", Component: Home },
])
