import {
  TrendingUp,
  Clock3,
  ChartNoAxesCombined,
  Check,
} from 'lucide-react'

const features = [
  {
    number: '01',
    title: 'Spending insights',
    description:
      'See where your money goes and understand which categories deserve your attention.',
    icon: TrendingUp,
  },
  {
    number: '02',
    title: 'Simple tracking',
    description:
      'Keep everyday spending organized without turning your finances into another spreadsheet.',
    icon: Clock3,
  },
  {
    number: '03',
    title: 'Clear patterns',
    description:
      'Turn individual transactions into a clearer picture of your spending habits.',
    icon: ChartNoAxesCombined,
  },
  {
    number: '04',
    title: 'Better decisions',
    description:
      'Use a simpler view of your finances to make more informed everyday choices.',
    icon: Check,
  },
]

function FeatureSection() {
  return (
    <section
      id="features"
      className="border-t border-gray-200 bg-[#f8f9f7]"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-6 lg:px-8 lg:py-32">

        {/* Section heading */}
        <div className="max-w-2xl">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Built for clarity
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#171a18] sm:text-5xl">
            Everything you need to understand your spending.
          </h2>

          <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            SpendWise keeps the experience focused on the things
            that actually help you understand your financial habits.
          </p>

        </div>

        {/* Feature cards */}
        <div className="mt-16 grid gap-4 md:grid-cols-2">

          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <article
                key={feature.number}
                className="group min-w-0 rounded-3xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-[0_20px_50px_rgba(23,26,24,0.07)] sm:p-8"
              >

                {/* Card header */}
                <div className="flex items-start justify-between">

                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-all duration-300 group-hover:bg-emerald-100 group-hover:text-emerald-700">
                    <Icon
                      className="h-5 w-5 transition-transform duration-300 group-hover:scale-105"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Number */}
                  <span className="text-xs font-medium tracking-[0.15em] text-gray-400">
                    {feature.number}
                  </span>

                </div>

                {/* Card content */}
                <div className="mt-12 max-w-md">

                  <h3 className="text-2xl font-semibold tracking-tight text-[#171a18]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {feature.description}
                  </p>

                </div>

              </article>
            )
          })}

        </div>

      </div>
    </section>
  )
}

export default FeatureSection