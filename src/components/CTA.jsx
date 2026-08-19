import { motion } from 'motion/react'

function CTA() {
  return (
    <section
      id="get-started"
      className="border-t border-white/10 bg-[#171a18] text-white"
    >
      <div className="mx-auto max-w-5xl px-5 py-24 text-center sm:px-6 sm:py-28 lg:px-8 lg:py-32">

        {/* Eyebrow */}
        <motion.p
          initial={{
            opacity: 0,
            y: 20,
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
            duration: 0.6,
            ease: 'easeOut',
          }}
          className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400"
        >
          Start with clarity
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{
            opacity: 0,
            y: 24,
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
            delay: 0.05,
            ease: 'easeOut',
          }}
          className="mx-auto mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl"
        >
          Take control of your money.
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{
            opacity: 0,
            y: 20,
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
            duration: 0.6,
            delay: 0.1,
            ease: 'easeOut',
          }}
          className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg sm:leading-8"
        >
          SpendWise gives your everyday spending a clearer picture,
          so better financial decisions become easier.
        </motion.p>

        {/* CTA button */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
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
            duration: 0.6,
            delay: 0.15,
            ease: 'easeOut',
          }}
          className="mt-9"
        >
          <a
            href="#product"
            className="group inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#171a18] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 hover:shadow-[0_15px_40px_rgba(255,255,255,0.12)]"
          >
            Get started

            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>

        {/* Honest supporting copy */}
        <motion.p
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
            delay: 0.25,
          }}
          className="mt-6 text-xs text-gray-500"
        >
          Product concept — no account required for this demo.
        </motion.p>

      </div>
    </section>
  )
}

export default CTA