import { useState, useEffect } from 'react'

interface StreamingMessageProps {
  text: string
  onComplete?: () => void
}

export function StreamingMessage({ text, onComplete }: StreamingMessageProps) {
  const [displayedText, setDisplayedText] = useState('')

  useEffect(() => {
    setDisplayedText('')
    let index = 0
    const interval = setInterval(() => {
      index += 1
      setDisplayedText(text.slice(0, index))
      if (index >= text.length) {
        clearInterval(interval)
        onComplete?.()
      }
    }, 33)
    return () => clearInterval(interval)
  }, [text, onComplete])

  const isComplete = displayedText.length >= text.length

  return (
    <div className="max-w-[70%] rounded-2xl rounded-bl-sm border bg-white px-4 py-3 text-sm">
      <p>
        {displayedText}
        {!isComplete && (
          <span className="animate-pulse ml-0.5 inline-block w-px h-4 bg-neutral-500 align-middle" />
        )}
      </p>
    </div>
  )
}
