import { motion } from 'motion/react'

function ProductShowcase() {
  const spendingBreakdown = [
    {
      name: 'Bills',
      amount: '₹12,400',
      percentage: '29%',
      width: '82%',
    },
    {
      name: 'Food',
      amount: '₹8,420',
      percentage: '20%',
      width: '62%',
    },
    {
      name: 'Shopping',
      amount: '₹6,830',
      percentage: '16%',
      width: '50%',
    },
    {
      name: 'Travel',
      amount: '₹5,200',
      percentage: '12%',
      width: '40%',
    },
  ]

  return (
    <section
      id="how-it-works"
      className="border-t border-gray-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">

        {/* Section heading */}
        <motion.div
          className="max-w-2xl"
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            ease: 'easeOut',
          }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
            See your money clearly
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#171a18] sm:text-5xl">
            Understand the patterns behind your everyday spending.
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Instead of searching through transactions, SpendWise
            gives you a simple picture of where your money is
            going and which categories deserve your attention.
          </p>
        </motion.div>

        {/* Product visualization */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">

          {/* Dashboard card */}
          <motion.div
            className="rounded-3xl border border-gray-200 bg-[#f8f9f7] p-5 sm:p-8"
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: 'easeOut',
            }}
          >
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_20px_60px_rgba(23,26,24,0.08)]">

              {/* Card header */}
              <div className="flex items-start justify-between gap-4">

                <div>
                  <p className="text-sm text-gray-500">
                    Spending breakdown
                  </p>

                  <p className="mt-2 text-2xl font-semibold tracking-tight text-[#171a18]">
                    ₹42,850
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Illustrative data
                  </p>
                </div>

                <div className="shrink-0 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500">
                  This month
                </div>

              </div>

              {/* Spending breakdown */}
              <div className="mt-8 space-y-6">

                {spendingBreakdown.map((item) => (
                  <div key={item.name}>

                    <div className="flex items-center justify-between gap-4">

                      <div>
                        <p className="text-sm font-medium text-[#171a18]">
                          {item.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {item.amount}
                        </p>
                      </div>

                      <p className="text-sm font-medium text-gray-500">
                        {item.percentage}
                      </p>

                    </div>

                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">

                      <motion.div
                        className="h-full rounded-full bg-emerald-500"
                        initial={{
                          width: 0,
                        }}
                        whileInView={{
                          width: item.width,
                        }}
                        viewport={{
                          once: true,
                        }}
                        transition={{
                          duration: 0.8,
                          delay: 0.2,
                          ease: 'easeOut',
                        }}
                      />

                    </div>

                  </div>
                ))}

              </div>

            </div>
          </motion.div>

          {/* Explanation */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: 'easeOut',
            }}
          >

            <div className="max-w-md">

              <p className="text-2xl font-semibold tracking-tight text-[#171a18]">
                Know what's changing before it becomes a problem.
              </p>

              <p className="mt-5 leading-7 text-gray-600">
                A clear breakdown helps you spot patterns,
                compare categories, and understand your
                spending without digging through spreadsheets.
              </p>

            </div>

            {/* Insight cards */}
            <div className="mt-8 space-y-3">

              <div className="rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(23,26,24,0.06)]">

                <p className="text-sm font-semibold text-[#171a18]">
                  See spending patterns
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                  Understand which categories take up the
                  biggest part of your monthly spending.
                </p>

              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(23,26,24,0.06)]">

                <p className="text-sm font-semibold text-[#171a18]">
                  Focus on what matters
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                  Turn a long list of transactions into a
                  small number of useful signals.
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  )
}

export default ProductShowcase