import { useState } from 'react'
import { useForm } from 'react-hook-form'
import ErrorAlert from './ErrorAlert.jsx'

export default function ArticleForm({ onSave }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = async (article) => {
    setLoading(true)
    setError('')

    try {
      const res = await fetch('http://localhost:5001/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(article),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message)
        return
      }

      reset()
      onSave()
    } catch (err) {
      setError('Cant reach the server, Plz try again')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="card space-y-4">
      <h2 className="text-lg font-semibold">Add text</h2>
      <div>
        <input
          placeholder="Title"
          aria-label="Article title"
          className="input"
          {...register('title', { required: 'Title is required' })}
        />
        <ErrorAlert message={errors.title?.message} />
      </div>
      <div>
        <textarea
          rows={6}
          placeholder="Content..."
          aria-label="Article content"
          className="input"
          {...register('content', { required: 'Content is required' })}
        />
        <ErrorAlert message={errors.content?.message} />
      </div>
      <ErrorAlert message={error} />
      <button type="submit" disabled={loading} className="btn w-full">
        {loading ? 'Saving article.....' : 'Add article'}
      </button>
    </form>
  )
}
