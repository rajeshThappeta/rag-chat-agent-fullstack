import ToolsUsed from './ToolsUsed.jsx'

export default function ResultCard({ answer, toolsUsed }) {
  return (
    <section className="card space-y-4">
      <h2 className="font-semibold">Summary</h2>
      <p>{answer}</p>
      <ToolsUsed tools={toolsUsed} />
    </section>
  )
}
