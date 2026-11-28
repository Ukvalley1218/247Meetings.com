export default function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
    >
      Skip to content
    </a>
  )
}
