"use client"

import { useEffect, useRef } from "react"

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return

    // `translate` is handled by the compositor, unlike `left`/`top` which force layout.
    const moveCursor = (e: MouseEvent) => {
      cursor.style.translate = `${e.clientX - 6}px ${e.clientY - 6}px`
      cursor.classList.add("visible")
    }

    // One delegated listener also covers elements added after mount.
    const updateHover = (e: MouseEvent) => {
      const interactive = (e.target as Element).closest("a, button, [role='button']")
      cursor.classList.toggle("hovering", interactive !== null)
    }

    document.addEventListener("mousemove", moveCursor, { passive: true })
    document.addEventListener("mouseover", updateHover, { passive: true })

    return () => {
      document.removeEventListener("mousemove", moveCursor)
      document.removeEventListener("mouseover", updateHover)
    }
  }, [])

  return <div ref={cursorRef} className="custom-cursor" />
}
