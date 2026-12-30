import { useNavigate } from 'react-router'
import ArticleForm from './ArticleForm.jsx'
import FileUpload from './FileUpload.jsx'

export default function IngestPanel() {
  const navigate = useNavigate()
  // After saving, go back to the list
  const saveArticle = () => navigate('/articles')

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <ArticleForm onSave={saveArticle} />
      <FileUpload onSave={saveArticle} />
    </div>
  )
}
