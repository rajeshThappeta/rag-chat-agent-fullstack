import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import ErrorAlert from './ErrorAlert.jsx'
import { useArticleStore } from '../stores/articleStore.js'

const outlineButton = 'rounded border border-brand px-4 py-2 font-medium text-brand hover:bg-gray-50'

export default function ArticleView() {
  const { articleId } = useParams()
  const setArticleId = useArticleStore((state) => state.setArticleId)

  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')


   const getAricleById = async () => {
    setLoading(true);

    try {
      const res = await fetch(`http://localhost:5001/api/articles/${articleId}`, {
        method: "GET",
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        return;
      }

      setArticle(data.data)
      // Search and Chat work on the article that was opened last
      setArticleId(articleId)
    } catch (err) {
      setError("Cant reach the server, Plz try again");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAricleById()
  }, [])

  if (loading) {
    return <p className="text-sm text-gray-700">Loading article.....</p>
  }

  if (!article) {
    return (
      <div className="space-y-4">
        <ErrorAlert message={error} />
        <Link to="/articles" className="text-brand underline">Back</Link>
      </div>
    )
  }

  return (
    <article className="card space-y-4">
      <h1 className="text-2xl font-semibold text-brand">{article.title}</h1>
      <p className="leading-7 whitespace-pre-line">{article.content}</p>
      <div className="flex flex-wrap gap-3">
        <Link to="/search" className="btn">Search this article</Link>
        <Link to="/chat" className={outlineButton}>Chat about it</Link>
        <Link to="/articles" className={`${outlineButton} ml-auto`}>Back</Link>
      </div>
    </article>
  )
}
