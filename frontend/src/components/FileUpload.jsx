import { useState } from 'react'
import { useForm } from 'react-hook-form'
import ErrorAlert from './ErrorAlert.jsx'

const MAX_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = ['application/pdf', 'text/plain']

export default function FileUpload({ onSave }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = async ({ title, file }) => {
    setLoading(true)
    setError('')

    try {
      // Files are sent as FormData. The browser sets the Content-Type header itself
      const formData = new FormData()
      formData.append('title', title)
      formData.append('file', file[0])

      const res = await fetch('http://localhost:5001/api/articles/upload', {
        method: 'POST',
        credentials: 'include',
        body: formData,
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
      <h2 className="text-lg font-semibold">Upload PDF or TXT</h2>
      <div>
        <input
          placeholder="Title"
          aria-label="File title"
          className="input"
          {...register('title', { required: 'Title is required' })}
        />
        <ErrorAlert message={errors.title?.message} />
      </div>
      <div>
        <input
          type="file"
          accept=".pdf,.txt"
          aria-label="File"
          className="input file:mr-3 file:cursor-pointer file:border-0 file:bg-transparent file:font-medium file:text-brand"
          {...register('file', {
            validate: {
              chosen: (files) => files.length > 0 || 'Choose a file',
              type: (files) => ALLOWED_TYPES.includes(files[0]?.type) || 'Only PDF or TXT files',
              size: (files) => files[0]?.size <= MAX_SIZE || 'File must be 5 MB or smaller',
            },
          })}
        />
        <ErrorAlert message={errors.file?.message} />
      </div>
      <ErrorAlert message={error} />
      <button type="submit" disabled={loading} className="btn w-full">
        {loading ? 'Uploading.....' : 'Upload'}
      </button>
      <p className="text-sm text-gray-500">Max 5 MB, one file</p>
    </form>
  )
}
