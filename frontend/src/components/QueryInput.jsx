import { useForm } from 'react-hook-form'

export default function QueryInput({ placeholder, buttonLabel, onSubmit, disabled }) {
  const { register, handleSubmit, reset } = useForm()

  const submit = ({ query }) => {
    onSubmit(query.trim())
    reset()
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="flex gap-2">
      <input
        placeholder={placeholder}
        aria-label={placeholder}
        autoComplete="off"
        disabled={disabled}
        className="input"
        {...register('query', { validate: (value) => value.trim() !== '' })}
      />
      <button type="submit" disabled={disabled} className="btn whitespace-nowrap">
        {buttonLabel}
      </button>
    </form>
  )
}
