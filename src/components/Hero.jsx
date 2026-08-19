import { motion } from 'motion/react'
import DashboardPreview from './DashboardPreview'

function Hero() {
  return (
    <section
      id="product"
      className="relative w-full overflow-hidden bg-[#f8f9f7]"
    >

      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-emerald-100/40 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-gray-200/40 blur-3xl"
      />

      {/* Main hero container */}
      <div className="relative mx-auto grid w-full max-w-7xl min-w-0 items-center gap-12 px-5 pb-20 pt-14 sm:gap-14 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8 lg:pb-28 lg:pt-20">

        {/* Hero content */}
        <motion.div
          className="min-w-0"
          initial={{
            opacity: 0,
            y: 24,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
            ease: 'easeOut',
          }}
        >

          {/* Eyebrow */}
          <p className="max-w-full text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 sm:text-sm sm:tracking-[0.22em]">
            Personal finance, without the spreadsheets
          </p>

          {/* Main heading */}
          <h1 className="mt-5 w-full max-w-2xl text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.045em] text-[#171a18] sm:text-6xl lg:text-7xl">
            Your money.
            <br />
            Made understandable.
          </h1>

          {/* Description */}
          <p className="mt-7 w-full max-w-xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            SpendWise helps you understand where your money goes,
            spot spending patterns, and make better financial
            decisions with confidence.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">

            <a
              href="#get-started"
              className="group inline-flex w-full items-center justify-center rounded-full bg-[#171a18] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(23,26,24,0.18)] sm:w-auto"
            >
              Start for free

              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#how-it-works"
              className="inline-flex w-full items-center justify-center rounded-full border border-gray-300 bg-white/60 px-6 py-3.5 text-sm font-semibold text-[#171a18] transition-all duration-300 hover:-translate-y-0.5 hover:border-gray-400 hover:bg-white sm:w-auto"
            >
              See how it works
            </a>

          </div>

          {/* Supporting copy */}
          <div className="mt-7 flex max-w-full items-start gap-3 text-xs leading-5 text-gray-400 sm:text-sm">

            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />

            <span>
              Designed to make everyday spending easier to understand.
            </span>

          </div>

        </motion.div>

        {/* Dashboard */}
        <motion.div
          className="relative min-w-0 w-full"
          initial={{
            opacity: 0,
            y: 36,
            scale: 0.98,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
            delay: 0.12,
            ease: 'easeOut',
          }}
        >

          {/* Dashboard label */}
          <div className="mb-4 flex w-full min-w-0 items-center justify-between gap-3 px-1">

            <div className="flex min-w-0 items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />

              <span className="truncate text-xs font-medium text-gray-500">
                Spend overview
              </span>
            </div>

            <span className="shrink-0 text-xs text-gray-400">
              Product preview
            </span>

          </div>

          <DashboardPreview />

        </motion.div>

      </div>
    </section>
  )
}

export default Hero