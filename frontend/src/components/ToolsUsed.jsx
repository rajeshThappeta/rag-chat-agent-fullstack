export default function ToolsUsed({ tools }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tools.map(({ name }, index) => (
        <li key={index} className="rounded-full border border-gray-300 px-3 py-0.5 text-xs">
          {name}
        </li>
      ))}
    </ul>
  )
}
