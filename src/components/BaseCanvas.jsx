/**
 * Base background canvas/wrapper ready to receive sequential full-screen sections.
 * Each future section will provide a full-bleed background image and positioned
 * overlay typography.
 */
export default function BaseCanvas({ children, className = '' }) {
  return (
    <main
      className={`relative w-full min-h-dvh md:h-full overflow-x-clip bg-[#faf2e1] ${className}`.trim()}
    >
      {children}
    </main>
  )
}
