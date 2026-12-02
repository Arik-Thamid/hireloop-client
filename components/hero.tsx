import Image from "next/image"
import Link from "next/link"
import {
  Briefcase,
  Building2,
  Flame,
  MapPin,
  Search,
  Star,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const trendingSearches = [
  "Product Designer",
  "AI Engineering",
  "Dev-ops Engineer",
]

const stats = [
  { icon: Briefcase, value: "50K", label: "Active Jobs" },
  { icon: Building2, value: "12K", label: "Companies" },
  { icon: Users, value: "2M", label: "Job Seekers" },
  { icon: Star, value: "97%", label: "Satisfaction Rate" },
]

export function Hero() {
  return (
    <section className="relative isolate flex-1 overflow-hidden pt-12 pb-16 sm:pt-16">
      <div aria-hidden className="star-field pointer-events-none absolute inset-0 -z-20" />
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[26rem] w-[52rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-brand/15 blur-[140px]"
      />

      <div className="relative mx-auto max-w-3xl px-4 text-center">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-brand/35 bg-brand/5 px-4 py-1.5 shadow-[0_0_28px_-10px_var(--brand)]">
          <span className="flex items-center gap-1 text-xs font-semibold text-amber-400">
            <Flame className="size-3.5 fill-amber-400" />
            50,000+
          </span>
          <span className="text-[10px] font-medium tracking-[0.16em] text-foreground/60 uppercase">
            New jobs this month
          </span>
        </div>

        <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
          Find Your Dream Job Today
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          HireLoop connects top talent with world-class companies. Browse
          thousands of curated opportunities and find your next role — faster.
        </p>

        <form
          action="/jobs"
          className="mx-auto mt-8 flex w-full max-w-2xl flex-col gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 shadow-2xl shadow-black/40 backdrop-blur-md sm:flex-row sm:items-center"
        >
          <div className="relative flex flex-1 items-center">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
            <Input
              name="q"
              aria-label="Job title or company"
              placeholder="Job Title, or company"
              className="h-11 border-0 bg-transparent pl-9 text-sm shadow-none focus-visible:ring-0 dark:bg-transparent"
            />
          </div>

          <span className="mx-3 h-px shrink-0 bg-white/10 sm:mx-0 sm:h-6 sm:w-px" />

          <div className="relative flex flex-1 items-center">
            <MapPin className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
            <Input
              name="location"
              aria-label="Location or remote"
              placeholder="Location or Remote"
              className="h-11 border-0 bg-transparent pl-9 text-sm shadow-none focus-visible:ring-0 dark:bg-transparent"
            />
          </div>

          <Button
            type="submit"
            variant="brand"
            aria-label="Search jobs"
            className="h-11 w-full rounded-lg sm:w-11"
          >
            <Search className="size-4" />
          </Button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="px-1 text-[11px] text-muted-foreground">
            Trending Position
          </span>
          {trendingSearches.map((term) => (
            <Link
              key={term}
              href={`/jobs?q=${encodeURIComponent(term)}`}
              className="rounded-full bg-white/[0.04] px-3 py-1.5 text-[11px] text-muted-foreground transition-colors hover:bg-white/[0.08] hover:text-foreground"
            >
              {term}
            </Link>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-6 w-full max-w-6xl">
        <div className="relative aspect-[1.35/1] w-full overflow-hidden sm:aspect-[1.6/1] lg:aspect-[1.95/1]">
          <Image
            src="/images/globe.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1280px) 1152px, 100vw"
            className="object-cover object-[50%_75%] opacity-90 select-none sm:object-[50%_65%] lg:object-[50%_60%]"
          />
          <p className="absolute inset-x-0 top-[38%] px-6 text-balance text-center text-lg font-medium text-foreground/90 sm:top-[40%] sm:text-xl lg:text-2xl">
            Assisting over 15,000 job seekers
            <br className="hidden sm:block" /> find their dream positions.
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-16 w-full max-w-6xl px-4 sm:-mt-24 lg:-mt-28">
        <dl className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4 backdrop-blur-sm sm:p-5"
            >
              <Icon className="size-4 text-foreground/50" aria-hidden />
              <dt className="sr-only">{label}</dt>
              <dd className="mt-7 text-3xl font-semibold tracking-tight sm:mt-9 sm:text-4xl">
                {value}
              </dd>
              <dd className="mt-1 text-xs text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
