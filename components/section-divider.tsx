export default function SectionDivider() {
  return (
    <div className="relative h-6 flex items-center justify-center" aria-hidden="true">
      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>
    </div>
  )
}
