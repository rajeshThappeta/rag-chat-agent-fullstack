export default function SourceList({ sources }) {
  return (
    <ul className="divide-y divide-gray-200 border-t border-gray-200 text-sm">
      {sources.map(({ chunkIndex, score, chunkText }) => (
        <li key={chunkIndex} className="py-2">
          <p className="text-gray-500">
            chunk {chunkIndex} · score {score.toFixed(2)}
          </p>
          <p>{chunkText}</p>
        </li>
      ))}
    </ul>
  )
}
