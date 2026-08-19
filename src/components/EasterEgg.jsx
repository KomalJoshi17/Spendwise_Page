import { useEffect, useState } from 'react'

const secretSequence = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
]

function EasterEgg() {
  const [sequence, setSequence] = useState([])
  const [found, setFound] = useState(false)

  useEffect(() => {
    function handleKeyDown(event) {
      const nextSequence = [...sequence, event.key].slice(
        -secretSequence.length
      )

      setSequence(nextSequence)

      const matchesSecret = secretSequence.every(
        (key, index) => nextSequence[index] === key
      )

      if (
        nextSequence.length === secretSequence.length &&
        matchesSecret
      ) {
        setFound(true)
        setSequence([])
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [sequence])

  if (!found) {
    return null
  }

  return (
    <div className="fixed bottom-6 left-1/2 z-[100] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-2xl border border-emerald-200 bg-white p-4 text-center shadow-[0_20px_60px_rgba(23,26,24,0.18)]">

      <p className="text-sm font-semibold text-[#171a18]">
        You found money mode. ✨
      </p>

      <p className="mt-1 text-xs text-gray-500">
        Nice. You actually explored the page.
      </p>

      <button
        type="button"
        onClick={() => setFound(false)}
        className="mt-3 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
      >
        Close
      </button>

    </div>
  )
}

export default EasterEgg