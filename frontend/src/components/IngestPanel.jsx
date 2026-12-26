import ArticleForm from './ArticleForm.jsx'
import FileUpload from './FileUpload.jsx'
import { sampleArticleId } from '../sampleData.js'
import { useArticleStore } from '../stores/articleStore.js'

export default function IngestPanel() {
  const articleId = useArticleStore((state) => state.articleId)
  const setArticleId = useArticleStore((state) => state.setArticleId)
  const saveArticle = () => setArticleId(sampleArticleId)

  return (
    <div className="space-y-4">
      <div className="grid gap-6 md:grid-cols-2">
        <ArticleForm onSave={saveArticle} />
        <FileUpload onSave={saveArticle} />
      </div>
      {articleId && <p className="text-sm text-gray-700">Saved. articleId: {articleId}</p>}
    </div>
  )
}
