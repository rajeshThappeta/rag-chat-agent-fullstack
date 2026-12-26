export default function ErrorAlert({ message }) {
  if (!message) return null

  return (
    <p role="alert" className="mt-1 text-sm text-red-600">
      {message}
    </p>
  )
}
