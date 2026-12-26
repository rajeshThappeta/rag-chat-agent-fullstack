export default function ToolBadge({ name }) {
  return (
    <span className="mt-2 inline-block rounded-full border border-brand bg-white px-3 py-0.5 text-xs text-brand">
      tool: {name}
    </span>
  )
}
