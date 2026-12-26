import SourceList from './SourceList.jsx'

export default function AnswerCard({ answer, sources }) {
  return (
    <section className="card space-y-4">
      <h2 className="font-semibold">Answer</h2>
      <p>{answer}</p>
      <SourceList sources={sources} />
    </section>
  )
}
