import { useForm } from 'react-hook-form'
import ErrorAlert from './ErrorAlert.jsx'

export default function ArticleForm({ onSave }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    onSave(data)
    reset()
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
      <button type="submit" className="btn w-full">Add article</button>
    </form>
  )
}
