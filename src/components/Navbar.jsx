import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <header className="relative z-50 w-full bg-[#f8f9f7]">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-6 lg:px-8">

        {/* Logo */}
        <a
          href="#"
          onClick={closeMenu}
          className="shrink-0 text-xl font-semibold tracking-tight text-[#171a18]"
        >
          Spend<span className="text-emerald-600">Wise</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#product"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-[#171a18]"
          >
            Product
          </a>

          <a
            href="#how-it-works"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-[#171a18]"
          >
            How it works
          </a>

          <a
            href="#features"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-[#171a18]"
          >
            Features
          </a>
        </div>

        {/* Desktop CTA */}
        <a
          href="#get-started"
          className="hidden rounded-full bg-[#171a18] px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg md:block"
        >
          Get started
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-[#171a18] md:hidden"
        >
          <span className="text-xl leading-none">
            {menuOpen ? '×' : '☰'}
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute left-5 right-5 top-[72px] rounded-3xl border border-gray-200 bg-white p-4 shadow-[0_20px_60px_rgba(23,26,24,0.12)] md:hidden">

          <div className="flex flex-col">
            <a
              href="#product"
              onClick={closeMenu}
              className="rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              Product
            </a>

            <a
              href="#how-it-works"
              onClick={closeMenu}
              className="rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              How it works
            </a>

            <a
              href="#features"
              onClick={closeMenu}
              className="rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              Features
            </a>

            <a
              href="#get-started"
              onClick={closeMenu}
              className="mt-3 rounded-full bg-[#171a18] px-5 py-3 text-center text-sm font-medium text-white"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar