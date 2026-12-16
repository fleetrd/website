import { FleetGrid } from "@/components/fleet-grid";
import { Logo } from "@/components/logo";
import { Status } from "@/components/status";

export default function ComingSoon() {
  return (
    <>
      <header className="flex h-14 shrink-0 items-center border-b border-line px-6 lg:px-8">
        <Logo height={20} />
      </header>

      <main className="flex flex-1 flex-col lg:flex-row">
        <section className="px-6 pt-16 pb-12 sm:pt-24 lg:w-[min(46rem,58%)] lg:shrink-0 lg:px-8 lg:pt-32 lg:pb-24">
          <Status state="run">In development</Status>
          <h1 className="hero-title mt-6">
            Editing a resource is a proposal, not a command.
          </h1>
          <div className="body-lg mt-6 max-w-[640px] space-y-4 text-fg-muted">
            <p>
              fleetrd is an open-source infrastructure engine for Kubernetes.
              It plans every change against live infrastructure, holds the plan
              for approval, runs only what was approved, and keeps a
              tamper-evident record of each decision.
            </p>
            <p>It&rsquo;s pre-alpha. There&rsquo;s nothing to install yet.</p>
          </div>
        </section>

        {/*
          Below lg the grid is 288px tall, which puts the crop just above the
          signal's row, and sits at the bottom of the viewport so it bleeds
          off the real bottom edge.
        */}
        <FleetGrid className="relative mt-auto h-72 lg:mt-0 lg:h-auto lg:flex-1" />
      </main>
    </>
  );
}
