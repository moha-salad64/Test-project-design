import { Button } from "@/components/ui/button"
import { Link } from "react-router"

export default function WelcomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 flex items-center justify-center px-4 py-16 md:py-24">
        <div className="max-w-5xl mx-auto text-center space-y-8">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance leading-[1.1]">Wellcome Eng Omar</h1>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-[1.1]">
            The work is done, to see it click the button below.
          </h1>

          <div className="flex  justify-center items-center">
            <Button size="lg" className="text-base px-8 h-12">
                <Link to="/dashboard">
                    Go to Dashboard
                </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
