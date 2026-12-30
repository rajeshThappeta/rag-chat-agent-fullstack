import { useState } from 'react'
import { Link } from 'react-router'
import AnswerCard from './AnswerCard.jsx'
import QueryInput from './QueryInput.jsx'
import { sampleSearchResult } from '../sampleData.js'
import { useArticleStore } from '../stores/articleStore.js'

export default function SearchPanel() {
  const articleId = useArticleStore((state) => state.articleId)
  const [result, setResult] = useState(null)

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-brand">Search an article</h1>
      {articleId ? (
        <p className="text-sm text-gray-500">Article: {articleId}</p>
      ) : (
        <p className="text-sm text-gray-700">
          <Link to="/articles" className="text-brand underline">Open an article</Link> first.
        </p>
      )}
      <QueryInput
        placeholder="Ask about the article"
        buttonLabel="Search"
        disabled={!articleId}
        onSubmit={() => setResult(sampleSearchResult)}
      />
      {result && <AnswerCard answer={result.answer} sources={result.relevantChunks} />}
    </div>
  )
}
