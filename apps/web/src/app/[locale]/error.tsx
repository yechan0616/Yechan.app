'use client'

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main>
      <p>Something went wrong.</p>
      <button type='button' onClick={reset}>
        Try again
      </button>
    </main>
  )
}
