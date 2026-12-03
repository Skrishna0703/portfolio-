import { Suspense } from "react"
import { RouterProvider } from "react-router"
import { IntroLoader } from "./ExperienceLayer"
import { router } from "./routes"

export default function App() {
  return (
    <>
      <IntroLoader />
      <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}>
        <RouterProvider router={router} />
      </Suspense>
    </>
  )
}
