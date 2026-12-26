export default function Spinner({ label }) {
  return (
    <div role="status" className="flex items-center gap-2 text-sm text-gray-600">
      <span className="size-4 animate-spin rounded-full border-2 border-gray-300 border-t-brand" />
      {label}
    </div>
  )
}
