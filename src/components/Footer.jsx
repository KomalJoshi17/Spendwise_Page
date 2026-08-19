function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#171a18] text-white">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">

          {/* Brand */}
          <div>
            <a
              href="#product"
              className="text-xl font-semibold tracking-tight"
            >
              Spend<span className="text-emerald-400">Wise</span>
            </a>

            <p className="mt-2 max-w-xs text-sm leading-6 text-gray-400">
              A clearer way to understand your everyday spending.
            </p>
          </div>

          {/* Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-3"
          >
            <a
              href="#product"
              className="text-sm text-gray-400 transition-colors hover:text-white"
            >
              Product
            </a>

            <a
              href="#how-it-works"
              className="text-sm text-gray-400 transition-colors hover:text-white"
            >
              How it works
            </a>

            <a
              href="#features"
              className="text-sm text-gray-400 transition-colors hover:text-white"
            >
              Features
            </a>

            <a
              href="#get-started"
              className="text-sm text-gray-400 transition-colors hover:text-white"
            >
              Get started
            </a>
          </nav>

        </div>

        {/* Bottom row */}
        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs leading-5 text-gray-500">
            © 2026 SpendWise. Product concept created for the Acdyon
            Technologies frontend challenge.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer